import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';

const DEFAULT_REPO = 'Raoufbaa/DEX-Releases';

function formatNumber(num) {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

function readLocalFallback() {
  const repo = process.env.GITHUB_REPO || DEFAULT_REPO;
  try {
    const file = path.join(process.cwd(), 'public', 'version.json');
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    const ver = data.LatestVersion || data.SupportedVersions?.[0] || '0.1.0';
    return {
      version: `v${ver.replace(/^v/i, '')}`,
      name: `DEX POS v${ver.replace(/^v/i, '')}`,
      date: 'Ready to publish',
      notes: data.ReleaseNotes || '',
      totalDl: '0',
      totalDlRaw: 0,
      installerDl: '0',
      portableDl: '0',
      windowsDl: '0',
      linuxDl: '0',
      releaseCount: 0,
      repo,
      installerUrl: data.InstallerUrl || `https://github.com/${repo}/releases/latest/download/DEX_POS_Setup.exe`,
      portableUrl: data.PortableUrl || `https://github.com/${repo}/releases/latest/download/DEX-POS-win-x64.zip`,
      linuxDebUrl: data.LinuxDebUrl || `https://github.com/${repo}/releases/latest/download/DEX-POS-linux-x64.deb`,
      linuxTarUrl: data.LinuxTarUrl || `https://github.com/${repo}/releases/latest/download/DEX-POS-linux-x64.tar.gz`,
      releasePageUrl: `https://github.com/${repo}/releases`,
      fallback: true,
    };
  } catch {
    return {
      version: 'v0.1.0',
      name: 'DEX POS v0.1.0',
      date: 'See GitHub',
      notes: '',
      totalDl: '0',
      totalDlRaw: 0,
      installerDl: '0',
      portableDl: '0',
      windowsDl: '0',
      linuxDl: '0',
      releaseCount: 0,
      repo,
      installerUrl: `https://github.com/${repo}/releases/latest/download/DEX_POS_Setup.exe`,
      portableUrl: `https://github.com/${repo}/releases/latest/download/DEX-POS-win-x64.zip`,
      linuxDebUrl: `https://github.com/${repo}/releases/latest/download/DEX-POS-linux-x64.deb`,
      linuxTarUrl: `https://github.com/${repo}/releases/latest/download/DEX-POS-linux-x64.tar.gz`,
      releasePageUrl: `https://github.com/${repo}/releases`,
      fallback: true,
    };
  }
}

export async function GET() {
  const repo = (process.env.GITHUB_REPO || DEFAULT_REPO).trim().replace(/^\/+|\/+$/g, '');
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'dex-releases-site',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const latestRes = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers,
      next: { revalidate: 900 },
    });

    if (!latestRes.ok) {
      return NextResponse.json(readLocalFallback());
    }

    const latestData = await latestRes.json();
    const ver = (latestData.tag_name || latestData.name || '0.1.0').replace(/^v/i, '');
    const pub = latestData.published_at
      ? new Date(latestData.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
      : 'Recently';

    let allReleases = [];
    let page = 1;
    const perPage = 100;

    while (page <= 10) {
      const allRes = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=${perPage}&page=${page}`, {
        headers,
        next: { revalidate: 900 },
      });
      if (!allRes.ok) break;
      const chunk = await allRes.json();
      if (!Array.isArray(chunk) || chunk.length === 0) break;
      allReleases = allReleases.concat(chunk);
      if (chunk.length < perPage) break;
      page += 1;
    }

    const baseTotal = parseInt(process.env.DOWNLOADS_BASELINE_TOTAL || '0', 10) || 0;
    const baseInstaller = parseInt(process.env.DOWNLOADS_BASELINE_INSTALLER || '0', 10) || 0;
    const basePortable = parseInt(process.env.DOWNLOADS_BASELINE_PORTABLE || '0', 10) || 0;

    let total = baseTotal;
    let installerCount = baseInstaller;
    let portableCount = basePortable;
    let linuxDebCount = 0;
    let linuxTarCount = 0;

    for (const release of allReleases) {
      for (const asset of release.assets || []) {
        const count = Number(asset.download_count || 0);
        const name = String(asset.name || '').toLowerCase();
        total += count;
        if (name.endsWith('.exe') || name.includes('setup')) {
          installerCount += count;
        } else if (name.endsWith('.zip')) {
          portableCount += count;
        } else if (name.endsWith('.deb')) {
          linuxDebCount += count;
        } else if (name.endsWith('.tar.gz')) {
          linuxTarCount += count;
        }
      }
    }

    const windowsCount = installerCount + portableCount;
    const linuxCount = linuxDebCount + linuxTarCount;

    let installerUrl = `https://github.com/${repo}/releases/latest/download/DEX_POS_Setup.exe`;
    let portableUrl = `https://github.com/${repo}/releases/latest/download/DEX-POS-win-x64.zip`;
    let linuxDebUrl = `https://github.com/${repo}/releases/latest/download/DEX-POS-linux-x64.deb`;
    let linuxTarUrl = `https://github.com/${repo}/releases/latest/download/DEX-POS-linux-x64.tar.gz`;
    for (const asset of latestData.assets || []) {
      const name = String(asset.name || '').toLowerCase();
      if (name.endsWith('.exe') && asset.browser_download_url) installerUrl = asset.browser_download_url;
      if (name.endsWith('.zip') && asset.browser_download_url) portableUrl = asset.browser_download_url;
      if (name.endsWith('.deb') && asset.browser_download_url) linuxDebUrl = asset.browser_download_url;
      if (name.endsWith('.tar.gz') && asset.browser_download_url) linuxTarUrl = asset.browser_download_url;
    }

    return NextResponse.json({
      version: `v${ver}`,
      name: latestData.name || `DEX POS v${ver}`,
      date: pub,
      notes: latestData.body || '',
      totalDl: formatNumber(total),
      totalDlRaw: total,
      installerDl: formatNumber(installerCount),
      portableDl: formatNumber(portableCount),
      windowsDl: formatNumber(windowsCount),
      linuxDl: formatNumber(linuxCount),
      releaseCount: allReleases.length,
      repo,
      installerUrl,
      portableUrl,
      linuxDebUrl,
      linuxTarUrl,
      releasePageUrl: latestData.html_url || `https://github.com/${repo}/releases`,
      fallback: false,
    });
  } catch {
    return NextResponse.json(readLocalFallback());
  }
}

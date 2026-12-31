'use client';

import { useEffect, useState } from 'react';
import {
  ArrowDown,
  BarChart3,
  Check,
  Cloud,
  Cpu,
  Download,
  Globe,
  HardDrive,
  Lock,
  Palette,
  Printer,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';
import styles from '@/styles/Home.module.css';

const DEFAULT_REPO = 'Raoufbaa/DEX-Releases';

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast Barcode Checkout',
    desc: 'Instant scanning with auto Caps-Lock/Num-Lock handling, FTS5 search, held carts, split payments, and keyboard shortcuts.',
  },
  {
    icon: Globe,
    title: '6 Theme Presets & Live Builder',
    desc: 'Retail, Flash Deals, Boutique, Pizza, Sweets, and Footwear templates with real-time visual drag-and-drop editing.',
  },
  {
    icon: Truck,
    title: '69 Algerian Wilayas COD',
    desc: 'Integrated shipping configs for Yalidine, Guepex, ZR Express, Maystro, NOEST, and Ecotrack plus local riders.',
  },
  {
    icon: HardDrive,
    title: 'Offline-First SQLite Engine',
    desc: 'Zero internet required at the counter. Runs on local WAL SQLite with automated daily backups and encrypted DXV3 vaults.',
  },
  {
    icon: RefreshCw,
    title: 'Built-In Auto-Updater',
    desc: 'Checks GitHub Releases silently on launch and installs upgrades in one click while preserving your database and settings.',
  },
  {
    icon: Wrench,
    title: 'Multi-Mode Verticals',
    desc: 'Switch between General Retail, PC/Phone Repair Shop (IMEI tickets), Clothing/Shoes variants, and Restaurant Kitchen Queue.',
  },
  {
    icon: Printer,
    title: 'Thermal & A4 Documents',
    desc: 'Prints 58mm/80mm ESC/POS receipts, TICKET, FACTURE, BL, DEVIS, customer returns (RET), and supplier returns (RFR).',
  },
  {
    icon: Lock,
    title: 'Hardened Security & RBAC',
    desc: 'Argon2id hashing, ECDSA HWID offline licensing, 16+ granular staff permissions, and immutable audit logs.',
  },
  {
    icon: BarChart3,
    title: 'Live Analytics & Z-Reports',
    desc: 'Daily cash shift closures, debt tracking, best-seller reports, low-stock alerts, and live GitHub release tracking.',
  },
];

export default function HomePage() {
  const [clientOs, setClientOs] = useState('windows');
  const [releaseInfo, setReleaseInfo] = useState({
    version: 'v0.1.0',
    name: 'DEX POS v0.1.0',
    date: 'Checking...',
    totalDl: '-',
    installerDl: '-',
    portableDl: '-',
    windowsDl: '-',
    linuxDl: '-',
    releaseCount: '-',
    repo: DEFAULT_REPO,
    installerUrl: `https://github.com/${DEFAULT_REPO}/releases/latest/download/DEX_POS_Setup.exe`,
    portableUrl: `https://github.com/${DEFAULT_REPO}/releases/latest/download/DEX-POS-win-x64.zip`,
    linuxDebUrl: `https://github.com/${DEFAULT_REPO}/releases/latest/download/DEX-POS-linux-x64.deb`,
    linuxTarUrl: `https://github.com/${DEFAULT_REPO}/releases/latest/download/DEX-POS-linux-x64.tar.gz`,
    releasePageUrl: `https://github.com/${DEFAULT_REPO}/releases`,
  });

  useEffect(() => {
    const ua = `${navigator.userAgent || ''} ${navigator.platform || ''}`.toLowerCase();
    if (ua.includes('linux') && !ua.includes('android')) {
      setClientOs('linux');
    }

    let active = true;
    async function load() {
      try {
        const res = await fetch('/api/releases');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (active && data?.version) {
          setReleaseInfo((prev) => ({ ...prev, ...data }));
        }
      } catch {
        if (active) {
          setReleaseInfo((prev) => ({
            ...prev,
            date: 'See GitHub',
            totalDl: '0',
            installerDl: '0',
            portableDl: '0',
            windowsDl: '0',
            linuxDl: '0',
            releaseCount: '0',
          }));
        }
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const primaryUrl = clientOs === 'linux' ? releaseInfo.linuxDebUrl : releaseInfo.installerUrl;
  const primaryLabel = clientOs === 'linux' ? 'Download for Linux (.deb)' : 'Download Installer (Windows x64)';

  return (
    <main className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.badgeRow}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>{releaseInfo.version}</span>
          </div>
          <div className={styles.dlPill}>
            <Download size={13} />
            <span>{releaseInfo.totalDl} Downloads</span>
          </div>
        </div>

        <h1>
          Modern Desktop POS &amp;{' '}
          <span className={styles.gradientText}>Live Commerce Suite</span>
        </h1>
        <p className={styles.heroLead}>
          DEX - DealExpress Commerce Suite combines a blazing-fast offline-first .NET 10
          POS terminal with a synced multi-preset web storefront, 69-wilaya Cash on
          Delivery, and automatic in-app updates.
        </p>

        <div className={styles.heroActions}>
          <a href={primaryUrl} className={`${styles.btn} ${styles.btnPrimary}`}>
            <ArrowDown size={16} />
            {primaryLabel}
          </a>
          <a href="#showcase" className={`${styles.btn} ${styles.btnGhost}`}>
            <Palette size={16} />
            Explore Showcase
          </a>
        </div>

        <div className={styles.heroMeta}>
          <span><Check size={13} className={styles.check} /> Windows 10/11 &amp; Linux (x64)</span>
          <span><Check size={13} className={styles.check} /> Self-contained (.NET 10)</span>
          <span><Check size={13} className={styles.check} /> Offline-first SQLite</span>
          <span><Check size={13} className={styles.check} /> Auto-Update Built In</span>
        </div>
      </section>

      {/* Hero Product Visual */}
      <div className={styles.heroVisual}>
        <img
          src="/images/hero-pos-showcase.jpg"
          alt="DEX Desktop POS running on a sleek modern retail workstation"
        />
      </div>

      {/* Live GitHub API Stats Strip */}
      <section className={styles.statsBar} aria-label="Release statistics">
        <div className={styles.statCard}>
          <div className={styles.statValue}>{releaseInfo.version}</div>
          <div className={styles.statLabel}>Latest Version</div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statValue} ${styles.statAccent}`}>{releaseInfo.totalDl}</div>
          <div className={styles.statLabel}>Total Downloads</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{releaseInfo.windowsDl}</div>
          <div className={styles.statLabel}>Windows</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{releaseInfo.linuxDl}</div>
          <div className={styles.statLabel}>Linux</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{releaseInfo.date}</div>
          <div className={styles.statLabel}>Last Published</div>
        </div>
      </section>

      {/* Downloads Grid */}
      <div className={styles.divider} id="downloads">Downloads &amp; Packages</div>
      <section className={styles.downloads}>
        <article className={`${styles.dlCard} ${styles.dlFeatured}`}>
          <div className={styles.dlTop}>
            <h3>Windows x64</h3>
            <span className={`${styles.tag} ${styles.tagGreen}`}>Recommended</span>
          </div>
          <p className={styles.dlSub}>
            Inno Setup installer with EULA and safe uninstall (preserves your database), or standalone portable ZIP.
          </p>
          <div className={styles.dlInfo}>
            <div className={styles.dlInfoRow}><span>Installer</span><span>DEX_POS_Setup.exe</span></div>
            <div className={styles.dlInfoRow}><span>Portable</span><span>DEX-POS-win-x64.zip</span></div>
            <div className={styles.dlInfoRow}><span>Data Path</span><span>%LOCALAPPDATA%\DEX POS\data</span></div>
            <div className={styles.dlInfoRow}><span>Downloads</span><span>{releaseInfo.windowsDl}</span></div>
          </div>
          <div className={styles.dlActions}>
            <a href={releaseInfo.installerUrl} className={`${styles.btn} ${styles.btnPrimary}`}>
              <ArrowDown size={15} /> Download Installer (.exe)
            </a>
            <a href={releaseInfo.portableUrl} className={styles.btnPortable}>
              <ArrowDown size={15} /> Download Portable (.zip)
            </a>
          </div>
        </article>

        <article className={styles.dlCard}>
          <div className={styles.dlTop}>
            <h3>Linux x64</h3>
            <span className={`${styles.tag} ${styles.tagGray}`}>Debian / Universal</span>
          </div>
          <p className={styles.dlSub}>
            Self-contained .NET 10 builds for Ubuntu/Debian (.deb) or any x64 Linux distro (.tar.gz).
          </p>
          <div className={styles.dlInfo}>
            <div className={styles.dlInfoRow}><span>Package</span><span>DEX-POS-linux-x64.deb</span></div>
            <div className={styles.dlInfoRow}><span>Portable</span><span>DEX-POS-linux-x64.tar.gz</span></div>
            <div className={styles.dlInfoRow}><span>Data Path</span><span>~/.local/share/dex-pos/data</span></div>
            <div className={styles.dlInfoRow}><span>Downloads</span><span>{releaseInfo.linuxDl}</span></div>
          </div>
          <div className={styles.dlActions}>
            <a href={releaseInfo.linuxDebUrl} className={`${styles.btn} ${styles.btnGhost}`}>
              <ArrowDown size={15} /> Download .deb Package
            </a>
            <a href={releaseInfo.linuxTarUrl} className={styles.btnPortable}>
              <ArrowDown size={15} /> Download Portable (.tar.gz)
            </a>
          </div>
        </article>

        <article className={styles.dlCard}>
          <div className={styles.dlTop}>
            <h3>Web Storefront</h3>
            <span className={`${styles.tag} ${styles.tagCyan}`}>Optional SaaS</span>
          </div>
          <p className={styles.dlSub}>
            Connect your POS to a live online storefront with 6 industry presets, visual builder, chat, and 69-wilaya COD.
          </p>
          <div className={styles.dlInfo}>
            <div className={styles.dlInfoRow}><span>Stack</span><span>Next.js + Postgres</span></div>
            <div className={styles.dlInfoRow}><span>Delivery</span><span>69 Algerian Wilayas</span></div>
            <div className={styles.dlInfoRow}><span>Hosting</span><span>Vercel / VPS</span></div>
            <div className={styles.dlInfoRow}><span>Sync</span><span>Live POS Bridge</span></div>
          </div>
          <div className={styles.dlActions}>
            <a href="#pricing" className={`${styles.btn} ${styles.btnGhost}`}>
              <Cloud size={15} /> View Hosting Plans
            </a>
          </div>
        </article>
      </section>

      {/* Product Showcase */}
      <div className={styles.divider} id="showcase">Product Showcase</div>
      <section className={styles.showcaseGrid}>
        <article className={styles.showcaseCard}>
          <img
            src="/images/storefront-showcase.jpg"
            alt="DEX multi-preset responsive web storefront on laptop and smartphone"
          />
          <div className={styles.showcaseBody}>
            <h3>Multi-Preset Storefront &amp; Visual Builder</h3>
            <p>
              Automatically matches your POS business mode (Retail, Pizza, Sweets, Footwear, Boutique) and lets you tweak layout, colors, and overlays in real time.
            </p>
          </div>
        </article>

        <article className={styles.showcaseCard}>
          <img
            src="/images/ecosystem-showcase.jpg"
            alt="Offline desktop POS connected to cloud storefront and delivery carriers"
          />
          <div className={styles.showcaseBody}>
            <h3>Offline Counter + Cloud Sync Architecture</h3>
            <p>
              Sell without interruption when the internet drops. Your desktop POS securely pushes stock and receives online COD orders and live customer chats once connected.
            </p>
          </div>
        </article>
      </section>

      {/* Release Details & Comparison */}
      <div className={styles.twoCol}>
        <section className={styles.panel}>
          <h3>Release Details</h3>
          <div className={styles.statList}>
            <div className={styles.statRow}><span className={styles.rowLabel}>Latest Release</span><span className={styles.rowVal}>{releaseInfo.name}</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Published</span><span className={styles.rowVal}>{releaseInfo.date}</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Total Downloads</span><span className={`${styles.rowVal} ${styles.check}`}>{releaseInfo.totalDl}</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Release Count</span><span className={styles.rowVal}>{releaseInfo.releaseCount}</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Framework</span><span className={styles.rowVal}>.NET 10 / Avalonia 12</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>License</span><span className={styles.rowVal}>Commercial HWID</span></div>
          </div>
        </section>

        <section className={styles.panel}>
          <h3>Why DEX POS over Legacy POS (GFS)</h3>
          <div className={styles.statList}>
            <div className={styles.statRow}><span className={styles.rowLabel}>UI &amp; Themes</span><span className={`${styles.rowVal} ${styles.check}`}>Dark, Light, Mica, Acrylic</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Product IDs</span><span className={styles.rowVal}>Random 6-digit &amp; UUID v4</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Web Storefront</span><span className={`${styles.rowVal} ${styles.check}`}>Built-in sync &amp; builder</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Staff Permissions</span><span className={styles.rowVal}>16+ granular RBAC toggles</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Auto-Updates</span><span className={`${styles.rowVal} ${styles.check}`}>Startup check + 1-click</span></div>
            <div className={styles.statRow}><span className={styles.rowLabel}>Backups</span><span className={styles.rowVal}>Daily SQLite + DXV3 vault</span></div>
          </div>
        </section>
      </div>

      {/* Features */}
      <div className={styles.divider} id="features">Key Features</div>
      <section className={styles.featuresGrid}>
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className={styles.featureItem}>
              <div className={styles.fIcon}><Icon size={18} /></div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </article>
          );
        })}
      </section>

      {/* Pricing */}
      <div className={styles.divider} id="pricing">Simple Licensing</div>
      <section className={styles.pricingGrid}>
        <article className={styles.priceCard}>
          <div className={styles.priceTitle}>Desktop POS License</div>
          <div className={styles.priceTag}>One-Time <span>/ workstation (HWID)</span></div>
          <p className={styles.dlSub}>Own the offline-first desktop POS outright with no monthly fees required.</p>
          <ul className={styles.priceList}>
            <li><Check size={14} className={styles.check} /> Full Retail, Repair, Clothing &amp; Restaurant modes</li>
            <li><Check size={14} className={styles.check} /> Unlimited products, sales, returns &amp; reports</li>
            <li><Check size={14} className={styles.check} /> Offline ECDSA hardware-locked activation</li>
            <li><Check size={14} className={styles.check} /> Automated daily backups &amp; GFS Excel import</li>
            <li><Check size={14} className={styles.check} /> Free built-in startup update checks</li>
          </ul>
          <a href={releaseInfo.installerUrl} className={`${styles.btn} ${styles.btnGhost}`}>
            <ArrowDown size={15} /> Download &amp; Request Key
          </a>
        </article>

        <article className={`${styles.priceCard} ${styles.priceFeatured}`}>
          <div className={styles.priceTitle}>Managed Web Storefront</div>
          <div className={styles.priceTag}>Subscription <span>/ hosting &amp; maintenance</span></div>
          <p className={styles.dlSub}>Optional online storefront synced with your POS for 69-wilaya Cash on Delivery.</p>
          <ul className={styles.priceList}>
            <li><Check size={14} className={styles.check} /> Managed PostgreSQL database &amp; HTTPS domain</li>
            <li><Check size={14} className={styles.check} /> 6 industry presets + real-time Visual Builder</li>
            <li><Check size={14} className={styles.check} /> Live POS-to-customer chat &amp; order tracking</li>
            <li><Check size={14} className={styles.check} /> Yalidine, Guepex, ZR, Maystro, NOEST &amp; Ecotrack</li>
            <li><Check size={14} className={styles.check} /> Ongoing security updates &amp; priority support</li>
          </ul>
          <a href={releaseInfo.releasePageUrl} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnPrimary}`}>
            <ShieldCheck size={15} /> Contact / Release Notes
          </a>
        </article>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div>
          Copyright (c) 2026 AbdeRaouf Bakhti (Raoufbaa). DEX - DealExpress Commerce Suite.
        </div>
        <div className={styles.footerLinks}>
          <a href={releaseInfo.releasePageUrl} target="_blank" rel="noopener noreferrer">GitHub Releases</a>
          <a href="#downloads">Downloads</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </div>
      </footer>
    </main>
  );
}

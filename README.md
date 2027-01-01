# DEX-Releases

Official public releases, Windows x64 & Linux x64 installers, auto-update feed, and Next.js download portal for **DEX - DealExpress Commerce Suite (Desktop POS)**.

[![Latest Release](https://img.shields.io/github/v/release/Raoufbaa/DEX-Releases?style=flat-square&color=6366f1)](https://github.com/Raoufbaa/DEX-Releases/releases/latest)
[![Total Downloads](https://img.shields.io/github/downloads/Raoufbaa/DEX-Releases/total?style=flat-square&color=10b981)](https://github.com/Raoufbaa/DEX-Releases/releases)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20x64-06b6d4?style=flat-square)](#downloads)
[![Framework](https://img.shields.io/badge/.NET-10%20%2F%20Avalonia%2012-4f46e5?style=flat-square)](#key-features)

![DEX Desktop POS Workstation](public/images/hero-pos-showcase.jpg)

---

## Downloads

| Package | File | Description | Direct Link |
| :--- | :--- | :--- | :--- |
| **Windows x64 Installer** | `DEX_POS_Setup.exe` | Recommended. Inno Setup installer with EULA, Desktop shortcut, and safe uninstall that preserves your database by default. | [Download Latest Installer](https://github.com/Raoufbaa/DEX-Releases/releases/latest/download/DEX_POS_Setup.exe) |
| **Windows x64 Portable** | `DEX-POS-win-x64.zip` | Self-contained `.NET 10` archive. Extract and launch directly without running an installer. | [Download Portable ZIP](https://github.com/Raoufbaa/DEX-Releases/releases/latest/download/DEX-POS-win-x64.zip) |
| **Linux x64 (`.deb`)** | `DEX-POS-linux-x64.deb` | Ubuntu / Debian package (`sudo dpkg -i DEX-POS-linux-x64.deb`). Installs to `/opt/dex-pos` with desktop shortcut. | [Download .deb Package](https://github.com/Raoufbaa/DEX-Releases/releases/latest/download/DEX-POS-linux-x64.deb) |
| **Linux x64 Portable** | `DEX-POS-linux-x64.tar.gz` | Universal self-contained Linux x64 archive (`chmod +x DEX.POS && ./DEX.POS`). | [Download Portable tar.gz](https://github.com/Raoufbaa/DEX-Releases/releases/latest/download/DEX-POS-linux-x64.tar.gz) |

> **Note:** All packages are self-contained (`win-x64` / `linux-x64`). No separate .NET runtime installation is required. On Linux, ensure basic X11/font libraries are present (`libfontconfig1 libx11-6 libice6 libsm6`).

---

## Architecture & Release Pipeline

```mermaid
flowchart LR
    P["Private Source Repo (DEX-POS)"] -->|"repository_dispatch: dex_push"| PREP["prepare (Ubuntu): Read Version from .csproj"]
    PREP --> WIN["build-windows (win-x64 EXE + ZIP)"]
    PREP --> LIN["build-linux (linux-x64 DEB + TAR.GZ)"]
    WIN --> PUB["publish-release"]
    LIN --> PUB
    PUB --> G["GitHub Releases (vX.Y.0 & latest)"]
    PUB --> V["version.json Feed"]
    G -->|"Live download counters"| W["Next.js Download Site (/api/releases)"]
    G -->|"Startup check & update"| D["Installed DEX POS (Win/Linux)"]
    V -->|"Rate-limit fallback"| D
```

---

## Detailed Project Structure

```text
DEX-Releases/
├── .github/
│   └── workflows/
│       └── build-and-release.yml   # Automated CI/CD: checks out private repo, reads <Version> from .csproj,
│                                   # builds .NET 10 single-file EXE, strips PDBs, runs Inno Setup,
│                                   # updates version.json, and publishes versioned + latest releases
├── public/
│   ├── assets/
│   │   ├── dex-icon.ico            # Application & favicon icon
│   │   └── dex-logo.png            # Navbar brand mark
│   ├── images/
│   │   ├── hero-pos-showcase.jpg   # Dark studio POS workstation hero visual
│   │   ├── storefront-showcase.jpg # Laptop + mobile multi-preset storefront showcase
│   │   └── ecosystem-showcase.jpg  # 3D isometric offline POS + cloud sync diagram
│   └── version.json                # Public static fallback metadata for site & POS auto-updater
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── releases/
│   │   │       └── route.js        # GitHub API proxy (15-min cache) summing total, installer,
│   │   │                           # and portable download_count across all releases
│   │   ├── favicon.ico             # Site icon
│   │   ├── globals.css             # Dark theme palette, typography, and layout resets
│   │   ├── layout.jsx              # Root layout, SEO metadata, and global Navbar
│   │   └── page.jsx                # Main landing page: hero, live stats, downloads, showcase,
│   │                               # GFS comparison, features, and pricing overview
│   ├── components/
│   │   └── Navbar.jsx              # Floating glass navigation bar with GitHub Releases link
│   └── styles/
│       ├── Home.module.css         # Responsive CSS Modules for landing page sections
│       └── Navbar.module.css       # Floating glass navbar styling
├── .env.example                    # Environment variable template for Vercel / local dev
├── .gitignore                      # Excludes node_modules, .next, .env*, publish, Output, release-assets
├── jsconfig.json                   # Path alias (@/* -> ./src/*)
├── next.config.mjs                 # Next.js 16 configuration (unoptimized images, no powered-by header)
├── package.json                    # Dependencies (Next.js 16, React 19, lucide-react) & scripts
├── README.md                       # Repository documentation
└── version.json                    # Root version feed read by AutoUpdateService via raw GitHub URL
```

---

## Key Features

### Desktop POS (`DEX.POS.exe`)
- **Offline-First SQLite Engine:** Runs on local WAL-mode SQLite with automated daily backups and encrypted `DXV3` vault exports.
- **Multi-Mode Verticals:** Retail / Superette, PC & Phone Repair Shop (IMEI intake & tickets), Clothing / Shoes (variant matrix), and Restaurant / Pizzeria (kitchen queue).
- **Fast Barcode Checkout:** Auto Caps-Lock / Num-Lock normalization, FTS5 instant search, held carts, split payments, and full keyboard shortcuts (`F2`, `F4`, `F5`, `F8`, `F9`, `F11`).
- **Thermal & A4 Documents:** `58mm`/`80mm` ESC/POS receipts plus `TICKET`, `FACTURE`, `BL`, `DEVIS`, customer returns (`RET`), and supplier returns (`RFR`).
- **Hardened Security & RBAC:** Argon2id password hashing, ECDSA hardware-locked licensing (HWID), 16+ granular staff permissions, and audit logging.
- **Startup Auto-Updater:** Silently checks `DEX-Releases` on launch (~2.5s delay), shows an emerald update pill in the top bar when a newer release is available, and installs upgrades in one click while keeping your data safe.

### Optional Web Storefront Sync
- **6 Industry Theme Presets:** Automatically matches your POS business mode (DEX Signature, Flash Deals, Atelier Nord, La Forneria Pizza, Maison Cacao & Sweets, Stride Lab Footwear) with a live visual drag-and-drop builder.
- **69 Algerian Wilayas COD:** Integrated carrier configs for Yalidine, Guepex, ZR Express, Maystro, NOEST, and Ecotrack plus local riders.
- **Live Chat & Server-Side Checkout:** Real-time customer support routed to POS and server-verified pricing/stock orders.

---

## Installed Runtime Paths

### Windows
| Path | Contents |
| :--- | :--- |
| `C:\Program Files\DEX POS\` | `DEX.POS.exe` (with embedded SQL schema, `en`/`fr` locales, and EULA), `EULA.txt`, and uninstaller (`unins000.exe`). No exposed `database/` or `locales/` folders, and no `.pdb` debug symbols. |
| `%LOCALAPPDATA%\DEX POS\data\` | Local SQLite database (`dex.db`), automatic backups (`backups/`), printer spool (`spool/`), and runtime logs (`crash.log`). Always writable without administrator elevation. |

> Uninstalling **DEX POS** preserves `%LOCALAPPDATA%\DEX POS\data\` by default so sales history is never lost accidentally. Deletion only happens if you explicitly check *"Also delete local POS database & backups (data/)"* during uninstall.

### Linux
| Path | Contents |
| :--- | :--- |
| `/opt/dex-pos/DEX.POS` | Self-contained `linux-x64` binary (symlinked to `/usr/bin/dex-pos`), with desktop entry at `/usr/share/applications/dex-pos.desktop`. |
| `~/.local/share/dex-pos/data/` | Local SQLite database (`dex.db`), automatic backups (`backups/`), printer spool (`spool/`), and runtime logs (`crash.log`). |

```bash
# Install on Ubuntu / Debian
sudo dpkg -i DEX-POS-linux-x64.deb
sudo apt-get install -f   # only if any X11/font dependency is missing

# Or run portable build on any x64 Linux distro
tar -xzf DEX-POS-linux-x64.tar.gz
chmod +x DEX.POS
./DEX.POS
```

---

## Local Development (Download Website)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. To test a production build:

```bash
npm run build
npm start
```

### Environment Variables (`.env.example`)

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `GITHUB_REPO` | No | `Raoufbaa/DEX-Releases` | Public repository queried for live releases and download counts. |
| `GITHUB_TOKEN` | No | *(empty)* | Optional read-only Fine-Grained PAT (`Contents: Read-only`) to raise GitHub API rate limits on Vercel. |
| `DOWNLOADS_BASELINE_TOTAL` | No | `0` | Optional offset added to total download count for pre-GitHub downloads. |
| `DOWNLOADS_BASELINE_INSTALLER` | No | `0` | Optional offset added to installer (`.exe`) download count. |
| `DOWNLOADS_BASELINE_PORTABLE` | No | `0` | Optional offset added to portable (`.zip`) download count. |

---

## GitHub Actions Configuration (Two-Repo Setup)

Set these under **Settings -> Secrets and variables -> Actions**:

| Name | Type | Repo(s) | Value / Purpose |
| :--- | :--- | :--- | :--- |
| `DEX_RELEASES_PAT` | Secret | Both private source repo & `DEX-Releases` | Fine-Grained PAT scoped to both repos (`Contents: Read and write`, `Actions: Read and write`). |
| `SOURCE_REPO_NAME` | Variable | `DEX-Releases` | Optional. Name of the private source repo if not `DEX-POS`. |

Also ensure **Settings -> Actions -> General -> Workflow permissions** is set to **Read and write permissions** on both repositories.

---

## Licensing & Copyright

DEX - DealExpress Commerce Suite is proprietary commercial software governed by its End-User License Agreement (`EULA.txt`), presented during installation and first-run activation.

- **Desktop POS:** One-time hardware-locked commercial license per workstation (HWID).
- **Web Storefront Hosting:** Optional recurring subscription covering cloud hosting and maintenance.

Copyright (c) 2026 **AbdeRaouf Bakhti (Raoufbaa)**. All rights reserved.

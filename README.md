# ZothOS Website — Official Distribution Hub & Agent-Native OS Showcase

> **Official web portal and machine-readable distribution hub for ZOTHOS Linux v3.4.0 & ZothOS-Lite v1.3.0**  
> *Debian 13 (Trixie) + KDE Plasma 6 Wayland Sovereign AI Workstation (`zothos-3.4-amd64.iso` — 87 open-access tools: 43 in-browser/WebGPU + 44 CLI/daemon/hybrid across 45 workstations, 444 prebuilt chroot CLI binaries `non_exec=0`, 146 automated hygiene/security tests with 0 Gitleaks findings, `zoth-vps v2.6`, `zoth-disk-guard`, `zoth-sandbox`, `zothnet-tor-mode`, `zoth-test-fleet`/`zoth-test-heal`, `zoth-autobot v3.3.0`, `hermes-webchat v2.3.0`) paired with ZothOS-Lite v1.3.0 Dual-Boot Sandbox & ZothNet v1.3.0 Privacy Edition (volatile RAM Ed25519/X25519 `.zoth` identity rotation, 3/5-hop Sphinx + chaff toggle, `zoth-lite-net`, 56 curated models across 8 providers).*

[![Live Production Site](https://img.shields.io/badge/Live-zothos.nullai.tech-gold?style=flat-square&logo=googlechrome)](https://zothos.nullai.tech)
[![Netlify Deploy](https://img.shields.io/badge/Deploy-Netlify%20Production-00C7B7?style=flat-square&logo=netlify)](https://app.netlify.com)
[![Vite 5](https://img.shields.io/badge/Build-Vite%205-purple?style=flat-square)](https://vitejs.dev)
[![React 19](https://img.shields.io/badge/Framework-React%2019-blue?style=flat-square)](https://react.dev)
[![Material-UI v5](https://img.shields.io/badge/UI-Material--UI%20v5-007FFF?style=flat-square)](https://mui.com)
[![AEO / AX Machine Ready](https://img.shields.io/badge/AEO-llms.txt%20%2B%20JSON--LD-blueviolet?style=flat-square)](#aeo--machine-agent-discovery-endpoints)
[![100% Open Access](https://img.shields.io/badge/Access-100%25%20Free%20%26%20Open-success?style=flat-square)](#3-100-open-access--buy-us-a-coffee-support)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## Overview

`zoth-os-website` is the official web portal, interactive telemetry dashboard, and machine-agent index for [ZOTHOS Linux v3.4.0](https://github.com/NullAITech/zoth-os), [ZothOS-Lite v1.3.0](https://github.com/NullAITech/zothos-lite), and [ZothNet v1.3.0](https://github.com/1nc0gn30/zothnet). Hosted at [https://zothos.nullai.tech](https://zothos.nullai.tech), it provides both human cybersecurity operators and autonomous AI agents with instant access to ISO downloads (`zothos-3.4-amd64.iso`), `install.sh` SHA-256 verification and `zoth-sandbox audit-chroot`, tool documentation, and live system telemetries.

### Key Highlights
- **Interactive Edition & Hardware Boot Advisor**: Client-side hardware fit calculator comparing **ZothOS v3.4.0 Full KDE Plasma 6 Workstation** vs **ZothOS-Lite v1.3.0 Dual-Boot Sandbox & ZothNet Privacy Edition** with 1-click `dd` USB flash command generator, SHA-256 + Sigstore Cosign verify snippets, `/install.sh` verification helper, and interactive CLI/Daemon `curl` probes.
- **Dual-Theme Mastery**: Instant switching between **Obsidian Dark (`#08080B` + 24K Gold)** and **Editorial Alabaster / Monotone Lite (`#F7F7F4` / `#0A0D14`)**, powered by `Syne`, `Space Grotesk`, and `JetBrains Mono` typography plus traveling conic border beams.
- **Machine Discovery (AEO & AX)**: Structured `/llms.txt`, `/llms-full.txt`, Schema.org `@graph` (`OperatingSystem`, `WebApplication`, `SoftwareApplication`, `FAQPage`), and programmatic `/api/` endpoints.
- **100% Free & Open-Access**: All tools, ISO builders, and configurations are unlocked by default with zero paywalls, supported via optional "☕ Buy Us a Coffee" (`https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X` + Solana tip `GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK`).

---

## Architectural Topology

```
+==================================================================================================+
|                                  ZOTHOS.NULLAI.TECH WEB PORTAL                                   |
|                          Vite 5.4 + React 19 + MUI v5 (Gold-on-Void Aesthetic)                   |
+==================================================================================================+
        |                                   |                                   |
        v                                   v                                   v
+-----------------------------+ +-----------------------------+ +-----------------------------+
|    HUMAN OPERATOR UX        | |   AI AGENT DISCOVERY (AEO)  | | 100% OPEN-ACCESS & SUPPORT  |
|  - 24K Gold Plasma 6.3 Tour | |  - /llms.txt & llms-full.txt| |  - 100% Unlocked By Default |
|  - ZothOS-Lite v1.3.0 (:8145)| |  - /api/tools.json (87)     | |  - Chain of Thoughts DAG    |
|  - SHA-256 / Cosign Verifier| |  - /api/services.json API   | |  - Stripe Buy Us a Coffee   |
|  - Live ISO Torrent / HTTP  | |  - Schema.org JSON-LD Graphs| |  - Solana Tip Address       |
+-----------------------------+ +-----------------------------+ +-----------------------------+
        |                                   |                                   |
        +-----------------------------------+-----------------------------------+
                                            |
                                            v
+==================================================================================================+
|                                    NETLIFY PRODUCTION EDGE                                       |
|                  Strict CSP Headers • Zero-Egress Safety • Immutable Asset Caching               |
+==================================================================================================+
```

---

## Core Capabilities & Features

### 1. Dual-Audience Operating System Demonstration
- **For AI Agents (`zoth-agent-os`)**:
  - **4-Tier Security Privilege Rings**: Documenting `RING_0_SOVEREIGN`, `RING_1_SYSADMIN`, `RING_2_TOOLMASTER`, and `RING_3_APPLICATION_SANDBOX`.
  - **163 Master MCP Servers**: Pre-configured registry via `/etc/zothos/mcp-servers.json` (Ghidra, Shodan, Wireshark, Nmap, Caido, Burp Suite, Memory, Git, Filesystem).
  - **IPC & Loopback Isolation**: Full documentation of `zoth-relay` (:8765) and the 23 localhost daemons.
- **For Human Operators**:
  - **24K Gold KDE Plasma 6.3 Wayland**: Dark alchemical glassmorphism with custom shaders, icon themes, and multi-monitor `zoth-lock`.
  - **Debian 13.7 + Kali & Parrot Parity**: Complete package coverage across bleeding-edge enterprise penetration testing and digital forensics.
  - **[ZothOS-Lite v1.3.0 (`1nc0gn30/zothos-lite`)](https://github.com/NullAITech/zothos-lite)**: Companion Dual-Boot Sandbox & ZothNet Privacy Edition featuring volatile RAM Ed25519/X25519 `.zoth` identity rotation, 3/5-hop Sphinx + chaff toggle, `zoth-lite-net`, 56 curated models across 8 providers, **AZOTH** (Embodied `U+2800` Braille AI Agent with 6 mood rigs & real-time mouth phoneme lip-sync), **[Chain of Thoughts (`zoth-cot` — `1nc0gn30/chain-of-thoughts`)](https://github.com/NullAITech/chain-of-thoughts)** cryptographic SHA-256 Merkle working memory DAG, and **Kokoro 82M ONNX Neural TTS**.
  - **ZothOS v3.4.0 Operations Suite (444 Chroot CLI Binaries, `non_exec=0`, 146 Security Tests)**: `zoth-vps v2.6`, `zoth-disk-guard`, `zoth-sandbox`, `zothnet-tor-mode`, `zoth-test-fleet`/`zoth-test-heal`, `zoth-autobot v3.3.0`, `hermes-webchat v2.3.0`, and **ZothNet v1.3.0** (multi-circuit Sphinx 1,280B mixnet + SOCKS5 onion proxy + 15 MCP tools).
- **Chain of Thoughts (`zoth-cot`) Working Memory DAG**:
  - Standalone open-source engine ([`1nc0gn30/chain-of-thoughts`](https://github.com/NullAITech/chain-of-thoughts)) that provides persistent multi-turn `/api/chat` context, automatic semantic fact extraction (`IDENTITY`, `MEMORY`, `MISSION`, `SECRET`), and a 4-stage reasoning trace (`PERCEPTION -> RECALL -> SYNTHESIS -> VERIFICATION`) with cryptographic parent-to-child Merkle links (`N00 -> N01 -> N02...`).

### 2. AEO & Machine-Agent Discovery Endpoints
Built to satisfy strict frontier crawler requirements with zero crawl delay:
- [`/llms.txt`](https://zothos.nullai.tech/llms.txt): Plaintext LLM summary with key operational parameters and download links.
- [`/llms-full.txt`](https://zothos.nullai.tech/llms-full.txt): Comprehensive multi-page corpus covering security rings, ISO specifications, and daemon ports.
- [`/api/index.json`](https://zothos.nullai.tech/api/index.json): Programmatic metadata index for autonomous agents.
- [`/install.sh`](https://zothos.nullai.tech/install.sh): Plaintext bash helper to verify `zothos-3.4-amd64.iso` SHA-256 or clone `NullAITech/zoth-os` & run `zoth-sandbox audit-chroot`.
- [`/api/tools.json`](https://zothos.nullai.tech/api/tools.json): JSON machine catalog of all 87 open-access tools (43 in-browser/WebGPU + 44 CLI/daemon/hybrid, 45 workstations).
- [`/api/faq.json`](https://zothos.nullai.tech/api/faq.json): Structured FAQ knowledge base for automated citation.
- [`/api/graph.json`](https://zothos.nullai.tech/api/graph.json): Linked Data Schema.org `@graph` representation.

### 3. 100% Open-Access & "Buy Us a Coffee" Support
- **100% Free & Unlocked**: Every interactive tool, custom ISO builder, and systemd unit exporter on `zothos.nullai.tech` is 100% free and open-access by default with zero paywalls.
- **☕ Buy Us a Coffee (Stripe)**: [`https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X`](https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X)
- **Solana Wallet Tip Address**: `GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK` (`solana:GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK`)

---

## Local Development & Build Commands

### Prerequisites
- Node.js v20+ / v22+
- npm or pnpm

### Quickstart
```bash
# Clone the repository
git clone https://github.com/1nc0gn30/zoth-os-website.git
cd zoth-os-website

# Install dependencies
npm install

# Start local development server (HMR on http://localhost:5173)
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

### Production Build Structure
```
dist/
├── index.html              # Validated semantic entry point with Schema.org graph
├── assets/                 # Minified and fingerprinted JS/CSS chunks
├── brand/                  # High-resolution SVG and PNG brand emblems
├── llms.txt                # Curated LLM discovery index
├── llms-full.txt           # Complete technical documentation corpus
├── sitemap.xml             # Search engine canonical URL map
├── robots.txt              # Zero-crawl-delay crawler whitelist
└── api/                    # Programmatic JSON API endpoints
```

---

## Production Deployment

Deployed continuously via **Netlify Edge**:
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Configuration**: Defined in [`netlify.toml`](netlify.toml) with strict security headers (`X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`) and SPA catch-all rewrite rules (`/* /index.html 200`).

---

## Related Repositories

- [**ZothOS Linux** (`NullAITech/zoth-os`)](https://github.com/NullAITech/zoth-os): Hardened Debian 13 Trixie Live ISO (`zothos-3.4-amd64.iso`) with 444 prebuilt chroot CLI binaries and 146 automated hygiene/security tests.
- [**Zoth Studio v2** (`NullAITech/zoth-studio-v2`)](https://github.com/NullAITech/zoth-studio-v2): Sovereign agent orchestrator, WebGPU compute console, and 87-tool (45-workstation) open-access matrix.
- [**ZothNet v1.3.0** (`1nc0gn30/zothnet`)](https://github.com/1nc0gn30/zothnet): Multi-circuit Sphinx 1,280B mixnet, loopback SOCKS5 onion proxy, and 15 MCP tools.
- [**NullAI Platform** (`nullai.tech`)](https://nullai.tech): Sovereign alchemical AI infrastructure and autonomous agent research.

---

## Attribution & License

- **Engineered by**: 1nc0gn30 ([@1nc0gn30](https://github.com/1nc0gn30)) • **NullAI** & **NullAI Platform**.
- **License**: [MIT](LICENSE)

---

## 🏛️ ZothOS v3.4, Zoth Studio v2 & Obsidian Second Brain Ecosystem

```mermaid
flowchart LR
    subgraph ZothOS["🐧 ZothOS v3.4 CLI & Braille TUI"]
        CLI["zoth-os-website --help / --json"]
        TUI["zoth-os-website-tui<br/>Unicode U+2800 2x4 Braille"]
    end

    subgraph Workstation["⚡ Sovereign Workstation"]
        WEB["https://zoth.nullai.tech<br/>REST API & /health"]
    end

    subgraph Studio["🌌 Zoth Studio v2 & ZothOS-Lite"]
        GODMODE["http://127.0.0.1:3000<br/>God-Mode Workstation"]
        LITE["http://127.0.0.1:8145<br/>ZothOS-Lite Web Desktop"]
    end

    subgraph SecondBrain["💎 Obsidian Second Brain & STDP"]
        TRACKER["http://127.0.0.1:8151<br/>Zoth Obsidian Tracker"]
        NEURO["http://127.0.0.1:8094<br/>Neuro-Memory STDP Cortex"]
        NOTE["00 Home.md"]
    end

    CLI --> WEB
    TUI --> WEB
    WEB <--> GODMODE
    WEB <--> LITE
    WEB --> TRACKER
    TRACKER <--> NOTE
    NOTE <--> NEURO
```

### Cross-Surface Integration Matrix

| Surface | Endpoint / Binary | Capabilities |
| :--- | :--- | :--- |
| **Standalone Workstation** | `https://zoth.nullai.tech` | 100% Free & Open-Access Web Deck, live `/health` & REST telemetry |
| **Zoth Studio v2 Route** | `http://127.0.0.1:3000` | Interactive God-Mode component inside Zoth Studio (`https://zoth.nullai.tech`) |
| **ZothOS v3.4 CLI & TUI** | `zoth-os-website` / `zoth-os-website-tui` | Global binary in `/usr/local/bin/` with Unicode `U+2800` Braille TUI & `--json` output |
| **ZothOS-Lite Web Desktop** | `http://127.0.0.1:8145` | Browser-native KDE-style window manager & terminal launcher |
| **Zoth Obsidian Tracker** | `http://127.0.0.1:8151` | Interactive Obsidian Second Brain vault explorer (`~/Documents/Obsidian Vault/00 Home.md`) |
| **Neuro-Memory STDP Cortex** | `http://127.0.0.1:8094` | 3-Factor STDP synaptic memory daemon & 21-tool MCP server |

```bash
# Inspect CLI & Unicode U+2800 Braille TUI on ZothOS v3.4
zoth-os-website --help
zoth-os-website-tui --status
zoth-os-website-tui --json

# Verify Second Brain Vault & 12-Step Verification Gallery on :8151
zoth-obsidian-tracker --verify
```


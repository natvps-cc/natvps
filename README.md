# natvps.cc - Community Toolkit, Benchmarks & Plan Reference

[![Website](https://img.shields.io/badge/Website-natvps.cc-0351FB?style=flat-square)](https://natvps.cc)
[![AI Hub](https://img.shields.io/badge/AI%20Compute-30%20Workloads-1D4ED8?style=flat-square)](https://natvps.cc/ai)
[![Docs](https://img.shields.io/badge/Docs-docs.natvps.cc-0B1220?style=flat-square)](https://docs.natvps.cc)
[![Looking Glass](https://img.shields.io/badge/Looking%20Glass-8%20Nodes%20Live%20RTT-16A34A?style=flat-square)](https://natvps.cc/looking-glass)
[![Status](https://img.shields.io/badge/Status-status.natvps.cc-10B981?style=flat-square)](https://status.natvps.cc)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

Open-source diagnostics, multi-region latency benchmark scripts, WireGuard / Docker configuration examples, and transparent specification tables for **[natvps.cc](https://natvps.cc)** NVMe/SSD NAT LXC, Datacenter & 5G Mobile Carrier NAT KVM, Fractional AMD R9700 & Intel Arc Pro B60 GPUs, Bare-Metal Dedicated Servers, and Instant Game Hosting across **8 data center nodes in 5 countries**: **United States (Philadelphia, PA & Tampa, FL)**, **United Kingdom (Maidenhead)**, **Poland (Warsaw)**, **Lithuania (Vilnius)**, and **Finland (Helsinki)**.

> **Operated by:** `yeyok sp` (Company Reg. No. `307433085`, VAT ID `LT100021218215`, Republic of Lithuania, EU). Independent infrastructure provider ([zero affiliation with natvps.net](https://natvps.cc/blog/natvps-net-alternative)). Available in English, Lithuanian (`/lt`), and Finnish (`/fi`).

---

## Quick CLI Tools

### 1. Pre-Purchase Multi-Region Latency Benchmark (`latency-check.sh`)
Measure live TLS-warmed HTTPS round-trip time from your workstation or server across all eight `natvps.cc` endpoints (`US-PHL`, `US-TPA`, `UK`, `PL`, `LT LXC/GPU`, `LT Datacenter KVM`, `LT 5G Mobile KVM`, `FI`) before deploying:

```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/latency-check.sh | bash
```

Prefer testing in your browser? Open the interactive **[Network Looking Glass](https://natvps.cc/looking-glass)**.

### 2. Inside-Container Readiness Check (`nat-doctor.sh`)
Run inside any `natvps.cc` LXC container or KVM virtual machine to verify cgroup v2 / VM limits, NVMe/SSD disk health, `/dev/net/tun` & `/dev/fuse` devices, outbound IPv4 / routed `/80` IPv6 connectivity, and listening ports:

```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/nat-doctor.sh | bash
```

---

## How `natvps.cc` NAT LXC & KVM Networking Works

Traditional budget VPS providers charge `$3.00-$5.00/mo` just to rent an idle dedicated IPv4 address. On **[natvps.cc](https://natvps.cc/vps)**, Incus LXC containers and Proxmox KVM virtual machines share a high-reputation host or 5G mobile carrier IPv4 while giving you **full inbound and outbound connectivity**:

```mermaid
flowchart LR
    Internet["Public Internet (IPv4 & IPv6)"]
    EdgeTLS["Built-in 80/443 Auto-TLS Proxy (Let's Encrypt + WebSockets)"]
    HostNAT["Host nftables Port Map (20 Ports + 1 SSH)"]
    IPv6Route["Routed /80 IPv6 Subnet (USA Tampa & Finland)"]
    Instance["Your Incus LXC or Proxmox KVM Server (NVMe/SSD · TUN/TAP · Docker)"]

    Internet -->|"https://app.yourdomain.com"| EdgeTLS --> Instance
    Internet -->|"Shared IPv4 : Your Forwarded Ports"| HostNAT --> Instance
    Internet -->|"Native Public IPv6"| IPv6Route --> Instance
```

- **20 Ports + 1 SSH Port:** `20` exclusive TCP/UDP IPv4 ports + `1` dedicated SSH port (`10-20` ports + `1` SSH on 5G KVM) forwarded to your instance with live Port Forwarding management in [my.natvps.cc](https://my.natvps.cc).
- **Included 80/443 Auto-TLS Reverse Proxy (3 to 50 Domains):** Point an `A` record to your node and map `app.yourdomain.com -> internal port` in 1 click. Automatic Let's Encrypt HTTPS, HTTP/2, and WebSockets activate in ~10 seconds.
- **Routed `/80` IPv6 Subnet (`2^48` Addresses):** Included out of the box in **Tampa (US)** and **Helsinki (FI)** (all 8 nodes include IPv4 NAT + 80/443 Auto-TLS).
- **Optional 1:1 Dedicated IPv4 Add-On:** Upgrade any LXC, KVM, GPU, or Game Server with an exclusive public IPv4 (`$5.49/mo` in Lithuania or `$7.49/mo` in US/DE/NL/SE `+ $1/TB/mo`).
- **70 Pre-Built 1-Click Apps on Both LXC & KVM:** WireGuard & AmneziaWG (instant QR codes), Tailscale Exit Node, 3x-ui, `frps`, Headscale, Caddy, Docker + Dockge, Uptime Kuma, Beszel, Vaultwarden, Gitea, Forgejo, PocketBase, n8n, Ollama, Open WebUI, OpenClaw, and more. See the [1-Click Apps Directory](https://natvps.cc/apps) and [30 Self-Hosted AI Workload Guides](https://natvps.cc/ai).
- **Client REST API & Remote MCP Server:** Automate deployments, power actions, rebuilds, snapshots, port rules, and Auto-TLS domains programmatically via `https://my.natvps.cc/api/v1/client` or connect AI coding agents directly to `https://my.natvps.cc/api/v1/mcp` ([AI Agent & API Docs](https://docs.natvps.cc/ai-agents)).

---

## Data Centers & Hardware (8 Nodes · 5 Countries)

| Node / Region | Virtualization | Hardware | Storage & Uplink | Subnet IPv4 | IPv6 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **USA (Philadelphia, PA)** | NAT LXC, NAT KVM & Games | **AMD Ryzen 7 5700G** | Enterprise NVMe · 1 Gbps | `23.175.144.*` | IPv4 + 80/443 Auto-TLS |
| **USA (Tampa, FL)** | Micro NAT LXC & Games | **AMD EPYC 7742** | Enterprise NVMe · 1 Gbps | `160.202.65.*` | Dedicated `/80` |
| **United Kingdom (Maidenhead)** | NAT LXC, NAT KVM & Games | **Intel Xeon E-2388G** | Enterprise SSD · 1 Gbps | `95.154.244.*` | IPv4 + 80/443 Auto-TLS |
| **Poland (Warsaw, EU)** | NAT LXC, NAT KVM & Games | **AMD Ryzen 5 3600** | Enterprise SSD + Bulk HDD · 1 Gbps | `195.3.221.*` | IPv4 + 80/443 Auto-TLS |
| **Lithuania (Vilnius, EU)** | NAT LXC, Fractional GPU & Games | **AMD Ryzen 9 5950X** + **Radeon AI PRO R9700 (32 GB)** & **Intel Arc Pro B60 (24 GB)** | RAID-1 NVMe · Telia Fiber 1 Gbps | `78.58.163.*` | IPv4 + 80/443 Auto-TLS |
| **Lithuania KVM (Vilnius, EU)** | Datacenter NAT KVM & LXC | **2x Intel Xeon E5-2690 v4** (ECC DDR4) | Enterprise SSD + Daily PBS · 1 Gbps | `84.32.25.*` | IPv4 + 80/443 Auto-TLS |
| **Lithuania 5G (Vilnius, EU)** | 5G Mobile NAT KVM | **Intel Core i5-9500T** | Samsung NVMe · Telia 5G Mobile 1 Gbps | `188.69.251.*` | IPv4 + 80/443 Auto-TLS |
| **Finland (Helsinki, EU)** | NAT LXC & Games | **Intel Core i7-7700** | RAID-1 NVMe · Hetzner 1 Gbps | `95.217.39.*` | Dedicated `/80` |

See **[BENCHMARKS.md](./BENCHMARKS.md)** for full storage, isolation, and reproducible `YABS` / `fio` benchmark instructions.

---

## Plans & Multi-Year Pricing Overview (89 Catalog SKUs)

`$0.00` payment gateway fees, all-in VAT-inclusive pricing, same low recurring renewal rate, and zero surprise overage charges. Complete multi-cycle tables and direct checkout links are in **[PRICING.md](./PRICING.md)** (live machine-readable feed: [`https://natvps.cc/plans.json`](https://natvps.cc/plans.json)).

### 1. Micro & High-RAM NAT LXC Plans (USA, UK, Poland, Lithuania & Finland)

| Plan | vCPU & RAM | NVMe / SSD | Bandwidth | Domains | Regions | Base Price | Multi-Year Lowest |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[LXC-NAT-256](https://natvps.cc/vps)** | 1 vCore · 256 MB | 6 GB | 800 GB/mo | 3 | US-PHL · US-TPA · UK · PL · LT · FI | **$5.50/yr** (`$0.46/mo`) | **$13.20 / 3 yrs** (`$0.37/mo`) |
| **[LXC-NAT-512](https://natvps.cc/vps)** | 1 vCore · 512 MB | 10 GB | 1 TB/mo | 5 | US-PHL · US-TPA · UK · PL · LT · FI | **$7.00/yr** (`$0.58/mo`) | **$16.80 / 3 yrs** (`$0.47/mo`) |
| **[LXC-NAT-1G](https://natvps.cc/vps)** | 1 vCore · 1 GB | 20 GB | 1.5 TB/mo | 10 | US-PHL · US-TPA · UK · PL · LT · FI | **$11.99/yr** (`$1.00/mo`) | **$28.78 / 3 yrs** (`$0.80/mo`) |
| **[LXC-NAT-2G](https://natvps.cc/vps)** | 2 vCores · 2 GB | 35 GB | 2.5 TB/mo | 15 | US-PHL · US-TPA · UK · PL · LT · FI | **$17.99/yr** (`$1.50/mo`) | **$43.18 / 3 yrs** (`$1.20/mo`) |
| **[LXC-NAT-4G](https://natvps.cc/vps)** | 2 vCores · 4 GB | 50 GB | 4 TB/mo | 20 | US-PHL · UK · PL · LT · FI | **$2.99/mo** (`$29.90/yr`) | **$53.82 / 2 yrs** (`$2.24/mo`) |
| **[LXC-NAT-8G](https://natvps.cc/vps)** | 4 vCores · 8 GB | 90 GB | 6 TB/mo | 30 | US-PHL · UK · PL · LT · FI | **$5.49/mo** (`$54.90/yr`) | **$98.82 / 2 yrs** (`$4.12/mo`) |
| **[LXC-NAT-16G](https://natvps.cc/vps)** | 6 vCores · 16 GB | 160 GB | 10 TB/mo | 40 | US-PHL · UK · PL · LT · FI | **$9.99/mo** (`$99.90/yr`) | **$179.82 / 2 yrs** (`$7.49/mo`) |

### 2. Datacenter NAT KVM Plans (USA Philadelphia, UK Maidenhead, Poland Warsaw & Lithuania Vilnius)

| Plan | vCPU & RAM | NVMe / SSD | Bandwidth | Domains | Regions | Base Price | Multi-Term Lowest |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[KVM-NAT-300M](https://natvps.cc/vps?virt=kvm#tariffs)** | 1 vCore · 300 MB | 5 GB | 800 GB/mo | 3 | US · UK · PL · LT | **$6.99/yr** (`$0.58/mo`) | **$13.28 / 2 yrs** (`$0.55/mo`) |
| **[KVM-NAT-512M](https://natvps.cc/vps?virt=kvm#tariffs)** | 1 vCore · 512 MB | 5 GB | 1 TB/mo | 5 | US · UK · PL · LT | **$9.99/yr** (`$0.83/mo`) | **$18.98 / 2 yrs** (`$0.79/mo`) |
| **[KVM-NAT-1G](https://natvps.cc/vps?virt=kvm#tariffs)** | 1 vCore · 1 GB | 7 GB | 1 TB/mo | 10 | US · UK · PL · LT | **$13.99/yr** (`$1.17/mo`) | **$26.58 / 2 yrs** (`$1.11/mo`) |
| **[KVM-NAT-2G](https://natvps.cc/vps?virt=kvm#tariffs)** | 2 vCores · 2 GB | 15 GB | 1.5 TB/mo | 15 | US · UK · PL · LT | **$22.99/yr** (`$1.92/mo`) | **$43.68 / 2 yrs** (`$1.82/mo`) |
| **[KVM-NAT-4G](https://natvps.cc/vps?virt=kvm#tariffs)** | 2 vCores · 4 GB | 30 GB | 2 TB/mo | 20 | US · UK · PL · LT | **$3.99/mo** (`$39.90/yr`) | **$76.61 / 2 yrs** (`$3.19/mo`) |
| **[KVM-NAT-8G](https://natvps.cc/vps?virt=kvm#tariffs)** | 4 vCores · 8 GB | 60 GB | 3 TB/mo | 30 | US · UK · PL · LT | **$6.99/mo** (`$69.90/yr`) | **$134.21 / 2 yrs** (`$5.59/mo`) |
| **[KVM-NAT-16G](https://natvps.cc/vps?virt=kvm#tariffs)** | 6 vCores · 16 GB | 120 GB | 5 TB/mo | 40 | US · UK · PL · LT | **$12.99/mo** (`$129.90/yr`) | **$249.41 / 2 yrs** (`$10.39/mo`) |
| **[KVM-NAT-32G](https://natvps.cc/vps?virt=kvm#tariffs)** | 8 vCores · 32 GB | 240 GB | 8 TB/mo | 50 | LT | **$23.99/mo** (`$239.90/yr`) | **$460.61 / 2 yrs** (`$19.19/mo`) |

### 3. 5G Mobile Carrier NAT KVM Plans (Vilnius, Lithuania · Telia 5G Mobile IP)

| Plan | vCPU & RAM | NVMe | Bandwidth | Ports & Domains | Monthly | Annual / 2-Year Lowest |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[5G-KVM-512M](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 1 vCore · 512 MB | 10 GB | **300 GB/mo** | 10 Ports · 3 Dom | **$4.99/mo** | **$49.90/yr** · **$89.82/2yr** (`$3.74/mo`) |
| **[5G-KVM-1G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 1 vCore · 1 GB | 15 GB | **500 GB/mo** | 15 Ports · 5 Dom | **$7.99/mo** | **$79.90/yr** · **$143.82/2yr** (`$5.99/mo`) |
| **[5G-KVM-2G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 2 vCores · 2 GB | 25 GB | **800 GB/mo** | 20 Ports · 10 Dom | **$13.99/mo** | **$139.90/yr** · **$251.82/2yr** (`$10.49/mo`) |
| **[5G-KVM-4G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 2 vCores · 4 GB | 45 GB | **1.2 TB/mo** | 20 Ports · 15 Dom | **$24.99/mo** | **$249.90/yr** · **$449.82/2yr** (`$18.74/mo`) |
| **[5G-KVM-8G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 3 vCores · 8 GB | 80 GB | **2 TB/mo** | 20 Ports · 20 Dom | **$39.99/mo** | **$399.90/yr** · **$719.82/2yr** (`$29.99/mo`) |
| **[5G-KVM-16G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 4 vCores · 16 GB | 140 GB | **3 TB/mo** | 20 Ports · 30 Dom | **$69.99/mo** | **$699.90/yr** · **$1,259.82/2yr** (`$52.49/mo`) |

### 4. Fractional GPU Slices (AMD Radeon AI PRO R9700 & Intel Arc Pro B60 · Weekly Passes + Monthly)

Hardware-isolated GDDR6 VRAM slices (`cgroup v2 dmem.max`) in Vilnius, Lithuania with flexible **7-day weekly passes** (ideal for LoRA fine-tuning, benchmarks, and model evaluation) or discounted monthly/multi-year billing:

| Plan | GPU Architecture & Dedicated VRAM | vCPU & RAM | NVMe | Transfer | Weekly Pass | Monthly | 2-Year Lowest |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[LXC-GPU-2G](https://natvps.cc/vps?gpu=1#tariffs)** | **AMD R9700 · 2 GB GDDR6** | 1 vC · 4 GB | 20 GB | 2 TB/mo | **$4.99/wk** | **$14.99/mo** | **$323.78/2yr** (`$13.49/mo`) |
| **[LXC-GPU-4G](https://natvps.cc/vps?gpu=1#tariffs)** | **AMD R9700 · 4 GB GDDR6** | 2 vC · 8 GB | 40 GB | 3 TB/mo | **$8.99/wk** | **$25.99/mo** | **$561.38/2yr** (`$23.39/mo`) |
| **[LXC-GPU-8G](https://natvps.cc/vps?gpu=1#tariffs)** | **AMD R9700 · 8 GB GDDR6** | 4 vC · 16 GB | 80 GB | 5 TB/mo | **$15.99/wk** | **$47.99/mo** | **$1,036.58/2yr** (`$43.19/mo`) |
| **[LXC-GPU-16G](https://natvps.cc/vps?gpu=1#tariffs)** | **AMD R9700 · 16 GB GDDR6** | 8 vC · 32 GB | 150 GB | 10 TB/mo | **$29.99/wk** | **$90.99/mo** | **$1,965.38/2yr** (`$81.89/mo`) |
| **[LXC-B60-2G](https://natvps.cc/vps?gpu=1#tariffs)** *(Upcoming)* | **Intel Arc Pro B60 · 2 GB GDDR6** | 1 vC · 4 GB | 20 GB | 2 TB/mo | **$2.99/wk** | **$9.49/mo** | **$204.98/2yr** (`$8.54/mo`) |
| **[LXC-B60-4G](https://natvps.cc/vps?gpu=1#tariffs)** *(Upcoming)* | **Intel Arc Pro B60 · 4 GB GDDR6** | 2 vC · 8 GB | 40 GB | 3 TB/mo | **$5.49/wk** | **$16.49/mo** | **$356.18/2yr** (`$14.84/mo`) |
| **[LXC-B60-12G](https://natvps.cc/vps?gpu=1#tariffs)** *(Upcoming)* | **Intel Arc Pro B60 · 12 GB GDDR6** | 6 vC · 24 GB | 120 GB | 8 TB/mo | **$14.49/wk** | **$42.99/mo** | **$928.58/2yr** (`$38.69/mo`) |
| **[LXC-B60-24G](https://natvps.cc/vps?gpu=1#tariffs)** *(Upcoming)* | **Intel Arc Pro B60 · 24 GB Full Card** | 8 vC · 32 GB | 200 GB | 12 TB/mo | **$24.99/wk** | **$74.99/mo** | **$1,619.78/2yr** (`$67.49/mo`) |

### 5. Bare-Metal Dedicated Servers, Dedicated IPv4 Add-On & Game Hosting

- **[Bare-Metal Dedicated Servers](https://natvps.cc/dedicated) (`from $79/mo`, Vilnius, LT · 1 Dedicated IPv4 · Unlimited @ 1 Gbps):**
  - **Apple Mac mini M6** (16 GB Unified RAM · 256 GB NVMe): **`$79/mo`** *(Waitlist / Notify Me)*
  - **Apple Mac mini M5 Pro** (48 GB Unified RAM · 512 GB NVMe): **`$179/mo`** *(Waitlist / Notify Me)*
  - **AMD Strix Halo 128GB** (16C CPU / 40C Radeon GPU · 128 GB Unified RAM · 2 TB NVMe): **`$219/mo`** *(Waitlist / Notify Me)*
  - **Intel Core i5-9500T** (6C/6T · configurable `8 GB` to `64 GB` DDR4 RAM & `240 GB` SSD to `2x2 TB` RAID NVMe · Static Telia Mobile Carrier IPv4): **`$89/mo` to `$292/mo`**
- **[Self-Hosted Open-Weight AI Hub](https://natvps.cc/ai) (30 Workloads):** Hardware sizing & 1-Click setup guides for DeepSeek-R1/V4, Qwen3.8/Qwen4, OpenAI GPT-OSS, Llama 4 Scout, Google Gemma 4, Mistral 4 & Devstral, Kimi K2.5 & GLM-5, FLUX.2, ComfyUI, Wan 2.2 & LTX-2.5, Kokoro TTS, LiveKit, Qdrant, pgvector, Milvus, Browser-Use, OpenHands, Dify, Unsloth, Ollama, vLLM, and llama.cpp.
- **[Dedicated Game Servers](https://natvps.cc/game-servers) (`from $2.99/mo`):** Instant Pterodactyl Wings deployment across 42+ titles / 138 tiers in **USA, UK, Poland, Lithuania, and Finland** (SixM, FiveM, Minecraft, Hytale, CS2, Rust, Valheim, Palworld, Terraria, Factorio, Satisfactory).
- **[Optional 1:1 Dedicated IPv4 Add-On](https://docs.natvps.cc/ipv4-ports#dedicated-ipv4-addon):** `$5.49/mo` (Lithuania) or `$7.49/mo` (US/DE/NL/SE) `+ $1.00/TB/mo` attachable to any active instance.

---

## Repository Contents

- [`scripts/latency-check.sh`](./scripts/latency-check.sh) - Multi-region HTTPS 204 round-trip latency tester across all 8 nodes (`ping-usphl`, `ping-us`, `ping-uk`, `ping-pl`, `ping-lt`, `ping-ltkvm`, `ping-lt5g`, `ping-fi`).
- [`scripts/nat-doctor.sh`](./scripts/nat-doctor.sh) - Inside-instance diagnostic tool for limits, TUN/FUSE devices, IPv4/IPv6 egress, and active ports.
- [`examples/wireguard-nat/wg0.conf.example`](./examples/wireguard-nat/wg0.conf.example) - Sample WireGuard server configuration mapped to an allocated NAT UDP port.
- [`examples/docker-compose/uptime-kuma-auto-tls.yml`](./examples/docker-compose/uptime-kuma-auto-tls.yml) - Sample Docker Compose web service paired with `80/443` Auto-TLS domain routing.
- [`PRICING.md`](./PRICING.md) - Complete multi-year pricing tables and direct checkout links across all 89 LXC, KVM, 5G, Fractional GPU, and Bare-Metal Dedicated SKUs.
- [`BENCHMARKS.md`](./BENCHMARKS.md) - Regional hardware specs across all 8 nodes, LXC & Proxmox KVM isolation architecture, and reproducible benchmark commands.

---

## Official Links

- **Website:** [https://natvps.cc](https://natvps.cc)
- **NAT LXC, KVM & Fractional GPU Plans:** [https://natvps.cc/vps](https://natvps.cc/vps)
- **Self-Hosted Open-Weight AI Hub (30 Workloads):** [https://natvps.cc/ai](https://natvps.cc/ai)
- **Bare-Metal Dedicated Servers:** [https://natvps.cc/dedicated](https://natvps.cc/dedicated)
- **Dedicated Game Servers:** [https://natvps.cc/game-servers](https://natvps.cc/game-servers)
- **Documentation, REST API & MCP Server Guides:** [https://docs.natvps.cc](https://docs.natvps.cc)
- **Live Looking Glass:** [https://natvps.cc/looking-glass](https://natvps.cc/looking-glass)
- **Machine-Readable Catalog (`plans.json`):** [https://natvps.cc/plans.json](https://natvps.cc/plans.json)
- **GitHub Pages Reference:** [https://natvps-cc.github.io/natvps/](https://natvps-cc.github.io/natvps/)

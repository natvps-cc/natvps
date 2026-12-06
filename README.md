# natvps.cc - Community Toolkit, Benchmarks & Plan Reference

[![Website](https://img.shields.io/badge/Website-natvps.cc-0351FB?style=flat-square)](https://natvps.cc)
[![Docs](https://img.shields.io/badge/Docs-docs.natvps.cc-0B1220?style=flat-square)](https://docs.natvps.cc)
[![Looking Glass](https://img.shields.io/badge/Looking%20Glass-Live%20RTT-16A34A?style=flat-square)](https://natvps.cc/looking-glass)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

Open-source container diagnostics, latency benchmark scripts, WireGuard / Docker configuration examples, and transparent specification tables for **[natvps.cc](https://natvps.cc)** infrastructure across the **United States (Tampa, FL)**, **Lithuania (Vilnius)**, and **Finland (Helsinki)**.

> **Operated by:** `yeyok sp` (Company Reg. No. `307433085`, Republic of Lithuania, EU). Independent infrastructure provider ([zero affiliation with natvps.net](https://natvps.cc/blog/natvps-net-alternative)).

---

## Quick CLI Tools

### 1. Pre-Purchase Multi-Region Latency Benchmark (`latency-check.sh`)
Measure live TLS-warmed HTTPS round-trip time from your workstation or server to all three `natvps.cc` regions before deploying:

```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/latency-check.sh | bash
```

Prefer testing in your browser? Open the interactive **[Network Looking Glass](https://natvps.cc/looking-glass)**.

### 2. Inside-Container Readiness Check (`nat-doctor.sh`)
Run inside any `natvps.cc` container to verify cgroup v2 limits, Btrfs NVMe disk health, `/dev/net/tun` & `/dev/fuse` devices, outbound IPv4 / routed `/80` IPv6 connectivity, and listening ports:

```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/nat-doctor.sh | bash
```

---

## How `natvps.cc` NAT LXC Networking Works

Traditional budget VPS providers charge `$3.00-$5.00/mo` just to rent an idle dedicated IPv4 address. On **[natvps.cc](https://natvps.cc/vps)**, containers share a high-reputation host IPv4 while giving you **full inbound and outbound connectivity**:

```mermaid
flowchart LR
    Internet["Public Internet (IPv4 & IPv6)"]
    EdgeTLS["Built-in 80/443 Auto-TLS Proxy (Let's Encrypt + WebSockets)"]
    HostNAT["Host nftables Port Map (20 TCP/UDP Ports + 1 SSH)"]
    IPv6Route["Routed /80 IPv6 Subnet (USA & Finland)"]
    Container["Your Incus LXC Container (NVMe · TUN/TAP · Docker)"]

    Internet -->|"https://app.yourdomain.com"| EdgeTLS --> Container
    Internet -->|"Shared IPv4 : Your 20 Ports"| HostNAT --> Container
    Internet -->|"Native Public IPv6"| IPv6Route --> Container
```

- **20 Dedicated TCP/UDP IPv4 Ports + 1 SSH Port:** Forwarded exclusively to your container with live port-rule management in [my.natvps.cc](https://my.natvps.cc).
- **Included 80/443 Auto-TLS Reverse Proxy (3 to 40 Domains):** Point an `A` record to your node and map `app.yourdomain.com -> internal port` in 1 click. Automatic Let's Encrypt HTTPS, HTTP/2, and WebSockets activate in ~10 seconds with clean URLs (no `:24510` port numbers required).
- **Routed `/80` IPv6 Subnet (`2^48` Addresses):** Included out of the box in **Tampa (US)** and **Helsinki (FI)**.
- **70 Pre-Built 1-Click Apps (`<5s` Deploy):** WireGuard & AmneziaWG (with instant QR codes), Tailscale Exit Node, 3x-ui, `frps`, Headscale, Caddy, Docker + Dockge, Uptime Kuma, Beszel, Vaultwarden, Gitea, Forgejo, PocketBase, n8n, Ollama, and more. See the full [1-Click Apps Directory](https://natvps.cc/apps).

---

## Data Centers & Hardware

| Region | Hardware | Storage & Port | Subnet IPv4 | IPv6 |
| :--- | :--- | :--- | :--- | :--- |
| **United States (Tampa, FL)** | **AMD EPYC 7742** | Enterprise NVMe · 1 Gbps | `160.202.65.*` | Dedicated `/80` |
| **Lithuania (Vilnius, EU)** | **AMD Ryzen 9 5950X** + **Radeon AI PRO R9700 (32 GB)** | RAID-1 NVMe · Telia Fiber 1 Gbps | `78.58.163.*` | IPv4 + 80/443 Auto-TLS |
| **Finland (Helsinki, EU)** | **Intel Core i7-7700** | RAID-1 NVMe · 1 Gbps | `95.217.39.*` | Dedicated `/80` |

See **[BENCHMARKS.md](./BENCHMARKS.md)** for full storage, isolation, and reproducible `YABS` / `fio` benchmark instructions.

---

## Plans & Multi-Year Pricing Overview

`$0.00` payment gateway fees, same low recurring renewal price, and zero surprise overage charges. Full details and direct checkout links are in **[PRICING.md](./PRICING.md)**.

### 1. Micro NAT LXC Plans (USA, Lithuania & Finland)

| Plan | vCPU & RAM | NVMe | Bandwidth | Domains | 1 Year | 2 Years (`-10%`) | 3 Years (`-20%`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[LXC-NAT-256](https://natvps.cc/vps)** | 1 vCore · 256 MB | 6 GB | 800 GB/mo | 3 | **$5.50** (`$0.46/mo`) | **$9.90** (`$0.41/mo`) | **$13.20** (`$0.37/mo`) |
| **[LXC-NAT-512](https://natvps.cc/vps)** | 1 vCore · 512 MB | 10 GB | 1 TB/mo | 5 | **$7.00** (`$0.58/mo`) | **$12.60** (`$0.53/mo`) | **$16.80** (`$0.47/mo`) |
| **[LXC-NAT-1G](https://natvps.cc/vps)** | 1 vCore · 1 GB | 20 GB | 1.5 TB/mo | 10 | **$11.99** (`$1.00/mo`) | **$21.58** (`$0.90/mo`) | **$28.78** (`$0.80/mo`) |
| **[LXC-NAT-2G](https://natvps.cc/vps)** | 2 vCores · 2 GB | 35 GB | 2.5 TB/mo | 15 | **$17.99** (`$1.50/mo`) | **$32.38** (`$1.35/mo`) | **$43.18** (`$1.20/mo`) |

### 2. High-RAM NAT LXC Plans (Lithuania & Finland)

| Plan | Specs | 1 Month | 3 Months (`-5%`) | 6 Months (`-10%`) | 1 Year (`-17%`) | 2 Years (`-25%`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[LXC-NAT-4G](https://natvps.cc/vps?loc=lt#tariffs)** | 2 vC · 4 GB · 50 GB NVMe · 4 TB · 20 Dom | **$2.99** | **$8.52** | **$16.15** | **$29.90** | **$53.82** (`$2.24/mo`) |
| **[LXC-NAT-8G](https://natvps.cc/vps?loc=lt#tariffs)** | 4 vC · 8 GB · 90 GB NVMe · 6 TB · 30 Dom | **$5.49** | **$15.65** | **$29.65** | **$54.90** | **$98.82** (`$4.12/mo`) |
| **[LXC-NAT-16G](https://natvps.cc/vps?loc=lt#tariffs)** | 6 vC · 16 GB · 160 GB NVMe · 10 TB · 40 Dom | **$9.99** | **$28.47** | **$53.95** | **$99.90** | **$179.82** (`$7.49/mo`) |

### 3. Shared AMD R9700 GPU Slices, Game Hosting & Bare-Metal

- **[Shared AMD Radeon AI PRO R9700 GPU LXC](https://natvps.cc/vps?loc=lt#tariffs) (Vilnius, LT):** `4 GB` (`$12.99/mo`), `8 GB` (`$24.99/mo`), and `16 GB` (`$44.99/mo`) dedicated GDDR6 VRAM slices for Ollama, Open WebUI, and ROCm/Vulkan inference.
- **[Dedicated Game Servers](https://natvps.cc/game-servers) (`from $2.99/mo`):** Instant deployment across 50+ titles (Minecraft, Hytale, CS2, Rust, Valheim, Palworld, Terraria, Factorio, Satisfactory).
- **[Bare-Metal Dedicated Servers](https://natvps.cc/dedicated) (`from $89/mo`):** Unshared Intel Core hardware in Vilnius with an exclusive **Static Telia Mobile Carrier IPv4**.

---

## Repository Contents

- [`scripts/latency-check.sh`](./scripts/latency-check.sh) - Multi-region HTTPS 204 round-trip latency tester (`ping-us`, `ping-lt`, `ping-fi`).
- [`scripts/nat-doctor.sh`](./scripts/nat-doctor.sh) - Inside-container diagnostic tool for NAT LXC limits, TUN/FUSE devices, IPv4/IPv6 egress, and active ports.
- [`examples/wireguard-nat/wg0.conf.example`](./examples/wireguard-nat/wg0.conf.example) - Sample WireGuard server configuration mapped to an allocated NAT UDP port.
- [`examples/docker-compose/uptime-kuma-auto-tls.yml`](./examples/docker-compose/uptime-kuma-auto-tls.yml) - Sample Docker Compose web service paired with `80/443` Auto-TLS domain routing.
- [`PRICING.md`](./PRICING.md) - Complete multi-year pricing tables and direct checkout links.
- [`BENCHMARKS.md`](./BENCHMARKS.md) - Regional hardware specs, container isolation architecture, and reproducible benchmark commands.

---

## Official Links

- **Website:** [https://natvps.cc](https://natvps.cc)
- **NAT LXC & Shared GPU Plans:** [https://natvps.cc/vps](https://natvps.cc/vps)
- **Dedicated Game Servers:** [https://natvps.cc/game-servers](https://natvps.cc/game-servers)
- **Bare-Metal Mobile IP Servers:** [https://natvps.cc/dedicated](https://natvps.cc/dedicated)
- **Documentation & Tutorials:** [https://docs.natvps.cc](https://docs.natvps.cc)
- **Live Looking Glass:** [https://natvps.cc/looking-glass](https://natvps.cc/looking-glass)
- **GitHub Pages Reference:** [https://natvps-cc.github.io/natvps/](https://natvps-cc.github.io/natvps/)

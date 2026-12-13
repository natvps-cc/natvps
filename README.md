# natvps.cc - Community Toolkit, Benchmarks & Plan Reference

[![Website](https://img.shields.io/badge/Website-natvps.cc-0351FB?style=flat-square)](https://natvps.cc)
[![Docs](https://img.shields.io/badge/Docs-docs.natvps.cc-0B1220?style=flat-square)](https://docs.natvps.cc)
[![Looking Glass](https://img.shields.io/badge/Looking%20Glass-Live%20RTT-16A34A?style=flat-square)](https://natvps.cc/looking-glass)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

Open-source diagnostics, multi-region latency benchmark scripts, WireGuard / Docker configuration examples, and transparent specification tables for **[natvps.cc](https://natvps.cc)** NVMe NAT LXC, Datacenter & 5G Mobile NAT KVM, Shared AMD R9700 GPU, and Game Hosting across the **United States (Tampa, FL)**, **Lithuania (Vilnius)**, and **Finland (Helsinki)**.

> **Operated by:** `yeyok sp` (Company Reg. No. `307433085`, VAT ID `LT100021218215`, Republic of Lithuania, EU). Independent infrastructure provider ([zero affiliation with natvps.net](https://natvps.cc/blog/natvps-net-alternative)).

---

## Quick CLI Tools

### 1. Pre-Purchase Multi-Region Latency Benchmark (`latency-check.sh`)
Measure live TLS-warmed HTTPS round-trip time from your workstation or server across all five `natvps.cc` endpoints (`US`, `LT LXC/GPU`, `LT Datacenter KVM`, `LT 5G Mobile KVM`, `FI`) before deploying:

```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/latency-check.sh | bash
```

Prefer testing in your browser? Open the interactive **[Network Looking Glass](https://natvps.cc/looking-glass)**.

### 2. Inside-Container Readiness Check (`nat-doctor.sh`)
Run inside any `natvps.cc` instance to verify cgroup v2 / VM limits, NVMe/SSD disk health, `/dev/net/tun` & `/dev/fuse` devices, outbound IPv4 / routed `/80` IPv6 connectivity, and listening ports:

```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/nat-doctor.sh | bash
```

---

## How `natvps.cc` NAT LXC & KVM Networking Works

Traditional budget VPS providers charge `$3.00-$5.00/mo` just to rent an idle dedicated IPv4 address. On **[natvps.cc](https://natvps.cc/vps)**, LXC containers and Proxmox KVM virtual machines share a high-reputation host or 5G carrier IPv4 while giving you **full inbound and outbound connectivity**:

```mermaid
flowchart LR
    Internet["Public Internet (IPv4 & IPv6)"]
    EdgeTLS["Built-in 80/443 Auto-TLS Proxy (Let's Encrypt + WebSockets)"]
    HostNAT["Host nftables Port Map (10-20 TCP/UDP Ports + 1 SSH)"]
    IPv6Route["Routed /80 IPv6 Subnet (USA & Finland)"]
    Instance["Your Incus LXC or Proxmox KVM Server (NVMe/SSD · TUN/TAP · Docker)"]

    Internet -->|"https://app.yourdomain.com"| EdgeTLS --> Instance
    Internet -->|"Shared IPv4 : Your Forwarded Ports"| HostNAT --> Instance
    Internet -->|"Native Public IPv6"| IPv6Route --> Instance
```

- **Dedicated TCP/UDP IPv4 Ports + 1 SSH Port:** `20 + 1` ports (`10-20 + 1` on 5G KVM) forwarded exclusively to your instance with live Port Forwarding management in [my.natvps.cc](https://my.natvps.cc).
- **Included 80/443 Auto-TLS Reverse Proxy (3 to 50 Domains):** Point an `A` record to your node and map `app.yourdomain.com -> internal port` in 1 click. Automatic Let's Encrypt HTTPS, HTTP/2, and WebSockets activate in ~10 seconds.
- **Routed `/80` IPv6 Subnet (`2^48` Addresses):** Included out of the box in **Tampa (US)** and **Helsinki (FI)**.
- **Optional 1:1 Dedicated IPv4 Add-On:** Upgrade any LXC, KVM, GPU, or Game Server with an exclusive public IPv4 (`$5.49/mo` in Lithuania or `$7.49/mo` in US/DE/NL/SE `+ $1/TB/mo`).
- **70 Pre-Built 1-Click Apps (`<5s` Deploy):** WireGuard & AmneziaWG (with instant QR codes), Tailscale Exit Node, 3x-ui, `frps`, Headscale, Caddy, Docker + Dockge, Uptime Kuma, Beszel, Vaultwarden, Gitea, Forgejo, PocketBase, n8n, Ollama, and more. See the full [1-Click Apps Directory](https://natvps.cc/apps).

---

## Data Centers & Hardware

| Node / Region | Virtualization | Hardware | Storage & Uplink | Subnet IPv4 | IPv6 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **United States (Tampa, FL)** | NAT LXC | **AMD EPYC 7742** | Enterprise NVMe · 1 Gbps | `160.202.65.*` | Dedicated `/80` |
| **Lithuania (Vilnius, EU)** | NAT LXC & Shared GPU | **AMD Ryzen 9 5950X** + **Radeon AI PRO R9700 (32 GB)** | RAID-1 NVMe · Telia Fiber 1 Gbps | `78.58.163.*` | IPv4 + 80/443 Auto-TLS |
| **Lithuania KVM (Vilnius, EU)** | Datacenter NAT KVM | **2x Intel Xeon E5-2690 v4** (ECC DDR4) | Enterprise SSD + PBS Backup · 1 Gbps | `84.32.25.*` | IPv4 + 80/443 Auto-TLS |
| **Lithuania 5G (Vilnius, EU)** | 5G Mobile NAT KVM | **Intel Core i5-9500T** | Samsung NVMe · Telia 5G Mobile 1 Gbps | `188.69.251.*` | IPv4 + 80/443 Auto-TLS |
| **Finland (Helsinki, EU)** | NAT LXC | **Intel Core i7-7700** | RAID-1 NVMe · 1 Gbps | `95.217.39.*` | Dedicated `/80` |

See **[BENCHMARKS.md](./BENCHMARKS.md)** for full storage, isolation, and reproducible `YABS` / `fio` benchmark instructions.

---

## Plans & Multi-Year Pricing Overview

`$0.00` payment gateway fees, same low recurring renewal price, and zero surprise overage charges. Full multi-cycle pricing tables and direct checkout links are in **[PRICING.md](./PRICING.md)** (machine-readable feed: [`https://natvps.cc/plans.json`](https://natvps.cc/plans.json)).

### 1. Micro & High-RAM NAT LXC Plans (USA, Lithuania & Finland)

| Plan | vCPU & RAM | NVMe | Bandwidth | Domains | Base Price | Multi-Year Lowest |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[LXC-NAT-256](https://natvps.cc/vps)** | 1 vCore · 256 MB | 6 GB | 800 GB/mo | 3 | **$5.50/yr** (`$0.46/mo`) | **$13.20 / 3 yrs** (`$0.37/mo`) |
| **[LXC-NAT-512](https://natvps.cc/vps)** | 1 vCore · 512 MB | 10 GB | 1 TB/mo | 5 | **$7.00/yr** (`$0.58/mo`) | **$16.80 / 3 yrs** (`$0.47/mo`) |
| **[LXC-NAT-1G](https://natvps.cc/vps)** | 1 vCore · 1 GB | 20 GB | 1.5 TB/mo | 10 | **$11.99/yr** (`$1.00/mo`) | **$28.78 / 3 yrs** (`$0.80/mo`) |
| **[LXC-NAT-2G](https://natvps.cc/vps)** | 2 vCores · 2 GB | 35 GB | 2.5 TB/mo | 15 | **$17.99/yr** (`$1.50/mo`) | **$43.18 / 3 yrs** (`$1.20/mo`) |
| **[LXC-NAT-4G](https://natvps.cc/vps?loc=lt#tariffs)** | 2 vCores · 4 GB | 50 GB | 4 TB/mo | 20 | **$2.99/mo** (`$29.90/yr`) | **$53.82 / 2 yrs** (`$2.24/mo`) |
| **[LXC-NAT-8G](https://natvps.cc/vps?loc=lt#tariffs)** | 4 vCores · 8 GB | 90 GB | 6 TB/mo | 30 | **$5.49/mo** (`$54.90/yr`) | **$98.82 / 2 yrs** (`$4.12/mo`) |
| **[LXC-NAT-16G](https://natvps.cc/vps?loc=lt#tariffs)** | 6 vCores · 16 GB | 160 GB | 10 TB/mo | 40 | **$9.99/mo** (`$99.90/yr`) | **$179.82 / 2 yrs** (`$7.49/mo`) |

### 2. Datacenter NAT KVM Plans (Vilnius, Lithuania · 2x Xeon E5-2690 v4)

| Plan | vCPU & RAM | SSD | Bandwidth | Domains | Base Price | Multi-Term Discount |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[KVM-NAT-300M](https://natvps.cc/vps?virt=kvm#tariffs)** | 1 vCore · 300 MB | 5 GB | 800 GB/mo | 3 | **$6.99/yr** (`$0.58/mo`) | **$13.28 / 2 yrs** (`$0.55/mo`) |
| **[KVM-NAT-512M](https://natvps.cc/vps?virt=kvm#tariffs)** | 1 vCore · 512 MB | 5 GB | 1 TB/mo | 5 | **$9.99/yr** (`$0.83/mo`) | **$18.98 / 2 yrs** (`$0.79/mo`) |
| **[KVM-NAT-1G](https://natvps.cc/vps?virt=kvm#tariffs)** | 1 vCore · 1 GB | 7 GB | 1 TB/mo | 10 | **$13.99/yr** (`$1.17/mo`) | **$26.58 / 2 yrs** (`$1.11/mo`) |
| **[KVM-NAT-2G](https://natvps.cc/vps?virt=kvm#tariffs)** | 2 vCores · 2 GB | 15 GB | 1.5 TB/mo | 15 | **$22.99/yr** (`$1.92/mo`) | **$43.68 / 2 yrs** (`$1.82/mo`) |
| **[KVM-NAT-4G](https://natvps.cc/vps?virt=kvm#tariffs)** | 2 vCores · 4 GB | 30 GB | 2 TB/mo | 20 | **$3.99/mo** | **$39.90 / yr** (`$3.33/mo`) |
| **[KVM-NAT-8G](https://natvps.cc/vps?virt=kvm#tariffs)** | 4 vCores · 8 GB | 60 GB | 3 TB/mo | 30 | **$6.99/mo** | **$69.90 / yr** (`$5.83/mo`) |
| **[KVM-NAT-16G](https://natvps.cc/vps?virt=kvm#tariffs)** | 6 vCores · 16 GB | 120 GB | 5 TB/mo | 40 | **$12.99/mo** | **$129.90 / yr** (`$10.83/mo`) |
| **[KVM-NAT-32G](https://natvps.cc/vps?virt=kvm#tariffs)** | 8 vCores · 32 GB | 240 GB | 8 TB/mo | 50 | **$23.99/mo** | **$239.90 / yr** (`$19.99/mo`) |

### 3. 5G Mobile Carrier NAT KVM Plans (Vilnius, Lithuania · Telia 5G Mobile IP)

| Plan | vCPU & RAM | NVMe | Bandwidth (2x Upgraded) | Ports & Domains | Monthly | Annual / 2-Year Lowest |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[5G-KVM-512M](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 1 vCore · 512 MB | 10 GB | **300 GB/mo** | 10 Ports · 3 Dom | **$4.99/mo** | **$49.90/yr** · **$89.82/2yr** (`$3.74/mo`) |
| **[5G-KVM-1G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 1 vCore · 1 GB | 15 GB | **500 GB/mo** | 15 Ports · 5 Dom | **$7.99/mo** | **$79.90/yr** · **$143.82/2yr** (`$5.99/mo`) |
| **[5G-KVM-2G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 2 vCores · 2 GB | 25 GB | **800 GB/mo** | 20 Ports · 10 Dom | **$13.99/mo** | **$139.90/yr** · **$251.82/2yr** (`$10.49/mo`) |
| **[5G-KVM-4G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 2 vCores · 4 GB | 45 GB | **1.2 TB/mo** | 20 Ports · 15 Dom | **$24.99/mo** | **$249.90/yr** · **$449.82/2yr** (`$18.74/mo`) |
| **[5G-KVM-8G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 3 vCores · 8 GB | 80 GB | **2 TB/mo** | 20 Ports · 20 Dom | **$39.99/mo** | **$399.90/yr** · **$719.82/2yr** (`$29.99/mo`) |
| **[5G-KVM-16G](https://natvps.cc/vps?virt=kvm&net=5g#tariffs)** | 4 vCores · 16 GB | 140 GB | **3 TB/mo** | 20 Ports · 30 Dom | **$69.99/mo** | **$699.90/yr** · **$1,259.82/2yr** (`$52.49/mo`) |

### 4. Shared AMD R9700 GPU Slices, Dedicated IPv4, Game Hosting & Bare-Metal

- **[Shared AMD Radeon AI PRO R9700 GPU LXC](https://natvps.cc/vps?loc=lt#tariffs) (Vilnius, LT):** `4 GB` (`$19.99/mo`), `8 GB` (`$36.99/mo`), and `16 GB` (`$69.99/mo`) dedicated GDDR6 VRAM slices for Ollama, Open WebUI, and ROCm/Vulkan inference.
- **[Optional 1:1 Dedicated IPv4 Add-On](https://docs.natvps.cc/ipv4-ports#dedicated-ipv4-addon):** `$5.49/mo` (Lithuania) or `$7.49/mo` (US/DE/NL/SE) `+ $1.00/TB/mo` attachable to any active instance.
- **[Dedicated Game Servers](https://natvps.cc/game-servers) (`from $2.99/mo`):** Instant deployment across 50+ titles (Minecraft, Hytale, CS2, Rust, Valheim, Palworld, Terraria, Factorio, Satisfactory).
- **[Bare-Metal Dedicated Servers](https://natvps.cc/dedicated) (`from $89/mo`):** Unshared Intel Core hardware in Vilnius with an exclusive **Static Telia Mobile Carrier IPv4**.

---

## Repository Contents

- [`scripts/latency-check.sh`](./scripts/latency-check.sh) - Multi-region HTTPS 204 round-trip latency tester (`ping-us`, `ping-lt`, `ping-ltkvm`, `ping-lt5g`, `ping-fi`).
- [`scripts/nat-doctor.sh`](./scripts/nat-doctor.sh) - Inside-instance diagnostic tool for limits, TUN/FUSE devices, IPv4/IPv6 egress, and active ports.
- [`examples/wireguard-nat/wg0.conf.example`](./examples/wireguard-nat/wg0.conf.example) - Sample WireGuard server configuration mapped to an allocated NAT UDP port.
- [`examples/docker-compose/uptime-kuma-auto-tls.yml`](./examples/docker-compose/uptime-kuma-auto-tls.yml) - Sample Docker Compose web service paired with `80/443` Auto-TLS domain routing.
- [`PRICING.md`](./PRICING.md) - Complete multi-year pricing tables and direct checkout links across LXC, Datacenter KVM, 5G KVM, and R9700 GPU.
- [`BENCHMARKS.md`](./BENCHMARKS.md) - Regional hardware specs, LXC & Proxmox KVM isolation architecture, and reproducible benchmark commands.

---

## Official Links

- **Website:** [https://natvps.cc](https://natvps.cc)
- **NAT LXC, KVM & Shared GPU Plans:** [https://natvps.cc/vps](https://natvps.cc/vps)
- **Dedicated Game Servers:** [https://natvps.cc/game-servers](https://natvps.cc/game-servers)
- **Bare-Metal Mobile IP Servers:** [https://natvps.cc/dedicated](https://natvps.cc/dedicated)
- **Documentation & Tutorials:** [https://docs.natvps.cc](https://docs.natvps.cc)
- **Live Looking Glass:** [https://natvps.cc/looking-glass](https://natvps.cc/looking-glass)
- **GitHub Pages Reference:** [https://natvps-cc.github.io/natvps/](https://natvps-cc.github.io/natvps/)

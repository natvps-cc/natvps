# Complete Plans & Multi-Year Pricing Reference

Transparent, everyday recurring pricing across [natvps.cc](https://natvps.cc). All plans renew at the exact same rate with `$0.00` payment gateway fees and zero surprise overage bills (if an instance reaches 100% of its monthly bandwidth cap, transfer pauses cleanly until your monthly reset).

- **Storefront & Live Stock Counter:** [https://natvps.cc/vps](https://natvps.cc/vps)
- **Machine-Readable JSON Catalog Feed:** [https://natvps.cc/plans.json](https://natvps.cc/plans.json)
- **Client Area & Instant Deployment:** [https://my.natvps.cc](https://my.natvps.cc)
- **Documentation & Guides:** [https://docs.natvps.cc](https://docs.natvps.cc)

---

## 1. Micro NAT LXC Virtual Servers (USA, Lithuania, Finland)

Includes **20 TCP/UDP IPv4 Ports + 1 SSH Port**, **80/443 Auto-TLS Domains**, **70 1-Click Apps**, and **Routed `/80` IPv6** (in USA & Finland):

| Plan | CPU & RAM | NVMe Disk | Bandwidth / mo | Auto-TLS Domains | 1 Year | 2 Years (`-10%`) | 3 Years (`-20%`) | Deploy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **LXC-NAT-256** | 1 vCore · 256 MB | 6 GB | 800 GB | 3 domains | **$5.50** (`$0.46/mo`) | **$9.90** (`$0.41/mo`) | **$13.20** (`$0.37/mo`) | [US](https://my.natvps.cc/products/nat-lxc-usa-tampa/nat-256/checkout) · [LT](https://my.natvps.cc/products/nat-lxc-lithuania/nat-256-lt/checkout) · [FI](https://my.natvps.cc/products/nat-lxc-finland/nat-256-fi/checkout) |
| **LXC-NAT-512** | 1 vCore · 512 MB | 10 GB | 1 TB | 5 domains | **$7.00** (`$0.58/mo`) | **$12.60** (`$0.53/mo`) | **$16.80** (`$0.47/mo`) | [US](https://my.natvps.cc/products/nat-lxc-usa-tampa/nat-512/checkout) · [LT](https://my.natvps.cc/products/nat-lxc-lithuania/nat-512-lt/checkout) · [FI](https://my.natvps.cc/products/nat-lxc-finland/nat-512-fi/checkout) |
| **LXC-NAT-1G** | 1 vCore · 1 GB | 20 GB | 1.5 TB | 10 domains | **$11.99** (`$1.00/mo`) | **$21.58** (`$0.90/mo`) | **$28.78** (`$0.80/mo`) | [US](https://my.natvps.cc/products/nat-lxc-usa-tampa/nat-1g/checkout) · [LT](https://my.natvps.cc/products/nat-lxc-lithuania/nat-1g-lt/checkout) · [FI](https://my.natvps.cc/products/nat-lxc-finland/nat-1g-fi/checkout) |
| **LXC-NAT-2G** | 2 vCores · 2 GB | 35 GB | 2.5 TB | 15 domains | **$17.99** (`$1.50/mo`) | **$32.38** (`$1.35/mo`) | **$43.18** (`$1.20/mo`) | [US](https://my.natvps.cc/products/nat-lxc-usa-tampa/nat-2g/checkout) · [LT](https://my.natvps.cc/products/nat-lxc-lithuania/nat-2g-lt/checkout) · [FI](https://my.natvps.cc/products/nat-lxc-finland/nat-2g-fi/checkout) |

---

## 2. High-RAM NAT LXC Virtual Servers (Lithuania & Finland)

Built for larger Docker Compose stacks, self-hosted Git (Gitea/Forgejo), automation (n8n), databases, and CI runners without paying `$3-$5/mo` for a dedicated IPv4 address:

| Plan | Specs | 1 Month | 3 Months (`-5%`) | 6 Months (`-10%`) | 1 Year (`-17%`) | 2 Years (`-25%`) | Deploy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **LXC-NAT-4G** | 2 vCores · 4 GB RAM · 50 GB NVMe · 4 TB/mo · 20 Domains | **$2.99** | **$8.52** (`$2.84/mo`) | **$16.15** (`$2.69/mo`) | **$29.90** (`$2.49/mo`) | **$53.82** (`$2.24/mo`) | [LT](https://my.natvps.cc/products/nat-lxc-lithuania/nat-4g-lt/checkout) · [FI](https://my.natvps.cc/products/nat-lxc-finland/nat-4g-fi/checkout) |
| **LXC-NAT-8G** | 4 vCores · 8 GB RAM · 90 GB NVMe · 6 TB/mo · 30 Domains | **$5.49** | **$15.65** (`$5.22/mo`) | **$29.65** (`$4.94/mo`) | **$54.90** (`$4.58/mo`) | **$98.82** (`$4.12/mo`) | [LT](https://my.natvps.cc/products/nat-lxc-lithuania/nat-8g-lt/checkout) · [FI](https://my.natvps.cc/products/nat-lxc-finland/nat-8g-fi/checkout) |
| **LXC-NAT-16G** | 6 vCores · 16 GB RAM · 160 GB NVMe · 10 TB/mo · 40 Domains | **$9.99** | **$28.47** (`$9.49/mo`) | **$53.95** (`$8.99/mo`) | **$99.90** (`$8.33/mo`) | **$179.82** (`$7.49/mo`) | [LT](https://my.natvps.cc/products/nat-lxc-lithuania/nat-16g-lt/checkout) |

---

## 3. Datacenter NAT KVM Virtual Servers (Vilnius, Lithuania)

Full hardware-virtualized Proxmox KVM machines with dedicated Linux kernels (Docker, Kubernetes/k3s, custom kernel modules, BBR, WireGuard/IPsec), **20 TCP/UDP IPv4 Ports + 1 SSH Port**, **80/443 Auto-TLS Domains**, and daily incremental Proxmox Backup Server protection on **2x Intel Xeon E5-2690 v4** (`64 GB+` ECC DDR4):

### Annual Micro KVM Tiers
| Plan | CPU & RAM | SSD Disk | Bandwidth / mo | Auto-TLS Domains | 1 Year | 2 Years (`-5%`) | Deploy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **KVM-NAT-300M** | 1 vCore · 300 MB | 5 GB | 800 GB | 3 domains | **$6.99** (`$0.58/mo`) | **$13.28** (`$0.55/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-300m-lt/checkout) |
| **KVM-NAT-512M** | 1 vCore · 512 MB | 5 GB | 1 TB | 5 domains | **$9.99** (`$0.83/mo`) | **$18.98** (`$0.79/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-512m-lt/checkout) |
| **KVM-NAT-1G** | 1 vCore · 1 GB | 7 GB | 1 TB | 10 domains | **$13.99** (`$1.17/mo`) | **$26.58** (`$1.11/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-1g-lt/checkout) |
| **KVM-NAT-2G** | 2 vCores · 2 GB | 15 GB | 1.5 TB | 15 domains | **$22.99** (`$1.92/mo`) | **$43.68** (`$1.82/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-2g-lt/checkout) |

### High-RAM Datacenter KVM Tiers
| Plan | Specs | 1 Month | 3 Months (`-5%`) | 6 Months (`-10%`) | 1 Year (`-17%`) | Deploy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **KVM-NAT-4G** | 2 vCores · 4 GB RAM · 30 GB SSD · 2 TB/mo · 20 Domains | **$3.99** | **$11.37** (`$3.79/mo`) | **$21.55** (`$3.59/mo`) | **$39.90** (`$3.33/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-4g-lt/checkout) |
| **KVM-NAT-8G** | 4 vCores · 8 GB RAM · 60 GB SSD · 3 TB/mo · 30 Domains | **$6.99** | **$19.92** (`$6.64/mo`) | **$37.75** (`$6.29/mo`) | **$69.90** (`$5.83/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-8g-lt/checkout) |
| **KVM-NAT-16G** | 6 vCores · 16 GB RAM · 120 GB SSD · 5 TB/mo · 40 Domains | **$12.99** | **$37.02** (`$12.34/mo`) | **$70.15** (`$11.69/mo`) | **$129.90** (`$10.83/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-16g-lt/checkout) |
| **KVM-NAT-32G** | 8 vCores · 32 GB RAM · 240 GB SSD · 8 TB/mo · 50 Domains | **$23.99** | **$68.37** (`$22.79/mo`) | **$129.55** (`$21.59/mo`) | **$239.90** (`$19.99/mo`) | [Order LT](https://my.natvps.cc/products/nat-kvm-lithuania/kvm-nat-32g-lt/checkout) |

---

## 4. 5G Mobile Carrier NAT KVM Virtual Servers (Vilnius, Lithuania)

Hardware-isolated Proxmox KVM VMs routed over a genuine **Telia Lithuania 5G Mobile Carrier IPv4** (`Intel Core i5-9500T`, Samsung Enterprise NVMe, `10-20` TCP/UDP ports + `1` SSH port + `80/443` Auto-TLS domains):

| Plan | Specs | 1 Month | 3 Months (`-5%`) | 6 Months (`-10%`) | 1 Year (`-17%`) | 2 Years (`-25%`) | Deploy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **5G-KVM-512M** | 1 vC · 512 MB · 10 GB NVMe · 300 GB/mo · 10 Ports · 3 Dom | **$4.99** | **$14.22** (`$4.74/mo`) | **$26.95** (`$4.49/mo`) | **$49.90** (`$4.16/mo`) | **$89.82** (`$3.74/mo`) | [Order 5G](https://my.natvps.cc/products/5g-nat-kvm-lithuania/5g-kvm-512m-lt/checkout) |
| **5G-KVM-1G** | 1 vC · 1 GB · 15 GB NVMe · 500 GB/mo · 15 Ports · 5 Dom | **$7.99** | **$22.77** (`$7.59/mo`) | **$43.15** (`$7.19/mo`) | **$79.90** (`$6.66/mo`) | **$143.82** (`$5.99/mo`) | [Order 5G](https://my.natvps.cc/products/5g-nat-kvm-lithuania/5g-kvm-1g-lt/checkout) |
| **5G-KVM-2G** | 2 vC · 2 GB · 25 GB NVMe · 800 GB/mo · 20 Ports · 10 Dom | **$13.99** | **$39.87** (`$13.29/mo`) | **$75.55** (`$12.59/mo`) | **$139.90** (`$11.66/mo`) | **$251.82** (`$10.49/mo`) | [Order 5G](https://my.natvps.cc/products/5g-nat-kvm-lithuania/5g-kvm-2g-lt/checkout) |
| **5G-KVM-4G** | 2 vC · 4 GB · 45 GB NVMe · 1.2 TB/mo · 20 Ports · 15 Dom | **$24.99** | **$71.22** (`$23.74/mo`) | **$134.95** (`$22.49/mo`) | **$249.90** (`$20.83/mo`) | **$449.82** (`$18.74/mo`) | [Order 5G](https://my.natvps.cc/products/5g-nat-kvm-lithuania/5g-kvm-4g-lt/checkout) |
| **5G-KVM-8G** | 3 vC · 8 GB · 80 GB NVMe · 2 TB/mo · 20 Ports · 20 Dom | **$39.99** | **$113.97** (`$37.99/mo`) | **$215.95** (`$35.99/mo`) | **$399.90** (`$33.33/mo`) | **$719.82** (`$29.99/mo`) | [Order 5G](https://my.natvps.cc/products/5g-nat-kvm-lithuania/5g-kvm-8g-lt/checkout) |
| **5G-KVM-16G** | 4 vC · 16 GB · 140 GB NVMe · 3 TB/mo · 20 Ports · 30 Dom | **$69.99** | **$199.47** (`$66.49/mo`) | **$377.95** (`$62.99/mo`) | **$699.90** (`$58.33/mo`) | **$1,259.82** (`$52.49/mo`) | [Order 5G](https://my.natvps.cc/products/5g-nat-kvm-lithuania/5g-kvm-16g-lt/checkout) |

---

## 5. Shared AMD Radeon AI PRO R9700 GPU LXC Slices (Vilnius, Lithuania)

Hardware-isolated GDDR6 VRAM slices (`cgroup v2 dmem.max`) carved off a workstation **AMD Radeon AI PRO R9700 (32 GB GDDR6)** paired with an **AMD Ryzen 9 5950X** for Ollama, Open WebUI, LiteLLM, embeddings, and ROCm/Vulkan inference:

| Plan | Dedicated GPU VRAM | CPU & System RAM | NVMe Disk | Bandwidth / mo | Auto-TLS Domains | Monthly | Deploy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **LXC-GPU-4G** | **4 GB GDDR6** | 2 vCores · 8 GB RAM | 40 GB | 3 TB | 10 domains | **$19.99/mo** | [Order LT](https://my.natvps.cc/products/shared-gpu-lithuania/gpu-4g/checkout) |
| **LXC-GPU-8G** | **8 GB GDDR6** | 4 vCores · 16 GB RAM | 80 GB | 5 TB | 15 domains | **$36.99/mo** | [Order LT](https://my.natvps.cc/products/shared-gpu-lithuania/gpu-8g/checkout) |
| **LXC-GPU-16G** | **16 GB GDDR6** | 8 vCores · 32 GB RAM | 150 GB | 10 TB | 25 domains | **$69.99/mo** | [Order LT](https://my.natvps.cc/products/shared-gpu-lithuania/gpu-16g/checkout) |

---

## 6. Dedicated IPv4 Add-On, Game Servers & Bare-Metal

- **[Optional 1:1 Dedicated IPv4 Add-On](https://docs.natvps.cc/ipv4-ports#dedicated-ipv4-addon):** Attach an exclusive public IPv4 to any active LXC, KVM, Shared GPU, or Game Server via `+ Dedicated IP` in [my.natvps.cc](https://my.natvps.cc) for **`$5.49/mo`** (Lithuania) or **`$7.49/mo`** (US-Chicago, DE-Frankfurt, NL-Amsterdam, SE-Stockholm) `+ $1.00/TB/mo` matched 1:1 to plan bandwidth.
- **[Dedicated Game Servers](https://natvps.cc/game-servers) (from `$2.99/mo`):** Instant Pterodactyl Wings provisioning across 50+ multiplayer titles including Minecraft (Java/Paper/Fabric/Bedrock), Hytale, Counter-Strike 2, Rust, Valheim, Palworld, Terraria, Factorio, Satisfactory, Project Zomboid, FiveM, and Garry's Mod.
- **[Bare-Metal Dedicated Servers](https://natvps.cc/dedicated) (from `$89/mo`):** Unshared Intel Core CPUs (`8 GB` to `64 GB` DDR4, up to `4 TB` RAID NVMe) in Vilnius, Lithuania with an exclusive **Static Telia Mobile Carrier IPv4** (`1 Gbit/s` port, unlimited transfer).

---

## 7. Payment Methods & Refund Policy

- **Accepted Payments (`$0` Gateway Fees):** Credit/Debit Cards, Apple Pay, Google Pay, US ACH Bank Transfer, SEPA, Link (via Stripe), Alipay, and Cryptocurrency.
- **7-Day Money-Back Guarantee:** First-time orders paid via Card, Apple Pay, Google Pay, or Alipay are covered by a 7-day refund guarantee (see [Refund Policy](https://natvps.cc/refund)). Cryptocurrency payments are strictly final and non-refundable once broadcast on-chain.

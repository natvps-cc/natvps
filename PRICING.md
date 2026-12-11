# Complete Plans & Multi-Year Pricing Reference

Transparent, everyday recurring pricing across [natvps.cc](https://natvps.cc). All plans renew at the exact same rate with `$0.00` payment gateway fees and zero surprise overage bills (if a container reaches 100% of its monthly bandwidth cap, transfer pauses cleanly until your monthly reset).

- **Storefront & Live Stock Counter:** [https://natvps.cc/vps](https://natvps.cc/vps)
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

## 3. Shared AMD Radeon AI PRO R9700 GPU LXC Slices (Vilnius, Lithuania)

Hardware-isolated GDDR6 VRAM slices carved off a workstation **AMD Radeon AI PRO R9700 (32 GB GDDR6)** paired with an **AMD Ryzen 9 5950X** for Ollama, Open WebUI, LiteLLM, embeddings, and ROCm/Vulkan inference:

| Plan | Dedicated GPU VRAM | CPU & System RAM | NVMe Disk | Bandwidth / mo | Auto-TLS Domains | Monthly | Deploy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **LXC-GPU-4G** | **4 GB GDDR6** | 2 vCores · 8 GB RAM | 40 GB | 3 TB | 10 domains | **$19.99/mo** | [Order LT](https://my.natvps.cc/products/shared-gpu-lithuania/gpu-4g/checkout) |
| **LXC-GPU-8G** | **8 GB GDDR6** | 4 vCores · 16 GB RAM | 80 GB | 5 TB | 15 domains | **$36.99/mo** | [Order LT](https://my.natvps.cc/products/shared-gpu-lithuania/gpu-8g/checkout) |
| **LXC-GPU-16G** | **16 GB GDDR6** | 8 vCores · 32 GB RAM | 150 GB | 10 TB | 25 domains | **$69.99/mo** | [Order LT](https://my.natvps.cc/products/shared-gpu-lithuania/gpu-16g/checkout) |

---

## 4. Dedicated Game Servers & Bare-Metal Mobile Carrier IP Servers

- **[Dedicated Game Servers](https://natvps.cc/game-servers) (from `$2.99/mo`):** Instant Pterodactyl Wings provisioning across 50+ multiplayer titles including Minecraft (Java/Paper/Fabric/Bedrock), Hytale, Counter-Strike 2, Rust, Valheim, Palworld, Terraria, Factorio, Satisfactory, Project Zomboid, FiveM, and Garry's Mod.
- **[Bare-Metal Dedicated Servers](https://natvps.cc/dedicated) (from `$89/mo`):** Unshared Intel Core CPUs (`8 GB` to `64 GB` DDR4, up to `4 TB` RAID NVMe) in Vilnius, Lithuania with an exclusive **Static Telia Mobile Carrier IPv4** (`1 Gbit/s` port, unlimited transfer).

---

## 5. Payment Methods & Refund Policy

- **Accepted Payments (`$0` Gateway Fees):** Credit/Debit Cards, Apple Pay, Google Pay, US ACH Bank Transfer (via Stripe), and Alipay.
- **7-Day Money-Back Guarantee:** First-time orders paid via Card, Apple Pay, Google Pay, or Alipay are covered by a 7-day refund guarantee (see [Refund Policy](https://natvps.cc/refund)). Cryptocurrency payments (rolling out for automated checkout) are strictly final and non-refundable once broadcast on-chain.

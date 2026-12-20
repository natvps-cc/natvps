# Hardware Architecture, Network Topology & Benchmarks

Official technical specifications and reproducible benchmark commands for [natvps.cc](https://natvps.cc) infrastructure across North America and Europe (8 data center nodes across 5 countries).

Test live browser round-trip latency and jitter before deploying:
- **Web Looking Glass:** [https://natvps.cc/looking-glass](https://natvps.cc/looking-glass)
- **CLI Latency Check (All 8 Endpoints):**
  ```bash
  curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/latency-check.sh | bash
  ```

---

## 1. Regional Node Specifications

*(Final IPv4 host octets are masked with `.*` to protect shared tenant IP reputation.)*

| Region & Node | Virtualization | Facility & Uplink | CPU & GPU Hardware | Storage Backend | Public IPv4 Subnet | IPv6 Addressing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **USA (Philadelphia, PA)** | Proxmox NAT KVM, Incus NAT LXC & Wings | Hop1 (`AS397391`) · 1 Gbps | **AMD Ryzen 7 5700G** (8C/16T) | Enterprise NVMe | `23.175.144.*` | IPv4 NAT + 80/443 Auto-TLS |
| **USA (Tampa, FL)** | Incus NAT LXC & Wings | Commercial DC (`AS399804`) · 1 Gbps | **AMD EPYC 7742** (64C/128T) | Enterprise NVMe (Btrfs) | `160.202.65.*` | Routed `/80` (`2606:65c0:*:*::/80`) |
| **United Kingdom (Maidenhead)** | Proxmox NAT KVM, Incus NAT LXC & Wings | iomart (`AS20860`) · 1 Gbps | **Intel Xeon E-2388G** (8C/16T) | Enterprise SSD | `95.154.244.*` | IPv4 NAT + 80/443 Auto-TLS |
| **Poland (Warsaw, EU)** | Proxmox NAT KVM, Incus NAT LXC & Wings | Mevspace (`AS201814`) · 1 Gbps | **AMD Ryzen 5 3600** (6C/12T) | Enterprise SSD + 2x4 TB Bulk HDD | `195.3.221.*` | IPv4 NAT + 80/443 Auto-TLS |
| **Lithuania (Vilnius, EU)** | Incus NAT LXC, Fractional GPU & Wings | Dedicated Micro-DC · Telia Fiber (`AS8764`) · 1 Gbps | **AMD Ryzen 9 5950X** + **AMD Radeon AI PRO R9700 (32 GB)** & **Intel Arc Pro B60 (24 GB)** | RAID-1 NVMe (Btrfs) | `78.58.163.*` | IPv4 NAT + 80/443 Auto-TLS |
| **Lithuania KVM (Vilnius, EU)** | Proxmox NAT KVM & Incus NAT LXC | Cherry DC (`AS16125`) · 1 Gbps | **2x Intel Xeon E5-2690 v4** (ECC DDR4) | Enterprise SSD + Daily PBS Backup | `84.32.25.*` | IPv4 NAT + 80/443 Auto-TLS |
| **Lithuania 5G (Vilnius, EU)** | Proxmox 5G NAT KVM | Dedicated Micro-DC · Telia 5G Mobile (`AS8764`) · 1 Gbps | **Intel Core i5-9500T** | Samsung Enterprise NVMe | `188.69.251.*` | IPv4 NAT + 80/443 Auto-TLS |
| **Finland (Helsinki, EU)** | Incus NAT LXC & Wings | Hetzner DC (`AS24940`) · 1 Gbps | **Intel Core i7-7700** | RAID-1 NVMe (Btrfs) | `95.217.39.*` | Routed `/80` (`2a01:4f9:*:*::/80`) |

---

## 2. Virtualization Isolation & Storage Design

Every [NAT LXC, Proxmox KVM & Fractional GPU Server](https://natvps.cc/vps) is provisioned automatically in under 60 seconds:

- **Incus Unprivileged LXC (`cgroup v2`):** Strict per-container memory, CPU core, PID, and subvolume quota enforcement with `/dev/net/tun` enabled on all plans and nested Docker (`/dev/fuse` + `fuse-overlayfs`) on `512 MB+` plans.
- **Proxmox Full KVM Virtualization (USA, UK, Poland & Lithuania Datacenter + 5G Mobile):** Dedicated Linux guest kernel supporting standard Docker `overlay2`, Kubernetes/k3s, custom kernel modules, TCP BBR, full firewall customization, and all **70 1-Click Apps**.
- **Per-Tenant Fair-Share Host Firewall (`nftables`):**
  - `20` exclusive TCP/UDP IPv4 ports + `1` dedicated SSH port (`10-20 + 1` on 5G KVM) mapped directly to your instance, with instant self-service Port Forwarding management in [my.natvps.cc](https://my.natvps.cc).
  - Outbound SMTP ports (`25`, `465`, `587`, `2525`) are permanently blocked at the host firewall to preserve clean IP reputation across shared nodes.
- **Built-In 80/443 Auto-TLS Edge Proxy:**
  - Map `app.yourdomain.com -> internal port` in the client panel for automatic Let's Encrypt HTTPS, HTTP/2, and WebSocket routing without paying for a dedicated IPv4 address (or attach an optional 1:1 Dedicated IPv4 add-on anytime).
- **Hardware-Enforced Fractional GPU Slices (Vilnius, LT):**
  - Fractional GPU LXC plans (`2 GB` to `24 GB` dedicated GDDR6 VRAM on **AMD Radeon AI PRO R9700** and upcoming **Intel Arc Pro B60**) expose `/dev/dri` & `/dev/kfd` with strict Linux `cgroup v2 dmem.max` VRAM isolation (`1:1`, never oversold) and flexible 7-day weekly passes for Ollama, vLLM, SGLang, llama.cpp, Open WebUI, FLUX.2, ComfyUI, and Unsloth workloads ([natvps.cc/ai](https://natvps.cc/ai)).

---

## 3. Reproducible Benchmark Commands

Run these inside any `natvps.cc` LXC container or KVM virtual machine to verify CPU, disk I/O, network throughput, and device capabilities:

### Readiness & Port Check (`nat-doctor.sh`)
```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/nat-doctor.sh | bash
```

### YABS (Yet Another Bench Script - CPU + fio NVMe/SSD + iperf3)
```bash
# Skip Geekbench on 256MB-512MB micro plans (-G), or run full Geekbench 6 on 1GB+ plans:
curl -sL yabs.sh | bash -s -- -f -g
```

### Direct `fio` 4K Random Read/Write Check
```bash
fio --name=randrw --ioengine=libaio --direct=1 --bs=4k --iodepth=32 \
    --size=512M --rw=randrw --rwmixread=70 --runtime=15 --time_based --group_reporting
```

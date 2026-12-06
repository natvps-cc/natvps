# Hardware Architecture, Network Topology & Benchmarks

Official technical specifications and reproducible benchmark commands for [natvps.cc](https://natvps.cc) infrastructure across North America and Europe.

Test live browser round-trip latency and jitter before deploying:
- **Web Looking Glass:** [https://natvps.cc/looking-glass](https://natvps.cc/looking-glass)
- **CLI Latency Check:**
  ```bash
  curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/latency-check.sh | bash
  ```

---

## 1. Regional Node Specifications

*(Final IPv4 host octets are masked with `.*` to protect shared tenant IP reputation.)*

| Region | Facility & Uplink | CPU & GPU Hardware | Storage Backend | Public IPv4 Subnet | IPv6 Addressing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **United States (Tampa, FL)** | Commercial DC · 1 Gbps | **AMD EPYC 7742** (64C/128T) | Enterprise NVMe (Btrfs) | `160.202.65.*` | Routed `/80` (`2606:65c0:20:54d::/80`) |
| **Lithuania (Vilnius, EU)** | Dedicated Micro-DC · Wired Telia Business Fiber · 1 Gbps | **AMD Ryzen 9 5950X** + **AMD Radeon AI PRO R9700 (32 GB GDDR6)** | RAID-1 NVMe (Btrfs) | `78.58.163.*` | IPv4 NAT + 80/443 Auto-TLS |
| **Finland (Helsinki, EU)** | Hetzner DC · 1 Gbps | **Intel Core i7-7700** | RAID-1 NVMe (Btrfs) | `95.217.39.*` | Routed `/80` (`2a01:4f9:2b:3164::/80`) |

---

## 2. Container Isolation & Storage Design

Every [NAT LXC Virtual Server](https://natvps.cc/vps) is provisioned via our automated **Incus** control plane in under 60 seconds:

- **Unprivileged LXC + cgroup v2:** Strict per-container memory, CPU core, PID, and Btrfs subvolume quota enforcement. No memory ballooning or fake oversold swap.
- **TUN/TAP & Nested Docker Ready:**
  - `/dev/net/tun` enabled out of the box on all plans (`256 MB` and up) for WireGuard, AmneziaWG, Tailscale, Headscale, and OpenVPN.
  - `/dev/fuse` + `fuse-overlayfs` nested Docker & Docker Compose supported on `512 MB+` (`LXC-NAT-512` and higher) plans.
- **Per-Tenant Fair-Share Host Firewall (`nftables`):**
  - 20 exclusive TCP/UDP IPv4 ports + 1 dedicated SSH port mapped directly to your container, with instant self-service port remapping in [my.natvps.cc](https://my.natvps.cc).
  - Outbound SMTP ports (`25`, `465`, `587`, `2525`) are permanently blocked at the host firewall to preserve clean IP reputation across shared nodes.
- **Built-In 80/443 Auto-TLS Edge Proxy:**
  - Map `app.yourdomain.com -> internal container port` in the client panel for automatic Let's Encrypt HTTPS, HTTP/2, and WebSocket routing without paying for a dedicated IPv4 address.
- **Hardware-Enforced AMD R9700 GPU Slices (Vilnius, LT):**
  - Shared GPU LXC plans (`4 GB`, `8 GB`, `16 GB` dedicated GDDR6 VRAM) expose `/dev/dri` & `/dev/kfd` with strict hardware VRAM isolation for Ollama, Open WebUI, LiteLLM, Vulkan, and ROCm workloads.

---

## 3. Reproducible Benchmark Commands

Run these inside any `natvps.cc` container to verify CPU, disk I/O, network throughput, and container device capabilities:

### Container Readiness & Port Check (`nat-doctor.sh`)
```bash
curl -fsSL https://raw.githubusercontent.com/natvps-cc/natvps/main/scripts/nat-doctor.sh | bash
```

### YABS (Yet Another Bench Script - CPU + fio NVMe + iperf3)
```bash
# Skip Geekbench on 256MB-512MB micro plans (-G), or run full Geekbench 6 on 1GB+ plans:
curl -sL yabs.sh | bash -s -- -f -g
```

### Direct `fio` 4K Random Read/Write NVMe Check
```bash
fio --name=randrw --ioengine=libaio --direct=1 --bs=4k --iodepth=32 \
    --size=512M --rw=randrw --rwmixread=70 --runtime=15 --time_based --group_reporting
```

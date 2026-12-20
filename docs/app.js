(function () {
  "use strict";

  var FLAGS = {
    us: '<svg viewBox="0 0 64 48"><rect width="64" height="48" fill="#FFFFFF"/><g fill="#B22234"><rect y="0" width="64" height="3.7"/><rect y="7.4" width="64" height="3.7"/><rect y="14.8" width="64" height="3.7"/><rect y="22.2" width="64" height="3.7"/><rect y="29.6" width="64" height="3.7"/><rect y="37" width="64" height="3.7"/><rect y="44.3" width="64" height="3.7"/></g><rect width="27.5" height="25.9" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="4.6" cy="4.6" r="1.2"/><circle cx="10.6" cy="4.6" r="1.2"/><circle cx="16.6" cy="4.6" r="1.2"/><circle cx="22.6" cy="4.6" r="1.2"/><circle cx="7.6" cy="9.2" r="1.2"/><circle cx="13.6" cy="9.2" r="1.2"/><circle cx="19.6" cy="9.2" r="1.2"/><circle cx="4.6" cy="13.8" r="1.2"/><circle cx="10.6" cy="13.8" r="1.2"/><circle cx="16.6" cy="13.8" r="1.2"/><circle cx="22.6" cy="13.8" r="1.2"/><circle cx="7.6" cy="18.4" r="1.2"/><circle cx="13.6" cy="18.4" r="1.2"/><circle cx="19.6" cy="18.4" r="1.2"/><circle cx="4.6" cy="22.5" r="1.2"/><circle cx="10.6" cy="22.5" r="1.2"/><circle cx="16.6" cy="22.5" r="1.2"/><circle cx="22.6" cy="22.5" r="1.2"/></g></svg>',
    uk: '<svg viewBox="0 0 64 48"><rect width="64" height="48" fill="#012169"/><path d="M0 0L64 48M64 0L0 48" stroke="#FFFFFF" stroke-width="9.5"/><path d="M0 0L64 48M64 0L0 48" stroke="#C8102E" stroke-width="5.2"/><path d="M32 0V48M0 24H64" stroke="#FFFFFF" stroke-width="15"/><path d="M32 0V48M0 24H64" stroke="#C8102E" stroke-width="9"/></svg>',
    pl: '<svg viewBox="0 0 64 48"><rect width="64" height="24" fill="#FFFFFF"/><rect y="24" width="64" height="24" fill="#DC143C"/></svg>',
    lt: '<svg viewBox="0 0 64 48"><rect width="64" height="16" fill="#FDB913"/><rect y="16" width="64" height="16" fill="#006A44"/><rect y="32" width="64" height="16" fill="#C1272D"/></svg>',
    fi: '<svg viewBox="0 0 64 48"><rect width="64" height="48" fill="#FFFFFF"/><rect y="18" width="64" height="12" fill="#003580"/><rect x="18" width="12" height="48" fill="#003580"/></svg>'
  };

  var LOCATIONS = {
    us_phl: {
      id: "us_phl",
      flag: "us",
      family: "lxc",
      name: "USA",
      city: "Philadelphia, PA",
      cpu: "AMD Ryzen 7 5700G",
      diskType: "NVMe",
      meta: "NAT LXC · Enterprise NVMe · Auto-TLS",
      cat: "nat-lxc-usa-phl",
      suffix: "-us-phl",
      hasIpv6: false,
      pingUrl: "https://ping-usphl.natvps.cc/ping",
      highRam: ["4g", "8g", "16g"]
    },
    us: {
      id: "us",
      flag: "us",
      family: "lxc",
      name: "USA",
      city: "Tampa, FL",
      cpu: "AMD EPYC 7742",
      diskType: "NVMe",
      meta: "Micro NAT LXC · NVMe · /80 IPv6",
      cat: "nat-lxc-usa-tampa",
      suffix: "",
      hasIpv6: true,
      pingUrl: "https://ping-us.natvps.cc/ping",
      highRam: []
    },
    uk: {
      id: "uk",
      flag: "uk",
      family: "lxc",
      name: "United Kingdom",
      city: "Maidenhead",
      cpu: "Intel Xeon E-2388G",
      diskType: "SSD",
      meta: "NAT LXC · Enterprise SSD · Auto-TLS",
      cat: "nat-lxc-uk",
      suffix: "-uk",
      hasIpv6: false,
      pingUrl: "https://ping-uk.natvps.cc/ping",
      highRam: ["4g", "8g", "16g"]
    },
    pl: {
      id: "pl",
      flag: "pl",
      family: "lxc",
      name: "Poland",
      city: "Warsaw, EU",
      cpu: "AMD Ryzen 5 3600",
      diskType: "SSD",
      meta: "NAT LXC · SSD + Bulk HDD · Auto-TLS",
      cat: "nat-lxc-poland",
      suffix: "-pl",
      hasIpv6: false,
      pingUrl: "https://ping-pl.natvps.cc/ping",
      highRam: ["4g", "8g", "16g"]
    },
    lt: {
      id: "lt",
      flag: "lt",
      family: "lxc",
      name: "Lithuania",
      city: "Vilnius, EU",
      cpu: "AMD Ryzen 9 5950X",
      diskType: "NVMe",
      meta: "NAT LXC · RAID-1 NVMe · R9700 & B60 GPU",
      cat: "nat-lxc-lithuania",
      suffix: "-lt",
      hasIpv6: false,
      pingUrl: "https://ping-lt.natvps.cc/ping",
      highRam: ["4g", "8g", "16g"]
    },
    fi: {
      id: "fi",
      flag: "fi",
      family: "lxc",
      name: "Finland",
      city: "Helsinki, EU",
      cpu: "Intel Core i7-7700",
      diskType: "NVMe",
      meta: "NAT LXC · RAID-1 NVMe · /80 IPv6",
      cat: "nat-lxc-finland",
      suffix: "-fi",
      hasIpv6: true,
      pingUrl: "https://ping-fi.natvps.cc/ping",
      highRam: ["4g", "8g", "16g"]
    },
    us_kvm: {
      id: "us_kvm",
      flag: "us",
      family: "kvm",
      name: "USA KVM",
      city: "Philadelphia, PA",
      cpu: "AMD Ryzen 7 5700G",
      diskType: "NVMe",
      meta: "Full KVM · Enterprise NVMe · Auto-TLS",
      cat: "nat-kvm-usa",
      suffix: "-us",
      hasIpv6: false,
      has32g: false,
      pingUrl: "https://ping-usphl.natvps.cc/ping"
    },
    uk_kvm: {
      id: "uk_kvm",
      flag: "uk",
      family: "kvm",
      name: "UK KVM",
      city: "Maidenhead",
      cpu: "Intel Xeon E-2388G",
      diskType: "SSD",
      meta: "Full KVM · Enterprise SSD · Auto-TLS",
      cat: "nat-kvm-uk",
      suffix: "-uk",
      hasIpv6: false,
      has32g: false,
      pingUrl: "https://ping-uk.natvps.cc/ping"
    },
    pl_kvm: {
      id: "pl_kvm",
      flag: "pl",
      family: "kvm",
      name: "Poland KVM",
      city: "Warsaw, EU",
      cpu: "AMD Ryzen 5 3600",
      diskType: "SSD",
      meta: "Full KVM · SSD + Bulk HDD · Auto-TLS",
      cat: "nat-kvm-poland",
      suffix: "-pl",
      hasIpv6: false,
      has32g: false,
      pingUrl: "https://ping-pl.natvps.cc/ping"
    },
    lt_kvm: {
      id: "lt_kvm",
      flag: "lt",
      family: "kvm",
      name: "Lithuania KVM",
      city: "Vilnius Datacenter",
      cpu: "2x Intel Xeon E5-2690 v4",
      diskType: "SSD",
      meta: "Full KVM · Enterprise SSD · Daily PBS",
      cat: "nat-kvm-lithuania",
      suffix: "-lt",
      hasIpv6: false,
      has32g: true,
      pingUrl: "https://ping-ltkvm.natvps.cc/ping"
    },
    lt_5g: {
      id: "lt_5g",
      flag: "lt",
      family: "kvm",
      name: "Lithuania 5G KVM",
      city: "Vilnius 5G Mobile",
      cpu: "Intel Core i5-9500T",
      diskType: "NVMe",
      meta: "Full KVM · NVMe · Telia 5G Mobile IP",
      cat: "5g-nat-kvm-lithuania",
      suffix: "-lt",
      hasIpv6: false,
      has32g: false,
      pingUrl: "https://ping-lt5g.natvps.cc/ping"
    },
    lt_dedi: {
      id: "lt_dedi",
      flag: "lt",
      family: "dedi",
      name: "Lithuania Bare-Metal",
      city: "Vilnius, EU",
      cpu: "Apple Silicon, AMD Strix Halo & Intel Core",
      diskType: "NVMe",
      meta: "1 Dedicated IPv4 · Unlimited @ 1 Gbps",
      cat: "dedicated-lithuania",
      hasIpv6: false,
      pingUrl: "https://ping-lt.natvps.cc/ping"
    }
  };

  var MICRO_PLANS = [
    { key: "256", name: "LXC-NAT-256", slugBase: "nat-256", vcpu: "1 vCore", ram: "256 MB RAM", diskGb: 6, bw: "800 GB / mo", dom: "3 Auto-TLS domains", popular: false, y1: 5.50, y2: 9.90, y3: 13.20 },
    { key: "512", name: "LXC-NAT-512", slugBase: "nat-512", vcpu: "1 vCore", ram: "512 MB RAM", diskGb: 10, bw: "1 TB / mo", dom: "5 Auto-TLS domains", popular: true, y1: 7.00, y2: 12.60, y3: 16.80 },
    { key: "1g", name: "LXC-NAT-1G", slugBase: "nat-1g", vcpu: "1 vCore", ram: "1 GB RAM", diskGb: 20, bw: "1.5 TB / mo", dom: "10 Auto-TLS domains", popular: false, y1: 11.99, y2: 21.58, y3: 28.78 },
    { key: "2g", name: "LXC-NAT-2G", slugBase: "nat-2g", vcpu: "2 vCores", ram: "2 GB RAM", diskGb: 35, bw: "2.5 TB / mo", dom: "15 Auto-TLS domains", popular: false, y1: 17.99, y2: 32.38, y3: 43.18 }
  ];

  var HIGH_PLANS = {
    "4g": { name: "LXC-NAT-4G", slugBase: "nat-4g", vcpu: "2 vCores", ram: "4 GB RAM", diskGb: 50, bw: "4 TB / mo", dom: "20 Auto-TLS domains", popular: false, m1: 2.99, m3: 8.52, m6: 16.15, y1: 29.90, y2: 53.82 },
    "8g": { name: "LXC-NAT-8G", slugBase: "nat-8g", vcpu: "4 vCores", ram: "8 GB RAM", diskGb: 90, bw: "6 TB / mo", dom: "30 Auto-TLS domains", popular: true, m1: 5.49, m3: 15.65, m6: 29.65, y1: 54.90, y2: 98.82 },
    "16g": { name: "LXC-NAT-16G", slugBase: "nat-16g", vcpu: "6 vCores", ram: "16 GB RAM", diskGb: 160, bw: "10 TB / mo", dom: "40 Auto-TLS domains", popular: false, m1: 9.99, m3: 28.47, m6: 53.95, y1: 99.90, y2: 179.82 }
  };

  var R9700_GPU_PLANS = [
    { name: "LXC-GPU-2G", slug: "gpu-2g", vram: "2 GB Dedicated GDDR6", vcpu: "1 vCore · 4 GB RAM", disk: "20 GB NVMe", bw: "2 TB / mo", dom: "5 Auto-TLS domains", popular: false, wk: 4.99, m1: 14.99, y2: 323.78, inStock: true },
    { name: "LXC-GPU-4G", slug: "gpu-4g", vram: "4 GB Dedicated GDDR6", vcpu: "2 vCores · 8 GB RAM", disk: "40 GB NVMe", bw: "3 TB / mo", dom: "10 Auto-TLS domains", popular: false, wk: 8.99, m1: 25.99, y2: 561.38, inStock: true },
    { name: "LXC-GPU-8G", slug: "gpu-8g", vram: "8 GB Dedicated GDDR6", vcpu: "4 vCores · 16 GB RAM", disk: "80 GB NVMe", bw: "5 TB / mo", dom: "15 Auto-TLS domains", popular: true, wk: 15.99, m1: 47.99, y2: 1036.58, inStock: true },
    { name: "LXC-GPU-16G", slug: "gpu-16g", vram: "16 GB Dedicated GDDR6", vcpu: "8 vCores · 32 GB RAM", disk: "150 GB NVMe", bw: "10 TB / mo", dom: "25 Auto-TLS domains", popular: false, wk: 29.99, m1: 90.99, y2: 1965.38, inStock: true }
  ];

  var B60_GPU_PLANS = [
    { name: "LXC-B60-2G", slug: "gpu-b60-2g", vram: "2 GB Dedicated GDDR6", vcpu: "1 vCore · 4 GB RAM", disk: "20 GB NVMe", bw: "2 TB / mo", dom: "5 Auto-TLS domains", popular: false, wk: 2.99, m1: 9.49, y2: 204.98, waitlist: true },
    { name: "LXC-B60-4G", slug: "gpu-b60-4g", vram: "4 GB Dedicated GDDR6", vcpu: "2 vCores · 8 GB RAM", disk: "40 GB NVMe", bw: "3 TB / mo", dom: "10 Auto-TLS domains", popular: false, wk: 5.49, m1: 16.49, y2: 356.18, waitlist: true },
    { name: "LXC-B60-12G", slug: "gpu-b60-12g", vram: "12 GB Dedicated GDDR6", vcpu: "6 vCores · 24 GB RAM", disk: "120 GB NVMe", bw: "8 TB / mo", dom: "20 Auto-TLS domains", popular: true, wk: 14.49, m1: 42.99, y2: 928.58, waitlist: true },
    { name: "LXC-B60-24G", slug: "gpu-b60-24g", vram: "24 GB Full Card GDDR6", vcpu: "8 vCores · 32 GB RAM", disk: "200 GB NVMe", bw: "12 TB / mo", dom: "30 Auto-TLS domains", popular: false, wk: 24.99, m1: 74.99, y2: 1619.78, waitlist: true }
  ];

  var DC_KVM_MICRO = [
    { name: "KVM-NAT-300M", slugBase: "kvm-nat-300m", vcpu: "1 vCore", ram: "300 MB RAM", diskGb: 5, bw: "800 GB / mo", ports: "20 Ports + 1 SSH Port", dom: "3 Auto-TLS domains", popular: false, y1: 6.99, y2: 13.28 },
    { name: "KVM-NAT-512M", slugBase: "kvm-nat-512m", vcpu: "1 vCore", ram: "512 MB RAM", diskGb: 5, bw: "1 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "5 Auto-TLS domains", popular: true, y1: 9.99, y2: 18.98 },
    { name: "KVM-NAT-1G", slugBase: "kvm-nat-1g", vcpu: "1 vCore", ram: "1 GB RAM", diskGb: 7, bw: "1 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "10 Auto-TLS domains", popular: false, y1: 13.99, y2: 26.58 },
    { name: "KVM-NAT-2G", slugBase: "kvm-nat-2g", vcpu: "2 vCores", ram: "2 GB RAM", diskGb: 15, bw: "1.5 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "15 Auto-TLS domains", popular: false, y1: 22.99, y2: 43.68 }
  ];

  var DC_KVM_HIGH = [
    { name: "KVM-NAT-4G", slugBase: "kvm-nat-4g", vcpu: "2 vCores", ram: "4 GB RAM", diskGb: 30, bw: "2 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "20 Auto-TLS domains", popular: false, m1: 3.99, m3: 11.37, m6: 21.55, y1: 39.90, y2: 76.61, ltOnly: false },
    { name: "KVM-NAT-8G", slugBase: "kvm-nat-8g", vcpu: "4 vCores", ram: "8 GB RAM", diskGb: 60, bw: "3 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "30 Auto-TLS domains", popular: true, m1: 6.99, m3: 19.92, m6: 37.75, y1: 69.90, y2: 134.21, ltOnly: false },
    { name: "KVM-NAT-16G", slugBase: "kvm-nat-16g", vcpu: "6 vCores", ram: "16 GB RAM", diskGb: 120, bw: "5 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "40 Auto-TLS domains", popular: false, m1: 12.99, m3: 37.02, m6: 70.15, y1: 129.90, y2: 249.41, ltOnly: false },
    { name: "KVM-NAT-32G", slugBase: "kvm-nat-32g", vcpu: "8 vCores", ram: "32 GB RAM", diskGb: 240, bw: "8 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "50 Auto-TLS domains", popular: false, m1: 23.99, m3: 68.37, m6: 129.55, y1: 239.90, y2: 460.61, ltOnly: true }
  ];

  var MOBILE_5G_KVM = [
    { name: "5G-KVM-512M", slug: "5g-kvm-512m-lt", vcpu: "1 vCore", ram: "512 MB RAM", diskGb: 10, bw: "300 GB / mo", ports: "10 Ports + 1 SSH Port", dom: "3 Auto-TLS domains", popular: false, m1: 4.99, m3: 14.22, m6: 26.95, y1: 49.90, y2: 89.82 },
    { name: "5G-KVM-1G", slug: "5g-kvm-1g-lt", vcpu: "1 vCore", ram: "1 GB RAM", diskGb: 15, bw: "500 GB / mo", ports: "15 Ports + 1 SSH Port", dom: "5 Auto-TLS domains", popular: true, m1: 7.99, m3: 22.77, m6: 43.15, y1: 79.90, y2: 143.82 },
    { name: "5G-KVM-2G", slug: "5g-kvm-2g-lt", vcpu: "2 vCores", ram: "2 GB RAM", diskGb: 25, bw: "800 GB / mo", ports: "20 Ports + 1 SSH Port", dom: "10 Auto-TLS domains", popular: false, m1: 13.99, m3: 39.87, m6: 75.55, y1: 139.90, y2: 251.82 },
    { name: "5G-KVM-4G", slug: "5g-kvm-4g-lt", vcpu: "2 vCores", ram: "4 GB RAM", diskGb: 45, bw: "1.2 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "15 Auto-TLS domains", popular: false, m1: 24.99, m3: 71.22, m6: 134.95, y1: 249.90, y2: 449.82 },
    { name: "5G-KVM-8G", slug: "5g-kvm-8g-lt", vcpu: "3 vCores", ram: "8 GB RAM", diskGb: 80, bw: "2 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "20 Auto-TLS domains", popular: false, m1: 39.99, m3: 113.97, m6: 215.95, y1: 399.90, y2: 719.82 },
    { name: "5G-KVM-16G", slug: "5g-kvm-16g-lt", vcpu: "4 vCores", ram: "16 GB RAM", diskGb: 140, bw: "3 TB / mo", ports: "20 Ports + 1 SSH Port", dom: "30 Auto-TLS domains", popular: false, m1: 69.99, m3: 199.47, m6: 377.95, y1: 699.90, y2: 1259.82 }
  ];

  var DEDI_PLANS = [
    { name: "Apple Mac mini M6", cpu: "Apple M6 Silicon", ram: "16 GB Unified RAM", disk: "256 GB NVMe", bw: "Unlimited @ 1 Gbps", ip: "1 Dedicated IPv4", price: 79, waitlist: true, url: "https://natvps.cc/dedicated" },
    { name: "Apple Mac mini M5 Pro", cpu: "15C CPU · 16C GPU", ram: "48 GB Unified RAM", disk: "512 GB NVMe", bw: "Unlimited @ 1 Gbps", ip: "1 Dedicated IPv4", price: 179, waitlist: true, url: "https://natvps.cc/dedicated" },
    { name: "AMD Strix Halo 128GB", cpu: "16C Zen 5 · 40C Radeon GPU", ram: "128 GB Unified RAM", disk: "2 TB NVMe", bw: "Unlimited @ 1 Gbps", ip: "1 Dedicated IPv4", price: 219, popular: true, waitlist: true, url: "https://natvps.cc/dedicated" },
    { name: "Intel Core i5-9500T", cpu: "6 Cores / 6 Threads (3.7 GHz)", ram: "8 GB to 64 GB DDR4", disk: "240 GB SSD to 4 TB NVMe", bw: "Unlimited @ 1 Gbps", ip: "1 Dedicated Telia IPv4", price: 89, waitlist: false, url: "https://natvps.cc/dedicated" }
  ];

  var state = {
    family: "lxc",
    loc: "us_phl",
    microTerm: "y1",
    highTerm: "y1",
    gpuTerm: "wk",
    kvmMicroTerm: "y1",
    kvmHighTerm: "y1",
    mobTerm: "m1",
    view: "cards",
    rtt: {}
  };

  var checkSvg = '<span class="spec-dot" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>';
  var srvSvg = '<span class="plan-title-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg></span>';

  function fmt(n) { return "$" + Number(n).toFixed(2); }

  function renderLocations() {
    var root = document.getElementById("loc-selector");
    if (!root) return;
    var keys = state.family === "kvm"
      ? ["us_kvm", "uk_kvm", "pl_kvm", "lt_kvm", "lt_5g"]
      : (state.family === "dedi" ? ["lt_dedi"] : ["us_phl", "us", "uk", "pl", "lt", "fi"]);
    var fastestKey = null;
    var fastestVal = Infinity;
    keys.forEach(function (k) {
      if (state.rtt[k] && state.rtt[k] < fastestVal) {
        fastestVal = state.rtt[k];
        fastestKey = k;
      }
    });

    root.innerHTML = keys.map(function (k) {
      var loc = LOCATIONS[k];
      var sel = state.loc === k;
      var ms = state.rtt[k];
      var pingHtml = ms
        ? '<span class="ping-pill ' + (ms > 120 ? "is-warn" : "") + '"><span class="ping-dot"></span><span>' + ms + ' ms</span></span>'
        : '<span class="ping-pill"><span class="ping-dot"></span><span>Live RTT</span></span>';
      var fastHtml = (fastestKey === k && keys.length > 1) ? '<span class="fastest-tag">Fastest</span>' : "";
      return (
        '<button type="button" class="selector-card ' + (sel ? "is-selected" : "") + '" data-loc="' + k + '" role="radio" aria-checked="' + sel + '">' +
          '<div class="selector-top">' +
            '<span class="flag-box" aria-hidden="true">' + FLAGS[loc.flag] + '</span>' +
            '<span class="ping-cluster">' + pingHtml + fastHtml + '</span>' +
          '</div>' +
          '<span class="loc-name">' + loc.name + ' <span style="font-weight:450;font-size:13.5px;color:#4A5568;">· ' + loc.city + '</span></span>' +
          '<span class="loc-cpu">' + loc.cpu + '</span>' +
          '<span class="loc-meta">' + loc.meta + '</span>' +
        '</button>'
      );
    }).join("");

    root.querySelectorAll("[data-loc]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.loc = btn.getAttribute("data-loc");
        renderAll();
      });
    });
  }

  function microPricing(p) {
    if (state.microTerm === "y2") return { mo: p.y2 / 24, total: p.y2, anchor: p.y1 * 2, cycle: "every 2 yrs", save: 10 };
    if (state.microTerm === "y3") return { mo: p.y3 / 36, total: p.y3, anchor: p.y1 * 3, cycle: "every 3 yrs", save: 20 };
    return { mo: p.y1 / 12, total: p.y1, anchor: null, cycle: "per year", save: 0 };
  }

  function highPricing(p, termKey, y2SavePct) {
    if (termKey === "m1") return { mo: p.m1, total: p.m1, anchor: null, cycle: "billed monthly", save: 0 };
    if (termKey === "m3") return { mo: p.m3 / 3, total: p.m3, anchor: p.m1 * 3, cycle: "every 3 mo", save: 5 };
    if (termKey === "m6") return { mo: p.m6 / 6, total: p.m6, anchor: p.m1 * 6, cycle: "every 6 mo", save: 10 };
    if (termKey === "y2" && p.y2) return { mo: p.y2 / 24, total: p.y2, anchor: p.m1 * 24, cycle: "every 2 yrs", save: y2SavePct || 25 };
    return { mo: p.y1 / 12, total: p.y1, anchor: p.m1 * 12, cycle: "per year", save: 17 };
  }

  function kvmMicroPricing(p) {
    if (state.kvmMicroTerm === "y2") return { mo: p.y2 / 24, total: p.y2, anchor: p.y1 * 2, cycle: "every 2 yrs", save: 5 };
    return { mo: p.y1 / 12, total: p.y1, anchor: null, cycle: "per year", save: 0 };
  }

  function renderPlanSet(items, priceFn, loc, urlFn, extraNetFn) {
    var html = "";
    if (state.view === "cards") {
      html += '<div class="plans-grid' + (items.length === 3 ? " plans-grid--3" : "") + '">';
      items.forEach(function (p) {
        var pr = priceFn(p);
        var url = urlFn(p);
        var diskLabel = p.disk || (p.diskGb + " GB " + (loc.diskType || "NVMe"));
        var billedHtml = pr.anchor
          ? '<span class="plan-strike">' + fmt(pr.anchor) + '</span><span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle
          : (pr.cycle === "billed monthly" ? "Billed monthly" : 'Billed <span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle);
        html += (
          '<article class="plan-card ' + (p.popular ? "is-popular" : "") + '">' +
            (p.popular ? '<span class="pop-badge">Most Popular</span>' : (pr.save > 0 ? '<span class="pop-badge">Save ' + pr.save + '%</span>' : "")) +
            '<div>' +
              '<div class="plan-title">' + srvSvg + '<span>' + p.name + '</span></div>' +
              '<div class="plan-price-wrap">' +
                '<div class="plan-price-row"><span class="plan-mo">' + fmt(pr.mo) + '</span><span class="plan-unit">/mo</span></div>' +
                '<div class="plan-billed">' + billedHtml + '</div>' +
              '</div>' +
              '<ul class="spec-list">' +
                '<li>' + checkSvg + '<span><strong>' + p.vcpu + '</strong> · ' + loc.cpu + '</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + p.ram + '</strong> · ' + diskLabel + '</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + p.bw + '</strong> @ 1 Gbps</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + p.dom + '</strong> (80/443)</span></li>' +
                '<li>' + checkSvg + '<span>' + extraNetFn(p) + '</span></li>' +
              '</ul>' +
            '</div>' +
            '<a class="plan-cta" href="' + url + '">Configure &amp; Deploy &rarr;</a>' +
          '</article>'
        );
      });
      html += '</div>';
    } else {
      html += '<div class="table-shell"><table class="data-table"><thead><tr><th>Plan</th><th class="tbl-col-cpu">CPU &amp; RAM</th><th class="tbl-col-disk">Disk &amp; Transfer</th><th class="tbl-col-net">Networking</th><th>Price</th><th class="tbl-col-tot">Total Billed</th><th></th></tr></thead><tbody>';
      items.forEach(function (p) {
        var pr = priceFn(p);
        var url = urlFn(p);
        var diskLabel = p.disk || (p.diskGb + " GB " + (loc.diskType || "NVMe"));
        var shortDom = p.dom.replace("Auto-TLS ", "");
        var totStr = (pr.anchor ? '<span class="plan-strike">' + fmt(pr.anchor) + '</span>' : "") + '<span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle;
        html += (
          '<tr>' +
            '<td><span style="font-weight:500;color:#0B1220;">' + p.name + '</span><span class="tbl-mob-specs">' + p.vcpu.replace(" vCores", "vC").replace(" vCore", "vC") + ' · ' + p.ram.replace(" RAM", "") + ' · ' + diskLabel.replace(" NVMe", "").replace(" SSD", "") + '</span></td>' +
            '<td class="tbl-col-cpu">' + p.vcpu + ' · ' + p.ram + '</td>' +
            '<td class="tbl-col-disk">' + diskLabel + ' · ' + p.bw + '</td>' +
            '<td class="tbl-col-net">' + shortDom + ' · ' + extraNetFn(p) + '</td>' +
            '<td><span style="color:#0351FB;font-weight:500;">' + fmt(pr.mo) + '/mo</span><span class="tbl-mob-tot">' + fmt(pr.total) + ' ' + pr.cycle + '</span></td>' +
            '<td class="tbl-col-tot">' + totStr + '</td>' +
            '<td style="text-align:right;"><a class="btn btn-primary" style="height:32px;padding:0 13px;font-size:13px;" href="' + url + '">Deploy &rarr;</a></td>' +
          '</tr>'
        );
      });
      html += '</tbody></table></div>';
    }
    return html;
  }

  function renderGpuCards(items, catSlug) {
    if (state.view === "table") {
      return (
        '<div class="table-shell"><table class="data-table"><thead><tr><th>GPU Plan</th><th class="tbl-col-cpu">Dedicated VRAM &amp; CPU</th><th class="tbl-col-disk">Disk &amp; Transfer</th><th class="tbl-col-net">Networking</th><th>7-Day Pass</th><th>Monthly</th><th class="tbl-col-tot">2 Years (-10%)</th><th></th></tr></thead><tbody>' +
          items.map(function (gp) {
            var url = gp.waitlist
              ? "https://natvps.cc/vps?gpu=1#tariffs"
              : ("https://my.natvps.cc/products/" + catSlug + "/" + gp.slug + "/checkout");
            var cta = gp.waitlist ? "Notify Me &rarr;" : "Deploy &rarr;";
            return (
              '<tr>' +
                '<td><span style="font-weight:500;color:#0B1220;">' + gp.name + '</span><span class="tbl-mob-specs">' + gp.vram + ' · ' + gp.vcpu + '</span></td>' +
                '<td class="tbl-col-cpu">' + gp.vram + ' · ' + gp.vcpu + '</td>' +
                '<td class="tbl-col-disk">' + gp.disk + ' · ' + gp.bw + '</td>' +
                '<td class="tbl-col-net">' + gp.dom.replace("Auto-TLS ", "") + ' · 20 Ports + 1 SSH</td>' +
                '<td><span style="color:#0351FB;font-weight:500;">' + fmt(gp.wk) + '/wk</span></td>' +
                '<td><span style="font-weight:500;color:#0B1220;">' + fmt(gp.m1) + '/mo</span></td>' +
                '<td class="tbl-col-tot"><span style="font-weight:500;color:#0B1220;">' + fmt(gp.y2) + '</span> (' + fmt(gp.y2 / 24) + '/mo)</td>' +
                '<td style="text-align:right;"><a class="btn btn-primary" style="height:32px;padding:0 13px;font-size:13px;" href="' + url + '">' + cta + '</a></td>' +
              '</tr>'
            );
          }).join("") +
        '</tbody></table></div>'
      );
    }
    return (
      '<div class="plans-grid">' +
        items.map(function (gp) {
          var isWeekly = state.gpuTerm === "wk";
          var isY2 = state.gpuTerm === "y2";
          var mainVal = isWeekly ? gp.wk : (isY2 ? (gp.y2 / 24) : gp.m1);
          var unit = isWeekly ? "/wk" : "/mo";
          var subLine = isWeekly
            ? "7-day evaluation pass · or " + fmt(gp.m1) + "/mo"
            : (isY2 ? ('Billed <span style="font-weight:500;color:#0B1220;">' + fmt(gp.y2) + "</span> every 2 yrs") : ("Billed monthly · or " + fmt(gp.wk) + "/wk pass"));
          var url = gp.waitlist
            ? "https://natvps.cc/vps?gpu=1#tariffs"
            : ("https://my.natvps.cc/products/" + catSlug + "/" + gp.slug + "/checkout");
          var cta = gp.waitlist ? "Notify Me on natvps.cc &rarr;" : "Deploy GPU Slice &rarr;";
          return (
            '<article class="plan-card ' + (gp.popular ? "is-popular" : "") + '">' +
              (gp.popular ? '<span class="pop-badge">Popular</span>' : "") +
              '<div>' +
                '<div class="plan-title">' + srvSvg + '<span>' + gp.name + '</span></div>' +
                '<div class="plan-price-wrap">' +
                  '<div class="plan-price-row"><span class="plan-mo">' + fmt(mainVal) + '</span><span class="plan-unit">' + unit + '</span></div>' +
                  '<div class="plan-billed">' + subLine + '</div>' +
                '</div>' +
                '<ul class="spec-list">' +
                  '<li>' + checkSvg + '<span><strong>' + gp.vram + '</strong></span></li>' +
                  '<li>' + checkSvg + '<span><strong>' + gp.vcpu + '</strong></span></li>' +
                  '<li>' + checkSvg + '<span><strong>' + gp.disk + '</strong> · ' + gp.bw + '</span></li>' +
                  '<li>' + checkSvg + '<span><strong>' + gp.dom + '</strong> · 20 Ports + 1 SSH</span></li>' +
                '</ul>' +
              '</div>' +
              '<a class="plan-cta" href="' + url + '">' + cta + '</a>' +
            '</article>'
          );
        }).join("") +
      '</div>'
    );
  }

  function renderCatalog() {
    var container = document.getElementById("dynamic-catalog");
    if (!container) return;
    var loc = LOCATIONS[state.loc];
    var toolbar = document.getElementById("lxc-toolbar");
    if (toolbar) toolbar.style.display = (state.family === "lxc") ? "" : "none";

    var html = "";

    if (state.family === "lxc") {
      var v6Text = loc.hasIpv6 ? "Dedicated /80 IPv6 + 20 Ports + 1 SSH" : "20 Ports + 1 SSH Port";
      html += renderPlanSet(
        MICRO_PLANS,
        microPricing,
        loc,
        function (p) { return "https://my.natvps.cc/products/" + loc.cat + "/" + p.slugBase + loc.suffix + "/checkout"; },
        function () { return v6Text; }
      );

      if (loc.highRam && loc.highRam.length > 0) {
        var highTerms = [
          { k: "m1", label: "1 Month", save: 0 },
          { k: "m3", label: "3 Months", save: 5 },
          { k: "m6", label: "6 Months", save: 10 },
          { k: "y1", label: "1 Year", save: 17 },
          { k: "y2", label: "2 Years", save: 25 }
        ];
        html += (
          '<div class="subhead-kicker">' +
            '<div><h3>High-RAM NAT LXC (' + loc.city + ')</h3><span>For Docker Compose stacks, Gitea/Forgejo, n8n, Dify, Qdrant/pgvector, and CI runners</span></div>' +
            '<div class="term-pills" role="group" aria-label="High-RAM billing cycle">' +
              highTerms.map(function (t) {
                return '<button type="button" class="term-pill ' + (state.highTerm === t.k ? "is-active" : "") + '" data-high-term="' + t.k + '">' +
                  t.label + (t.save ? ' <span class="save-chip ' + (t.save >= 20 ? "save-chip--top" : "") + '">-' + t.save + '%</span>' : "") +
                '</button>';
              }).join("") +
            '</div>' +
          '</div>'
        );
        var highItems = loc.highRam.map(function (hk) { return HIGH_PLANS[hk]; });
        html += renderPlanSet(
          highItems,
          function (p) { return highPricing(p, state.highTerm, 25); },
          loc,
          function (p) { return "https://my.natvps.cc/products/" + loc.cat + "/" + p.slugBase + loc.suffix + "/checkout"; },
          function () { return v6Text; }
        );
      }

      if (state.loc === "lt") {
        var gpuTerms = [
          { k: "wk", label: "7-Day Pass" },
          { k: "m1", label: "Monthly" },
          { k: "y2", label: "2 Years (-10%)" }
        ];
        html += (
          '<div class="subhead-kicker">' +
            '<div><h3>Fractional AMD Radeon AI PRO R9700 GPU Slices (Vilnius, LT)</h3><span>Hardware-isolated GDDR6 VRAM slices for Ollama, vLLM, Open WebUI, FLUX.2 &amp; ComfyUI</span></div>' +
            '<div class="term-pills" role="group" aria-label="GPU billing cycle">' +
              gpuTerms.map(function (t) {
                return '<button type="button" class="term-pill ' + (state.gpuTerm === t.k ? "is-active" : "") + '" data-gpu-term="' + t.k + '">' + t.label + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          renderGpuCards(R9700_GPU_PLANS, "shared-gpu-lithuania") +
          '<div class="subhead-kicker">' +
            '<div><h3>Upcoming Intel Arc Pro B60 24 GB GPU Slices (Vilnius, LT)</h3><span>Next-gen Battlemage GDDR6 VRAM slices for SYCL, OneAPI, Vulkan &amp; llama.cpp</span></div>' +
          '</div>' +
          renderGpuCards(B60_GPU_PLANS, "shared-gpu-b60-lithuania")
        );
      }
    } else if (state.family === "kvm" && state.loc !== "lt_5g") {
      var kvmNetText = loc.hasIpv6 ? "Dedicated /80 IPv6 + 20 Ports + 1 SSH" : "20 Ports + 1 SSH Port";
      html += (
        '<div class="toolbar-row">' +
          '<div class="term-pills" role="group" aria-label="Micro KVM billing period">' +
            '<button type="button" class="term-pill ' + (state.kvmMicroTerm === "y1" ? "is-active" : "") + '" data-kvm-micro="y1">1 Year</button>' +
            '<button type="button" class="term-pill ' + (state.kvmMicroTerm === "y2" ? "is-active" : "") + '" data-kvm-micro="y2">2 Years <span class="save-chip">-5%</span></button>' +
          '</div>' +
          '<a class="btn btn-ghost" href="https://natvps.cc/looking-glass"><span>Full Looking Glass &amp; Subnets &rarr;</span></a>' +
        '</div>'
      );
      html += renderPlanSet(
        DC_KVM_MICRO,
        kvmMicroPricing,
        loc,
        function (p) { return "https://my.natvps.cc/products/" + loc.cat + "/" + p.slugBase + loc.suffix + "/checkout"; },
        function () { return kvmNetText; }
      );

      var kvmHighTerms = [
        { k: "m1", label: "1 Month", save: 0 },
        { k: "m3", label: "3 Months", save: 5 },
        { k: "m6", label: "6 Months", save: 10 },
        { k: "y1", label: "1 Year", save: 17 },
        { k: "y2", label: "2 Years", save: 20 }
      ];
      var kvmHighItems = DC_KVM_HIGH.filter(function (p) { return !p.ltOnly || loc.has32g; });
      html += (
        '<div class="subhead-kicker">' +
          '<div><h3>High-RAM Datacenter NAT KVM (' + loc.city + ')</h3><span>Dedicated Linux kernel, Docker overlay2, Kubernetes/k3s, and all 70 1-Click Apps</span></div>' +
          '<div class="term-pills" role="group" aria-label="High-RAM KVM billing cycle">' +
            kvmHighTerms.map(function (t) {
              return '<button type="button" class="term-pill ' + (state.kvmHighTerm === t.k ? "is-active" : "") + '" data-kvm-high="' + t.k + '">' +
                t.label + (t.save ? ' <span class="save-chip ' + (t.save >= 20 ? "save-chip--top" : "") + '">-' + t.save + '%</span>' : "") +
              '</button>';
            }).join("") +
          '</div>' +
        '</div>'
      );
      html += renderPlanSet(
        kvmHighItems,
        function (p) { return highPricing(p, state.kvmHighTerm, 20); },
        loc,
        function (p) { return "https://my.natvps.cc/products/" + loc.cat + "/" + p.slugBase + loc.suffix + "/checkout"; },
        function () { return kvmNetText; }
      );
    } else if (state.loc === "lt_5g") {
      var mobTerms = [
        { k: "m1", label: "1 Month", save: 0 },
        { k: "m3", label: "3 Months", save: 5 },
        { k: "m6", label: "6 Months", save: 10 },
        { k: "y1", label: "1 Year", save: 17 },
        { k: "y2", label: "2 Years", save: 25 }
      ];
      html += (
        '<div class="toolbar-row">' +
          '<div class="term-pills" role="group" aria-label="5G Mobile KVM billing cycle">' +
            mobTerms.map(function (t) {
              return '<button type="button" class="term-pill ' + (state.mobTerm === t.k ? "is-active" : "") + '" data-mob-term="' + t.k + '">' +
                t.label + (t.save ? ' <span class="save-chip ' + (t.save >= 20 ? "save-chip--top" : "") + '">-' + t.save + '%</span>' : "") +
              '</button>';
            }).join("") +
          '</div>' +
          '<a class="btn btn-ghost" href="https://natvps.cc/vps?virt=kvm&net=5g#tariffs"><span>Open Live 5G Stock on natvps.cc &rarr;</span></a>' +
        '</div>'
      );
      html += renderPlanSet(
        MOBILE_5G_KVM,
        function (p) { return highPricing(p, state.mobTerm, 25); },
        loc,
        function (p) { return "https://my.natvps.cc/products/5g-nat-kvm-lithuania/" + p.slug + "/checkout"; },
        function (p) { return p.ports + " · Telia 5G IP"; }
      );
    } else if (state.family === "dedi") {
      if (state.view === "table") {
        html += (
          '<div class="table-shell"><table class="data-table"><thead><tr><th>Bare-Metal Server</th><th class="tbl-col-cpu">Processor &amp; Memory</th><th class="tbl-col-disk">Storage &amp; Uplink</th><th class="tbl-col-net">IPv4</th><th>Monthly</th><th></th></tr></thead><tbody>' +
            DEDI_PLANS.map(function (dp) {
              return (
                '<tr>' +
                  '<td><span style="font-weight:500;color:#0B1220;">' + dp.name + '</span><span class="tbl-mob-specs">' + dp.cpu + ' · ' + dp.ram + '</span></td>' +
                  '<td class="tbl-col-cpu">' + dp.cpu + ' · ' + dp.ram + '</td>' +
                  '<td class="tbl-col-disk">' + dp.disk + ' · ' + dp.bw + '</td>' +
                  '<td class="tbl-col-net">' + dp.ip + '</td>' +
                  '<td><span style="color:#0351FB;font-weight:500;">$' + dp.price + '/mo</span></td>' +
                  '<td style="text-align:right;"><a class="btn btn-primary" style="height:32px;padding:0 13px;font-size:13px;" href="' + dp.url + '">' + (dp.waitlist ? "Notify Me &rarr;" : "Configure &rarr;") + '</a></td>' +
                '</tr>'
              );
            }).join("") +
          '</tbody></table></div>'
        );
      } else {
        html += (
          '<div class="plans-grid">' +
            DEDI_PLANS.map(function (dp) {
              return (
                '<article class="plan-card ' + (dp.popular ? "is-popular" : "") + '">' +
                  '<div>' +
                    '<div class="plan-title">' + srvSvg + '<span>' + dp.name + '</span></div>' +
                    '<div class="plan-price-wrap">' +
                      '<div class="plan-price-row"><span class="plan-mo">$' + dp.price + '</span><span class="plan-unit">/mo</span></div>' +
                      '<div class="plan-billed">Bare-Metal · Vilnius, EU</div>' +
                    '</div>' +
                    '<ul class="spec-list">' +
                      '<li>' + checkSvg + '<span><strong>' + dp.cpu + '</strong></span></li>' +
                      '<li>' + checkSvg + '<span><strong>' + dp.ram + '</strong></span></li>' +
                      '<li>' + checkSvg + '<span><strong>' + dp.disk + '</strong></span></li>' +
                      '<li>' + checkSvg + '<span><strong>' + dp.bw + '</strong></span></li>' +
                      '<li>' + checkSvg + '<span><strong>' + dp.ip + '</strong></span></li>' +
                    '</ul>' +
                  '</div>' +
                  '<a class="plan-cta" href="' + dp.url + '">' + (dp.waitlist ? "Notify Me on natvps.cc &rarr;" : "Configure Bare-Metal &rarr;") + '</a>' +
                '</article>'
              );
            }).join("") +
          '</div>'
        );
      }
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-high-term]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.highTerm = btn.getAttribute("data-high-term");
        renderCatalog();
      });
    });
    container.querySelectorAll("[data-gpu-term]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.gpuTerm = btn.getAttribute("data-gpu-term");
        renderCatalog();
      });
    });
    container.querySelectorAll("[data-kvm-micro]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.kvmMicroTerm = btn.getAttribute("data-kvm-micro");
        renderCatalog();
      });
    });
    container.querySelectorAll("[data-kvm-high]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.kvmHighTerm = btn.getAttribute("data-kvm-high");
        renderCatalog();
      });
    });
    container.querySelectorAll("[data-mob-term]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.mobTerm = btn.getAttribute("data-mob-term");
        renderCatalog();
      });
    });
  }

  function renderAll() {
    renderLocations();
    document.querySelectorAll("[data-virt-family]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-virt-family") === state.family);
    });
    document.querySelectorAll("[data-micro-term]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-micro-term") === state.microTerm);
    });
    document.querySelectorAll("[data-view-mode]").forEach(function (b) {
      var active = b.getAttribute("data-view-mode") === state.view;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderCatalog();
  }

  var URL_TO_KEYS = {};
  Object.keys(LOCATIONS).forEach(function (k) {
    var u = LOCATIONS[k].pingUrl;
    if (!URL_TO_KEYS[u]) URL_TO_KEYS[u] = [];
    URL_TO_KEYS[u].push(k);
  });

  function measureEndpointRtt(url) {
    var warm = fetch(url + "?w=" + Date.now(), { mode: "no-cors", cache: "no-store" }).catch(function () {});
    return warm.then(function () {
      var samples = [];
      var chain = Promise.resolve();
      for (var i = 0; i < 3; i++) {
        chain = chain.then(function () {
          var t0 = performance.now();
          return fetch(url + "?s=" + Math.random().toString(36).slice(2), { mode: "no-cors", cache: "no-store" })
            .then(function () {
              samples.push(performance.now() - t0);
            })
            .catch(function () {});
        });
      }
      return chain.then(function () {
        if (samples.length > 0) {
          samples.sort(function (a, b) { return a - b; });
          var best = Math.max(1, Math.round(samples[0]));
          (URL_TO_KEYS[url] || []).forEach(function (k) {
            state.rtt[k] = best;
          });
          renderLocations();
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-virt-family]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var fam = btn.getAttribute("data-virt-family");
        if (fam !== state.family) {
          state.family = fam;
          state.loc = (fam === "kvm") ? "us_kvm" : (fam === "dedi" ? "lt_dedi" : "us_phl");
          renderAll();
        }
      });
    });

    document.querySelectorAll("[data-micro-term]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.microTerm = btn.getAttribute("data-micro-term");
        renderAll();
      });
    });

    document.querySelectorAll("[data-view-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = btn.getAttribute("data-view-mode");
        renderAll();
      });
    });

    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            var orig = btn.textContent;
            btn.textContent = "Copied!";
            setTimeout(function () { btn.textContent = orig; }, 1600);
          });
        }
      });
    });

    renderAll();

    // Measure live browser RTT across all 8 unique endpoints sequentially
    var pingChain = Promise.resolve();
    Object.keys(URL_TO_KEYS).forEach(function (u) {
      pingChain = pingChain.then(function () { return measureEndpointRtt(u); });
    });
  });
})();

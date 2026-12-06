(function () {
  "use strict";

  var FLAGS = {
    us: '<svg viewBox="0 0 64 48"><rect width="64" height="48" fill="#FFFFFF"/><g fill="#B22234"><rect y="0" width="64" height="3.7"/><rect y="7.4" width="64" height="3.7"/><rect y="14.8" width="64" height="3.7"/><rect y="22.2" width="64" height="3.7"/><rect y="29.6" width="64" height="3.7"/><rect y="37" width="64" height="3.7"/><rect y="44.3" width="64" height="3.7"/></g><rect width="27.5" height="25.9" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="4.6" cy="4.6" r="1.2"/><circle cx="10.6" cy="4.6" r="1.2"/><circle cx="16.6" cy="4.6" r="1.2"/><circle cx="22.6" cy="4.6" r="1.2"/><circle cx="7.6" cy="9.2" r="1.2"/><circle cx="13.6" cy="9.2" r="1.2"/><circle cx="19.6" cy="9.2" r="1.2"/><circle cx="4.6" cy="13.8" r="1.2"/><circle cx="10.6" cy="13.8" r="1.2"/><circle cx="16.6" cy="13.8" r="1.2"/><circle cx="22.6" cy="13.8" r="1.2"/><circle cx="7.6" cy="18.4" r="1.2"/><circle cx="13.6" cy="18.4" r="1.2"/><circle cx="19.6" cy="18.4" r="1.2"/><circle cx="4.6" cy="22.5" r="1.2"/><circle cx="10.6" cy="22.5" r="1.2"/><circle cx="16.6" cy="22.5" r="1.2"/><circle cx="22.6" cy="22.5" r="1.2"/></g></svg>',
    lt: '<svg viewBox="0 0 64 48"><rect width="64" height="16" fill="#FDB913"/><rect y="16" width="64" height="16" fill="#006A44"/><rect y="32" width="64" height="16" fill="#C1272D"/></svg>',
    fi: '<svg viewBox="0 0 64 48"><rect width="64" height="48" fill="#FFFFFF"/><rect y="18" width="64" height="12" fill="#003580"/><rect x="18" width="12" height="48" fill="#003580"/></svg>'
  };

  var LOCATIONS = {
    us: {
      id: "us",
      name: "United States",
      city: "Tampa, FL",
      cpu: "AMD EPYC 7742",
      meta: "NVMe · Dedicated /80 IPv6",
      cat: "nat-lxc-usa-tampa",
      suffix: "",
      hasIpv6: true,
      pingUrl: "https://ping-us.natvps.cc/ping",
      highRam: []
    },
    lt: {
      id: "lt",
      name: "Lithuania",
      city: "Vilnius, EU",
      cpu: "AMD Ryzen 9 5950X",
      meta: "RAID-1 NVMe · R9700 GPU",
      cat: "nat-lxc-lithuania",
      suffix: "-lt",
      hasIpv6: false,
      pingUrl: "https://ping-lt.natvps.cc/ping",
      highRam: ["4g", "8g", "16g"]
    },
    fi: {
      id: "fi",
      name: "Finland",
      city: "Helsinki, EU",
      cpu: "Intel Core i7-7700",
      meta: "RAID-1 NVMe · Dedicated /80 IPv6",
      cat: "nat-lxc-finland",
      suffix: "-fi",
      hasIpv6: true,
      pingUrl: "https://ping-fi.natvps.cc/ping",
      highRam: ["4g", "8g"]
    }
  };

  var MICRO_PLANS = [
    { key: "256", name: "LXC-NAT-256", slugBase: "nat-256", vcpu: "1 vCore", ram: "256 MB RAM", disk: "6 GB NVMe", bw: "800 GB / mo", dom: "3 Auto-TLS domains", popular: false, y1: 5.50, y2: 9.90, y3: 13.20 },
    { key: "512", name: "LXC-NAT-512", slugBase: "nat-512", vcpu: "1 vCore", ram: "512 MB RAM", disk: "10 GB NVMe", bw: "1 TB / mo", dom: "5 Auto-TLS domains", popular: true, y1: 7.00, y2: 12.60, y3: 16.80 },
    { key: "1g", name: "LXC-NAT-1G", slugBase: "nat-1g", vcpu: "1 vCore", ram: "1 GB RAM", disk: "20 GB NVMe", bw: "1.5 TB / mo", dom: "10 Auto-TLS domains", popular: false, y1: 11.99, y2: 21.58, y3: 28.78 },
    { key: "2g", name: "LXC-NAT-2G", slugBase: "nat-2g", vcpu: "2 vCores", ram: "2 GB RAM", disk: "35 GB NVMe", bw: "2.5 TB / mo", dom: "15 Auto-TLS domains", popular: false, y1: 17.99, y2: 32.38, y3: 43.18 }
  ];

  var HIGH_PLANS = {
    "4g": { name: "LXC-NAT-4G", slugBase: "nat-4g", vcpu: "2 vCores", ram: "4 GB RAM", disk: "50 GB NVMe", bw: "4 TB / mo", dom: "20 Auto-TLS domains", popular: false, m1: 2.99, m3: 8.52, m6: 16.15, y1: 29.90, y2: 53.82 },
    "8g": { name: "LXC-NAT-8G", slugBase: "nat-8g", vcpu: "4 vCores", ram: "8 GB RAM", disk: "90 GB NVMe", bw: "6 TB / mo", dom: "30 Auto-TLS domains", popular: true, m1: 5.49, m3: 15.65, m6: 29.65, y1: 54.90, y2: 98.82 },
    "16g": { name: "LXC-NAT-16G", slugBase: "nat-16g", vcpu: "6 vCores", ram: "16 GB RAM", disk: "160 GB NVMe", bw: "10 TB / mo", dom: "40 Auto-TLS domains", popular: false, m1: 9.99, m3: 28.47, m6: 53.95, y1: 99.90, y2: 179.82 }
  };

  var GPU_PLANS = [
    { name: "LXC-GPU-4G", slug: "gpu-4g", vram: "4 GB Dedicated GDDR6", vcpu: "2 vCores · 8 GB RAM", disk: "40 GB NVMe", bw: "3 TB / mo", dom: "10 Auto-TLS domains", popular: false, price: 12.99 },
    { name: "LXC-GPU-8G", slug: "gpu-8g", vram: "8 GB Dedicated GDDR6", vcpu: "4 vCores · 16 GB RAM", disk: "80 GB NVMe", bw: "5 TB / mo", dom: "15 Auto-TLS domains", popular: true, price: 24.99 },
    { name: "LXC-GPU-16G", slug: "gpu-16g", vram: "16 GB Dedicated GDDR6", vcpu: "8 vCores · 32 GB RAM", disk: "150 GB NVMe", bw: "10 TB / mo", dom: "25 Auto-TLS domains", popular: false, price: 44.99 }
  ];

  var state = {
    loc: "us",
    microTerm: "y3", // default showcase or y1? Let's default to y1 and let user click y2/y3, or y1 so base $5.50/yr matches natvps.cc!
    highTerm: "y1",
    view: "cards",
    rtt: {}
  };
  state.microTerm = "y1";

  var checkSvg = '<span class="spec-dot" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>';
  var srvSvg = '<span class="plan-title-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg></span>';

  function fmt(n) { return "$" + Number(n).toFixed(2); }

  function renderLocations() {
    var root = document.getElementById("loc-selector");
    if (!root) return;
    var fastestKey = null;
    var fastestVal = Infinity;
    Object.keys(state.rtt).forEach(function (k) {
      if (state.rtt[k] < fastestVal) {
        fastestVal = state.rtt[k];
        fastestKey = k;
      }
    });

    root.innerHTML = ["us", "lt", "fi"].map(function (k) {
      var loc = LOCATIONS[k];
      var sel = state.loc === k;
      var ms = state.rtt[k];
      var pingHtml = ms
        ? '<span class="ping-pill ' + (ms > 120 ? "is-warn" : "") + '"><span class="ping-dot"></span><span>' + ms + ' ms</span></span>'
        : '<span class="ping-pill"><span class="ping-dot"></span><span>Live RTT</span></span>';
      var fastHtml = (fastestKey === k) ? '<span class="fastest-tag">Fastest</span>' : "";
      return (
        '<button type="button" class="selector-card ' + (sel ? "is-selected" : "") + '" data-loc="' + k + '" role="radio" aria-checked="' + sel + '">' +
          '<div class="selector-top">' +
            '<span class="flag-box" aria-hidden="true">' + FLAGS[k] + '</span>' +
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
    if (state.microTerm === "y2") {
      return { mo: p.y2 / 24, total: p.y2, anchor: p.y1 * 2, cycle: "every 2 yrs", save: 10 };
    }
    if (state.microTerm === "y3") {
      return { mo: p.y3 / 36, total: p.y3, anchor: p.y1 * 3, cycle: "every 3 yrs", save: 20 };
    }
    return { mo: p.y1 / 12, total: p.y1, anchor: null, cycle: "per year", save: 0 };
  }

  function highPricing(p) {
    if (state.highTerm === "m1") return { mo: p.m1, total: p.m1, anchor: null, cycle: "billed monthly", save: 0 };
    if (state.highTerm === "m3") return { mo: p.m3 / 3, total: p.m3, anchor: p.m1 * 3, cycle: "every 3 mo", save: 5 };
    if (state.highTerm === "m6") return { mo: p.m6 / 6, total: p.m6, anchor: p.m1 * 6, cycle: "every 6 mo", save: 10 };
    if (state.highTerm === "y2") return { mo: p.y2 / 24, total: p.y2, anchor: p.m1 * 24, cycle: "every 2 yrs", save: 25 };
    return { mo: p.y1 / 12, total: p.y1, anchor: p.m1 * 12, cycle: "per year", save: 17 };
  }

  function renderCatalog() {
    var container = document.getElementById("dynamic-catalog");
    if (!container) return;
    var loc = LOCATIONS[state.loc];
    var v6Text = loc.hasIpv6 ? "Dedicated /80 IPv6 + 20 IPv4 Ports" : "20 IPv4 Ports + 1 SSH Port";

    var html = "";

    if (state.view === "cards") {
      html += '<div class="plans-grid">';
      MICRO_PLANS.forEach(function (p) {
        var pr = microPricing(p);
        var url = "https://my.natvps.cc/products/" + loc.cat + "/" + p.slugBase + loc.suffix + "/checkout";
        var billedHtml = pr.anchor
          ? '<span class="plan-strike">' + fmt(pr.anchor) + '</span><span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle
          : 'Billed <span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle;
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
                '<li>' + checkSvg + '<span><strong>' + p.ram + '</strong> · ' + p.disk + '</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + p.bw + '</strong> @ 1 Gbps</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + p.dom + '</strong> (80/443)</span></li>' +
                '<li>' + checkSvg + '<span>' + v6Text + '</span></li>' +
              '</ul>' +
            '</div>' +
            '<a class="plan-cta" href="' + url + '">Configure &amp; Deploy &rarr;</a>' +
          '</article>'
        );
      });
      html += '</div>';
    } else {
      html += '<div class="table-shell"><table class="data-table"><thead><tr><th>Plan</th><th class="tbl-col-cpu">CPU &amp; RAM</th><th class="tbl-col-disk">NVMe &amp; Transfer</th><th class="tbl-col-net">Networking</th><th>Price</th><th class="tbl-col-tot">Total Billed</th><th></th></tr></thead><tbody>';
      MICRO_PLANS.forEach(function (p) {
        var pr = microPricing(p);
        var url = "https://my.natvps.cc/products/" + loc.cat + "/" + p.slugBase + loc.suffix + "/checkout";
        var shortDom = p.dom.replace("Auto-TLS ", "");
        var totStr = (pr.anchor ? '<span class="plan-strike">' + fmt(pr.anchor) + '</span>' : "") + '<span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle;
        html += (
          '<tr>' +
            '<td><span style="font-weight:500;color:#0B1220;">' + p.name + '</span><span class="tbl-mob-specs">' + p.vcpu.replace(" vCores", "vC").replace(" vCore", "vC") + ' · ' + p.ram.replace(" RAM", "") + ' · ' + p.disk.replace(" NVMe", "") + '</span></td>' +
            '<td class="tbl-col-cpu">' + p.vcpu + ' · ' + p.ram + '</td>' +
            '<td class="tbl-col-disk">' + p.disk + ' · ' + p.bw + '</td>' +
            '<td class="tbl-col-net">' + shortDom + ' · ' + (loc.hasIpv6 ? "/80 IPv6" : "20 Ports") + '</td>' +
            '<td><span style="color:#0351FB;font-weight:500;">' + fmt(pr.mo) + '/mo</span><span class="tbl-mob-tot">' + fmt(pr.total) + ' ' + pr.cycle + '</span></td>' +
            '<td class="tbl-col-tot">' + totStr + '</td>' +
            '<td style="text-align:right;"><a class="btn btn-primary" style="height:32px;padding:0 13px;font-size:13px;" href="' + url + '">Deploy &rarr;</a></td>' +
          '</tr>'
        );
      });
      html += '</tbody></table></div>';
    }

    if (loc.highRam.length > 0) {
      var highTerms = [
        { k: "m1", label: "1 Month", save: 0 },
        { k: "m3", label: "3 Months", save: 5 },
        { k: "m6", label: "6 Months", save: 10 },
        { k: "y1", label: "1 Year", save: 17 },
        { k: "y2", label: "2 Years", save: 25 }
      ];
      html += (
        '<div class="subhead-kicker">' +
          '<div><h3>High-RAM NAT LXC (' + loc.name + ')</h3><span>For larger Docker Compose stacks, Gitea/Forgejo, n8n, databases, and CI runners</span></div>' +
          '<div class="term-pills" role="group" aria-label="High-RAM billing cycle">' +
            highTerms.map(function (t) {
              return '<button type="button" class="term-pill ' + (state.highTerm === t.k ? "is-active" : "") + '" data-high-term="' + t.k + '">' +
                t.label + (t.save ? ' <span class="save-chip ' + (t.save >= 20 ? "save-chip--top" : "") + '">-' + t.save + '%</span>' : "") +
              '</button>';
            }).join("") +
          '</div>' +
        '</div>'
      );

      html += '<div class="plans-grid plans-grid--3">';
      loc.highRam.forEach(function (hk) {
        var hp = HIGH_PLANS[hk];
        var pr = highPricing(hp);
        var url = "https://my.natvps.cc/products/" + loc.cat + "/" + hp.slugBase + loc.suffix + "/checkout";
        var billedHtml = pr.anchor
          ? '<span class="plan-strike">' + fmt(pr.anchor) + '</span><span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle
          : (state.highTerm === "m1" ? "Billed monthly" : 'Billed <span style="font-weight:500;color:#0B1220;">' + fmt(pr.total) + '</span> ' + pr.cycle);
        html += (
          '<article class="plan-card ' + (hp.popular ? "is-popular" : "") + '">' +
            (pr.save > 0 ? '<span class="pop-badge">Save ' + pr.save + '%</span>' : "") +
            '<div>' +
              '<div class="plan-title">' + srvSvg + '<span>' + hp.name + '</span></div>' +
              '<div class="plan-price-wrap">' +
                '<div class="plan-price-row"><span class="plan-mo">' + fmt(pr.mo) + '</span><span class="plan-unit">/mo</span></div>' +
                '<div class="plan-billed">' + billedHtml + '</div>' +
              '</div>' +
              '<ul class="spec-list">' +
                '<li>' + checkSvg + '<span><strong>' + hp.vcpu + '</strong> · ' + loc.cpu + '</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + hp.ram + '</strong> · ' + hp.disk + '</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + hp.bw + '</strong> @ 1 Gbps</span></li>' +
                '<li>' + checkSvg + '<span><strong>' + hp.dom + '</strong> (80/443)</span></li>' +
              '</ul>' +
            '</div>' +
            '<a class="plan-cta" href="' + url + '">Configure &amp; Deploy &rarr;</a>' +
          '</article>'
        );
      });
      html += '</div>';
    }

    if (state.loc === "lt") {
      html += (
        '<div class="subhead-kicker">' +
          '<div><h3>Shared AMD Radeon AI PRO R9700 GPU Slices (Vilnius, LT)</h3><span>Hardware-enforced GDDR6 VRAM isolation for Ollama, Open WebUI, LiteLLM &amp; ROCm/Vulkan inference</span></div>' +
        '</div>' +
        '<div class="plans-grid plans-grid--3">' +
          GPU_PLANS.map(function (gp) {
            var url = "https://my.natvps.cc/products/shared-gpu-lithuania/" + gp.slug + "/checkout";
            return (
              '<article class="plan-card ' + (gp.popular ? "is-popular" : "") + '">' +
                (gp.popular ? '<span class="pop-badge">Popular AI Slice</span>' : "") +
                '<div>' +
                  '<div class="plan-title">' + srvSvg + '<span>' + gp.name + '</span></div>' +
                  '<div class="plan-price-wrap">' +
                    '<div class="plan-price-row"><span class="plan-mo">' + fmt(gp.price) + '</span><span class="plan-unit">/mo</span></div>' +
                    '<div class="plan-billed">Hardware VRAM isolated · Ryzen 9 5950X</div>' +
                  '</div>' +
                  '<ul class="spec-list">' +
                    '<li>' + checkSvg + '<span><strong>' + gp.vram + '</strong></span></li>' +
                    '<li>' + checkSvg + '<span><strong>' + gp.vcpu + '</strong></span></li>' +
                    '<li>' + checkSvg + '<span><strong>' + gp.disk + '</strong> · ' + gp.bw + '</span></li>' +
                    '<li>' + checkSvg + '<span><strong>' + gp.dom + '</strong> (80/443)</span></li>' +
                  '</ul>' +
                '</div>' +
                '<a class="plan-cta" href="' + url + '">Deploy GPU Slice &rarr;</a>' +
              '</article>'
            );
          }).join("") +
        '</div>'
      );
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-high-term]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.highTerm = btn.getAttribute("data-high-term");
        renderCatalog();
      });
    });
  }

  function renderAll() {
    renderLocations();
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

  function measureNodeRtt(key) {
    var url = LOCATIONS[key].pingUrl;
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
          state.rtt[key] = Math.max(1, Math.round(samples[0]));
          renderLocations();
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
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

    // Measure live browser RTT across US, Lithuania, and Finland sequentially
    measureNodeRtt("us")
      .then(function () { return measureNodeRtt("lt"); })
      .then(function () { return measureNodeRtt("fi"); });
  });
})();

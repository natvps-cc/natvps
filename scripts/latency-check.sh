#!/usr/bin/env bash
# ==============================================================================
# latency-check.sh - Measure Live HTTPS RTT to All 8 natvps.cc Data Centers
# Repository: https://github.com/natvps-cc/natvps
# Looking Glass: https://natvps.cc/looking-glass
# ==============================================================================
set -euo pipefail

if ! command -v curl >/dev/null 2>&1; then
  echo "Error: 'curl' is required to run latency-check.sh." >&2
  exit 1
fi

SAMPLES="${SAMPLES:-4}"

BOLD="\033[1m"
BLUE="\033[38;5;33m"
GREEN="\033[32m"
RESET="\033[0m"

printf "\n${BOLD}${BLUE}natvps.cc - Multi-Region Latency Benchmark (${SAMPLES} warmed HTTPS samples/node)${RESET}\n"
printf "==============================================================================\n\n"

NODES=(
  "usphl|USA (Philadelphia, PA)          |Ryzen 7 5700G · LXC & KVM · NVMe     |https://ping-usphl.natvps.cc/ping|https://natvps.cc/vps?loc=us#tariffs"
  "us|USA (Tampa, FL)                 |AMD EPYC 7742 · LXC · /80 IPv6       |https://ping-us.natvps.cc/ping|https://natvps.cc/vps?loc=us#tariffs"
  "uk|United Kingdom (Maidenhead)     |Xeon E-2388G · LXC & KVM · SSD       |https://ping-uk.natvps.cc/ping|https://natvps.cc/vps?loc=uk#tariffs"
  "pl|Poland (Warsaw, EU)             |Ryzen 5 3600 · LXC & KVM · SSD+HDD   |https://ping-pl.natvps.cc/ping|https://natvps.cc/vps?loc=pl#tariffs"
  "lt|Lithuania (Vilnius LXC/GPU)     |Ryzen 9 5950X · NVMe & R9700 GPU     |https://ping-lt.natvps.cc/ping|https://natvps.cc/vps?loc=lt#tariffs"
  "ltkvm|Lithuania (Vilnius DC KVM)      |2x Xeon E5-2690 v4 · Proxmox KVM     |https://ping-ltkvm.natvps.cc/ping|https://natvps.cc/vps?virt=kvm#tariffs"
  "lt5g|Lithuania (Vilnius 5G KVM)      |Core i5-9500T · Telia 5G Mobile KVM  |https://ping-lt5g.natvps.cc/ping|https://natvps.cc/vps?virt=kvm&net=5g#tariffs"
  "fi|Finland (Helsinki, EU)          |Intel Core i7-7700 · RAID-1 NVMe     |https://ping-fi.natvps.cc/ping|https://natvps.cc/vps?loc=fi#tariffs"
)

BEST_MS=999999
BEST_NAME=""
BEST_URL=""

for entry in "${NODES[@]}"; do
  IFS='|' read -r CODE LABEL HW PING_URL ORDER_URL <<< "$entry"

  # Warm TLS + TCP connection first, then measure application RTT on keep-alive or fresh probes
  curl -fsS -o /dev/null --max-time 5 "$PING_URL" 2>/dev/null || true

  TOTAL_MS=0
  OK_COUNT=0
  for _ in $(seq 1 "$SAMPLES"); do
    RAW=$(curl -fsS -o /dev/null --max-time 5 -w "%{time_pretransfer} %{time_starttransfer}" "$PING_URL" 2>/dev/null || echo "")
    if [ -n "$RAW" ]; then
      MS=$(awk -v raw="$RAW" 'BEGIN {
        split(raw, t, " ");
        diff = (t[2] - t[1]) * 1000.0;
        if (diff < 0.5) diff = t[2] * 1000.0;
        printf "%.1f", diff;
      }')
      TOTAL_MS=$(awk -v a="$TOTAL_MS" -v b="$MS" 'BEGIN { printf "%.2f", a + b }')
      OK_COUNT=$((OK_COUNT + 1))
    fi
  done

  if [ "$OK_COUNT" -gt 0 ]; then
    AVG_MS=$(awk -v tot="$TOTAL_MS" -v n="$OK_COUNT" 'BEGIN { printf "%.1f", tot / n }')
    AVG_INT=$(awk -v avg="$AVG_MS" 'BEGIN { printf "%d", avg * 10 }')
    printf "  %-32s | %-36s | ${BOLD}%6s ms${RESET}\n" "$LABEL" "$HW" "$AVG_MS"
    if [ "$AVG_INT" -lt "$BEST_MS" ]; then
      BEST_MS="$AVG_INT"
      BEST_AVG="$AVG_MS"
      BEST_NAME="$(echo "$LABEL" | sed 's/[[:space:]]*$//')"
      BEST_URL="$ORDER_URL"
    fi
  else
    printf "  %-32s | %-36s | unreachable\n" "$LABEL" "$HW"
  fi
done

printf "\n"
if [ -n "$BEST_NAME" ]; then
  printf "${GREEN}${BOLD}Fastest Region:${RESET} %s (~%s ms)\n" "$BEST_NAME" "$BEST_AVG"
  printf "${BOLD}Deploy Plan   :${RESET} %s\n" "$BEST_URL"
fi
printf "${BOLD}Browser LG    :${RESET} https://natvps.cc/looking-glass\n\n"

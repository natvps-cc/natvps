#!/usr/bin/env bash
# ==============================================================================
# nat-doctor.sh - Diagnostic & Readiness Check for natvps.cc NAT LXC Containers
# Repository: https://github.com/natvps-cc/natvps
# Documentation: https://docs.natvps.cc
# ==============================================================================
set -euo pipefail

BOLD="\033[1m"
BLUE="\033[38;5;33m"
GREEN="\033[32m"
YELLOW="\033[33m"
RED="\033[31m"
RESET="\033[0m"

pass() { printf "  ${GREEN}[PASS]${RESET} %s\n" "$1"; }
warn() { printf "  ${YELLOW}[WARN]${RESET} %s\n" "$1"; }
fail() { printf "  ${RED}[FAIL]${RESET} %s\n" "$1"; }
info() { printf "  ${BLUE}[INFO]${RESET} %s\n" "$1"; }

printf "\n${BOLD}${BLUE}natvps.cc - NAT LXC Container Diagnostic (nat-doctor)${RESET}\n"
printf "==============================================================\n\n"

# 1. OS, Kernel & Virtualization
printf "${BOLD}1. Container Runtime & Resources${RESET}\n"
OS_NAME="Linux"
if [ -f /etc/os-release ]; then
  # shellcheck disable=SC1091
  . /etc/os-release
  OS_NAME="${PRETTY_NAME:-Linux}"
fi
info "OS Image      : ${OS_NAME}"
info "Kernel        : $(uname -sr) ($(uname -m))"

if [ -f /sys/fs/cgroup/memory.max ]; then
  MEM_MAX=$(cat /sys/fs/cgroup/memory.max)
  if [ "$MEM_MAX" != "max" ]; then
    MEM_MB=$((MEM_MAX / 1024 / 1024))
    pass "cgroup v2 RAM : ${MEM_MB} MB limit detected"
  else
    info "cgroup v2 RAM : unrestricted / host view"
  fi
else
  MEM_TOTAL_KB=$(awk '/MemTotal/ {print $2}' /proc/meminfo 2>/dev/null || echo 0)
  info "Memory Total  : $((MEM_TOTAL_KB / 1024)) MB"
fi

DISK_LINE=$(df -h / | awk 'NR==2 {print $2 " total, " $3 " used, " $4 " free (" $5 ")"}')
info "Root Storage  : ${DISK_LINE}"

# 2. Kernel Devices for VPN & Nested Docker
printf "\n${BOLD}2. VPN & Nested Container Capabilities${RESET}\n"
if [ -c /dev/net/tun ]; then
  pass "/dev/net/tun  : Present (WireGuard, AmneziaWG, Tailscale, OpenVPN ready)"
else
  warn "/dev/net/tun  : Missing (enable TUN/TAP or contact support@natvps.cc)"
fi

if [ -c /dev/fuse ]; then
  pass "/dev/fuse     : Present (fuse-overlayfs / nested Docker ready on 512MB+ plans)"
else
  warn "/dev/fuse     : Not exposed in this container"
fi

if [ -d /dev/dri ]; then
  RENDER_NODES=$(ls /dev/dri/renderD* 2>/dev/null | tr '\n' ' ' || true)
  if [ -n "$RENDER_NODES" ]; then
    pass "AMD GPU Slice : Render node(s) detected (${RENDER_NODES})"
  fi
fi

# 3. Network Interfaces, Outbound NAT IPv4 & /80 IPv6
printf "\n${BOLD}3. Addressing & Outbound Connectivity${RESET}\n"
PRIV_V4=$(ip -4 -o addr show scope global 2>/dev/null | awk '{print $2 ": " $4}' | tr '\n' ' ' || true)
GLOBAL_V6=$(ip -6 -o addr show scope global 2>/dev/null | awk '{print $2 ": " $4}' | head -n 2 | tr '\n' ' ' || true)

[ -n "$PRIV_V4" ] && info "Internal IPv4 : ${PRIV_V4}" || warn "No global-scope internal IPv4 detected"
[ -n "$GLOBAL_V6" ] && pass "Routed IPv6   : ${GLOBAL_V6}" || info "Routed IPv6   : Not configured (IPv4 NAT + 80/443 Auto-TLS mode)"

if getent hosts natvps.cc >/dev/null 2>&1; then
  pass "DNS Resolver  : Resolving public domains cleanly"
else
  fail "DNS Resolver  : Failed to resolve natvps.cc (check /etc/resolv.conf)"
fi

if command -v curl >/dev/null 2>&1; then
  if curl -4 -fsS --max-time 4 https://natvps.cc/robots.txt >/dev/null 2>&1; then
    pass "Outbound IPv4 : HTTPS egress working"
  else
    fail "Outbound IPv4 : HTTPS egress check timed out"
  fi

  if [ -n "$GLOBAL_V6" ]; then
    if curl -6 -fsS --max-time 4 https://ifconfig.co/ip >/dev/null 2>&1; then
      pass "Outbound IPv6 : Native IPv6 HTTPS egress working"
    else
      warn "Outbound IPv6 : Address assigned, but IPv6 HTTPS test timed out"
    fi
  fi
else
  info "Install 'curl' to run outbound HTTPS connectivity checks"
fi

# 4. Active Listening Services Inside Container
printf "\n${BOLD}4. Listening TCP/UDP Ports (Map these in my.natvps.cc -> Port Rules or Domains)${RESET}\n"
if command -v ss >/dev/null 2>&1; then
  ss -tulnp 2>/dev/null | awk 'NR==1 || /LISTEN|UNCONN/ {printf "  %s\n", $0}' | head -n 20
else
  info "'ss' utility not installed (apt install iproute2 / apk add iproute2)"
fi

printf "\n${BOLD}Helpful Links:${RESET}\n"
printf "  Client Panel & Port Rules : https://my.natvps.cc\n"
printf "  80/443 Auto-TLS Guide     : https://docs.natvps.cc/ipv4-port-forwarding\n"
printf "  Network Looking Glass     : https://natvps.cc/looking-glass\n\n"

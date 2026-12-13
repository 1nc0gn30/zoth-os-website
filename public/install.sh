#!/usr/bin/env bash
# ==============================================================================
# ZothOS v3.4.0 & ZothOS-Lite v1.3.0 — Sovereign Bootstrap & Verification Helper
# Canonical URL: https://zothos.nullai.tech/install.sh
# Engineered by Neal Frazier Tech (@1nc0gn30) • NullAI Platform
# ==============================================================================
set -euo pipefail

VERSION="3.4.0"
ISO_NAME="zothos-3.4-amd64.iso"
REPO_URL="https://github.com/NullAITech/zoth-os.git"
DEFAULT_DIR="${HOME}/NullAITech/zoth-os"

usage() {
  cat <<'EOF'
ZothOS v3.4.0 Sovereign Bootstrap & Verification Helper
https://zothos.nullai.tech

Usage:
  install.sh --verify-iso <path/to/zothos-3.4-amd64.iso> [checksum.sha256]
      Verify SHA-256 digest of a downloaded ZothOS v3.4.0 or ZothOS-Lite v1.3.0 ISO.

  install.sh --clone [target-dir]
      Clone NullAITech/zoth-os into [target-dir] (default: ~/NullAITech/zoth-os)
      and run `zoth-sandbox audit-chroot` when available (or repo chroot check).

  install.sh --audit-chroot [repo-dir]
      Run zoth-sandbox audit-chroot to verify all 444 prebuilt chroot CLI binaries
      (non_exec=0) and 146 automated hygiene/security checks.

  install.sh --help
      Show this usage help and exit.

Examples:
  curl -fsSL https://zothos.nullai.tech/install.sh | bash -s -- --help
  curl -fsSL https://zothos.nullai.tech/install.sh -o zothos-install.sh && chmod +x zothos-install.sh
  ./zothos-install.sh --verify-iso ./zothos-3.4-amd64.iso ./zothos-3.4-amd64.iso.sha256
  ./zothos-install.sh --clone ~/NullAITech/zoth-os
EOF
}

verify_iso() {
  local iso_path="${1:-}"
  local sha_file="${2:-}"

  if [[ -z "${iso_path}" ]]; then
    echo "[ERROR] Missing ISO file path. Example: $0 --verify-iso ./${ISO_NAME}" >&2
    exit 2
  fi
  if [[ ! -f "${iso_path}" ]]; then
    echo "[ERROR] ISO file not found: ${iso_path}" >&2
    exit 1
  fi

  local hash_cmd=""
  if command -v sha256sum >/dev/null 2>&1; then
    hash_cmd="sha256sum"
  elif command -v shasum >/dev/null 2>&1; then
    hash_cmd="shasum -a 256"
  else
    echo "[ERROR] Neither sha256sum nor shasum found in PATH." >&2
    exit 1
  fi

  echo "[ZothOS v${VERSION}] Computing SHA-256 for ${iso_path}..."
  local computed
  computed="$(${hash_cmd} "${iso_path}" | awk '{print $1}')"
  echo "  SHA-256: ${computed}"

  if [[ -n "${sha_file}" ]]; then
    if [[ ! -f "${sha_file}" ]]; then
      echo "[ERROR] Checksum manifest not found: ${sha_file}" >&2
      exit 1
    fi
    local expected
    expected="$(grep -E "^[0-9a-fA-F]{64}[[:space:]]+" "${sha_file}" | head -n 1 | awk '{print tolower($1)}')"
    if [[ -z "${expected}" ]]; then
      echo "[ERROR] No valid SHA-256 digest found in ${sha_file}" >&2
      exit 1
    fi
    if [[ "${computed,,}" == "${expected}" ]]; then
      echo "[OK] SHA-256 verified match against ${sha_file}."
    else
      echo "[FAIL] SHA-256 mismatch!" >&2
      echo "  Expected: ${expected}" >&2
      echo "  Computed: ${computed,,}" >&2
      exit 1
    fi
  else
    echo "[INFO] Pass a .sha256 manifest as the second argument to enforce strict verification."
  fi
}

run_audit_chroot() {
  local repo_dir="${1:-${DEFAULT_DIR}}"
  local chroot_bin="${repo_dir}/config/includes.chroot/usr/local/bin"

  if command -v zoth-sandbox >/dev/null 2>&1; then
    echo "[ZothOS v${VERSION}] Running: zoth-sandbox audit-chroot"
    zoth-sandbox audit-chroot
    return 0
  fi

  if [[ -x "${chroot_bin}/zoth-sandbox" ]]; then
    echo "[ZothOS v${VERSION}] Running repo zoth-sandbox audit-chroot..."
    "${chroot_bin}/zoth-sandbox" audit-chroot
    return 0
  fi

  if [[ -d "${chroot_bin}" ]]; then
    local total non_exec
    total="$(find "${chroot_bin}" -maxdepth 1 -type f | wc -l | tr -d ' ')"
    non_exec="$(find "${chroot_bin}" -maxdepth 1 -type f ! -executable | wc -l | tr -d ' ')"
    echo "[ZothOS v${VERSION}] Chroot binary scan (${chroot_bin}): total=${total} non_exec=${non_exec}"
    if [[ "${non_exec}" -ne 0 ]]; then
      echo "[WARN] Detected ${non_exec} non-executable chroot binaries." >&2
      exit 1
    fi
    echo "[OK] All ${total} chroot CLI binaries are executable (non_exec=0)."
    return 0
  fi

  echo "[INFO] zoth-sandbox not installed and ${chroot_bin} not present."
  echo "       Clone first with: $0 --clone ${repo_dir}"
}

clone_repo() {
  local target_dir="${1:-${DEFAULT_DIR}}"
  if ! command -v git >/dev/null 2>&1; then
    echo "[ERROR] git is required to clone ${REPO_URL}." >&2
    exit 1
  fi

  mkdir -p "$(dirname "${target_dir}")"
  if [[ -d "${target_dir}/.git" ]]; then
    echo "[ZothOS v${VERSION}] Repository already present at ${target_dir}; fetching updates..."
    git -C "${target_dir}" fetch --tags origin
  else
    echo "[ZothOS v${VERSION}] Cloning ${REPO_URL} into ${target_dir}..."
    git clone --depth 1 "${REPO_URL}" "${target_dir}"
  fi

  run_audit_chroot "${target_dir}"
}

main() {
  local cmd="${1:---help}"
  shift || true

  case "${cmd}" in
    --verify-iso|-v)
      verify_iso "$@"
      ;;
    --clone|-c)
      clone_repo "$@"
      ;;
    --audit-chroot|-a)
      run_audit_chroot "$@"
      ;;
    --version)
      echo "zothos-install.sh v${VERSION} (${ISO_NAME})"
      ;;
    --help|-h|help)
      usage
      ;;
    *)
      echo "[ERROR] Unknown option: ${cmd}" >&2
      echo "" >&2
      usage >&2
      exit 2
      ;;
  esac
}

main "$@"

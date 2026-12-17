#!/usr/bin/env python3
"""
ITB Cyber Clinic — Sync FigCraft (.figcraft) files to Design System (tokens.json)
Normalizes:
  1. Text font_style naming ('Semi Bold' -> 'SemiBold', 'Extra Bold' -> 'ExtraBold')
  2. Text font_size snapped to the locked 9-step scale from tokens.json
  3. Off-palette near-duplicate UI fill/stroke colors snapped to official palette
Outputs a new v2 .figcraft file while preserving all embedded images & layout structure.
"""

import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS_PATH = ROOT / "00-design-system" / "tokens.json"

LOCKED_SIZES = [11.0, 12.0, 13.0, 14.0, 15.0, 17.0, 20.0, 23.0, 28.0, 32.0, 38.0, 48.0]

STYLE_FIX = {
    "Semi Bold": "SemiBold",
    "Extra Bold": "ExtraBold",
}

COLOR_SNAP_MAP = {
    "#F0F7FF": "#F4F9FF",  # blueTint
    "#F4FAFF": "#F4F9FF",  # blueTint
    "#F5FAFF": "#F4F9FF",  # blueTint
    "#F7FBFF": "#F4F9FF",  # blueTint
    "#EAF4FF": "#EBF5FF",  # blueSoft
    "#D6ECFF": "#EBF5FF",  # blueSoft
    "#D9ECFF": "#EBF5FF",  # blueSoft
    "#DBEAFE": "#EBF5FF",  # blueSoft
    "#BAE6FD": "#BFDBFE",  # blueBorder
    "#D2E8FD": "#BFDBFE",  # blueBorder
    "#D3E6FA": "#BFDBFE",  # blueBorder
    "#ECFDF5": "#E6F8F5",  # tealSoft
    "#CCFBF1": "#E6F8F5",  # tealSoft
    "#C6F1E9": "#A7F3D0",  # tealBorder
    "#047857": "#0D8A7C",  # tealText
    "#0F766E": "#0D8A7C",  # tealText
    "#DC2626": "#B91C1C",  # redText
    "#FEE2E2": "#FEF2F2",  # redSoft
    "#94A3B8": "#64748B",  # textMuted (WCAG AA contrast)
    "#596680": "#475569",  # textSecondary
}


def snap_size(val: float) -> float:
    return min(LOCKED_SIZES, key=lambda s: (abs(s - val), s))


def hex_to_rgb(hx: str):
    hx = hx.lstrip("#")
    return (
        int(hx[0:2], 16) / 255.0,
        int(hx[2:4], 16) / 255.0,
        int(hx[4:6], 16) / 255.0,
    )


def rgb_to_hex(c: dict) -> str:
    return "#{:02X}{:02X}{:02X}".format(
        max(0, min(255, round(c.get("r", 0) * 255))),
        max(0, min(255, round(c.get("g", 0) * 255))),
        max(0, min(255, round(c.get("b", 0) * 255))),
    )


def sync_paint_list(paints, stats):
    if not isinstance(paints, list):
        return
    for p in paints:
        if isinstance(p, dict) and p.get("type") == "solid" and isinstance(p.get("color"), dict):
            hx = rgb_to_hex(p["color"])
            if hx in COLOR_SNAP_MAP:
                target = COLOR_SNAP_MAP[hx]
                r, g, b = hex_to_rgb(target)
                p["color"]["r"] = round(r, 6)
                p["color"]["g"] = round(g, 6)
                p["color"]["b"] = round(b, 6)
                stats["colors_snapped"] += 1


def sync_style_obj(st: dict, stats: dict):
    if not isinstance(st, dict):
        return
    fs = st.get("font_style")
    if fs in STYLE_FIX:
        st["font_style"] = STYLE_FIX[fs]
        stats["styles_fixed"] += 1
    sz = st.get("font_size")
    if isinstance(sz, (int, float)):
        snapped = snap_size(float(sz))
        if abs(snapped - float(sz)) > 1e-6:
            st["font_size"] = snapped
            stats["sizes_snapped"] += 1
    if "fills" in st:
        sync_paint_list(st.get("fills"), stats)


def sync_figcraft(src: Path, dst: Path):
    stats = {
        "sizes_snapped": 0,
        "styles_fixed": 0,
        "colors_snapped": 0,
        "schema_fixed": 0,
        "text_nodes": 0,
    }
    with zipfile.ZipFile(src, "r") as zin:
        doc = json.loads(zin.read("document.json").decode("utf-8"))
        if src != dst and "(v2 Design System)" not in doc.get("name", ""):
            doc["name"] = f"{doc.get('name', src.stem)} (v2 Design System)"

        for node in doc.get("nodes", {}).values():
            if node.get("auto_resize") == "both":
                node["auto_resize"] = "widthAndHeight"
                stats["schema_fixed"] += 1
            if node.get("text_auto_resize") == "both":
                node["text_auto_resize"] = "widthAndHeight"
                stats["schema_fixed"] += 1
            if node.get("type") == "text":
                stats["text_nodes"] += 1
                sync_style_obj(node.get("style"), stats)
                for run in node.get("runs") or []:
                    sync_style_obj(run.get("style"), stats)
            sync_paint_list(node.get("fills"), stats)
            sync_paint_list(node.get("strokes"), stats)

        tmp_dst = dst.with_suffix(".figcraft.tmp") if src == dst else dst
        with zipfile.ZipFile(tmp_dst, "w", compression=zipfile.ZIP_DEFLATED) as zout:
            for item in zin.infolist():
                if item.filename == "document.json":
                    zout.writestr(item, json.dumps(doc, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
                else:
                    zout.writestr(item, zin.read(item.filename))
    if src == dst:
        tmp_dst.replace(dst)

    print(f"Synced: {src.name} -> {dst.name}")
    print(f"  Text nodes checked : {stats['text_nodes']}")
    print(f"  Font sizes snapped : {stats['sizes_snapped']}")
    print(f"  Font styles fixed  : {stats['styles_fixed']}")
    print(f"  Schema fixes       : {stats['schema_fixed']}")
    print(f"  UI colors snapped  : {stats['colors_snapped']}")


if __name__ == "__main__":
    if len(sys.argv) > 1:
        for arg in sys.argv[1:]:
            p = Path(arg).resolve()
            if not p.exists():
                print(f"ERROR: File not found: {p}", file=sys.stderr)
                sys.exit(1)
            sync_figcraft(p, p)
        sys.exit(0)

    modular_targets = sorted((ROOT / "01-figcraft-files").glob("*.figcraft"))
    legacy_pairs = [
        (
            ROOT / "02-landing-page/assets/itb-cyber-clinic-landing.figcraft",
            ROOT / "02-landing-page/assets/itb-cyber-clinic-landing-v2-design-system.figcraft",
        ),
        (
            ROOT / "03-core-pages/assets/itb-cyber-clinic-core-pages.figcraft",
            ROOT / "03-core-pages/assets/itb-cyber-clinic-core-pages-v2-design-system.figcraft",
        ),
    ]
    for src, dst in legacy_pairs:
        if src.exists():
            sync_figcraft(src, dst)
    for target in modular_targets:
        if target.exists():
            sync_figcraft(target, target)

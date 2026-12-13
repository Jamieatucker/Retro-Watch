#!/usr/bin/env python3
"""Optional CLI mirror of Retro Watch PSP preset. Requires system ffmpeg."""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path


def main() -> int:
    parser = argparse.ArgumentParser(description="Convert a video for PSP playback.")
    parser.add_argument("input", type=Path, help="Source video path")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        help="Output path (default: <stem>_psp.mp4)",
    )
    args = parser.parse_args()

    if not args.input.is_file():
        print(f"Input not found: {args.input}", file=sys.stderr)
        return 1

    output = args.output or args.input.with_name(f"{args.input.stem}_psp.mp4")
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(args.input),
        "-flags",
        "+bitexact",
        "-c:v",
        "libx264",
        "-profile:v",
        "baseline",
        "-level",
        "3.0",
        "-pix_fmt",
        "yuv420p",
        "-vf",
        "scale=480:272:force_original_aspect_ratio=decrease,pad=480:272:(ow-iw)/2:(oh-ih)/2",
        "-r",
        "29.97",
        "-b:v",
        "512k",
        "-maxrate",
        "768k",
        "-bufsize",
        "1024k",
        "-c:a",
        "aac",
        "-b:a",
        "96k",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-movflags",
        "+faststart",
        str(output),
    ]
    print(" ".join(cmd))
    return subprocess.call(cmd)


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Optional CLI mirror of Retro Watch 3DS 2D preset. Requires system ffmpeg."""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Convert a video for Nintendo 3DS Camera-friendly 2D AVI."
    )
    parser.add_argument("input", type=Path, help="Source video path")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        help="Output path (default: <stem>_3ds.avi)",
    )
    args = parser.parse_args()

    if not args.input.is_file():
        print(f"Input not found: {args.input}", file=sys.stderr)
        return 1

    output = args.output or args.input.with_name(f"{args.input.stem}_3ds.avi")
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(args.input),
        "-vf",
        "scale=480:240:force_original_aspect_ratio=decrease,pad=480:240:(ow-iw)/2:(oh-ih)/2",
        "-r",
        "20",
        "-c:v",
        "mjpeg",
        "-q:v",
        "5",
        "-c:a",
        "adpcm_ima_wav",
        "-ac",
        "1",
        "-ar",
        "16000",
        str(output),
    ]
    print(" ".join(cmd))
    return subprocess.call(cmd)


if __name__ == "__main__":
    raise SystemExit(main())

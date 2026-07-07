#!/usr/bin/env python3
"""Generate an image with fal.ai and save it locally.

Usage:
    python3 generate.py "a photo of an astronaut riding a horse"
    python3 generate.py "a cat" --model fal-ai/flux/schnell --out cat.png

Requires the FAL_KEY environment variable to be set (see README.md for
how to configure it persistently for Claude Code on the web).
"""
import argparse
import os
import sys
import urllib.request

import fal_client


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("prompt", help="Text prompt describing the image")
    parser.add_argument(
        "--model",
        default="fal-ai/flux/schnell",
        help="fal.ai model endpoint (default: fal-ai/flux/schnell)",
    )
    parser.add_argument(
        "--out", default="output.png", help="Path to save the generated image"
    )
    args = parser.parse_args()

    if not os.environ.get("FAL_KEY"):
        sys.exit(
            "FAL_KEY is not set. Set it as a persistent environment variable "
            "in your Claude Code environment settings, then start a new "
            "session. See README.md for details."
        )

    result = fal_client.subscribe(
        args.model,
        arguments={"prompt": args.prompt},
        with_logs=False,
    )

    images = result.get("images") or []
    if not images:
        sys.exit(f"No images returned by {args.model}: {result}")

    url = images[0]["url"]
    urllib.request.urlretrieve(url, args.out)
    print(f"Saved {args.out} ({url})")


if __name__ == "__main__":
    main()

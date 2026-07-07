# Claude-ai-

## fal.ai image generation (`generate.py`)

`generate.py` calls a fal.ai model and saves the resulting image locally.

### One-time setup: set `FAL_KEY` as a persistent environment variable

This sandbox resets on every new session, so anything typed into chat (or
exported with `export`/`setx` in a previous session) is gone by the next one.
The one place that *does* persist across sessions is your Claude Code
environment's configured environment variables:

1. Get an API key from https://fal.ai/dashboard/keys
2. In Claude Code on the web, open this environment's settings and add an
   environment variable named `FAL_KEY` with your key as the value.
3. Start a new session in this environment. The key will be available as
   `$FAL_KEY` automatically — you never need to paste it into chat.

### Dependency install

A `SessionStart` hook (`.claude/hooks/session-start.sh`, registered in
`.claude/settings.json`) automatically runs `pip install -r requirements.txt`
at the start of every remote session, so `fal_client` is always available
without manual installation. This only takes effect for sessions started
from a branch where this hook is merged into the default branch.

### Usage

```bash
python3 generate.py "a photo of an astronaut riding a horse"
python3 generate.py "a cat" --model fal-ai/flux/schnell --out cat.png
```

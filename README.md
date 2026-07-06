# Claude-ai-

## fal.ai integration

A minimal example that calls the [fal.ai](https://fal.ai) API to generate an image using the `fal-ai/flux/schnell` model via the official `@fal-ai/client` SDK.

### Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Set your fal.ai API key as an environment variable (never commit it to the repo):
   ```
   export FAL_KEY="your-fal-ai-key"
   ```
   You can copy `.env.example` to `.env` and fill in your key if you use a tool like `dotenv` or `direnv` to load it.
3. Run the example:
   ```
   npm run generate -- "a cat riding a skateboard"
   ```

The script reads the API key exclusively from the `FAL_KEY` environment variable, so no secret is ever stored in source control.

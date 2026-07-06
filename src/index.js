import { fal } from "@fal-ai/client";

if (!process.env.FAL_KEY) {
  console.error("Missing FAL_KEY environment variable. Set it before running this script:");
  console.error('  export FAL_KEY="your-fal-ai-key"');
  process.exit(1);
}

fal.config({ credentials: process.env.FAL_KEY });

async function generateImage(prompt) {
  const result = await fal.subscribe("fal-ai/flux/schnell", {
    input: { prompt },
    logs: true,
    onQueueUpdate: (update) => {
      if (update.status === "IN_PROGRESS") {
        update.logs?.forEach((log) => console.log(log.message));
      }
    },
  });

  return result.data;
}

const prompt = process.argv.slice(2).join(" ") || "a scenic mountain landscape at sunset";

generateImage(prompt)
  .then((data) => {
    console.log("Generated images:", JSON.stringify(data.images, null, 2));
  })
  .catch((err) => {
    console.error("fal.ai request failed:", err.message);
    process.exit(1);
  });

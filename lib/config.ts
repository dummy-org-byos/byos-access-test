import "server-only";

import staging from "../config/staging.json";
import production from "../config/production.json";

export type AppConfig = {
  bannerText: string;
};

// Anything that is not production defaults to staging, so v0 chats
// (VERCEL_ENV=development) and previews/custom envs (VERCEL_ENV=preview)
// never read the production file.
export function getConfig(): AppConfig {
  return process.env.VERCEL_ENV === "production" ? production : staging;
}

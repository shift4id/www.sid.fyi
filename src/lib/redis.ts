import { Redis } from "@upstash/redis";

// upstash defaults to `cache: "no-store"`, which makes Next bail out of static rendering on
// revalidated pages like /jukebox. "default" leaves it to Next, which never caches these POSTs at runtime.
export const redis = Redis.fromEnv({ cache: "default" });

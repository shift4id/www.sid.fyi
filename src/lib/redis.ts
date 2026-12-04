import { Redis } from "@upstash/redis";

export const redis = Redis.fromEnv({ cache: "default" });

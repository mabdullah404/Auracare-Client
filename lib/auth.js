import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

let rawUri = (
  process.env.MONGODB_URI ||
  process.env.BETTER_AUTH_DB_URL ||
  process.env.MONGODB_URL ||
  process.env.DATABASE_URL ||
  ""
)
  .trim()
  .replace(/^["']|["']$/g, "");

if (rawUri.includes("authSource=admi") && !rawUri.includes("authSource=admin")) {
  rawUri = rawUri.replace(/authSource=admi\b/gi, "authSource=admin");
}

const globalForMongo = globalThis;
export const mongoClient =
  globalForMongo.__auraCareMongoClient ??
  new MongoClient(rawUri || "mongodb://localhost:27017/auraCareDB", {
    maxPoolSize: 10,
    minPoolSize: 0,
    serverSelectionTimeoutMS: 8000,
    connectTimeoutMS: 10000,
  });

globalForMongo.__auraCareMongoClient = mongoClient;

const db = mongoClient.db(process.env.DB_NAME || "auraCareDB");

const googleClientId = (process.env.GOOGLE_CLIENT_ID || "").trim();
const googleClientSecret = (process.env.GOOGLE_CLIENT_SECRET || "").trim();

const getBaseURL = () => {
  if (process.env.NODE_ENV !== "production") {
    return process.env.BETTER_AUTH_URL || "http://localhost:3000";
  }
  if (process.env.BETTER_AUTH_URL && !process.env.BETTER_AUTH_URL.includes("localhost")) {
    return process.env.BETTER_AUTH_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://auracare-client.vercel.app";
};

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET || "AuraCareProductionAuthSecretKey2026",
  baseURL: getBaseURL(),
  trustedOrigins: [
    getBaseURL(),
    process.env.BETTER_AUTH_URL,
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
    "https://auracare-client.vercel.app",
    "https://auracare-health.vercel.app",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
  ].filter(Boolean),
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        input: true,
        defaultValue: "USER",
      },
      phone: {
        type: "string",
        input: true,
        defaultValue: "",
      },
      bio: {
        type: "string",
        input: true,
        defaultValue: "",
      },
      isSuspended: {
        type: "boolean",
        input: false,
        defaultValue: false,
      },
      isBlocked: {
        type: "boolean",
        input: false,
        defaultValue: false,
      },
    },
  },
  ...(googleClientId && googleClientSecret
    ? {
        socialProviders: {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
            prompt: "select_account",
          },
        },
      }
    : {}),
  database: mongodbAdapter(db, {
    client: mongoClient,
    transaction: false,
  }),
});

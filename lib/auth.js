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
  .replace(/^MONGODB_URI=/i, "")
  .replace(/^["']|["']$/g, "")
  .trim();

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

export async function ensureAuthMongoConnected() {
  if (!globalForMongo.__auraCareMongoConnectPromise) {
    globalForMongo.__auraCareMongoConnectPromise = mongoClient
      .connect()
      .catch((err) => {
        globalForMongo.__auraCareMongoConnectPromise = null;
        throw err;
      });
  }
  return globalForMongo.__auraCareMongoConnectPromise;
}

const dbName = (process.env.DB_NAME || "auraCareDB").trim();
const db = mongoClient.db(dbName);

const googleClientId = (process.env.GOOGLE_CLIENT_ID || "").trim();
const googleClientSecret = (process.env.GOOGLE_CLIENT_SECRET || "").trim();

function normalizeOrigin(rawUrl) {
  if (!rawUrl) return null;
  let cleaned = String(rawUrl).trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
  if (!cleaned) return null;
  if (!/^https?:\/\//i.test(cleaned)) {
    cleaned = `https://${cleaned}`;
  }
  try {
    return new URL(cleaned).origin;
  } catch {
    return null;
  }
}

const getBaseURL = () => {
  if (process.env.NODE_ENV !== "production") {
    return normalizeOrigin(process.env.BETTER_AUTH_URL) || "http://localhost:3000";
  }
  const envUrl = normalizeOrigin(process.env.BETTER_AUTH_URL);
  if (envUrl && !envUrl.includes("localhost")) {
    return envUrl;
  }
  const pubUrl = normalizeOrigin(process.env.NEXT_PUBLIC_BETTER_AUTH_URL);
  if (pubUrl && !pubUrl.includes("localhost")) {
    return pubUrl;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) || "https://auracare-client.vercel.app";
  }
  return "https://auracare-client.vercel.app";
};

const baseURL = getBaseURL();

export const auth = betterAuth({
  secret: (process.env.BETTER_AUTH_SECRET || "AuraCareProductionAuthSecretKey2026").trim(),
  baseURL,
  trustedOrigins: Array.from(
    new Set(
      [
        baseURL,
        normalizeOrigin(process.env.BETTER_AUTH_URL),
        normalizeOrigin(process.env.NEXT_PUBLIC_BETTER_AUTH_URL),
        normalizeOrigin(process.env.VERCEL_URL),
        normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL),
        "https://auracare-client.vercel.app",
        "https://auracare-health.vercel.app",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
      ].filter(Boolean)
    )
  ),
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

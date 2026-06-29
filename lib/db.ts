import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import type { Database } from "./types";
import { hashPassword } from "./password";

// ---------------------------------------------------------------------------
// Tiny JSON-file datastore.
//
// This is intentionally simple for the MVP: one JSON file on disk, read and
// written on every mutation. It is NOT meant for real concurrency or scale.
//
// HOOK: swap this module for a real database (Postgres/Prisma) before launch.
// Every other file only talks to the helpers exported here, so the surface
// area to replace is small.
// ---------------------------------------------------------------------------

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

function emptyDb(): Database {
  return {
    users: [],
    creatorProfiles: [],
    campaigns: [],
    applications: [],
    deliverables: [],
    messages: [],
    escrows: [],
    payouts: [],
  };
}

async function seed(): Promise<Database> {
  const db = emptyDb();
  // Seed a single admin account (this is "me", the platform operator).
  db.users.push({
    id: "admin",
    role: "admin",
    name: "Platform Admin",
    email: "admin@mauricontent.mr",
    phone: "+222 00 00 00 00",
    passwordHash: hashPassword("admin1234"),
    createdAt: new Date().toISOString(),
  });
  return db;
}

let cache: Database | null = null;

async function ensureFile(): Promise<void> {
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const seeded = await seed();
    await fs.writeFile(DB_FILE, JSON.stringify(seeded, null, 2), "utf8");
  }
}

export async function readDb(): Promise<Database> {
  if (cache) return cache;
  await ensureFile();
  const raw = await fs.readFile(DB_FILE, "utf8");
  cache = JSON.parse(raw) as Database;
  return cache;
}

export async function writeDb(db: Database): Promise<void> {
  cache = db;
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

// Read, mutate, and persist in one shot. Returns whatever the mutator returns.
export async function mutate<T>(fn: (db: Database) => T): Promise<T> {
  const db = await readDb();
  const result = fn(db);
  await writeDb(db);
  return result;
}

export function newId(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(6).toString("hex")}`;
}

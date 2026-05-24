import { eq, desc, and, or, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  documents,
  documentVerifications,
  activityLog,
  InsertDocument,
  InsertActivityLog,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// Document queries
export async function getDocumentStats(userId?: number) {
  const db = await getDb();
  if (!db) return null;

  const query = userId ? and(eq(documents.userId, userId)) : undefined;
  const docs = await db.select().from(documents).where(query);

  return {
    total: docs.length,
    verified: docs.filter(d => d.status === "verificado").length,
    pending: docs.filter(d => d.status === "pendente").length,
    rejected: docs.filter(d => d.status === "rejeitado").length,
  };
}

export async function getRecentDocuments(limit = 10, userId?: number) {
  const db = await getDb();
  if (!db) return [];

  const query = userId ? and(eq(documents.userId, userId)) : undefined;
  return await db
    .select()
    .from(documents)
    .where(query)
    .orderBy(desc(documents.createdAt))
    .limit(limit);
}

export async function getDocumentById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(documents)
    .where(eq(documents.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function searchDocuments(
  searchTerm: string,
  userId?: number,
  limit = 20
) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [like(documents.name, `%${searchTerm}%`)];

  const query = userId
    ? and(eq(documents.userId, userId), or(...conditions))
    : or(...conditions);
  return await db.select().from(documents).where(query).limit(limit);
}

export async function createDocument(doc: InsertDocument) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(documents).values(doc);
  return result;
}

export async function updateDocumentStatus(
  id: number,
  status: "pendente" | "verificado" | "rejeitado",
  verifiedBy?: number,
  notes?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .update(documents)
    .set({
      status,
      verifiedBy,
      verificationNotes: notes,
      verifiedAt: status !== "pendente" ? new Date() : null,
      updatedAt: new Date(),
    })
    .where(eq(documents.id, id));
}

// Activity log queries
export async function getRecentActivity(limit = 20, userId?: number) {
  const db = await getDb();
  if (!db) return [];

  const query = userId ? and(eq(activityLog.userId, userId)) : undefined;
  return await db
    .select()
    .from(activityLog)
    .where(query)
    .orderBy(desc(activityLog.createdAt))
    .limit(limit);
}

export async function logActivity(activity: InsertActivityLog) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(activityLog).values(activity);
}

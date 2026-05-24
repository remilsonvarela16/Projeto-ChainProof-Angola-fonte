import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Document categories for classification
 */
export const documentCategories = mysqlTable("documentCategories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DocumentCategory = typeof documentCategories.$inferSelect;

/**
 * Main documents table for ChainProof Angola
 */
export const documents = mysqlTable("documents", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  categoryId: int("categoryId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  fileKey: varchar("fileKey", { length: 255 }).notNull(), // S3 storage key
  fileUrl: varchar("fileUrl", { length: 512 }).notNull(), // S3 storage URL
  mimeType: varchar("mimeType", { length: 100 }),
  fileSize: int("fileSize"), // in bytes
  documentHash: varchar("documentHash", { length: 256 }).notNull(), // SHA-256 hash
  status: mysqlEnum("status", ["pendente", "verificado", "rejeitado"])
    .default("pendente")
    .notNull(),
  verificationNotes: text("verificationNotes"),
  verifiedBy: int("verifiedBy"), // User ID who verified
  verifiedAt: timestamp("verifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Document = typeof documents.$inferSelect;
export type InsertDocument = typeof documents.$inferInsert;

/**
 * Document verification records for audit trail
 */
export const documentVerifications = mysqlTable("documentVerifications", {
  id: int("id").autoincrement().primaryKey(),
  documentId: int("documentId").notNull(),
  verifiedBy: int("verifiedBy").notNull(),
  status: mysqlEnum("status", [
    "pendente",
    "verificado",
    "rejeitado",
  ]).notNull(),
  reason: text("reason"),
  verificationHash: varchar("verificationHash", { length: 256 }),
  blockchainHash: varchar("blockchainHash", { length: 256 }), // For blockchain integration
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DocumentVerification = typeof documentVerifications.$inferSelect;
export type InsertDocumentVerification =
  typeof documentVerifications.$inferInsert;

/**
 * Activity log for tracking user actions
 */
export const activityLog = mysqlTable("activityLog", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  action: varchar("action", { length: 100 }).notNull(), // e.g., "document_submitted", "document_verified", "document_rejected"
  documentId: int("documentId"),
  description: text("description"),
  metadata: text("metadata"), // JSON string for additional data
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ActivityLog = typeof activityLog.$inferSelect;
export type InsertActivityLog = typeof activityLog.$inferInsert;

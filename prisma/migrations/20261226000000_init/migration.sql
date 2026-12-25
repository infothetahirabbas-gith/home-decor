-- Home Decor initial schema. Apply with: npx prisma migrate deploy
-- Requires a real PostgreSQL DATABASE_URL. Not run against any live database yet.

CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN','ADMINISTRATOR','MANAGING_EDITOR','EDITOR','AUTHOR','CONTRIBUTOR','REVIEWER','PRODUCT_RESEARCHER','SEO_MANAGER');
CREATE TYPE "EditorialStatus" AS ENUM ('IDEA','RESEARCH','DRAFT','EDITORIAL_REVIEW','SEO_REVIEW','VISUAL_REVIEW','APPROVED','PUBLISHED','NEEDS_UPDATE','ARCHIVED');
CREATE TYPE "ContentType" AS ENUM ('HUB','SUBCATEGORY','ARTICLE','ROOM_GUIDE','STYLE_GUIDE','BUYING_GUIDE','DIY_TUTORIAL','TRANSFORMATION','GLOSSARY_TERM','COUNTRY_GUIDE','TOOL');

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "email" TEXT UNIQUE NOT NULL,
  "displayName" TEXT,
  "role" "Role" NOT NULL DEFAULT 'CONTRIBUTOR',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
CREATE INDEX "User_role_idx" ON "User"("role");

CREATE TABLE "Content" (
  "id" TEXT PRIMARY KEY,
  "type" "ContentType" NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "excerpt" TEXT,
  "body" JSONB,
  "status" "EditorialStatus" NOT NULL DEFAULT 'IDEA',
  "authorId" TEXT REFERENCES "User"("id"),
  "reviewerId" TEXT REFERENCES "User"("id"),
  "seoTitle" TEXT,
  "seoDescription" TEXT,
  "canonicalPath" TEXT,
  "publishedAt" TIMESTAMP(3),
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE ("type", "slug")
);
CREATE INDEX "Content_status_idx" ON "Content"("status");
CREATE INDEX "Content_type_status_idx" ON "Content"("type", "status");

CREATE TABLE "Category" (
  "id" TEXT PRIMARY KEY,
  "slug" TEXT UNIQUE NOT NULL,
  "name" TEXT NOT NULL,
  "parentId" TEXT REFERENCES "Category"("id")
);
CREATE INDEX "Category_parentId_idx" ON "Category"("parentId");

CREATE TABLE "Media" (
  "id" TEXT PRIMARY KEY,
  "url" TEXT NOT NULL,
  "altText" TEXT NOT NULL,
  "caption" TEXT,
  "source" TEXT NOT NULL,
  "licence" TEXT NOT NULL,
  "width" INTEGER,
  "height" INTEGER,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "_ContentCategories" (
  "A" TEXT NOT NULL REFERENCES "Category"("id"),
  "B" TEXT NOT NULL REFERENCES "Content"("id")
);
CREATE UNIQUE INDEX "_ContentCategories_AB_unique" ON "_ContentCategories"("A", "B");

CREATE TABLE "_ContentMedia" (
  "A" TEXT NOT NULL REFERENCES "Content"("id"),
  "B" TEXT NOT NULL REFERENCES "Media"("id")
);
CREATE UNIQUE INDEX "_ContentMedia_AB_unique" ON "_ContentMedia"("A", "B");

CREATE TABLE "SavedItem" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "href" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "kind" TEXT NOT NULL,
  "imageUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE ("userId", "href")
);
CREATE INDEX "SavedItem_userId_idx" ON "SavedItem"("userId");

CREATE TABLE "MoodBoard" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "name" TEXT NOT NULL,
  "room" TEXT NOT NULL,
  "colors" JSONB NOT NULL,
  "images" JSONB NOT NULL,
  "tags" JSONB NOT NULL,
  "notes" TEXT,
  "isPrivate" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
CREATE INDEX "MoodBoard_userId_idx" ON "MoodBoard"("userId");

CREATE TABLE "RoomPlan" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "name" TEXT NOT NULL,
  "plan" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
CREATE INDEX "RoomPlan_userId_idx" ON "RoomPlan"("userId");

CREATE TABLE "NewsletterSubscriber" (
  "id" TEXT PRIMARY KEY,
  "email" TEXT UNIQUE NOT NULL,
  "confirmedAt" TIMESTAMP(3),
  "unsubscribedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "AuditLog" (
  "id" TEXT PRIMARY KEY,
  "actorId" TEXT REFERENCES "User"("id"),
  "action" TEXT NOT NULL,
  "entity" TEXT NOT NULL,
  "entityId" TEXT,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "AuditLog_entity_entityId_idx" ON "AuditLog"("entity", "entityId");
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog"("createdAt");

-- CreateTable
CREATE TABLE "public"."BaAgent" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,

    CONSTRAINT "BaAgent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."BaSession" (
    "id" TEXT NOT NULL,
    "telegramId" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BaSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BaAgent_username_key" ON "public"."BaAgent"("username");

-- CreateIndex
CREATE UNIQUE INDEX "BaSession_telegramId_key" ON "public"."BaSession"("telegramId");

-- AddForeignKey
ALTER TABLE "public"."BaSession" ADD CONSTRAINT "BaSession_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "public"."BaAgent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

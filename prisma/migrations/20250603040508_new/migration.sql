-- CreateTable
CREATE TABLE "Division" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "name_en" TEXT NOT NULL,
    "name_bn" TEXT NOT NULL,
    "title_en" TEXT,
    "title_bn" TEXT,
    "subtitle_en" TEXT,
    "subtitle_bn" TEXT,
    "description_en" TEXT,
    "description_bn" TEXT
);

-- CreateTable
CREATE TABLE "District" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "division_id" INTEGER NOT NULL,
    "name_en" TEXT,
    "name_bn" TEXT,
    "title_en" TEXT,
    "title_bn" TEXT,
    "subtitle_en" TEXT,
    "subtitle_bn" TEXT,
    "description_en" TEXT,
    "description_bn" TEXT,
    CONSTRAINT "District_division_id_fkey" FOREIGN KEY ("division_id") REFERENCES "Division" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SubDistrict" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "district_id" INTEGER NOT NULL,
    "name_en" TEXT,
    "name_bn" TEXT,
    "title_en" TEXT,
    "title_bn" TEXT,
    "subtitle_en" TEXT,
    "subtitle_bn" TEXT,
    "description_en" TEXT,
    "description_bn" TEXT,
    CONSTRAINT "SubDistrict_district_id_fkey" FOREIGN KEY ("district_id") REFERENCES "District" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Division_slug_key" ON "Division"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Division_name_en_key" ON "Division"("name_en");

-- CreateIndex
CREATE UNIQUE INDEX "Division_name_bn_key" ON "Division"("name_bn");

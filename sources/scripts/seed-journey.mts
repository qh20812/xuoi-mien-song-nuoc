/**
 * Nạp bộ chặng hành trình mặc định — chỉ khi bảng `journey_legs` đang trống.
 *
 *   node scripts/with-db.mjs prod node --import tsx scripts/seed-journey.mts
 *   node scripts/with-db.mjs dev  node --import tsx scripts/seed-journey.mts
 *
 * Guard: nếu bảng đã có chặng thì không làm gì, để không ghi đè dữ liệu admin
 * đã tự nhập. Dữ liệu lấy từ `lib/fixtures/journey.ts` (khớp `JOURNEY_LEGS`
 * trong `prisma/seed.mjs`).
 */
process.loadEnvFile(".env");

const { defaultJourneyLegs } = await import("@/lib/fixtures/journey");
const { restoreDefaultJourneyLegs } = await import(
  "@/server/content/admin-journey"
);
const { default: prisma } = await import("@/lib/prisma");

try {
  const existing = await prisma.journeyLeg.count();
  if (existing > 0) {
    console.log(
      `journey_legs đã có ${existing} chặng — không làm gì. ` +
        "Xoá hết chặng trong /admin/journey nếu muốn nạp lại bộ mẫu.",
    );
  } else {
    const inserted = await restoreDefaultJourneyLegs(null);
    console.log(
      `Đã nạp ${inserted} chặng hành trình mặc định ` +
        `(tổng ${defaultJourneyLegs.length} chặng trong bộ mẫu).`,
    );
  }
} finally {
  await prisma.$disconnect();
}

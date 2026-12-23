const prisma = require('../src/utils/prismaClient');

async function main() {
  // Buat beberapa kategori awal (aman dijalankan berkali-kali karena pakai upsert)
  const kategoriList = ['Teknologi', 'Pengembangan Diri', 'Fiksi', 'Sains'];
  const categories = {};

  for (const name of kategoriList) {
    categories[name] = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Data dummy buku (20 item)
  const dummyItems = [
    { judul: 'Clean Code', mulai: '2026-12-01', target: '2026-12-15', rangeHari: 14, categoryId: categories['Teknologi'].id },
    { judul: 'The Pragmatic Programmer', mulai: '2026-12-02', target: '2026-12-16', rangeHari: 14, categoryId: categories['Teknologi'].id },
    { judul: 'You Dont Know JS', mulai: '2026-12-03', target: '2026-12-10', rangeHari: 7, categoryId: categories['Teknologi'].id },
    { judul: 'Design Patterns', mulai: '2026-12-04', target: '2026-12-25', rangeHari: 21, categoryId: categories['Teknologi'].id },
    { judul: 'Refactoring', mulai: '2026-12-05', target: '2026-12-19', rangeHari: 14, categoryId: categories['Teknologi'].id },
    { judul: 'Deep Work', mulai: '2026-12-06', target: '2026-12-13', rangeHari: 7, categoryId: categories['Pengembangan Diri'].id },
    { judul: 'The 7 Habits', mulai: '2026-12-07', target: '2026-12-21', rangeHari: 14, categoryId: categories['Pengembangan Diri'].id },
    { judul: 'Mindset', mulai: '2026-12-08', target: '2026-12-15', rangeHari: 7, categoryId: categories['Pengembangan Diri'].id },
    { judul: 'Grit', mulai: '2026-12-09', target: '2026-12-16', rangeHari: 7, categoryId: categories['Pengembangan Diri'].id },
    { judul: 'Filosofi Teras', mulai: '2026-12-10', target: '2026-12-17', rangeHari: 7, categoryId: categories['Pengembangan Diri'].id },
    { judul: 'Laskar Pelangi', mulai: '2026-12-11', target: '2026-12-21', rangeHari: 10, categoryId: categories['Fiksi'].id },
    { judul: 'Bumi Manusia', mulai: '2026-12-12', target: '2026-12-26', rangeHari: 14, categoryId: categories['Fiksi'].id },
    { judul: 'Negeri 5 Menara', mulai: '2026-12-13', target: '2026-12-20', rangeHari: 7, categoryId: categories['Fiksi'].id },
    { judul: 'Pulang', mulai: '2026-12-14', target: '2026-12-21', rangeHari: 7, categoryId: categories['Fiksi'].id },
    { judul: 'Laut Bercerita', mulai: '2026-12-15', target: '2026-12-25', rangeHari: 10, categoryId: categories['Fiksi'].id },
    { judul: 'Sapiens', mulai: '2026-12-16', target: '2026-12-30', rangeHari: 14, categoryId: categories['Sains'].id },
    { judul: 'Cosmos', mulai: '2026-12-17', target: '2026-12-31', rangeHari: 14, categoryId: categories['Sains'].id },
    { judul: 'A Brief History of Time', mulai: '2026-12-18', target: '2026-12-28', rangeHari: 10, categoryId: categories['Sains'].id },
    { judul: 'The Selfish Gene', mulai: '2026-12-19', target: '2026-12-31', rangeHari: 12, categoryId: categories['Sains'].id },
    { judul: 'Astrophysics for People in a Hurry', mulai: '2026-12-20', target: '2026-12-27', rangeHari: 7, categoryId: categories['Sains'].id },
  ];

  await prisma.item.createMany({
    data: dummyItems,
    skipDuplicates: true,
  });

  console.log('Seed selesai: 4 kategori dan 20 buku dummy berhasil dimasukkan.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
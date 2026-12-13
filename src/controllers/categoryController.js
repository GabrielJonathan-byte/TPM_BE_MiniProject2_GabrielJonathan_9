let daftarKategori = [
  { id: 1, name: 'Teknologi' },
  { id: 2, name: 'Pengembangan Diri' },
  { id: 3, name: 'Fiksi' },
];

function getAllCategories(req, res) {
  res.json({ success: true, data: daftarKategori });
}

function createCategory(req, res) {
  const kategoriBaru = {
    id: daftarKategori.length + 1,
    name: req.body.name,
  };
  daftarKategori.push(kategoriBaru);
  res.status(201).json({ success: true, data: kategoriBaru });
}

module.exports = { getAllCategories, createCategory };
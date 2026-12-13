let daftarBuku = [
  {
    id: 1,
    judul: 'Clean Code',
    mulai: '2026-12-01',
    target: '2026-12-10',
    rangeHari: 9,
    sudahSelesai: false,
    pesanStatus: '',
    categoryId: 1,
  },
];

function getAllItems(req, res) {
  res.json({ success: true, data: daftarBuku });
}

function getItemById(req, res) {
  const id = Number(req.params.id);
  const buku = daftarBuku.find((item) => item.id === id);

  if (!buku) {
    return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
  }
  res.json({ success: true, data: buku });
}

function createItem(req, res) {
  const bukuBaru = {
    id: Date.now(),
    judul: req.body.judul,
    mulai: req.body.mulai,
    target: req.body.target,
    rangeHari: req.body.rangeHari,
    sudahSelesai: false,
    pesanStatus: '',
    categoryId: Number(req.body.categoryId) || 1,
  };

  daftarBuku.push(bukuBaru);
  res.status(201).json({ success: true, data: bukuBaru });
}

function updateItem(req, res) {
  const id = Number(req.params.id);
  const index = daftarBuku.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
  }

  daftarBuku[index] = {
    ...daftarBuku[index],
    ...req.body,
  };

  res.json({ success: true, data: daftarBuku[index] });
}

function deleteItem(req, res) {
  const id = Number(req.params.id);
  const index = daftarBuku.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
  }

  daftarBuku.splice(index, 1);
  res.json({ success: true, message: 'Buku berhasil dihapus' });
}

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
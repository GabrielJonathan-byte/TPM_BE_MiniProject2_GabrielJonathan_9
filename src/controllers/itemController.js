const prisma = require('../utils/prismaClient');

async function getAllItems(req, res, next) {
  try {
    const items = await prisma.item.findMany({
      include: { category: true },
    });
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
}

async function getItemById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const buku = await prisma.item.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!buku) {
      return res.status(404).json({ success: false, message: 'Buku tidak ditemukan' });
    }
    res.json({ success: true, data: buku });
  } catch (err) {
    next(err);
  }
}

async function createItem(req, res, next) {
  try {
    const { judul, mulai, target, rangeHari, categoryId } = req.body;
    const bukuBaru = await prisma.item.create({
      data: {
        judul,
        mulai,
        target,
        rangeHari: Number(rangeHari),
        sudahSelesai: false,
        pesanStatus: '',
        categoryId: Number(categoryId),
      },
    });
    res.status(201).json({ success: true, data: bukuBaru });
  } catch (err) {
    next(err);
  }
}

async function updateItem(req, res, next) {
  try {
    const id = Number(req.params.id);
    const dataUpdate = { ...req.body };
    if (dataUpdate.rangeHari !== undefined) dataUpdate.rangeHari = Number(dataUpdate.rangeHari);
    if (dataUpdate.categoryId !== undefined) dataUpdate.categoryId = Number(dataUpdate.categoryId);

    const buku = await prisma.item.update({
      where: { id },
      data: dataUpdate,
    });
    res.json({ success: true, data: buku });
  } catch (err) {
    next(err);
  }
}

async function deleteItem(req, res, next) {
  try {
    const id = Number(req.params.id);
    await prisma.item.delete({
      where: { id },
    });
    res.json({ success: true, message: 'Buku berhasil dihapus' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
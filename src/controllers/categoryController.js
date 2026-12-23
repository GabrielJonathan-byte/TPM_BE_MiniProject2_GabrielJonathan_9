const prisma = require('../utils/prismaClient');

async function getAllCategories(req, res, next) {
  try {
    const categories = await prisma.category.findMany({
      include: { items: true },
    });
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}

async function createCategory(req, res, next) {
  try {
    const kategoriBaru = await prisma.category.create({
      data: { name: req.body.name },
    });
    res.status(201).json({ success: true, data: kategoriBaru });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllCategories, createCategory };
function validateItem(req, res, next) {
  const { judul, mulai, target, categoryId } = req.body;
  if (!judul || !mulai || !target || !categoryId) {
    return res.status(400).json({
      success: false,
      message: 'Field judul, mulai, target, dan categoryId wajib diisi',
    });
  }
  next();
}

function validateCategory(req, res, next) {
  if (!req.body.name) {
    return res.status(400).json({
      success: false,
      message: 'Field name wajib diisi',
    });
  }
  next();
}

module.exports = { validateItem, validateCategory };
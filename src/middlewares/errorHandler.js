function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Data tidak ditemukan di database',
    });
  }

  // Error bawaan Prisma jika relasi foreign key tidak valid (misal categoryId tidak ada)
  if (err.code === 'P2003') {
    return res.status(400).json({
      success: false,
      message: 'ID Kategori tidak valid atau tidak ditemukan',
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Terjadi kesalahan pada server',
  });
}

module.exports = errorHandler;
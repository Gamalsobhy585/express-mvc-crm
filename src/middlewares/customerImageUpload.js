const multer = require('multer');
const { extensionOf } = require('../utils/imageStorage');
const { messages } = require('../shared/validation/messages.mjs');
const { MAX_IMAGE_BYTES } = require('../shared/validation/imageRules.mjs');

// Kept in memory: the file is written to disk only after CSRF and validation pass
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1, fields: 20 },
}).single('image');

module.exports = (req, res, next) =>
  upload(req, res, (error) => {
    if (error) {
      if (!(error instanceof multer.MulterError)) return next(error);
      req.uploadError = error.code === 'LIMIT_FILE_SIZE' ? messages.imageTooLarge : messages.imageType;
    } else if (req.file && !extensionOf(req.file.buffer)) {
      req.uploadError = messages.imageType;
    }
    return next();
  });

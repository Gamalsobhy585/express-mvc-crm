const path = require('path');

module.exports = {
  // Outside /public: images are only served to logged in users
  customerImagesDir: path.join(__dirname, '..', '..', 'storage', 'uploads', 'customers'),
};

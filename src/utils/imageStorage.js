const { randomUUID } = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const { customerImagesDir } = require('../config/uploads');

// The file content decides the type; the name and header sent by the browser are not trusted
function extensionOf(buffer) {
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'jpg';
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

async function save(file) {
  const fileName = `${randomUUID()}.${extensionOf(file.buffer)}`;
  await fs.mkdir(customerImagesDir, { recursive: true });
  await fs.writeFile(path.join(customerImagesDir, fileName), file.buffer);
  return fileName;
}

const remove = async (fileName) => {
  if (fileName) await fs.rm(path.join(customerImagesDir, path.basename(fileName)), { force: true });
};

module.exports = { extensionOf, save, remove };

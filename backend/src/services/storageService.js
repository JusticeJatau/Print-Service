import { deleteFile } from './backblazeService.js';

const removeFile = async (file) => {
  if (file.storageProvider === 'backblaze') {
    await deleteFile(file.fileId, file.fileName);
  }
};
export { removeFile };

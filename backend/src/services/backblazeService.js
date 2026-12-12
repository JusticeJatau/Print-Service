import B2 from 'backblaze-b2';

const client = new B2({
  applicationKeyId: process.env.B2_APPLICATION_KEY_ID,
  applicationKey: process.env.B2_APPLICATION_KEY,
});
let authorized = false;
const authorize = async () => {
  if (authorized) return;
  if (!process.env.B2_APPLICATION_KEY_ID || !process.env.B2_APPLICATION_KEY || !process.env.B2_BUCKET_ID) {
    throw new Error('Private Backblaze B2 storage is not configured.');
  }
  await client.authorize();
  authorized = true;
};
const uploadFile = async (buffer, originalName, folder = 'prints') => {
  await authorize();
  const { data: upload } = await client.getUploadUrl({ bucketId: process.env.B2_BUCKET_ID });
  const safeName = String(originalName).replace(/[^a-zA-Z0-9._-]/g, '_');
  const fileName = `${folder}/${Date.now()}-${safeName}`;
  const { data } = await client.uploadFile({
    uploadUrl: upload.uploadUrl,
    uploadAuthToken: upload.authorizationToken,
    fileName,
    data: buffer,
    contentType: 'application/pdf',
  });
  return { fileId: data.fileId, fileName: data.fileName, fileUrl: '' };
};
const downloadFile = async (fileId) => {\n  await authorize();\n  const response = await client.downloadFileById({ fileId, responseType: 'arraybuffer' });\n  return response.data;\n};\nconst deleteFile = async (fileId, fileName) => {
  await authorize();
  if (!fileId || !fileName) return;
  await client.deleteFileVersion({ fileId, fileName });
};
export { uploadFile, downloadFile, deleteFile };

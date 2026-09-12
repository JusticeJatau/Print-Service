import fs from 'fs/promises'
import path from 'path'
import crypto from 'crypto'
import B2 from 'backblaze-b2'
const localDir = path.join(process.cwd(), 'private-uploads')
const useB2 = () => process.env.STORAGE_PROVIDER === 'backblaze'
const b2Client = () => new B2({ applicationKeyId: process.env.B2_APPLICATION_KEY_ID, applicationKey: process.env.B2_APPLICATION_KEY })
export const saveFile = async (buffer, originalName) => {
  const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, '_')
  const storageKey = `prints/${Date.now()}-${crypto.randomUUID()}-${safeName}`
  if (!useB2()) {
    await fs.mkdir(path.join(localDir, 'prints'), { recursive: true })
    await fs.writeFile(path.join(localDir, storageKey), buffer)
    return { storageKey, storageProvider: 'local' }
  }
  const b2 = b2Client(); await b2.authorize()
  const { data: upload } = await b2.getUploadUrl({ bucketId: process.env.B2_BUCKET_ID })
  const result = await b2.uploadFile({ uploadUrl: upload.uploadUrl, uploadAuthToken: upload.authorizationToken, fileName: storageKey, data: buffer, contentType: 'application/pdf' })
  return { storageKey, storageProvider: 'backblaze', remoteFileId: result.data.fileId }
}
export const readFile = async file => {
  if (file.storageProvider === 'local') return fs.readFile(path.join(localDir, file.storageKey))
  const b2 = b2Client(); await b2.authorize()
  const response = await b2.downloadFileByName({ bucketName: process.env.B2_BUCKET_NAME, fileName: file.storageKey, responseType: 'arraybuffer' })
  return Buffer.from(response.data)
}
export const removeFile = async file => {
  if (file.storageProvider === 'local') return fs.unlink(path.join(localDir, file.storageKey)).catch(() => {})
  const b2 = b2Client(); await b2.authorize()
  await b2.deleteFileVersion({ fileId: file.remoteFileId, fileName: file.storageKey })
}

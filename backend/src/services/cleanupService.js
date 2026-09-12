import File from '../models/File.js'
import { removeFile } from './storageService.js'

const cleanupExpiredFiles = async () => {
  const files = await File.find({ purpose: 'print', expiresAt: { $lte: new Date() } }).limit(100)
  for (const file of files) {
    try { await removeFile(file); await file.deleteOne() }
    catch (error) { console.error(`Could not delete expired file ${file._id}:`, error.message) }
  }
}

export const startCleanupJob = () => {
  const timer = setInterval(() => cleanupExpiredFiles().catch(console.error), 24 * 60 * 60 * 1000)
  timer.unref()
}

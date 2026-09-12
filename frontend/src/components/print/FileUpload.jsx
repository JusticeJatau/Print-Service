import { useCallback } from 'react'
import { FileUp, LoaderCircle } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'

export default function FileUpload({ onFileUpload, isUploading }) {
  const onDrop = useCallback((accepted, rejected) => {
    if (rejected.length) return toast.error(rejected[0].errors[0].message)
    if (accepted.length) onFileUpload(accepted[0])
  }, [onFileUpload])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'application/pdf': ['.pdf'] }, maxFiles: 1, maxSize: 50 * 1024 * 1024, disabled: isUploading })
  return <div {...getRootProps()} className={`group min-h-64 rounded-2xl border border-dashed p-8 grid place-items-center text-center cursor-pointer transition ${isDragActive ? 'border-[#3569e8] bg-[#eef3ff]' : 'border-[#cfd5df] bg-[#fbfcfe] hover:border-[#8197c8] hover:bg-white'} ${isUploading ? 'pointer-events-none opacity-70' : ''}`}>
    <input {...getInputProps()} />
    <div className="max-w-sm"><div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-[#e9efff] text-[#3569e8]">{isUploading ? <LoaderCircle className="animate-spin"/> : <FileUp/>}</div><h3 className="text-lg font-semibold text-[#172033]">{isUploading ? 'Reading your PDF…' : isDragActive ? 'Drop it here' : 'Choose a PDF to print'}</h3><p className="mt-2 text-sm leading-6 text-[#697386]">Drag and drop, or click to browse. We securely count the pages before showing your price.</p><span className="mt-5 inline-flex rounded-full bg-white px-3 py-1 text-xs font-medium text-[#697386] ring-1 ring-[#e3e7ee]">PDF only · up to 50 MB</span></div>
  </div>
}

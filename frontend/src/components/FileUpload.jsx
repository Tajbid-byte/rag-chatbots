import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import LoadingSpinner from './LoadingSpinner'

const FileUpload = ({ onUpload, isUploading, uploadProgress }) => {
  const [dragError, setDragError] = useState(null)

  const onDrop = useCallback(async (acceptedFiles, rejectedFiles) => {
    setDragError(null)
    if (rejectedFiles.length > 0) {
      const code = rejectedFiles[0].errors[0].code
      if (code === 'file-too-large') setDragError('File too large. Max 10MB.')
      else if (code === 'file-invalid-type') setDragError('Only PDF files allowed.')
      else setDragError('Invalid file. Please use a PDF under 10MB.')
      return
    }
    if (acceptedFiles.length > 0) {
      try { await onUpload(acceptedFiles[0]) }
      catch (err) { setDragError(err.message) }
    }
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
    disabled: isUploading
  })

  return (
    <div className="p-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200
          ${isDragActive ? 'border-blue-400 bg-blue-500/10' : 'border-gray-700 hover:border-blue-500 hover:bg-gray-800/40'}
          ${isUploading ? 'opacity-60 cursor-not-allowed' : ''}`}
      >
        <input {...getInputProps()} />
        {isUploading ? (
          <div className="space-y-3">
            <div className="flex justify-center"><LoadingSpinner size="lg" color="blue" /></div>
            <p className="text-sm text-gray-300">Processing document...</p>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500">{uploadProgress}%</p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-4xl">{isDragActive ? '📂' : '📄'}</div>
            <p className="text-sm font-semibold text-gray-200">
              {isDragActive ? 'Drop it here!' : 'Upload PDF'}
            </p>
            <p className="text-xs text-gray-500">Drag & drop or click to browse</p>
            <span className="inline-block px-2 py-1 bg-gray-800 text-gray-500 text-xs rounded-full mt-1">
              PDF only · Max 10MB
            </span>
          </div>
        )}
      </div>
      {dragError && (
        <div className="mt-2 p-2 bg-red-900/20 border border-red-800 rounded-lg">
          <p className="text-red-400 text-xs text-center">⚠️ {dragError}</p>
        </div>
      )}
    </div>
  )
}

export default FileUpload

import FileUpload from './FileUpload'

const Sidebar = ({ uploadedDocs, onUpload, isUploading, uploadProgress, onClearDocs, onClearChat }) => {
  return (
    <div className="w-72 bg-gray-900 border-r border-gray-800 flex flex-col h-screen flex-shrink-0">
      {/* Logo Header */}
      <div className="p-5 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg text-xl">
            🤖
          </div>
          <div>
            <h1 className="font-bold text-white text-sm">RAG Chatbot</h1>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Powered by Groq AI
            </p>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <FileUpload onUpload={onUpload} isUploading={isUploading} uploadProgress={uploadProgress} />

      {/* Documents List */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {uploadedDocs.length > 0 ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Documents</p>
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full">{uploadedDocs.length}</span>
            </div>
            {uploadedDocs.map((doc) => (
              <div key={doc.id} className="bg-gray-800 rounded-lg p-3 border border-gray-700">
                <div className="flex items-start gap-2">
                  <span className="text-lg flex-shrink-0">📕</span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-200 truncate">{doc.filename}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{doc.chunks} chunks</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-4xl mb-2 opacity-40">📂</div>
            <p className="text-xs text-gray-500">No documents yet</p>
            <p className="text-xs text-gray-600 mt-1">Upload a PDF above</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-gray-800 space-y-2">
        {uploadedDocs.length > 0 && (
          <button
            onClick={onClearDocs}
            className="w-full text-xs px-3 py-2.5 bg-red-900/20 hover:bg-red-900/40 text-red-400 border border-red-800/40 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            🗑️ Clear All Documents
          </button>
        )}
        <button
          onClick={onClearChat}
          className="w-full text-xs px-3 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          💬 Clear Chat
        </button>
        <p className="text-xs text-gray-600 text-center pt-1">⚡ Llama 3.1 70B</p>
      </div>
    </div>
  )
}

export default Sidebar

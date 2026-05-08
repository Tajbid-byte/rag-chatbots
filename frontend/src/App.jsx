import { useChat } from './hooks/useChat'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'

function App() {
  const {
    messages, isLoading, isUploading, uploadProgress,
    uploadedDocs, error,
    sendMessage, uploadDocument, clearChat, clearDocuments
  } = useChat()

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        uploadedDocs={uploadedDocs}
        onUpload={uploadDocument}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        onClearDocs={clearDocuments}
        onClearChat={clearChat}
      />
      <div className="flex-1 overflow-hidden">
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          onSendMessage={sendMessage}
          hasDocuments={uploadedDocs.length > 0}
        />
      </div>

      {/* Error Toast */}
      {error && (
        <div className="fixed bottom-6 right-6 max-w-sm animate-slide-up z-50">
          <div className="bg-red-900/90 border border-red-700 rounded-xl p-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <span className="text-xl">⚠️</span>
              <div>
                <p className="text-sm font-semibold text-red-200">Error</p>
                <p className="text-sm text-red-300 mt-0.5">{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

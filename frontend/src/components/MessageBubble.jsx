import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user'
  const isError = message.isError

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-up`}>
      <div className="max-w-[85%]">
        <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Avatar */}
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0
            ${isUser ? 'bg-blue-600' : isError ? 'bg-red-600' : 'bg-gradient-to-br from-purple-500 to-pink-500'}`}>
            {isUser ? '👤' : '🤖'}
          </div>

          {/* Bubble */}
          <div className={`rounded-2xl px-4 py-3 shadow
            ${isUser
              ? 'bg-blue-600 text-white'
              : isError
                ? 'bg-red-900/30 border border-red-800/50 text-red-200'
                : 'bg-gray-800 text-gray-100 border border-gray-700/50'}`}>
            {isUser ? (
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
            ) : (
              <div className="markdown-content text-sm">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
              </div>
            )}
          </div>
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-2 ml-10">
            <p className="text-xs text-gray-500 mb-1">📎 Sources:</p>
            <div className="flex flex-wrap gap-1.5">
              {message.sources.map((source, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 text-xs bg-gray-900 border border-gray-700 text-gray-400 px-2 py-1 rounded-full">
                  📄 {source.filename}
                  {source.page !== 'N/A' && <> · p.{source.page}</>}
                  <span className="text-green-400"> {(source.relevance_score * 100).toFixed(0)}%</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Timestamp */}
        <p className={`text-xs text-gray-600 mt-1 ${isUser ? 'text-right mr-10' : 'ml-10'}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  )
}

export default MessageBubble

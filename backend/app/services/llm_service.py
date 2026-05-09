from typing import Dict, List
from app.config import settings

class LLMService:
    def __init__(self):
        self._llm = None
        self.chat_histories: Dict[str, List[dict]] = {}
        print("LLM Service initialized")

    def _get_llm(self):
        if self._llm is None:
            from langchain_groq import ChatGroq
            self._llm = ChatGroq(
                api_key=settings.GROQ_API_KEY,
                model=settings.GROQ_MODEL,
                temperature=settings.TEMPERATURE,
                max_tokens=settings.MAX_TOKENS
            )
            print(f"Groq LLM loaded: {settings.GROQ_MODEL}")
        return self._llm

    def _get_system_prompt(self) -> str:
        return """You are a helpful AI assistant that answers questions about documents.

Rules:
- If document context is provided, answer based on it
- If no context or answer not found, still be helpful and say so clearly
- Be friendly, clear, and use bullet points when helpful
- For general questions (like "hello"), respond normally and friendly"""

    def generate_response(self, query: str, session_id: str, use_context: bool = True) -> dict:
        from langchain.schema import HumanMessage, SystemMessage, AIMessage
        from app.services.vector_store import vector_store_service

        context_docs = []
        sources = []

        if use_context and vector_store_service.has_documents():
            try:
                results = vector_store_service.similarity_search(query, k=settings.SIMILARITY_TOP_K)
                for doc, score in results:
                    if score < settings.SIMILARITY_THRESHOLD:
                        context_docs.append(doc.page_content)
                        sources.append({
                            "filename": doc.metadata.get("filename", "Unknown"),
                            "page": doc.metadata.get("page", "N/A"),
                            "relevance_score": round(float(score), 3)
                        })
            except Exception as e:
                print(f"Vector search error: {e}")

        if context_docs:
            context = "\n\n---\n\n".join(context_docs)
            context_note = f"Document Context:\n{context}\n\n"
        else:
            context_note = ""

        if session_id not in self.chat_histories:
            self.chat_histories[session_id] = []

        history = self.chat_histories[session_id]
        messages = [SystemMessage(content=self._get_system_prompt())]

        for h in history[-6:]:
            messages.append(HumanMessage(content=h["human"]))
            messages.append(AIMessage(content=h["ai"]))

        user_message = f"{context_note}User: {query}"
        messages.append(HumanMessage(content=user_message))

        llm = self._get_llm()
        response = llm.invoke(messages)
        ai_response = response.content

        history.append({"human": query, "ai": ai_response})
        if len(history) > settings.MAX_CHAT_HISTORY:
            self.chat_histories[session_id] = history[-settings.MAX_CHAT_HISTORY:]

        return {
            "answer": ai_response,
            "sources": sources,
            "has_context": len(context_docs) > 0
        }

    def clear_history(self, session_id: str):
        if session_id in self.chat_histories:
            del self.chat_histories[session_id]

llm_service = LLMService()

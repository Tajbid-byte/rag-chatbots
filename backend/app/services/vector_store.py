from typing import List, Dict, Optional
from langchain_community.vectorstores import FAISS
from langchain.schema import Document

class VectorStoreService:
    def __init__(self):
        self.vector_store: Optional[FAISS] = None
        self.document_registry: Dict[str, dict] = {}
        print("Vector Store Service initialized")

    def _get_embeddings(self):
        # Import here to avoid circular imports and startup crashes
        from app.services.embeddings import embedding_service
        return embedding_service.get_embeddings()

    def add_documents(self, documents: List[Document], doc_id: str, filename: str) -> int:
        embeddings = self._get_embeddings()
        if self.vector_store is None:
            self.vector_store = FAISS.from_documents(documents, embeddings)
        else:
            new_store = FAISS.from_documents(documents, embeddings)
            self.vector_store.merge_from(new_store)

        self.document_registry[doc_id] = {
            "doc_id": doc_id,
            "filename": filename,
            "chunk_count": len(documents)
        }
        return len(documents)

    def similarity_search(self, query: str, k: int = 4) -> List[tuple]:
        if self.vector_store is None:
            return []
        return self.vector_store.similarity_search_with_score(query, k=k)

    def get_documents(self) -> List[dict]:
        return list(self.document_registry.values())

    def has_documents(self) -> bool:
        return self.vector_store is not None

    def delete_document(self, doc_id: str) -> bool:
        if doc_id in self.document_registry:
            del self.document_registry[doc_id]
            if not self.document_registry:
                self.vector_store = None
            return True
        return False

    def clear_store(self):
        self.vector_store = None
        self.document_registry = {}

vector_store_service = VectorStoreService()

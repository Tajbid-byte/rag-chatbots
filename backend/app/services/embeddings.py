from langchain_community.embeddings import HuggingFaceEmbeddings

class EmbeddingService:
    def __init__(self):
        print("Loading embeddings model...")
        self.embeddings = HuggingFaceEmbeddings(
            model_name="sentence-transformers/all-MiniLM-L6-v2",
            model_kwargs={"device": "cpu"},
            encode_kwargs={"normalize_embeddings": True}
        )
        print("Embeddings model ready!")

    def get_embeddings(self):
        return self.embeddings

    def embed_query(self, query: str) -> list:
        return self.embeddings.embed_query(query)

    def embed_documents(self, texts: list) -> list:
        return self.embeddings.embed_documents(texts)

# Initialize lazily to avoid crash at import time
_instance = None

def get_embedding_service():
    global _instance
    if _instance is None:
        _instance = EmbeddingService()
    return _instance

# Keep backward compatibility
class _LazyEmbeddingService:
    def get_embeddings(self):
        return get_embedding_service().get_embeddings()
    def embed_query(self, query):
        return get_embedding_service().embed_query(query)
    def embed_documents(self, texts):
        return get_embedding_service().embed_documents(texts)

embedding_service = _LazyEmbeddingService()

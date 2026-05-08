import os
import tempfile
from typing import List
from pypdf import PdfReader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document
from app.config import settings

class PDFProcessor:
    def __init__(self):
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=settings.CHUNK_SIZE,
            chunk_overlap=settings.CHUNK_OVERLAP,
            length_function=len,
            separators=["\n\n", "\n", ".", " ", ""]
        )

    def extract_text_from_pdf(self, file_bytes: bytes, filename: str) -> str:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp_file:
            tmp_file.write(file_bytes)
            tmp_file_path = tmp_file.name

        try:
            reader = PdfReader(tmp_file_path)
            text = ""
            for page_num, page in enumerate(reader.pages, start=1):
                page_text = page.extract_text()
                if page_text and page_text.strip():
                    text += f"\n\n[Page {page_num}]\n{page_text}"
            return text
        finally:
            if os.path.exists(tmp_file_path):
                os.unlink(tmp_file_path)

    def process_pdf(self, file_bytes: bytes, filename: str) -> List[Document]:
        text = self.extract_text_from_pdf(file_bytes, filename)

        if not text.strip():
            raise ValueError("No text could be extracted. The PDF may contain only images.")

        metadata = {"filename": filename, "source": filename, "type": "pdf"}
        chunks = self.text_splitter.create_documents(texts=[text], metadatas=[metadata])
        print(f"Processed {filename}: {len(chunks)} chunks")
        return chunks

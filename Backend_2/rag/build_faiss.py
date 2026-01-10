import os

from langchain_community.document_loaders import TextLoader
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_text_splitters import RecursiveCharacterTextSplitter


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DOCS_DIR = os.path.join(BASE_DIR, "docs")

documents = []

for file in os.listdir(DOCS_DIR):
    if file.endswith(".txt"):
        loader = TextLoader(
            os.path.join(DOCS_DIR, file),
            encoding="utf-8"
        )
        documents.extend(loader.load())

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=300,
    chunk_overlap=50
)

docs = text_splitter.split_documents(documents)

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

db = FAISS.from_documents(docs, embeddings)

db.save_local(os.path.join(BASE_DIR, "faiss_index"))

print("✅ FAISS index built successfully")

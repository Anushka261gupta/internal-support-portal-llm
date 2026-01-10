import os
import requests

from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

# ================= OLLAMA CONFIG =================
OLLAMA_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "llama3"

# ================= FAISS LOAD =================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FAISS_PATH = os.path.join(BASE_DIR, "faiss_index")

db = None
try:
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    if os.path.exists(FAISS_PATH):
        db = FAISS.load_local(
            FAISS_PATH,
            embeddings,
            allow_dangerous_deserialization=True
        )
        print("DEBUG | FAISS index loaded")
    else:
        print("WARNING | FAISS index not found")

except Exception as e:
    print("FAISS load failed:", e)
    db = None


# ================= OLLAMA CALL =================
def get_llm_answer(prompt: str) -> str:
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False
    }

    response = requests.post(OLLAMA_URL, json=payload, timeout=120)

    if response.status_code != 200:
        raise Exception("Ollama LLM failed")

    return response.json().get("response", "").strip()


# ================= RAG PIPELINE =================
def get_rag_answer(query: str) -> str:
    try:
        if db is None:
            return (
                "The knowledge base is currently unavailable. "
                "Your ticket has been forwarded to the support team."
            )

        docs = db.similarity_search(query, k=2)

        if not docs:
            return (
                "No similar past solution was found. "
                "Your ticket has been forwarded to the support team."
            )

        context = "\n\n".join(doc.page_content for doc in docs)

        prompt = f"""
You are an internal IT support assistant.

Answer the user's issue clearly and professionally
using ONLY the context provided below.
Explain steps if applicable.

Context:
{context}

User Issue:
{query}

Answer:
"""

        return get_llm_answer(prompt)

    except Exception as e:
        print("RAG error:", e)
        return (
            "The AI response is temporarily unavailable. "
            "Your ticket has been forwarded to the support team."
        )

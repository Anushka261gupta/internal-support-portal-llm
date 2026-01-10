from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os, json, pickle
from datetime import datetime

from rag.rag_pipeline import get_rag_answer

app = FastAPI()

# ---------- CORS ----------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- DATA MODELS ----------
class Ticket(BaseModel):
    category: str
    text: str

class AdminReply(BaseModel):
    ticket_id: int
    reply: str

# ---------- PATH ----------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
os.makedirs(DATA_DIR, exist_ok=True)

TICKET_FILE = os.path.join(DATA_DIR, "tickets.jsonl")

# ---------- LOAD CLASSIFIER ----------
with open(os.path.join(BASE_DIR, "Classifier", "model", "vectorizer.pkl"), "rb") as f:
    vectorizer = pickle.load(f)

with open(os.path.join(BASE_DIR, "Classifier", "model", "classifier.pkl"), "rb") as f:
    classifier = pickle.load(f)

# ---------- HELPERS ----------
def predict_repetitive_with_explainability(text: str):
    vec = vectorizer.transform([text])
    prediction = int(classifier.predict(vec)[0])

    confidence = None
    if hasattr(classifier, "predict_proba"):
        confidence = float(classifier.predict_proba(vec)[0][prediction])

    reason = (
        "Similar past tickets were found in the system"
        if prediction == 1
        else "This issue appears to be new or uncommon"
    )

    return prediction, confidence, reason


def save_ticket(ticket: Ticket, is_repetitive: int, reason: str, confidence: float):
    record = {
        "ticket_id": int(datetime.now().timestamp()),
        "category": ticket.category,
        "text": ticket.text,
        "is_repetitive": is_repetitive,
        "status": "OPEN",
        "admin_reply": None,
        "explainability": {
            "reason": reason,
            "confidence": confidence
        },
        "timestamp": datetime.now().isoformat()
    }

    with open(TICKET_FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps(record) + "\n")


def update_ticket_reply(ticket_id: int, reply: str):
    updated = []

    with open(TICKET_FILE, "r", encoding="utf-8") as f:
        for line in f:
            t = json.loads(line)
            if t["ticket_id"] == ticket_id:
                t["admin_reply"] = reply
                t["status"] = "RESOLVED"
            updated.append(t)

    with open(TICKET_FILE, "w", encoding="utf-8") as f:
        for t in updated:
            f.write(json.dumps(t) + "\n")

# ---------- USER API ----------
@app.post("/ticket")
def receive_ticket(ticket: Ticket):
    prediction, confidence, reason = predict_repetitive_with_explainability(ticket.text)

    save_ticket(ticket, prediction, reason, confidence)

    if prediction == 1:
        try:
            answer = get_rag_answer(ticket.text)
        except Exception:
            answer = "AI response temporarily unavailable."

        return {
            "message": "Auto-resolved",
            "is_repetitive": 1,
            "answer": answer,
            "retry_after": None,
            "explainability": {
                "reason": reason,
                "confidence": confidence
            }
        }

    return {
        "message": "Ticket forwarded to human support",
        "is_repetitive": 0,
        "retry_after": None,
        "explainability": {
            "reason": reason,
            "confidence": confidence
        }
    }

# ---------- ADMIN APIs ----------
@app.get("/admin/tickets")
def get_all_tickets():
    tickets = []

    try:
        with open(TICKET_FILE, "r", encoding="utf-8") as f:
            for line in f:
                tickets.append(json.loads(line))
    except FileNotFoundError:
        pass

    return JSONResponse(content=tickets)


@app.post("/admin/reply")
def admin_reply(data: AdminReply):
    update_ticket_reply(data.ticket_id, data.reply)
    return {"message": "Reply saved successfully"}

# Internal IT Support Portal (LLM + RAG)

This project is an internal IT support portal designed to automatically resolve repetitive issues using a **Retrieval-Augmented Generation (RAG)** pipeline, while forwarding new or uncommon issues to human support.

The goal was to build something **practical and realistic**, not just a demo — with real failure handling, model fallback, and proper admin workflows.

---

## Problem Statement

In organizations, support teams receive a large number of repetitive tickets such as:

- VPN not connecting  
- Email access issues  
- Software installation problems  

Manually handling these tickets wastes time and delays resolution for genuinely new or complex problems.

---

## Solution Overview

The system works in **three stages**:

### 1. Ticket Classification
A trained ML classifier determines whether an incoming issue is **repetitive** or **new**.

---

### 2. Auto-Resolution using RAG (for repetitive issues)

- Similar past tickets are retrieved using **FAISS**
- A **local LLM** generates a response using only the retrieved context
- The user receives an instant, automated resolution

---

### 3. Human Escalation (for non-repetitive issues)

- The ticket is saved
- Admin can view the ticket in the dashboard
- Admin can manually reply and resolve the issue

---

## Key Features

- User support portal with clean and simple UI  
- Admin dashboard to view, monitor, and resolve tickets  
- RAG pipeline using **FAISS + embeddings**  
- **LLM-agnostic architecture** (cloud or local models)  
- Automatic fallback when cloud LLMs fail  
- Fully local inference using **Ollama (LLaMA 3)**  

---

## Tech Stack

### Frontend
- React  
- Tailwind CSS  
- React Router  

### Backend
- FastAPI  
- Python  

### ML / GenAI
- Scikit-learn (ticket classification)  
- FAISS (vector search)  
- HuggingFace embeddings  
- Ollama (LLaMA 3 – local LLM)  

---

## Design Philosophy

The system is intentionally designed to behave like a **real production system**:

- AI failures do not break the ticket flow  
- LLMs are treated as replaceable components  
- Human support always remains a safe fallback  

---

## Future Improvements

- Authentication for admin access  
- Ticket status tracking for users  
- Analytics on repetitive vs new issues  
- Multi-LLM routing and confidence-based escalation  

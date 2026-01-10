# Internal Support Portal (LLM-powered)
This project is an internal IT support portal designed to automatically resolve repetitive issues using a Retrieval-Augmented Generation (RAG) pipeline, while forwarding new or uncommon issues to human support.

The goal was to build something practical and realistic, not just a demo — with real failure handling, model fallback, and admin workflows.

Problem Statement

In organizations, support teams receive a large number of repetitive tickets such as:

VPN not connecting

Email access issues

Software installation problems

Manually handling these wastes time and delays resolution for genuinely new problems.

Solution Overview

The system works in three stages:

Ticket Classification
A trained ML classifier detects whether an issue is repetitive or new.

Auto-resolution using RAG (for repetitive issues)

Similar past tickets are retrieved using FAISS

A local LLM generates a response using only retrieved context

The user receives an instant resolution

Human escalation (for non-repetitive issues)

Ticket is saved

Admin can view and reply via the dashboard

Key Features

User support portal with clean UI

Admin dashboard to view and resolve tickets

RAG pipeline using FAISS + embeddings

LLM-agnostic architecture

Automatic fallback when cloud LLMs fail

Fully local inference using Ollama (LLaMA 3)

Tech Stack

Frontend

React

Tailwind CSS

React Router

Backend

FastAPI

Python

ML / GenAI

Scikit-learn (ticket classification)

FAISS (vector search)

HuggingFace embeddings

Ollama (LLaMA 3 – local LLM)

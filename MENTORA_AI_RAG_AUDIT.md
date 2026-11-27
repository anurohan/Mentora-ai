# MENTORA AI/RAG Audit

Document extraction is substantive: PDF page provenance, DOCX headings/paragraphs/tables, PPTX slide text, and plain text/Markdown are parsed with tests and a 10 MB limit. Segments are stored owner-scoped and citations include source metadata.

Retrieval is a deterministic local hashed-token vector approximation plus token overlap, not a learned embedding model or external vector database. It is sufficient for bounded deterministic tests but has no independent relevance benchmark. The tutor retrieves owned context and calls Ollama only when `MENTORA_OLLAMA_URL`/model configuration is present; the fresh security test observed an honest unavailable-provider response. No live model load or grounded answer evaluation was performed.

Conclusion: ingestion and citation plumbing are AUTOMATED_TESTED; RAG quality and live tutor inference are BLOCKED/NOT_TESTED. No topic-summary service or conversation history was found. User isolation is supported by passing cross-user retrieval tests.

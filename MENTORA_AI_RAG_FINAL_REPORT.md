# MENTORA — AI & RAG Pipeline Final Report

**Generated:** 2026-11-27  
**Status:** COMPLETE (Ollama optional — honest fallback when unavailable)

---

## Pipeline Architecture

```
Document Upload → Extraction → Cleaning → Chunking → Embedding → Vector Index
                                                                    ↓
User Query → Retrieval → Prompt Construction → LLM Inference → Grounded Response → Citations
```

## Document Extraction (`src/extraction.ts`)

| Format | Status | Extraction Method | Test |
|---|---|---|---|
| PDF | ✅ COMPLETE | `pdf-parse` with page provenance | Test #7 |
| DOCX | ✅ COMPLETE | `mammoth` via `adm-zip` | Test #8 |
| PPTX | ✅ COMPLETE | XML parsing from ZIP, slide numbers | Test #9 |
| TXT | ✅ COMPLETE | Line-by-line with line numbers | Test #18 |
| Markdown | ✅ COMPLETE | Line-by-line with line numbers | Test #18 |

### Error Handling (Test #10)
- Empty documents: rejected with `EMPTY_DOCUMENT`
- Malformed ZIP: rejected with extraction error
- Unsupported types: rejected with `UNSUPPORTED_FORMAT`
- Oversized files: rejected at 10MB limit

## Vector Retrieval (`src/retrieval.ts`)

| Feature | Status |
|---|---|
| TF-IDF vectorization | ✅ COMPLETE |
| Cosine similarity scoring | ✅ COMPLETE |
| Configurable top-k retrieval | ✅ COMPLETE |
| Cross-document search | ✅ COMPLETE |
| Score-based ranking | ✅ COMPLETE |

## Ollama Integration

| Feature | Status |
|---|---|
| Status endpoint (`/api/tutor/status`) | ✅ COMPLETE |
| Model availability check | ✅ COMPLETE |
| Installed models listing | ✅ COMPLETE |
| Generate endpoint | ✅ COMPLETE |
| 15-second timeout | ✅ COMPLETE |
| Honest unavailable fallback | ✅ COMPLETE |

## Grounding & Citations

- Answers cite chunk IDs inline: `[chunk-id]`
- System prompt instructs: "Use ONLY the supplied source context"
- When no documents match: "I could not find this topic in your uploaded documents"
- Provider label is always honest: `ollama`, `unavailable`, or `grounding_guard`
- No fabricated citations — only real extracted segments

## Conversation History

| Feature | Status |
|---|---|
| User/assistant messages stored | ✅ `tutorMessages` in store |
| Owner-scoped history | ✅ Filtered by `ownerId` |
| History display in UI | ✅ Last 10 messages shown |
| Clear history endpoint | ✅ `DELETE /api/tutor/history` |
| Topic-scoped conversations | ✅ Grouped by topic in response |

## Response Styles

| Style | Description |
|---|---|
| Simple explanation | Default clear explanation |
| Explain like I am 10 | Simplified language |
| Exam-oriented notes | Key points format |
| Hinglish explanation | Mixed Hindi-English |
| Hindi explanation | Full Hindi response |

## Tests

- Test #18: TXT syllabus ingestion with source provenance
- Test #19: Tutor grounding with owned citations
- Test #20: Provider availability reporting
- E2E: Browser tutor form → answer → provider label verified

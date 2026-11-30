# Lakshya Architecture Contract

## Four layers

### 1. Exam Blueprint
Versioned, editable exam patterns. Store notification ID, official source URL, verification date, section structure, question counts, marks, penalties, time locks, merit/qualifying flags and syllabus mappings. Unknown or disputed values stay null and are marked provisional. Never hardcode coaching-blog claims as official rules.

### 2. Evidence Engine
The atomic learning unit is a retrievable concept plus attempts. Record confidence (sure, leaning, guess, skip), correctness, time, error class, distractor and source item identity. Track seen versus unseen items. Self-reported chapter completion is separate from demonstrated mastery. Mastery is exam-specific and requires sufficient coverage, unseen-item performance, delayed recall, calibrated confidence and speed. Insufficient sample size means insufficient evidence, not mastery.

Memory review uses a pinned, tested FSRS implementation and explicit Again / Hard / Good / Easy ratings. Keep review events append-only and store scheduler version.

### 3. Mission Engine
A pure deterministic function generates at most three primary blocks from evidence, available minutes, energy/time constraints, exam horizon and mock holds. Every block includes a concise formula-derived reason. Missed work is load-shed, never accumulated as an unlimited debt. A full mock owns its day and the following day is reserved for analysis until completed or explicitly waived. One primary exam is selected per week; secondary exams receive a maintenance floor from the same finite minute budget.

### 4. Surfaces
Dashboard, Mentor, Analytics, Focus, XP and navigation are views over shared engines. They do not own their own mastery calculations or scheduling order.

## Hybrid intelligence

- Layer 0: local source of truth, FSRS, blueprint math, deterministic scheduling, aggregates and exports. No network dependency.
- Layer 1: offline rules and local search for weakness signals, error hints and mentor copy.
- Layer 2: optional, user-initiated, capped remote model calls for grounded explanations, accepted note-to-card suggestions and weekly narratives over aggregates. Remote AI may not choose missions, declare mastery or silently edit data.

The daily mission must be identical when remote AI is unavailable.

## Data and sync

Prefer SQLite WASM with OPFS after a startup capability probe; use IndexedDB fallback with equivalent entities. Do not silently switch storage drivers at runtime. Attempts, reviews, load-shed events and XP events are append-only. Generated missions and dashboard caches are derived and must not be treated as sync truth. Any future sync unions immutable events by ID and uses versioned conflict handling for editable settings.

Encrypted export/restore must be tested with fixtures. Use a standard slow KDF and AES-GCM; never invent cryptography. Never store the passphrase beside the backup.

## Safety and privacy

- No API keys in client bundles or commits.
- Send only the minimum data needed for an explicitly requested AI action.
- Do not send category, gender, domicile, full calendar or unrelated personal details to AI.
- Sanitize rich text or render notes as text.
- Imported PYQs remain distinguishable from generated practice. Do not scrape or mislabel generated questions as authentic PYQs.
- Browser/PWA focus mode is an in-app timer, not OS-wide app blocking.
- Rest/illness mode must not punish the learner or erase history.

## Platform

One installable PWA for Android and Windows, responsive and offline-first. Native wrappers are deferred until the learning engine, restore process and daily missions are reliable.

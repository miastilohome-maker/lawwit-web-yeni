# LAWWIT.AI Firestore Security Specification

## Phase 0 — Security Invariants & Attack Surface

### Collections
1. `/users/{userId}` (`UserProfile`)
   - Contains private PII (`email`, `fullName`, `firmName`, `baroNo`, `phone`).
   - Owner-only `get`, `create`, `update`, `delete` (`request.auth.uid == userId`).
   - `list` is explicitly forbidden (`allow list: if false;`) to prevent user enumeration.
   - Requires verified email (`request.auth.token.email_verified == true`).
   - Strict schema validation (`hasAll` + `hasOnly`), exact length bounds, immutable `uid` & `createdAt`, server timestamp checks (`createdAt == request.time`, `updatedAt == request.time`), `email == request.auth.token.email`.
   - Zero client-settable privilege fields (`role`, `isAdmin`, `plan`, `tier` rejected by `hasOnly`).

2. `/users/{userId}/demoRequests/{requestId}` (`DemoRequest`)
   - Owner-only `get`, `list`, `create`, `delete` (append-only request history; `update: if false`).
   - Requires verified email (`request.auth.token.email_verified == true`) and owner match (`request.auth.uid == userId`).
   - `list` query capped at `request.query.limit != null && request.query.limit <= 50`.
   - Strict schema validation (`hasAll` + `hasOnly`), enum check on `teamSize`, `createdAt == request.time`, `uid == userId`.

3. Catch-all `/{document=**}`
   - Explicit `allow read, write: if false;`.

---

## Dirty Dozen Attack Payloads (Phase 4 Red Team Checklist)

| # | Attack Vector | Concrete Malicious Payload / Action | Expected Rule Result |
|---|---|---|---|
| 1 | Unauthenticated Read | `get(/users/uidA)` with `request.auth == null` | **DENY** (`isVerified()` fails) |
| 2 | Unverified Email Write | `create(/users/uidA)` with `email_verified == false` | **DENY** (`isVerified()` fails) |
| 3 | Cross-User Profile Read (IDOR) | `uidB` calls `get(/users/uidA)` | **DENY** (`isOwner(userId)` fails) |
| 4 | User Enumeration | `uidA` calls `list(/users)` | **DENY** (`allow list: if false`) |
| 5 | Privilege Escalation via Extra Field | `uidA` creates/updates `/users/uidA` with `role: "admin"` or `isAdmin: true` | **DENY** (`hasOnly` rejects extra keys) |
| 6 | Ownership / UID Tampering | `uidA` creates `/users/uidA` with `uid: "uidB"` or updates `uid` | **DENY** (`data.uid == userId` & `uid` immutable) |
| 7 | Email Spoofing | `uidA` writes `email: "victim@baro.org.tr"` != `request.auth.token.email` | **DENY** (`data.email == request.auth.token.email`) |
| 8 | Storage Exhaustion / Oversized Strings | `uidA` writes `fullName` of 5,000 chars or `firmName` of 10,000 chars | **DENY** (`.size() <= 100` / `<= 120` fails) |
| 9 | Type Confusion | `uidA` writes `fullName: 12345` or `phone: ["+90"]` | **DENY** (`is string` check fails) |
| 10 | Timestamp Forgery | `uidA` sets `createdAt` to `2020-01-01` or modifies `createdAt` on update | **DENY** (`createdAt == request.time` on create; immutable on update) |
| 11 | Invalid Path Segment | Write to `/users/..` or `/users/uidA/demoRequests/bad..id` | **DENY** (`isValidId` regex fails) |
| 12 | Unbounded Subcollection List | `uidA` queries `list(/users/uidA/demoRequests)` without `limit <= 50` | **DENY** (`request.query.limit != null && request.query.limit <= 50`) |

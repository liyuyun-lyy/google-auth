## Context
We need a minimal Node.js 20 service that forwards three fixed local paths to Google OAuth endpoints, preserving request method, query, headers, and body.

## Goals / Non-Goals
- Goals:
  - Provide a simple path-based proxy for three Google OAuth endpoints.
  - Forward any other paths to `https://accounts.google.com` without rewriting.
  - Keep implementation minimal and maintainable.
- Non-Goals:
  - General-purpose proxying or dynamic upstream selection.
  - Additional auth, caching, or request rewriting beyond what is needed for forwarding.

## Decisions
- Decision: Use Express with a proxy middleware to handle streaming requests/responses with minimal custom code.
- Alternatives considered: Bare Node `http`/`undici` (more code, manual streaming); Fastify proxy (extra setup without clear benefit).

## Risks / Trade-offs
- External dependency risk (proxy middleware) versus simpler and shorter implementation.
- Forwarding headers must avoid hop-by-hop headers; rely on middleware defaults.

## Migration Plan
- None. This is a new service.

## Open Questions
- None.

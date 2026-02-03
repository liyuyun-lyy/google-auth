# Change: Add Google OAuth Proxy Service

## Why
We need a Node.js service that forwards specific Google OAuth endpoints through local paths so clients can call a single host.

## What Changes
- Add a Node.js 20 HTTP proxy service that forwards three fixed local paths to Google OAuth endpoints.
- Enforce a fixed listening port of 7003.
- Return 404 for any non-mapped paths.

## Impact
- Affected specs: `specs/proxy-google-oauth/spec.md` (new capability)
- Affected code: new Node service files (to be implemented)

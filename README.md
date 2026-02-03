# google-auth-proxy

Minimal Node.js 20 proxy that forwards three Google OAuth endpoints.

## Routes
- `/o/oauth2/v2/auth` → `https://accounts.google.com/o/oauth2/v2/auth`
- `/token` → `https://oauth2.googleapis.com/token`
- `/oauth2/v3/userinfo` → `https://www.googleapis.com/oauth2/v3/userinfo`

Non-mapped paths are forwarded to `https://accounts.google.com`.

## Run
```bash
npm install
npm start
```

The service listens on port `7003`.

## Smoke checks
```bash
# Auth endpoint (redirect expected from Google)
curl -I "http://localhost:7003/o/oauth2/v2/auth?client_id=demo&redirect_uri=https://example.com&response_type=code&scope=openid"

# Token endpoint (will fail without valid params, but should reach Google)
curl -i -X POST "http://localhost:7003/token" -d "grant_type=authorization_code"

# Userinfo endpoint (will fail without auth, but should reach Google)
curl -i "http://localhost:7003/oauth2/v3/userinfo"

# Default passthrough (should reach accounts.google.com)
curl -i "http://localhost:7003/health?ping=1"
```

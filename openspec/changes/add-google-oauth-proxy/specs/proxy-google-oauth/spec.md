## ADDED Requirements
### Requirement: Fixed Port
The proxy service SHALL listen on TCP port 7003.

#### Scenario: Service startup
- **WHEN** the service starts
- **THEN** it listens on port 7003

### Requirement: Google OAuth Path Routing
The proxy service SHALL forward requests from the following local paths to the corresponding Google endpoints:
- `/o/oauth2/v2/auth` → `https://accounts.google.com/o/oauth2/v2/auth`
- `/token` → `https://oauth2.googleapis.com/token`
- `/oauth2/v3/userinfo` → `https://www.googleapis.com/oauth2/v3/userinfo`

#### Scenario: Authorization endpoint
- **WHEN** a request is sent to `/o/oauth2/v2/auth`
- **THEN** the request is forwarded to `https://accounts.google.com/o/oauth2/v2/auth`

#### Scenario: Token endpoint
- **WHEN** a request is sent to `/token`
- **THEN** the request is forwarded to `https://oauth2.googleapis.com/token`

#### Scenario: Userinfo endpoint
- **WHEN** a request is sent to `/oauth2/v3/userinfo`
- **THEN** the request is forwarded to `https://www.googleapis.com/oauth2/v3/userinfo`

### Requirement: Request/Response Forwarding
The proxy service SHALL preserve the HTTP method, query string, headers, and body when forwarding requests, and SHALL relay the upstream response status, headers, and body to the client.

#### Scenario: POST token request
- **WHEN** a client POSTs a form body to `/token`
- **THEN** the upstream receives the same method, headers, and body
- **AND THEN** the client receives the upstream response status, headers, and body

### Requirement: Default Upstream Passthrough
The proxy service SHALL forward any request path not listed in the Google OAuth Path Routing requirement to `https://accounts.google.com` without modifying the query parameters.

#### Scenario: Unknown path passthrough
- **WHEN** a request is sent to `/health?ping=1`
- **THEN** the request is forwarded to `https://accounts.google.com/health?ping=1`

### Requirement: Runtime
The proxy service SHALL run on Node.js 20.

#### Scenario: Supported runtime
- **WHEN** the service is deployed
- **THEN** it runs on Node.js 20

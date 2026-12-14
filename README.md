# NEXUS PR ORCHESTRATOR

Set `GITHUB_TOKEN` (or `GH_TOKEN`) and run `node orchestrator.mjs owner/repo` to list open pull requests from GitHub. This initial implementation is deliberately read-only: it does not approve, merge, close, or modify PRs. `node orchestrator.mjs --self-test` runs the local contract check.

## Runtime requirements

- Node.js 20 or newer
- No third-party runtime dependencies

## Scope and safety

This repository starts with a small executable baseline. Integrations must be added behind explicit interfaces, validated inputs, least-privilege credentials, and reproducible tests. No secrets belong in source control.

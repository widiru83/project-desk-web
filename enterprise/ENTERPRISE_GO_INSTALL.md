# Project Desk Enterprise Go — Self-Hosted Installation Guide (Public Evaluation)

**Version:** `v1.3.5-eval`  
**Stack:** Go 1.24 Modular Monolith + Embedded React Six-Perspective UI + PostgreSQL 17  
**License / Cost:** Free Self-Hosted Public Evaluation Edition (`Rp0` OPEX)

---

## 1. Prerequisites
- Docker Engine `24+` and Docker Compose v2 (`docker compose version`).
- Prebuilt GHCR image architecture (verified): `linux/arm64` (Apple Silicon / ARM64 servers).
- `x86_64` / `linux/amd64` hosts: build locally from source with `docker compose up -d --build`.

---

## 2. Quick Start (Prebuilt GHCR Image)

1. Download `docker-compose.ghcr.yml` and `env.example`:
   ```bash
   mkdir -p project-desk-enterprise && cd project-desk-enterprise
   curl -fsSL https://widiru83.github.io/project-desk-web/enterprise/docker-compose.ghcr.yml -o docker-compose.yml
   curl -fsSL https://widiru83.github.io/project-desk-web/enterprise/env.example -o .env
   ```
2. Generate strong secrets in `.env`:
   ```bash
   # Replace placeholders with random secrets
   sed -i.bak "s|REPLACE_WITH_STRONG_DB_PASSWORD|$(openssl rand -hex 24)|g" .env
   sed -i.bak "s|REPLACE_WITH_32_PLUS_CHAR_RANDOM_JWT_SECRET|$(openssl rand -base64 36 | tr -d '\n')|g" .env
   ```
3. Start PostgreSQL 17 and Project Desk Enterprise Go:
   ```bash
   docker compose up -d
   ```
4. Retrieve the one-time first-time setup bootstrap token:
   ```bash
   docker compose exec app cat /tmp/project-desk-bootstrap.token
   ```
5. Open `http://127.0.0.1:8080`, enter the bootstrap token to create your initial Administrator account, and optionally click **Seed Demo Workspace** (`POST /api/workspace/seed-demo`) to load synthetic multi-perspective sample data.

---

## 3. Data Persistence, Backup & Recovery
- PostgreSQL data is stored in the persistent Docker volume `project_desk_pgdata`.
- Stopping containers (`docker compose down`) preserves your database; only `docker compose down -v` removes volumes.
- Admins can export and restore **AES-256-GCM + PBKDF2-HMAC-SHA-256** encrypted workspace backups via `/api/enterprise/backup/export` and `/api/enterprise/backup/restore`.
- For PostgreSQL snapshots:
  ```bash
  docker compose exec db pg_dump -U project_desk project_desk > project_desk_backup.sql
  ```

---

## 4. Disclosed Evaluation Scope & Support
- Single-tenant or multi-user self-hosted evaluation with server-enforced RBAC, organization/workspace isolation, audit logs, and six-perspective UI.
- Not claimed: SOC2/ISO/FIPS certification or production HA clustering.
- Voluntary feedback & commercial/agency inquiries: `widi.raspito@outlook.com`.

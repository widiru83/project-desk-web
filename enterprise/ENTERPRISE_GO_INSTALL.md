# Project Desk Enterprise Go — Self-Hosted Installation Guide (Public Evaluation)

**Version:** `v1.3.6-eval` (multi-architecture; rollback tag `v1.3.5-eval` preserved for `linux/arm64`)  
**Stack:** Go 1.24 Modular Monolith + Embedded React Six-Perspective UI + PostgreSQL 17  
**License / Cost:** Free Self-Hosted Public Evaluation Edition (`Rp0` OPEX)

---

## 1. Prerequisites
- Docker Engine `24+` and Docker Compose v2 (`docker compose version`).
- Prebuilt GHCR multi-architecture image (`ghcr.io/widiru83/project-desk-enterprise:v1.3.6-eval`): `linux/arm64` (verified natively on Apple Silicon / Colima) and `linux/amd64` (verified under QEMU `x86_64` emulation on Colima; not yet tested on native `x86_64` hardware).
- No private repository access is required.

---

## 2. Quick Start (Prebuilt GHCR Image)

1. [Download and extract the installation ZIP](https://widiru83.github.io/project-desk-web/enterprise/project-desk-enterprise-v1.3.6-eval.zip), then open a terminal in the folder containing `docker-compose.yml` and `env.example`. Alternatively, download the [Compose file](https://widiru83.github.io/project-desk-web/enterprise/docker-compose.ghcr.yml) as `docker-compose.yml` and the [environment template](https://widiru83.github.io/project-desk-web/enterprise/env.example) as `env.example`.
2. **First install only:** copy `env.example` to `.env`. If `.env` already exists, keep it. Do not regenerate the password for an existing database volume.
   - macOS/Linux: `cp -n env.example .env && chmod 600 .env`
   - PowerShell: `if (-not (Test-Path .env)) { Copy-Item env.example .env }`
3. Open `.env` in a text editor and replace both placeholders. Generate a **different** random hexadecimal value for each secret (e.g. run `openssl rand -hex 32` twice on macOS/Linux). Hex avoids characters that would need escaping in the database URL. Keep `.env` private.
4. Validate the configuration without printing secrets, pull the public images, and start the services:
   ```bash
   docker compose config --quiet
   docker compose pull
   docker compose up -d --wait
   docker compose ps
   ```
5. When the services are healthy, open [http://127.0.0.1:8080](http://127.0.0.1:8080) on the Docker host (adjust the address if you set a different `PORT`). Use this **one-time** token to create your initial Administrator account, then optionally choose **Seed Demo Workspace** for synthetic data:
   ```bash
   docker compose exec app cat /tmp/project-desk-bootstrap.token
   ```
   Never share the bootstrap token or paste it into a support report. If this instance already has an administrator, sign in instead of running first-time setup again.

**If setup stops:** If the port is taken, set a free `PORT` in `.env` and rerun Compose. If health checks fail, review `docker compose ps` and `docker compose logs --tail=80 app db` locally. Do not delete the database volume to troubleshoot. The evaluation intentionally binds to loopback; it is not configured for direct network exposure.

---

## 3. Data Persistence, Backup & Recovery
- PostgreSQL data is stored in the persistent Docker volume `project_desk_pgdata`.
- Stopping containers (`docker compose down`) preserves your database; only `docker compose down -v` removes volumes.
- Admins can export and restore **AES-256-GCM + PBKDF2-HMAC-SHA-256** encrypted workspace backups via `/api/enterprise/backup/export` and `/api/enterprise/backup/restore`.
- For PostgreSQL snapshots:
  ```bash
  docker compose exec db pg_dump -U project_desk -d project_desk > project_desk_backup.sql
  ```

---

## 4. Disclosed Evaluation Scope & Support
- Single-tenant or multi-user self-hosted evaluation with server-enforced RBAC, organization/workspace isolation, audit logs, and six-perspective UI.
- Not claimed: SOC2/ISO/FIPS certification or production HA clustering.
- For feedback or commercial inquiries, see the [Widiru Studio contact section](https://widiru83.github.io/project-desk-web/privacy.html).

# RADAR

RADAR is a cybersecurity learning project for collecting, reviewing, and tracking public vulnerability records in a dashboard.

**Website preview:** https://sadeemza.github.io/RADAR/  
The preview hosts the dashboard interface. Live vulnerability data will appear after the API and PostgreSQL database are deployed.

The current version contains a Next.js frontend, a FastAPI backend, PostgreSQL storage, and a manual import flow for CVE data from the National Vulnerability Database (NVD).

## Features in the current code

- Search CVE records by identifier, title, vendor, product, or summary.
- Filter records by severity.
- Store CVE records in PostgreSQL.
- Manually import and update CVE records from NVD.
- Keep public API reads available while protecting write and import endpoints with an optional admin bearer key.

Scheduled imports, user accounts, and a production API/database deployment are not included.

## Project structure

```text
RADAR/
├── backend/       FastAPI app, database models, and NVD collector
├── frontend/      Next.js dashboard
├── .env.example   Safe environment-variable template
└── README.md
```

## Run locally

### 1. Configure PostgreSQL and the API

From the repository root, create a local environment file from the example and set `DATABASE_URL` to your PostgreSQL database. Keep `.env` private and out of Git.

```sh
cp .env.example .env
```

Then install and start the API:

```sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m app.create_tables
python -m uvicorn app.main:app --reload
```

The API runs at `http://127.0.0.1:8000`; interactive API documentation is at `/docs`.

### 2. Start the dashboard

In a second terminal:

```sh
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. The dashboard reads from `NEXT_PUBLIC_RADAR_API_URL`; it defaults to the local API above.

## Configuration

Backend settings are read from environment variables. See `.env.example` for the full list.

- `DATABASE_URL`: PostgreSQL connection string.
- `CORS_ORIGINS`: JSON array of permitted frontend origins. Add the deployed dashboard origin before launch.
- `ADMIN_API_KEY`: optional strong secret. If set, send it as `Authorization: Bearer <key>` to create or import records. If unset, write operations stay disabled.
- `NVD_API_KEY`: optional API key sent to NVD when importing records.

For a hosted version, deploy the frontend, API, and PostgreSQL database as separate services. Set `NEXT_PUBLIC_RADAR_API_URL` to the public API address and configure `CORS_ORIGINS` for the dashboard domain.

The repository includes a `Dockerfile` and `render.yaml` for the API service. The Pages workflow reads `NEXT_PUBLIC_RADAR_API_URL` from the repository's Actions variables and rebuilds the dashboard when it changes. The API creates the initial database tables at startup. Set `DATABASE_URL` and any optional API keys through the hosting provider's environment settings.

## Security and data

- Never commit `.env`, database passwords, API keys, or other credentials.
- Public vulnerability records are sourced from NVD; RADAR is an educational dashboard, not a vulnerability scanner or a substitute for vendor advisories.
- Write and import endpoints require `ADMIN_API_KEY` when the API is exposed publicly.

## License

No open-source license has been selected yet. All rights remain with the project authors unless a license is added.

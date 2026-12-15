# RADAR

RADAR is a cybersecurity learning project for collecting, reviewing, and tracking public vulnerability records in a dashboard.

**Live dashboard:** https://sadeemza.github.io/RADAR/  
The public dashboard retrieves recent CVEs directly from the NVD API, so it works without a separately hosted backend or database. It shows up to 100 CVEs published in the last 30 days and caches the response in each browser for 10 minutes.

The project contains a Next.js dashboard and a FastAPI backend with PostgreSQL storage and a manual NVD import flow. The public dashboard is read-only and fetches NVD records directly; the FastAPI/PostgreSQL service is available for local development but is not hosted.

## Features in the current code

- Browse recent NVD CVEs with CVSS severity, affected vendor and product, and publication date.
- Search by CVE identifier, vendor, product, or description; filter by severity.
- Open the original NVD record from each CVE detail panel.
- Use the optional FastAPI/PostgreSQL backend locally to store records and manually import NVD data.

Scheduled imports, user accounts, and a hosted write-enabled API/database are not included.

## Project structure

```text
RADAR/
├── backend/       FastAPI app, database models, and NVD collector
├── frontend/      Next.js dashboard
├── .env.example   Safe environment-variable template
└── README.md
```

## Run locally

### Optional: run the FastAPI backend locally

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

### Start the dashboard

In a second terminal:

```sh
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. The dashboard retrieves the public NVD feed directly. The API can be run separately for local database and import development.

## Configuration

Backend settings are read from environment variables. See `.env.example` for the full list.

- `DATABASE_URL`: PostgreSQL connection string.
- `CORS_ORIGINS`: JSON array of permitted frontend origins. Add the deployed dashboard origin before launch.
- `ADMIN_API_KEY`: optional strong secret. If set, send it as `Authorization: Bearer <key>` to create or import records. If unset, write operations stay disabled.
- `NVD_API_KEY`: optional API key sent to NVD when importing records.

GitHub Pages builds and deploys the read-only dashboard automatically when frontend files change. The FastAPI backend includes a `Dockerfile`; connecting it to a public database and enabling writes requires a separate hosting setup.

## Security and data

- Never commit `.env`, database passwords, API keys, or other credentials.
- Public vulnerability records are sourced from NVD; RADAR is an educational dashboard, not a vulnerability scanner or a substitute for vendor advisories.
- Write and import endpoints require `ADMIN_API_KEY` when the API is exposed publicly.

## License

No open-source license has been selected yet. All rights remain with the project authors unless a license is added.

# Sample DevOps Practice App

A small full-stack app for practicing Docker, GitHub Actions, and observability.

- `backend/` — Express API with CRUD endpoints + Prometheus metrics at `/metrics`
- `frontend/` — React/Vite UI that calls the API
- `prometheus/` — scrape config pointed at the backend
- `grafana/` — auto-provisioned datasource + a ready-made dashboard
- `.github/workflows/ci.yml` — runs backend tests, then builds both Docker images

## Run it locally (Docker Desktop)

```bash
docker compose up --build
```

Then open:

| Service     | URL                          | Notes                          |
|-------------|-------------------------------|---------------------------------|
| Frontend    | http://localhost:5173         | The UI                          |
| Backend API | http://localhost:4000/api/items | Raw API                       |
| Metrics     | http://localhost:4000/metrics | Raw Prometheus text format      |
| Prometheus  | http://localhost:9090         | Try the query `http_requests_total` |
| Grafana     | http://localhost:3000         | Login `admin` / `admin`         |

In Grafana, the **Sample App - Backend Overview** dashboard is already provisioned —
go to Dashboards and it'll be there with request rate, p95 latency, memory, and
event-loop lag panels, all auto-wired to the Prometheus datasource.

## Generate some traffic to see metrics move

```bash
for i in {1..50}; do curl -s http://localhost:4000/api/items > /dev/null; done
```

Then watch the Grafana dashboard update (it refreshes every 5s).

## Stopping / cleaning up

```bash
docker compose down        # stop everything
docker compose down -v     # also wipe Grafana's saved data
```

## What to try next, once this works

1. **Break the app on purpose** — e.g. add `await new Promise(r => setTimeout(r, 2000))`
   to a route — and watch the p95 latency panel spike in Grafana.
2. **Add an alert rule** in Prometheus (e.g. alert if p95 latency > 1s for 1 minute).
3. **Push to GitHub** and watch the Actions tab run the CI workflow on every push.
4. **Add a second backend instance** in `docker-compose.yml` and see Prometheus
   scrape both (this is the basis of "scaling + load balancing" practice).
5. Once comfortable locally, point this same Compose setup at your campus server
   (you already know the self-hosted-runner pattern from your MERN deployment).

## Key gotcha carried over from your other project

Just like with `vj-servers`: `VITE_API_URL` is baked into the frontend bundle at
**build time**, not read at container start time. If you change it, you must
rebuild the frontend image (`docker compose build frontend`), not just restart it.

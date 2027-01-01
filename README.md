# Redang Reef Explorer

Group project built with a Python backend.

## Team and folders

| Folder | Owner | Contents |
|---|---|---|
| `frontend/` | (frontend member) | HTML pages, CSS, JavaScript, images from the Figma design |
| `backend/` | (backend member) | Python server (Flask assumed) and API routes |
| `database/` | (database member) | Schema, SQL scripts, seed data |

## Tech stack (edit as the team decides)

- Frontend: HTML, CSS, JavaScript
- Backend: Python (Flask)
- Database: SQLite

## Running the project

1. Backend: `cd backend`, create a virtual environment, `pip install -r requirements.txt`, then `python app.py`.
2. Open http://localhost:5000 in the browser.

## Git workflow

- Never commit directly to `main`.
- Work on your own branch (`frontend`, `backend`, `database`).
- Open a pull request to merge, and ask a teammate to review it.

## Frontend notes (for backend and database)

Pages are in `frontend/templates/`, styles and scripts in `frontend/static/`.

| Page | File | Needs from the backend |
|---|---|---|
| Home | `index.html` | nothing yet |
| Species Directory | `species.html` | the 10 species cards (currently typed in by hand) |
| Species Info | `species-detail.html?name=<slug>` | one species record |
| Reef Quiz | `quiz.html` | 10 questions |

Species slugs: moray-eel, titan-triggerfish, barracuda, goatfish, blacktip-reef-shark, clownfish, damselfish, butterflyfish, angelfish, parrotfish.

Fields the species info page uses (see `static/js/species-data.js`): name, malay, family, subfamily, scientific, authority, intro, depthBadge, location, diet, dietNote, lifespan, lifespanUnit, lifespanNote, size, sizeUnit, sizeNote, depth, depthUnit, depthNote, conduct. Only the clownfish has real data so far. Values showing "-" or "confirm" still need to be researched.

Quiz data shape (see `static/js/quiz.js`): slug, sci, common, role.

Species photos go in `frontend/static/images/` as `species-<slug>.png`.

To connect the backend, serve these pages from Flask templates and replace the data in `species-data.js` and `quiz.js` with a fetch to your API (keep the same field names).

# django-inventory
Simple inventory page built with Django and React

## Functional Details
1. When multiple tags are selected to filter, a product must have all of them to be returned
2. Likewise, if category, tag, and description filters are applied together, only products that meet all criteria are returned
3. As per our spec, the UI text input searches the product `description` fields only, not `name`
4. The `FILTER` button must be clicked to server-side load products matching the selected category, tag(s), and/or description

## AI Attribution
No agentic AI coding tools were used for this project. I leveraged Claude Chat to help bootstrap the frameworks and act as a sounding board for some implemetation decisions. The frontend App.tsx was largely AI-generated.

## Local Setup

### Requirements
- Python `3.15.2`
- SQLite CLI (sqlite3) `3.54.1`
- Node `25.2.0`

### 1. Backend
Run the below to create a virtual environment, install dependencies, run migrations, seed the SQLite database, and run the backend dev server.
```
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate 
sqlite3 -bail db.sqlite3 "PRAGMA foreign_keys=ON;" ".read seed.sql"
python manage.py runserver
```
You can view OpenAPI spec at http://127.0.0.1:8000/api/docs.

### 2. Frontend
Run the below to install dependencies and run the frontend dev server.
```
cd frontend
npm install
npm run dev
```
You can view the app at http://localhost:5173.

### 3. Git Hooks (Optional)
This project uses git hooks for pre-commit formatting. Run the below command once at the repository root to benefit from them. See https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks to learn more.
```
git config core.hooksPath .githooks
```
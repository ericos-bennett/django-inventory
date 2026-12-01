# django-inventory
Simple inventory page built with Django and React

## Local Setup

### Requirements
- Python `3.15.2`
- SQLite CLI (sqlite3) `3.54.1`

### 1. Backend
Run the below to create a virtual environment, install dependencies, run migrations, seed the SQLite database, and run the dev server.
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

### 2. Git Hooks (Optional)
This project uses git hooks for pre-commit formatting. Run the below command once at the repository root to benefit from them. See https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks to learn more.
```
git config core.hooksPath .githooks
```
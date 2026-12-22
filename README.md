cd E:\Personal_budget_tracker
@"
# Expense Tracker & Splitter

A full-stack personal budget tracker with category dropdowns, built with HTML/CSS/JavaScript on the frontend and Python (Flask + SQLite) on the backend.

## Project Structure
- `frontend/` — `index.html`, `style.css`, `script.js`
- `backend/` — `app.py` (REST API + SQLite)

## Run Locally

### 1. Start Backend
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install flask flask-cors
python app.py

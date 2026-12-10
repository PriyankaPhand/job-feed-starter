# Job Feed Starter

This repository contains a Python-based job feed application developed as part of the job-feed-starter hiring task.

A small Python job feed that cleans and processes `data/jobs.json` (325 fictional job posts) into a fresher-focused feed.

## Features

- Fresher job filtering.
- City-based filtering.
- Keyword-based job search.
- Case-insensitive city normalization and duplicate cleaning.
- Flask REST API returning JSON.
- Mobile-first frontend for browsing jobs.

## Project Setup

Install dependencies:

```bash
pip install -r requirements.txt
```

Run tests:

```bash
python -m pytest -v
```

Run the application:

```bash
python app.py
```

Open the frontend:

```text
http://127.0.0.1:5000/search
```

API endpoint:

```text
GET /jobs?city=Pune&q=analyst
```

See `ISSUE.md` for the original task requirements and `NOTES.md` for implementation notes.
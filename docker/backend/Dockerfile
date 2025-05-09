FROM python:3.12-slim

# Install OS libs needed for Flask + psycopg etc.
RUN apt-get update && apt-get install -y build-essential libpq-dev \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /code

# 1️⃣ install Python deps first (keeps Docker cache warm)
COPY backend/requirements.txt /code/
RUN pip install --no-cache-dir -r requirements.txt

# 2️⃣ now copy your source
COPY backend/ /code

# 3️⃣ non‑root user (optional but recommended)
RUN useradd -ms /bin/bash appuser
USER appuser

EXPOSE 8000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8000", "app.wsgi:app"]

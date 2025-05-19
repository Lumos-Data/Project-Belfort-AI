# docker/backend/Dockerfile
FROM python:3.12-slim

# install OS deps for psycopg2, etc.
RUN apt-get update && apt-get install -y build-essential libpq-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /code

# install Python deps
COPY backend/requirements.txt /code/
RUN pip install --no-cache-dir -r requirements.txt

# copy your app
COPY backend/ /code
COPY .env.root /code/.env.root


# non-root user (optional)
RUN useradd -ms /bin/bash appuser
USER appuser

EXPOSE 8000

# launch Flask
CMD ["python", "app.py"]





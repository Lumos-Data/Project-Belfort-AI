# docker/agent-layer/Dockerfile
FROM python:3.12-slim

# Install OS dependencies if needed
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy requirements and install
COPY agent-layer/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
RUN pip install flask_cors

# Copy application code
COPY agent-layer/ ./

# Create non-root user
RUN useradd -ms /bin/bash appuser
USER appuser

EXPOSE 8888

# Launch the Flask-based agent API
CMD ["python", "app.py"]
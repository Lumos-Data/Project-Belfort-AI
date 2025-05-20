FROM python:3.11-slim

# Install any system dependencies (optional, add if needed)
# RUN apt-get update && apt-get install -y build-essential && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /code

# Copy and install Python dependencies
COPY agent-layer/requirements.txt /code/
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY agent-layer/ /code

# Optional: run as non-root user
RUN useradd -ms /bin/bash appuser
USER appuser

EXPOSE 8888

# Start the agent
CMD ["python", "app.py"]

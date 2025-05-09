FROM python:3.12-slim

RUN apt-get update && apt-get install -y build-essential libpq-dev \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /code

# ✅ Reference actual paths relative to build context (project root)
COPY mock/requirements.txt /code/
RUN pip install --no-cache-dir -r requirements.txt

COPY mock/ /code/

RUN useradd -ms /bin/bash appuser
USER appuser

EXPOSE 8000

# ✅ Make sure this path exists in container
CMD ["python", "app.py"]

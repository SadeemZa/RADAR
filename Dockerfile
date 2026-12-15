FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /service
COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt
COPY backend/app ./backend/app

WORKDIR /service/backend
EXPOSE 8000
CMD ["sh", "-c", "python -m app.create_tables && uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]

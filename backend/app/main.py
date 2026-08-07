from fastapi import FastAPI

app = FastAPI(
    title="NexaIntel AI API",
    description="AI-Powered Product Intelligence for Industrial Commerce",
    version="1.0.0",
)


@app.get("/")
def root():
    return {
        "message": "Welcome to NexaIntel AI Backend!",
        "status": "running",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
    }
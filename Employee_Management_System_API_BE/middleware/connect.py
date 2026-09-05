import os 

DEFAULT_FRONTEND_ORIGINS = (
    "http://localhost:3000",  # Create React App
    "http://localhost:5173",  # Vite
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
)
def get_allowed_origins() -> list[str]:
    """Return the React frontend origins permitted to call this API.

    Set ``FRONTEND_ORIGINS`` in `.env` to a comma-separated list when the
    frontend is deployed, for example: ``https://app.example.com``.
    """
    configured_origins = os.getenv("FRONTEND_ORIGINS", "")
    origins = [
        origin.strip().rstrip("/")
        for origin in configured_origins.split(",")
        if origin.strip()
    ]
    return origins or list(DEFAULT_FRONTEND_ORIGINS)

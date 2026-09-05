"""Compatibility import for the consolidated authentication router.

Authentication endpoints are implemented in :mod:`routes.auth`. Keeping this
module lets existing imports of ``routes.login.router`` continue to work without
registering a second, conflicting ``/auth/register`` endpoint.
"""

from routes.auth import router

__all__ = ["router"]

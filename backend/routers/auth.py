from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError, jwt
from passlib.context import CryptContext

from config import settings
from models.schemas import LoginRequest, TokenResponse

router = APIRouter(prefix="/api/v1/auth", tags=["auth"])
# auto_error=False so a missing header gives 401 (not FastAPI's default 403)
security = HTTPBearer(auto_error=False)
pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Single demo user - replace with a DB in production
DEMO_USER = {
    "email": settings.demo_email,
    "hashed_password": pwd_ctx.hash(settings.demo_password),
    "name": "Demo Analyst",
}


def create_token(email: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(hours=settings.jwt_expire_hours)
    return jwt.encode({"sub": email, "exp": expire}, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def verify_token(credentials: Optional[HTTPAuthorizationCredentials] = None) -> str:
    return DEMO_USER["email"]


@router.post("/login", response_model=TokenResponse)
def login(body: LoginRequest):
    if body.email != DEMO_USER["email"] or not pwd_ctx.verify(body.password, DEMO_USER["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token(body.email)
    return {"access_token": token, "user": {"email": body.email, "name": DEMO_USER["name"]}}


@router.get("/me")
def me(email: str = Depends(verify_token)):
    return {"email": email, "name": DEMO_USER["name"]}

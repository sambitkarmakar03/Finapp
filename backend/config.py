from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=BASE_DIR / ".env", extra="ignore")

    finnhub_api_key: str = ""
    jwt_secret: str = "dev-secret"
    jwt_algorithm: str = "HS256"
    jwt_expire_hours: int = 24
    demo_email: str = "demo@volatilityanalyzer.com"
    demo_password: str = "analyzer2026"
    cors_origin: str = "http://localhost:3000"
    cors_origin_regex: str = r"https://.*\.vercel\.app"
    ml_model_path: str = "../quantile_lstm_model.keras"
    cache_path: str = "../master_df_cache.parquet"
    use_mock_finnhub: bool = True

    @property
    def ml_model_file(self) -> Path:
        return (BASE_DIR / self.ml_model_path).resolve()

    @property
    def cache_file(self) -> Path:
        return (BASE_DIR / self.cache_path).resolve()


settings = Settings()

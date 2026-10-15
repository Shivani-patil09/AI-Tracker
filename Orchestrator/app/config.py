from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    calendar_service_url: str
    mongodb_uri: str
    database_name: str
    gemini_api_key: str

    class Config:
        env_file = ".env"


settings = Settings()
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    calendar_service_url: str
    mongodb_uri: str
    database_name: str

    class Config:
        env_file = ".env"


settings = Settings()
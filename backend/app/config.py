"""Configuracion central del backend.

Lee las variables de entorno (y opcionalmente el archivo .env) para que
las credenciales de la base de datos y los origenes permitidos de CORS
NO esten escritos dentro del codigo Python.
"""
from dataclasses import field

# ============================================================
# CONFIGURACION GENERAL
# Settings es una clase de pydantic-settings: lee variables de
# entorno y las convierte en atributos tipados de Python.
# Si existe un archivo .env en la carpeta desde la que se ejecuta
# el backend, tambien lo lee.
# ============================================================
from pydantic_settings import BaseSettings, SettingsConfigDict

"""Al heredar de la clase BaseSettings, le permite
    a la clase leer el sistema
    -Si existe un archivo .env o variables de entorno en la maquina
    Pydantic las busca y las valida gracias a esto
    """

class Settings(BaseSettings):
    """Variables de configuracion del backend."""

    # Se buscan tambien en un archivo .env (que NO se sube a git)
    #
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    # URL de conexion a MySQL/MariaDB (XAMPP).
    # NUEVO: antes esta misma cadena estaba escrita directamente en
    # database/conexion.py (host, user, password, database).
    # Ahora se lee de variables de entorno; este valor es solo el
    # que se usa si la variable no esta definida en ninguna parte.
    DATABASE_URL: str = field() #"mysql+mysqlconnector://root@localhost:3306/crud_practicas"

    # Origenes permitidos para el frontend (separados por coma).
    # NUEVO: reemplaza el allow_origins=["*"] / lista fija que estaba
    # escrita a mano en main.py. En produccion solo hay que cambiar
    # esta variable de entorno, sin tocar codigo.
    FRONTEND_ORIGINS: str = field()

    @property
    def origenes_cors(self) -> list[str]:
        """Convierte la cadena FRONTEND_ORIGINS en una lista de origenes.

        Ejemplo: "http://localhost:5000,http://localhost:8123"
                 -> ["http://localhost:5000", "http://localhost:8123"]
        """
        return [origen.strip() for origen in self.FRONTEND_ORIGINS.split(",") if origen.strip()]


# Instancia unica que importara el resto del backend
settings = Settings()
print(">>> URL cargada actualmente:", settings.DATABASE_URL)
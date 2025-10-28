class Config:
    DB_HOST = 'localhost'          # MySQL Host
    DB_USER = 'root'               # MySQL User
    DB_PASSWORD = 'varchast'  # MySQL Password
    DB_NAME = 'smartsercurity_robot'  # Database name
    SQLALCHEMY_DATABASE_URI = f"mysql+mysqlconnector://{DB_USER}:{DB_PASSWORD}@{DB_HOST}/{DB_NAME}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = 'your_secret_key'

import mysql.connector
from flask import current_app, g

def get_db_connection():
    """
    Get a MySQL database connection using mysql-connector.
    """
    if 'db_connection' not in g:
        # Create a new database connection and store it in Flask's global context
        g.db_connection = mysql.connector.connect(
            host=current_app.config['DB_HOST'],
            user=current_app.config['DB_USER'],
            password=current_app.config['DB_PASSWORD'],
            database=current_app.config['DB_NAME']
        )
    return g.db_connection

def close_db_connection():
    """
    Close the database connection if it exists in the Flask app context.
    """
    db_connection = g.pop('db_connection', None)
    if db_connection is not None:
        db_connection.close()

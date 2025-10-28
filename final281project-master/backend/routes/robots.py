from flask import Blueprint, jsonify, request
from db.db_connector import get_db_connection

robots_blueprint = Blueprint('robots', __name__)

@robots_blueprint.route('/', methods=['GET'])
def get_robots():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM Robots")
    robots = cursor.fetchall()
    cursor.close()

    return jsonify(robots)

@robots_blueprint.route('/', methods=['POST'])
def create_robot():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO Robots (name, battery_level, status)
    VALUES (%s, %s, %s)
    """
    cursor.execute(query, (data['name'], data.get('battery_level', 100), data.get('status', 'inactive')))
    conn.commit()
    cursor.close()

    return jsonify({"message": "Robot created"}), 201

from flask import Blueprint, request, jsonify
from db.db_connector import get_db_connection

robot_bp = Blueprint('robot_bp', __name__)

# Add Robot State
@robot_bp.route('/robot-state', methods=['POST'])
def add_robot_state():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()

    query = """INSERT INTO RobotState (current_location, current_speed, current_state, battery_level, user_id)
               VALUES (%s, %s, %s, %s, %s)"""
    try:
        cursor.execute(query, (
            data['currentLocation'], data['currentSpeed'], data['currentState'], 
            data['batteryLevel'], data['userId']
        ))
        conn.commit()
        return jsonify({"message": "Robot state added successfully!"}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# Fetch Robot State
@robot_bp.route('/robot-state/<int:robot_id>', methods=['GET'])
def get_robot_state(robot_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM RobotState WHERE robot_id = %s"
    cursor.execute(query, (robot_id,))
    robot_state = cursor.fetchone()
    cursor.close()
    conn.close()

    if robot_state:
        return jsonify(robot_state)
    else:
        return jsonify({"message": "Robot not found!"}), 404

from flask import Blueprint, request, jsonify
from db.db_connector import get_db_connection

schedule_bp = Blueprint('schedule_bp', __name__)

# Add a new schedule
@schedule_bp.route('/add', methods=['POST'])
def create_schedule():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()

    # Updated query to match your table structure
    query = """
    INSERT INTO Schedules (robotId, startTime, endTime, startDestination, endDestination, pathCoordinates, activeSchedules, scheduleFrequency)
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
    """
    try:
        cursor.execute(query, (
            data['robotId'],  # Robot ID
            data['startTime'],  # Start Time
            data['endTime'],  # End Time
            data['startDestination'],  # Start Destination
            data['endDestination'],  # End Destination
            data.get('pathCoordinates', ''),  # Optional Path Coordinates
            data.get('activeSchedules', True),  # Default to TRUE
            data['scheduleFrequency'],  # 'daily', 'weekly', 'monthly'
        ))
        conn.commit()
        return jsonify({"message": "Schedule created successfully!"}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# Fetch schedules for a specific robot
@schedule_bp.route('/<int:robotId>', methods=['GET'])
def get_robot_schedules(robotId):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM Schedules WHERE robotId = %s"
    cursor.execute(query, (robotId,))
    schedules = cursor.fetchall()
    cursor.close()
    conn.close()

    if schedules:
        return jsonify(schedules)
    else:
        return jsonify({"message": "No schedules found for this robot"}), 404

# Fetch all schedules
@schedule_bp.route('/', methods=['GET'])
def get_all_schedules():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM Schedules"
    cursor.execute(query)
    schedules = cursor.fetchall()
    cursor.close()
    conn.close()

    return jsonify(schedules)

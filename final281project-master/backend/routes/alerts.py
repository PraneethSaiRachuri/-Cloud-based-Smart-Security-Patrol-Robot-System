from flask import Blueprint, jsonify, request
from db.db_connector import get_db_connection

alerts_blueprint = Blueprint('alerts', __name__)

@alerts_blueprint.route('/alerts/', methods=['GET'])
def get_alerts():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM Alerts")
    alerts = cursor.fetchall()
    cursor.close()

    return jsonify(alerts)

@alerts_blueprint.route('/alerts/', methods=['POST'])
def create_alert():
    data = request.get_json()
    conn = get_db_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO Alerts (robot_id, alert_type, message)
    VALUES (%s, %s, %s)
    """
    try:
        cursor.execute(query, (data['robot_id'], data['alert_type'], data['message']))
        conn.commit()
        return jsonify({"message": "Alert created"}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

@alerts_blueprint.route('/alerts/<int:alert_id>', methods=['DELETE'])
def delete_alert(alert_id):
    conn = get_db_connection()
    cursor = conn.cursor()

    query = "DELETE FROM Alerts WHERE alert_id = %s"
    cursor.execute(query, (alert_id,))
    conn.commit()
    return jsonify({"message": f"Alert with ID {alert_id} deleted successfully"}), 200

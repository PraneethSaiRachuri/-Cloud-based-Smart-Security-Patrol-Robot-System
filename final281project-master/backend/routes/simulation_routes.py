from flask import Blueprint, request, jsonify
from db.db_connector import get_db_connection

simulation_bp = Blueprint('simulation_bp', __name__)

# Create a new simulation
@simulation_bp.route('/create', methods=['POST'])
def create_simulation():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()

    query = """INSERT INTO Simulations (
                   robotId, scheduleId, simulationStartTime, robotBehavior, 
                   environmentConfig, simulationParameters
               ) VALUES (%s, %s, %s, %s, %s, %s)"""
    try:
        cursor.execute(query, (
            data['robotId'], data['scheduleId'], data['simulationStartTime'], 
            data['robotBehavior'], data['environmentConfig'], data['simulationParameters']
        ))
        conn.commit()
        return jsonify({"message": "Simulation created successfully!"}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# Get simulation details
@simulation_bp.route('/<int:simulation_id>', methods=['GET'])
def get_simulation(simulation_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM Simulations WHERE simulationId = %s"
    cursor.execute(query, (simulation_id,))
    simulation = cursor.fetchone()
    cursor.close()
    conn.close()

    if simulation:
        return jsonify(simulation)
    else:
        return jsonify({"message": "Simulation not found!"}), 404

# Get all simulations
@simulation_bp.route('/', methods=['GET'])
def get_all_simulations():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM Simulations"
    try:
        cursor.execute(query)
        simulations = cursor.fetchall()
        return jsonify(simulations), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

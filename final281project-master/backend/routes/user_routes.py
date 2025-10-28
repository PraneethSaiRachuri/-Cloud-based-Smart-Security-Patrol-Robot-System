from flask import Blueprint, request, jsonify
from db.db_connector import get_db_connection
import bcrypt

user_bp = Blueprint('user_bp', __name__)

# 1️⃣ **Create a new user**
@user_bp.route('/create', methods=['POST'])
def create_user():
    print("Request reached create_user endpoint.")
    data = request.json

    # Input validation
    if not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({"message": "Missing required fields"}), 400

    username = data['username']
    email = data['email']
    password_hash = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
    phone_number = data.get('phone_number')
    role = data.get('role', 'Admin')

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = """INSERT INTO users (username, email, password_hash, phone_number, role) 
                   VALUES (%s, %s, %s, %s, %s)"""
        cursor.execute(query, (username, email, password_hash, phone_number, role))
        conn.commit()
    finally:
        cursor.close()
        conn.close()

    return jsonify({"message": "User created successfully!"}), 201


# 2️⃣ **Get a single user's details by user_id**
@user_bp.route('/<int:user_id>', methods=['GET'])
def get_user(user_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    query = "SELECT user_id, username, email, phone_number, role, created_at FROM users WHERE user_id = %s"
    cursor.execute(query, (user_id,))
    user = cursor.fetchone()
    conn.close()

    if user:
        return jsonify(user)
    else:
        return jsonify({"message": "User not found!"}), 404


# 3️⃣ **Get all users**
@user_bp.route('/', methods=['GET'])
def get_all_users():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM users")
        users = cursor.fetchall()
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

    return jsonify(users)


# 4️⃣ **Update user role**
@user_bp.route('/<int:user_id>', methods=['PUT'])
def update_user_role(user_id):
    data = request.json
    new_role = data.get('role')

    if new_role not in ['Admin', 'Manager']:
        return jsonify({"message": "Invalid role specified"}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "UPDATE users SET role = %s WHERE user_id = %s"
        cursor.execute(query, (new_role, user_id))
        conn.commit()
    finally:
        cursor.close()
        conn.close()

    return jsonify({"message": "User role updated successfully"})


# 5️⃣ **Delete a user**
@user_bp.route('/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "DELETE FROM users WHERE user_id = %s"
        cursor.execute(query, (user_id,))
        conn.commit()
    finally:
        cursor.close()
        conn.close()

    return jsonify({"message": "User deleted successfully"})


# 6️⃣ **Login user**
@user_bp.route('/login', methods=['POST'])
def login_user():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"message": "Missing email or password"}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        query = "SELECT * FROM users WHERE email = %s"
        cursor.execute(query, (email,))
        user = cursor.fetchone()
    finally:
        cursor.close()
        conn.close()

    if user and bcrypt.checkpw(password.encode('utf-8'), user['password_hash'].encode('utf-8')):
        return jsonify({
            "message": "Login successful!",
            "user": {
                "user_id": user['user_id'],
                "username": user['username'],
                "email": user['email'],
                "role": user['role'],
                "created_at": user['created_at']
            }
        }), 200
    else:
        return jsonify({"message": "Invalid email or password"}), 401

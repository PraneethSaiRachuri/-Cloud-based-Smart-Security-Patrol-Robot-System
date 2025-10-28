from flask import Flask, send_from_directory, jsonify, request
from flask_cors import CORS
from db.db_connector import close_db_connection
from routes.user_routes import user_bp
from routes.robot_routes import robot_bp
from routes.schedule_routes import schedule_bp
from routes.simulation_routes import simulation_bp
from routes.alerts import alerts_blueprint
from routes.robots import robots_blueprint
import os  # To correctly locate the static folder

def create_app():
    """Factory function to create and configure the Flask app."""
    app = Flask(__name__, static_folder=os.path.join(os.getcwd(), "flask-react-frontend/build"), static_url_path="")

    # Enable CORS for specific origins (React frontend)
    CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "https://yourdomain.com"]}})

    # Load configuration from config file
    app.config.from_object('config.Config')

    # Register teardown logic for database connections
    @app.teardown_appcontext
    def teardown_db_connection(exception):
        """Close the database connection after each request."""
        try:
            close_db_connection()
        except Exception as e:
            print(f"Error closing DB connection: {e}")

    # Register routes (blueprints)
    app.register_blueprint(user_bp, url_prefix='/api/users')  # User-related routes
    app.register_blueprint(robot_bp, url_prefix='/api/robot-state')  # Robot state management
    app.register_blueprint(schedule_bp, url_prefix='/api/schedules')
    app.register_blueprint(simulation_bp, url_prefix='/api/simulations')
    app.register_blueprint(alerts_blueprint, url_prefix='/api/alerts')
    app.register_blueprint(robots_blueprint, url_prefix='/api/robots')  # Robot entity management

    # Serve React Frontend (default route)
    @app.route("/", defaults={"path": ""})
    @app.route("/<path:path>")
    def serve_react_static_files(path):
        """Serve the React frontend for all paths."""
        if path != "" and path.startswith("static"):
            return send_from_directory(app.static_folder, path)
        return send_from_directory(app.static_folder, "index.html")

    # Handle 404 errors by serving React frontend (React Router support)
    @app.errorhandler(404)
    def not_found(e):
        """Serve the React index.html for any 404 error that is not a static file."""
        print(f"404 Error: {request.method} {request.url} - {e}")
        return jsonify({"error": "Route not found"}), 404

    # Handle 405 Method Not Allowed errors
    @app.errorhandler(405)
    def method_not_allowed_error(e):
        """Handle method not allowed errors."""
        print(f"405 Error: {request.method} {request.url} - {e}")
        return jsonify({"error": "Method not allowed"}), 405

    # Handle 500 Internal Server Errors
    @app.errorhandler(500)
    def internal_error(e):
        """Handle internal server errors."""
        print(f"500 Error: {request.method} {request.url} - {e}")
        return jsonify({"error": "Internal server error"}), 500

    # Debugging Route to List All Registered Routes
    @app.route('/list_routes', methods=['GET'])
    def list_routes():
        """List all routes registered in Flask."""
        routes = []
        for rule in app.url_map.iter_rules():
            methods = ', '.join(rule.methods)
            routes.append(f"{rule.endpoint}: {rule.rule} [{methods}]")
        return jsonify(routes)

    return app


# The entry point for the Flask application
if __name__ == '__main__':
    app = create_app()
    app.run(debug=True)

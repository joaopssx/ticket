import os
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from src.database import Database

# Determine the absolute path to the frontend/src directory
current_dir = os.path.dirname(os.path.abspath(__file__))
frontend_dir = os.path.abspath(os.path.join(current_dir, "../../frontend/src"))

app = Flask(__name__, static_folder=frontend_dir, static_url_path='')
CORS(app)

db = Database()

@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/tickets', methods=['GET'])
def get_tickets():
    tickets = db.get_all()
    return jsonify([t.to_dict() for t in tickets])

@app.route('/api/tickets', methods=['POST'])
def create_ticket():
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400
        
    ticket = db.create(
        title=data.get("title"),
        description=data.get("description"),
        status=data.get("status", "open")
    )
    return jsonify(ticket.to_dict()), 201

@app.route('/api/tickets/<int:ticket_id>', methods=['PUT'])
def update_ticket(ticket_id):
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400
        
    ticket = db.update(ticket_id, **data)
    if ticket:
        return jsonify(ticket.to_dict())
    return jsonify({"error": "Ticket not found"}), 404

@app.route('/api/tickets/<int:ticket_id>', methods=['DELETE'])
def delete_ticket(ticket_id):
    if db.delete(ticket_id):
        return jsonify({"message": "Deleted"})
    return jsonify({"error": "Ticket not found"}), 404

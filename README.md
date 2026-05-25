# Ticket Management System

A simple ticketing system built with a vanilla Python backend and standard web frontend (HTML, CSS, JS).

## Project Structure

- `backend/`: Python backend using the built-in `http.server`.
  - `main.py`: Application entry point.
  - `src/`: Core logic (database interface, routing, HTTP server).
  - `data/`: JSON storage for tickets (auto-generated).
- `frontend/`: Static assets (HTML, CSS, JS) served by the backend.

## Requirements

- Python 3.8+
- No external dependencies required.

## Running the Server

1. Navigate to the `backend` directory.
2. Run `main.py`:
   ```bash
   python main.py
   ```
   Or optionally specify a port (default is 8000):
   ```bash
   python main.py 8080
   ```
3. Open your browser and go to `http://localhost:8000`.

## API Endpoints

- `GET /api/tickets`: List all tickets.
- `POST /api/tickets`: Create a new ticket.
- `PUT /api/tickets/:id`: Update ticket status or details.
- `DELETE /api/tickets/:id`: Remove a ticket.

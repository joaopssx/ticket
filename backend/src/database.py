import json
import os
from src.models import Ticket

class Database:
    def __init__(self, filepath=None):
        if filepath is None:
            current_dir = os.path.dirname(os.path.abspath(__file__))
            filepath = os.path.abspath(os.path.join(current_dir, "../../data/tickets.json"))
        self.filepath = filepath
        self._ensure_file_exists()

    def _ensure_file_exists(self):
        os.makedirs(os.path.dirname(self.filepath), exist_ok=True)
        if not os.path.exists(self.filepath):
            with open(self.filepath, "w", encoding="utf-8") as f:
                json.dump([], f)

    def _load(self):
        with open(self.filepath, "r", encoding="utf-8") as f:
            return json.load(f)

    def _save(self, data):
        with open(self.filepath, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=4)

    def get_all(self):
        return [Ticket.from_dict(t) for t in self._load()]

    def get_by_id(self, ticket_id):
        for ticket in self.get_all():
            if ticket.id == ticket_id:
                return ticket
        return None

    def create(self, title, description, status="open"):
        tickets = self.get_all()
        new_id = max([t.id for t in tickets], default=0) + 1
        
        ticket = Ticket(id=new_id, title=title, description=description, status=status)
        tickets.append(ticket)
        
        self._save([t.to_dict() for t in tickets])
        return ticket

    def update(self, ticket_id, **kwargs):
        tickets = self.get_all()
        for i, ticket in enumerate(tickets):
            if ticket.id == ticket_id:
                if "status" in kwargs and kwargs["status"]:
                    ticket.status = kwargs["status"]
                if "title" in kwargs and kwargs["title"]:
                    ticket.title = kwargs["title"]
                if "description" in kwargs and kwargs["description"]:
                    ticket.description = kwargs["description"]
                
                tickets[i] = ticket
                self._save([t.to_dict() for t in tickets])
                return ticket
        return None

    def delete(self, ticket_id):
        tickets = self.get_all()
        filtered = [t for t in tickets if t.id != ticket_id]
        
        if len(filtered) == len(tickets):
            return False
            
        self._save([t.to_dict() for t in filtered])
        return True

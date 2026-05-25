// Requisições HTTP e Configuração da API
const API_BASE_URL = 'http://localhost:8000/api';

class TicketAPI {
    static async getAllTickets() {
        try {
            const response = await fetch(`${API_BASE_URL}/tickets`);
            if (!response.ok) throw new Error('Erro ao carregar tickets');
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static async createTicket(titulo, descricao) {
        try {
            const response = await fetch(`${API_BASE_URL}/tickets`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title: titulo, description: descricao })
            });
            if (!response.ok) throw new Error('Erro ao criar ticket');
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static async updateTicket(id, status) {
        try {
            const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status })
            });
            if (!response.ok) throw new Error('Erro ao atualizar ticket');
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static async deleteTicket(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Erro ao deletar ticket');
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }
}
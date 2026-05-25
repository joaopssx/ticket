// App principal// App principal
class TicketApp {
    constructor() {
        this.ticketsList = document.getElementById('ticketsList');
        this.form = document.getElementById('ticketForm');
        this.init();
    }

    init() {
        // Carregar tickets ao iniciar
        this.loadTickets();
        
        // Configurar event listeners
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Delegar eventos para os cards (já que são dinâmicos)
        this.ticketsList.addEventListener('change', (e) => {
            if (e.target.classList.contains('status-select')) {
                this.handleStatusChange(e.target.dataset.id, e.target.value);
            }
        });
        
        this.ticketsList.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-delete')) {
                this.handleDelete(e.target.dataset.id);
            }
        });
    }

    async loadTickets() {
        TicketComponents.showLoading(this.ticketsList);
        
        try {
            const tickets = await TicketAPI.getAllTickets();
            this.renderTickets(tickets);
        } catch (error) {
            TicketComponents.showError(this.ticketsList, error.message);
        }
    }

    renderTickets(tickets) {
        if (tickets.length === 0) {
            TicketComponents.showEmpty(this.ticketsList);
            return;
        }

        this.ticketsList.innerHTML = '';
        tickets.forEach(ticket => {
            const card = TicketComponents.createTicketCard(ticket);
            this.ticketsList.appendChild(card);
        });
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const titulo = document.getElementById('titulo').value;
        const descricao = document.getElementById('descricao').value;
        
        try {
            await TicketAPI.createTicket(titulo, descricao);
            this.form.reset();
            await this.loadTickets();
        } catch (error) {
            alert('Erro ao criar ticket: ' + error.message);
        }
    }

    async handleStatusChange(id, status) {
        try {
            await TicketAPI.updateTicket(parseInt(id), status);
            await this.loadTickets();
        } catch (error) {
            alert('Erro ao atualizar status: ' + error.message);
        }
    }

    async handleDelete(id) {
        if (confirm('Tem certeza que deseja deletar este ticket?')) {
            try {
                await TicketAPI.deleteTicket(parseInt(id));
                await this.loadTickets();
            } catch (error) {
                alert('Erro ao deletar ticket: ' + error.message);
            }
        }
    }
}

// Iniciar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new TicketApp();
});
// Componentes UI
class TicketComponents {
    static showLoading(container) {
        container.innerHTML = '<p class="loading">Carregando tickets...</p>';
    }

    static showError(container, message) {
        container.innerHTML = `<p class="error" style="color: red;">Erro: ${message}</p>`;
    }

    static showEmpty(container) {
        container.innerHTML = '<p class="empty">Nenhum ticket encontrado. Crie um novo acima!</p>';
    }

    static createTicketCard(ticket) {
        const card = document.createElement('div');
        card.className = `ticket-card status-${ticket.status}`;
        
        card.innerHTML = `
            <div class="ticket-header">
                <h3>${ticket.title || 'Sem título'}</h3>
            </div>
            <p class="ticket-description">${ticket.description || 'Sem descrição'}</p>
            <div class="ticket-footer">
                <select class="status-select" data-id="${ticket.id}">
                    <option value="open" ${ticket.status === 'open' ? 'selected' : ''}>Aberto</option>
                    <option value="in_progress" ${ticket.status === 'in_progress' ? 'selected' : ''}>Em Andamento</option>
                    <option value="closed" ${ticket.status === 'closed' ? 'selected' : ''}>Fechado</option>
                </select>
                <button class="btn-delete" data-id="${ticket.id}">Deletar</button>
            </div>
        `;
        return card;
    }
}
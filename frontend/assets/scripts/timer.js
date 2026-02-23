document.addEventListener('DOMContentLoaded', () => {
    getVoteAdd();
});

async function getVoteAdd() {
    try {
        const response = await fetch('http://localhost:3000/api/v1/vote');

        if (!response.ok) {
            throw new Error('Erro ao buscar voto!');
        }

        const vote = await response.json();
        if (!vote?.createdAt) return;
        
        startCountdown(vote.createdAt);

    } catch (error) {
        console.error('Erro ao carregar o voto realizado:', error);
    }
}

function startCountdown(createdAt) {
    const timerElement = document.querySelector('.timer');
    if (!timerElement) return;

    const createdDate = new Date(createdAt);

    // Soma 2 horas
    const endTime = createdDate.getTime() + (2 * 60 * 60 * 1000);

    const interval = setInterval(() => {
        const remaining = endTime - Date.now();

        if (remaining <= 0) {
            clearInterval(interval);
            timerElement.textContent = '00:00:00';
            return;
        }

        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

        timerElement.textContent =
            `${String(hours).padStart(2, '0')}:` +
            `${String(minutes).padStart(2, '0')}:` +
            `${String(seconds).padStart(2, '0')}`;

    }, 1000);
}
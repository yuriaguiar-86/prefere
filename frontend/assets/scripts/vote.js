const timeForShow = 5000;
const apiUrl = 'http://localhost:3000/api/v1/';

const optionFirst = document.querySelector('.option-first');
const optionSecond = document.querySelector('.option-second');
const messageSuccess = document.querySelector('.message-success');
const countSpan = document.querySelector('.countVotes');

// Efetua a votação
optionFirst.addEventListener('click', () => addVote('1'));
optionSecond.addEventListener('click', () => addVote('2'));

async function addVote(optionData) {
    try {
        const response = await fetch(apiUrl + 'votes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ option: optionData })
        })
        .catch((error) => {
            console.error('Erro ao enviar o voto:', error);
        });

        if (response.ok) {
            await loadMessageAndVotes();
            await percentageByOptions();
        };
        
    } catch (error) {
        console.error('Erro ao votar:', error);
    }
}

// Carrega a somatória dos votos
async function loadMessageAndVotes() {
    try {
        await fetch(apiUrl + 'votes')
            .then((response) => response.json())
            .then((votes) => {
                const countElement = document.querySelector('.message-success');
                countElement.textContent = `Obrigado por votar, você e mais ${votes.toString().padStart(2, '0')} pessoas votaram!`;

                setTimeout(() => {
                    countElement.textContent = '';
                }, timeForShow);
            })
            .catch((error) => {
                console.error('Erro ao carregar votos:', error);
            });
        
    } catch (error) {
        console.error('Erro ao carregar votos:', error);
    }
}

async function percentageByOptions() {
    try {
        await fetch(apiUrl + 'percentage')
            .then((response) => response.json())
            .then((percentage) => {
                const first = document.querySelector('.percentage-first');
                const second = document.querySelector('.percentage-second');

                first.textContent = `${percentage.first}%`;
                second.textContent = `${percentage.second}%`;
            })
            .catch((error) => {
                console.error('Erro ao carregar votos:', error);
            });
        
    } catch (error) {
        console.error('Erro ao carregar votos:', error);
    }
}
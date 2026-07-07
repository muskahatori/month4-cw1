const API = 'https://catfact.ninja/fact';

const container = document.querySelector('#container');

const renderFact = ({ fact, length }) => {
    container.innerHTML = `
        <div class="box">
            <span class="fact-label">Факт о кошках 🐈</span>
            <p class="fact-text">${fact}</p>
            <span class="fact-len">${length} символов</span>
            <button class="refresh-btn" id="refresh">Новый факт</button>
        </div>
    `;
    document.querySelector('#refresh').addEventListener('click', getFact);
};

const renderState = (message) => {
    container.innerHTML = `
        <div class="box">
            <p class="fact-text">${message}</p>
            <button class="refresh-btn" id="refresh">Повторить</button>
        </div>
    `;
    document.querySelector('#refresh').addEventListener('click', getFact);
};

const getFact = async () => {

    const btn = document.querySelector('#refresh');
    if (btn) {
        btn.disabled = true;
        btn.textContent = 'Загрузка...';
    }

    try {
        const res = await fetch(API);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        renderFact(data);
    } catch (err) {
        console.error(err);
        renderState(`Ошибка загрузки: ${err.message}`);
    }
};

getFact();
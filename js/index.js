const contentCache = new Map();

window.getContent = async url => {
    if (contentCache.has(url)) {
        return contentCache.get(url);
    }

    const promise = fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.text();
        });

    contentCache.set(url, promise);

    try {
        return await promise;
    } catch (error) {
        contentCache.delete(url);
        return `Failed to retrieve content due to error: ${error}`;
    }
};

window.nextState = async (newState = window.data.stateNames[window.data.stateNames.findIndex(state => state.name === window.currentState) + 1]) => {
    window.main.innerHTML = `
        <div class="container text-center">
            <div class="spinner-border mb-5" style="width: 3rem; height: 3rem;" role="status"></div>
        </div>`;
    setTimeout(() => {
        window.currentState = newState.name;
        window.currentStateStatus = newState.status;
        window.states[currentState].makeBody();
        window.updateStatus();
    }, 120)
}

window.addEventListener('error', event => {
    document.querySelectorAll('#errorMessage').forEach(element => {
        element.classList.remove('d-none');
        element.innerText = `There was an ${event.type} :(\n${event.message}\nYou may want to refresh the page`;
    });
});

window.states = {};

window.data = await import('/js/data.js');
const total = window.data.importList.length;
for (let i = 0; i < total; i++) {
    const moduleName = window.data.importList[i];
    window.states[moduleName] = await import(`/js/${moduleName}.js`);
    const percentage = Math.round(((i + 1) / total) * 100);
    document.getElementById('loadingProgress').innerText = `${percentage}%`;
}

window.currentState = '';

window.updateStatus = async () => {
    document.getElementById('statusIntro').classList.remove('status-active');
    document.getElementById('statusProcessing').classList.remove('status-active');
    document.getElementById('statusResults').classList.remove('status-active');
    if (window.currentStateStatus === 'intro') document.getElementById('statusIntro').classList.add('status-active');
    if (window.currentStateStatus === 'processing') document.getElementById('statusProcessing').classList.add('status-active');
    if (window.currentStateStatus === 'results') document.getElementById('statusResults').classList.add('status-active');
}

let defaultContent = await window.getContent('/states/default.html');
document.getElementById('root').innerHTML = defaultContent;
window.main = document.getElementById('main');

window.nextState(window.data.defaultState);

window.updateStatus();

document.addEventListener('click', async event => {
    if (event.target.closest('.next-state')) {
        await window.nextState();
    };
    if (event.target.closest('.last-state')) {
        await window.nextState(window.data.stateNames[window.data.stateNames.findIndex(state => state.name === window.currentState) - 1]);
    };
    if (event.target.closest('.restart-state')) {
        await window.nextState(window.data.stateNames[window.data.stateNames.findIndex(state => state.name === window.currentState)]);
    };
});

document.addEventListener('keydown', async event => {
    if (event.key !== 'Enter') return;
    const candidates = Array.from(document.querySelectorAll('.btn-dark'))
        .filter(btn => btn.offsetParent !== null && !btn.disabled);

    if (candidates.length === 1) {
        event.preventDefault();
        candidates[0].click();
    }
});
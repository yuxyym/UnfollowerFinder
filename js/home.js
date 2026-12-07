export async function makeBody() {
    window.currentState = 'home';
    window.main.innerHTML = await window.getContent('/states/home.html');

    document.getElementById('privacyButton').addEventListener('click', async () => {
        window.nextState({
            name: 'privacy',
            status: 'intro',
        })
    });
}
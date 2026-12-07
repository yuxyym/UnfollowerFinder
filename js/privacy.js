export async function makeBody() {
    window.currentState = 'privacy';
    window.main.innerHTML = await window.getContent('/states/privacy.html');

    document.getElementById('backButton').addEventListener('click', () => {
        window.nextState({
            name: 'home',
            status: 'intro',
        })
    });
}
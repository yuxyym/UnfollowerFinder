export async function makeBody() {
    window.currentState = 'home';
    window.main.innerHTML = await window.getContent('/states/home.html');
}
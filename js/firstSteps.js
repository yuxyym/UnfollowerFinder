export async function makeBody() {
    window.currentState = 'firstSteps';
    window.main.innerHTML = await window.getContent('/states/firstSteps.html');
}
export async function makeBody() {
    window.currentState = 'results';
    window.main.innerHTML = await window.getContent('/states/results.html');

    document.getElementById('unfollowersList').innerHTML = window.unfollowers.map(username => `<p class="col-sm-6 col-lg-4 col-xl-3 m-0 p-0"><input type="checkbox" id="unfollower-${username}"> <label for="unfollower-${username}">@${username} <a class="btn btn-light border border-dark my-3 btn-sm" href="https://www.instagram.com/${username}/" target="_blank" rel="noopener noreferrer">Profile</a></label></p>`).join('');

    document.getElementById('startAgain').addEventListener('click', () => {
        window.nextState({
            name: 'home',
            status: 'intro',
        });
    });
}
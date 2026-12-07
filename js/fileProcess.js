export async function makeBody() {
    window.currentState = 'fileProcess';
    window.main.innerHTML = await window.getContent('/states/fileProcess.html');
    
    const parser = new DOMParser();
    const fileProcessStatus = document.getElementById('fileProcessStatus');

    fileProcessStatus.textContent = 'Parsing your file...';
    const zip = await JSZip.loadAsync(window.uploadedFile);
    
    fileProcessStatus.textContent = 'Parsing your followers...';
    const followersFile = zip.file('connections/followers_and_following/followers_1.html') || zip.file('connections/followers_and_following/followers_1.json');
    if (!followersFile) return fileProcessStatus.textContent = 'The uploaded file does not contain the expected data. Please ensure you are uploading the correct file, and then refresh the page to try again.';
    const followersFileContent = await followersFile.async('string');
    const followersFormat = followersFile.name.endsWith('.html') ? 'html' : 'json';
    
    fileProcessStatus.textContent = 'Processing your followers into a computer friendly format...';
    if (followersFormat === 'json') {
        const followersData = JSON.parse(followersFileContent);
        window.followers = followersData.map(follower => follower.string_list_data[0].value);
    } else if (followersFormat === 'html') {
        const followersDocument = parser.parseFromString(followersFileContent, 'text/html');
        let links = [...followersDocument.querySelectorAll("a")];
        window.followers = [...new Set(links.map(link => link.textContent))];
    }
    
    fileProcessStatus.textContent = 'Parsing your following...';
    const followingFile = zip.file('connections/followers_and_following/following.html') || zip.file('connections/followers_and_following/following.json');
    const followingFileContent = await followingFile.async('string');
    
    fileProcessStatus.textContent = 'Processing your following into a computer friendly format...';
    if (followingFile.name.endsWith('.json')) {
        const followingData = JSON.parse(followingFileContent).relationships_following;
        window.following = followingData.map(item => item.title);
    } else {
        const followingDocument = parser.parseFromString(followingFileContent, 'text/html');
        let h2Tags = [...followingDocument.querySelectorAll("h2")];
        window.following = [...new Set(h2Tags.map(tag => tag.textContent))];
    }

    fileProcessStatus.textContent = 'Finding your unfollowers...';
    window.unfollowers = window.following.filter(user => !window.followers.includes(user));

    fileProcessStatus.textContent = 'Done!';

    window.nextState();
}
export async function makeBody() {
    window.currentState = 'fileUpload';
    window.main.innerHTML = await window.getContent('/states/fileUpload.html');

    document.getElementById('fileUploadPrompt').addEventListener('click', () => {
        document.getElementById('fileUploadHidden').click();
    });

    document.getElementById('fileUploadHidden').addEventListener('change', () => {
        document.getElementById('fileUploadPrompt').innerText = `File Selected: ${document.getElementById('fileUploadHidden').files[0]?.name}`;
    });

    document.getElementById('fileUploadContinue').addEventListener('click', () => {
        if (document.getElementById('fileUploadHidden').files.length === 0) {
            alert('Please select a file to upload.');
            return;
        }
        window.uploadedFile = document.getElementById('fileUploadHidden').files[0];
        window.nextState();
    });
}
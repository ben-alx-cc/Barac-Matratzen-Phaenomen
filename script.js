document.addEventListener('DOMContentLoaded', () => {
    const commentForm = document.getElementById('comment-form');
    const commentsList = document.getElementById('comments-list');

    // Lade Kommentare aus dem lokalen Speicher
    let comments = JSON.parse(localStorage.getItem('baracComments')) || [];

    function renderComments() {
        commentsList.innerHTML = ''; // Leere die Liste vor dem Rendern
        comments.forEach(comment => {
            const commentItem = document.createElement('div');
            commentItem.classList.add('comment-item');

            const commentMeta = document.createElement('div');
            commentMeta.classList.add('comment-meta');
            commentMeta.innerHTML = `<strong>${comment.name}</strong> <span class="comment-date">${new Date(comment.timestamp).toLocaleString()}</span>`;
            
            const commentText = document.createElement('p');
            commentText.classList.add('comment-text');
            commentText.textContent = comment.text;

            commentItem.appendChild(commentMeta);
            commentItem.appendChild(commentText);

            if (comment.image) {
                const commentImageDiv = document.createElement('div');
                commentImageDiv.classList.add('comment-image');
                const commentImage = document.createElement('img');
                commentImage.src = comment.image;
                commentImage.alt = 'Beobachtung Bild';
                commentImageDiv.appendChild(commentImage);
                commentItem.appendChild(commentImageDiv);
            }
            commentsList.appendChild(commentItem);
        });
    }

    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('comment-name').value;
        const text = document.getElementById('comment-text').value;
        const imageFile = document.getElementById('comment-image').files[0];
        const timestamp = new Date().toISOString();
        let imageUrl = null;

        if (imageFile) {
            const reader = new FileReader();
            reader.onload = (event) => {
                imageUrl = event.target.result;
                addComment(name, text, imageUrl, timestamp);
            };
            reader.readAsDataURL(imageFile);
        } else {
            addComment(name, text, imageUrl, timestamp);
        }
    });

    function addComment(name, text, imageUrl, timestamp) {
        const newComment = {
            name,
            text,
            image: imageUrl,
            timestamp
        };
        comments.unshift(newComment); // Füge den neuen Kommentar am Anfang hinzu
        localStorage.setItem('baracComments', JSON.stringify(comments));
        renderComments();

        // Formular zurücksetzen
        commentForm.reset();
    }

    renderComments(); // Initial rendern, wenn die Seite geladen wird

    // Modal Funktionalität
    console.log('DOM Content Loaded. Initializing modal functionality.');
    const infoButton = document.getElementById('info-button');
    const infoModal = document.getElementById('info-modal');
    
    if (infoModal) {
        infoModal.style.display = 'none'; // Sicherstellen, dass das Modal initial versteckt ist
        console.log('Info modal found:', infoModal);
    } else {
        console.error('Info modal with ID "info-modal" not found!');
    }

    if (infoButton) {
        console.log('Info button found:', infoButton);
    } else {
        console.error('Info button with ID "info-button" not found!');
    }


    if (infoButton && infoModal) {
        const closeButton = infoModal.querySelector('.close-button');
        const okButton = infoModal.querySelector('.modal-ok-button');

        infoButton.addEventListener('click', () => {
            console.log('Info button clicked. Showing modal.');
            infoModal.style.display = 'flex'; // Zeigt das Modal an
        });

        closeButton.addEventListener('click', () => {
            console.log('Close button clicked. Hiding modal.');
            infoModal.style.display = 'none'; // Versteckt das Modal
        });

        okButton.addEventListener('click', () => {
            console.log('OK button clicked. Hiding modal.');
            infoModal.style.display = 'none'; // Versteckt das Modal
        });

        window.addEventListener('click', (event) => {
            if (event.target == infoModal) {
                console.log('Clicked outside modal. Hiding modal.');
                infoModal.style.display = 'none';
            }
        });
    } else {
        console.error('Modal functionality not fully initialized due to missing elements.');
    }
});

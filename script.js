document.addEventListener('DOMContentLoaded', () => {

    const bookmarkContainer = document.getElementById('bookmark-container');
    const errorMessageDiv = document.getElementById('error-message');

    // Funktion zum Anzeigen von Fehlern
    function showError(message) {
        errorMessageDiv.textContent = message;
        errorMessageDiv.style.display = 'block'; // Blende das Feld ein
    }

    // Lade die JSON-Daten asynchron
    fetch('bookmarks.json')
        .then(response => {
            if (!response.ok) {
                // Werfe einen Fehler, falls die Datei nicht gefunden wird oder ein anderer Netzwerkfehler auftritt
                throw new Error(`Fehler beim Laden der Datei: ${response.status} ${response.statusText}`);
            }
            return response.json();
        })
        .then(bookmarksData => {
            if (!bookmarksData || !bookmarksData.collection) {
                throw new Error('JSON-Daten sind ungültig oder haben ein unerwartetes Format.');
            }

            bookmarksData.collection.forEach(category => {
                // Erstelle einen Abschnitt für die Kategorie
                const categorySection = document.createElement('div');
                categorySection.className = 'category-section';

                const categoryTitle = document.createElement('h2');
                categoryTitle.textContent = category.category;
                categorySection.appendChild(categoryTitle);

                bookmarkContainer.appendChild(categorySection);

                // Erstelle Kacheln für die Seiten in dieser Kategorie
                if (category.pages && Array.isArray(category.pages)) {
                    category.pages.forEach(page => {
                        const bookmarkTile = document.createElement('a');
                        bookmarkTile.href = page.url;
                        bookmarkTile.className = 'bookmark-tile';
                        bookmarkTile.target = '_blank';

                        if (page.icon) {
                            const iconElement = document.createElement('div');
                            iconElement.className = 'tile-icon';
                            iconElement.style.backgroundImage = `url('${page.icon}')`;
                            bookmarkTile.appendChild(iconElement);
                        }
                        
                        const titleElement = document.createElement('p');
                        titleElement.className = 'tile-title';
                        titleElement.textContent = page.title;
                        bookmarkTile.appendChild(titleElement);

                        if (page.description) {
                            const descriptionElement = document.createElement('p');
                            descriptionElement.className = 'tile-description';
                            descriptionElement.textContent = page.description;
                            bookmarkTile.appendChild(descriptionElement);
                        }

                        bookmarkContainer.appendChild(bookmarkTile);
                    });
                }
            });
        })
        .catch(error => {
            // Zeige die Fehlermeldung auf der Webseite an
            console.error('Fehler beim Rendern der Bookmarks:', error);
            showError(`Es ist ein Fehler aufgetreten: ${error.message}`);
        });
});
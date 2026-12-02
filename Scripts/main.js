// <!-- DEVELOPER: Tyler Johnson, IS117-001, Fall 2026 -->
document.addEventListener('DOMContentLoaded', () => {
    //Contact Form
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', event => {
            event.preventDefault();
            form.classList.add('was-validated');

            const status = document.getElementById('form-status');

            //Form Validation
            if (!form.checkValidity()) {
                status.innerHTML = '<div class="alert alert-warning">Please complete all required fields correctly.</div>';
                return;
            }

            //Validation
            status.innerHTML = '<div class="alert alert-info">Form validated successfully. This is a demonstration: no message was sent.</div>';

            form.reset();
            form.classList.remove('was-validated');
        });
    }

    //Results
    const result = document.getElementById('search-results');

    if (result) {
        const query = new URLSearchParams(location.search).get('q')?.trim();

        if (query) {
            //Entries
            const entries = [
                ['Kendrick Lamar', 'artists.html'],
                ['SZA', 'artists.html'],
                ['J. Cole', 'artists.html'],
                ['2014 Forest Hills Drive', 'albums.html'],
                ['The Weeknd', 'artists.html'],
                ['DAMN.', 'albums.html'],
                ['SOS', 'albums.html'],
                ['Hip-Hop', 'genres.html'],
                ['R&B', 'genres.html'],
                ['Music History', 'history.html'],
                ['Artist Background', 'background.html']
            ];

            //Find Matching Entries
            const matches = entries.filter(([name]) =>
                name.toLowerCase().includes(query.toLowerCase())
            );

            // Search Heading
            const heading = document.createElement('h2');
            heading.className = 'h4';
            heading.textContent = 'Search results for “' + query + '”';
            result.appendChild(heading);

            // No Matching Results
            if (!matches.length) {
                const p = document.createElement('p');
                p.textContent = 'No matching catalog entries yet. Try an artist, album, or genre.';
                result.appendChild(p);
            } else {
                // Display Matching Results
                const list = document.createElement('ul');
                list.className = 'list-group mb-4';

                matches.forEach(([name, url]) => {
                    const li = document.createElement('li');
                    li.className = 'list-group-item bg-dark border-secondary';

                    const a = document.createElement('a');
                    a.href = url;
                    a.textContent = name;

                    li.appendChild(a);
                    list.appendChild(li);
                });

                result.appendChild(list);
            }
        }
    }
});

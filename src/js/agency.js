import {searchAgencies, addAgency} from './agency-client.js';

export function init() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            document.querySelectorAll('.section').forEach(section => {
                section.style.display = section.id === sectionId ? 'block' : 'none';
            });
        });
    });

    document.getElementById('search-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const searchTerm = document.getElementById('search-agency').value;
        const resultsDiv = document.getElementById('search-results');

        resultsDiv.innerHTML = '';

        try {
            const agencies = await searchAgencies(searchTerm);

            if (agencies.length === 0) {
                const message = document.createElement('p');
                message.textContent = 'No agencies found.';
                resultsDiv.appendChild(message);
            } else {
                const table = document.createElement('table');
                table.className = 'table table-striped';

                const thead = document.createElement('thead');
                const headerRow = document.createElement('tr');
                ['Name', 'Address', 'City', 'Contact'].forEach(text => {
                    const th = document.createElement('th');
                    th.textContent = text;
                    headerRow.appendChild(th);
                });
                thead.appendChild(headerRow);
                table.appendChild(thead);

                const tbody = document.createElement('tbody');
                agencies.forEach(agency => {
                    const row = document.createElement('tr');
                    [agency.agencyName, agency.address, agency.city, agency.contactInfo].forEach(text => {
                        const td = document.createElement('td');
                        td.textContent = text;
                        row.appendChild(td);
                    });
                    tbody.appendChild(row);
                });
                table.appendChild(tbody);

                resultsDiv.appendChild(table);
            }
        } catch (error) {
            const errorMessage = document.createElement('p');
            errorMessage.className = 'text-danger';
            errorMessage.textContent = 'Error fetching agencies.';
            resultsDiv.appendChild(errorMessage);
        }
    });

    document.getElementById('add-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('agency-name').value;
        const address = document.getElementById('agency-address').value;
        const city = document.getElementById('agency-city').value;
        const contact = document.getElementById('agency-contact').value;
        const messageDiv = document.getElementById('add-message');

        messageDiv.innerHTML = '';

        try {
            const agency = {
                agencyName: name,
                address: address,
                city: city,
                contactInfo: contact,
                image: ''
            };
            const response = await addAgency(agency);

            const successMessage = document.createElement('p');
            successMessage.className = 'text-success';
            successMessage.textContent = 'Agency added successfully!';
            messageDiv.appendChild(successMessage);
            document.getElementById('add-form').reset();
        } catch (error) {
            const errorMessage = document.createElement('p');
            errorMessage.className = 'text-danger';
            errorMessage.textContent = 'Failed to add agency: ' + (error.message || 'Unknown error');
            messageDiv.appendChild(errorMessage);
        }
    });
}
const API_URL = 'http://localhost:8080/api';

export async function searchAgencies(term) {
    const response = await fetch(`${API_URL}/agencies/search?term=${encodeURIComponent(term)}`, {
        headers: {
            'Accept': 'application/json'
        }
    });
    if (!response.ok) {
        throw new Error('Search failed');
    }
    return await response.json();
}

export async function addAgency(agency) {
    const response = await fetch(`${API_URL}/agencies/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(agency)
    });
    if (!response.ok) {
        throw new Error('Add failed');
    }
    return await response.json();
}
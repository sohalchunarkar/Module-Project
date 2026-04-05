let cryptoData = [];
let currentData = [];

// Requirement: Handle the promise using both methods, .then and using async await.

// Method 1: Using .then
function fetchDataWithThen() {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            cryptoData = data;
            currentData = [...cryptoData];
            renderTable(currentData);
        })
        .catch(error => {
            console.error('Error fetching data (.then):', error);
        });
}

// Method 2: Using async/await
async function fetchDataWithAsyncAwait() {
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        cryptoData = data;
        currentData = [...cryptoData];
        renderTable(currentData);
    } catch (error) {
        console.error('Error fetching data (async/await):', error);
    }
}

// To satisfy the requirement of having both, they are defined.
// Executing the async/await version by default.
// You can switch to fetchDataWithThen() if needed.
fetchDataWithAsyncAwait();

function renderTable(data) {
    const tableBody = document.querySelector('#cryptoTable tbody');
    tableBody.innerHTML = ''; // Clear existing rows

    data.forEach(coin => {
        const row = document.createElement('tr');
        
        // Format numbers
        const priceChange = parseFloat(coin.price_change_percentage_24h);
        const priceChangeClass = priceChange >= 0 ? 'positive' : 'negative';
        const priceChangeText = priceChange.toFixed(2) + '%';
        
        row.innerHTML = `
            <td>
                <div class="coin-name-cell">
                    <img src="${coin.image}" alt="${coin.name}">
                    <span class="coin-name">${coin.name}</span>
                </div>
            </td>
            <td class="coin-symbol">${coin.symbol}</td>
            <td>$${coin.current_price.toLocaleString()}</td>
            <td>$${coin.total_volume.toLocaleString()}</td>
            <td class="${priceChangeClass}">${priceChangeText}</td>
            <td>Mkt Cap : $${coin.market_cap.toLocaleString()}</td>
        `;

        tableBody.appendChild(row);
    });
}

// Search and Filter based on input
document.getElementById('searchInput').addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase().trim();
    if (searchTerm === '') {
        currentData = [...cryptoData];
    } else {
        currentData = cryptoData.filter(coin => 
            coin.name.toLowerCase().includes(searchTerm) || 
            coin.symbol.toLowerCase().includes(searchTerm)
        );
    }
    renderTable(currentData);
});

// Sort by Market Cap (Descending -> Ascending -> Descending toggle)
let sortMktCapAsc = false;
document.getElementById('sortMktCap').addEventListener('click', () => {
    if (sortMktCapAsc) {
        // Ascending
        currentData.sort((a, b) => a.market_cap - b.market_cap);
    } else {
        // Descending
        currentData.sort((a, b) => b.market_cap - a.market_cap);
    }
    sortMktCapAsc = !sortMktCapAsc;
    renderTable(currentData);
});

// Sort by Percentage Change (Ascending -> Descending toggle)
let sortPercentageAsc = false;
document.getElementById('sortPercentage').addEventListener('click', () => {
    if (sortPercentageAsc) {
        // Ascending
        currentData.sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h);
    } else {
        // Descending
        currentData.sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
    }
    sortPercentageAsc = !sortPercentageAsc;
    renderTable(currentData);
});

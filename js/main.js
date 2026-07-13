// Mock market data
const mockMarkets = [
    { symbol: 'AAPL', price: 195.50, change: 5.50, changePercent: 2.89, volume: '52.3M', marketCap: '3.2T' },
    { symbol: 'GOOGL', price: 140.25, change: 3.75, changePercent: 2.74, volume: '38.1M', marketCap: '1.8T' },
    { symbol: 'MSFT', price: 320.15, change: 6.20, changePercent: 1.98, volume: '22.5M', marketCap: '2.4T' },
    { symbol: 'TSLA', price: 245.80, change: -8.50, changePercent: -3.35, volume: '125.6M', marketCap: '780B' },
    { symbol: 'AMZN', price: 175.50, change: 4.25, changePercent: 2.48, volume: '45.2M', marketCap: '1.8T' },
    { symbol: 'META', price: 310.75, change: 12.50, changePercent: 4.19, volume: '15.3M', marketCap: '800B' },
    { symbol: 'NFLX', price: 445.25, change: 8.75, changePercent: 1.99, volume: '3.2M', marketCap: '190B' },
    { symbol: 'NVDA', price: 875.40, change: 25.80, changePercent: 3.04, volume: '32.1M', marketCap: '2.1T' }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeMarkets();
    initializeCharts();
    initializeModals();
    initializeEventListeners();
});

// Initialize Markets
function initializeMarkets() {
    const marketBody = document.getElementById('marketBody');
    if (!marketBody) return;

    marketBody.innerHTML = mockMarkets.map(market => `
        <tr onclick="showMarketDetails('${market.symbol}')">
            <td><strong>${market.symbol}</strong></td>
            <td>$${market.price.toFixed(2)}</td>
            <td class="${market.change >= 0 ? 'positive' : 'negative'}">
                ${market.change >= 0 ? '+' : ''}$${market.change.toFixed(2)}
            </td>
            <td class="${market.changePercent >= 0 ? 'positive' : 'negative'}">
                ${market.changePercent >= 0 ? '+' : ''}${market.changePercent.toFixed(2)}%
            </td>
            <td>${market.volume}</td>
            <td>${market.marketCap}</td>
            <td>
                <button class="btn btn-small" onclick="handleTrade('${market.symbol}', 'buy'); event.stopPropagation();">Buy</button>
                <button class="btn btn-small" onclick="handleTrade('${market.symbol}', 'sell'); event.stopPropagation();">Sell</button>
            </td>
        </tr>
    `).join('');
}

// Show Market Details
function showMarketDetails(symbol) {
    const market = mockMarkets.find(m => m.symbol === symbol);
    if (!market) return;

    const modal = document.getElementById('marketModal');
    if (!modal) return;

    document.getElementById('modalTitle').textContent = `${symbol} - Market Details`;
    document.getElementById('modalBody').innerHTML = `
        <div class="market-details">
            <p><strong>Current Price:</strong> $${market.price.toFixed(2)}</p>
            <p><strong>24h Change:</strong> <span class="${market.change >= 0 ? 'positive' : 'negative'}">
                ${market.change >= 0 ? '+' : ''}$${market.change.toFixed(2)} (${market.changePercent >= 0 ? '+' : ''}${market.changePercent.toFixed(2)}%)
            </span></p>
            <p><strong>Trading Volume:</strong> ${market.volume}</p>
            <p><strong>Market Cap:</strong> ${market.marketCap}</p>
            <p><strong>52 Week High:</strong> $${(market.price * 1.2).toFixed(2)}</p>
            <p><strong>52 Week Low:</strong> $${(market.price * 0.8).toFixed(2)}</p>
            <p style="margin-top: 1.5rem;">
                <button class="btn btn-primary" onclick="handleTrade('${symbol}', 'buy')">Buy ${symbol}</button>
                <button class="btn btn-secondary" onclick="handleTrade('${symbol}', 'sell')">Sell ${symbol}</button>
            </p>
        </div>
    `;
    modal.style.display = 'block';
}

// Initialize Charts
function initializeCharts() {
    // Portfolio Chart
    const portfolioCtx = document.getElementById('portfolioChart');
    if (portfolioCtx) {
        new Chart(portfolioCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Portfolio Value',
                    data: [100000, 105000, 103000, 110000, 115000, 120000, 125450],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 5,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    // Market Chart
    const marketCtx = document.getElementById('marketChart');
    if (marketCtx) {
        new Chart(marketCtx, {
            type: 'bar',
            data: {
                labels: mockMarkets.map(m => m.symbol),
                datasets: [{
                    label: 'Price Change (%)',
                    data: mockMarkets.map(m => m.changePercent),
                    backgroundColor: mockMarkets.map(m => m.changePercent >= 0 ? '#10b981' : '#ef4444'),
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
}

// Initialize Modals
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');

    closeButtons.forEach(btn => {
        btn.onclick = function() {
            const modal = this.closest('.modal');
            if (modal) modal.style.display = 'none';
        };
    });

    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    };
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Market category filter
    const marketCategory = document.getElementById('marketCategory');
    if (marketCategory) {
        marketCategory.addEventListener('change', handleCategoryFilter);
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Trade form
    const tradeForm = document.getElementById('tradeForm');
    if (tradeForm) {
        tradeForm.addEventListener('submit', handleTradeSubmit);
    }
}

// Handle Market Search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = mockMarkets.filter(m => 
        m.symbol.toLowerCase().includes(searchTerm)
    );
    displayMarkets(filtered);
}

// Handle Category Filter
function handleCategoryFilter(e) {
    const category = e.target.value;
    let filtered = mockMarkets;

    if (category !== 'all') {
        filtered = mockMarkets;
    }

    displayMarkets(filtered);
}

// Display Markets
function displayMarkets(markets) {
    const marketBody = document.getElementById('marketBody');
    if (!marketBody) return;

    marketBody.innerHTML = markets.map(market => `
        <tr onclick="showMarketDetails('${market.symbol}')">
            <td><strong>${market.symbol}</strong></td>
            <td>$${market.price.toFixed(2)}</td>
            <td class="${market.change >= 0 ? 'positive' : 'negative'}">
                ${market.change >= 0 ? '+' : ''}$${market.change.toFixed(2)}
            </td>
            <td class="${market.changePercent >= 0 ? 'positive' : 'negative'}">
                ${market.changePercent >= 0 ? '+' : ''}${market.changePercent.toFixed(2)}%
            </td>
            <td>${market.volume}</td>
            <td>${market.marketCap}</td>
            <td>
                <button class="btn btn-small" onclick="handleTrade('${market.symbol}', 'buy'); event.stopPropagation();">Buy</button>
                <button class="btn btn-small" onclick="handleTrade('${market.symbol}', 'sell'); event.stopPropagation();">Sell</button>
            </td>
        </tr>
    `).join('');
}

// Handle Trade
function handleTrade(symbol, action) {
    const market = mockMarkets.find(m => m.symbol === symbol);
    const modal = document.getElementById('tradeModal');

    if (modal) {
        document.getElementById('tradeModalTitle').textContent = `${action.toUpperCase()} ${symbol}`;
        document.getElementById('tradeForm').innerHTML = `
            <input type="hidden" value="${symbol}" name="symbol">
            <input type="hidden" value="${action}" name="action">
            <p style="margin-bottom: 1rem;">Current Price: <strong>$${market.price.toFixed(2)}</strong></p>
            <div class="form-group">
                <label for="qty">Quantity</label>
                <input type="number" id="qty" name="quantity" min="1" required>
            </div>
            <div class="form-group">
                <label for="price">Price per Share</label>
                <input type="number" id="price" name="price" value="${market.price.toFixed(2)}" readonly>
            </div>
            <div class="form-group">
                <p style="margin: 1rem 0;"><strong>Total: $<span id="totalAmount">0.00</span></strong></p>
            </div>
            <button type="submit" class="btn btn-primary">Confirm ${action.toUpperCase()}</button>
        `;

        // Calculate total on quantity change
        const qtyInput = document.getElementById('qty');
        if (qtyInput) {
            qtyInput.addEventListener('input', function() {
                const total = this.value * market.price;
                document.getElementById('totalAmount').textContent = total.toFixed(2);
            });
        }

        modal.style.display = 'block';
    }
}

// Handle Trade Submit
function handleTradeSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const symbol = formData.get('symbol');
    const action = formData.get('action');
    const quantity = formData.get('quantity');

    alert(`${action.toUpperCase()} Order Placed!\n\nSymbol: ${symbol}\nQuantity: ${quantity}\n\nYour order has been submitted for processing.`);

    const modal = document.getElementById('tradeModal');
    if (modal) modal.style.display = 'none';
}

// Handle Contact Submit
function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    alert(`Thank you for contacting us, ${name}!\n\nWe have received your message and will get back to you shortly at ${email}.\n\nSubject: ${subject}`);

    e.target.reset();
}

// Modal trigger functions
function openBuyModal() {
    const modal = document.getElementById('tradeModal');
    if (modal) {
        document.getElementById('tradeModalTitle').textContent = 'BUY';
        document.getElementById('tradeForm').innerHTML = `
            <div class="form-group">
                <label for="buySymbol">Symbol</label>
                <input type="text" id="buySymbol" name="symbol" placeholder="e.g., AAPL" required>
            </div>
            <div class="form-group">
                <label for="buyQty">Quantity</label>
                <input type="number" id="buyQty" name="quantity" min="1" required>
            </div>
            <div class="form-group">
                <label for="buyPrice">Price</label>
                <input type="number" id="buyPrice" name="price" step="0.01" required>
            </div>
            <button type="submit" class="btn btn-primary">Buy</button>
        `;
        modal.style.display = 'block';
    }
}

function openSellModal() {
    const modal = document.getElementById('tradeModal');
    if (modal) {
        document.getElementById('tradeModalTitle').textContent = 'SELL';
        document.getElementById('tradeForm').innerHTML = `
            <div class="form-group">
                <label for="sellSymbol">Symbol</label>
                <input type="text" id="sellSymbol" name="symbol" placeholder="e.g., AAPL" required>
            </div>
            <div class="form-group">
                <label for="sellQty">Quantity</label>
                <input type="number" id="sellQty" name="quantity" min="1" required>
            </div>
            <div class="form-group">
                <label for="sellPrice">Price</label>
                <input type="number" id="sellPrice" name="price" step="0.01" required>
            </div>
            <button type="submit" class="btn btn-primary">Sell</button>
        `;
        modal.style.display = 'block';
    }
}

function openDepositModal() {
    alert('Deposit functionality would be implemented here.\n\nSelect your deposit method:\n1. Bank Transfer\n2. Credit Card\n3. Wire Transfer');
}

function openWithdrawModal() {
    alert('Withdraw functionality would be implemented here.\n\nSelect your withdrawal method:\n1. Bank Transfer\n2. Check\n3. Wire Transfer');
}

// Scroll to section
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

console.log('Multi Stroke Trading - JS initialized');
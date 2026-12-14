// DOM Elements
const conversionType = document.getElementById('conversionType');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const value = document.getElementById('value');
const result = document.getElementById('result');
const loading = document.getElementById('loading');
const currencyInfo = document.getElementById('currencyInfo');
const fromSearch = document.getElementById('fromSearch');
const toSearch = document.getElementById('toSearch');
const fromError = document.getElementById('fromError');
const toError = document.getElementById('toError');
const history = document.getElementById('history');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

// Event Listeners
conversionType.addEventListener('change', updateUnitOptions);
fromSearch.addEventListener('input', () => filterUnits(fromSearch, fromUnit));
toSearch.addEventListener('input', () => filterUnits(toSearch, toUnit));

// Add mobile menu toggle functionality
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !menuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// Initialize the application
function init() {
    updateUnitOptions();
    
    // Set default values
    if (fromUnit.options.length > 0) {
        fromUnit.selectedIndex = 0;
    }
    
    if (toUnit.options.length > 1) {
        toUnit.selectedIndex = 1;
    }
    
    // Clear any previous results
    result.textContent = '';
    result.classList.remove('show');
    currencyInfo.classList.remove('show');
    
    // Update history display
    updateHistory();
}

// Update the unit options based on selected conversion type
function updateUnitOptions() {
    const type = conversionType.value;
    const units = conversionData[type].units;
    
    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';
    
    if (type === 'currency') {
        fromSearch.style.display = 'block';
        toSearch.style.display = 'block';
        fetchCurrencyData();
    } else {
        fromSearch.style.display = 'none';
        toSearch.style.display = 'none';
        
        units.forEach(unit => {
            fromUnit.add(new Option(unit, unit));
            toUnit.add(new Option(unit, unit));
        });
        
        // Set default 'to' unit to be different from 'from' unit
        if (units.length > 1) {
            toUnit.selectedIndex = 1;
        }
    }
}

// Filter units based on search input
function filterUnits(searchInput, selectElement) {
    const searchTerm = searchInput.value.toLowerCase();
    const options = selectElement.options;
    
    for (let option of options) {
        const text = option.text.toLowerCase();
        option.style.display = text.includes(searchTerm) ? '' : 'none';
    }
}

// Fetch currency data from API
async function fetchCurrencyData() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        conversionData.currency.units = Object.keys(data.rates);
        conversionData.currency.conversions = data.rates;
        
        // Fetch additional currency information
        const infoResponse = await fetch('https://restcountries.com/v3.1/all');
        const countries = await infoResponse.json();
        
        countries.forEach(country => {
            if (country.currencies) {
                Object.entries(country.currencies).forEach(([code, currency]) => {
                    conversionData.currency.symbols[code] = currency.symbol || code;
                    conversionData.currency.names[code] = `${currency.name} (${code})`;
                });
            }
        });

        // Update currency options
        conversionData.currency.units.forEach(code => {
            const symbol = conversionData.currency.symbols[code] || code;
            const name = conversionData.currency.names[code] || code;
            fromUnit.add(new Option(`${symbol} - ${name}`, code));
            toUnit.add(new Option(`${symbol} - ${name}`, code));
        });
        
        // Set default selections for currency
        if (fromUnit.options.length > 0) {
            // Default 'from' currency to USD if available
            const usdIndex = Array.from(fromUnit.options).findIndex(opt => opt.value === 'USD');
            if (usdIndex !== -1) {
                fromUnit.selectedIndex = usdIndex;
            }
            
            // Default 'to' currency to EUR or another major currency if available
            const eurIndex = Array.from(toUnit.options).findIndex(opt => opt.value === 'EUR');
            if (eurIndex !== -1) {
                toUnit.selectedIndex = eurIndex;
            }
        }
    } catch (error) {
        console.error('Error fetching currency data:', error);
        fromError.textContent = 'Error loading currencies. Please try again.';
        fromError.classList.add('show');
    }
}

// Perform the conversion
async function convert() {
    const type = conversionType.value;
    const from = fromUnit.value;
    const to = toUnit.value;
    const inputValue = parseFloat(value.value);

    // Reset error messages
    fromError.textContent = '';
    fromError.classList.remove('show');
    toError.textContent = '';
    toError.classList.remove('show');

    try {
        conversionLogic.validateInput(inputValue, type);
        
        loading.classList.add('show');
        result.classList.remove('show');
        currencyInfo.classList.remove('show');
        
        let convertedValue;
        if (type === 'temperature') {
            convertedValue = conversionLogic.convertTemperature(inputValue, from, to);
        } else if (type === 'currency') {
            convertedValue = await conversionLogic.convertCurrency(inputValue, from, to);
        } else {
            convertedValue = conversionLogic.convertStandard(inputValue, from, to, type);
        }

        const formattedValue = conversionLogic.formatNumber(convertedValue, type);
        
        if (type === 'currency') {
            const fromSymbol = conversionData.currency.symbols[from] || from;
            const toSymbol = conversionData.currency.symbols[to] || to;
            result.textContent = `${fromSymbol}${inputValue.toFixed(2)} = ${toSymbol}${formattedValue}`;
        } else {
            result.textContent = `${inputValue} ${from} = ${formattedValue} ${to}`;
        }

        result.classList.add('show');
        
        // Add to history
        conversionLogic.addToHistory(from, to, inputValue, convertedValue, type);
        updateHistory();
        
        // Show additional info for currency
        if (type === 'currency') {
            const rates = conversionData.currency.conversions;
            currencyInfo.textContent = `1 ${from} = ${(rates[to] / rates[from]).toFixed(4)} ${to}`;
            currencyInfo.classList.add('show');
        }
    } catch (error) {
        result.textContent = error.message;
        result.classList.add('show');
    } finally {
        loading.classList.remove('show');
    }
}

// Swap the from and to units
function swapUnits() {
    const temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
    
    // If there's a value already, convert immediately after swap
    if (value.value.trim() !== '') {
        convert();
    }
}

// Clear the input value
function clearValue() {
    value.value = '';
    result.classList.remove('show');
    currencyInfo.classList.remove('show');
}

// Update the conversion history display
function updateHistory() {
    const historyItems = conversionLogic.getHistory();
    history.innerHTML = '';
    
    if (historyItems.length === 0) {
        return;
    }
    
    const historyTitle = document.createElement('h3');
    historyTitle.textContent = 'Recent Conversions';
    historyTitle.className = 'history-title';
    history.appendChild(historyTitle);
    
    historyItems.forEach(item => {
        const formattedValue = conversionLogic.formatNumber(item.result, item.type);
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <span>${item.value} ${item.from} = ${formattedValue} ${item.to}</span>
            <span class="timestamp">${item.timestamp}</span>
        `;
        history.appendChild(historyItem);
    });
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', init); 
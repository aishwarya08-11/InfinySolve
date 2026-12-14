class ConversionLogic {
    constructor() {
        this.conversionHistory = [];
        this.maxHistoryItems = 5;
    }

    convertTemperature(value, from, to) {
        let celsius;
        
        // Handle conversion to the same unit
        if (from === to) {
            return value;
        }
        
        switch (from) {
            case 'Celsius':
                celsius = value;
                break;
            case 'Fahrenheit':
                celsius = (value - 32) * 5/9;
                break;
            case 'Kelvin':
                celsius = value - 273.15;
                break;
            default:
                throw new Error('Invalid temperature unit for conversion');
        }

        switch (to) {
            case 'Celsius':
                return celsius;
            case 'Fahrenheit':
                return (celsius * 9/5) + 32;
            case 'Kelvin':
                return celsius + 273.15;
            default:
                throw new Error('Invalid temperature unit for conversion');
        }
    }

    convertStandard(value, from, to, type) {
        // Handle conversion to the same unit
        if (from === to) {
            return value;
        }
        
        const conversions = conversionData[type].conversions;
        
        if (!conversions[from]) {
            throw new Error(`Invalid source unit: ${from}`);
        }
        
        if (!conversions[to]) {
            throw new Error(`Invalid target unit: ${to}`);
        }
        
        return value * (conversions[from] / conversions[to]);
    }

    async convertCurrency(value, from, to) {
        // Handle conversion to the same currency
        if (from === to) {
            return value;
        }
        
        try {
            const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
            
            if (!response.ok) {
                throw new Error(`API responded with status: ${response.status}`);
            }
            
            const data = await response.json();
            const rates = data.rates;
            
            if (!rates[from]) {
                throw new Error(`Invalid source currency: ${from}`);
            }
            
            if (!rates[to]) {
                throw new Error(`Invalid target currency: ${to}`);
            }
            
            // Convert through USD as base currency
            const toUSD = value / rates[from];
            return toUSD * rates[to];
        } catch (error) {
            console.error('Error converting currency:', error);
            throw new Error('Failed to fetch currency rates. Please check your internet connection and try again.');
        }
    }

    addToHistory(from, to, value, result, type) {
        const historyItem = {
            from,
            to,
            value,
            result,
            type,
            timestamp: new Date().toLocaleString()
        };

        this.conversionHistory.unshift(historyItem);
        if (this.conversionHistory.length > this.maxHistoryItems) {
            this.conversionHistory.pop();
        }
    }

    getHistory() {
        return this.conversionHistory;
    }

    clearHistory() {
        this.conversionHistory = [];
    }

    formatNumber(number, type) {
        if (isNaN(number) || !isFinite(number)) {
            return 'Invalid result';
        }
        
        // Handle very large or very small numbers with scientific notation
        if (Math.abs(number) >= 1e9 || (Math.abs(number) < 1e-6 && Math.abs(number) > 0)) {
            return number.toExponential(4);
        }
        
        if (type === 'currency') {
            return number.toFixed(2);
        } else if (type === 'temperature') {
            return number.toFixed(1);
        } else {
            // Dynamically determine decimal places based on number magnitude
            const absValue = Math.abs(number);
            
            if (absValue >= 1000) {
                return number.toLocaleString(undefined, { maximumFractionDigits: 2 });
            } else if (absValue >= 10) {
                return number.toLocaleString(undefined, { maximumFractionDigits: 4 });
            } else if (absValue >= 0.1) {
                return number.toLocaleString(undefined, { maximumFractionDigits: 6 });
            } else {
                return number.toLocaleString(undefined, { maximumSignificantDigits: 6 });
            }
        }
    }

    getUnitInfo(type) {
        return conversionData[type].info;
    }

    validateInput(value, type) {
        if (value === undefined || value === null || isNaN(value)) {
            throw new Error('Please enter a valid number');
        }
        
        if (!isFinite(value)) {
            throw new Error('Number is too large or invalid');
        }

        if (type === 'temperature') {
            if (value < -273.15) {
                throw new Error('Temperature cannot be below absolute zero (-273.15°C)');
            }
        } else if (type === 'weight' || type === 'length' || type === 'area' || type === 'volume' || type === 'liquids') {
            if (value < 0) {
                throw new Error(`${type.charAt(0).toUpperCase() + type.slice(1)} cannot be negative`);
            }
        } else if (type === 'time') {
            if (value < 0) {
                throw new Error('Time values cannot be negative');
            }
        }

        return true;
    }
}

// Create a global instance
const conversionLogic = new ConversionLogic(); 
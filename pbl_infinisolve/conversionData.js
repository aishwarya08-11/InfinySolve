const conversionData = {
    length: {
        units: [
            'Meters', 'Kilometers', 'Centimeters', 'Millimeters', 'Miles', 'Yards', 'Feet',
            'Inches'//, 'Nautical Miles', 'Fathoms', 'Furlongs', 'Light Years', 'Parsecs'
        ],
        conversions: {
            Meters: 1,
            Kilometers: 1000,
            Centimeters: 0.01,
            Millimeters: 0.001,
            Miles: 1609.34,
            Yards: 0.9144,
            Feet: 0.3048,
            Inches: 0.0254,
           /* 'Nautical Miles': 1852,
            Fathoms: 1.8288,
            Furlongs: 201.168,
            'Light Years': 9460730472580800,
            Parsecs: 30856775814913673*/
        },
        info: {
            description: "Length measurements from microscopic to astronomical scales",
            commonUses: "Construction, Engineering, Science, Navigation",
            baseUnit: "Meter (m)"
        }
    },
    area: {
        units: [
            'Square Meters', 'Square Kilometers', 'Square Miles', 'Acres', 'Square Yards',
            'Square Feet', 'Square Inches', 'Hectares', 'Square Centimeters', 'Square Millimeters'
        ],
        conversions: {
            'Square Meters': 1,
            'Square Kilometers': 1000000,
            'Square Miles': 2589988.11,
            'Acres': 4046.86,
            'Square Yards': 0.836127,
            'Square Feet': 0.092903,
            'Square Inches': 0.00064516,
            'Hectares': 10000,
            'Square Centimeters': 0.0001,
            'Square Millimeters': 0.000001
        },
        info: {
            description: "Two-dimensional measurements for surfaces and land areas",
            commonUses: "Real Estate, Agriculture, Construction, Land Surveying",
            baseUnit: "Square Meter (m²)"
        }
    },
    volume: {
        units: [
            'Cubic Meters', 'Cubic Centimeters', 'Cubic Millimeters', 'Cubic Yards',
            'Cubic Feet', 'Cubic Inches', 'Gallons', 'Quarts', 'Pints', 'Fluid Ounces'
        ],
        conversions: {
            'Cubic Meters': 1,
            'Cubic Centimeters': 0.000001,
            'Cubic Millimeters': 0.000000001,
            'Cubic Yards': 0.764555,
            'Cubic Feet': 0.0283168,
            'Cubic Inches': 0.0000163871,
            'Gallons': 0.00378541,
            'Quarts': 0.000946353,
            'Pints': 0.000473176,
            'Fluid Ounces': 0.0000295735
        },
        info: {
            description: "Three-dimensional measurements for solids and spaces",
            commonUses: "Construction, Manufacturing, Shipping, Science",
            baseUnit: "Cubic Meter (m³)"
        }
    },
    weight: {
        units: [
            'Kilograms', 'Grams', 'Milligrams', 'Pounds', 'Ounces',
            'Tons', 'Metric Tons', 'Stone', 'Carats', 'Atomic Mass Units'
        ],
        conversions: {
            Kilograms: 1,
            Grams: 0.001,
            Milligrams: 0.000001,
            Pounds: 0.453592,
            Ounces: 0.0283495,
            Tons: 907.185,
            'Metric Tons': 1000,
            Stone: 6.35029,
            Carats: 0.0002,
            'Atomic Mass Units': 1.66053906660e-27
        },
        info: {
            description: "Mass measurements from atomic to industrial scales",
            commonUses: "Science, Industry, Commerce, Health",
            baseUnit: "Kilogram (kg)"
        }
    },
    temperature: {
        units: ['Celsius', 'Fahrenheit', 'Kelvin'],
        conversions: {
            Celsius: 1,
            Fahrenheit: 1,
            Kelvin: 1
        },
        info: {
            description: "Temperature measurements across different scales",
            commonUses: "Weather, Science, Cooking, HVAC",
            baseUnit: "Kelvin (K)"
        }
    },
    liquids: {
        units: [
            'Liters', 'Milliliters', 'Gallons', 'Quarts', 'Pints',
            'Fluid Ounces', 'Cups', 'Tablespoons', 'Teaspoons', 'Barrels'
        ],
        conversions: {
            'Liters': 1,
            'Milliliters': 0.001,
            'Gallons': 3.78541,
            'Quarts': 0.946353,
            'Pints': 0.473176,
            'Fluid Ounces': 0.0295735,
            'Cups': 0.236588,
            'Tablespoons': 0.0147868,
            'Teaspoons': 0.00492892,
            'Barrels': 158.987
        },
        info: {
            description: "Liquid volume measurements for various applications",
            commonUses: "Cooking, Chemistry, Industry, Beverages",
            baseUnit: "Liter (L)"
        }
    },
    dimensions: {
        units: [
            'Meters', 'Centimeters', 'Millimeters', 'Inches', 'Feet',
            'Yards', 'Miles', 'Kilometers', 'Nautical Miles', 'Fathoms'
        ],
        conversions: {
            Meters: 1,
            Centimeters: 0.01,
            Millimeters: 0.001,
            Inches: 0.0254,
            Feet: 0.3048,
            Yards: 0.9144,
            Miles: 1609.34,
            Kilometers: 1000,
            'Nautical Miles': 1852,
            Fathoms: 1.8288
        },
        info: {
            description: "Common dimensional measurements for objects and spaces",
            commonUses: "Manufacturing, Design, Construction, Engineering",
            baseUnit: "Meter (m)"
        }
    },
    currency: {
        units: [],
        conversions: {},
        symbols: {},
        names: {},
        info: {
            description: "Real-time currency conversion using current exchange rates",
            commonUses: "Finance, Travel, International Trade",
            baseUnit: "USD (US Dollar)"
        }
    },
    electric: {
        units: [
            'Amperes', 'Milliamperes', 'Microamperes', 'Kiloamperes', 'Megaamperes',
            'Statamperes', 'Biot', 'Abamperes', 'Gilberts', 'Electromagnetic Units'
        ],
        conversions: {
            'Amperes': 1,
            'Milliamperes': 0.001,
            'Microamperes': 0.000001,
            'Kiloamperes': 1000,
            'Megaamperes': 1000000,
            'Statamperes': 3.335641e-10,
            'Biot': 10,
            'Abamperes': 10,
            'Gilberts': 0.795775,
            'Electromagnetic Units': 10
        },
        info: {
            description: "Electric current measurements for electrical systems",
            commonUses: "Electrical Engineering, Electronics, Power Systems",
            baseUnit: "Ampere (A)"
        }
    },
    time: {
        units: [
            'Seconds', 'Milliseconds', 'Microseconds', 'Minutes', 'Hours',
            'Days', 'Weeks', 'Months', 'Years', 'Decades', 'Centuries'
        ],
        conversions: {
            'Seconds': 1,
            'Milliseconds': 0.001,
            'Microseconds': 0.000001,
            'Minutes': 60,
            'Hours': 3600,
            'Days': 86400,
            'Weeks': 604800,
            'Months': 2629746,
            'Years': 31556952,
            'Decades': 315569520,
            'Centuries': 3155695200
        },
        info: {
            description: "Time measurements from microseconds to centuries",
            commonUses: "Science, Engineering, Scheduling, History",
            baseUnit: "Second (s)"
        }
    },
    substance: {
        units: [
            'Moles', 'Millimoles', 'Micromoles', 'Nanomoles', 'Picomoles',
            'Femtomoles', 'Attomoles', 'Zeptomoles', 'Yoctomoles'
        ],
        conversions: {
            'Moles': 1,
            'Millimoles': 0.001,
            'Micromoles': 0.000001,
            'Nanomoles': 0.000000001,
            'Picomoles': 0.000000000001,
            'Femtomoles': 0.000000000000001,
            'Attomoles': 0.000000000000000001,
            'Zeptomoles': 0.000000000000000000001,
            'Yoctomoles': 0.000000000000000000000001
        },
        info: {
            description: "Amount of substance measurements for chemical calculations",
            commonUses: "Chemistry, Biology, Pharmacology, Material Science",
            baseUnit: "Mole (mol)"
        }
    }
}; 
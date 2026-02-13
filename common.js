// Global unit settings
let currentLengthUnit = 'mm';
let currentTempUnit = 'celsius';

// Load unit preferences from localStorage
if (typeof(Storage) !== "undefined") {
    const savedLengthUnit = localStorage.getItem('lengthUnit');
    const savedTempUnit = localStorage.getItem('tempUnit');
    if (savedLengthUnit) currentLengthUnit = savedLengthUnit;
    if (savedTempUnit) currentTempUnit = savedTempUnit;
}

// Apply saved preferences on page load
document.addEventListener('DOMContentLoaded', function() {
    if (currentLengthUnit !== 'mm') {
        setLengthUnit(currentLengthUnit);
    }
    if (currentTempUnit !== 'celsius') {
        setTempUnit(currentTempUnit);
    }
});

// Unit conversion functions
function setLengthUnit(unit) {
    currentLengthUnit = unit;
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('lengthUnit', unit);
    }
    
    document.querySelectorAll('.unit-selector .unit-option').forEach(opt => {
        if (opt.id === 'unit-' + unit) {
            opt.classList.add('active');
        } else if (opt.id.startsWith('unit-')) {
            opt.classList.remove('active');
        }
    });
}

function setTempUnit(unit) {
    currentTempUnit = unit;
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('tempUnit', unit);
    }
    
    document.querySelectorAll('.unit-selector .unit-option').forEach(opt => {
        if (opt.id === 'temp-' + unit) {
            opt.classList.add('active');
        } else if (opt.id.startsWith('temp-')) {
            opt.classList.remove('active');
        }
    });
    
    // Update temperature unit labels
    const unitSymbol = unit === 'celsius' ? '°C' : (unit === 'fahrenheit' ? '°F' : 'K');
    const ambientTempUnit = document.getElementById('ambientTempUnit');
    const tempRiseUnit = document.getElementById('tempRiseUnit');
    if (ambientTempUnit) ambientTempUnit.textContent = unitSymbol;
    if (tempRiseUnit) tempRiseUnit.textContent = unitSymbol;
}

function celsiusToFahrenheit(c) {
    return (c * 9/5) + 32;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5/9;
}

function celsiusToKelvin(c) {
    return c + 273.15;
}

function kelvinToCelsius(k) {
    return k - 273.15;
}

function getTempInCelsius(value) {
    if (currentTempUnit === 'fahrenheit') {
        return fahrenheitToCelsius(value);
    } else if (currentTempUnit === 'kelvin') {
        return kelvinToCelsius(value);
    }
    return value;
}

function convertTempFromCelsius(celsius) {
    if (currentTempUnit === 'fahrenheit') {
        return celsiusToFahrenheit(celsius);
    } else if (currentTempUnit === 'kelvin') {
        return celsiusToKelvin(celsius);
    }
    return celsius;
}

function mmToMils(mm) {
    return mm / 0.0254;
}

function milsToMm(mils) {
    return mils * 0.0254;
}

function formatLength(mm) {
    if (currentLengthUnit === 'mil') {
        const mils = mmToMils(mm);
        return `${mils.toFixed(2)} mils`;
    }
    return `${mm.toFixed(3)} mm`;
}

function formatLengthDual(mm) {
    const mils = mmToMils(mm);
    if (currentLengthUnit === 'mil') {
        return `${mils.toFixed(2)} mils (${mm.toFixed(3)} mm)`;
    }
    return `${mm.toFixed(3)} mm (${mils.toFixed(2)} mils)`;
}

function formatTemp(celsius) {
    const temp = convertTempFromCelsius(celsius);
    const unit = currentTempUnit === 'celsius' ? '°C' : (currentTempUnit === 'fahrenheit' ? '°F' : 'K');
    return `${temp.toFixed(1)} ${unit}`;
}

// Helper function to display error messages
function showResult(elementId, message, isError = false) {
    const html = `
        <div class="info-box ${isError ? 'warning' : ''}">
            <p>${message}</p>
        </div>
    `;
    document.getElementById(elementId).innerHTML = html;
}
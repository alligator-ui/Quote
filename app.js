/**
 * Alligator Epoxy Quote Calculator
 * Handles unit conversion and pricing calculations
 */

// Pricing per square foot for each surface type
const PRICING = {
    'pool-deck': { name: 'Pool Deck', price: 8 },
    'patio': { name: 'Patio', price: 7 },
    'garage': { name: 'Garage', price: 6 },
    'industrial': { name: 'Industrial', price: 5 }
};

// DOM Elements
const quoteForm = document.getElementById('quoteForm');
const sqftInput = document.getElementById('sqftInput');
const dimensionInput = document.getElementById('dimensionInput');
const totalSqftField = document.getElementById('totalSqft');
const lengthField = document.getElementById('length');
const widthField = document.getElementById('width');
const quoteResult = document.getElementById('quoteResult');
const resetBtn = document.getElementById('resetBtn');

// Result display elements
const resultSurface = document.getElementById('resultSurface');
const resultArea = document.getElementById('resultArea');
const resultPricePerSqft = document.getElementById('resultPricePerSqft');
const resultTotal = document.getElementById('resultTotal');

/**
 * Get the currently selected surface type
 */
function getSelectedSurfaceType() {
    const selected = document.querySelector('input[name="surfaceType"]:checked');
    return selected ? selected.value : 'pool-deck';
}

/**
 * Get the currently selected measurement unit
 */
function getSelectedUnit() {
    const selected = document.querySelector('input[name="unit"]:checked');
    return selected ? selected.value : 'sqft';
}

/**
 * Convert dimensions to square feet based on unit type
 */
function convertToSqFt(unit) {
    let sqft = 0;

    if (unit === 'sqft') {
        // Direct square feet input
        sqft = parseFloat(totalSqftField.value) || 0;
    } else if (unit === 'feet') {
        // Length x Width in feet
        const length = parseFloat(lengthField.value) || 0;
        const width = parseFloat(widthField.value) || 0;
        sqft = length * width;
    } else if (unit === 'inches') {
        // Length x Width in inches, convert to sq ft
        const lengthInches = parseFloat(lengthField.value) || 0;
        const widthInches = parseFloat(widthField.value) || 0;
        // Convert inches to feet first (divide by 12), then calculate area
        sqft = (lengthInches / 12) * (widthInches / 12);
    }

    return sqft;
}

/**
 * Calculate the quote based on current inputs
 */
function calculateQuote(event) {
    event.preventDefault();

    const surfaceType = getSelectedSurfaceType();
    const unit = getSelectedUnit();
    const sqft = convertToSqFt(unit);

    // Validate input
    if (sqft <= 0) {
        alert('Please enter valid dimensions greater than zero.');
        return;
    }

    // Get pricing info
    const surfaceInfo = PRICING[surfaceType];
    const totalPrice = sqft * surfaceInfo.price;

    // Update result display
    resultSurface.textContent = surfaceInfo.name;
    resultArea.textContent = `${sqft.toFixed(2)} sq ft`;
    resultPricePerSqft.textContent = `$${surfaceInfo.price}/sq ft`;
    resultTotal.textContent = `$${totalPrice.toLocaleString('en-US', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
    })}`;

    // Show result card with animation
    quoteResult.classList.remove('hidden');
    quoteResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Handle unit type change
 */
function handleUnitChange() {
    const unit = getSelectedUnit();

    if (unit === 'sqft') {
        sqftInput.classList.remove('hidden');
        dimensionInput.classList.add('hidden');
        // Clear dimension fields
        lengthField.value = '';
        widthField.value = '';
    } else {
        sqftInput.classList.add('hidden');
        dimensionInput.classList.remove('hidden');
        // Clear sqft field
        totalSqftField.value = '';
    }

    // Hide result when changing units
    quoteResult.classList.add('hidden');
}

/**
 * Reset the form and hide result
 */
function resetQuote() {
    // Reset form values
    totalSqftField.value = '';
    lengthField.value = '';
    widthField.value = '';

    // Hide result
    quoteResult.classList.add('hidden');

    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Initialize event listeners
 */
function init() {
    // Form submit
    quoteForm.addEventListener('submit', calculateQuote);

    // Reset button
    resetBtn.addEventListener('click', resetQuote);

    // Unit type change
    const unitRadios = document.querySelectorAll('input[name="unit"]');
    unitRadios.forEach(radio => {
        radio.addEventListener('change', handleUnitChange);
    });

    // Surface type change - hide result when changing
    const surfaceRadios = document.querySelectorAll('input[name="surfaceType"]');
    surfaceRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            quoteResult.classList.add('hidden');
        });
    });

    // Real-time input validation - allow only positive numbers
    const numberInputs = document.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('input', () => {
            if (parseFloat(input.value) < 0) {
                input.value = '';
            }
        });
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);

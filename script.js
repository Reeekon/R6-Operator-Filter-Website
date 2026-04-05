// Operator Database
const operators = [
    {
        name: "Sentry",
        roles: ["support"],
        gadgets: ["Observation Blocker", "C4", "Bulletproof Camera", "Proximity Alarm", "Barbed Wire", "Deployable Shield", "Impact Grenade"],
        weapons: ["ACOG", "Realistic Shotgun", "Secondary Shotgun"],
        specialShotgun: false
    },
    {
        name: "Smoke",
        roles: ["plant denial", "time waste"],
        gadgets: ["Barbed Wire", "Proximity Alarm"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Mute",
        roles: ["info denial"],
        gadgets: ["C4", "Bulletproof Camera"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Castle",
        roles: ["support"],
        gadgets: ["Bulletproof Camera", "Proximity Alarm"],
        weapons: ["Realistic Shotgun", "Secondary Shotgun"],
        specialShotgun: false
    },
    {
        name: "Pulse",
        roles: ["roamer", "info"],
        gadgets: ["C4", "Deployable Shield", "Observation Blocker"],
        weapons: ["Any Shotgun", "Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Doc",
        roles: ["support", "info"],
        gadgets: ["Bulletproof Camera", "Barbed Wire"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Rook",
        roles: ["support"],
        gadgets: ["C4", "Impact Grenade", "Proximity Alarm"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Kapkan",
        roles: ["trap"],
        gadgets: ["Barbed Wire", "Bulletproof Camera"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Tachanka",
        roles: ["plant denial"],
        gadgets: ["Deployable Shield", "Barbed Wire", "Proximity Alarm"],
        weapons: ["Realistic Shotgun", "Special Shotgun"],
        specialShotgun: true
    },
    {
        name: "Jager",
        roles: ["burns", "support"],
        gadgets: ["Bulletproof Camera", "Observation Blocker"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Bandit",
        roles: ["wall denial"],
        gadgets: ["C4", "Barbed Wire"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Frost",
        roles: ["trap"],
        gadgets: ["Deployable Shield", "Bulletproof Camera"],
        weapons: ["Realistic Shotgun", "Secondary Shotgun"],
        specialShotgun: false
    },
    {
        name: "Valkyrie",
        roles: ["info"],
        gadgets: ["C4", "Impact Grenade"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Caveira",
        roles: ["roamer", "info"],
        gadgets: ["Impact Grenade", "Proximity Alarm", "Observation Blocker"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Echo",
        roles: ["info"],
        gadgets: ["Deployable Shield", "Impact Grenade"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Mira",
        roles: ["power positions", "wall denial", "support"],
        gadgets: ["C4", "Proximity Alarm"],
        weapons: ["Realistic Shotgun", "Secondary Shotgun"],
        specialShotgun: false
    },
    {
        name: "Lesion",
        roles: ["trap"],
        gadgets: ["Bulletproof Camera", "Observation Blocker"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Ela",
        roles: ["trap"],
        gadgets: ["Deployable Shield", "Barbed Wire", "Impact Grenade"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Vigil",
        roles: ["roamer"],
        gadgets: ["Impact Grenade", "Bulletproof Camera"],
        weapons: ["Special Shotgun"],
        specialShotgun: true
    },
    {
        name: "Maestro",
        roles: ["plant denial", "info"],
        gadgets: ["Observation Blocker", "Barbed Wire", "Impact Grenade"],
        weapons: ["ACOG", "Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Alibi",
        roles: ["roamer", "info"],
        gadgets: ["Proximity Alarm", "Observation Blocker"],
        weapons: ["ACOG"],
        specialShotgun: false
    },
    {
        name: "Clash",
        roles: ["power positions", "support"],
        gadgets: ["Barbed Wire", "Impact Grenade"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Kaid",
        roles: ["wall denial"],
        gadgets: ["C4", "Barbed Wire", "Observation Blocker"],
        weapons: ["ACOG","Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Mozzie",
        roles: ["roamer", "info denial", "info"],
        gadgets: ["C4", "Barbed Wire", "Impact Grenade"],
        weapons: ["Realistic Shotgun", "Secondary Shotgun"],
        specialShotgun: false
    },
    {
        name: "Warden",
        roles: ["power positions", "support"],
        gadgets: ["Deployable Shield", "C4", "Observation Blocker"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Goyo",
        roles: ["time waste", "plant denial"],
        gadgets: ["Impact Grenade", "Bulletproof Camera", "Proximity Alarm"],
        weapons: ["ACOG", "Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Wamai",
        roles: ["burns", "support"],
        gadgets: ["Impact Grenade", "Proximity Alarm"],
        weapons: ["Realistic Shotgun", "Secondary Shotgun"],
        specialShotgun: false
    },
    {
        name: "Oryx",
        roles: ["roamer"],
        gadgets: ["Barbed Wire", "Proximity Alarm"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Melusi",
        roles: ["trap"],
        gadgets: ["Bulletproof Camera", "Impact Grenade"],
        weapons: ["Realistic Shotgun", "Secondary Shotgun"],
        specialShotgun: false
    },
    {
        name: "Aruni",
        roles: ["trap"],
        gadgets: ["Barbed Wire", "Bulletproof Camera"],
        weapons: ["ACOG", "Secondary Shotgun", "Special Shotgun"],
        specialShotgun: true
    },
    {
        name: "Thunderbird",
        roles: ["support"],
        gadgets: ["Deployable Shield", "Barbed Wire", "Bulletproof Camera"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Thorn",
        roles: ["trap"],
        gadgets: ["Deployable Shield", "Barbed Wire"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Azami",
        roles: ["power positions", "support"],
        gadgets: ["Barbed Wire", "Impact Grenade"],
        weapons: ["ACOG"],
        specialShotgun: false
    },
    {
        name: "Solis",
        roles: ["roamer", "info denial", "info"],
        gadgets: ["Proximity Alarm", "Impact Grenade"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Fenrir",
        roles: ["trap"],
        gadgets: ["Bulletproof Camera", "Observation Blocker"],
        weapons: ["Realistic Shotgun"],
        specialShotgun: false
    },
    {
        name: "Tubarao",
        roles: ["wall denial", "time waste"],
        gadgets: ["C4", "Proximity Alarm"],
        weapons: ["ACOG", "Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Skopos",
        roles: ["roamer", "info"],
        gadgets: ["Impact Grenade", "Proximity Alarm"],
        weapons: ["Any Shotgun"],
        specialShotgun: false
    },
    {
        name: "Denari",
        roles: ["trap"],
        gadgets: ["Observation Blocker", "Deployable Shield"],
        weapons: ["Realistic Shotgun", "Secondary Shotgun", "Special Shotgun"],
        specialShotgun: true
    }
];

// Filter state
let activeFilters = {
    gadget: [],
    weapon: [],
    strategic: []
};

// Special logic rules
const specialRules = {
    'C4': 'plant denial',
    'Deployable Shield': 'power positions',
    'Barbed Wire': 'trap',
    'Proximity Alarm': 'trap'
};

// Highlight colors
const highlightColors = {
    'C4': 'highlight-dark-blue',
    'Deployable Shield': 'highlight-purple',
    'Barbed Wire': 'highlight-green',
    'Proximity Alarm': 'highlight-red',
    'Observation Blocker': 'highlight-gray'
};

// DOM elements
const operatorGrid = document.getElementById('operator-grid');
const resultsCount = document.getElementById('results-count');
const noResults = document.getElementById('no-results');
const clearFiltersBtn = document.getElementById('clear-filters');
const filterCheckboxes = document.querySelectorAll('input[type="checkbox"]');

// Initialize
function init() {
    setupEventListeners();
    renderOperators();
}

// Setup event listeners
function setupEventListeners() {
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleFilterChange);
    });
    
    clearFiltersBtn.addEventListener('click', clearAllFilters);
}

// Handle filter change
function handleFilterChange(event) {
    const checkbox = event.target;
    const category = checkbox.dataset.category;
    const filter = checkbox.dataset.filter;
    const label = checkbox.closest('label');
    
    if (checkbox.checked) {
        if (!activeFilters[category].includes(filter)) {
            activeFilters[category].push(filter);
        }
        label.classList.add('active-filter');
    } else {
        activeFilters[category] = activeFilters[category].filter(f => f !== filter);
        label.classList.remove('active-filter');
    }
    
    renderOperators();
}

// Clear all filters
function clearAllFilters() {
    filterCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
        const label = checkbox.closest('label');
        if (label) {
            label.classList.remove('active-filter');
        }
    });
    
    activeFilters = {
        gadget: [],
        weapon: [],
        strategic: []
    };
    
    renderOperators();
}

// Get role priority index for an operator given a strategic filter
// Returns 0 for primary, 1 for secondary, 2+ for tertiary, -1 if no match
function getRolePriorityIndex(operator, strategicFilter) {
    const normalizedFilter = strategicFilter.toLowerCase()
        .replace('traps', 'trap')
        .replace('roamers', 'roamer')
        .replace('power positions', 'powerpositions')
        .replace(/\s+/g, '');
    
    for (let i = 0; i < operator.roles.length; i++) {
        const role = operator.roles[i];
        const normalizedRole = role.toLowerCase().replace(/\s+/g, '');
        if (normalizedRole === normalizedFilter || role.toLowerCase() === strategicFilter.toLowerCase()) {
            return i;
        }
    }
    return -1;
}

// Sort operators by role priority when strategic filters are active
function sortOperatorsByRolePriority(operators) {
    if (activeFilters.strategic.length === 0) {
        return operators;
    }
    
    return operators.slice().sort((a, b) => {
        // Find the best (lowest) priority index for each operator
        let aBestPriority = Infinity;
        let bBestPriority = Infinity;
        
        for (const strategic of activeFilters.strategic) {
            const aPriority = getRolePriorityIndex(a, strategic);
            const bPriority = getRolePriorityIndex(b, strategic);
            
            if (aPriority !== -1 && aPriority < aBestPriority) {
                aBestPriority = aPriority;
            }
            if (bPriority !== -1 && bPriority < bBestPriority) {
                bBestPriority = bPriority;
            }
        }
        
        // Lower priority index = higher importance (primary before secondary)
        if (aBestPriority !== bBestPriority) {
            return aBestPriority - bBestPriority;
        }
        
        // If same priority, operator with fewer roles comes first
        // (e.g., Oryx with only ["roamer"] comes before Caveira with ["roamer", "info"])
        return a.roles.length - b.roles.length;
    });
}

// Filter operators
function filterOperators() {
    const hasAnyFilters = Object.values(activeFilters).some(filters => filters.length > 0);
    
    if (!hasAnyFilters) {
        return operators;
    }
    
    const filtered = operators.filter(operator => {
        // Check gadget filters - AND logic (must have ALL selected gadgets)
        const gadgetMatch = activeFilters.gadget.length === 0 || 
            activeFilters.gadget.every(gadget => {
                if (operator.gadgets.includes(gadget)) return true;
                
                // Special logic rules
                if (specialRules[gadget]) {
                    return operator.roles.includes(specialRules[gadget]);
                }
                
                return false;
            });
        
        // Check weapon filters - AND logic (must have ALL selected weapons)
        const weaponMatch = activeFilters.weapon.length === 0 || 
            activeFilters.weapon.every(weapon => {
                // If Any Shotgun is selected, match any shotgun type
                if (weapon === 'Any Shotgun') {
                    return hasAnyShotgunType(operator);
                }
                // Otherwise, exact match
                return operator.weapons.includes(weapon);
            });
        
        // Check strategic filters - AND logic (must match ALL selected strategic roles)
        const strategicMatch = activeFilters.strategic.length === 0 || 
            activeFilters.strategic.every(strategic => {
                // Normalize filter value to match role format
                const normalizedFilter = strategic.toLowerCase()
                    .replace('traps', 'trap')
                    .replace('roamers', 'roamer')
                    .replace('power positions', 'powerpositions')
                    .replace(/\s+/g, '');
                
                // Check if any role matches the normalized filter
                return operator.roles.some(role => {
                    const normalizedRole = role.toLowerCase().replace(/\s+/g, '');
                    return normalizedRole === normalizedFilter || role.toLowerCase() === strategic.toLowerCase();
                });
            });
        
        // AND logic across categories
        return gadgetMatch && weaponMatch && strategicMatch;
    });
    
    // Sort by role priority if strategic filters are active
    return sortOperatorsByRolePriority(filtered);
}

// Strategic tag styles mapping
const strategicTagStyles = {
    'wall denial': { background: '#8A6A3A', color: '#fff' },
    'plant denial': { background: '#38761d', color: '#fff' },
    'burns': { background: '#00FFFF', color: '#000' },
    'trap': { background: '#FF5F1F', color: '#fff' },
    'time waste': { background: '#39FF14', color: '#000' },
    'roamer': { background: '#FF073A', color: '#fff' },
    'info denial': { background: '#333333', color: '#fff' },
    'support': { background: '#FFFFFF', color: '#000' },
    'info': { background: '#FFFF33', color: '#000' },
    'power positions': { background: '#BC13FE', color: '#fff' }
};

// Get highlight class for operator - based on first strategic tag
function getHighlightClass(operator) {
    // Use first strategic role for card color
    if (operator.roles.length > 0) {
        const firstRole = operator.roles[0];
        const colorMap = {
            'wall denial': 'tag-wall-denial',
            'plant denial': 'tag-plant-denial',
            'burns': 'tag-burns',
            'trap': 'tag-traps',
            'time waste': 'tag-time-waste',
            'roamer': 'tag-roamer',
            'info denial': 'tag-info-denial',
            'support': 'tag-support',
            'info': 'tag-info',
            'power positions': 'tag-powerposition'
        };
        if (colorMap[firstRole]) {
            return colorMap[firstRole];
        }
    }
    return '';
}

// Render operators
function renderOperators() {
    const filteredOperators = filterOperators();
    
    // Update results count
    resultsCount.textContent = `Showing ${filteredOperators.length} of ${operators.length} operators`;
    
    // Show/hide no results message
    noResults.style.display = filteredOperators.length === 0 ? 'block' : 'none';
    
    // Clear and render grid
    operatorGrid.innerHTML = '';
    
    filteredOperators.forEach(operator => {
        const operatorCard = createOperatorCard(operator);
        operatorGrid.appendChild(operatorCard);
    });
}

// Helper function to check if a gadget matches active gadget filters
function isGadgetHighlighted(gadget) {
    return activeFilters.gadget.includes(gadget);
}

// Helper function to check if a weapon matches active weapon filters
function isWeaponHighlighted(weapon) {
    return activeFilters.weapon.includes(weapon);
}

// Helper function to check if operator has any shotgun type
function hasAnyShotgunType(operator) {
    return operator.weapons.some(w => 
        w === 'Any Shotgun' || 
        w === 'Realistic Shotgun' || 
        w === 'Secondary Shotgun' || 
        w === 'Special Shotgun'
    );
}

// Helper function to check if Any Shotgun filter should highlight this weapon
function isAnyShotgunFilterActive(operator) {
    if (!activeFilters.weapon.includes('Any Shotgun')) {
        return false;
    }
    // If Any Shotgun is selected, highlight any shotgun type
    return hasAnyShotgunType(operator);
}

// Create operator card
function createOperatorCard(operator) {
    const card = document.createElement('div');
    const highlightClass = getHighlightClass(operator);
    
    card.className = `operator-card ${highlightClass}`;
    
    // Create colored role tags (no highlighting for strategic filters)
    // Order: primary first, then secondary, then tertiary+
    const roleTags = operator.roles.map(role => {
        const style = strategicTagStyles[role] || { background: '#404040', color: '#e0e0e0' };
        return `<span class="tag" style="background: ${style.background}; color: ${style.color};">${role}</span>`;
    }).join('');
    
    // Create gadget list with highlighting
    const gadgetList = operator.gadgets.map(gadget => {
        const highlighted = isGadgetHighlighted(gadget);
        return `<li>${highlighted ? `<span class="filter-text-highlight">${gadget}</span>` : gadget}</li>`;
    }).join('');
    
    // Filter weapons for display - hide "Any Shotgun" if Realistic or Secondary is present
    const hasRealistic = operator.weapons.includes('Realistic Shotgun');
    const hasSecondary = operator.weapons.includes('Secondary Shotgun');
    const hasSpecial = operator.weapons.includes('Special Shotgun');
    const hasSpecificShotgun = hasRealistic || hasSecondary || hasSpecial;
    
    const displayWeapons = operator.weapons.filter(weapon => {
        // Hide "Any Shotgun" if any specific shotgun type is present
        if (weapon === 'Any Shotgun' && hasSpecificShotgun) {
            return false;
        }
        return true;
    });
    
    // Create weapon list with highlighting
    const weaponList = displayWeapons.map(weapon => {
        // Check if this weapon should be highlighted
        let highlighted = isWeaponHighlighted(weapon);
        // If Any Shotgun filter is active and this is a shotgun type, highlight it
        if (!highlighted && weapon !== 'ACOG' && isAnyShotgunFilterActive(operator)) {
            highlighted = true;
        }
        return `<li>${highlighted ? `<span class="filter-text-highlight">${weapon}</span>` : weapon}</li>`;
    }).join('');
    
    card.innerHTML = `
        <h3 class="operator-name">${operator.name}</h3>
        <div class="operator-tags">
            ${roleTags}
        </div>
        <div class="operator-details">
            <h4>Gadgets:</h4>
            <ul>
                ${gadgetList}
            </ul>
            <h4>Weapons:</h4>
            <ul>
                ${weaponList}
            </ul>
        </div>
    `;
    
    return card;
}

// Initialize the app
init();

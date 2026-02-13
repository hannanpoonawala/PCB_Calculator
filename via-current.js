function calculateViaCurrent() {
    const diameter = parseFloat(document.getElementById('viaDiameter').value);
    const plating = parseFloat(document.getElementById('viaPlating').value);
    const tempRiseInput = parseFloat(document.getElementById('viaTempRise').value);

    if (isNaN(diameter) || diameter <= 0) {
        showResult('viaCurrentResult', 'Please enter a valid via diameter.', true);
        return;
    }

    if (isNaN(plating) || plating <= 0) {
        showResult('viaCurrentResult', 'Please enter a valid plating thickness.', true);
        return;
    }

    if (isNaN(tempRiseInput) || tempRiseInput <= 0) {
        showResult('viaCurrentResult', 'Please enter a valid temperature rise.', true);
        return;
    }

    // Convert temperature rise to Celsius
    const tempRise = getTempInCelsius(tempRiseInput) - (currentTempUnit === 'celsius' ? 0 : getTempInCelsius(0));

    // Calculate via barrel area
    const outerDiameter = diameter + (2 * plating / 1000); // Convert µm to mm
    const barrelArea = Math.PI * ((outerDiameter / 2) ** 2 - (diameter / 2) ** 2);

    // Convert to square mils
    const barrelAreaMils = barrelArea / (0.0254 ** 2);

    // Use IPC-2152 approximation for via current
    // Current = k * Area^0.725 * TempRise^0.44
    const k = 0.024; // Internal layer coefficient (conservative)
    const current = k * Math.pow(barrelAreaMils, 0.725) * Math.pow(tempRise, 0.44);

    // Create visual representation
    const visualHTML = `
        <div class="visual-container">
            <div class="visual-title">Via Cross-Section View</div>
            <div class="via-visual">
                <svg class="via-diagram" viewBox="0 0 500 400" style="background: #fafafa;">
                    <defs>
                        <marker id="arrowEnd" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                            <polygon points="0 0, 8 4, 0 8" fill="#1a56db"/>
                        </marker>
                        <marker id="arrowStart" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
                            <polygon points="8 0, 0 4, 8 8" fill="#1a56db"/>
                        </marker>
                        <linearGradient id="copperGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style="stop-color:#d4a574;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#b8860b;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#d4a574;stop-opacity:1" />
                        </linearGradient>
                        <linearGradient id="pcbGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#3a6838;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#2d5129;stop-opacity:1" />
                        </linearGradient>
                        <radialGradient id="holeGrad">
                            <stop offset="0%" style="stop-color:#2a2a2a;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
                        </radialGradient>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/>
                        </filter>
                    </defs>
                    
                    <!-- Top PCB Layer -->
                    <rect x="80" y="80" width="340" height="35" fill="url(#pcbGrad)" stroke="#1f3a1d" stroke-width="1.5" filter="url(#shadow)"/>
                    <text x="100" y="102" fill="#fff" font-size="11" font-weight="600" opacity="0.9">Top Layer</text>
                    
                    <!-- Via barrel (copper plating) -->
                    <rect x="${250 - 35 - plating/3}" y="80" width="${70 + plating/1.5}" height="180" 
                          fill="url(#copperGrad)" stroke="#6b4d00" stroke-width="1.5" filter="url(#shadow)"/>
                    
                    <!-- Drilled hole -->
                    <rect x="${250 - 35}" y="80" width="70" height="180" fill="url(#holeGrad)" stroke="#000" stroke-width="1"/>
                    
                    <!-- Bottom PCB Layer -->
                    <rect x="80" y="260" width="340" height="35" fill="url(#pcbGrad)" stroke="#1f3a1d" stroke-width="1.5" filter="url(#shadow)"/>
                    <text x="100" y="282" fill="#fff" font-size="11" font-weight="600" opacity="0.9">Bottom Layer</text>
                    
                    <!-- Copper pad on top -->
                    <ellipse cx="250" cy="80" rx="50" ry="12" fill="#b8860b" stroke="#6b4d00" stroke-width="1.5" opacity="0.9"/>
                    
                    <!-- Copper pad on bottom -->
                    <ellipse cx="250" cy="295" rx="50" ry="12" fill="#b8860b" stroke="#6b4d00" stroke-width="1.5" opacity="0.9"/>
                    
                    <!-- Plating thickness dimension (left side) -->
                    <line x1="${240 - 35 - plating/3}" y1="170" x2="${240 - 35}" y1="170" 
                          stroke="#0e7490" stroke-width="2" marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <line x1="${240 - 35 - plating/3}" y1="165" x2="${240 - 35 - plating/3}" y1="175" stroke="#0e7490" stroke-width="1.5"/>
                    <line x1="${240 - 35}" y1="165" x2="${240 - 35}" y1="175" stroke="#0e7490" stroke-width="1.5"/>
                    
                    <!-- Plating label -->
                    <rect x="${170 - plating/3}" y="162" width="55" height="18" fill="white" stroke="#0e7490" stroke-width="1" rx="3"/>
                    <text x="${197.5 - plating/3}" y="174" text-anchor="middle" fill="#0e7490" font-size="11" font-weight="600">
                        ${plating}µm
                    </text>
                    
                    <!-- Hole diameter dimension (right side) -->
                    <line x1="${260 + 35}" y1="100" x2="${260 + 35}" y1="240" 
                          stroke="#1a56db" stroke-width="2" marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <line x1="${255 + 35}" y1="100" x2="${265 + 35}" y1="100" stroke="#1a56db" stroke-width="1.5"/>
                    <line x1="${255 + 35}" y1="240" x2="${265 + 35}" y1="240" stroke="#1a56db" stroke-width="1.5"/>
                    
                    <!-- Hole diameter label -->
                    <rect x="${310}" y="162" width="85" height="18" fill="white" stroke="#1a56db" stroke-width="1" rx="3"/>
                    <text x="${352.5}" y="174" text-anchor="middle" fill="#1a56db" font-size="11" font-weight="600">
                        Ø ${formatLength(diameter)}
                    </text>
                    
                    <!-- Outer diameter dimension -->
                    <line x1="145" y1="70" x2="145" y2="305" 
                          stroke="#10b981" stroke-width="2" stroke-dasharray="5,3" opacity="0.7"/>
                    <rect x="60" y="180" width="75" height="18" fill="white" stroke="#10b981" stroke-width="1" rx="3"/>
                    <text x="97.5" y="192" text-anchor="middle" fill="#10b981" font-size="11" font-weight="600">
                        Ø ${formatLength(outerDiameter)}
                    </text>
                    
                    <!-- Current flow indicator -->
                    <g transform="translate(70, 330)">
                        <rect x="0" y="0" width="360" height="50" fill="#eff6ff" stroke="#3f83f8" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                        <path d="M 20,25 L 340,25" stroke="#dc2626" stroke-width="3" marker-end="url(#arrowEnd)"/>
                        <circle cx="20" cy="25" r="5" fill="#dc2626"/>
                        <text x="180" y="20" text-anchor="middle" fill="#374151" font-size="11" font-weight="600">Current Capacity</text>
                        <text x="180" y="38" text-anchor="middle" fill="#dc2626" font-size="15" font-weight="700">${current.toFixed(2)} A</text>
                    </g>
                    
                    <!-- Title annotations -->
                    <text x="250" y="30" text-anchor="middle" fill="#374151" font-size="12" font-weight="600">
                        Plated Through-Hole Via
                    </text>
                    <text x="250" y="50" text-anchor="middle" fill="#6b7280" font-size="10" font-weight="500" font-style="italic">
                        Temperature Rise: ${tempRise.toFixed(1)}°C | Barrel Area: ${barrelAreaMils.toFixed(2)} sq mils
                    </text>
                </svg>
            </div>
        </div>
    `;

    let resultHTML = `
        <div class="result">
            <h3>Via Current Capacity</h3>
            <div class="result-item">
                <span class="result-label">Maximum Current:</span>
                <span class="result-value">${current.toFixed(2)} A</span>
            </div>
            <div class="result-item">
                <span class="result-label">Barrel Area:</span>
                <span class="result-value">${barrelAreaMils.toFixed(2)} sq mils</span>
            </div>
            <div class="result-item">
                <span class="result-label">Outer Diameter:</span>
                <span class="result-value">${formatLengthDual(outerDiameter)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Hole Diameter:</span>
                <span class="result-value">${formatLengthDual(diameter)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Recommended with 25% derating:</span>
                <span class="result-value">${(current * 0.75).toFixed(2)} A</span>
            </div>
        </div>
        ${visualHTML}
        <div class="info-box">
            <p><strong>Recommendation:</strong> For high current applications, use multiple vias in parallel. 
            Each via contributes approximately to the total current capacity. Consider derating by 20-30% for reliability.</p>
        </div>
    `;

    document.getElementById('viaCurrentResult').innerHTML = resultHTML;
}
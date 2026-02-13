function calculateTrackWidth() {
    const current = parseFloat(document.getElementById('current').value);
    const ambientTempInput = parseFloat(document.getElementById('ambientTemp').value);
    const tempRiseInput = parseFloat(document.getElementById('tempRise').value);
    const copperOz = parseFloat(document.getElementById('copperThickness').value);
    const trackType = document.getElementById('trackType').value;

    if (isNaN(current) || current <= 0) {
        showResult('trackWidthResult', 'Please enter a valid current value.', true);
        return;
    }

    if (isNaN(ambientTempInput)) {
        showResult('trackWidthResult', 'Please enter a valid ambient temperature.', true);
        return;
    }

    if (isNaN(tempRiseInput) || tempRiseInput <= 0) {
        showResult('trackWidthResult', 'Please enter a valid temperature rise.', true);
        return;
    }

    // Convert temperatures to Celsius for calculation
    const ambientTemp = getTempInCelsius(ambientTempInput);
    const tempRise = getTempInCelsius(tempRiseInput) - (currentTempUnit === 'celsius' ? 0 : getTempInCelsius(0));
    const maxTemp = ambientTemp + tempRise;

    // Convert copper oz to thickness in mils (1 oz = 1.37 mils)
    const copperThicknessMils = copperOz * 1.37;

    // IPC-2152 formula for track width
    let k, b, c;
    if (trackType === 'external') {
        k = 0.048;
        b = 0.44;
        c = 0.725;
    } else {
        k = 0.024;
        b = 0.44;
        c = 0.725;
    }

    // Calculate cross-sectional area in square mils
    const area = Math.pow(current / (k * Math.pow(tempRise, b)), 1 / c);

    // Calculate track width in mils
    const trackWidthMils = area / copperThicknessMils;

    // Convert to mm
    const trackWidthMM = trackWidthMils * 0.0254;

    // Calculate resistance (approximate)
    const resistivity = 1.724e-8; // Ohm-meter for copper at 20°C
    const lengthM = 0.1; // Assume 10cm for reference
    const areaM2 = (trackWidthMM / 1000) * (copperOz * 0.035 / 1000);
    const resistance = (resistivity * lengthM) / areaM2;

    // Calculate voltage drop
    const voltageDrop = current * resistance;

    // Calculate power dissipation
    const power = current * current * resistance;

    // Create visual representation
    const visualWidth = Math.min(200, Math.max(40, trackWidthMM * 30));
    const copperHeight = Math.max(8, copperThicknessMils * 1.5);
    const visualHTML = `
        <div class="visual-container">
            <div class="visual-title">Track Cross-Section View</div>
            <div class="track-visual">
                <svg class="pcb-cross-section" viewBox="0 0 500 350" style="background: #fafafa;">
                    <defs>
                        <marker id="arrowEnd" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                            <polygon points="0 0, 8 4, 0 8" fill="#1a56db"/>
                        </marker>
                        <marker id="arrowStart" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
                            <polygon points="8 0, 0 4, 8 8" fill="#1a56db"/>
                        </marker>
                        <linearGradient id="copperGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#d4a574;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#b8860b;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#8b6914;stop-opacity:1" />
                        </linearGradient>
                        <linearGradient id="pcbGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#3a6838;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#2d5129;stop-opacity:1" />
                        </linearGradient>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/>
                        </filter>
                    </defs>
                    
                    <!-- PCB Substrate -->
                    <rect x="50" y="180" width="400" height="80" fill="url(#pcbGrad)" stroke="#1f3a1d" stroke-width="1.5" filter="url(#shadow)"/>
                    <text x="250" y="225" text-anchor="middle" fill="#fff" font-size="11" font-weight="500" opacity="0.8">FR-4 Substrate (1.6mm)</text>
                    
                    <!-- Copper Track with 3D effect -->
                    <rect x="${250 - visualWidth/2}" y="${180 - copperHeight}" width="${visualWidth}" height="${copperHeight}" 
                          fill="url(#copperGrad)" stroke="#6b4d00" stroke-width="1.5" filter="url(#shadow)"/>
                    
                    <!-- Top highlight for 3D effect -->
                    <rect x="${250 - visualWidth/2 + 2}" y="${180 - copperHeight + 1}" width="${visualWidth - 4}" height="2" 
                          fill="#f4d89f" opacity="0.6"/>
                    
                    <!-- Width dimension line -->
                    <line x1="${250 - visualWidth/2}" y1="${155 - copperHeight}" 
                          x2="${250 + visualWidth/2}" y1="${155 - copperHeight}" 
                          stroke="#1a56db" stroke-width="2" marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <line x1="${250 - visualWidth/2}" y1="${160 - copperHeight}" x2="${250 - visualWidth/2}" y1="${150 - copperHeight}" stroke="#1a56db" stroke-width="1.5"/>
                    <line x1="${250 + visualWidth/2}" y1="${160 - copperHeight}" x2="${250 + visualWidth/2}" y1="${150 - copperHeight}" stroke="#1a56db" stroke-width="1.5"/>
                    
                    <!-- Width label with background -->
                    <rect x="${240 - formatLength(trackWidthMM).length * 3}" y="${135 - copperHeight}" width="${formatLength(trackWidthMM).length * 6 + 20}" height="20" fill="white" stroke="#1a56db" stroke-width="1" rx="3"/>
                    <text x="250" y="${148 - copperHeight}" text-anchor="middle" fill="#1a56db" font-size="13" font-weight="600">
                        W = ${formatLength(trackWidthMM)}
                    </text>
                    
                    <!-- Thickness dimension -->
                    <line x1="${260 + visualWidth/2}" y1="${180 - copperHeight}" 
                          x2="${260 + visualWidth/2}" y1="180" 
                          stroke="#0e7490" stroke-width="2" marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <line x1="${255 + visualWidth/2}" y1="${180 - copperHeight}" x2="${265 + visualWidth/2}" y1="${180 - copperHeight}" stroke="#0e7490" stroke-width="1.5"/>
                    <line x1="${255 + visualWidth/2}" y1="180" x2="${265 + visualWidth/2}" y1="180" stroke="#0e7490" stroke-width="1.5"/>
                    
                    <!-- Thickness label -->
                    <rect x="${270 + visualWidth/2}" y="${172 - copperHeight/2}" width="70" height="18" fill="white" stroke="#0e7490" stroke-width="1" rx="3"/>
                    <text x="${305 + visualWidth/2}" y="${183 - copperHeight/2}" text-anchor="middle" fill="#0e7490" font-size="11" font-weight="600">
                        ${copperOz} oz Cu
                    </text>
                    
                    <!-- Current flow indicator -->
                    <g transform="translate(100, 300)">
                        <rect x="0" y="0" width="300" height="30" fill="#eff6ff" stroke="#3f83f8" stroke-width="1.5" rx="4"/>
                        <path d="M 20,15 L 280,15" stroke="#dc2626" stroke-width="3" marker-end="url(#arrowEnd)"/>
                        <circle cx="20" cy="15" r="5" fill="#dc2626"/>
                        <text x="150" y="12" text-anchor="middle" fill="#374151" font-size="11" font-weight="600">Current Flow</text>
                        <text x="150" y="25" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">${current} A</text>
                    </g>
                    
                    <!-- Temperature indicator -->
                    <g transform="translate(50, 40)">
                        <rect x="0" y="0" width="140" height="50" fill="white" stroke="#f59e0b" stroke-width="2" rx="5" filter="url(#shadow)"/>
                        <text x="70" y="18" text-anchor="middle" fill="#374151" font-size="10" font-weight="600">Ambient</text>
                        <text x="70" y="32" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="700">${formatTemp(ambientTemp)}</text>
                        <text x="70" y="46" text-anchor="middle" fill="#374151" font-size="9">+ Rise ${formatTemp(tempRise)}</text>
                    </g>
                    
                    <g transform="translate(210, 40)">
                        <rect x="0" y="0" width="140" height="50" fill="white" stroke="#dc2626" stroke-width="2" rx="5" filter="url(#shadow)"/>
                        <text x="70" y="18" text-anchor="middle" fill="#374151" font-size="10" font-weight="600">Maximum</text>
                        <text x="70" y="36" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="700">${formatTemp(maxTemp)}</text>
                    </g>
                    
                    <!-- Layer label -->
                    <text x="250" y="105" text-anchor="middle" fill="#6b7280" font-size="10" font-weight="500" font-style="italic">
                        ${trackType === 'external' ? 'External Layer (Better Heat Dissipation)' : 'Internal Layer (Limited Heat Dissipation)'}
                    </text>
                </svg>
            </div>
        </div>
    `;

    let resultHTML = `
        <div class="result">
            <h3>Calculation Results</h3>
            <div class="result-item">
                <span class="result-label">Minimum Track Width:</span>
                <span class="result-value">${formatLengthDual(trackWidthMM)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Cross-Sectional Area:</span>
                <span class="result-value">${area.toFixed(2)} sq mils</span>
            </div>
            <div class="result-item">
                <span class="result-label">Ambient Temperature:</span>
                <span class="result-value">${formatTemp(ambientTemp)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Maximum Temperature:</span>
                <span class="result-value">${formatTemp(maxTemp)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Resistance (per 10cm):</span>
                <span class="result-value">${(resistance * 1000).toFixed(2)} mΩ</span>
            </div>
            <div class="result-item">
                <span class="result-label">Voltage Drop (per 10cm):</span>
                <span class="result-value">${(voltageDrop * 1000).toFixed(2)} mV</span>
            </div>
            <div class="result-item">
                <span class="result-label">Power Dissipation (per 10cm):</span>
                <span class="result-value">${power.toFixed(3)} W</span>
            </div>
        </div>
        ${visualHTML}
        <div class="info-box">
            <p><strong>Note:</strong> This calculation is based on IPC-2152 standard. Consider adding 20-30% margin for safety. 
            Actual temperature rise depends on ambient conditions, PCB stackup, and thermal management.</p>
        </div>
    `;

    document.getElementById('trackWidthResult').innerHTML = resultHTML;
}
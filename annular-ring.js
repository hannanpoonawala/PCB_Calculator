function calculateAnnularRing() {
    const padDiameter = parseFloat(document.getElementById('padDiameter').value);
    const drillDiameter = parseFloat(document.getElementById('drillDiameter').value);
    const pcbClass = parseInt(document.getElementById('pcbClass').value);

    if (isNaN(padDiameter) || padDiameter <= 0) {
        showResult('annularRingResult', 'Please enter a valid pad diameter.', true);
        return;
    }

    if (isNaN(drillDiameter) || drillDiameter <= 0) {
        showResult('annularRingResult', 'Please enter a valid drill diameter.', true);
        return;
    }

    if (drillDiameter >= padDiameter) {
        showResult('annularRingResult', 'Drill diameter must be smaller than pad diameter.', true);
        return;
    }

    // Calculate actual annular ring
    const annularRing = (padDiameter - drillDiameter) / 2;

    // Minimum annular ring requirements based on IPC-6012 class
    let minAnnularRing;
    let className;
    switch(pcbClass) {
        case 1:
            minAnnularRing = 0.05;
            className = "Class 1 (General Electronics)";
            break;
        case 2:
            minAnnularRing = 0.08;
            className = "Class 2 (Dedicated Service)";
            break;
        case 3:
            minAnnularRing = 0.13;
            className = "Class 3 (High Reliability)";
            break;
    }

    const isAcceptable = annularRing >= minAnnularRing;
    const marginPercent = ((annularRing - minAnnularRing) / minAnnularRing * 100).toFixed(1);

    // Create visual representation
    const padRadius = 70;
    const drillRadius = (drillDiameter / padDiameter) * padRadius;
    const ringWidth = padRadius - drillRadius;
    
    const visualHTML = `
        <div class="visual-container">
            <div class="visual-title">Annular Ring - Top View</div>
            <div class="annular-visual">
                <svg class="annular-diagram" viewBox="0 0 500 400" style="background: #fafafa;">
                    <defs>
                        <marker id="arrowEnd" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                            <polygon points="0 0, 8 4, 0 8" fill="${isAcceptable ? '#10b981' : '#dc2626'}"/>
                        </marker>
                        <marker id="arrowStart" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
                            <polygon points="8 0, 0 4, 8 8" fill="${isAcceptable ? '#10b981' : '#dc2626'}"/>
                        </marker>
                        <linearGradient id="copperGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#d4a574;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#b8860b;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#8b6914;stop-opacity:1" />
                        </linearGradient>
                        <radialGradient id="holeGrad">
                            <stop offset="0%" style="stop-color:#2a2a2a;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
                        </radialGradient>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/>
                        </filter>
                        <radialGradient id="padGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" style="stop-color:#fff;stop-opacity:0.3" />
                            <stop offset="100%" style="stop-color:transparent;stop-opacity:0" />
                        </radialGradient>
                    </defs>
                    
                    <!-- PCB substrate hint -->
                    <rect x="100" y="100" width="300" height="150" fill="#3a6838" opacity="0.15" rx="4"/>
                    
                    <!-- Copper pad with gradient -->
                    <circle cx="250" cy="175" r="${padRadius}" fill="url(#copperGrad)" stroke="#6b4d00" stroke-width="2" filter="url(#shadow)"/>
                    <circle cx="250" cy="175" r="${padRadius}" fill="url(#padGlow)"/>
                    
                    <!-- Drilled hole -->
                    <circle cx="250" cy="175" r="${drillRadius}" fill="url(#holeGrad)" stroke="#000" stroke-width="1.5"/>
                    
                    <!-- Annular ring highlight -->
                    ${isAcceptable ? 
                        `<circle cx="250" cy="175" r="${(padRadius + drillRadius)/2}" fill="none" 
                                 stroke="#10b981" stroke-width="3" stroke-dasharray="8,4" opacity="0.7"/>` : 
                        `<circle cx="250" cy="175" r="${(padRadius + drillRadius)/2}" fill="none" 
                                 stroke="#dc2626" stroke-width="3" stroke-dasharray="8,4" opacity="0.7"/>`
                    }
                    
                    <!-- Pad diameter dimension (horizontal) -->
                    <line x1="${250 - padRadius}" y1="290" x2="${250 + padRadius}" y1="290" 
                          stroke="#1a56db" stroke-width="2" marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <line x1="${250 - padRadius}" y1="285" x2="${250 - padRadius}" y2="295" stroke="#1a56db" stroke-width="2"/>
                    <line x1="${250 + padRadius}" y1="285" x2="${250 + padRadius}" y2="295" stroke="#1a56db" stroke-width="2"/>
                    
                    <!-- Pad diameter label -->
                    <rect x="200" y="300" width="100" height="22" fill="white" stroke="#1a56db" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                    <text x="250" y="312" text-anchor="middle" fill="#374151" font-size="10" font-weight="600">Pad Diameter</text>
                    <text x="250" y="322" text-anchor="middle" fill="#1a56db" font-size="12" font-weight="700">${formatLength(padDiameter)}</text>
                    
                    <!-- Drill diameter dimension (vertical) -->
                    <line x1="380" y1="${175 - drillRadius}" x2="380" y2="${175 + drillRadius}" 
                          stroke="#0e7490" stroke-width="2" marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <line x1="375" y1="${175 - drillRadius}" x2="385" y1="${175 - drillRadius}" stroke="#0e7490" stroke-width="2"/>
                    <line x1="375" y1="${175 + drillRadius}" x2="385" y1="${175 + drillRadius}" stroke="#0e7490" stroke-width="2"/>
                    
                    <!-- Drill diameter label -->
                    <rect x="390" y="163" width="90" height="22" fill="white" stroke="#0e7490" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                    <text x="435" y="174" text-anchor="middle" fill="#374151" font-size="10" font-weight="600">Drill Ø</text>
                    <text x="435" y="184" text-anchor="middle" fill="#0e7490" font-size="12" font-weight="700">${formatLength(drillDiameter)}</text>
                    
                    <!-- Annular ring dimension (radius) -->
                    <line x1="${250 + drillRadius}" y1="175" x2="${250 + padRadius}" y1="175" 
                          stroke="${isAcceptable ? '#10b981' : '#dc2626'}" stroke-width="3" 
                          marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <circle cx="${250 + drillRadius}" cy="175" r="5" fill="${isAcceptable ? '#10b981' : '#dc2626'}"/>
                    <circle cx="${250 + padRadius}" cy="175" r="5" fill="${isAcceptable ? '#10b981' : '#dc2626'}"/>
                    
                    <!-- Annular ring label with curved path -->
                    <path d="M ${250 + drillRadius + 10} 185 Q ${250 + (drillRadius + padRadius)/2} 210, ${250 + padRadius - 10} 185" 
                          fill="none" stroke="${isAcceptable ? '#10b981' : '#dc2626'}" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.6"/>
                    
                    <rect x="${220 + (drillRadius + padRadius)/2}" y="212" width="85" height="22" 
                          fill="white" stroke="${isAcceptable ? '#10b981' : '#dc2626'}" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                    <text x="${262.5 + (drillRadius + padRadius)/2}" y="223" text-anchor="middle" fill="#374151" font-size="10" font-weight="600">
                        Annular Ring
                    </text>
                    <text x="${262.5 + (drillRadius + padRadius)/2}" y="233" text-anchor="middle" 
                          fill="${isAcceptable ? '#10b981' : '#dc2626'}" font-size="12" font-weight="700">
                        ${formatLength(annularRing)}
                    </text>
                    
                    <!-- Status indicator -->
                    <g transform="translate(175, 340)">
                        <rect x="0" y="0" width="150" height="40" 
                              fill="${isAcceptable ? '#10b981' : '#dc2626'}" stroke="${isAcceptable ? '#059669' : '#b91c1c'}" 
                              stroke-width="2" rx="6" filter="url(#shadow)"/>
                        <text x="75" y="18" text-anchor="middle" fill="white" font-size="12" font-weight="600">
                            ${isAcceptable ? '✓ ACCEPTABLE' : '✗ TOO SMALL'}
                        </text>
                        <text x="75" y="32" text-anchor="middle" fill="white" font-size="10" font-weight="500">
                            ${className}
                        </text>
                    </g>
                    
                    <!-- Requirement indicator -->
                    <g transform="translate(50, 50)">
                        <rect x="0" y="0" width="180" height="28" fill="white" stroke="#6b7280" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                        <text x="90" y="13" text-anchor="middle" fill="#374151" font-size="10" font-weight="600">
                            Minimum Required
                        </text>
                        <text x="90" y="24" text-anchor="middle" fill="#6b7280" font-size="11" font-weight="600">
                            ${formatLength(minAnnularRing)}
                        </text>
                    </g>
                    
                    ${isAcceptable ? `
                    <g transform="translate(270, 50)">
                        <rect x="0" y="0" width="180" height="28" fill="#d1fae5" stroke="#10b981" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                        <text x="90" y="13" text-anchor="middle" fill="#065f46" font-size="10" font-weight="600">
                            Safety Margin
                        </text>
                        <text x="90" y="24" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">
                            +${marginPercent}%
                        </text>
                    </g>
                    ` : ''}
                    
                    <!-- Title -->
                    <text x="250" y="25" text-anchor="middle" fill="#374151" font-size="13" font-weight="600">
                        PCB Pad Design Validation
                    </text>
                </svg>
            </div>
        </div>
    `;

    let resultHTML = `
        <div class="result">
            <h3>Annular Ring Analysis</h3>
            <div class="result-item">
                <span class="result-label">Calculated Annular Ring:</span>
                <span class="result-value">${formatLengthDual(annularRing)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Minimum Required:</span>
                <span class="result-value">${formatLengthDual(minAnnularRing)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">PCB Class:</span>
                <span class="result-value">${className}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Status:</span>
                <span class="result-value" style="color: ${isAcceptable ? '#4caf50' : '#f44336'}">
                    ${isAcceptable ? '✓ ACCEPTABLE' : '✗ TOO SMALL'}
                </span>
            </div>
            ${isAcceptable ? `
            <div class="result-item">
                <span class="result-label">Safety Margin:</span>
                <span class="result-value">${marginPercent}% above minimum</span>
            </div>
            ` : ''}
        </div>
        ${visualHTML}
        ${isAcceptable ? `
        <div class="info-box">
            <p><strong>Good Design:</strong> Your annular ring meets ${className} requirements with adequate margin.</p>
        </div>
        ` : `
        <div class="info-box warning">
            <p><strong>Warning:</strong> Annular ring is below minimum requirement for ${className}. 
            Increase pad diameter to at least ${formatLength(drillDiameter + 2 * minAnnularRing)} or reduce drill size.</p>
        </div>
        `}
    `;

    document.getElementById('annularRingResult').innerHTML = resultHTML;
}
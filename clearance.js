function calculateClearance() {
    const voltage = parseFloat(document.getElementById('voltage').value);
    const coatingType = document.getElementById('coatingType').value;
    const altitude = document.getElementById('altitude').value;

    if (isNaN(voltage) || voltage < 0) {
        showResult('clearanceResult', 'Please enter a valid voltage.', true);
        return;
    }

    let clearance;
    
    // IPC-2221B Table 6-1: Conductor Spacing for External Conductors
    if (coatingType === 'uncoated') {
        if (altitude === 'low') {
            if (voltage <= 15) clearance = 0.13;
            else if (voltage <= 30) clearance = 0.13;
            else if (voltage <= 50) clearance = 0.13;
            else if (voltage <= 100) clearance = 0.13;
            else if (voltage <= 150) clearance = 0.25;
            else if (voltage <= 170) clearance = 0.51;
            else if (voltage <= 250) clearance = 0.51;
            else if (voltage <= 300) clearance = 0.76;
            else if (voltage <= 500) clearance = 1.27;
            else clearance = 0.00508 * voltage;
        } else {
            if (voltage <= 15) clearance = 0.13;
            else if (voltage <= 30) clearance = 0.13;
            else if (voltage <= 50) clearance = 0.38;
            else if (voltage <= 100) clearance = 0.76;
            else if (voltage <= 150) clearance = 1.52;
            else if (voltage <= 170) clearance = 1.52;
            else if (voltage <= 250) clearance = 3.18;
            else if (voltage <= 300) clearance = 3.81;
            else if (voltage <= 500) clearance = 6.35;
            else clearance = 0.0127 * voltage;
        }
    } else {
        if (altitude === 'low') {
            if (voltage <= 15) clearance = 0.05;
            else if (voltage <= 30) clearance = 0.05;
            else if (voltage <= 50) clearance = 0.1;
            else if (voltage <= 100) clearance = 0.1;
            else if (voltage <= 150) clearance = 0.13;
            else if (voltage <= 170) clearance = 0.13;
            else if (voltage <= 250) clearance = 0.13;
            else if (voltage <= 300) clearance = 0.25;
            else if (voltage <= 500) clearance = 0.51;
            else clearance = 0.00203 * voltage;
        } else {
            if (voltage <= 15) clearance = 0.05;
            else if (voltage <= 30) clearance = 0.1;
            else if (voltage <= 50) clearance = 0.13;
            else if (voltage <= 100) clearance = 0.25;
            else if (voltage <= 150) clearance = 0.51;
            else if (voltage <= 170) clearance = 0.51;
            else if (voltage <= 250) clearance = 1.02;
            else if (voltage <= 300) clearance = 1.52;
            else if (voltage <= 500) clearance = 2.54;
            else clearance = 0.00508 * voltage;
        }
    }

    // Create visual representation
    const visualClearance = Math.max(40, Math.min(120, clearance * 40));
    const visualHTML = `
        <div class="visual-container">
            <div class="visual-title">Conductor Clearance - Top View</div>
            <div class="clearance-visual">
                <svg class="clearance-diagram" viewBox="0 0 500 350" style="background: #fafafa;">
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
                            <stop offset="0%" style="stop-color:#3a6838;stop-opacity:0.3" />
                            <stop offset="100%" style="stop-color:#2d5129;stop-opacity:0.3" />
                        </linearGradient>
                        <filter id="shadow">
                            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/>
                        </filter>
                    </defs>
                    
                    <!-- PCB substrate background -->
                    <rect x="30" y="120" width="${340 + visualClearance}" height="80" fill="url(#pcbGrad)" stroke="#2d5129" stroke-width="1" opacity="0.5"/>
                    
                    <!-- Left conductor (Live) -->
                    <rect x="80" y="130" width="90" height="60" fill="url(#copperGrad)" stroke="#6b4d00" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                    <text x="125" y="155" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">LIVE</text>
                    <text x="125" y="172" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">+${voltage}V</text>
                    
                    <!-- Right conductor (Ground) -->
                    <rect x="${170 + visualClearance}" y="130" width="90" height="60" fill="url(#copperGrad)" stroke="#6b4d00" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                    <text x="${215 + visualClearance}" y="155" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">GND</text>
                    <text x="${215 + visualClearance}" y="172" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">0V</text>
                    
                    <!-- Clearance dimension line -->
                    <line x1="170" y1="240" x2="${170 + visualClearance}" y1="240" 
                          stroke="#1a56db" stroke-width="2.5" marker-start="url(#arrowStart)" marker-end="url(#arrowEnd)"/>
                    <line x1="170" y1="235" x2="170" y2="245" stroke="#1a56db" stroke-width="2"/>
                    <line x1="${170 + visualClearance}" y1="235" x2="${170 + visualClearance}" y2="245" stroke="#1a56db" stroke-width="2"/>
                    
                    <!-- Clearance label with background -->
                    <rect x="${150 + visualClearance/2 - 45}" y="250" width="90" height="24" fill="white" stroke="#1a56db" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                    <text x="${195 + visualClearance/2}" y="262" text-anchor="middle" fill="#374151" font-size="10" font-weight="600">CLEARANCE</text>
                    <text x="${195 + visualClearance/2}" y="273" text-anchor="middle" fill="#1a56db" font-size="13" font-weight="700">${formatLength(clearance)}</text>
                    
                    ${coatingType === 'coated' ? `
                    <!-- Conformal coating -->
                    <rect x="70" y="120" width="${200 + visualClearance}" height="80" 
                          fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="8,4" rx="8" opacity="0.8"/>
                    <rect x="145" y="95" width="125" height="20" fill="white" stroke="#3b82f6" stroke-width="1.5" rx="4" filter="url(#shadow)"/>
                    <text x="207.5" y="109" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Conformal Coating</text>
                    ` : ''}
                    
                    <!-- Electric field visualization -->
                    <path d="M 170 160 Q ${170 + visualClearance/2} 110, ${170 + visualClearance} 160" 
                          fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,4" opacity="0.7"/>
                    <path d="M 170 150 Q ${170 + visualClearance/2} 100, ${170 + visualClearance} 150" 
                          fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.5"/>
                    <path d="M 170 170 Q ${170 + visualClearance/2} 120, ${170 + visualClearance} 170" 
                          fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.5"/>
                    
                    <rect x="${135 + visualClearance/2}" y="75" width="95" height="18" fill="white" stroke="#dc2626" stroke-width="1" rx="3" opacity="0.95"/>
                    <text x="${182.5 + visualClearance/2}" y="88" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="600" font-style="italic">
                        Electric Field
                    </text>
                    
                    <!-- Voltage potential indicator -->
                    <g transform="translate(80, 290)">
                        <rect x="0" y="0" width="280" height="45" fill="white" stroke="#e5e7eb" stroke-width="1.5" rx="5" filter="url(#shadow)"/>
                        
                        <!-- Gradient bar -->
                        <defs>
                            <linearGradient id="voltGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style="stop-color:#dc2626;stop-opacity:1" />
                                <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
                            </linearGradient>
                        </defs>
                        <rect x="15" y="15" width="250" height="8" fill="url(#voltGrad)" rx="4"/>
                        
                        <text x="15" y="35" fill="#374151" font-size="10" font-weight="600">+${voltage}V</text>
                        <text x="265" y="35" text-anchor="end" fill="#374151" font-size="10" font-weight="600">0V</text>
                        <text x="140" y="35" text-anchor="middle" fill="#374151" font-size="9" font-weight="500">Potential Gradient</text>
                    </g>
                    
                    <!-- Safety info -->
                    <text x="250" y="30" text-anchor="middle" fill="#374151" font-size="12" font-weight="600">
                        ${altitude === 'low' ? 'Standard Altitude (≤3050m)' : 'High Altitude (>3050m)'}
                    </text>
                    <text x="250" y="50" text-anchor="middle" fill="#6b7280" font-size="10" font-weight="500">
                        ${coatingType === 'coated' ? 'With conformal coating protection' : 'Uncoated PCB - standard clearance required'}
                    </text>
                </svg>
            </div>
        </div>
    `;

    let resultHTML = `
        <div class="result">
            <h3>Minimum Clearance Requirements</h3>
            <div class="result-item">
                <span class="result-label">Minimum Clearance:</span>
                <span class="result-value">${formatLengthDual(clearance)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Voltage:</span>
                <span class="result-value">${voltage} V</span>
            </div>
            <div class="result-item">
                <span class="result-label">Configuration:</span>
                <span class="result-value">${coatingType === 'coated' ? 'Conformal Coated' : 'Uncoated'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Altitude:</span>
                <span class="result-value">${altitude === 'low' ? '≤ 3050m' : '> 3050m'}</span>
            </div>
        </div>
        ${visualHTML}
        ${voltage > 150 ? `
        <div class="info-box warning">
            <p><strong>Warning:</strong> High voltage detected. Consider consulting IPC-2221 for specific requirements 
            and safety standards. Additional safety margins and creepage/clearance distances may be required.</p>
        </div>
        ` : `
        <div class="info-box">
            <p><strong>Note:</strong> These clearances are based on IPC-2221B Table 6-1. 
            Always verify with local safety standards and application-specific requirements.</p>
        </div>
        `}
    `;

    document.getElementById('clearanceResult').innerHTML = resultHTML;
}
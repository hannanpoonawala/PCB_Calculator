// Tab switching function
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// WiFi Antenna Calculator
function calculateWiFiAntenna() {
    const freq = parseFloat(document.getElementById('wifiFreq').value);
    const antennaType = document.getElementById('wifiAntennaType').value;
    const velocityFactor = parseFloat(document.getElementById('wifiSubstrate').value);

    if (isNaN(freq) || freq < 2400 || freq > 2500) {
        showResult('wifiResult', 'Please enter a valid WiFi frequency (2400-2500 MHz).', true);
        return;
    }

    // Calculate wavelength in mm
    const c = 299792458; // Speed of light in m/s
    const wavelengthM = c / (freq * 1000000);
    const wavelengthMM = wavelengthM * 1000;

    // Quarter wavelength with velocity factor
    const quarterWave = (wavelengthMM / 4) * velocityFactor;

    let antennaLength, antennaWidth, feedpointOffset;
    let description, notes;

    switch(antennaType) {
        case 'monopole':
            antennaLength = quarterWave;
            antennaWidth = 2.5; // 50 ohm impedance on FR4
            feedpointOffset = 0;
            description = "Quarter-wave monopole antenna";
            notes = "Requires ground plane of at least λ/4 × λ/4. Simple design with omnidirectional pattern.";
            break;
        
        case 'inverted-f':
            antennaLength = quarterWave * 0.75; // Shorter due to top loading
            antennaWidth = 2.5;
            feedpointOffset = quarterWave * 0.25;
            description = "Inverted-F antenna (IFA)";
            notes = "Compact design with top horizontal section. Feed point at " + formatLength(feedpointOffset) + " from short. Requires tuning.";
            break;
        
        case 'meander':
            antennaLength = quarterWave * 1.2; // Total trace length
            antennaWidth = 1.5;
            feedpointOffset = 0;
            description = "Meander line antenna";
            notes = "Ultra-compact serpentine design. Physical size ~50% of monopole. Lower efficiency but good for space-constrained designs.";
            break;
    }

    // Create visual representation
    const visualHTML = createAntennaVisual(antennaType, antennaLength, antennaWidth, 'WiFi');

    let resultHTML = `
        <div class="result">
            <h3>${description}</h3>
            <div class="result-item">
                <span class="result-label">Frequency:</span>
                <span class="result-value">${freq} MHz</span>
            </div>
            <div class="result-item">
                <span class="result-label">Wavelength:</span>
                <span class="result-value">${formatLengthDual(wavelengthMM)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">λ/4 (Quarter Wave):</span>
                <span class="result-value">${formatLengthDual(quarterWave)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Antenna Length:</span>
                <span class="result-value">${formatLengthDual(antennaLength)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Trace Width:</span>
                <span class="result-value">${formatLengthDual(antennaWidth)}</span>
            </div>
            ${feedpointOffset > 0 ? `
            <div class="result-item">
                <span class="result-label">Feed Point Offset:</span>
                <span class="result-value">${formatLengthDual(feedpointOffset)}</span>
            </div>
            ` : ''}
            <div class="result-item">
                <span class="result-label">Ground Plane (min):</span>
                <span class="result-value">${formatLengthDual(quarterWave)} × ${formatLengthDual(quarterWave)}</span>
            </div>
        </div>
        ${visualHTML}
        <div class="info-box">
            <p><strong>Note:</strong> ${notes}</p>
            <p>Use 50Ω coaxial feed or microstrip line. Consider adding π or T matching network for impedance matching. 
            Keep antenna clear of ground plane and metal objects.</p>
        </div>
    `;

    document.getElementById('wifiResult').innerHTML = resultHTML;
}

// Bluetooth Antenna Calculator
function calculateBluetoothAntenna() {
    const freq = parseFloat(document.getElementById('btFreq').value);
    const antennaType = document.getElementById('btAntennaType').value;
    const velocityFactor = parseFloat(document.getElementById('btSubstrate').value);

    if (isNaN(freq) || freq < 2402 || freq > 2480) {
        showResult('bluetoothResult', 'Please enter a valid Bluetooth frequency (2402-2480 MHz).', true);
        return;
    }

    const c = 299792458;
    const wavelengthM = c / (freq * 1000000);
    const wavelengthMM = wavelengthM * 1000;
    const quarterWave = (wavelengthMM / 4) * velocityFactor;

    let antennaLength, antennaWidth, description, notes;

    switch(antennaType) {
        case 'monopole':
            antennaLength = quarterWave;
            antennaWidth = 2.5;
            description = "Quarter-wave monopole antenna";
            notes = "Standard monopole design. Good for BLE applications with omnidirectional coverage.";
            break;
        
        case 'inverted-f':
            antennaLength = quarterWave * 0.75;
            antennaWidth = 2.5;
            description = "Inverted-F antenna (IFA)";
            notes = "Compact design suitable for small BLE modules. Requires ground plane minimum 15×15mm.";
            break;
        
        case 'loop':
            antennaLength = wavelengthMM;
            antennaWidth = 1.5;
            description = "Loop antenna (full wavelength)";
            notes = "Circular or rectangular loop. Good for balanced designs. Loop perimeter = λ.";
            break;
        
        case 'chip':
            antennaLength = 5; // Typical chip antenna size
            antennaWidth = 2;
            description = "Chip antenna (reference dimensions)";
            notes = "Ceramic chip antenna alternative. Typical size 3-8mm. Requires matching network and keep-out area.";
            break;
    }

    const visualHTML = createAntennaVisual(antennaType, antennaLength, antennaWidth, 'Bluetooth');

    let resultHTML = `
        <div class="result">
            <h3>${description}</h3>
            <div class="result-item">
                <span class="result-label">Frequency:</span>
                <span class="result-value">${freq} MHz</span>
            </div>
            <div class="result-item">
                <span class="result-label">Wavelength:</span>
                <span class="result-value">${formatLengthDual(wavelengthMM)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Antenna Length:</span>
                <span class="result-value">${formatLengthDual(antennaLength)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Trace Width:</span>
                <span class="result-value">${formatLengthDual(antennaWidth)}</span>
            </div>
            ${antennaType !== 'chip' ? `
            <div class="result-item">
                <span class="result-label">Ground Plane (min):</span>
                <span class="result-value">15mm × 15mm</span>
            </div>
            ` : ''}
        </div>
        ${visualHTML}
        <div class="info-box">
            <p><strong>Note:</strong> ${notes}</p>
            <p>Bluetooth antennas benefit from impedance matching networks. For BLE, lower gain is acceptable. 
            Consider EMI/EMC requirements for your region.</p>
        </div>
    `;

    document.getElementById('bluetoothResult').innerHTML = resultHTML;
}

// RFID Antenna Calculator
function updateRFIDFreq() {
    const rfidType = document.getElementById('rfidType').value;
    const freqInput = document.getElementById('rfidFreq');
    const hfInputs = document.getElementById('hfRfidInputs');
    const uhfInputs = document.getElementById('uhfRfidInputs');

    switch(rfidType) {
        case 'hf':
            freqInput.value = 13.56;
            hfInputs.style.display = 'block';
            uhfInputs.style.display = 'none';
            break;
        case 'uhf-us':
            freqInput.value = 915;
            hfInputs.style.display = 'none';
            uhfInputs.style.display = 'block';
            break;
        case 'uhf-eu':
            freqInput.value = 866.5;
            hfInputs.style.display = 'none';
            uhfInputs.style.display = 'block';
            break;
    }
}

function calculateRFIDAntenna() {
    const rfidType = document.getElementById('rfidType').value;
    const freq = parseFloat(document.getElementById('rfidFreq').value);

    if (isNaN(freq)) {
        showResult('rfidResult', 'Please enter a valid frequency.', true);
        return;
    }

    if (rfidType === 'hf') {
        calculateHFRFID(freq);
    } else {
        calculateUHFRFID(freq);
    }
}

function calculateHFRFID(freq) {
    const loopWidth = parseFloat(document.getElementById('loopWidth').value);
    const loopHeight = parseFloat(document.getElementById('loopHeight').value);
    const numTurns = parseInt(document.getElementById('numTurns').value);

    if (isNaN(loopWidth) || isNaN(loopHeight) || isNaN(numTurns)) {
        showResult('rfidResult', 'Please enter valid loop dimensions and number of turns.', true);
        return;
    }

    // Calculate loop inductance (approximate)
    const loopArea = (loopWidth / 1000) * (loopHeight / 1000); // Convert to m²
    const loopPerimeter = 2 * (loopWidth + loopHeight); // mm
    const mu0 = 4 * Math.PI * 1e-7; // Permeability of free space
    
    // Simplified inductance calculation for rectangular loop
    const inductance = (mu0 * numTurns * numTurns * loopArea) / (loopPerimeter / 1000) * 1e6; // in µH

    // Trace width for loop (typically 0.5-1mm for HF RFID)
    const traceWidth = 0.8;
    const traceSpacing = 0.5;

    const visualHTML = `
        <div class="visual-container">
            <div class="visual-title">HF RFID Loop Antenna (Top View)</div>
            <div class="antenna-visual">
                <svg class="antenna-diagram" viewBox="0 0 300 350">
                    <!-- Outer loop -->
                    <rect x="50" y="50" width="${Math.min(200, loopWidth * 2)}" height="${Math.min(250, loopHeight * 2)}" 
                          fill="none" stroke="#cd7f32" stroke-width="4" rx="5"/>
                    
                    ${numTurns > 1 ? `<rect x="60" y="60" width="${Math.min(180, loopWidth * 2 - 20)}" 
                                           height="${Math.min(230, loopHeight * 2 - 20)}" 
                                           fill="none" stroke="#cd7f32" stroke-width="4" rx="5"/>` : ''}
                    
                    ${numTurns > 2 ? `<rect x="70" y="70" width="${Math.min(160, loopWidth * 2 - 40)}" 
                                           height="${Math.min(210, loopHeight * 2 - 40)}" 
                                           fill="none" stroke="#cd7f32" stroke-width="4" rx="5"/>` : ''}
                    
                    <!-- Feed points -->
                    <circle cx="50" cy="50" r="5" fill="#ff6b6b"/>
                    <circle cx="50" cy="70" r="5" fill="#4caf50"/>
                    <text x="30" y="55" fill="#ff6b6b" font-size="12" font-weight="bold">+</text>
                    <text x="30" y="75" fill="#4caf50" font-size="12" font-weight="bold">-</text>
                    
                    <!-- Dimensions -->
                    <line x1="50" y1="310" x2="${50 + Math.min(200, loopWidth * 2)}" y1="310" stroke="#667eea" stroke-width="2"/>
                    <text x="150" y="330" text-anchor="middle" fill="#667eea" font-size="12" font-weight="bold">
                        Width: ${formatLength(loopWidth)}
                    </text>
                    
                    <line x1="260" y1="50" x2="260" y2="${50 + Math.min(250, loopHeight * 2)}" stroke="#667eea" stroke-width="2"/>
                    <text x="275" y="150" fill="#667eea" font-size="12" font-weight="bold" transform="rotate(90, 275, 150)">
                        Height: ${formatLength(loopHeight)}
                    </text>
                </svg>
            </div>
        </div>
    `;

    let resultHTML = `
        <div class="result">
            <h3>HF RFID Loop Antenna (13.56 MHz)</h3>
            <div class="result-item">
                <span class="result-label">Frequency:</span>
                <span class="result-value">${freq} MHz</span>
            </div>
            <div class="result-item">
                <span class="result-label">Loop Width:</span>
                <span class="result-value">${formatLengthDual(loopWidth)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Loop Height:</span>
                <span class="result-value">${formatLengthDual(loopHeight)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Number of Turns:</span>
                <span class="result-value">${numTurns}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Trace Width:</span>
                <span class="result-value">${formatLengthDual(traceWidth)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Trace Spacing:</span>
                <span class="result-value">${formatLengthDual(traceSpacing)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Estimated Inductance:</span>
                <span class="result-value">${inductance.toFixed(2)} µH</span>
            </div>
            <div class="result-item">
                <span class="result-label">Total Trace Length:</span>
                <span class="result-value">${formatLengthDual(loopPerimeter * numTurns)}</span>
            </div>
        </div>
        ${visualHTML}
        <div class="info-box">
            <p><strong>HF RFID Design Notes:</strong></p>
            <p>• Loop antenna creates magnetic field for inductive coupling</p>
            <p>• Matching capacitor required (typically 15-100pF) to resonate at 13.56 MHz</p>
            <p>• Keep antenna away from metal objects and other antennas</p>
            <p>• Read range typically 0-10cm depending on loop size and power</p>
            <p>• Use calculator as starting point; tuning required for optimal performance</p>
        </div>
    `;

    document.getElementById('rfidResult').innerHTML = resultHTML;
}

function calculateUHFRFID(freq) {
    const velocityFactor = parseFloat(document.getElementById('uhfSubstrate').value);

    const c = 299792458;
    const wavelengthM = c / (freq * 1000000);
    const wavelengthMM = wavelengthM * 1000;
    const halfWave = (wavelengthMM / 2) * velocityFactor;

    // Dipole antenna dimensions
    const dipoleLength = halfWave;
    const dipoleWidth = 3; // mm for 50 ohm
    const gapWidth = 2; // Feed gap

    const visualHTML = `
        <div class="visual-container">
            <div class="visual-title">UHF RFID Dipole Antenna (Top View)</div>
            <div class="antenna-visual">
                <svg class="antenna-diagram" viewBox="0 0 400 200">
                    <!-- Left arm of dipole -->
                    <rect x="50" y="95" width="${Math.min(170, dipoleLength/2 * 0.8)}" height="10" 
                          fill="#cd7f32" stroke="#8b4513" stroke-width="2" rx="2"/>
                    
                    <!-- Right arm of dipole -->
                    <rect x="${50 + Math.min(170, dipoleLength/2 * 0.8) + 10}" y="95" 
                          width="${Math.min(170, dipoleLength/2 * 0.8)}" height="10" 
                          fill="#cd7f32" stroke="#8b4513" stroke-width="2" rx="2"/>
                    
                    <!-- Feed gap -->
                    <line x1="${50 + Math.min(170, dipoleLength/2 * 0.8) + 5}" y1="80" 
                          x2="${50 + Math.min(170, dipoleLength/2 * 0.8) + 5}" y2="120" 
                          stroke="#ff6b6b" stroke-width="3"/>
                    <circle cx="${50 + Math.min(170, dipoleLength/2 * 0.8) + 5}" cy="100" r="6" fill="#ff6b6b"/>
                    <text x="${50 + Math.min(170, dipoleLength/2 * 0.8) + 15}" y="105" fill="#ff6b6b" 
                          font-size="11" font-weight="bold">Feed Point</text>
                    
                    <!-- Dimensions -->
                    <line x1="50" y1="130" x2="${50 + 2 * Math.min(170, dipoleLength/2 * 0.8) + 10}" y1="130" 
                          stroke="#667eea" stroke-width="2"/>
                    <text x="200" y="150" text-anchor="middle" fill="#667eea" font-size="12" font-weight="bold">
                        Total Length: ${formatLength(dipoleLength)}
                    </text>
                    
                    <text x="200" y="170" text-anchor="middle" fill="#667eea" font-size="11">
                        Each arm: ${formatLength(dipoleLength/2)}
                    </text>
                </svg>
            </div>
        </div>
    `;

    let resultHTML = `
        <div class="result">
            <h3>UHF RFID Dipole Antenna</h3>
            <div class="result-item">
                <span class="result-label">Frequency:</span>
                <span class="result-value">${freq} MHz</span>
            </div>
            <div class="result-item">
                <span class="result-label">Wavelength:</span>
                <span class="result-value">${formatLengthDual(wavelengthMM)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Total Dipole Length:</span>
                <span class="result-value">${formatLengthDual(dipoleLength)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Each Arm Length:</span>
                <span class="result-value">${formatLengthDual(dipoleLength/2)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Trace Width:</span>
                <span class="result-value">${formatLengthDual(dipoleWidth)}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Feed Gap:</span>
                <span class="result-value">${formatLengthDual(gapWidth)}</span>
            </div>
        </div>
        ${visualHTML}
        <div class="info-box">
            <p><strong>UHF RFID Design Notes:</strong></p>
            <p>• Half-wave dipole provides good gain and directional pattern</p>
            <p>• Requires impedance matching (typically complex conjugate of RFID chip)</p>
            <p>• Common chip impedances: 15-j150Ω, 20-j200Ω (requires T-match or inductiveloop)</p>
            <p>• Read range: 1-10m depending on reader power and antenna design</p>
            <p>• Consider tag orientation and polarization for optimal performance</p>
            <p>• Metal proximity significantly affects performance - maintain clearance</p>
        </div>
    `;

    document.getElementById('rfidResult').innerHTML = resultHTML;
}

// Helper function to create antenna visualizations
function createAntennaVisual(type, length, width, technology) {
    const scaledLength = Math.min(250, length * 5);
    
    if (type === 'monopole') {
        return `
            <div class="visual-container">
                <div class="visual-title">${technology} Monopole Antenna</div>
                <div class="antenna-visual">
                    <svg class="antenna-diagram" viewBox="0 0 350 250">
                        <!-- Ground plane -->
                        <rect x="50" y="150" width="250" height="10" fill="#2a5934" stroke="#1a3a24" stroke-width="2"/>
                        <text x="175" y="175" text-anchor="middle" fill="#2a5934" font-size="11" font-weight="bold">Ground Plane</text>
                        
                        <!-- Monopole trace -->
                        <rect x="170" y="${150 - scaledLength}" width="10" height="${scaledLength}" 
                              fill="#cd7f32" stroke="#8b4513" stroke-width="2"/>
                        
                        <!-- Feed point -->
                        <circle cx="175" cy="150" r="6" fill="#ff6b6b"/>
                        <text x="190" y="155" fill="#ff6b6b" font-size="11" font-weight="bold">Feed Point (50Ω)</text>
                        
                        <!-- Dimension -->
                        <line x1="185" y1="${150 - scaledLength}" x2="185" y2="150" stroke="#667eea" stroke-width="2"/>
                        <text x="200" y="${150 - scaledLength/2}" fill="#667eea" font-size="12" font-weight="bold">
                            L = ${formatLength(length)}
                        </text>
                    </svg>
                </div>
            </div>
        `;
    } else if (type === 'inverted-f') {
        return `
            <div class="visual-container">
                <div class="visual-title">${technology} Inverted-F Antenna</div>
                <div class="antenna-visual">
                    <svg class="antenna-diagram" viewBox="0 0 350 250">
                        <!-- Ground plane -->
                        <rect x="50" y="180" width="250" height="10" fill="#2a5934" stroke="#1a3a24" stroke-width="2"/>
                        
                        <!-- Vertical section (short) -->
                        <rect x="80" y="140" width="8" height="40" fill="#cd7f32" stroke="#8b4513" stroke-width="2"/>
                        
                        <!-- Vertical section (feed) -->
                        <rect x="130" y="100" width="8" height="80" fill="#cd7f32" stroke="#8b4513" stroke-width="2"/>
                        
                        <!-- Horizontal section -->
                        <rect x="80" y="96" width="${Math.min(180, scaledLength * 0.8)}" height="8" 
                              fill="#cd7f32" stroke="#8b4513" stroke-width="2"/>
                        
                        <!-- Feed and short points -->
                        <circle cx="84" cy="180" r="5" fill="#4caf50"/>
                        <text x="50" y="185" fill="#4caf50" font-size="11" font-weight="bold">Short</text>
                        <circle cx="134" cy="180" r="5" fill="#ff6b6b"/>
                        <text x="145" y="185" fill="#ff6b6b" font-size="11" font-weight="bold">Feed</text>
                        
                        <!-- Dimension -->
                        <line x1="80" y1="85" x2="${80 + Math.min(180, scaledLength * 0.8)}" y1="85" stroke="#667eea" stroke-width="2"/>
                        <text x="150" y="75" text-anchor="middle" fill="#667eea" font-size="12" font-weight="bold">
                            L = ${formatLength(length)}
                        </text>
                    </svg>
                </div>
            </div>
        `;
    } else if (type === 'meander') {
        return `
            <div class="visual-container">
                <div class="visual-title">${technology} Meander Line Antenna</div>
                <div class="antenna-visual">
                    <svg class="antenna-diagram" viewBox="0 0 350 250">
                        <!-- Ground plane -->
                        <rect x="50" y="200" width="250" height="10" fill="#2a5934" stroke="#1a3a24" stroke-width="2"/>
                        
                        <!-- Meander pattern -->
                        <path d="M 100,200 L 100,150 L 140,150 L 140,120 L 100,120 L 100,90 L 140,90 L 140,60 L 100,60 L 100,30" 
                              fill="none" stroke="#cd7f32" stroke-width="6" stroke-linecap="round"/>
                        
                        <!-- Feed point -->
                        <circle cx="100" cy="200" r="6" fill="#ff6b6b"/>
                        <text x="115" y="205" fill="#ff6b6b" font-size="11" font-weight="bold">Feed Point</text>
                        
                        <!-- Note -->
                        <text x="175" y="120" fill="#667eea" font-size="11" font-weight="bold">
                            Serpentine pattern
                        </text>
                        <text x="175" y="135" fill="#667eea" font-size="11" font-weight="bold">
                            Total length: ${formatLength(length)}
                        </text>
                        <text x="175" y="150" fill="#667eea" font-size="11" font-weight="bold">
                            Physical size: ~50% of monopole
                        </text>
                    </svg>
                </div>
            </div>
        `;
    } else if (type === 'loop') {
        return `
            <div class="visual-container">
                <div class="visual-title">${technology} Loop Antenna</div>
                <div class="antenna-visual">
                    <svg class="antenna-diagram" viewBox="0 0 350 300">
                        <!-- Loop -->
                        <circle cx="175" cy="150" r="80" fill="none" stroke="#cd7f32" stroke-width="6"/>
                        
                        <!-- Feed gap -->
                        <line x1="175" y1="70" x2="175" y2="55" stroke="#cd7f32" stroke-width="6"/>
                        <line x1="175" y1="230" x2="175" y2="245" stroke="#cd7f32" stroke-width="6"/>
                        
                        <!-- Feed points -->
                        <circle cx="175" cy="60" r="5" fill="#ff6b6b"/>
                        <circle cx="175" cy="240" r="5" fill="#4caf50"/>
                        <text x="185" y="65" fill="#ff6b6b" font-size="11" font-weight="bold">+</text>
                        <text x="185" y="245" fill="#4caf50" font-size="11" font-weight="bold">-</text>
                        
                        <!-- Dimension -->
                        <text x="175" y="280" text-anchor="middle" fill="#667eea" font-size="12" font-weight="bold">
                            Circumference: ${formatLength(length)}
                        </text>
                    </svg>
                </div>
            </div>
        `;
    }
    
    return '';
}
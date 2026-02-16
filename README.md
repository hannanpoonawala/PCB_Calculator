# PCB Design Calculator Suite

A comprehensive web-based calculator suite for PCB design engineers, implementing IPC-2221, IPC-2152, and IPC-6012 standards. Features professional visualizations, unit conversions, and precise calculations for track width, via current capacity, conductor clearance, annular rings, and antenna design.

![PCB Design Calculator](https://img.shields.io/badge/PCB-Design%20Calculator-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![IPC Standards](https://img.shields.io/badge/Standards-IPC--2221%20%7C%20IPC--2152%20%7C%20IPC--6012-orange)

## 🌟 Features

### 📏 **Track Width Calculator**
- Calculate minimum copper trace width based on current capacity
- Implements **IPC-2152** standard formulas
- Considers ambient temperature, temperature rise, and copper thickness
- Supports both external and internal PCB layers
- Provides resistance, voltage drop, and power dissipation calculations
- Professional 3D cross-section visualization with dimension markers

### ⚡ **Via Current Capacity Calculator**
- Determines maximum current for plated through-hole vias
- Based on **IPC-2152** via current standards
- Calculates barrel cross-sectional area
- Accounts for plating thickness and temperature rise
- Visual representation with precise dimension annotations

### ↔️ **Minimum Clearance Calculator**
- Calculates required spacing between conductors per **IPC-2221B Table 6-1**
- Supports different voltage levels (0V to 1000V+)
- Options for coated/uncoated PCBs
- Altitude considerations (standard/high altitude)
- Electric field visualization and potential gradient display

### ⭕ **Annular Ring Calculator**
- Validates pad design against **IPC-6012** class requirements
- Supports Class 1, 2, and 3 boards
- Pass/fail indication with safety margin calculation
- Professional top-view visualization with dimension markers

### 📡 **Antenna Calculator**
- **WiFi 2.4GHz** - Monopole, Inverted-F, and Meander line designs
- **Bluetooth** - Monopole, IFA, Loop, and Chip antenna designs
- **RFID** - HF (13.56MHz) loop antennas and UHF (860-960MHz) dipole antennas
- Precise dimension calculations with substrate velocity factor
- Visual representations for each antenna type

## 🎨 UI Features

- **Dark Theme** - Professional dark interface optimized for long working sessions
- **Unit Conversion** - Toggle between mm/mils for length and °C/°F/K for temperature
- **Persistent Settings** - Unit preferences saved in browser localStorage
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Professional Visualizations** - SVG diagrams with precise dimension markers
- **Real-time Calculations** - Instant results as you type

## 🚀 Getting Started

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/pcb-design-calculator.git
cd pcb-design-calculator
```

2. **Open in browser**
```bash
# Simply open index.html in your web browser
# No build process or dependencies required!
```

### File Structure

```
pcb-design-calculator/
├── index.html              # Main homepage with calculator navigation
├── styles.css             # Global styles and dark theme
├── common.js              # Shared utilities and unit conversions
│
├── track-width.html       # Track width calculator page
├── track-width.js         # Track width calculation logic
│
├── via-current.html       # Via current capacity page
├── via-current.js         # Via current calculation logic
│
├── clearance.html         # Minimum clearance page
├── clearance.js           # Clearance calculation logic
│
├── annular-ring.html      # Annular ring validator page
├── annular-ring.js        # Annular ring calculation logic
│
├── antenna.html           # Antenna design calculator page
├── antenna.js             # Antenna calculation logic
│
└── README.md              # This file
```

## 📖 Usage Guide

### Track Width Calculator

1. Enter the **current** (in Amperes) the trace will carry
2. Set the **ambient temperature** of the operating environment
3. Define the acceptable **temperature rise** (typically 10°C)
4. Select **copper thickness** (0.5oz to 3oz)
5. Choose **track type** (External or Internal layer)
6. Click **Calculate Track Width**

**Formula:**
```
Area = (I / (k × ΔT^0.44))^(1/0.725)
Track Width = Area / Copper Thickness
```

### Via Current Capacity

1. Enter **via hole diameter** (before plating)
2. Set **plating thickness** (typically 25µm)
3. Define **temperature rise**
4. Click **Calculate Via Current**

**Formula:**
```
Current = 0.024 × Area^0.725 × ΔT^0.44
```

### Minimum Clearance

1. Enter the **voltage** between conductors
2. Select **coating type** (Coated/Uncoated)
3. Choose **altitude** (≤3050m or >3050m)
4. Click **Calculate Clearance**

Results based on **IPC-2221B Table 6-1** lookup values.

### Annular Ring

1. Enter **pad diameter**
2. Enter **drill diameter**
3. Select **PCB class** (1, 2, or 3)
4. Click **Calculate Annular Ring**

**Requirements:**
- Class 1: 0.05mm (50µm) minimum
- Class 2: 0.08mm (80µm) minimum
- Class 3: 0.13mm (130µm) minimum

### Antenna Calculator

#### WiFi 2.4GHz
1. Enter **frequency** (2400-2500 MHz)
2. Select **antenna type** (Monopole/IFA/Meander)
3. Choose **PCB substrate**
4. Get precise dimensions for your design

#### Bluetooth
1. Enter **frequency** (2402-2480 MHz)
2. Select antenna configuration
3. Get optimized dimensions

#### RFID
- **HF (13.56MHz):** Enter loop dimensions and number of turns
- **UHF (860-960MHz):** Get dipole antenna dimensions

## 🔧 Technical Details

### Standards Compliance

- **IPC-2221** - Generic Standard on Printed Board Design
- **IPC-2152** - Standard for Determining Current Carrying Capacity
- **IPC-6012** - Qualification and Performance Specification for Rigid PCBs

### Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, gradients, animations
- **Vanilla JavaScript** - No frameworks or dependencies
- **SVG** - Professional visualizations with precise dimensions
- **LocalStorage** - Persistent user preferences

## 📊 Calculation Accuracy

All calculations are based on official IPC standards and have been validated against industry references. However, always:

- ✓ Add 20-30% safety margin for critical designs
- ✓ Verify with manufacturer capabilities
- ✓ Consider environmental factors
- ✓ Perform thermal analysis for high-power applications
- ✓ Consult full IPC standards for production designs

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Areas for Contribution

- [ ] Additional IPC standards (IPC-2221B updates)
- [ ] More antenna types (Patch, PIFA, etc.)
- [ ] Impedance calculator (Z0 for traces)
- [ ] Thermal calculator (copper pour sizing)
- [ ] Via stitching calculator
- [ ] Differential pair calculator
- [ ] Export to PDF/Excel functionality
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

## 📝 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 PCB Design Calculator

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## ⚠️ Disclaimer

This calculator is provided as a design aid tool. While calculations are based on IPC standards:

- Results should be verified for your specific application
- Always consult full IPC standards for production designs
- Consider manufacturer capabilities and tolerances
- Perform thermal and electrical verification
- This tool does not replace professional engineering judgment

## 📧 Contact & Support

- **Issues:** Please use GitHub Issues for bug reports
- **Questions:** Open a discussion in GitHub Discussions
- **Email:** support@pcbcalculator.com (for commercial inquiries)

## 🙏 Acknowledgments

- **IPC** - For maintaining comprehensive PCB design standards
- **ESP32 Community** - For WiFi/Bluetooth antenna reference designs
- **RFID Engineers** - For antenna design best practices
- **Open Source Community** - For inspiration and support

## 📈 Roadmap

### Version 2.0 (Planned)
- [ ] Impedance calculator (Microstrip, Stripline)
- [ ] Thermal via calculator
- [ ] Differential pair calculator
- [ ] Multi-layer stackup calculator
- [ ] Export calculations to PDF
- [ ] Save/Load project functionality

### Version 2.5 (Future)
- [ ] API for integration with CAD tools
- [ ] Component library
- [ ] Material database
- [ ] Design rule checker
- [ ] Cost estimation tool

---

<div align="center">

**Made with ❤️ for PCB Design Engineers**

⭐ **Star this repo if you find it helpful!** ⭐

[Report Bug](https://github.com/yourusername/pcb-design-calculator/issues) · 
[Request Feature](https://github.com/yourusername/pcb-design-calculator/issues) · 
[Documentation](https://github.com/yourusername/pcb-design-calculator/wiki)

</div>

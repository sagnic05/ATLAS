<div align="center">

# 🗺️ ATLAS

### Terra Intelligence — Definitive Edition

**Generate. Sculpt. Explore.**

A cinematic procedural terrain generation and interactive cartography
workstation built for digital world creation.

<br>

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-Launch_ATLAS-00C9A7?style=for-the-badge)](https://sagnic05.github.io/ATLAS/)
[![GitHub](https://img.shields.io/badge/GITHUB-Repository-181717?style=for-the-badge&logo=github)](https://github.com/sagnic05/ATLAS)

<br>

![Version](https://img.shields.io/badge/Version-V5.0-008F83?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-brightgreen?style=flat-square)

</div>

---

## 🌍 Overview

**ATLAS** is a browser-based procedural terrain generation and
cartography workstation that transforms mathematical parameters
into interactive digital landscapes.

From mountainous terrain and coastal regions to elevation analysis,
ATLAS provides an integrated environment for generating, sculpting,
visualizing, analyzing and exporting procedural worlds.

Built entirely using **HTML, CSS and Vanilla JavaScript**, without
external frameworks or paid APIs.

> A digital cartography laboratory where mathematics becomes landscape.

---

## ✨ Core Features

### 🏔️ Procedural World Generation

- Seed-based terrain generation
- 12 terrain presets
- Random world generation
- Adjustable terrain parameters
- Interactive terrain sculpting
- Reproducible worlds using seeds

### 🎨 Cartographic Visualization

- 10 interactive map modes
- Elevation-based terrain rendering
- Contour lines
- Hill shading
- River visualization
- Coordinate grid
- Custom map labels
- Compass and elevation legend
- Interactive 2.5D terrain preview

### 🛠️ Terrain Editing Studio

- Adjustable brush radius
- Brush strength control
- Brush falloff control
- Terrain modification tools
- Undo and redo
- Reset terrain edits
- Compare original terrain
- Custom annotations

### 📊 Terrain Intelligence

- Terrain statistics
- Elevation histogram
- Point-based elevation inspection
- Two-point elevation profiles
- Terrain analysis workspace
- Heightmap visualization

### 💾 World Management

- Named world saves
- Automatic saving
- IndexedDB persistence
- Load saved worlds
- Duplicate worlds
- Rename and delete worlds
- Restore previous sessions

### 📤 Export Studio

| Export Format | Purpose |
|---------------|---------|
| PNG | High-quality map export |
| Heightmap PNG | Terrain elevation data |
| JSON | World data and configuration |
| CSV | Elevation profile data |
| Statistics JSON | Terrain analysis results |

---

## 🖥️ Interactive Workspace

ATLAS combines multiple tools into a unified workstation.

- **World Generator** — Create procedural landscapes.
- **Terrain Studio** — Modify terrain parameters.
- **Sculpting Tools** — Edit landscape geometry.
- **Map Renderer** — Explore different visualization modes.
- **Analysis Panel** — Inspect elevation and terrain statistics.
- **Export Studio** — Export maps and structured terrain data.
- **World Library** — Manage saved creations.

---

## 🎮 Controls

### Mouse Controls

| Action | Control |
|--------|---------|
| Pan map | Click and drag |
| Zoom | Mouse wheel |
| Rotate 2.5D terrain | Click and drag in 2.5D mode |
| Pan 2.5D terrain | Shift + Drag |
| Inspect terrain | Move pointer over map |
| Measure profile | Select ruler and click two points |

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `G` | Generate world |
| `F` | Focus map |
| `R` | Reset view |
| `E` | Export PNG |
| `Ctrl + S` | Save world |
| `Ctrl + Z` | Undo |
| `Ctrl + Y` | Redo |

---

## 🧰 Technology Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=html,css,js,git,github,vscode" alt="Technology Stack" />

</div>

| Technology | Usage |
|------------|-------|
| HTML5 | Application structure |
| CSS3 | Interface and visual styling |
| JavaScript | Terrain generation and application logic |
| Canvas | Interactive terrain rendering |
| IndexedDB | Local world persistence |
| Git | Version control |
| GitHub Pages | Live deployment |
| Node.js | Automated engine testing |

---

## 📂 Project Structure

```text
ATLAS/
│
├── assets/
│
├── css/
│
├── js/
│
├── screenshots/
│
├── tests/
│   └── engine.test.js
│
├── index.html
├── package.json
├── README.md
├── RELEASE_REPORT.md
├── TEST_RESULTS.txt
└── LICENSE
```

---

## 🚀 Getting Started

### Option 1 — Live Website

No installation required.

**[🌐 Launch ATLAS](https://sagnic05.github.io/ATLAS/)**

### Option 2 — Run Locally

Clone the repository:

```bash
git clone https://github.com/sagnic05/ATLAS.git
```

Navigate into the project:

```bash
cd ATLAS
```

Open the project in VS Code:

```bash
code .
```

Start a local server:

```bash
python -m http.server 8000
```

Open in your browser:

```text
http://localhost:8000
```

Alternatively, use the VS Code Live Server extension.

---

## 🧪 Testing

Run the terrain engine tests using Node.js:

```bash
node --test tests/engine.test.js
```

Test results and release documentation are included
within the repository.

---

## 🏗️ Architecture

```mermaid
flowchart TD
    A[World Seed] --> B[Procedural Terrain Engine]
    C[Terrain Parameters] --> B
    B --> D[Elevation Data]
    D --> E[Map Renderer]
    D --> F[Terrain Analysis]
    D --> G[2.5D Preview]
    E --> H[Interactive Workspace]
    F --> H
    G --> H
    H --> I[Terrain Sculpting]
    I --> D
    H --> J[Export Studio]
    H --> K[IndexedDB World Library]
```

---

## 🎯 Potential Applications

- Procedural worldbuilding
- Game environment prototyping
- Fantasy map creation
- Geography education
- Terrain visualization
- Creative cartography
- Elevation data exploration
- Generative art

---

## 🔒 Privacy & Accessibility

- No account required
- No API key required
- No paid subscription
- Local world storage
- No backend server required
- Browser-based processing
- Reduced-motion setting
- Keyboard shortcuts
- Responsive workspace

---

## ⚡ Project Highlights

- Zero external runtime dependencies
- No paid APIs
- No framework installation
- GitHub Pages compatible
- Lightweight architecture
- Interactive procedural generation
- Persistent local world library
- Multiple export formats
- Integrated terrain analysis

---

## ⚠️ Known Limitations

Refer to [RELEASE_REPORT.md](./RELEASE_REPORT.md) for
release-specific limitations and implementation details.

ATLAS generates synthetic terrain and is not intended
as a substitute for real-world geographic survey data.

---

## 🔗 Project Links

| Resource | Link |
|----------|------|
| 🌐 Live Demo | [Launch ATLAS](https://sagnic05.github.io/ATLAS/) |
| 💻 Source Code | [GitHub Repository](https://github.com/sagnic05/ATLAS) |
| 🐛 Issues | [Report an Issue](https://github.com/sagnic05/ATLAS/issues) |
| 📄 License | [MIT License](./LICENSE) |

---

## 👨‍💻 Developer

<div align="center">

### Sagnic Bhattacharyya

**BTech CSE | Web Developer | Creative Technologist**

[![GitHub](https://img.shields.io/badge/GitHub-sagnic05-181717?style=for-the-badge&logo=github)](https://github.com/sagnic05)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-0078D4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://sagnic05.github.io/sagnic_portfolio2.0/)
[![LeetCode](https://img.shields.io/badge/LeetCode-Sagnic05-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/Sagnic05/)

</div>

---

## 📜 License

This project is licensed under the MIT License.

See the [LICENSE](./LICENSE) file for details.

---

<div align="center">

### ⭐ Support ATLAS

If you find this project interesting, consider giving it a star.

**Built with creativity, mathematics and JavaScript.**

🌍 **Generate. Sculpt. Explore.**

</div>

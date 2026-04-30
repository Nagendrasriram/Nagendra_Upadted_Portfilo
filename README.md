# 🚀 NAGENDRA SRIRAM - PORTFOLIO

Welcome to the Nagendra portfolio. This is not a standard static website; it is a highly interactive, 3D-accelerated cinematic experience designed to showcase elite engineering and system design capabilities. 

Built for Nagendra Sriram, this portfolio leverages the absolute bleeding edge of frontend web technologies to create a "SpaceX/Tesla" level immersive experience.

---

**🔴 LIVE DEMO: [https://nagendra-portfolio-jet.vercel.app/](https://nagendra-portfolio-jet.vercel.app/)**
## 🌌 Core Features & The "God Mode" Engine

This portfolio pushes browser limits by combining WebGL rendering with complex physics-based scrolling engines. 

### 1. Three.js WebGL Red Waves Terrain
The background is an infinitely undulating, deep-red 3D wireframe terrain rendered via **Three.js**. 
* **Math-driven Animation**: Uses sine and cosine algorithms bound to `requestAnimationFrame` to physically distort thousands of vertices in real-time.
* **Interactive Camera**: The camera dynamically pans and shifts on the X and Y axes based on normalized mouse coordinates, creating deep parallax.

### 2. GSAP Velocity Skew Physics (Beast Mode)
The entire DOM architecture is bound to scroll momentum using **GSAP** and **ScrollTrigger**.
* When the user scrolls fast, the HTML elements physically bend and skew relative to the scroll velocity. 
* This creates a liquid, high-momentum "Beast Mode" feeling that makes the site feel alive.

### 3. Lenis Zero-Latency Smooth Scroll
Native scrolling is intercepted and overridden by the **Lenis** engine.
* This guarantees butter-smooth frame interpolation, crucial for keeping the WebGL and GSAP animations perfectly synced without jitter.

### 4. Custom ScrambleText Glitch Engine
All primary headings use a custom-built JavaScript class (`ScrambleText`).
* When elements enter the viewport, they execute a cyberpunk "hacking" effect, rapidly cycling through symbols (`!<>-_\\/[]{}`) before settling on the actual text.

### 5. Advanced CSS 3D & Straight-Line Timeline
* **Perspective Integration**: The `.content-box` cards are mapped in 3D space. 
* **Sticky Navigation**: The "PROJECTS" heading leverages modern `position: sticky` with backdrop blur, allowing it to float seamlessly over the timeline.
* **VanillaTilt Physics**: Every interactive card and button utilizes `vanilla-tilt.js` to react to mouse positioning with 3D rotation and dynamic glare lighting.
* **Magnetic Buttons**: Navigation links and footer buttons are drawn toward the user's cursor using GSAP coordinate mapping.

### 6. Morphing Geometric Cursor
The standard cursor is hidden and replaced by a custom diamond SVG path that uses spring physics (`speed = 0.12`) to trail behind the mouse. Upon hovering magnetic elements, the cursor expands, rotates, and glows.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5 & CSS3** | Core structure, advanced `clip-path`, `backdrop-filter`, and keyframe glitches. |
| **Vanilla JavaScript** | High-performance logic, math-based cursor physics, and DOM orchestration. |
| **Three.js (r134)** | WebGL 3D terrain rendering and camera control. |
| **GSAP (3.12)** | Physics, stagger reveals, and velocity skewing. |
| **Lenis (1.0.34)** | Hardware-accelerated smooth scrolling. |
| **SplitType** | Character-level DOM splitting for advanced typographic animations. |
| **Vanilla-Tilt** | Sub-pixel 3D card interactions with dynamic light glare. |

---

## 💻 How To Run Locally

Because this project relies on ES modules and fetched assets (fonts, libraries), it **must be run on a local web server**. You cannot just double-click the `index.html` file, or the security policies of your browser will block the animations.

### Option 1: Using Python (Recommended)
If you have Python installed, open your terminal/command prompt in this folder and run:
```bash
python -m http.server 8000
```
Then open your browser and go to: `http://localhost:8000`

### Option 2: Using Node.js / VS Code
* If you use **VS Code**, install the **Live Server** extension and click "Go Live" at the bottom right.
* If you use Node.js, you can run `npx serve` or `npx http-server`.

---

## 📁 File Architecture

* `index.html` - The semantic skeleton. Contains the massive `<canvas>` element and the `timeline` structure.
* `styles.css` - The visual engine. Contains the cyberpunk variables (`--accent-neon`, `--accent`), massive CSS animations (`glitch-anim`), and the responsive grid layout.
* `script.js` - The brains of the operation. Orchestrates Three.js, GSAP ScrollTriggers, cursor physics, and the ScrambleText engine.

---

*"I am driven to build the extraordinary." - Nagendra Sriram*

// Ensure GSAP plugins are registered
gsap.registerPlugin(ScrollTrigger);

// 1. GOD MODE V3: Three.js Undulating RED WAVES Cyber Terrain
const canvas = document.getElementById('godModeCanvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.set(0, 15, 60);
camera.lookAt(0, 0, 0);

// Create a massive plane geometry for the waves
const planeGeometry = new THREE.PlaneGeometry(200, 200, 60, 60);
const planeMaterial = new THREE.MeshBasicMaterial({ 
    color: 0xff003c, // Cyberpunk red wireframe (The Red Waves the user wanted)
    wireframe: true,
    transparent: true,
    opacity: 0.3
});
const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
planeMesh.rotation.x = -Math.PI / 2;
scene.add(planeMesh);

// Store original vertices for undulation
const vertices = planeMesh.geometry.attributes.position.array;
const originalZ = [];
for (let i = 2; i < vertices.length; i += 3) {
    originalZ.push(vertices[i]);
}

let mouseX = 0;
let mouseY = 0;
document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

const clock = new THREE.Clock();
function animateTerrain() {
    requestAnimationFrame(animateTerrain);
    const elapsedTime = clock.getElapsedTime();
    
    // Animate vertices to create the red waves
    for (let i = 0, j = 2; j < vertices.length; i++, j += 3) {
        const x = vertices[j - 2];
        const y = vertices[j - 1];
        vertices[j] = Math.sin(x * 0.1 + elapsedTime * 2) * 2 + Math.cos(y * 0.1 + elapsedTime * 2) * 2;
    }
    planeMesh.geometry.attributes.position.needsUpdate = true;
    
    // Slight camera pan based on mouse
    camera.position.x += (mouseX * 20 - camera.position.x) * 0.05;
    camera.position.y += ((mouseY * 10 + 15) - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}
animateTerrain();

// Resize handling
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 2. Lenis Smooth Scroll Setup
const lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    smooth: true,
    mouseMultiplier: 1.2
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time)=>{ lenis.raf(time * 1000) });
gsap.ticker.lagSmoothing(0);

// 3. GSAP Velocity Skew (God Mode Distortion)
let proxy = { skew: 0 },
    skewSetter = gsap.quickSetter(".skew-elem", "skewY", "deg"),
    clamp = gsap.utils.clamp(-20, 20);

ScrollTrigger.create({
  onUpdate: (self) => {
    let skew = clamp(self.getVelocity() / -100);
    if (Math.abs(skew) > Math.abs(proxy.skew)) {
      proxy.skew = skew;
      gsap.to(proxy, {skew: 0, duration: 1, ease: "elastic.out(1, 0.3)", overwrite: true, onUpdate: () => skewSetter(proxy.skew)});
    }
  }
});
gsap.set(".skew-elem", {transformOrigin: "center center", force3D: true});

// 4. Custom Morphing Cursor Physics (Diamond)
const cursorDot = document.querySelector('.cursor-dot');
const cursorTrail = document.querySelector('.cursor-trail');

let mouseObj = { x: window.innerWidth/2, y: window.innerHeight/2 };
let trail = { x: window.innerWidth/2, y: window.innerHeight/2 };

window.addEventListener('mousemove', e => {
    mouseObj.x = e.clientX;
    mouseObj.y = e.clientY;
});

const speed = 0.12;
function animateCursor() {
    trail.x += (mouseObj.x - trail.x) * speed;
    trail.y += (mouseObj.y - trail.y) * speed;
    
    cursorDot.style.left = mouseObj.x + 'px';
    cursorDot.style.top = mouseObj.y + 'px';
    cursorTrail.style.left = trail.x + 'px';
    cursorTrail.style.top = trail.y + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

const magnetics = document.querySelectorAll('.magnetic');
magnetics.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.5, y: y * 0.5, duration: 0.5, ease: 'power2.out' });
        cursorTrail.classList.add('active');
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.3)' });
        cursorTrail.classList.remove('active');
    });
});

// 5. Scramble Text Effect on Scroll
class ScrambleText {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.original = el.innerText;
        this.update = this.update.bind(this);
    }
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    update() {
        let output = '';
        let complete = 0;
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span style="color:var(--accent-neon)">${char}</span>`;
            } else {
                output += from;
            }
        }
        this.el.innerHTML = output;
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

document.querySelectorAll('.scramble-trigger').forEach(el => {
    const scrambler = new ScrambleText(el);
    ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => scrambler.setText(scrambler.original)
    });
});

document.querySelectorAll('.skills-ticker').forEach(ticker => {
    ticker.innerHTML += ticker.innerHTML + ticker.innerHTML;
});

// 6. Preloader Epic GSAP
const tlLoader = gsap.timeline();
const scramblers = [];
document.querySelectorAll('.scramble-text').forEach(el => {
    const s = new ScrambleText(el);
    scramblers.push(s);
    s.setText(s.original);
});

const heroTitles = new SplitType('.hero-title', { types: 'chars' });
gsap.set(heroTitles.chars, { opacity: 0, y: 150, scale: 2, rotationX: -90 });

tlLoader.to('.loader-progress', {
    width: '100%',
    duration: 2,
    ease: 'power3.inOut'
})
.to('.loader', {
    yPercent: -100,
    duration: 1.2,
    ease: 'power4.inOut'
})
.to(heroTitles.chars, {
    opacity: 1,
    y: 0,
    scale: 1,
    rotationX: 0,
    stagger: 0.05,
    duration: 1.5,
    ease: 'elastic.out(1, 0.3)'
}, "-=0.5")
.from('.reveal-text', {
    opacity: 0,
    y: 50,
    stagger: 0.2,
    duration: 1,
    ease: 'power3.out'
}, "-=1");

// 7. Advanced Clip-Path Reveal for About Section
gsap.from('.about-text-wrapper', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 70%',
    },
    clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
    duration: 2,
    ease: 'power4.inOut'
});

const splitAbout = new SplitType('.about-text.large-text', { types: 'chars' });
gsap.from(splitAbout.chars, {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 60%',
    },
    opacity: 0,
    y: 50,
    stagger: 0.02,
    duration: 1,
    ease: 'back.out(1.5)'
});

// 8. The Legacy - Straight Line Vertical Timeline Reveal
gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    // The items will slide up smoothly
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
    
    // The dots on the straight line will scale in
    const dot = item.querySelector('.timeline-dot');
    gsap.from(dot, {
        scrollTrigger: {
            trigger: item,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        scale: 0,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(2)"
    });
});

// Timeline center line draws down
gsap.from('.timeline-line', {
    scrollTrigger: {
        trigger: '.legacy-timeline',
        start: "top 70%",
        end: "bottom 80%",
        scrub: 1
    },
    scaleY: 0,
    transformOrigin: "top center",
    ease: "none"
});

// 9. Footer Reveal
const splitFooter = new SplitType('.footer-title', { types: 'chars' });
gsap.from(splitFooter.chars, {
    scrollTrigger: { trigger: '.footer', start: 'top 80%' },
    opacity: 0, y: 100, scale: 0.5, rotationX: 180, stagger: 0.05, duration: 1.5, ease: 'elastic.out(1, 0.4)'
});

// Contact Form
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btnText = contactForm.querySelector('.btn-text');
    const originalText = btnText.innerHTML;
    
    const scrambler = new ScrambleText(btnText);
    scrambler.setText('TRANSMITTING...');
    
    setTimeout(() => {
        contactForm.reset();
        scrambler.setText(originalText);
        formMessage.style.color = 'var(--accent)';
        
        const msgScrambler = new ScrambleText(formMessage);
        msgScrambler.original = 'GOD MODE ACTIVATED. SIGNAL SECURED.';
        msgScrambler.setText(msgScrambler.original);
        
        setTimeout(()=> formMessage.textContent = '', 5000);
    }, 2000);
});

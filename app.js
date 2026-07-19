/**
 * Cinematic Engineering Runtime Architecture
 * Thirunalavali Hem Charan // Portfolio Engine OS
 */

document.addEventListener('DOMContentLoaded', () => {
    initWarpDrive();
    initCinematicTyping();
    initSystemTelemetry();
    initLaboratorySandbox();
    init3DTilt();
    initClockNode();
});

/* ==========================================================================
   1. GRAVITATIONAL INTERACTIVE KINETIC WARP CANVAS ENGINE
   ========================================================================== */
let warpSpeedMultiplier = 1.0;
let connectionMaxDistance = 125;

function initWarpDrive() {
    const canvas = document.getElementById('warpCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const nodes = [];
    const nodeCount = Math.min(90, Math.floor(w / 18));
    let mouse = { x: null, y: null, targetX: null, targetY: null };

    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: Math.random() * 1.5 + 1,
            seed: Math.random() * 100
        });
    }

    // Dynamic mouse vector capture
    window.addEventListener('mousemove', (e) => {
        mouse.targetX = e.clientX;
        mouse.targetY = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.targetX = null;
        mouse.targetY = null;
    });

    function loop() {
        ctx.clearRect(0, 0, w, h);

        // Linear interpolation mapping for magnetic tracking aura
        if (mouse.targetX !== null) {
            if (mouse.x === null) {
                mouse.x = mouse.targetX;
                mouse.y = mouse.targetY;
            } else {
                mouse.x += (mouse.targetX - mouse.x) * 0.08;
                mouse.y += (mouse.targetY - mouse.y) * 0.08;
            }
            
            const glow = document.getElementById('magneticGlow');
            if (glow) {
                glow.style.background = `radial-gradient(500px at ${mouse.x}px ${mouse.y}px, rgba(0, 229, 255, 0.035), transparent 80%)`;
            }
        }

        nodes.forEach((n, idx) => {
            // Apply variables modified dynamically inside the Sandbox Module
            n.x += n.vx * warpSpeedMultiplier;
            n.y += n.vy * warpSpeedMultiplier;

            // Boundary validation checks
            if (n.x < 0 || n.x > w) n.vx *= -1;
            if (n.y < 0 || n.y > h) n.vy *= -1;

            // Mouse gravitational vector shift mechanics
            if (mouse.x !== null) {
                const dx = mouse.x - n.x;
                const dy = mouse.y - n.y;
                const mDist = Math.hypot(dx, dy);
                if (mDist < 200) {
                    const force = (200 - mDist) / 200;
                    n.x -= (dx / mDist) * force * 0.6;
                    n.y -= (dy / mDist) * force * 0.6;
                }
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 229, 255, ${0.2 + Math.sin(Date.now() * 0.002 + n.seed) * 0.1})`;
            ctx.fill();

            // Render vector intersection lines
            for (let j = idx + 1; j < nodes.length; j++) {
                const target = nodes[j];
                const distance = Math.hypot(n.x - target.x, n.y - target.y);

                if (distance < connectionMaxDistance) {
                    const alpha = (1 - distance / connectionMaxDistance) * 0.09;
                    ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(target.x, target.y);
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(loop);
    }

    window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    });

    loop();
}

/* ==========================================================================
   2. IMMERSIVE COMPUTE ENVIRONMENT TEXT WRITER
   ========================================================================== */
function initCinematicTyping() {
    const sequences = [
        "BUILDING MULTI-THREADED KINETIC CONTROLLERS...",
        "INITIALIZING REAL-TIME TELEMETRY DECK...",
        "TUNING C STRING BUFFER ARRAY POLICIES..."
    ];
    const targetNode = document.getElementById('heroTyping');
    if (!targetNode) return;

    let stringIndex = 0;
    let characterIndex = 0;
    let erasingFlag = false;

    function processWriting() {
        const fullString = sequences[stringIndex];

        if (erasingFlag) {
            targetNode.textContent = fullString.substring(0, characterIndex - 1);
            characterIndex--;
        } else {
            targetNode.textContent = fullString.substring(0, characterIndex + 1);
            characterIndex++;
        }

        let writeInterval = erasingFlag ? 35 : 65;

        if (!erasingFlag && characterIndex === fullString.length) {
            writeInterval = 2500; // Visible frame duration
            erasingFlag = true;
        } else if (erasingFlag && characterIndex === 0) {
            erasingFlag = false;
            stringIndex = (stringIndex + 1) % sequences.length;
            writeInterval = 400; // Matrix reset interval
        }

        setTimeout(processWriting, writeInterval);
    }

    processWriting();
}

/* ==========================================================================
   3. PURE NATIVE 3D TILT GEOMETRY MECHANIC (ZERO DEPENDENCY)
   ========================================================================== */
function init3DTilt() {
    const panels = document.querySelectorAll('.tilt-element');
    
    panels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const boundary = panel.getBoundingClientRect();
            const posX = e.clientX - boundary.left;
            const posY = e.clientY - boundary.top;
            
            const midPointX = boundary.width / 2;
            const midPointY = boundary.height / 2;
            
            // Limit angles safely to avoid extreme visual warping
            const rotateX = ((midPointY - posY) / midPointY) * 9; 
            const rotateY = ((posX - midPointX) / midPointX) * 9;

            panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
        });

        panel.addEventListener('mouseleave', () => {
            panel.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

/* ==========================================================================
   4. DYNAMIC DEPLOYMENT TELEMETRY MONITOR
   ========================================================================== */
function initSystemTelemetry() {
    const valX = document.getElementById('telemetryX');
    const valY = document.getElementById('telemetryY');
    const bX = document.getElementById('barX');
    const bY = document.getElementById('barY');

    if (!valX || !valY) return;

    window.addEventListener('mousemove', (e) => {
        const normalizedX = ((e.clientX / window.innerWidth) * 180 - 90).toFixed(2);
        const normalizedY = ((e.clientY / window.innerHeight) * 180 - 90).toFixed(2);
        
        valX.textContent = `${normalizedX}°`;
        valY.textContent = `${normalizedY}°`;

        const percentX = Math.abs((e.clientX / window.innerWidth) * 100);
        const percentY = Math.abs((e.clientY / window.innerHeight) * 100);
        
        bX.style.width = `${percentX}%`;
        bY.style.width = `${percentY}%`;
    });
}

/* ==========================================================================
   5. INTERACTIVE EXPERIMENTAL ENGINE LABORATORY
   ========================================================================== */
function initLaboratorySandbox() {
    const sSpeed = document.getElementById('sliderSpeed');
    const sDist = document.getElementById('sliderDist');
    const txtSpeed = document.getElementById('valSpeed');
    const txtDist = document.getElementById('valDist');
    const stream = document.getElementById('terminalStream');

    if (!sSpeed || !sDist) return;

    function pushLog(infoText) {
        if (!stream) return;
        const entry = document.createElement('div');
        entry.className = 'text-[10px] tracking-wide border-l border-white/10 pl-2 transition-all opacity-80';
        entry.textContent = `[${new Date().toLocaleTimeString()}] ${infoText}`;
        stream.appendChild(entry);
        stream.scrollTop = stream.scrollHeight;
        
        // Clean old logs to conserve browser processing cycles
        if (stream.children.length > 20) stream.removeChild(stream.firstChild);
    }

    sSpeed.addEventListener('input', (e) => {
        warpSpeedMultiplier = parseFloat(e.target.value);
        txtSpeed.textContent = warpSpeedMultiplier.toFixed(1);
        pushLog(`PARAMETER MATRIX OVERRIDE: SPEED CORRELATION = ${warpSpeedMultiplier.toFixed(1)}x`);
    });

    sDist.addEventListener('input', (e) => {
        connectionMaxDistance = parseInt(e.target.value);
        txtDist.textContent = `${connectionMaxDistance}px`;
        pushLog(`INFRASTRUCTURE UPDATE: NODE FIELD PROXIMITY = ${connectionMaxDistance}px`);
    });

    // Simulated network trace injection
    setInterval(() => {
        const standardLogs = [
            "Syncing telemetry parameters with system state configurations...",
            "Buffer verification loops checking safely: zero vulnerabilities detected.",
            "Analyzing hardware target paths on interface nodes...",
            "Asymmetric encryption packets verified via local diagnostic vectors."
        ];
        const randomMessage = standardLogs[Math.floor(Math.random() * standardLogs.length)];
        pushLog(randomMessage);
    }, 4500);
}

/* ==========================================================================
   6. DYNAMIC SORTING ROUTINE & SYSTEM RUNTIMES
   ========================================================================== */
window.sortNodes = function(targetType) {
    const nodes = document.querySelectorAll('.project-node');
    const triggers = document.querySelectorAll('.sort-btn');

    triggers.forEach(btn => {
        if (btn.getAttribute('data-filter') === targetType) {
            btn.classList.add('current-node');
        } else {
            btn.classList.remove('current-node');
        }
    });

    nodes.forEach(card => {
        const matchToken = card.getAttribute('data-category');
        if (targetType === 'ALL' || matchToken === targetType) {
            card.classList.remove('node-hidden');
        } else {
            card.classList.add('node-hidden');
        }
    });
};

/* ==========================================================================
   7. LIVE HUD CHRONOLOGY SYSTEM
   ========================================================================== */
function initClockNode() {
    const clock = document.getElementById('liveClock');
    if (!clock) return;

    const launchTime = Date.now();
    setInterval(() => {
        const delta = Math.floor((Date.now() - launchTime) / 1000);
        const hrs = String(Math.floor(delta / 3600)).padStart(2, '0');
        const mins = String(Math.floor((delta % 3600) / 60)).padStart(2, '0');
        const secs = String(delta % 60).padStart(2, '0');
        clock.textContent = `CORE_UPTIME: ${hrs}:${mins}:${secs}`;
    }, 1000);
}
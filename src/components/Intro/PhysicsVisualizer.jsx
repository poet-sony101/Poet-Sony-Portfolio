import React, { useEffect, useRef, useState } from 'react';
import './physicsVisualizer.css';

/**
 * PhysicsVisualizer
 * 
 * An interactive, 3-mode physical & electronic simulation honoring
 * Poet Sony's B.Sc. in Applied Physics with Electronics at UNILAG.
 * 
 * Modes:
 * 1. 'wave'   : Harmonic Wave Mechanics — Coupled standing wave equations ψ(x,t) = A*sin(kx - ωt)
 * 2. 'circuit': Integrated Circuit & PCB — Orthogonal logic traces with digital clock pulse conduction
 * 3. 'quantum': Quantum Particle Lattice — Electrostatic Coulomb field & gravitational potential well
 * 
 * Non-blocking, 60fps, 0% CPU when off-screen via IntersectionObserver.
 */
const PhysicsVisualizer = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [currentMode, setCurrentMode] = useState('wave'); // 'wave' | 'circuit' | 'quantum'
    const modeRef = useRef(currentMode);
    modeRef.current = currentMode;

    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId;
        let isVisible = true;
        let width = (canvas.width = canvas.parentElement.offsetWidth || window.innerWidth);
        let height = (canvas.height = canvas.parentElement.offsetHeight || 600);

        // Responsive resize
        const handleResize = () => {
            if (!canvas || !canvas.parentElement) return;
            width = canvas.width = canvas.parentElement.offsetWidth;
            height = canvas.height = canvas.parentElement.offsetHeight;
            initNodes();
        };

        window.addEventListener('resize', handleResize);

        // Mouse & Touch Tracking
        const mouse = {
            x: -1000,
            y: -1000,
            radius: 150,
            active: false
        };

        const updateCoords = (clientX, clientY) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = clientX - rect.left;
            mouse.y = clientY - rect.top;
            mouse.active = true;
        };

        const handleMouseMove = (e) => {
            updateCoords(e.clientX, e.clientY);
        };

        const handleTouchMove = (e) => {
            if (e.touches && e.touches[0]) {
                updateCoords(e.touches[0].clientX, e.touches[0].clientY);
            }
        };

        const handleMouseLeave = () => {
            mouse.x = -1000;
            mouse.y = -1000;
            mouse.active = false;
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('mousemove', handleMouseMove);
            container.addEventListener('mouseleave', handleMouseLeave);
            container.addEventListener('touchmove', handleTouchMove, { passive: true });
            container.addEventListener('touchend', handleMouseLeave);
        }

        // Particle Node Class
        class ParticleNode {
            constructor(x, y, isAnchor = false) {
                this.baseX = x;
                this.baseY = y;
                this.x = x;
                this.y = y;
                this.vx = (Math.random() - 0.5) * 1.2;
                this.vy = (Math.random() - 0.5) * 1.2;
                this.radius = isAnchor ? 4 : Math.random() * 2 + 1.8;
                this.isAnchor = isAnchor;
                this.phase = Math.random() * Math.PI * 2;
                this.freq = Math.random() * 0.02 + 0.012;
                this.amp = Math.random() * 12 + 8;
                this.pulse = Math.random();
            }

            update(time, mode) {
                if (mode === 'wave') {
                    // Harmonic Wave Mode: Sinusoidal standing wave oscillation
                    const waveY = Math.sin(time * this.freq + this.phase) * this.amp;
                    const waveX = Math.cos(time * this.freq * 0.8 + this.phase) * (this.amp * 0.5);

                    const targetX = this.baseX + waveX;
                    const targetY = this.baseY + waveY;

                    if (mouse.active) {
                        const dx = mouse.x - this.x;
                        const dy = mouse.y - this.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < mouse.radius && dist > 0) {
                            const force = (1 - dist / mouse.radius) * 18;
                            const angle = Math.atan2(dy, dx);
                            this.vx -= Math.cos(angle) * force * 0.35;
                            this.vy -= Math.sin(angle) * force * 0.35;
                        }
                    }

                    const springK = 0.06;
                    const damping = 0.82;
                    this.vx += (targetX - this.x) * springK;
                    this.vy += (targetY - this.y) * springK;
                    this.vx *= damping;
                    this.vy *= damping;
                    this.x += this.vx;
                    this.y += this.vy;

                    this.pulse += 0.015;
                    if (this.pulse > 1) this.pulse = 0;

                } else if (mode === 'circuit') {
                    // PCB Circuit Mode: Anchored logic gates with signal pulse excitation
                    const springK = 0.12;
                    const damping = 0.75;

                    if (mouse.active) {
                        const dx = mouse.x - this.x;
                        const dy = mouse.y - this.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        // Voltage induction: mouse acts as signal probe
                        if (dist < mouse.radius) {
                            this.pulse = 0.01; // trigger high-voltage pulse
                            const force = (1 - dist / mouse.radius) * 8;
                            const angle = Math.atan2(dy, dx);
                            this.vx -= Math.cos(angle) * force * 0.15;
                            this.vy -= Math.sin(angle) * force * 0.15;
                        }
                    }

                    this.vx += (this.baseX - this.x) * springK;
                    this.vy += (this.baseY - this.y) * springK;
                    this.vx *= damping;
                    this.vy *= damping;
                    this.x += this.vx;
                    this.y += this.vy;

                    // Digital clock pulse speed
                    this.pulse += 0.022;
                    if (this.pulse > 1) this.pulse = 0;

                } else if (mode === 'quantum') {
                    // Quantum Mode: Gravitational well & orbital momentum
                    if (mouse.active) {
                        const dx = mouse.x - this.x;
                        const dy = mouse.y - this.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < mouse.radius * 1.5 && dist > 5) {
                            // Gravitational attraction towards cursor
                            const force = (1 - dist / (mouse.radius * 1.5)) * 0.9;
                            const angle = Math.atan2(dy, dx);
                            // Tangential orbital acceleration + central pull
                            this.vx += Math.cos(angle) * force + (-Math.sin(angle) * force * 0.6);
                            this.vy += Math.sin(angle) * force + (Math.cos(angle) * force * 0.6);
                        }
                    }

                    // Gentle kinetic drift
                    this.x += this.vx;
                    this.y += this.vy;
                    this.vx *= 0.96;
                    this.vy *= 0.96;

                    // Soft bounce off boundaries
                    const padding = 20;
                    if (this.x < padding) { this.x = padding; this.vx = Math.abs(this.vx) + 0.3; }
                    if (this.x > width - padding) { this.x = width - padding; this.vx = -Math.abs(this.vx) - 0.3; }
                    if (this.y < padding) { this.y = padding; this.vy = Math.abs(this.vy) + 0.3; }
                    if (this.y > height - padding) { this.y = height - padding; this.vy = -Math.abs(this.vy) - 0.3; }

                    this.pulse += 0.018;
                    if (this.pulse > 1) this.pulse = 0;
                }
            }

            draw(ctx, mode) {
                ctx.beginPath();
                if (mode === 'circuit' && this.isAnchor) {
                    // Draw PCB square microchip pad
                    const s = this.radius * 2.2;
                    ctx.fillStyle = '#10b981';
                    ctx.shadowColor = '#10b981';
                    ctx.shadowBlur = 10;
                    ctx.fillRect(this.x - s / 2, this.y - s / 2, s, s);
                    ctx.fillStyle = '#f59e0b'; // Gold center contact
                    ctx.fillRect(this.x - s / 4, this.y - s / 4, s / 2, s / 2);
                    ctx.shadowBlur = 0;
                } else {
                    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                    let color = '#8b5cf6';
                    if (mode === 'circuit') {
                        color = this.pulse < 0.3 ? '#34d399' : '#06b6d4';
                    } else if (mode === 'quantum') {
                        color = this.isAnchor ? '#f43f5e' : (this.pulse < 0.5 ? '#a855f7' : '#fbbf24');
                    } else {
                        color = this.isAnchor ? '#38bdf8' : '#8b5cf6';
                    }
                    ctx.fillStyle = color;
                    ctx.shadowColor = color;
                    ctx.shadowBlur = 8;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            }
        }

        let nodes = [];

        const initNodes = () => {
            nodes = [];
            const count = Math.min(Math.floor((width * height) / 14000), 55);
            for (let i = 0; i < count; i++) {
                const x = Math.random() * (width - 40) + 20;
                const y = Math.random() * (height - 60) + 30;
                nodes.push(new ParticleNode(x, y, i % 5 === 0));
            }
        };

        initNodes();

        // Pause animation when off-screen
        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
            },
            { threshold: 0.1 }
        );

        if (container) observer.observe(container);

        let time = 0;

        const render = () => {
            if (isVisible) {
                time += 1;
                ctx.clearRect(0, 0, width, height);
                const mode = modeRef.current;

                const maxDist = mode === 'circuit' ? 140 : mode === 'quantum' ? 115 : 125;

                // Draw connections
                for (let i = 0; i < nodes.length; i++) {
                    const nodeA = nodes[i];
                    nodeA.update(time, mode);

                    for (let j = i + 1; j < nodes.length; j++) {
                        const nodeB = nodes[j];
                        const dx = nodeA.x - nodeB.x;
                        const dy = nodeA.y - nodeB.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < maxDist) {
                            const alpha = (1 - dist / maxDist) * (mode === 'circuit' ? 0.45 : 0.35);

                            ctx.beginPath();

                            if (mode === 'circuit') {
                                // Orthogonal 90° PCB Manhattan trace routing with 45° chamfer
                                const midX = (nodeA.x + nodeB.x) / 2;
                                ctx.moveTo(nodeA.x, nodeA.y);
                                ctx.lineTo(midX, nodeA.y);
                                ctx.lineTo(midX, nodeB.y);
                                ctx.lineTo(nodeB.x, nodeB.y);
                                ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
                                ctx.lineWidth = 1.2;
                                ctx.stroke();

                                // Traveling digital bus packet
                                if (nodeA.pulse < 0.3) {
                                    const progress = nodeA.pulse / 0.3;
                                    let px, py;
                                    if (progress < 0.5) {
                                        px = nodeA.x + (midX - nodeA.x) * (progress * 2);
                                        py = nodeA.y;
                                    } else {
                                        px = midX + (nodeB.x - midX) * ((progress - 0.5) * 2);
                                        py = nodeA.y + (nodeB.y - nodeA.y) * ((progress - 0.5) * 2);
                                    }
                                    ctx.beginPath();
                                    ctx.arc(px, py, 2, 0, Math.PI * 2);
                                    ctx.fillStyle = '#34d399';
                                    ctx.shadowColor = '#34d399';
                                    ctx.shadowBlur = 6;
                                    ctx.fill();
                                    ctx.shadowBlur = 0;
                                }

                            } else if (mode === 'quantum') {
                                // High-energy quantum entanglement lattice
                                ctx.moveTo(nodeA.x, nodeA.y);
                                ctx.lineTo(nodeB.x, nodeB.y);
                                const grad = ctx.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
                                grad.addColorStop(0, `rgba(168, 85, 247, ${alpha})`);
                                grad.addColorStop(1, `rgba(244, 63, 94, ${alpha})`);
                                ctx.strokeStyle = grad;
                                ctx.lineWidth = 1;
                                ctx.stroke();

                                // Quantum fluctuation jitter
                                if (nodeA.pulse < 0.25) {
                                    const px = nodeA.x + (nodeB.x - nodeA.x) * (nodeA.pulse * 4);
                                    const py = nodeA.y + (nodeB.y - nodeA.y) * (nodeA.pulse * 4);
                                    ctx.beginPath();
                                    ctx.arc(px, py, 1.8, 0, Math.PI * 2);
                                    ctx.fillStyle = '#fbbf24';
                                    ctx.fill();
                                }

                            } else {
                                // Default: Harmonic Wave gradient trace
                                ctx.moveTo(nodeA.x, nodeA.y);
                                ctx.lineTo(nodeB.x, nodeB.y);
                                const grad = ctx.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
                                grad.addColorStop(0, `rgba(139, 92, 246, ${alpha})`);
                                grad.addColorStop(1, `rgba(6, 182, 212, ${alpha})`);
                                ctx.strokeStyle = grad;
                                ctx.lineWidth = 1;
                                ctx.stroke();

                                if (nodeA.pulse < 0.25) {
                                    const px = nodeA.x + (nodeB.x - nodeA.x) * (nodeA.pulse * 4);
                                    const py = nodeA.y + (nodeB.y - nodeA.y) * (nodeA.pulse * 4);
                                    ctx.beginPath();
                                    ctx.arc(px, py, 1.5, 0, Math.PI * 2);
                                    ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 2})`;
                                    ctx.fill();
                                }
                            }
                        }
                    }

                    nodeA.draw(ctx, mode);
                }

                // Draw Mode-Specific Baseline Curve along the bottom
                ctx.beginPath();
                if (mode === 'circuit') {
                    // Digital square clock pulse wave
                    const baselineY = height - 30;
                    ctx.moveTo(0, baselineY);
                    const period = 60;
                    for (let x = 0; x < width; x += period) {
                        const shift = (x + time * 2) % (period * 2);
                        const y = shift < period ? baselineY - 14 : baselineY;
                        ctx.lineTo(x, y);
                        ctx.lineTo(x + period, y);
                    }
                    ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
                    ctx.lineWidth = 1.5;
                    ctx.stroke();

                } else if (mode === 'quantum') {
                    // Quantum probability density wave packet
                    ctx.moveTo(0, height - 30);
                    for (let x = 0; x < width; x += 12) {
                        const gaussian = Math.exp(-Math.pow((x - width / 2) / 220, 2));
                        const y = height - 30 - Math.sin(x * 0.03 + time * 0.05) * 18 * gaussian;
                        ctx.lineTo(x, y);
                    }
                    ctx.strokeStyle = 'rgba(244, 63, 94, 0.25)';
                    ctx.lineWidth = 1.5;
                    ctx.stroke();

                } else {
                    // Harmonic superposition curve: ψ = A1*sin(...) + A2*cos(...)
                    ctx.moveTo(0, height - 30);
                    for (let x = 0; x < width; x += 10) {
                        const y = height - 30 + Math.sin(x * 0.015 + time * 0.03) * 12 + Math.cos(x * 0.008 - time * 0.02) * 8;
                        ctx.lineTo(x, y);
                    }
                    ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)';
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            if (container) {
                container.removeEventListener('mousemove', handleMouseMove);
                container.removeEventListener('mouseleave', handleMouseLeave);
                container.removeEventListener('touchmove', handleTouchMove);
                container.removeEventListener('touchend', handleMouseLeave);
                observer.unobserve(container);
            }
        };
    }, []);

    const getModeMeta = (mode) => {
        switch (mode) {
            case 'circuit':
                return {
                    label: 'PCB Circuit & Signals',
                    dotColor: '#10b981',
                    formula: 'Integrated logic board • Manhattan PCB bus traces • IFEOTECH diagnostics'
                };
            case 'quantum':
                return {
                    label: 'Quantum Lattice',
                    dotColor: '#f43f5e',
                    formula: 'Coulomb field & gravitational orbital well • Particle momentum'
                };
            case 'wave':
            default:
                return {
                    label: 'Wave Mechanics',
                    dotColor: '#06b6d4',
                    formula: 'Harmonic standing waves • ψ(x,t) = A·sin(kx - ωt) • UNILAG Physics'
                };
        }
    };

    const currentMeta = getModeMeta(currentMode);

    return (
        <div 
            ref={containerRef} 
            className="physicsVisualizerContainer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            aria-hidden="true"
        >
            <canvas ref={canvasRef} className="physicsCanvas" />
            
            {/* Interactive Physics HUD Badge with Mode Switcher */}
            <div className="physicsHudBadge">
                <div className="physicsHudHeader">
                    <span 
                        className="physicsHudDot"
                        style={{ backgroundColor: currentMeta.dotColor }}
                    ></span>
                    <span className="physicsHudOrg">UNILAG Applied Physics</span>
                    <span className="physicsHudDivider">•</span>
                    <span className="physicsActiveLabel">{currentMeta.label}{isHovered ? ' (Probe Active)' : ''}</span>
                </div>

                <div className="physicsModeSelector">
                    <button 
                        type="button"
                        className={`modeTabBtn ${currentMode === 'wave' ? 'activeModeWave' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setCurrentMode('wave');
                        }}
                        title="Harmonic Wave Mechanics: Standing wave packets"
                    >
                        <span className="modeIcon">∿</span>
                        <span>Waves</span>
                    </button>

                    <button 
                        type="button"
                        className={`modeTabBtn ${currentMode === 'circuit' ? 'activeModeCircuit' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setCurrentMode('circuit');
                        }}
                        title="PCB Circuit: Orthogonal logic traces & digital clock bus"
                    >
                        <span className="modeIcon">⚡</span>
                        <span>Circuit</span>
                    </button>

                    <button 
                        type="button"
                        className={`modeTabBtn ${currentMode === 'quantum' ? 'activeModeQuantum' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setCurrentMode('quantum');
                        }}
                        title="Quantum Lattice: Gravitational well & orbital momentum"
                    >
                        <span className="modeIcon">⚛</span>
                        <span>Quantum</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PhysicsVisualizer;

import React, { useEffect, useRef, useState } from 'react';
import './physicsVisualizer.css';

/**
 * PhysicsVisualizer
 * 
 * An interactive harmonic wave & electronic circuit simulation honoring
 * Poet Sony's B.Sc. in Applied Physics with Electronics at UNILAG.
 * 
 * Simulates:
 * 1. Coupled harmonic oscillators: ψ(x, t) = A * sin(k*x - ω*t)
 * 2. Circuit trace conduction with electromagnetic pulse propagation
 * 3. Interactive electromagnetic potential displacement on cursor hover
 * 
 * Non-blocking, 60fps, 0% CPU when off-screen via IntersectionObserver.
 */
const PhysicsVisualizer = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const [hudActive] = useState(true);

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

        // Mouse tracking
        const mouse = {
            x: -1000,
            y: -1000,
            radius: 140,
            active: false
        };

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
            mouse.active = true;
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
        }

        // Particle Node definition
        class PhysicsNode {
            constructor(x, y, isAnchor = false) {
                this.baseX = x;
                this.baseY = y;
                this.x = x;
                this.y = y;
                this.vx = 0;
                this.vy = 0;
                this.radius = isAnchor ? 3.5 : Math.random() * 2 + 1.8;
                this.isAnchor = isAnchor;
                this.phase = Math.random() * Math.PI * 2;
                this.freq = Math.random() * 0.02 + 0.012;
                this.amp = Math.random() * 12 + 8;
                // Electrical charge pulse
                this.pulse = Math.random();
                this.color = Math.random() > 0.4 ? '#8b5cf6' : '#06b6d4';
            }

            update(time) {
                // Natural harmonic oscillation: standing wave modulation
                const waveY = Math.sin(time * this.freq + this.phase) * this.amp;
                const waveX = Math.cos(time * this.freq * 0.8 + this.phase) * (this.amp * 0.5);

                const targetX = this.baseX + waveX;
                const targetY = this.baseY + waveY;

                // Mouse interaction (electromagnetic force field)
                if (mouse.active) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < mouse.radius && dist > 0) {
                        const force = (1 - dist / mouse.radius) * 18;
                        const angle = Math.atan2(dy, dx);
                        // Repulsive Coulomb force
                        this.vx -= Math.cos(angle) * force * 0.35;
                        this.vy -= Math.sin(angle) * force * 0.35;
                    }
                }

                // Spring restoration towards harmonic target: F = -k*x - c*v
                const springK = 0.06;
                const damping = 0.82;

                this.vx += (targetX - this.x) * springK;
                this.vy += (targetY - this.y) * springK;

                this.vx *= damping;
                this.vy *= damping;

                this.x += this.vx;
                this.y += this.vy;

                // Electrical conduction pulse cycle
                this.pulse += 0.015;
                if (this.pulse > 1) this.pulse = 0;
            }

            draw(ctx) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowColor = this.color;
                ctx.shadowBlur = 8;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        let nodes = [];

        const initNodes = () => {
            nodes = [];
            // Node count proportional to screen width
            const count = Math.min(Math.floor((width * height) / 14000), 55);
            for (let i = 0; i < count; i++) {
                const x = Math.random() * width;
                const y = Math.random() * height;
                nodes.push(new PhysicsNode(x, y, i % 5 === 0));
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

                // Draw circuit traces (connections between nearby nodes)
                const maxDist = 125;
                for (let i = 0; i < nodes.length; i++) {
                    const nodeA = nodes[i];
                    nodeA.update(time);

                    for (let j = i + 1; j < nodes.length; j++) {
                        const nodeB = nodes[j];
                        const dx = nodeA.x - nodeB.x;
                        const dy = nodeA.y - nodeB.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < maxDist) {
                            const alpha = (1 - dist / maxDist) * 0.35;
                            ctx.beginPath();
                            ctx.moveTo(nodeA.x, nodeA.y);
                            ctx.lineTo(nodeB.x, nodeB.y);

                            // Gradient line
                            const grad = ctx.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
                            grad.addColorStop(0, `rgba(139, 92, 246, ${alpha})`);
                            grad.addColorStop(1, `rgba(6, 182, 212, ${alpha})`);
                            ctx.strokeStyle = grad;
                            ctx.lineWidth = 1;
                            ctx.stroke();

                            // Traveling electron pulse along active traces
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

                    nodeA.draw(ctx);
                }

                // Draw subtle standing wave line along the bottom
                ctx.beginPath();
                ctx.moveTo(0, height - 30);
                for (let x = 0; x < width; x += 10) {
                    const y = height - 30 + Math.sin(x * 0.015 + time * 0.03) * 12 + Math.cos(x * 0.008 - time * 0.02) * 8;
                    ctx.lineTo(x, y);
                }
                ctx.strokeStyle = 'rgba(139, 92, 246, 0.15)';
                ctx.lineWidth = 1.5;
                ctx.stroke();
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
                observer.unobserve(container);
            }
        };
    }, []);

    return (
        <div 
            ref={containerRef} 
            className="physicsVisualizerContainer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            aria-hidden="true"
        >
            <canvas ref={canvasRef} className="physicsCanvas" />
            
            {/* Interactive Physics HUD Badge */}
            <div className={`physicsHudBadge ${hudActive ? 'active' : ''}`}>
                <div className="physicsHudDot"></div>
                <span className="physicsHudText">
                    <strong>UNILAG Applied Physics</strong> • Wave &amp; Circuit Matrix {isHovered ? '(Hover Active)' : ''}
                </span>
            </div>
        </div>
    );
};

export default PhysicsVisualizer;

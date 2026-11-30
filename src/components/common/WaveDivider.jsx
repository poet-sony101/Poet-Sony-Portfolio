import React from 'react';
import './waveDivider.css';

/**
 * WaveDivider
 * 
 * An authentic harmonic standing wave section divider honoring
 * Poet Sony's Applied Physics & Electronics background.
 * 
 * Features:
 * - Mathematical superposition of fundamental wave ψ1 and overtone ψ2
 * - Node interference pattern with glowing quantum node center point
 * - Gradient tapering at edges for seamless integration with the tech grid
 * - Pure CSS smooth phase modulation (0% JavaScript CPU usage)
 */
const WaveDivider = ({ 
    variant = 'harmonic', // 'harmonic' | 'circuit' | 'quantum' | 'systems'
    label,
    nodeAnnotation
}) => {
    // Unique gradient ID per variant to avoid collision
    const gradId = `waveGrad-${variant}`;

    const getGradients = () => {
        switch (variant) {
            case 'circuit':
                return {
                    start: 'rgba(6, 182, 212, 0)',
                    mid1: 'rgba(6, 182, 212, 0.5)',
                    center: 'rgba(16, 185, 129, 0.7)',
                    mid2: 'rgba(6, 182, 212, 0.5)',
                    end: 'rgba(16, 185, 129, 0)',
                    nodeColor: '#10b981',
                    glowColor: 'rgba(16, 185, 129, 0.4)'
                };
            case 'quantum':
                return {
                    start: 'rgba(168, 85, 247, 0)',
                    mid1: 'rgba(168, 85, 247, 0.5)',
                    center: 'rgba(244, 63, 94, 0.7)',
                    mid2: 'rgba(251, 191, 36, 0.5)',
                    end: 'rgba(244, 63, 94, 0)',
                    nodeColor: '#f43f5e',
                    glowColor: 'rgba(244, 63, 94, 0.4)'
                };
            case 'systems':
                return {
                    start: 'rgba(59, 130, 246, 0)',
                    mid1: 'rgba(59, 130, 246, 0.5)',
                    center: 'rgba(139, 92, 246, 0.7)',
                    mid2: 'rgba(6, 182, 212, 0.5)',
                    end: 'rgba(59, 130, 246, 0)',
                    nodeColor: '#3b82f6',
                    glowColor: 'rgba(59, 130, 246, 0.4)'
                };
            case 'harmonic':
            default:
                return {
                    start: 'rgba(139, 92, 246, 0)',
                    mid1: 'rgba(139, 92, 246, 0.5)',
                    center: 'rgba(6, 182, 212, 0.7)',
                    mid2: 'rgba(139, 92, 246, 0.5)',
                    end: 'rgba(6, 182, 212, 0)',
                    nodeColor: '#06b6d4',
                    glowColor: 'rgba(6, 182, 212, 0.4)'
                };
        }
    };

    const colors = getGradients();

    return (
        <div className={`waveDividerWrapper waveDivider-${variant}`} aria-hidden="true">
            <svg 
                className="waveSvg" 
                viewBox="0 0 1200 48" 
                preserveAspectRatio="none"
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={colors.start} />
                        <stop offset="20%" stopColor={colors.mid1} />
                        <stop offset="50%" stopColor={colors.center} />
                        <stop offset="80%" stopColor={colors.mid2} />
                        <stop offset="100%" stopColor={colors.end} />
                    </linearGradient>

                    <linearGradient id={`${gradId}-secondary`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="35%" stopColor={colors.center} stopOpacity="0.25" />
                        <stop offset="50%" stopColor={colors.nodeColor} stopOpacity="0.4" />
                        <stop offset="65%" stopColor={colors.center} stopOpacity="0.25" />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>

                {/* Secondary Harmonic Wave (Harmonic overtone n=2) */}
                <path 
                    className="wavePathSecondary"
                    d="M0 24 Q150 10, 300 24 T600 24 T900 24 T1200 24" 
                    stroke={`url(#${gradId}-secondary)`} 
                    strokeWidth="1.2" 
                    strokeDasharray="4 4"
                />

                {/* Primary Fundamental Standing Wave ψ(x) = A*sin(kx) */}
                <path 
                    className="wavePathPrimary"
                    d="M0 24 C200 6, 400 42, 600 24 C800 6, 1000 42, 1200 24" 
                    stroke={`url(#${gradId})`} 
                    strokeWidth="1.75" 
                />
            </svg>

            {/* Glowing Interference Center Node Badge */}
            <div className="waveNodeCenter">
                <span 
                    className="waveNodeGlowDot" 
                    style={{ 
                        backgroundColor: colors.nodeColor,
                        boxShadow: `0 0 10px ${colors.glowColor}`
                    }}
                ></span>
                {label && (
                    <span className="waveNodePill">
                        <span className="waveSymbol">∿</span>
                        <span>{label}</span>
                        {nodeAnnotation && <span className="waveAnnotation">{nodeAnnotation}</span>}
                    </span>
                )}
            </div>
        </div>
    );
};

export default WaveDivider;

import React from 'react';
import './FestiveOverlay.css';

// Lightweight, pointer-events-none snowfall & New Year star sparkles
const FLAKES = [
    { left: '3%', delay: '0s', duration: '11s', size: '0.85rem', symbol: '❄', opacity: 0.65 },
    { left: '9%', delay: '2.5s', duration: '14s', size: '0.7rem', symbol: '✦', opacity: 0.55, gold: true },
    { left: '16%', delay: '1.2s', duration: '10s', size: '1rem', symbol: '❅', opacity: 0.6 },
    { left: '24%', delay: '4.1s', duration: '13s', size: '0.75rem', symbol: '❄', opacity: 0.5 },
    { left: '32%', delay: '0.8s', duration: '15s', size: '0.85rem', symbol: '✨', opacity: 0.6, gold: true },
    { left: '41%', delay: '3.4s', duration: '12s', size: '0.9rem', symbol: '❄', opacity: 0.55 },
    { left: '50%', delay: '1.8s', duration: '16s', size: '0.7rem', symbol: '❆', opacity: 0.5 },
    { left: '58%', delay: '5.2s', duration: '11.5s', size: '0.8rem', symbol: '★', opacity: 0.55, gold: true },
    { left: '66%', delay: '0.4s', duration: '13.5s', size: '0.95rem', symbol: '❄', opacity: 0.6 },
    { left: '74%', delay: '2.9s', duration: '12.5s', size: '0.75rem', symbol: '❅', opacity: 0.5 },
    { left: '82%', delay: '4.7s', duration: '14.5s', size: '0.85rem', symbol: '✨', opacity: 0.6, gold: true },
    { left: '90%', delay: '1.5s', duration: '10.8s', size: '0.9rem', symbol: '❄', opacity: 0.55 },
    { left: '96%', delay: '3.8s', duration: '13s', size: '0.7rem', symbol: '✦', opacity: 0.5, gold: true },
];

function FestiveOverlay() {
    return (
        <div className="festive-snow-layer" aria-hidden="true">
            {FLAKES.map((flake, idx) => (
                <span
                    key={idx}
                    className={`festive-flake ${flake.gold ? 'festive-flake-gold' : ''}`}
                    style={{
                        left: flake.left,
                        fontSize: flake.size,
                        opacity: flake.opacity,
                        animationDuration: flake.duration,
                        animationDelay: flake.delay,
                    }}
                >
                    {flake.symbol}
                </span>
            ))}
        </div>
    );
}

export default FestiveOverlay;

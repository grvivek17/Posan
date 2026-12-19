import React, { useState } from 'react';
import './RunningBanner.css';

function RunningBanner() {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    const bannerItems = [
        { icon: '🎄', text: 'Merry Christmas & Happy New Year 2027 from POSAN!', highlight: true },
        { icon: '🎅', text: 'Welcome to the Christmas Special & New Year Edition! ❄️' },
        { icon: '🎁', text: 'Unwrap holiday magazines, snowy puzzles & festive games! 🧩' },
        { icon: '🎆', text: 'Sparkle into 2027 with magic, laughter & learning! ✨', highlight: true },
        { icon: '⛄', text: 'Create a cozy winter tale in the Magic Story Maker! 🦌' },
        { icon: '📅', text: 'Check out our new', linkText: 'Reminder App', link: 'http://140.245.215.103:8080/' },
        { icon: '🎂', text: 'Happy Birthday Sanvika! (07 Aug)' },
        { icon: '🎂', text: 'Happy Birthday Poshika! (26 Aug)' },
    ];

    return (
        <div className="running-banner-wrapper" role="region" aria-label="Christmas and New Year Edition Announcement">
            <div className="running-banner-tag">
                <span className="party-popper">🎄</span>
                <span className="tag-label">XMAS &amp; NY &apos;27</span>
            </div>
            
            <div className="running-banner-track-container">
                <div className="running-banner-track">
                    {/* First copy */}
                    <div className="running-banner-group">
                        {bannerItems.map((item, index) => (
                            <span key={`b1-${index}`} className={`banner-item ${item.highlight ? 'highlight' : ''}`}>
                                <span className="item-icon">{item.icon}</span>
                                <span className="item-text">
                                    {item.text}{item.link && <> <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: '#FFD700', textDecoration: 'underline', fontWeight: 'bold' }}>{item.linkText}</a></>}
                                </span>
                                <span className="item-separator">❄</span>
                            </span>
                        ))}
                    </div>
                    {/* Duplicate copy for seamless infinite loop */}
                    <div className="running-banner-group" aria-hidden="true">
                        {bannerItems.map((item, index) => (
                            <span key={`b2-${index}`} className={`banner-item ${item.highlight ? 'highlight' : ''}`}>
                                <span className="item-icon">{item.icon}</span>
                                <span className="item-text">
                                    {item.text}{item.link && <> <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: '#FFD700', textDecoration: 'underline', fontWeight: 'bold' }}>{item.linkText}</a></>}
                                </span>
                                <span className="item-separator">❄</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <button 
                className="banner-close-btn" 
                onClick={() => setIsVisible(false)} 
                title="Dismiss Banner"
                aria-label="Close banner"
            >
                ✕
            </button>
        </div>
    );
}

export default RunningBanner;

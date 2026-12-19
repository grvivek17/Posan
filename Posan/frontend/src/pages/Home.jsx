import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
    const [username, setUsername] = useState('Explorer');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        const storedUsername = localStorage.getItem('username');

        setIsAuthenticated(!!token);
        if (storedUsername) {
            setUsername(storedUsername);
        }
    }, []);

    const featuredContent = [
        {
            id: 1,
            title: "Space Adventure",
            subtitle: "Issue #42 · Starry Night",
            image: "🚀",
            tag: "NEW YEAR",
            color: "linear-gradient(145deg, #0d1b2a 0%, #1b2a4a 100%)"
        },
        {
            id: 2,
            title: "Dino World",
            subtitle: "Issue #41 · Winter Trail",
            image: "🦕",
            tag: "SPECIAL",
            color: "linear-gradient(145deg, #0a3622 0%, #146c43 100%)"
        },
        {
            id: 3,
            title: "Ocean Mysteries",
            subtitle: "Issue #40 · Frost & Ice",
            image: "🌊",
            tag: "HOLIDAY",
            color: "linear-gradient(145deg, #7f1d1d 0%, #c41e3a 100%)"
        }
    ];

    const categories = ['All', 'Animals', 'Science', 'History', 'Space'];
    const [activeCategory, setActiveCategory] = useState('All');

    return (
        <div className="home">
            {/* Greeting Section */}
            <section className="greeting-section">
                <div className="container">
                    <div className="greeting-header">
                        <div className="greeting-info">
                            <div className="avatar">🎅</div>
                            <div>
                                <div className="holiday-edition-pill">🎄 Christmas Special &amp; New Year 2027 Edition 🎆</div>
                                <h1 className="greeting-title">Hi, {username}! ❄️</h1>
                                <p className="greeting-subtitle">Wishing you a magical holiday full of fun &amp; learning!</p>
                            </div>
                        </div>
                        <div className="points-badge">
                            <span className="star-icon">⭐</span>
                            <span className="points">150 pts</span>
                        </div>
                    </div>

                    {/* Magic Story Maker Banner */}
                    <div className="magic-story-banner" onClick={() => navigate('/ai-content')}>
                        <div className="banner-content">
                            <span className="new-badge">🎁 HOLIDAY SPECIAL</span>
                            <h2 className="banner-title">Magic Story Maker ✨🎄</h2>
                            <p className="banner-subtitle">Create your own Christmas or New Year 2027 adventure!</p>
                        </div>
                        <div className="banner-festive-deco" aria-hidden="true">⛄🦌🎆</div>
                        <button className="menu-icon" onClick={(e) => { e.stopPropagation(); navigate('/ai-content'); }} aria-label="Open Magic Story Maker">
                            <span className="icon-bars">☰</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Fresh Off the Press */}
            <section className="featured-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Fresh Off the Press 🎁📰</h2>
                        <Link to="/magazines" className="see-all-link">See All</Link>
                    </div>

                    <div className="featured-cards">
                        {featuredContent.map((item) => (
                            <div
                                key={item.id}
                                className="featured-card"
                                style={{ background: item.color }}
                                onClick={() => navigate('/magazines')}
                            >
                                {item.tag && <span className="card-tag">{item.tag}</span>}
                                <div className="card-icon">{item.image}</div>
                                <h3 className="card-title">{item.title}</h3>
                                <p className="card-subtitle">{item.subtitle}</p>
                            </div>
                        ))}
                    </div>

                    {/* Category Filters */}
                    <div className="category-filters">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* What do you want to do? */}
            <section className="activities-section home-activities-section">
                <div className="container">
                    <h2 className="section-title">Holiday Activities — What do you want to do? 🎄</h2>

                    <div className="home-activities-grid">
                        <div className="home-activity-card purple-theme" onClick={() => navigate('/puzzles')}>
                            <div className="home-activity-icon-wrapper">
                                <span className="home-activity-icon">🧩</span>
                            </div>
                            <div className="home-activity-info">
                                <h3 className="home-activity-title">Puzzles</h3>
                                <p className="home-activity-subtitle">Word search, crosswords & sudoku</p>
                            </div>
                        </div>

                        <div className="home-activity-card blue-theme" onClick={() => navigate('/homework')}>
                            <div className="home-activity-icon-wrapper">
                                <span className="home-activity-icon">📚</span>
                            </div>
                            <div className="home-activity-info">
                                <h3 className="home-activity-title">Homework</h3>
                                <p className="home-activity-subtitle">Practice tests & smart feedback</p>
                            </div>
                        </div>

                        <div className="home-activity-card orange-theme" onClick={() => navigate('/ai-content')}>
                            <div className="home-activity-icon-wrapper">
                                <span className="home-activity-icon">😄</span>
                            </div>
                            <div className="home-activity-info">
                                <h3 className="home-activity-title">Jokes</h3>
                                <p className="home-activity-subtitle">Laugh with fun daily jokes</p>
                            </div>
                        </div>

                        <div className="home-activity-card pink-theme" onClick={() => navigate('/games')}>
                            <div className="home-activity-icon-wrapper">
                                <span className="home-activity-icon">🎮</span>
                            </div>
                            <div className="home-activity-info">
                                <h3 className="home-activity-title">Games</h3>
                                <p className="home-activity-subtitle">Tic-Tac-Toe, Memory & more</p>
                            </div>
                        </div>
                    </div>

                    {!isAuthenticated && (
                        <div className="cta-section">
                            <div className="cta-content">
                                <h2>Merry Christmas &amp; Happy New Year 2027! 🎆</h2>
                                <p className="cta-subtitle">Join the festive fun with magazines, puzzles, stories &amp; games!</p>
                                <div className="cta-buttons">
                                    <Link to="/register" className="btn btn-primary btn-large">
                                        Join POSAN! 🎄
                                    </Link>
                                    <Link to="/login" className="btn btn-secondary btn-large">
                                        Login
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}

export default Home;

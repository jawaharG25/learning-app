// frontend/src/components/Clock.jsx

import React from 'react';
import './Clock.css'; // We'll create this file next

// Utility to calculate rotation degrees
const getRotation = (unit, max, factor) => {
    return (unit / max) * 360 + factor;
};

const Clock = ({ hour, minute }) => {
    // Calculate rotation for clock hands
    const hourDeg = getRotation(hour % 12, 12, (minute / 60) * 30);
    const minuteDeg = getRotation(minute, 60, 0);

    return (
        <div className="clock-container">
            <div className="clock">
                <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }}></div>
                <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }}></div>
                <div className="center-dot"></div>
            </div>
            {/* Optional: Display the digital time for debugging */}
            <p>Set Time: {String(hour).padStart(2, '0')}:{String(minute).padStart(2, '0')}</p>
        </div>
    );
};

export default Clock;
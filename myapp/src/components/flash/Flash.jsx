import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./FlashSales.css"; // Создадим новый CSS файл

const FlashSales = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2025-01-29T00:00:00") - +new Date();

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    if (!timeLeft[interval]) {
      return null;
    }

    return (
      <div className="time-unit" key={interval}>
        <span className="time-value">
          {String(timeLeft[interval]).padStart(2, "0")}
        </span>
        <span className="time-label">{interval}</span>
      </div>
    );
  });

  return (
    <section className="flash-sales-section">
      <div className="container">
        <div className="section-header">
          <div className="section-title-group">
            <div className="red-box"></div>
            <h3 className="today-label">Today’s</h3>
          </div>
          <div className="flash-sales-title">
            <h2>Flash Sales</h2>
            <div className="countdown-timer">
              {timerComponents.length ? (
                timerComponents
              ) : (
                <span>Time's up!</span>
              )}
            </div>
          </div>
        </div>
        <div className="flash-sales-actions">
          <button className="arrow-button">
            <ArrowLeft size={24} />
          </button>
          <button className="arrow-button">
            <ArrowRight size={24} />
          </button>
        </div>
      </div>

      <div className="container product-grid">
        <p>Product cards will go here...</p>
      </div>
    </section>
  );
};

export default FlashSales;

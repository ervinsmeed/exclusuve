import React from "react";
import { ChevronRight, ArrowRight } from "lucide-react";
import "./HeroSection.css"; // Создадим новый CSS файл

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        {/* Левое боковое меню */}
        <div className="sidebar-menu">
          <ul>
            <li>
              <a href="#">
                Woman’s Fashion <ChevronRight size={18} />
              </a>
            </li>
            <li>
              <a href="#">
                Men’s Fashion <ChevronRight size={18} />
              </a>
            </li>
            <li>
              <a href="#">Electronics</a>
            </li>
            <li>
              <a href="#">Home & Lifestyle</a>
            </li>
            <li>
              <a href="#">Medicine</a>
            </li>
            <li>
              <a href="#">Sports & Outdoor</a>
            </li>
            <li>
              <a href="#">Baby’s & Toys</a>
            </li>
            <li>
              <a href="#">Groceries & Pets</a>
            </li>
            <li>
              <a href="#">Health & Beauty</a>
            </li>
          </ul>
        </div>

        <div className="main-banner">
          <div className="banner-content">
            <div className="banner-logo-text">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
                alt="Apple Logo"
                className="apple-logo"
              />
              <span className="iphone-series">iPhone 14 Series</span>
            </div>
            <h2 className="banner-title">
              Up to 10%
              <br />
              off Voucher
            </h2>
            <a href="#" className="shop-now-banner">
              Shop Now <ArrowRight size={20} />
            </a>
          </div>
          <div className="banner-image">
            <img
              src="https://images.unsplash.com/photo-1664575600746-342a22fd36a1?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="iPhone 14"
            />
          </div>
          <div className="banner-pagination">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

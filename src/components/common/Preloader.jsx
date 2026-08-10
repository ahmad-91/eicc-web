import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function PageLoader() {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // إذا في preloader شغال بالـ DOM، ما تضيف ثاني
    if (
      document.getElementById("page-preloader") ||
      document.getElementById("preloader")
    ) {
      return;
    }

    const el = document.createElement("div");
    el.id = "page-preloader";
    el.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f7fcff;
      overflow: hidden;
      font-family: 'Cairo', sans-serif;
    `;

    el.innerHTML = `
      <style>
        .pre-grid {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(0,119,182,0.1) 1.5px, transparent 1.5px);
          background-size: 30px 30px;
          animation: preGrid 3.5s ease-in-out infinite alternate;
        }
        @keyframes preGrid {
          from { opacity: 0.3; }
          to   { opacity: 0.75; }
        }
        .pre-stage {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .pre-logo-frame {
          width: 250px;
          height: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
          animation: preLogoIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
        }
        .pre-logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          animation: preLogoDrop 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
        }
        @keyframes preLogoIn {
          from { opacity: 0; transform: scale(0.7); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes preLogoDrop {
          0%   { opacity: 0; transform: translateY(-80px) scaleY(1); }
          70%  { opacity: 1; transform: translateY(6px)   scaleY(0.92); }
          85%  { transform: translateY(-3px) scaleY(1.04); }
          100% { transform: translateY(0)    scaleY(1); }
        }
        .pre-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          margin-bottom: 20px;
          animation: preUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both;
        }
        .pre-ar {
          font-size: 22px;
          font-weight: 800;
          white-space: nowrap;
          background: linear-gradient(135deg, #1a2f5e 0%, #0077b6 50%, #00b4d8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .pre-en {
          font-size: 10.5px;
          font-weight: 600;
          color: #0077b6;
          letter-spacing: 2.5px;
          white-space: nowrap;
          direction: ltr;
          opacity: 0.75;
        }
        .pre-sep {
          width: 40px;
          height: 2px;
          margin-top: 5px;
          border-radius: 1px;
          background: linear-gradient(135deg, #1a2f5e 0%, #0077b6 50%, #00b4d8 100%);
        }
        .pre-dots {
          display: flex;
          gap: 10px;
          animation: preUp 0.5s ease 0.5s both;
        }
        .pre-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          animation: dotPulse 1.1s ease-in-out infinite;
        }
        .pre-dot:nth-child(1) { background: #0077b6; animation-delay: 0s; }
        .pre-dot:nth-child(2) { background: #0077b6; animation-delay: 0.18s; }
        .pre-dot:nth-child(3) { background: #0077b6; animation-delay: 0.36s; }
        @keyframes dotPulse {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40%            { transform: scale(1.15); opacity: 1; }
        }
        @keyframes preUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        #page-preloader.pre-exit .pre-stage {
          animation: preContentOut 0.38s ease forwards;
        }
        @keyframes preContentOut {
          to { opacity: 0; transform: translateY(-10px) scale(0.96); }
        }
        #page-preloader.pre-exit {
          animation: preSlideUp 0.9s cubic-bezier(0.76, 0, 0.24, 1) 0.3s forwards;
        }
        @keyframes preSlideUp {
          from { transform: translateY(0); }
          to   { transform: translateY(-100%); }
        }
        @media (max-width: 460px) {
          .pre-ar { font-size: 18px; }
          .pre-logo-frame { width: 140px; height: 140px; }
        }
      </style>

      <div class="pre-grid"></div>
      <div class="pre-stage">
        <div class="pre-logo-frame">
          <img src="/logo22.png" alt="ZHA" class="pre-logo-img" />
        </div>
        <div class="pre-info">
          <div class="pre-ar">شركة الحاج علي الذهبية</div>
          <div class="pre-en">ZHA Engineering Solutions</div>
          <div class="pre-sep"></div>
        </div>
        <div class="pre-dots">
          <span class="pre-dot"></span>
          <span class="pre-dot"></span>
          <span class="pre-dot"></span>
        </div>
      </div>
    `;

    document.body.appendChild(el);

    const timer = setTimeout(() => {
      el.classList.add("pre-exit");
      setTimeout(() => {
        if (el.parentNode) el.remove();
      }, 900);
    }, 1500);

    return () => {
      clearTimeout(timer);
      if (el.parentNode) el.remove();
    };
  }, [location.pathname]);

  return null;
}
/**
 * Sudarshan AI Labs - 10-Second Auto Pop-Up Pricing Widget
 * Self-contained embeddable widget script based on useit.html template.
 */
(function () {
  if (window.SudarshanPopupWidgetLoaded) return;
  window.SudarshanPopupWidgetLoaded = true;

  // 1. Inject Required CSS Dependencies (Swiper & Google Fonts)
  function loadStylesheet(href) {
    if (!document.querySelector(`link[href="${href}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    }
  }

  loadStylesheet("https://unpkg.com/swiper/swiper-bundle.min.css");
  loadStylesheet("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap");

  // 2. Inject Widget Styles
  const styleTag = document.createElement("style");
  styleTag.id = "sudarshan-popup-styles";
  styleTag.textContent = `
    /* Floating Widget Button */
    .sudarshan-fab-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 999990;
      background: linear-gradient(135deg, #8e2de2 0%, #4a00e0 50%, #00c6ff 100%);
      background-size: 200% auto;
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.25);
      padding: 12px 20px;
      border-radius: 50px;
      font-family: 'Inter', sans-serif;
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 0.5px;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(142, 45, 226, 0.4), 0 0 20px rgba(0, 198, 255, 0.3);
      transition: all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
      animation: fab-float 4s ease-in-out infinite, fab-glow 3s linear infinite;
    }
    .sudarshan-fab-btn:hover {
      transform: translateY(-4px) scale(1.05);
      box-shadow: 0 15px 40px rgba(142, 45, 226, 0.6), 0 0 30px rgba(0, 198, 255, 0.5);
    }
    .sudarshan-fab-badge {
      width: 10px;
      height: 10px;
      background-color: #10b981;
      border-radius: 50%;
      box-shadow: 0 0 10px #10b981;
      animation: pulse-dot 1.5s infinite;
    }

    @keyframes fab-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    @keyframes fab-glow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes pulse-dot {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }

    /* Modal Backdrop Overlay */
    .sudarshan-modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 999998;
      background: rgba(5, 2, 12, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.4s ease, visibility 0.4s ease;
      padding: 16px;
      overflow-y: auto;
    }
    .sudarshan-modal-overlay.active {
      opacity: 1;
      visibility: visible;
    }

    /* Modal Dialog Container */
    .sudarshan-modal-container {
      position: relative;
      width: 100%;
      max-width: 1150px;
      background: rgba(15, 10, 30, 0.95);
      border: 1px solid rgba(192, 132, 252, 0.3);
      border-radius: 24px;
      box-shadow: 0 25px 80px rgba(142, 45, 226, 0.35), 0 0 50px rgba(99, 102, 241, 0.2);
      transform: scale(0.9) translateY(20px);
      transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      overflow: hidden;
      color: #ffffff;
      font-family: 'Inter', sans-serif;
      padding: 24px;
    }
    .sudarshan-modal-overlay.active .sudarshan-modal-container {
      transform: scale(1) translateY(0);
    }

    /* Modal Close Button */
    .sudarshan-modal-close {
      position: absolute;
      top: 18px;
      right: 20px;
      z-index: 999;
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 50%;
      color: #e2e8f0;
      font-size: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .sudarshan-modal-close:hover {
      background: rgba(239, 68, 68, 0.8);
      color: #ffffff;
      border-color: #ef4444;
      transform: rotate(90deg) scale(1.1);
    }

    /* Timer Notification Pill */
    .sudarshan-timer-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(192, 132, 252, 0.15);
      border: 1px solid rgba(192, 132, 252, 0.3);
      color: #c084fc;
      padding: 6px 14px;
      border-radius: 30px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.5px;
      margin-bottom: 12px;
      text-transform: uppercase;
    }

    /* Gradient Text & Swiper Styles from useit.html */
    .sudarshan-popup-gradient-text {
      background: linear-gradient(90deg, #c084fc, #60a5fa, #facc15);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      background-size: 200% auto;
      animation: sudarshan-gradient-heading 8s linear infinite;
    }
    @keyframes sudarshan-gradient-heading {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .sp-glowing-card {
      position: relative;
      background: rgba(20, 15, 35, 0.85);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 1.25rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
      padding: 24px;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .sp-swiper-container {
      width: 100%;
      padding-top: 20px;
      padding-bottom: 40px;
    }
    .sp-swiper-slide {
      width: 310px;
      max-width: 90vw;
      height: auto;
      transition: transform 0.4s ease, opacity 0.4s ease;
    }
    .sp-swiper-slide:not(.swiper-slide-active) {
      transform: scale(0.92);
      opacity: 0.65;
    }
    .swiper-slide-active .sp-glowing-card {
      box-shadow: 0 20px 50px rgba(99, 102, 241, 0.4);
      border-color: rgba(192, 132, 252, 0.6);
    }

    .sp-btn-animated {
      background-size: 200% auto;
      transition: all 0.4s ease-in-out;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-radius: 8px;
      padding: 12px 16px;
      font-weight: 700;
      text-align: center;
      color: #fff;
      text-decoration: none;
      display: block;
    }
    .sp-btn-purple {
      background-image: linear-gradient(to right, #8e2de2 0%, #4a00e0 50%, #8e2de2 100%);
    }
    .sp-btn-blue {
      background-image: linear-gradient(to right, #00c6ff 0%, #0072ff 50%, #00c6ff 100%);
    }
    .sp-btn-pink {
      background-image: linear-gradient(to right, #ff0080 0%, #ff8c00 50%, #ff0080 100%);
    }
    .sp-btn-animated:hover {
      background-position: 100% 50%;
      transform: translateY(-2px);
    }
    .sp-feature-highlight {
      font-weight: 800;
      color: #ffffff;
      margin-right: 4px;
    }
  `;
  document.head.appendChild(styleTag);

  // 3. Inject HTML Structure for Floating Button & Modal Overlay
  const widgetContainer = document.createElement("div");
  widgetContainer.id = "sudarshan-popup-widget-root";
  widgetContainer.innerHTML = `
    <!-- Floating Action Button -->
    <button id="sudarshan-fab-btn" class="sudarshan-fab-btn" title="View Special AI Pricing Plans">
      <span class="sudarshan-fab-badge"></span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
      <span>💎 Special AI Plans</span>
    </button>

    <!-- Modal Popup Overlay -->
    <div id="sudarshan-modal-overlay" class="sudarshan-modal-overlay">
      <div class="sudarshan-modal-container">
        <!-- Close Button -->
        <button id="sudarshan-modal-close" class="sudarshan-modal-close" aria-label="Close modal">&times;</button>
        
        <!-- Header -->
        <div style="text-align: center; margin-top: 10px; margin-bottom: 20px;">
          <div class="sudarshan-timer-pill">
            <span>⚡ Special 10s Limited Offer</span>
          </div>
          <h2 class="sudarshan-popup-gradient-text" style="font-size: 32px; font-weight: 900; margin: 0;">
            Vyapaar ka AI Yug
          </h2>
          <p style="font-size: 18px; color: #e2e8f0; font-weight: 500; margin-top: 4px; margin-bottom: 0;">
            हर दुकानदार की डिजिटल क्रांति (Sudarshan AI Labs)
          </p>
        </div>

        <!-- Swiper Carousel -->
        <div class="sp-swiper-container swiper-container">
          <div class="swiper-wrapper">
            
            <!-- PLAN 1 -->
            <div class="swiper-slide sp-swiper-slide">
              <div class="sp-glowing-card">
                <div style="margin-bottom: 16px;">
                  <h3 style="font-size: 22px; font-weight: 800; margin: 0 0 6px 0;">🌱 Digital Foundation</h3>
                  <p style="color: #cbd5e1; font-size: 13px; margin: 0;">Entry-level social media marketing pack for MSMEs in Lucknow.</p>
                </div>

                <div style="margin-bottom: 16px;">
                  <div style="display: flex; align-items: baseline; gap: 4px;">
                    <span style="font-size: 36px; font-weight: 900;">₹1500</span>
                    <span style="color: #94a3b8; font-size: 14px;">/mo</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px; margin-top: 4px;">
                    <span style="text-decoration: line-through; color: #64748b; font-size: 14px;">₹3500</span>
                    <span style="background: rgba(16, 185, 129, 0.2); color: #6ee7b7; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 12px;">Save 57%</span>
                  </div>
                </div>

                <ul style="list-style: none; padding: 0; margin: 0 0 20px 0; display: flex; flex-direction: column; gap: 10px; font-size: 13px; color: #e2e8f0; flex-grow: 1;">
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #c084fc; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">10</span> Promotion Posters</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #c084fc; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">20</span> Post Text/Templates</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #c084fc; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">1</span> SEO Blog/Article</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #c084fc; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">4</span> Reels/Stories</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #c084fc; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">Basic</span> Brand Kit & Profile</span>
                  </li>
                </ul>

                <a href="https://wa.me/919999999999?text=Hi%20Sudarshan%20AI,%20I%20want%20to%20start%20Digital%20Foundation%20Plan" target="_blank" class="sp-btn-animated sp-btn-purple">
                  Start Foundation ₹1500
                </a>
              </div>
            </div>

            <!-- PLAN 2 -->
            <div class="swiper-slide sp-swiper-slide">
              <div class="sp-glowing-card">
                <div style="margin-bottom: 16px;">
                  <h3 style="font-size: 22px; font-weight: 800; margin: 0 0 6px 0;">🚀 Digital Expansion</h3>
                  <p style="color: #cbd5e1; font-size: 13px; margin: 0;">Upgrade social media—advanced marketing tools for MSMEs.</p>
                </div>

                <div style="margin-bottom: 16px;">
                  <div style="display: flex; align-items: baseline; gap: 4px;">
                    <span style="font-size: 36px; font-weight: 900;">₹3000</span>
                    <span style="color: #94a3b8; font-size: 14px;">/mo</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px; margin-top: 4px;">
                    <span style="text-decoration: line-through; color: #64748b; font-size: 14px;">₹5500</span>
                    <span style="background: rgba(16, 185, 129, 0.2); color: #6ee7b7; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 12px;">Save 45%</span>
                  </div>
                </div>

                <ul style="list-style: none; padding: 0; margin: 0 0 20px 0; display: flex; flex-direction: column; gap: 10px; font-size: 13px; color: #e2e8f0; flex-grow: 1;">
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #60a5fa; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">15</span> Promotion Posters</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #60a5fa; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">20</span> Posts (inc. Blog/Quiz)</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #60a5fa; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">5</span> Authority Blogs</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #60a5fa; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">8</span> Reels/Stories</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #60a5fa; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">Competitor</span> Analysis</span>
                  </li>
                </ul>

                <a href="https://wa.me/919999999999?text=Hi%20Sudarshan%20AI,%20I%20want%20to%20Expand%20Business%20₹3000" target="_blank" class="sp-btn-animated sp-btn-blue">
                  Expand Business ₹3000
                </a>
              </div>
            </div>

            <!-- PLAN 3 -->
            <div class="swiper-slide sp-swiper-slide">
              <div class="sp-glowing-card">
                <div style="margin-bottom: 16px;">
                  <h3 style="font-size: 22px; font-weight: 800; margin: 0 0 6px 0;">👑 Digital Dominance</h3>
                  <p style="color: #cbd5e1; font-size: 13px; margin: 0;">Premium social media, content & automation for MSMEs.</p>
                </div>

                <div style="margin-bottom: 16px;">
                  <div style="display: flex; align-items: baseline; gap: 4px;">
                    <span style="font-size: 36px; font-weight: 900;">₹4500</span>
                    <span style="color: #94a3b8; font-size: 14px;">/mo</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px; margin-top: 4px;">
                    <span style="text-decoration: line-through; color: #64748b; font-size: 14px;">₹7000</span>
                    <span style="background: rgba(16, 185, 129, 0.2); color: #6ee7b7; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 12px;">Save 36%</span>
                  </div>
                </div>

                <ul style="list-style: none; padding: 0; margin: 0 0 20px 0; display: flex; flex-direction: column; gap: 10px; font-size: 13px; color: #e2e8f0; flex-grow: 1;">
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #facc15; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">30</span> Promotion Posters</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #facc15; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">12</span> Blogs & 12 Reels</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #facc15; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">Full Strategy</span> & Reminders</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #facc15; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">Landing Page</span> / Website</span>
                  </li>
                  <li style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: #facc15; font-weight: 800;">✓</span> <span><span class="sp-feature-highlight">AI Search</span> Optimisation</span>
                  </li>
                </ul>

                <a href="https://wa.me/919999999999?text=Hi%20Sudarshan%20AI,%20I%20want%20Digital%20Dominance%20₹4500" target="_blank" class="sp-btn-animated sp-btn-pink">
                  Dominate Market ₹4500
                </a>
              </div>
            </div>

          </div>

          <div class="swiper-button-next" style="color: #c084fc;"></div>
          <div class="swiper-button-prev" style="color: #c084fc;"></div>
          <div class="swiper-pagination"></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(widgetContainer);

  // 4. Modal Open & Close Logic
  let swiperInstance = null;
  const overlay = document.getElementById("sudarshan-modal-overlay");
  const closeBtn = document.getElementById("sudarshan-modal-close");
  const fabBtn = document.getElementById("sudarshan-fab-btn");

  function initSwiperIfNeeded() {
    if (swiperInstance) return;
    if (typeof Swiper !== "undefined") {
      swiperInstance = new Swiper(".sp-swiper-container", {
        loop: true,
        centeredSlides: true,
        grabCursor: true,
        speed: 700,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
        },
        slidesPerView: "auto",
        spaceBetween: 20,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });
    } else {
      setTimeout(initSwiperIfNeeded, 200);
    }
  }

  function openModal() {
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    initSwiperIfNeeded();
  }

  function closeModal() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Event Listeners
  fabBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("active")) {
      closeModal();
    }
  });

  // 5. AUTO POPUP TRIGGER AFTER 10 SECONDS (10000ms)
  setTimeout(() => {
    // Show automatically after 10s if not already opened
    if (!overlay.classList.contains("active")) {
      openModal();
    }
  }, 10000);

  // Expose global controller
  window.SudarshanPopupWidget = {
    open: openModal,
    close: closeModal,
  };
})();

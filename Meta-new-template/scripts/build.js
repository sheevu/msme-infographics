import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..'); // Meta-new-template
const metaAiPortfolioDir = path.resolve(rootDir, '..', '..'); // D:\CODEX2025-2026\10JULY-CLAUDE-Sudarsha-new-site\Meta-ai-portfolio
const siteRootDir = path.resolve(metaAiPortfolioDir, '..'); // D:\CODEX2025-2026\10JULY-CLAUDE-Sudarsha-new-site
const publicDir = path.join(rootDir, 'public');

// Ensure clean public directory
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 10-Second Popup Widget Injection Snippet
const popupWidgetSnippet = `
<!-- Sudarshan AI Labs 10-Second Pricing Popup Modal -->
<link rel="stylesheet" href="https://unpkg.com/swiper/swiper-bundle.min.css" />
<script src="https://unpkg.com/swiper/swiper-bundle.min.js"></script>
<style>
  #sal-popup-backdrop {
    position: fixed;
    inset: 0;
    z-index: 999999;
    background: rgba(5, 2, 12, 0.88);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.4s ease;
    padding: 16px;
    font-family: 'Inter', sans-serif;
  }
  #sal-popup-backdrop.sal-show {
    opacity: 1;
    pointer-events: auto;
  }
  #sal-popup-modal {
    position: relative;
    max-width: 1000px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    background: #080314;
    border: 1px solid rgba(192, 132, 252, 0.35);
    border-radius: 24px;
    box-shadow: 0 25px 80px rgba(0,0,0,0.9), 0 0 50px rgba(108, 99, 255, 0.25);
    padding: 28px 20px;
    color: #fff;
  }
  .sal-close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 38px;
    height: 38px;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 50%;
    color: #fff;
    font-size: 22px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 100;
    transition: all 0.2s ease;
  }
  .sal-close-btn:hover {
    background: rgba(239, 68, 68, 0.8);
    transform: scale(1.08);
  }
  .sal-gradient-heading {
    background: linear-gradient(90deg, #c084fc, #60a5fa, #facc15);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .sal-glowing-card {
    background: rgba(20, 15, 35, 0.85);
    border: 1px solid rgba(192, 132, 252, 0.2);
    border-radius: 16px;
    padding: 20px;
  }
</style>

<div id="sal-popup-backdrop" onclick="if(event.target===this)closeSalPopup()">
  <div id="sal-popup-modal">
    <button class="sal-close-btn" onclick="closeSalPopup()" title="Close">&times;</button>
    <div style="text-align: center; margin-bottom: 20px;">
      <h2 style="font-size: 28px; font-weight: 900;" class="sal-gradient-heading">Vyapaar ka AI Yug — Sudarshan AI Labs</h2>
      <p style="color: #94a3b8; font-size: 14px; margin-top: 6px;">Choose the perfect business plan for your growth journey</p>
    </div>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;">
      <!-- Starter Plan -->
      <div class="sal-glowing-card">
        <h3 style="font-size: 20px; font-weight: 800; color: #c084fc; margin-bottom: 6px;">🌱 Starter Dukaan</h3>
        <p style="font-size: 12px; color: #cbd5e1; margin-bottom: 12px;">One page mobile site, Google My Business, WhatsApp Store</p>
        <div style="font-size: 32px; font-weight: 900; color: #fff; margin-bottom: 16px;">₹89 <span style="font-size: 14px; color: #94a3b8;">/mo</span></div>
        <a href="https://wa.me/919119993389?text=Interested%20in%20Starter%20Pack%2089" target="_blank" style="display: block; width: 100%; text-align: center; padding: 12px; background: linear-gradient(90deg, #8e2de2, #4a00e0); color: #fff; font-weight: bold; border-radius: 8px; text-decoration: none; text-transform: uppercase; font-size: 12px;">Get Starter Pack</a>
      </div>
      <!-- Growth Accelerator -->
      <div class="sal-glowing-card" style="border-color: #6366f1;">
        <div style="background: #6366f1; color: #fff; font-size: 10px; font-weight: bold; padding: 2px 8px; border-radius: 4px; display: inline-block; margin-bottom: 8px;">MOST POPULAR</div>
        <h3 style="font-size: 20px; font-weight: 800; color: #60a5fa; margin-bottom: 6px;">🚀 Growth Accelerator</h3>
        <p style="font-size: 12px; color: #cbd5e1; margin-bottom: 12px;">Full AI stack, VyapaarFlow WhatsApp Bot, SEO & Social Pack</p>
        <div style="font-size: 32px; font-weight: 900; color: #fff; margin-bottom: 16px;">₹3,499 <span style="font-size: 14px; color: #94a3b8;">/mo</span></div>
        <a href="https://wa.me/919119993389?text=Interested%20in%20Growth%20Accelerator%203499" target="_blank" style="display: block; width: 100%; text-align: center; padding: 12px; background: linear-gradient(90deg, #00c6ff, #0072ff); color: #fff; font-weight: bold; border-radius: 8px; text-decoration: none; text-transform: uppercase; font-size: 12px;">Start Growth Pack</a>
      </div>
      <!-- Market Domination -->
      <div class="sal-glowing-card" style="border-color: #facc15;">
        <h3 style="font-size: 20px; font-weight: 800; color: #facc15; margin-bottom: 6px;">🔥 Market Domination</h3>
        <p style="font-size: 12px; color: #cbd5e1; margin-bottom: 12px;">Custom AI Tool Dev, Netra CRM, Dedicated Account Manager</p>
        <div style="font-size: 32px; font-weight: 900; color: #fff; margin-bottom: 16px;">₹9,999 <span style="font-size: 14px; color: #94a3b8;">/mo</span></div>
        <a href="https://wa.me/919119993389?text=Interested%20in%20Market%20Domination" target="_blank" style="display: block; width: 100%; text-align: center; padding: 12px; background: linear-gradient(90deg, #ff0080, #ff8c00); color: #fff; font-weight: bold; border-radius: 8px; text-decoration: none; text-transform: uppercase; font-size: 12px;">Dominate Market</a>
      </div>
    </div>
  </div>
</div>

<script>
  function showSalPopup() {
    var el = document.getElementById('sal-popup-backdrop');
    if (el) el.classList.add('sal-show');
  }
  function closeSalPopup() {
    var el = document.getElementById('sal-popup-backdrop');
    if (el) el.classList.remove('sal-show');
  }
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeSalPopup();
  });
  setTimeout(showSalPopup, 10000);
</script>
`;

function processAndSaveHtml(srcFilePath, targetRelSlug) {
  if (!fs.existsSync(srcFilePath)) {
    console.warn(`[Build Warning] Source file not found: ${srcFilePath}`);
    return;
  }
  
  let htmlContent = fs.readFileSync(srcFilePath, 'utf-8');
  
  // Inject popup widget snippet before </body> if not present
  if (!htmlContent.includes('sal-popup-backdrop')) {
    if (htmlContent.includes('</body>')) {
      htmlContent = htmlContent.replace('</body>', `${popupWidgetSnippet}\n</body>`);
    } else {
      htmlContent += `\n${popupWidgetSnippet}`;
    }
  }
  
  // Target destination file
  const destDir = targetRelSlug ? path.join(publicDir, targetRelSlug) : publicDir;
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  const destFilePath = path.join(destDir, 'index.html');
  fs.writeFileSync(destFilePath, htmlContent, 'utf-8');
  console.log(`[Build SEO Route] Mapped /${targetRelSlug} -> ${destFilePath}`);
}

// 1. Root index.html (Homepage) & domain connecting slug /lucknow-business-plan-template
processAndSaveHtml(
  path.join(rootDir, 'NEWSPAPER-Sudarshan-Newspaper-Edition-The-Bharat-Growth-Times.html'),
  ''
);

processAndSaveHtml(
  path.join(rootDir, 'NEWSPAPER-Sudarshan-Newspaper-Edition-The-Bharat-Growth-Times.html'),
  'lucknow-business-plan-template'
);

// Helper function to dynamically scan directories for HTML files
function scanAndMapDirectory(dirPath, routePrefix = '') {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'public') continue;
      scanAndMapDirectory(fullPath, path.join(routePrefix, entry.name));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      // Create SEO slug
      let fileNameWithoutExt = path.basename(entry.name, '.html');
      let slug;
      if (fileNameWithoutExt === 'index') {
        slug = routePrefix;
      } else {
        slug = path.join(routePrefix, fileNameWithoutExt).replace(/\\/g, '/');
      }
      
      // Clean slug format
      slug = slug.toLowerCase().replace(/[^a-z0-9\/_-]/g, '-').replace(/\/+/g, '/').replace(/^\/|\/$/g, '');
      
      if (slug && slug !== 'index') {
        processAndSaveHtml(fullPath, slug);
      }
    }
  }
}

// 2. Scan Meta AI Portfolio
scanAndMapDirectory(metaAiPortfolioDir);

// 3. Scan Sudarshan Directory DEPLOY
scanAndMapDirectory(path.join(siteRootDir, 'sudarshan-directory-DEPLOY', 'dist'));

// Copy assets and video folders from deployDistDir to public/
function copyRecursiveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

const deployDistDir = path.join(siteRootDir, 'sudarshan-directory-DEPLOY', 'dist');
copyRecursiveSync(path.join(deployDistDir, 'assets'), path.join(publicDir, 'assets'));
copyRecursiveSync(path.join(deployDistDir, 'video'), path.join(publicDir, 'video'));

console.log('[Build Complete] All dynamic HTML files mapped to SEO slugs with 10-second Popup Widget successfully!');

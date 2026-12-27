
(() => {
  const pages = [
    "solar-system.html",
    "nasa-explorer.html",
    "missions.html",
    "space-news.html",
    "quiz.html",
    "space-guide.html",
    "space-museum.html",
    "space-gallery.html",
    "space-timeline.html",
    "space-facts.html",
    "space-weather.html",
    "planet-explorer.html",
    "mission-tracker.html",
    "mars-explorer.html",
    "exoplanet-explorer.html",
    "moon-explorer.html",
    "constellation-explorer.html",
    "rocket-explorer.html",
    "space-station.html",
    "black-hole-explorer.html",
    "galaxy-explorer.html",
    "telescope-explorer.html",
    "meteor-explorer.html",
    "eclipse-explorer.html",
    "nebula-explorer.html",
    "astronaut-academy.html",
    "learning-center.html",
    "space-science-lab.html",
    "space-challenges.html",
    "cosmos-dashboard.html"
  ];

  const current = location.pathname.split("/").pop();
  const index = pages.indexOf(current);

  if (index === -1 || document.getElementById("cosmos-nav")) return;

  const style = document.createElement("style");
  style.textContent = `
    #cosmos-nav {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      z-index: 99999;
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px;
      background: rgba(4, 13, 32, .96);
      border-top: 1px solid #38bdf8;
      backdrop-filter: blur(10px);
    }
    #cosmos-nav a, #cosmos-nav button {
      color: white;
      background: #12345a;
      border: 1px solid #38bdf8;
      border-radius: 20px;
      padding: 9px 13px;
      font: 14px Arial, sans-serif;
      text-decoration: none;
      cursor: pointer;
    }
    #cosmos-nav a:hover, #cosmos-nav button:hover {
      background: #087cae;
    }
    #cosmos-nav .disabled {
      opacity: .4;
      pointer-events: none;
    }
    body { padding-bottom: 85px !important; }
    html { scroll-behavior: smooth; }
    @media(max-width: 480px) {
      #cosmos-nav { gap: 5px; padding: 8px 4px; }
      #cosmos-nav a, #cosmos-nav button {
        padding: 8px 9px;
        font-size: 12px;
      }
    }
  `;
  document.head.appendChild(style);

  const nav = document.createElement("nav");
  nav.id = "cosmos-nav";
  nav.setAttribute("aria-label", "COSMOS page navigation");

  const previous = index === 0 ? pages.length - 1 : index - 1;
  const next = index === pages.length - 1 ? 0 : index + 1;

  nav.innerHTML = `
    <a href="../index.html">🏠 Home</a>
    <a href="cosmos-dashboard.html">🚀 Dashboard</a>
    <a href="${pages[previous]}">⬅ Previous</a>
    <a href="${pages[next]}">Next ➡</a>
    <button type="button" id="cosmos-top">⬆ Top</button>
  `;

  document.body.appendChild(nav);

  document.getElementById("cosmos-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

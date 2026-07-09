(() => {
  const DEFAULT_SITE = {
    BUSINESS_NAME: "Carniceria Zamora",
    TAGLINE: "Mexican Butcher Shop Deli",
    PHONE_LABEL: "Call Us",
    PHONE_RAW: "6230000000",
    PHONE_DISPLAY: "(623) 000-0000",
    ADDRESS: "6256 N 43rd Ave #1, Glendale, AZ 85301",
    FOOTER_TEXT: "Carniceria Zamora - Fresh meats and prepared food daily",
    MAP_URL: "https://maps.google.com/?q=6256+N+43rd+Ave+%231,+Glendale,+AZ+85301"
  };

  function parseSettings(text, arrayKeys) {
    const arrSet = new Set((arrayKeys || []).map((key) => key.toUpperCase()));
    const data = {};

    text.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("---")) {
        return;
      }

      const sep = trimmed.indexOf(":");
      if (sep === -1) {
        return;
      }

      const key = trimmed.substring(0, sep).trim().toUpperCase();
      const value = trimmed.substring(sep + 1).trim();
      if (!key) {
        return;
      }

      if (arrSet.has(key)) {
        if (!data[key]) {
          data[key] = [];
        }
        data[key].push(value);
      } else {
        data[key] = value;
      }
    });

    return data;
  }

  function fetchSettings(path, arrayKeys) {
    return fetch(path)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load ${path}`);
        }
        return response.text();
      })
      .then((text) => parseSettings(text, arrayKeys));
  }

  function parseSections(text) {
    const out = { title: "", subtitle: "", sections: [] };
    let currentSection = null;

    text.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("---")) {
        return;
      }

      if (trimmed.startsWith("TITLE:")) {
        out.title = trimmed.substring(6).trim();
      } else if (trimmed.startsWith("SUBTITLE:")) {
        out.subtitle = trimmed.substring(9).trim();
      } else if (trimmed.startsWith("SECTION:")) {
        currentSection = {
          name: trimmed.substring(8).trim(),
          items: []
        };
        out.sections.push(currentSection);
      } else if (trimmed.startsWith("ITEM:") && currentSection) {
        currentSection.items.push(trimmed.substring(5).trim());
      }
    });

    return out;
  }

  function parseReviews(text) {
    const reviews = [];
    let current = {};

    text.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        return;
      }

      if (trimmed === "---") {
        if (current.author && current.text) {
          reviews.push(current);
        }
        current = {};
        return;
      }

      if (trimmed.startsWith("AUTHOR:")) {
        current.author = trimmed.substring(7).trim();
      } else if (trimmed.startsWith("DATE:")) {
        current.date = trimmed.substring(5).trim();
      } else if (trimmed.startsWith("TEXT:")) {
        current.text = trimmed.substring(5).trim();
      }
    });

    if (current.author && current.text) {
      reviews.push(current);
    }

    return reviews;
  }

  function createPhoneHref(raw) {
    return `tel:${(raw || "").replace(/[^\d+]/g, "")}`;
  }

  function buildHeader(site, currentPage) {
    const header = document.createElement("header");
    header.className = "site-header";

    const current = currentPage || "home";

    header.innerHTML = `
      <div class="top-band"></div>
      <div class="nav-wrap">
        <a class="brand" href="index.html">
          <span class="brand__name">${site.BUSINESS_NAME}</span>
          <span class="brand__tagline">${site.TAGLINE}</span>
        </a>
        <nav id="mainNav" class="main-nav">
          <a class="${current === "home" ? "active" : ""}" href="index.html">Home</a>
          <a class="${current === "menu" ? "active" : ""}" href="menu.html">Menu</a>
          <a class="${current === "visit" ? "active" : ""}" href="visit.html">Visit</a>
        </nav>
        <a class="call-btn" href="${createPhoneHref(site.PHONE_RAW)}">${site.PHONE_LABEL}</a>
      </div>
    `;

    return header;
  }

  function buildFooter(site) {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <p>${site.FOOTER_TEXT}</p>
      <a href="${site.MAP_URL}" target="_blank" rel="noopener">${site.ADDRESS}</a>
    `;
    return footer;
  }

  function mountSharedLayout(site, currentPage) {
    document.body.prepend(buildHeader(site, currentPage));
    document.body.appendChild(buildFooter(site));
  }

  function bootstrap(pageName, onReady) {
    fetchSettings("content/site.txt")
      .then((site) => {
        const merged = { ...DEFAULT_SITE, ...site };
        mountSharedLayout(merged, pageName);
        return onReady(merged);
      })
      .catch(() => {
        mountSharedLayout(DEFAULT_SITE, pageName);
        return onReady(DEFAULT_SITE);
      });
  }

  window.ZamoraSite = {
    parseSettings,
    parseSections,
    parseReviews,
    fetchSettings,
    bootstrap,
    createPhoneHref
  };
})();

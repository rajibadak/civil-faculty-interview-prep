(function () {
  "use strict";

  var PARTS = [
    { id: "part-1", num: 1, title: "Academic framework, Engineering Mechanics, Strength of Materials", status: "ready" },
    { id: "part-2", num: 2, title: "Structural Analysis, RCC Design, Steel Design", status: "ready" },
    { id: "part-3", num: 3, title: "Prestressed Concrete, Building Materials, Concrete Technology", status: "soon" },
    { id: "part-4", num: 4, title: "Surveying, Engineering Geology, GIS and Remote Sensing", status: "soon" },
    { id: "part-5", num: 5, title: "Soil Mechanics, Geotechnical and Foundation Engineering", status: "soon" },
    { id: "part-6", num: 6, title: "Fluid Mechanics, Hydraulics, Hydraulic Structures, Irrigation", status: "soon" },
    { id: "part-7", num: 7, title: "Environmental, Water Supply and Wastewater Engineering", status: "soon" },
    { id: "part-8", num: 8, title: "Transportation, Highway, Railway and Bridge Engineering", status: "soon" },
    { id: "part-9", num: 9, title: "Construction Management, Estimation, Planning and Quality", status: "soon" },
    { id: "part-10", num: 10, title: "Earthquake Engineering, Disaster Management, Mathematics", status: "soon" },
    { id: "part-11", num: 11, title: "Advanced materials, sustainability, BIM and smart infrastructure", status: "soon" },
    { id: "part-12", num: 12, title: "Teaching, research and HR questions", status: "soon" },
    { id: "part-13", num: 13, title: "Top lists, formula sheet, 30-day plan and mock interview", status: "soon" }
  ];

  var STORE = "ce-faculty-interview-v1";
  var state = load();
  var index = [];

  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORE)) || {};
    } catch (error) {
      return {};
    }
  }

  function save() {
    localStorage.setItem(STORE, JSON.stringify(state));
  }

  function slug(value) {
    return String(value)
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/&[a-z]+;/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80);
  }

  function plain(html) {
    var node = document.createElement("div");
    node.innerHTML = html;
    return node.textContent || "";
  }

  function route() {
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#/, "").split("/").filter(Boolean);
    if (!parts.length) return { name: "home" };
    if (parts[0] === "guide") return { name: "guide", topic: decodeURIComponent(parts[1] || "") };
    if (parts[0] === "formulas") return { name: "formulas" };
    if (parts[0] === "numericals") return { name: "numericals" };
    if (parts[0] === "followups") return { name: "followups" };
    if (parts[0] === "part" && parts[1]) {
      return { name: "part", num: Number(parts[1]), topic: decodeURIComponent(parts[2] || "") };
    }
    return { name: "home" };
  }

  function topicKey(partId, id) {
    return partId + ":" + id;
  }

  function buildIndex() {
    index = [];
    ["guide", "part-1", "part-2"].forEach(function (key) {
      var markdown = window.STUDY_CONTENT[key];
      var lines = markdown.split("\n");
      var current = "Notes";
      lines.forEach(function (line) {
        var heading = /^(#{1,3})\s+(.+)/.exec(line);
        if (heading) current = heading[2];
        if (line.trim()) {
          index.push({ key: key, heading: current, text: line.trim() });
        }
      });
    });
  }

  function outline(markdown) {
    var items = [];
    markdown.split("\n").forEach(function (line) {
      var heading = /^(#{1,2})\s+(.+)/.exec(line.trim());
      if (!heading) return;
      items.push({ level: heading[1].length, title: heading[2], id: slug(heading[2]) });
    });
    var seen = {};
    items.forEach(function (item) {
      var id = item.id;
      var n = 2;
      while (seen[id]) {
        id = item.id + "-" + n;
        n += 1;
      }
      seen[id] = true;
      item.id = id;
    });
    return items;
  }

  function enhance(article, partId) {
    var headings = Array.prototype.slice.call(article.querySelectorAll("h1, h2"));
    var used = {};
    headings.forEach(function (heading) {
      var id = slug(heading.textContent);
      var n = 2;
      var unique = id;
      while (used[unique] || document.getElementById(unique)) {
        unique = id + "-" + n;
        n += 1;
      }
      used[unique] = true;
      heading.id = unique;
    });

    Array.prototype.slice.call(article.querySelectorAll("h2")).forEach(function (heading) {
      var details = document.createElement("details");
      details.className = "topic";
      details.id = heading.id;
      var key = topicKey(partId, heading.id);
      details.dataset.key = key;
      if (state.done && state.done[key]) {
        details.classList.add("is-done");
        details.open = false;
      }
      var summary = document.createElement("summary");
      var title = document.createElement("span");
      title.className = "topic-title";
      title.textContent = heading.textContent;
      var button = document.createElement("button");
      button.type = "button";
      button.className = "done-btn";
      button.textContent = state.done && state.done[key] ? "Completed" : "Mark complete";
      button.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        state.done = state.done || {};
        state.done[key] = !state.done[key];
        save();
        details.classList.toggle("is-done", !!state.done[key]);
        button.textContent = state.done[key] ? "Completed" : "Mark complete";
        renderSidebar(route());
      });
      summary.appendChild(title);
      summary.appendChild(button);
      var body = document.createElement("div");
      body.className = "topic-body";
      var node = heading.nextSibling;
      while (node && !(node.nodeType === 1 && /^H[12]$/.test(node.tagName))) {
        var next = node.nextSibling;
        body.appendChild(node);
        node = next;
      }
      details.appendChild(summary);
      details.appendChild(body);
      heading.replaceWith(details);
    });
  }

  function setOpen(article, open) {
    article.querySelectorAll("details.topic").forEach(function (details) {
      details.open = open;
    });
  }

  function renderSidebar(current) {
    var aside = document.getElementById("sidebar");
    var doneCount = state.done ? Object.keys(state.done).filter(function (key) { return state.done[key]; }).length : 0;
    var html = '<p class="progress-note" id="done-count">' + doneCount + " topics marked complete on this browser</p>";
    html += '<a class="side-link' + (current.name === "home" ? " active" : "") + '" href="#/">Home</a>';
    html += '<a class="side-link' + (current.name === "guide" ? " active" : "") + '" href="#/guide">Method and checklist</a>';
    html += '<p class="side-label">Study views</p>';
    html += '<a class="side-link' + (current.name === "formulas" ? " active" : "") + '" href="#/formulas">Formulas</a>';
    html += '<a class="side-link' + (current.name === "numericals" ? " active" : "") + '" href="#/numericals">Numericals and worked solutions</a>';
    html += '<a class="side-link' + (current.name === "followups" ? " active" : "") + '" href="#/followups">Follow-up questions</a>';
    html += '<p class="side-label">Parts</p>';
    PARTS.forEach(function (part) {
      var href = part.status === "ready" ? "#/part/" + part.num : "#/part/" + part.num;
      var active = current.name === "part" && current.num === part.num ? " active" : "";
      var soon = part.status === "soon" ? " soon" : "";
      html += '<a class="side-link' + active + soon + '" href="' + href + '">Part ' + part.num + (part.status === "soon" ? " · Soon" : "") + "</a>";
      if (part.status === "ready" && current.name === "part" && current.num === part.num) {
        outline(window.STUDY_CONTENT[part.id]).forEach(function (item) {
          if (item.level !== 2 && item.level !== 1) return;
          html += '<a class="sublink" href="#/part/' + part.num + "/" + item.id + '">' + item.title + "</a>";
        });
      }
    });
    aside.innerHTML = html;
  }

  function renderToc(article) {
    var toc = document.getElementById("toc");
    if (!article) {
      toc.innerHTML = "";
      return;
    }
    var links = [];
    article.querySelectorAll("h1, details.topic").forEach(function (node) {
      var id = node.id;
      var label = node.tagName === "H1" ? node.textContent : node.querySelector(".topic-title").textContent;
      links.push('<a href="#' + id + '" data-toc="' + id + '">' + label + "</a>");
    });
    toc.innerHTML = links.length ? '<p class="toc-label">On this page</p>' + links.join("") : "";
  }

  function mountArticle(partId, markdown, targetId) {
    var main = document.getElementById("main");
    main.innerHTML =
      '<div class="toolbar"><button class="text-btn" type="button" id="open-all">Expand all</button><button class="text-btn" type="button" id="close-all">Collapse all</button></div><article class="article" id="article"></article>';
    var article = document.getElementById("article");
    article.innerHTML = window.CEMarkdown.render(markdown);
    enhance(article, partId);
    document.getElementById("open-all").onclick = function () { setOpen(article, true); };
    document.getElementById("close-all").onclick = function () { setOpen(article, false); };
    renderToc(article);
    if (targetId) {
      var target = document.getElementById(targetId);
      if (target) {
        if (target.tagName === "DETAILS") target.open = true;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function extractSections(markdown, test) {
    var lines = markdown.split("\n");
    var chunks = [];
    var currentTitle = "";
    var buffer = [];
    var keep = false;
    function flush() {
      if (keep && buffer.length) chunks.push({ title: currentTitle, text: buffer.join("\n") });
      buffer = [];
    }
    lines.forEach(function (line) {
      if (/^##\s+/.test(line)) {
        flush();
        currentTitle = line.replace(/^##\s+/, "");
        keep = test(currentTitle, "");
        buffer = [line];
      } else if (/^#\s+/.test(line)) {
        flush();
        keep = false;
      } else if (keep) {
        buffer.push(line);
      }
    });
    flush();
    return chunks;
  }

  function extractFollowups(markdown) {
    var lines = markdown.split("\n");
    var heading = "";
    var chunks = [];
    var buffer = null;
    lines.forEach(function (line) {
      if (/^#{1,2}\s+/.test(line)) {
        if (buffer) chunks.push(buffer);
        buffer = null;
        if (/^##\s+/.test(line)) heading = line.replace(/^##\s+/, "");
        return;
      }
      if (/^\*\*Follow-up/.test(line)) {
        if (buffer) chunks.push(buffer);
        buffer = { title: heading, text: line };
        return;
      }
      if (buffer) {
        if (/^\*\*[A-Z]/.test(line) && !/^\*\*Follow-up/.test(line)) {
          chunks.push(buffer);
          buffer = null;
          return;
        }
        buffer.text += "\n" + line;
      }
    });
    if (buffer) chunks.push(buffer);
    return chunks;
  }

  function extractFormulas(markdown) {
    var lines = markdown.split("\n");
    var heading = "Notes";
    var groups = [];
    var current = null;
    function ensure() {
      if (!current || current.title !== heading) {
        current = { title: heading, lines: [], table: [] };
        groups.push(current);
      }
    }
    lines.forEach(function (line, index) {
      if (/^#{1,3}\s+/.test(line)) {
        heading = line.replace(/^#{1,3}\s+/, "");
        current = null;
        return;
      }
      var trimmed = line.trim();
      if (trimmed.startsWith("|") && lines[index + 1] && /^\|?\s*:?-{3,}/.test(lines[index + 1].trim())) {
        ensure();
        var table = [];
        var j = index;
        while (j < lines.length && lines[j].trim().startsWith("|")) {
          table.push(lines[j]);
          j += 1;
        }
        current.table.push(table.join("\n"));
        return;
      }
      if (!trimmed || trimmed.startsWith("|") || trimmed.startsWith("#") || trimmed.startsWith("-")) return;
      var candidate = trimmed.replace(/\*\*/g, "");
      if (candidate.length < 180 && candidate.includes("=") && !/^(The|A|An|If|For|This|When|Where|So|Then)\b/.test(candidate)) {
        ensure();
        current.lines.push(trimmed);
      }
    });
    return groups.filter(function (group) { return group.lines.length || group.table.length; });
  }

  function pageShell(title, kicker, intro) {
    return '<header class="hero"><p class="kicker">' + kicker + "</p><h1>" + title + "</h1><p class=\"lede\">" + intro + "</p></header>";
  }

  function renderHome() {
    document.getElementById("toc").innerHTML = "";
    var cards = PARTS.map(function (part) {
      var label = part.status === "ready" ? "Ready to study" : "Coming soon";
      return '<a class="card" href="#/part/' + part.num + '"><strong>Part ' + part.num + "</strong><span>" + part.title + " · " + label + "</span></a>";
    }).join("");
    document.getElementById("main").innerHTML =
      pageShell(
        "Civil Engineering faculty interview preparation",
        "Study portal",
        "A permanent reading copy of the interview bank. Parts 1 and 2 are complete and unchanged. Later parts stay empty until they are written."
      ) +
      '<div class="cards">' +
      '<a class="card" href="#/guide"><strong>Start here</strong><span>Method, sources, and the master checklist.</span></a>' +
      '<a class="card" href="#/part/1"><strong>Part 1</strong><span>Eligibility, NEP, NBA, mechanics, and strength of materials.</span></a>' +
      '<a class="card" href="#/part/2"><strong>Part 2</strong><span>Structural analysis, IS 456, and IS 800.</span></a>' +
      "</div>" +
      '<h2 class="side-label">All thirteen parts</h2><div class="cards">' + cards + "</div>" +
      '<p class="footer-note">Progress and the colour theme are stored in this browser only. Search covers every completed note. Printing uses a clean layout.</p>';
  }

  function renderCollection(name) {
    document.getElementById("toc").innerHTML = "";
    var html = "";
    if (name === "numericals") {
      html += pageShell("Numericals and worked solutions", "Collected from the notes", "These are the numerical sections already written in Parts 1 and 2. The wording is unchanged.");
      ["part-1", "part-2"].forEach(function (key) {
        extractSections(window.STUDY_CONTENT[key], function (title) {
          return /numerical|worked/i.test(title);
        }).forEach(function (chunk) {
          html += '<article class="article">' + window.CEMarkdown.render(chunk.text) + "</article>";
        });
      });
    } else if (name === "followups") {
      html += pageShell("Follow-up questions", "Collected from the notes", "Each block is the follow-up text already sitting inside a completed answer.");
      ["part-1", "part-2"].forEach(function (key) {
        extractFollowups(window.STUDY_CONTENT[key]).forEach(function (chunk) {
          html += '<article class="article"><h2>' + chunk.title + "</h2>" + window.CEMarkdown.render(chunk.text) + "</article>";
        });
      });
    } else {
      html += pageShell("Formulas and tables", "Collected from the notes", "Standalone formula lines and every table from the completed notes, grouped under the heading where they appear.");
      ["part-1", "part-2"].forEach(function (key) {
        extractFormulas(window.STUDY_CONTENT[key]).forEach(function (group) {
          html += '<article class="article"><h2>' + group.title + "</h2>";
          group.lines.forEach(function (line) {
            html += window.CEMarkdown.render(line);
          });
          group.table.forEach(function (table) {
            html += window.CEMarkdown.render(table);
          });
          html += "</article>";
        });
      });
    }
    document.getElementById("main").innerHTML = html;
  }

  function renderSoon(part) {
    document.getElementById("toc").innerHTML = "";
    document.getElementById("main").innerHTML =
      '<header class="hero"><p class="kicker">Part ' + part.num + '</p><h1>' + part.title + '</h1>' +
      '<div class="notice"><p>Coming soon. This part has not been written, so this page does not invent questions or answers for it.</p>' +
      '<p><a href="#/part/2">Continue with Part 2</a> or <a href="#/">return home</a>.</p></div></header>';
  }

  function render() {
    var current = route();
    renderSidebar(current);
    document.body.classList.remove("nav-open");
    if (current.name === "home") return renderHome();
    if (current.name === "guide") return mountArticle("guide", window.STUDY_CONTENT.guide, current.topic);
    if (current.name === "formulas" || current.name === "numericals" || current.name === "followups") return renderCollection(current.name);
    if (current.name === "part") {
      var part = PARTS.filter(function (item) { return item.num === current.num; })[0];
      if (!part) return renderHome();
      if (part.status !== "ready") return renderSoon(part);
      return mountArticle(part.id, window.STUDY_CONTENT[part.id], current.topic);
    }
    renderHome();
  }

  function search(query) {
    var box = document.getElementById("search-results");
    var needle = query.trim().toLowerCase();
    if (needle.length < 2) {
      box.hidden = true;
      return;
    }
    var hits = [];
    var seen = {};
    index.some(function (row) {
      if (row.text.toLowerCase().indexOf(needle) === -1 && row.heading.toLowerCase().indexOf(needle) === -1) return false;
      var id = row.key + ":" + row.heading;
      if (seen[id]) return false;
      seen[id] = true;
      hits.push(row);
      return hits.length === 12;
    });
    if (!hits.length) {
      box.innerHTML = "<p class=\"footer-note\">No match in the completed notes.</p>";
      box.hidden = false;
      return;
    }
    box.innerHTML = hits.map(function (hit) {
      var part = hit.key === "guide" ? "guide" : hit.key.replace("part-", "");
      var href = hit.key === "guide" ? "#/guide/" + slug(hit.heading) : "#/part/" + part + "/" + slug(hit.heading);
      return '<button type="button" data-href="' + href + '"><strong>' + hit.heading + "</strong><small>" + hit.text.slice(0, 140) + "</small></button>";
    }).join("");
    box.hidden = false;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    state.theme = theme;
    save();
    document.getElementById("theme-toggle").textContent = theme === "dark" ? "Light" : "Dark";
  }

  function onScroll() {
    var height = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = height > 0 ? window.scrollY / height : 0;
    document.getElementById("progress").style.width = Math.min(100, ratio * 100) + "%";
    var links = document.querySelectorAll("#toc a");
    var passed = null;
    links.forEach(function (link) {
      var node = document.getElementById(link.getAttribute("data-toc"));
      if (node && node.getBoundingClientRect().top < 120) passed = link;
    });
    links.forEach(function (link) { link.classList.toggle("active", link === passed); });
  }

  document.getElementById("theme-toggle").addEventListener("click", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
  document.getElementById("print-btn").addEventListener("click", function () {
    document.querySelectorAll("details.topic").forEach(function (details) { details.open = true; });
    window.print();
  });
  document.getElementById("nav-toggle").addEventListener("click", function () {
    document.body.classList.toggle("nav-open");
  });
  document.getElementById("search").addEventListener("input", function (event) {
    search(event.target.value);
  });
  document.getElementById("search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var first = document.querySelector("#search-results button");
    if (first) first.click();
  });
  document.getElementById("search-results").addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    location.hash = button.getAttribute("data-href");
    document.getElementById("search-results").hidden = true;
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("scroll", onScroll, { passive: true });

  applyTheme(state.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  buildIndex();
  render();
  onScroll();
})();

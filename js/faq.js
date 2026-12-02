(function () {
  "use strict";

  var labels = {
    eligibility: "Eligibility and academics",
    teaching: "Teaching",
    hr: "HR and conduct",
    mechanics: "Engineering mechanics",
    som: "Strength of materials",
    analysis: "Structural analysis",
    rcc: "RCC design",
    steel: "Steel design",
    psc: "Prestressed concrete",
    concrete: "Concrete and materials",
    geo: "Soil and foundations",
    geology: "Engineering geology",
    fluid: "Fluid mechanics and water resources",
    environment: "Environmental engineering",
    highway: "Highway and railway",
    survey: "Surveying",
    management: "Estimation and management",
    earthquake: "Earthquake engineering"
  };

  var order = Object.keys(labels);
  var active = "all";
  var query = "";
  var list = document.getElementById("list");
  var empty = document.getElementById("empty");
  var count = document.getElementById("count");
  var nav = document.getElementById("categories");

  function show(item) {
    var hay = (item.q + " " + item.a.replace(/<[^>]+>/g, " ")).toLowerCase();
    var categoryOk = active === "all" || item.c === active;
    var queryOk = !query || hay.indexOf(query) !== -1;
    return categoryOk && queryOk;
  }

  function renderNav() {
    var html = '<button type="button" class="chip' + (active === "all" ? " on" : "") + '" data-c="all">All</button>';
    order.forEach(function (key) {
      html += '<button type="button" class="chip' + (active === key ? " on" : "") + '" data-c="' + key + '">' + labels[key] + "</button>";
    });
    nav.innerHTML = html;
  }

  function render() {
    var shown = window.QUESTIONS.filter(show);
    count.textContent = shown.length + " of " + window.QUESTIONS.length + " questions";
    if (!shown.length) {
      list.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    list.innerHTML = shown.map(function (item, index) {
      return (
        '<details class="item" id="q' + index + '">' +
        "<summary><span>" + item.q + "</span></summary>" +
        '<div class="answer"><p class="tag">' + labels[item.c] + "</p>" + item.a + "</div>" +
        "</details>"
      );
    }).join("");
  }

  nav.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    active = button.getAttribute("data-c");
    renderNav();
    render();
  });

  document.getElementById("q").addEventListener("input", function (event) {
    query = event.target.value.trim().toLowerCase();
    render();
  });

  renderNav();
  render();
})();

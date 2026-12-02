/* Small Markdown renderer for the study notes. It covers the syntax those notes use. */
(function (root) {
  "use strict";

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function inline(value) {
    var text = esc(value);
    text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
    text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    return text;
  }

  function isFormula(text) {
    var plain = text.replace(/`/g, "").trim();
    if (plain.length < 3 || plain.length > 180) return false;
    if (!plain.includes("=")) return false;
    if (/^(the|a|an|if|for|this|when|where|so|then|note)\b/i.test(plain)) return false;
    if ((plain.match(/\./g) || []).length > 1) return false;
    return true;
  }

  function renderTable(rows) {
    var header = rows[0];
    var body = rows.slice(2);
    var html = '<div class="table-wrap"><table><thead><tr>';
    header.forEach(function (cell) {
      html += "<th>" + inline(cell.trim()) + "</th>";
    });
    html += "</tr></thead><tbody>";
    body.forEach(function (row) {
      html += "<tr>";
      row.forEach(function (cell) {
        html += "<td>" + inline(cell.trim()) + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }

  function splitRow(line) {
    var trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    return trimmed.split("|");
  }

  function isDivider(line) {
    return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
  }

  function renderMarkdown(markdown) {
    var lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
    var html = [];
    var i = 0;

    function pushParagraph(buffer) {
      if (!buffer.length) return;
      var text = buffer.join(" ").trim();
      if (!text) return;
      var className = isFormula(text) ? ' class="formula"' : "";
      html.push("<p" + className + ">" + inline(text) + "</p>");
    }

    while (i < lines.length) {
      var line = lines[i];
      var trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      if (/^---+$/.test(trimmed)) {
        html.push("<hr>");
        i += 1;
        continue;
      }

      var heading = /^(#{1,4})\s+(.+)$/.exec(trimmed);
      if (heading) {
        var level = heading[1].length;
        html.push("<h" + level + ">" + inline(heading[2]) + "</h" + level + ">");
        i += 1;
        continue;
      }

      if (trimmed.startsWith("|") && i + 1 < lines.length && isDivider(lines[i + 1])) {
        var rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(splitRow(lines[i]));
          i += 1;
        }
        html.push(renderTable(rows));
        continue;
      }

      if (/^[-*]\s+/.test(trimmed)) {
        html.push("<ul>");
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          var item = lines[i].trim().replace(/^[-*]\s+/, "");
          var box = /^\[( |x|X)\]\s+/.exec(item);
          if (box) {
            var mark = box[1].toLowerCase() === "x" ? "checked" : "";
            item = item.replace(/^\[( |x|X)\]\s+/, "");
            html.push(
              '<li class="check-item"><span class="box ' +
                mark +
                '" aria-hidden="true"></span><span>' +
                inline(item) +
                "</span></li>"
            );
          } else {
            html.push("<li>" + inline(item) + "</li>");
          }
          i += 1;
        }
        html.push("</ul>");
        continue;
      }

      var paragraph = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^#{1,4}\s+/.test(lines[i].trim()) &&
        !/^---+$/.test(lines[i].trim()) &&
        !lines[i].trim().startsWith("|") &&
        !/^[-*]\s+/.test(lines[i].trim())
      ) {
        paragraph.push(lines[i].trim());
        i += 1;
      }
      pushParagraph(paragraph);
    }

    return html.join("\n");
  }

  root.CEMarkdown = { render: renderMarkdown, inline: inline, escapeHtml: esc };
})(typeof window !== "undefined" ? window : globalThis);

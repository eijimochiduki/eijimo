"use strict";

window.LPGenerator = window.LPGenerator || {};

window.LPGenerator.Generator = (function () {
  function escapeHTML(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function generate(productData, imageBase64) {
    var c = productData.colorScheme || {
      primary: "#111111",
      secondary: "#e63946",
      background: "#ffffff",
      text: "#333333",
    };

    var features = productData.features || [];

    var featuresHTML = "";
    for (var i = 0; i < features.length; i++) {
      var num = "0" + (i + 1);
      featuresHTML +=
        '<div class="feature-card">' +
        '<div class="feature-number">' +
        num +
        "</div>" +
        "<h3>" +
        escapeHTML(features[i].title) +
        "</h3>" +
        "<p>" +
        escapeHTML(features[i].text) +
        "</p>" +
        "</div>";
    }

    var html =
      "<!DOCTYPE html>\n" +
      '<html lang="ja">\n' +
      "<head>\n" +
      '  <meta charset="UTF-8">\n' +
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
      "  <title>" +
      escapeHTML(productData.productName) +
      "</title>\n" +
      "  <style>\n" +
      "    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\n" +
      "    body {\n" +
      "      font-family: 'Helvetica Neue', Arial, 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Meiryo', sans-serif;\n" +
      "      color: " + c.text + ";\n" +
      "      background: " + c.background + ";\n" +
      "      line-height: 1.7;\n" +
      "    }\n" +
      "    .hero {\n" +
      "      min-height: 90vh;\n" +
      "      display: flex;\n" +
      "      align-items: center;\n" +
      "      justify-content: center;\n" +
      "      padding: 60px 20px;\n" +
      "    }\n" +
      "    .hero-inner {\n" +
      "      max-width: 1100px;\n" +
      "      width: 100%;\n" +
      "      display: flex;\n" +
      "      align-items: center;\n" +
      "      gap: 60px;\n" +
      "    }\n" +
      "    .hero-text { flex: 1; }\n" +
      "    .hero-text .catch-copy {\n" +
      "      font-size: 14px;\n" +
      "      text-transform: uppercase;\n" +
      "      letter-spacing: 3px;\n" +
      "      color: " + c.secondary + ";\n" +
      "      margin-bottom: 16px;\n" +
      "    }\n" +
      "    .hero-text h1 {\n" +
      "      font-size: 42px;\n" +
      "      font-weight: 700;\n" +
      "      line-height: 1.3;\n" +
      "      margin-bottom: 24px;\n" +
      "    }\n" +
      "    .hero-text .description {\n" +
      "      font-size: 16px;\n" +
      "      color: #666;\n" +
      "      margin-bottom: 32px;\n" +
      "      line-height: 1.8;\n" +
      "    }\n" +
      "    .hero-text .target {\n" +
      "      font-size: 13px;\n" +
      "      color: #999;\n" +
      "      margin-bottom: 24px;\n" +
      "    }\n" +
      "    .cta-btn {\n" +
      "      display: inline-block;\n" +
      "      padding: 16px 48px;\n" +
      "      background: " + c.primary + ";\n" +
      "      color: #fff;\n" +
      "      text-decoration: none;\n" +
      "      border-radius: 8px;\n" +
      "      font-size: 16px;\n" +
      "      font-weight: 600;\n" +
      "      transition: opacity 0.2s;\n" +
      "      border: none;\n" +
      "      cursor: pointer;\n" +
      "    }\n" +
      "    .cta-btn:hover { opacity: 0.85; }\n" +
      "    .hero-image { flex: 1; text-align: center; }\n" +
      "    .hero-image img {\n" +
      "      max-width: 100%;\n" +
      "      max-height: 500px;\n" +
      "      object-fit: contain;\n" +
      "      border-radius: 12px;\n" +
      "    }\n" +
      "    .features {\n" +
      "      padding: 80px 20px;\n" +
      "      background: #f8f9fa;\n" +
      "    }\n" +
      "    .features-inner {\n" +
      "      max-width: 900px;\n" +
      "      margin: 0 auto;\n" +
      "    }\n" +
      "    .features h2 {\n" +
      "      text-align: center;\n" +
      "      font-size: 28px;\n" +
      "      font-weight: 600;\n" +
      "      margin-bottom: 48px;\n" +
      "    }\n" +
      "    .features-grid {\n" +
      "      display: grid;\n" +
      "      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n" +
      "      gap: 32px;\n" +
      "    }\n" +
      "    .feature-card {\n" +
      "      background: #fff;\n" +
      "      padding: 32px 24px;\n" +
      "      border-radius: 12px;\n" +
      "      box-shadow: 0 1px 3px rgba(0,0,0,0.06);\n" +
      "    }\n" +
      "    .feature-number {\n" +
      "      font-size: 32px;\n" +
      "      font-weight: 800;\n" +
      "      color: " + c.secondary + ";\n" +
      "      margin-bottom: 12px;\n" +
      "      opacity: 0.3;\n" +
      "    }\n" +
      "    .feature-card h3 {\n" +
      "      font-size: 18px;\n" +
      "      font-weight: 600;\n" +
      "      margin-bottom: 8px;\n" +
      "    }\n" +
      "    .feature-card p {\n" +
      "      font-size: 14px;\n" +
      "      color: #666;\n" +
      "      line-height: 1.7;\n" +
      "    }\n" +
      "    .cta-section {\n" +
      "      padding: 80px 20px;\n" +
      "      text-align: center;\n" +
      "    }\n" +
      "    .cta-section h2 {\n" +
      "      font-size: 28px;\n" +
      "      font-weight: 600;\n" +
      "      margin-bottom: 16px;\n" +
      "    }\n" +
      "    .cta-section p {\n" +
      "      font-size: 15px;\n" +
      "      color: #666;\n" +
      "      margin-bottom: 32px;\n" +
      "    }\n" +
      "    .footer {\n" +
      "      padding: 24px;\n" +
      "      text-align: center;\n" +
      "      font-size: 12px;\n" +
      "      color: #bbb;\n" +
      "    }\n" +
      "    @media (max-width: 768px) {\n" +
      "      .hero-inner { flex-direction: column-reverse; gap: 32px; text-align: center; }\n" +
      "      .hero-text h1 { font-size: 28px; }\n" +
      "      .hero { min-height: auto; padding: 40px 20px; }\n" +
      "    }\n" +
      "  </style>\n" +
      "</head>\n" +
      "<body>\n" +
      '  <section class="hero">\n' +
      '    <div class="hero-inner">\n' +
      '      <div class="hero-text">\n' +
      '        <p class="catch-copy">' + escapeHTML(productData.catchCopy || "") + "</p>\n" +
      "        <h1>" + escapeHTML(productData.productName) + "</h1>\n" +
      '        <p class="description">' + escapeHTML(productData.description) + "</p>\n" +
      '        <p class="target">' + escapeHTML(productData.targetAudience || "") + "</p>\n" +
      '        <a href="#" class="cta-btn">' + escapeHTML(productData.ctaText) + "</a>\n" +
      "      </div>\n" +
      '      <div class="hero-image">\n' +
      '        <img src="' + imageBase64 + '" alt="' + escapeHTML(productData.productName) + '">\n' +
      "      </div>\n" +
      "    </div>\n" +
      "  </section>\n" +
      '  <section class="features">\n' +
      '    <div class="features-inner">\n' +
      "      <h2>\u7279\u5fb4</h2>\n" +
      '      <div class="features-grid">\n' +
      "        " + featuresHTML + "\n" +
      "      </div>\n" +
      "    </div>\n" +
      "  </section>\n" +
      '  <section class="cta-section">\n' +
      "    <h2>" + escapeHTML(productData.productName) + "\u3092\u4f53\u9a13\u3057\u3088\u3046</h2>\n" +
      "    <p>" + escapeHTML(productData.description) + "</p>\n" +
      '    <a href="#" class="cta-btn">' + escapeHTML(productData.ctaText) + "</a>\n" +
      "  </section>\n" +
      '  <footer class="footer">\n' +
      "    <p>Generated by LP Generator</p>\n" +
      "  </footer>\n" +
      "</body>\n" +
      "</html>";

    return html;
  }

  return {
    generate: generate,
  };
})();

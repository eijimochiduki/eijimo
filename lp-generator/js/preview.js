"use strict";

window.LPGenerator = window.LPGenerator || {};

window.LPGenerator.Preview = (function () {
  var generatedHTML = null;

  function setHTML(html) {
    generatedHTML = html;
  }

  function getHTML() {
    return generatedHTML;
  }

  function renderPreview() {
    var iframe = document.getElementById("preview-iframe");
    iframe.srcdoc = generatedHTML;
  }

  function openInNewTab() {
    var blob = new Blob([generatedHTML], { type: "text/html; charset=utf-8" });
    var url = URL.createObjectURL(blob);
    window.open(url, "_blank");
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 5000);
  }

  function download(filename) {
    if (!generatedHTML) return;

    var finalName = filename || "landing-page.html";
    var blob = new Blob([generatedHTML], { type: "text/html; charset=utf-8" });
    var url = URL.createObjectURL(blob);

    var a = document.createElement("a");
    a.href = url;
    a.download = finalName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  return {
    setHTML: setHTML,
    getHTML: getHTML,
    renderPreview: renderPreview,
    openInNewTab: openInNewTab,
    download: download,
  };
})();

"use strict";

window.LPGenerator = window.LPGenerator || {};

(function () {
  var Upload = window.LPGenerator.Upload;
  var API = window.LPGenerator.API;
  var Generator = window.LPGenerator.Generator;
  var Preview = window.LPGenerator.Preview;

  var apiKeyInput = document.getElementById("api-key-input");
  var apiKeyToggle = document.getElementById("api-key-toggle");
  var generateBtn = document.getElementById("generate-btn");
  var loadingSection = document.getElementById("loading-section");
  var resultSection = document.getElementById("result-section");
  var errorDisplay = document.getElementById("error-display");
  var errorMessage = document.getElementById("error-message");
  var errorDismiss = document.getElementById("error-dismiss");
  var previewBtn = document.getElementById("preview-btn");
  var downloadBtn = document.getElementById("download-btn");
  var regenerateBtn = document.getElementById("regenerate-btn");

  var imageReady = false;

  function init() {
    apiKeyInput.value = API.loadApiKey();

    apiKeyInput.addEventListener("input", function () {
      API.saveApiKey(apiKeyInput.value.trim());
      updateGenerateButton();
    });

    apiKeyToggle.addEventListener("click", function () {
      var isPassword = apiKeyInput.type === "password";
      apiKeyInput.type = isPassword ? "text" : "password";
    });

    Upload.init({
      onImageReady: function () {
        imageReady = true;
        updateGenerateButton();
      },
      onImageRemoved: function () {
        imageReady = false;
        updateGenerateButton();
        resultSection.hidden = true;
      },
      onError: function (message) {
        showError(message);
      },
    });

    generateBtn.addEventListener("click", function () {
      if (generateBtn.disabled) return;
      runGeneration();
    });

    previewBtn.addEventListener("click", function () {
      Preview.openInNewTab();
    });

    downloadBtn.addEventListener("click", function () {
      Preview.download();
    });

    regenerateBtn.addEventListener("click", function () {
      resultSection.hidden = true;
      runGeneration();
    });

    errorDismiss.addEventListener("click", function () {
      errorDisplay.hidden = true;
    });
  }

  function updateGenerateButton() {
    var hasKey = apiKeyInput.value.trim().length > 0;
    generateBtn.disabled = !(hasKey && imageReady);
  }

  function runGeneration() {
    hideError();
    showLoading();
    generateBtn.disabled = true;

    var base64Content = Upload.getBase64Content();
    var mimeType = Upload.getMimeType();
    var apiKey = apiKeyInput.value.trim();

    API.analyzeProduct(base64Content, mimeType, apiKey)
      .then(function (productData) {
        var fullImageBase64 = Upload.getBase64();
        var html = Generator.generate(productData, fullImageBase64);

        Preview.setHTML(html);
        Preview.renderPreview();

        resultSection.hidden = false;
      })
      .catch(function (err) {
        showError(err.message || "予期しないエラーが発生しました。");
      })
      .then(function () {
        hideLoading();
        updateGenerateButton();
      });
  }

  function showLoading() {
    loadingSection.hidden = false;
    document.getElementById("upload-section").style.opacity = "0.5";
    document.getElementById("upload-section").style.pointerEvents = "none";
  }

  function hideLoading() {
    loadingSection.hidden = true;
    document.getElementById("upload-section").style.opacity = "";
    document.getElementById("upload-section").style.pointerEvents = "";
  }

  function showError(message) {
    errorMessage.textContent = message;
    errorDisplay.hidden = false;
  }

  function hideError() {
    errorDisplay.hidden = true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

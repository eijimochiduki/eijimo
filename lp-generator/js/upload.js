"use strict";

window.LPGenerator = window.LPGenerator || {};

window.LPGenerator.Upload = (function () {
  var MAX_FILE_SIZE = 20 * 1024 * 1024;
  var ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

  var currentBase64 = null;
  var currentFile = null;

  var onImageReady = null;
  var onImageRemoved = null;
  var onError = null;

  function init(callbacks) {
    onImageReady = callbacks.onImageReady || function () {};
    onImageRemoved = callbacks.onImageRemoved || function () {};
    onError = callbacks.onError || function () {};

    var dropZone = document.getElementById("drop-zone");
    var fileInput = document.getElementById("file-input");
    var removeBtn = document.getElementById("remove-image");

    dropZone.addEventListener("dragover", function (e) {
      e.preventDefault();
      dropZone.classList.add("dragover");
    });

    dropZone.addEventListener("dragleave", function () {
      dropZone.classList.remove("dragover");
    });

    dropZone.addEventListener("drop", function (e) {
      e.preventDefault();
      dropZone.classList.remove("dragover");
      var files = e.dataTransfer.files;
      if (files.length > 0) {
        handleFile(files[0]);
      }
    });

    dropZone.addEventListener("click", function () {
      fileInput.click();
    });

    fileInput.addEventListener("change", function () {
      if (fileInput.files.length > 0) {
        handleFile(fileInput.files[0]);
      }
    });

    removeBtn.addEventListener("click", function () {
      clearImage();
    });
  }

  function handleFile(file) {
    if (ALLOWED_TYPES.indexOf(file.type) === -1) {
      onError("対応していないファイル形式です。PNG, JPEG, WebP, GIF のいずれかを選択してください。");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      onError("ファイルサイズが大きすぎます。20MB以下の画像を選択してください。");
      return;
    }

    currentFile = file;

    var reader = new FileReader();
    reader.onload = function (e) {
      currentBase64 = e.target.result;

      var previewImg = document.getElementById("preview-img");
      var imagePreview = document.getElementById("image-preview");
      var dropZone = document.getElementById("drop-zone");

      previewImg.src = currentBase64;
      imagePreview.hidden = false;
      dropZone.hidden = true;

      onImageReady(currentBase64, file);
    };
    reader.onerror = function () {
      onError("画像の読み込みに失敗しました。もう一度お試しください。");
    };
    reader.readAsDataURL(file);
  }

  function clearImage() {
    currentBase64 = null;
    currentFile = null;

    var imagePreview = document.getElementById("image-preview");
    var dropZone = document.getElementById("drop-zone");
    var fileInput = document.getElementById("file-input");

    imagePreview.hidden = true;
    dropZone.hidden = false;
    fileInput.value = "";

    onImageRemoved();
  }

  function getBase64() {
    return currentBase64;
  }

  function getBase64Content() {
    if (!currentBase64) return null;
    return currentBase64.split(",")[1];
  }

  function getMimeType() {
    if (!currentFile) return null;
    return currentFile.type;
  }

  return {
    init: init,
    getBase64: getBase64,
    getBase64Content: getBase64Content,
    getMimeType: getMimeType,
    clearImage: clearImage,
  };
})();

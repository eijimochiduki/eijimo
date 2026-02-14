"use strict";

window.LPGenerator = window.LPGenerator || {};

window.LPGenerator.API = (function () {
  var API_URL = "https://api.openai.com/v1/chat/completions";
  var SESSION_KEY = "lp_generator_api_key";

  function saveApiKey(key) {
    sessionStorage.setItem(SESSION_KEY, key);
  }

  function loadApiKey() {
    return sessionStorage.getItem(SESSION_KEY) || "";
  }

  function analyzeProduct(base64Content, mimeType, apiKey) {
    if (!apiKey) {
      return Promise.reject(new Error("OpenAI APIキーを入力してください。"));
    }
    if (!base64Content) {
      return Promise.reject(new Error("画像が選択されていません。"));
    }

    var systemPrompt =
      "あなたは優秀なマーケティングコンサルタントです。\n" +
      "商品画像を分析し、その商品の魅力的なランディングページを作成するための情報を日本語で提供してください。\n" +
      "必ず以下のJSON形式で回答してください。JSONのみを返し、他のテキストは含めないでください。";

    var userPrompt =
      "この商品画像を分析し、以下のJSON形式で結果を返してください：\n\n" +
      "{\n" +
      '  "productName": "商品名（推測）",\n' +
      '  "catchCopy": "キャッチコピー（15文字以内の印象的なフレーズ）",\n' +
      '  "description": "商品の説明文（80〜120文字程度。魅力を伝える文章）",\n' +
      '  "features": [\n' +
      '    { "title": "特徴1のタイトル", "text": "特徴1の説明（30文字程度）" },\n' +
      '    { "title": "特徴2のタイトル", "text": "特徴2の説明（30文字程度）" },\n' +
      '    { "title": "特徴3のタイトル", "text": "特徴3の説明（30文字程度）" }\n' +
      "  ],\n" +
      '  "colorScheme": {\n' +
      '    "primary": "#ヘキサカラーコード（商品に合うメインカラー）",\n' +
      '    "secondary": "#ヘキサカラーコード（アクセントカラー）",\n' +
      '    "background": "#ヘキサカラーコード（背景色、白系推奨）",\n' +
      '    "text": "#ヘキサカラーコード（テキスト色）"\n' +
      "  },\n" +
      '  "targetAudience": "想定ターゲット層（20文字程度）",\n' +
      '  "ctaText": "CTAボタンのテキスト（例：今すぐ購入、詳しく見る）",\n' +
      '  "priceHint": "価格帯の印象（例：プレミアム、手頃、高級）"\n' +
      "}\n\n" +
      "重要：JSONのみを返してください。マークダウンのコードブロック記号は使わないでください。";

    var requestBody = {
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: userPrompt,
            },
            {
              type: "image_url",
              image_url: {
                url: "data:" + mimeType + ";base64," + base64Content,
                detail: "high",
              },
            },
          ],
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    };

    return fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apiKey,
      },
      body: JSON.stringify(requestBody),
    })
      .then(function (response) {
        if (!response.ok) {
          return response
            .json()
            .catch(function () {
              return {};
            })
            .then(function (errorData) {
              if (response.status === 401) {
                throw new Error("APIキーが無効です。正しいキーを入力してください。");
              }
              if (response.status === 429) {
                throw new Error(
                  "APIのレート制限に達しました。しばらく待ってから再試行してください。"
                );
              }
              if (response.status === 400) {
                throw new Error(
                  "リクエストエラー: " +
                    ((errorData.error && errorData.error.message) ||
                      "画像を処理できませんでした。")
                );
              }
              throw new Error(
                "APIエラー (HTTP " +
                  response.status +
                  "): " +
                  ((errorData.error && errorData.error.message) ||
                    "不明なエラーが発生しました。")
              );
            });
        }
        return response.json();
      })
      .then(function (data) {
        var content = data.choices[0].message.content.trim();

        var cleaned = content;
        if (cleaned.startsWith("```")) {
          cleaned = cleaned
            .replace(/^```(?:json)?\s*/, "")
            .replace(/\s*```$/, "");
        }

        var parsed;
        try {
          parsed = JSON.parse(cleaned);
        } catch (e) {
          throw new Error("AIの応答をJSON解析できませんでした。再試行してください。");
        }

        var requiredFields = [
          "productName",
          "description",
          "features",
          "colorScheme",
          "ctaText",
        ];
        for (var i = 0; i < requiredFields.length; i++) {
          if (!parsed[requiredFields[i]]) {
            throw new Error(
              'AIの応答に必要なフィールド「' +
                requiredFields[i] +
                '」がありません。再試行してください。'
            );
          }
        }

        return parsed;
      });
  }

  return {
    saveApiKey: saveApiKey,
    loadApiKey: loadApiKey,
    analyzeProduct: analyzeProduct,
  };
})();

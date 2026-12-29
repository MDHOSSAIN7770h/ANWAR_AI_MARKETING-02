// ANWAR_AI_MARKETING — Direct Marketing Consultancy Chat Engine
// Answers in Both Bangla & English by combining:
// 1. Live Internet Search (/api/search)
// 2. Built-in Commonly Asked Marketing FAQ Database (ANWAR_FAQ_DB)
// 3. Marketing Logics, Neuromarketing Lab & 21 Free AI Tools DB
// 4. Optional Live Gemini API synthesis

window.AnwarConsultant = (function () {
  // Detect when user explicitly asks to write/answer in Bangla (English, Banglish, or Bangla script)
  function requestsBanglaOnly(text) {
    const t = (text || "").toLowerCase();
    return (
      /\b(in bangla|write in bangla|write bangla|bangla te|banglate|banglay|bangla only|in bengali|write in bengali|bangla lekho|bangla likho|bangla bolo)\b/i.test(t) ||
      /(বাংলায়|বাংলায়|বাংলাতে|বাংলা দিয়ে|বাংলা লিখ|বাংলা লেখ|বাংলায় বল|বাংলায় বল)/i.test(text || "")
    );
  }

  function isWritePromoRequest(text) {
    return /(write|create|make|generate|lekho|likho|banaw|banao|দাও|লিখ|লেখ|তৈরি|বানাও|কপি|পোস্ট|অ্যাড|বিজ্ঞাপন|প্রমো|ক্যাপশন|স্ক্রিপ্ট)/i.test(text || "");
  }

  function tokenize(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 2);
  }

  function scoreMatch(query, queryTokens, fields) {
    const qLower = query.toLowerCase();
    let score = 0;
    for (const f of fields) {
      const fLower = (f || "").toLowerCase();
      if (!fLower) continue;
      if (qLower.includes(fLower) && fLower.length >= 3) score += 6;
      for (const tok of queryTokens) {
        if (fLower.includes(tok)) score += 2;
      }
    }
    return score;
  }

  function searchLocalDatabases(query) {
    const tokens = tokenize(query);

    const faqMatches = (window.ANWAR_FAQ_DB || [])
      .map((item) => ({
        item,
        score: scoreMatch(query, tokens, [item.question, item.bnQuestion, ...(item.keywords || []), item.en, item.bn])
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const logicMatches = (window.ANWAR_MARKETING_LOGICS || [])
      .map((item) => ({
        item,
        score: scoreMatch(query, tokens, [item.name, item.tag, item.summary, item.banglaTip])
      }))
      .filter((x) => x.score > 2)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    const neuroMatches = (window.ANWAR_NEUROMARKETING || [])
      .map((item) => ({
        item,
        score: scoreMatch(query, tokens, [item.name, item.brainTrigger, item.science, item.howToUse, item.bnExample])
      }))
      .filter((x) => x.score > 2)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    const toolMatches = (window.ANWAR_FREE_TOOLS || [])
      .map((item) => ({
        item,
        score: scoreMatch(query, tokens, [item.name, item.category, item.badge, item.useCase, item.tip])
      }))
      .filter((x) => x.score > 2)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    return { faqMatches, logicMatches, neuroMatches, toolMatches };
  }

  async function fetchWebResults(query) {
    try {
      const resp = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (!resp.ok) return [];
      const data = await resp.json();
      return Array.isArray(data.results) ? data.results : [];
    } catch (_) {
      return [];
    }
  }

  async function callGeminiWithContext(apiKey, userQuery, langMode, localHits, webResults) {
    const langInstruction =
      langMode === "bn"
        ? "Answer strictly in natural, persuasive Bangla (বাংলা)."
        : langMode === "en"
          ? "Answer strictly in crisp, executive English."
          : "Answer in BOTH Bangla (বাংলা) AND English clearly separated into two sections (🇧🇩 বাংলা পরামর্শ and 🇬🇧 English Consultancy).";

    const dbSummary = localHits.faqMatches
      .map((m) => `FAQ: ${m.item.question}\nEN: ${m.item.en}\nBN: ${m.item.bn}`)
      .join("\n\n");

    const webSummary = webResults
      .map((r) => `- ${r.title}: ${r.snippet} (${r.url})`)
      .join("\n");

    const prompt = [
      `User Marketing Question: "${userQuery}"`,
      `Language Requirement: ${langInstruction}`,
      dbSummary ? `\nRelevant Internal Marketing Knowledge DB:\n${dbSummary}` : "",
      webSummary ? `\nLive Internet Search Context:\n${webSummary}` : "",
      `\nProvide a pro-level, actionable marketing consultancy answer including concrete steps, a neuromarketing angle, and relevant free AI tools.`
    ].join("\n");

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [
            {
              text: "You are ANWAR_AI_MARKETING, a senior bilingual (Bangla & English) Marketing & Neuromarketing Consultant."
            }
          ]
        },
        contents: [{ role: "user", parts: [{ text: prompt }] }]
      })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  }

  function formatLocalAnswer(query, langMode, localHits, webResults) {
    const parts = [];
    const topFaq = localHits.faqMatches[0]?.item;
    const topLogic = localHits.logicMatches[0]?.item;
    const topNeuro = localHits.neuroMatches[0]?.item;

    // 1. Bangla Section
    if (langMode === "both" || langMode === "bn") {
      const bnLines = [`🇧🇩 বাংলা মার্কেটিং কনসালট্যান্সি:`];
      if (langMode === "bn" && isWritePromoRequest(query) && window.AnwarGenerator) {
        // User explicitly asked to WRITE marketing content in Bangla -> generate full ready-to-post Bangla copy!
        const cleanedTopic = query
          .replace(/\b(please|plz|write|create|make|generate|in bangla|in bengali|bangla te|banglate|banglay|for|about|a|an|the|ad|post|promo|copy)\b/gi, " ")
          .replace(/(বাংলায়|বাংলায়|বাংলাতে|লিখে দাও|লিখো|লেখো|তৈরি করো|বানাও|একটি|জন্য)/gi, " ")
          .replace(/\s+/g, " ")
          .trim() || "আপনার পণ্য বা সার্ভিস";
        const promoBn = window.AnwarGenerator.generatePromo({
          product: cleanedTopic,
          audience: "স্মার্ট ক্রেতাদের",
          benefit: "সেরা কোয়ালিটি, সময় ও টাকার সাশ্রয় এবং শতভাগ নিশ্চয়তা",
          offer: "স্পেশাল ডিসকাউন্ট + দ্রুত হোম ডেলিভারি",
          language: "bn",
          platform: "Facebook / Instagram / WhatsApp",
          framework: "PAS",
          neuro: "lossAversion",
          tone: "urgent"
        });
        bnLines.push(promoBn);
      } else if (topFaq) {
        bnLines.push(`📌 বিষয়: ${topFaq.bnQuestion}`);
        bnLines.push(topFaq.bn);
      } else if (topLogic) {
        bnLines.push(`📌 প্রো ফ্রেমওয়ার্ক (${topLogic.name}):`);
        bnLines.push(topLogic.banglaTip);
      } else if (topNeuro) {
        bnLines.push(`🧠 নিউরোমার্কেটিং পরামর্শ (${topNeuro.name}):`);
        bnLines.push(`উদাহরণ: "${topNeuro.bnExample}"`);
      } else {
        bnLines.push(
          `"${query}" বিষয়ে প্রো-লেভেল মার্কেটিং পরামর্শ:\n` +
          `১. আগে টার্গেট অডিয়েন্স ও তাদের মূল সমস্যা (Pain Point) নির্দিষ্ট করুন।\n` +
          `২. প্রথম ৩ সেকেন্ডে নিউরোমার্কেটিং হুক (Loss Aversion বা Curiosity Gap) দিয়ে দৃষ্টি আকর্ষণ করুন।\n` +
          `৩. ফ্রি এআই টুলস (Leonardo/Ideogram ছবি, Clipchamp বাংলা ভয়েস, CapCut ভিডিও) দিয়ে ৩টি ভিন্ন ক্রিয়েটিভ টেস্ট করুন।\n` +
          `৪. ইনবক্স ও হোয়াটসঅ্যাপে ২৪ ঘণ্টার ফলো-আপ চালু রাখুন।`
        );
      }
      parts.push(bnLines.join("\n"));
    }

    // 2. English Section
    if (langMode === "both" || langMode === "en") {
      const enLines = [`🇬🇧 ENGLISH PRO CONSULTANCY:`];
      if (topFaq) {
        enLines.push(`📌 Topic: ${topFaq.question}`);
        enLines.push(topFaq.en);
        if (topFaq.proAction) enLines.push(`⚡ Pro Stack: ${topFaq.proAction}`);
      } else if (topLogic) {
        enLines.push(`📌 Pro Framework — ${topLogic.name} (${topLogic.tag}):`);
        enLines.push(topLogic.summary);
        enLines.push(...topLogic.steps.map((s) => `• ${s}`));
      } else if (topNeuro) {
        enLines.push(`🧠 Neuromarketing Principle — ${topNeuro.name} (${topNeuro.impact}):`);
        enLines.push(`Science: ${topNeuro.science}`);
        enLines.push(`Action: ${topNeuro.howToUse}`);
      } else {
        enLines.push(
          `Pro Consultancy Plan for "${query}":\n` +
          `1. Define Market Awareness Stage (Unaware → Most Aware) and tailor your hook.\n` +
          `2. Apply the Value Equation: boost certainty with social proof + guarantees, slash friction with fast ordering.\n` +
          `3. Run a 3-2-2 Creative Test using Free AI Tools (Leonardo, CapCut, Clipchamp, Suno).\n` +
          `4. Capture warm leads into a 3-day WhatsApp/Email retargeting loop.`
        );
      }
      parts.push(enLines.join("\n"));
    }

    // 3. Matching Free AI Tools (if any)
    if (localHits.toolMatches.length > 0 && langMode !== "bn") {
      const toolsText = localHits.toolMatches
        .map((m) => `• ${m.item.name} (${m.item.category}): ${m.item.useCase}`)
        .join("\n");
      parts.push(`🧰 Recommended Free AI Tools from Database:\n${toolsText}`);
    } else if (localHits.toolMatches.length > 0 && langMode === "bn") {
      const toolsText = localHits.toolMatches
        .map((m) => `• ${m.item.name} (${m.item.category})`)
        .join("\n");
      parts.push(`🧰 প্রস্তাবিত ফ্রি এআই টুলস:\n${toolsText}`);
    }

    // 4. Web Search Insights summary
    if (webResults.length > 0) {
      const webHeader = langMode === "bn" ? `🌐 লাইভ ইন্টারনেট সার্চ তথ্য:` : `🌐 Live Internet Search Insights:`;
      const webText = webResults
        .map((r) => `• ${r.title} (${r.source}): ${r.snippet}`)
        .join("\n");
      parts.push(`${webHeader}\n${webText}`);
    }

    return parts.join("\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n");
  }

  async function chat({ query, langMode = "both", useWebSearch = true, apiKey = "" }) {
    const cleanQ = (query || "").trim();
    // Strict Bangla Rule: if user explicitly asks to write/reply in Bangla, ALWAYS answer in Bangla!
    const effectiveLang = requestsBanglaOnly(cleanQ) ? "bn" : langMode;
    const localHits = searchLocalDatabases(cleanQ);
    const webResults = useWebSearch ? await fetchWebResults(cleanQ) : [];

    let answerText = "";
    let sourceBadge = webResults.length > 0
      ? "Knowledge DB + Live Internet Search"
      : "Marketing FAQ & Knowledge DB";

    if (apiKey && apiKey.trim().length > 10) {
      try {
        answerText = await callGeminiWithContext(apiKey.trim(), cleanQ, effectiveLang, localHits, webResults);
        sourceBadge = webResults.length > 0 ? "Gemini AI + Web Search + DB" : "Gemini AI + Knowledge DB";
      } catch (_) {
        answerText = formatLocalAnswer(cleanQ, effectiveLang, localHits, webResults);
      }
    } else {
      answerText = formatLocalAnswer(cleanQ, effectiveLang, localHits, webResults);
    }

    // Suggest related FAQs as clickable follow-ups
    const related = (window.ANWAR_FAQ_DB || [])
      .filter((f) => f.id !== localHits.faqMatches[0]?.item?.id)
      .slice(0, 3)
      .map((f) => ({
        label: effectiveLang === "bn" ? f.bnQuestion : f.question,
        value: effectiveLang === "bn" ? f.bnQuestion : f.question
      }));

    return {
      text: answerText,
      mode: effectiveLang === "bn" ? `${sourceBadge} • বাংলা মোড` : sourceBadge,
      webResults,
      related,
      lang: effectiveLang
    };
  }

  return { chat };
})();

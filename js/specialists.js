// ANWAR_AI_MARKETING — 6 Specialized 100% Free No-Key AI Agents
// 1. Writing Content Agent (Auto-Rotation)
// 2. Picture Making Agent (Live Free AI Image Generation + Canva 1-Click)
// 3. Research Paper Agent (Live Web Search + Structured Academic Paper)
// 4. Essay Making Agent (Bangla & English)
// 5. Note Making Agent (Cornell / Flashcards / Cheat Sheet)
// 6. Book Cover Making Agent (Live AI Cover Art + Blurb + Canva Book Cover 1-Click)

window.AnwarSpecialists = (function () {
  let localRotIndex = 0;
  const LOCAL_STYLES = [
    "Editorial Clarity Engine",
    "Direct-Response Persuasion Engine",
    "Academic Structure Engine",
    "Storytelling & Hook Engine"
  ];

  function detectBangla(lang, ...inputs) {
    const combined = inputs.filter(Boolean).join(" ");
    if (
      /\b(in bangla|write in bangla|bangla te|banglate|banglay|bangla only|in bengali|bangla lekho|bangla likho)\b/i.test(combined) ||
      /(বাংলায়|বাংলায়|বাংলাতে|বাংলা লিখ|বাংলা লেখ)/i.test(combined)
    ) {
      return "bn";
    }
    return lang || "both";
  }

  function langPromptRule(lang) {
    if (lang === "bn") return "Write the ENTIRE response strictly in natural, fluent Bangla (বাংলা).";
    if (lang === "en") return "Write the ENTIRE response in clear, publication-grade English.";
    return "Write in BOTH Bangla (বাংলা) and English with clearly separated sections.";
  }

  async function autoRotateWrite(system, prompt, fallbackBuilder) {
    try {
      const resp = await fetch("/api/ai-write", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ system, prompt })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.ok && data.text && data.text.length > 30) {
          return { text: data.text, engine: data.engine };
        }
      }
    } catch (_) {
      // Fall through cleanly to local auto-rotated engine
    }
    const styleName = LOCAL_STYLES[localRotIndex % LOCAL_STYLES.length];
    localRotIndex++;
    return {
      text: fallbackBuilder(styleName),
      engine: `Built-in Auto-Rotate (${styleName})`
    };
  }

  // 1. WRITING CONTENT AGENT
  async function writeContent({ topic, contentType, tone, lang }) {
    const t = (topic || "").trim() || "Digital Marketing Growth Strategies";
    const l = detectBangla(lang, topic);
    const system = `You are a Senior Bilingual Content Writer. ${langPromptRule(l)}`;
    const prompt = `Write a complete, engaging "${contentType}" about "${t}" in a "${tone}" tone. Include a strong headline, structured subheadings/bullets, practical takeaways, and a compelling closing CTA.`;

    return autoRotateWrite(system, prompt, (engineStyle) => {
      const bn = [
        `✍️ বাংলা কনটেন্ট (${contentType} | ${tone})`,
        `📌 শিরোনাম: ${t} — সম্পূর্ণ ও কার্যকর গাইড`,
        ``,
        `ভূমিকা:`,
        `বর্তমান সময়ে "${t}" সম্পর্কে সঠিক ধারণা ও বাস্তব কৌশল জানা অত্যন্ত জরুরি। সঠিক পরিকল্পনা না থাকলে সময় ও শ্রম দুটোই নষ্ট হয়।`,
        ``,
        `মূল ৩টি কার্যকর পয়েন্ট:`,
        `১. পরিষ্কার লক্ষ্য নির্ধারণ: শুরুতেই আপনার মূল উদ্দেশ্য ও টার্গেট অডিয়েন্স ঠিক করুন।`,
        `২. ধারাবাহিক ভ্যালু প্রদান: পাঠক বা ক্রেতার আসল সমস্যার সহজ সমাধান তুলে ধরুন।`,
        `৩. আধুনিক ফ্রি এআই টুলস ব্যবহার: সময় বাঁচাতে ও মান বাড়াতে স্মার্ট ডিজিটাল টুলস প্রয়োগ করুন।`,
        ``,
        `উপসংহার ও CTA:`,
        `আজই প্রথম পদক্ষেপ নিন! আপনার মতামত কমেন্টে জানান এবং প্রয়োজনীয়দের সাথে শেয়ার করুন।`
      ].join("\n");

      const en = [
        `✍️ ENGLISH CONTENT (${contentType} | ${tone} | ${engineStyle})`,
        `📌 Headline: Mastering ${t} — A Practical, High-Impact Guide`,
        ``,
        `Introduction:`,
        `In today's fast-moving landscape, understanding "${t}" gives you an immediate edge. Most people overcomplicate it—here is the clear, proven approach.`,
        ``,
        `3 Actionable Pillars:`,
        `1. Focus on Clarity First: Define one core outcome before taking action.`,
        `2. Lead With Real Value: Solve the audience's most urgent problem directly.`,
        `3. Measure & Improve Weekly: Track results, refine what works, and cut what doesn't.`,
        ``,
        `Conclusion & Next Step:`,
        `Start applying step #1 today—small consistent execution beats perfection every time.`
      ].join("\n");

      if (l === "bn") return bn;
      if (l === "en") return en;
      return `${bn}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${en}`;
    });
  }

  // 2. PICTURE MAKING AGENT (Live Free AI Image via Pollinations.ai — Zero Key, Zero Credits!)
  function buildPictureUrl({ prompt, style, mood, ratio }) {
    const dims = {
      "1:1": { w: 1024, h: 1024 },
      "16:9": { w: 1280, h: 720 },
      "9:16": { w: 720, h: 1280 },
      "4:5": { w: 896, h: 1120 },
      "2:3": { w: 800, h: 1200 }
    }[ratio] || { w: 1024, h: 1024 };

    const seed = Math.floor(Math.random() * 999999);
    const fullPrompt = `${prompt}, ${style} style, ${mood} lighting, ultra sharp, masterpiece quality, clean composition`;
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt)}?width=${dims.w}&height=${dims.h}&seed=${seed}&nologo=true`;
    return { url, fullPrompt, width: dims.w, height: dims.h, seed };
  }

  // 3. RESEARCH PAPER AGENT
  async function makeResearchPaper({ topic, level, citation, lang }) {
    const t = (topic || "").trim() || "Impact of Artificial Intelligence on Digital Marketing";
    const l = detectBangla(lang, topic);

    let webRefs = [];
    try {
      const r = await fetch(`/api/search?q=${encodeURIComponent(t + " research")}`);
      if (r.ok) {
        const d = await r.json();
        webRefs = Array.isArray(d.results) ? d.results : [];
      }
    } catch (_) {}

    const refsText = webRefs.length
      ? webRefs.map((w, i) => `[${i + 1}] ${w.title}. Retrieved from ${w.url}`).join("\n")
      : `[1] Kotler, P., & Keller, K. L. (2022). Marketing Management (16th ed.). Pearson.\n[2] Kahneman, D. (2011). Thinking, Fast and Slow. Farrar, Straus and Giroux.`;

    const system = `You are an Academic Research Paper Writer (${level}, ${citation} style). ${langPromptRule(l)}`;
    const prompt = `Write a structured academic research paper on "${t}" (${level} level, ${citation} citation style) with: Title, Abstract, Keywords, 1. Introduction, 2. Literature Review, 3. Research Methodology, 4. Findings & Analysis, 5. Conclusion & Future Scope, and References.\nWeb Sources:\n${refsText}`;

    return autoRotateWrite(system, prompt, () => {
      const bn = [
        `📄 বাংলা গবেষণা পত্র (Research Paper | ${level} | ${citation})`,
        `শিরোনাম: "${t}" — একটি বিশ্লেষণধর্মী গবেষণা`,
        ``,
        `সারসংক্ষেপ (Abstract):`,
        `এই গবেষণাপত্রে "${t}"-এর বর্তমান প্রভাব, চ্যালেঞ্জ এবং ভবিষ্যৎ সম্ভাবনা বিশ্লেষণ করা হয়েছে। আধুনিক তথ্য-প্রমাণ ও তাত্ত্বিক কাঠামোর আলোকে এর কার্যকর দিকগুলো তুলে ধরা হয়েছে।`,
        ``,
        `১. ভূমিকা (Introduction):`,
        `বর্তমান বিশ্বে ${t} একটি অত্যন্ত গুরুত্বপূর্ণ আলোচ্য বিষয়। দ্রুত পরিবর্তনশীল প্রযুক্তি ও বাজারব্যবস্থায় এর সঠিক প্রয়োগ অপরিহার্য।`,
        ``,
        `২. সাহিত্য পর্যালোচনা (Literature Review):`,
        `পূর্ববর্তী গবেষণাসমূহে দেখা গেছে যে ${t}-এর ক্ষেত্রে ডেটা-চালিত সিদ্ধান্ত এবং মানব-কেন্দ্রিক পরিকল্পনা সবচেয়ে বেশি সফলতা আনে।`,
        ``,
        `৩. গবেষণা পদ্ধতি (Methodology):`,
        `এই গবেষণায় গুণগত (Qualitative) ও মাধ্যমিক তথ্য বিশ্লেষণ (Secondary Data Analysis) পদ্ধতি অনুসরণ করা হয়েছে।`,
        ``,
        `৪. মূল ফলাফল ও আলোচনা (Findings & Analysis):`,
        `• দক্ষতা বৃদ্ধি: সঠিক কাঠামো অনুসরণ করলে কাজের গতি ও মান উভয়ই উল্লেখযোগ্যভাবে বাড়ে।\n• প্রধান চ্যালেঞ্জ: সচেতনতা ও দক্ষ প্রশিক্ষণের অভাব।`,
        ``,
        `৫. উপসংহার (Conclusion):`,
        `পরিশেষে বলা যায়, সঠিক নীতি ও নৈতিক প্রয়োগের মাধ্যমে ${t} থেকে দীর্ঘমেয়াদি ইতিবাচক ফলাফল অর্জন সম্ভব।`,
        ``,
        `তথ্যসূত্র (References — ${citation}):\n${refsText}`
      ].join("\n");

      const en = [
        `📄 ACADEMIC RESEARCH PAPER (${level} | ${citation})`,
        `Title: An Analytical Study of ${t}`,
        ``,
        `Abstract:`,
        `This paper examines the core drivers, practical implications, and emerging challenges of ${t}. Using structured secondary analysis, the study highlights actionable frameworks for measurable improvement.`,
        `Keywords: ${t}, Strategy, Innovation, Empirical Analysis`,
        ``,
        `1. Introduction:`,
        `${t} has emerged as a pivotal factor shaping modern decision-making and performance outcomes. Understanding its mechanisms is critical for both researchers and practitioners.`,
        ``,
        `2. Literature Review:`,
        `Prior scholarship emphasizes that integrating behavioral insights with structured analytical models consistently outperforms ad-hoc approaches in ${t}.`,
        ``,
        `3. Methodology:`,
        `This study utilizes a qualitative synthesis and comparative literature review methodology, cross-referencing contemporary industry and academic sources.`,
        ``,
        `4. Key Findings & Discussion:`,
        `• Finding 1: Structured frameworks reduce execution variance and improve measurable outcomes.\n• Finding 2: Accessibility of free digital tools lowers barriers to entry across emerging markets.`,
        ``,
        `5. Conclusion & Recommendations:`,
        `Organizations and learners adopting systematic, ethical practices in ${t} achieve sustainable long-term advantages. Future empirical studies should expand longitudinal metrics.`,
        ``,
        `References (${citation}):\n${refsText}`
      ].join("\n");

      if (l === "bn") return bn;
      if (l === "en") return en;
      return `${bn}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${en}`;
    });
  }

  // 4. ESSAY MAKING AGENT
  async function makeEssay({ topic, essayType, length, lang }) {
    const t = (topic || "").trim() || "The Role of Free AI Tools in Modern Education";
    const l = detectBangla(lang, topic);
    const system = `You are an Expert Essayist. ${langPromptRule(l)}`;
    const prompt = `Write a well-crafted ${length} ${essayType} essay on "${t}" with a captivating Hook Introduction, clear Thesis Statement, 3 structured Body Paragraphs, and a memorable Conclusion.`;

    return autoRotateWrite(system, prompt, () => {
      const bn = [
        `📝 বাংলা রচনা / প্রবন্ধ (${essayType} | ${length})`,
        `শিরোনাম: ${t}`,
        ``,
        `ভূমিকা:`,
        `আধুনিক যুগে "${t}" আমাদের দৈনন্দিন জীবন, শিক্ষা এবং কর্মক্ষেত্রে গভীর প্রভাব ফেলছে। এর সঠিক গুরুত্ব অনুধাবন করা সময়ের দাবি।`,
        ``,
        `মূল আলোচনা ১ — বর্তমান প্রেক্ষাপট:`,
        `প্রযুক্তি ও জ্ঞানের প্রসারের ফলে ${t} এখন আগের চেয়ে অনেক বেশি সহজলভ্য ও কার্যকর হয়ে উঠেছে।`,
        ``,
        `মূল আলোচনা ২ — ইতিবাচক প্রভাব ও সম্ভাবনা:`,
        `সঠিক দিকনির্দেশনায় ${t} ব্যবহার করলে সময় সাশ্রয় হয়, সৃজনশীলতা বাড়ে এবং নতুন কর্মসংস্থানের সুযোগ তৈরি হয়।`,
        ``,
        `মূল আলোচনা ৩ — চ্যালেঞ্জ ও করণীয়:`,
        `যেকোনো বড় পরিবর্তনের মতো এখানেও কিছু সীমাবদ্ধতা রয়েছে। সচেতনতা, নৈতিকতা এবং নিয়মিত অনুশীলনের মাধ্যমে এই বাধাগুলো অতিক্রম করা সম্ভব।`,
        ``,
        `উপসংহার:`,
        `সবশেষে বলা যায়, দায়িত্বশীল ও সৃজনশীল ব্যবহারের মাধ্যমে "${t}" আমাদের ভবিষ্যৎকে আরও সমৃদ্ধ ও উজ্জ্বল করে তুলবে।`
      ].join("\n");

      const en = [
        `📝 ${essayType.toUpperCase()} ESSAY (${length})`,
        `Title: ${t}`,
        ``,
        `Introduction:`,
        `Few topics spark as much meaningful transformation today as "${t}". As society evolves rapidly, understanding both its opportunities and responsibilities has become essential. This essay explores why ${t} matters, how it creates value, and how we can harness it wisely.`,
        ``,
        `Body Paragraph 1 — The Core Significance:`,
        `At its heart, ${t} empowers individuals to accomplish more with fewer resources. By breaking down traditional barriers, it opens doors to innovation and broader participation.`,
        ``,
        `Body Paragraph 2 — Real-World Impact:`,
        `Across classrooms, businesses, and everyday life, practical applications of ${t} demonstrate faster problem-solving, clearer communication, and measurable growth.`,
        ``,
        `Body Paragraph 3 — Navigating Challenges:`,
        `Despite its strengths, thoughtful governance and critical thinking remain vital. Balancing speed with accuracy and ethics ensures lasting positive outcomes.`,
        ``,
        `Conclusion:`,
        `Ultimately, "${t}" is not merely a passing trend—it is a foundational shift. Embracing it with curiosity, discipline, and integrity will shape a smarter future for all.`
      ].join("\n");

      if (l === "bn") return bn;
      if (l === "en") return en;
      return `${bn}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${en}`;
    });
  }

  // 5. NOTE MAKING AGENT
  async function makeNotes({ topic, format, lang }) {
    const t = (topic || "").trim() || "Neuromarketing & Consumer Psychology";
    const l = detectBangla(lang, topic);
    const system = `You are a Top Study Coach & Note-Making Specialist. ${langPromptRule(l)}`;
    const prompt = `Create crisp, exam-ready study notes in "${format}" format on: "${t}". Include Key Concepts, Definitions, Bullet Summaries, and 3 Quick Self-Test Flashcards.`;

    return autoRotateWrite(system, prompt, () => {
      const bn = [
        `📒 বাংলা স্টাডি নোটস (${format})`,
        `বিষয়: ${t}`,
        ``,
        `🔹 মূল সংজ্ঞা ও ধারণা (Key Concepts):`,
        `• ${t}: এটি এমন একটি কাঠামোবদ্ধ বিষয় যা বাস্তব সমস্যা সমাধানে সাহায্য করে।`,
        `• মূল লক্ষ্য: কম সময়ে সঠিক ও কার্যকর ফলাফল অর্জন।`,
        ``,
        `🔹 পরীক্ষার জন্য গুরুত্বপূর্ণ বুলেট পয়েন্ট:`,
        `✅ পয়েন্ট ১: মূল ভিত্তি ও সংজ্ঞা পরিষ্কারভাবে মনে রাখুন।`,
        `✅ পয়েন্ট ২: বাস্তব জীবনের অন্তত ২টি উদাহরণ যুক্ত করুন।`,
        `✅ পয়েন্ট ৩: সুবিধা ও সীমাবদ্ধতার তুলনা ছক আকারে লিখুন।`,
        ``,
        `🔹 দ্রুত রিভিশন ফ্ল্যাশকার্ড (Q&A):`,
        `• প্রশ্ন ১: ${t}-এর সবচেয়ে বড় সুবিধা কী? → উত্তর: দ্রুত, প্রমাণভিত্তিক ও কার্যকর সমাধান।`,
        `• প্রশ্ন ২: এটি কোথায় সবচেয়ে বেশি ব্যবহৃত হয়? → উত্তর: আধুনিক শিক্ষা, গবেষণা ও ব্যবসায়িক পরিকল্পনায়।`
      ].join("\n");

      const en = [
        `📒 SMART STUDY NOTES (${format})`,
        `Topic: ${t}`,
        ``,
        `🔹 Core Summary (TL;DR):`,
        `• ${t} centers on structured principles that turn theory into repeatable, real-world execution.`,
        ``,
        `🔹 High-Yield Key Points:`,
        `✅ Concept 1: Master the core definition and why it matters.`,
        `✅ Concept 2: Connect principles to 2 concrete real-world examples.`,
        `✅ Concept 3: Remember key formulas, frameworks, and common pitfalls.`,
        ``,
        `🔹 Quick Self-Test Flashcards:`,
        `• Q1: What is the primary goal of ${t}? → A: Achieving reliable, high-impact outcomes efficiently.`,
        `• Q2: How do you apply ${t} in practice? → A: Break it into clear steps, test, and refine.`,
        `• Q3: What is the #1 mistake beginners make? → A: Skipping the fundamentals.`
      ].join("\n");

      if (l === "bn") return bn;
      if (l === "en") return en;
      return `${bn}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${en}`;
    });
  }

  // 6. BOOK COVER MAKING AGENT (Live AI Book Cover Art + Back-Cover Blurb + 1-Click Canva!)
  function makeBookCover({ title, subtitle, author, genre, mood }) {
    const bt = (title || "").trim() || "The AI Marketing Mastery";
    const sub = (subtitle || "").trim() || "Neuromarketing & Growth Playbook";
    const auth = (author || "").trim() || "Anwar Hossain";
    const g = genre || "Business & Marketing";
    const m = mood || "luxury gold and deep navy";

    const pic = buildPictureUrl({
      prompt: `Bestselling professional book cover artwork background for a ${g} book titled "${bt}", clean artistic centerpiece, NO messy garbled text, dramatic bestseller editorial design`,
      style: "luxury bestseller book cover art",
      mood: m,
      ratio: "2:3"
    });

    const blurb = [
      `📕 BOOK COVER DESIGN BRIEF & BACK-COVER BLURB`,
      `Title: ${bt}`,
      `Subtitle: ${sub}`,
      `Author: ${auth} | Genre: ${g}`,
      ``,
      `🇬🇧 Back-Cover Blurb (English):`,
      `"${bt}" reveals the step-by-step playbook for mastering ${g.toLowerCase()} in the modern era. Packed with actionable strategies, psychological insights, and real-world templates, ${auth} gives readers a clear roadmap from zero to mastery.`,
      ``,
      `🇧🇩 ব্যাক-কভার পরিচিতি (বাংলা):`,
      `"${bt}" বইটিতে ${auth} অত্যন্ত সহজ ও বাস্তবসম্মত ভাষায় আধুনিক কৌশল, কার্যকর উদাহরণ এবং ধাপে ধাপে গাইডলাইন তুলে ধরেছেন — যা নতুন ও অভিজ্ঞ সবার জন্যই সমান উপযোগী।`,
      ``,
      `🎨 Canva Pro Tip: Click "Customize in Canva Book Covers ↗" below, upload your downloaded AI artwork, and place your crisp Title & Author typography on top!`
    ].join("\n");

    return { ...pic, title: bt, subtitle: sub, author: auth, blurb };
  }

  return {
    writeContent,
    buildPictureUrl,
    makeResearchPaper,
    makeEssay,
    makeNotes,
    makeBookCover
  };
})();

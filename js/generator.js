// ANWAR_AI_MARKETING — Bilingual Promo Text & Creative Prompt Engine (Bangla + English)

window.AnwarGenerator = (function () {
  const NEURO_HOOKS = {
    scarcity: {
      en: (p, off) => `⏳ LAST CHANCE: ${p} — ${off || "Limited stock available right now!"}`,
      bn: (p, off) => `⏳ শেষ সুযোগ! ${p} — ${off || "স্টক সীমিত, দেরি করলেই মিস করবেন!"}`
    },
    lossAversion: {
      en: (p) => `⚠️ Stop wasting time & money on average options — upgrade to ${p} today.`,
      bn: (p) => `⚠️ ভুল সিদ্ধান্তে সময় আর টাকা নষ্ট করা বন্ধ করুন — আজই বেছে নিন ${p}!`
    },
    socialProof: {
      en: (p) => `⭐ Why thousands of smart buyers are switching to ${p} this week:`,
      bn: (p) => `⭐ কেন হাজারো স্মার্ট ক্রেতা এখন ${p} বেছে নিচ্ছেন? জানুন আসল কারণ:`
    },
    anchoring: {
      en: (p, off) => `💎 Premium quality without the crazy price tag: Get ${p} (${off || "Special Launch Offer"})!`,
      bn: (p, off) => `💎 প্রিমিয়াম কোয়ালিটি এখন অবিশ্বাস্য সাশ্রয়ে! ${p} (${off || "স্পেশাল লঞ্চ অফার"})!`
    },
    curiosity: {
      en: (p) => `🔥 The #1 secret behind why ${p} sells out so fast (most people miss this)...`,
      bn: (p) => `🔥 ${p} কেন এত দ্রুত স্টক আউট হচ্ছে? ৯০% মানুষই এই গোপন সুবিধাটা জানেন না...`
    },
    authority: {
      en: (p) => `✅ Tested, trusted, and built for real results: Meet ${p}.`,
      bn: (p) => `✅ পরীক্ষিত, নির্ভরযোগ্য এবং শতভাগ কার্যকর সমাধান: পরিচিত হোন ${p}-এর সাথে।`
    }
  };

  const TONE_CLOSERS = {
    urgent: {
      en: "⚡ Act NOW before the offer closes tonight! Comment 'ORDER' or DM us immediately.",
      bn: "⚡ অফারটি আজই শেষ হতে পারে! এখনই 'ORDER' লিখে কমেন্ট করুন অথবা ইনবক্স করুন।"
    },
    luxury: {
      en: "✨ Elevate your standard today. Tap the link or message our concierge to reserve yours.",
      bn: "✨ আপনার স্ট্যান্ডার্ডকে নিয়ে যান নতুন উচ্চতায়। আজই রিজার্ভ করতে ইনবক্স করুন।"
    },
    friendly: {
      en: "💬 Have questions? Drop a message anytime — our friendly team is ready to help you order!",
      bn: "💬 যেকোনো প্রশ্ন থাকলে নির্দ্বিধায় ইনবক্স করুন — আমরা সবসময় আপনার পাশে আছি!"
    },
    bold: {
      en: "🚀 Ready to leave the competition behind? Click below and grab yours right now.",
      bn: "🚀 সবার চেয়ে এগিয়ে থাকতে চান? নিচের বাটনে ক্লিক করে এখনই আপনারটি বুঝে নিন!"
    },
    emotional: {
      en: "❤️ Because you and your loved ones deserve the very best. Order today with total peace of mind.",
      bn: "❤️ কারণ আপনি এবং আপনার প্রিয়জন সবসময় সেরাটাই ডিজার্ভ করেন। নিশ্চিন্তে আজই অর্ডার করুন।"
    }
  };

  function buildEnglishPromo(cfg) {
    const product = (cfg.product || "").trim() || "Your Product";
    const audience = (cfg.audience || "").trim() || "smart buyers";
    const benefit = (cfg.benefit || "").trim() || "faster results, unbeatable quality, and real everyday value";
    const offer = (cfg.offer || "").trim() || "Special Limited-Time Offer + Fast Delivery";
    const neuroKey = cfg.neuro || "scarcity";
    const toneKey = cfg.tone || "urgent";
    const framework = cfg.framework || "AIDA";
    const platform = cfg.platform || "Facebook / Instagram Ad";

    const hook = (NEURO_HOOKS[neuroKey] || NEURO_HOOKS.scarcity).en(product, offer);
    const cta = (TONE_CLOSERS[toneKey] || TONE_CLOSERS.urgent).en;

    let body = "";
    if (framework === "AIDA") {
      body = [
        `[ATTENTION]`,
        hook,
        ``,
        `[INTEREST]`,
        `Attention ${audience}! Tired of settling for products that promise big and underdeliver?`,
        ``,
        `[DESIRE]`,
        `With ${product}, you immediately unlock:`,
        `✅ ${benefit}`,
        `✅ Designed for maximum ease, speed, and reliability`,
        `✅ Backed by our customer-first satisfaction promise`,
        `🎁 Exclusive Offer: ${offer}`,
        ``,
        `[ACTION]`,
        cta
      ].join("\n");
    } else if (framework === "PAS") {
      body = [
        `[PROBLEM]`,
        `${hook}`,
        `If you're among ${audience}, you know how frustrating it is when nothing seems to deliver real value.`,
        ``,
        `[AGITATE]`,
        `Every day you wait means more wasted budget, extra stress, and falling behind while others move ahead effortlessly.`,
        ``,
        `[SOLUTION]`,
        `That's why we created ${product} — giving you ${benefit}.`,
        `🎁 Current Offer: ${offer}`,
        ``,
        `👉 ${cta}`
      ].join("\n");
    } else if (framework === "HSO") {
      body = [
        `[HOOK — 0:00 to 0:03]`,
        hook,
        ``,
        `[STORY — 0:04 to 0:20]`,
        `Most ${audience} used to struggle with the exact same problem—spending more and getting less. Then they switched to ${product}. Within days, they experienced ${benefit} without the usual headache.`,
        ``,
        `[OFFER — 0:21 to 0:30]`,
        `Right now, you can get ${product} with: ${offer}.`,
        cta
      ].join("\n");
    } else {
      // FAB
      body = [
        hook,
        ``,
        `🔹 FEATURE: Built specifically for ${audience} with premium craftsmanship.`,
        `🔹 ADVANTAGE: Outperforms ordinary alternatives in speed, durability, and ease of use.`,
        `🔹 BENEFIT: You get ${benefit} — saving time, money, and effort every single day.`,
        ``,
        `🎁 Special Deal: ${offer}`,
        cta
      ].join("\n");
    }

    const hashtags = `#${product.replace(/[^a-zA-Z0-9]/g, "")} #AIMarketing #Neuromarketing #BestOffer #ShopNow`;
    const headlines = [
      `1. ${hook}`,
      `2. How ${audience} Are Getting ${benefit} With ${product}`,
      `3. Don't Miss Out: ${product} — ${offer}`
    ].join("\n");

    return `=== ENGLISH PROMO (${platform} | ${framework}) ===\n\n${body}\n\n${hashtags}\n\n--- A/B Test Headline Ideas ---\n${headlines}`;
  }

  function buildBanglaPromo(cfg) {
    const product = (cfg.product || "").trim() || "আপনার পণ্য";
    const audience = (cfg.audience || "").trim() || "স্মার্ট ক্রেতাদের";
    const benefit = (cfg.benefit || "").trim() || "সেরা কোয়ালিটি, সময় ও টাকার সাশ্রয় এবং শতভাগ নিশ্চয়তা";
    const offer = (cfg.offer || "").trim() || "সীমিত সময়ের স্পেশাল ডিসকাউন্ট + দ্রুত হোম ডেলিভারি";
    const neuroKey = cfg.neuro || "scarcity";
    const toneKey = cfg.tone || "urgent";
    const framework = cfg.framework || "AIDA";
    const platform = cfg.platform || "Facebook / Instagram Ad";

    const hook = (NEURO_HOOKS[neuroKey] || NEURO_HOOKS.scarcity).bn(product, offer);
    const cta = (TONE_CLOSERS[toneKey] || TONE_CLOSERS.urgent).bn;

    let body = "";
    if (framework === "AIDA") {
      body = [
        `[দৃষ্টি আকর্ষণ — Attention]`,
        hook,
        ``,
        `[আগ্রহ তৈরি — Interest]`,
        `${audience} জন্য সুখবর! সাধারণ মানের পণ্যে টাকা নষ্ট করে কি আপনি ক্লান্ত?`,
        ``,
        `[চাহিদা তৈরি — Desire]`,
        `${product} ব্যবহার করলে আপনি পাচ্ছেন:`,
        `✅ ${benefit}`,
        `✅ ব্যবহারে দারুণ সহজ, আধুনিক ও দীর্ঘস্থায়ী`,
        `✅ শতভাগ কাস্টমার স্যাটিসফ্যাকশন গ্যারান্টি`,
        `🎁 আজকের স্পেশাল অফার: ${offer}`,
        ``,
        `[অ্যাকশন — Action]`,
        cta
      ].join("\n");
    } else if (framework === "PAS") {
      body = [
        `[সমস্যা — Problem]`,
        hook,
        `${audience} অনেকেই ভালো মানের সঠিক সমাধান না পেয়ে বারবার হতাশ হচ্ছেন।`,
        ``,
        `[ক্ষতির দিক — Agitate]`,
        `সঠিক সময়ে সঠিক সিদ্ধান্ত না নিলে শুধু টাকাই নয়, আপনার মূল্যবান সময় ও মানসিক শান্তিও নষ্ট হচ্ছে।`,
        ``,
        `[সমাধান — Solution]`,
        `তাই আপনার জন্য নিয়ে এলাম ${product} — যা নিশ্চিত করবে ${benefit}।`,
        `🎁 বিশেষ অফার: ${offer}`,
        ``,
        `👉 ${cta}`
      ].join("\n");
    } else if (framework === "HSO") {
      body = [
        `[হুক — প্রথম ৩ সেকেন্ড]`,
        hook,
        ``,
        `[গল্প — Story]`,
        `একসময় ${audience} অনেকেই একই সমস্যায় ভুগতেন। কিন্তু ${product} ব্যবহার করার পর থেকেই তাদের অভিজ্ঞতা পুরোপুরি বদলে গেছে — এখন তারা পাচ্ছেন ${benefit}!`,
        ``,
        `[অফার — Offer]`,
        `আজই অর্ডার করলে পাচ্ছেন: ${offer}।`,
        cta
      ].join("\n");
    } else {
      // FAB
      body = [
        hook,
        ``,
        `🔹 ফিচার (Feature): ${audience} কথা ভেবে আধুনিক প্রযুক্তিতে তৈরি।`,
        `🔹 সুবিধা (Advantage): বাজারের সাধারণ পণ্যের চেয়ে অনেক বেশি কার্যকর ও টেকসই।`,
        `🔹 বাস্তব লাভ (Benefit): আপনি পাবেন ${benefit} — কোনো ঝামেলা ছাড়াই।`,
        ``,
        `🎁 স্পেশাল ডিল: ${offer}`,
        cta
      ].join("\n");
    }

    const hashtags = `#AnwarAIMarketing #BanglaMarketing #SpecialOffer #OnlineShoppingBD #BestDeal`;
    const headlines = [
      `১. ${hook}`,
      `২. ${audience} সেরা পছন্দ এখন ${product} — জানুন কেন!`,
      `৩. সুযোগ হাতছাড়া করবেন না: ${product} (${offer})`
    ].join("\n");

    return `=== বাংলা প্রমো টেক্সট (${platform} | ${framework}) ===\n\n${body}\n\n${hashtags}\n\n--- A/B টেস্ট হেডলাইন আইডিয়া ---\n${headlines}`;
  }

  // Auto-detect if user explicitly requested Bangla inside any input field
  function resolveLang(selectedLang, ...fields) {
    const combined = fields.filter(Boolean).join(" ");
    const askedBangla =
      /\b(in bangla|write in bangla|bangla te|banglate|banglay|bangla only|in bengali|bangla lekho|bangla likho)\b/i.test(combined) ||
      /(বাংলায়|বাংলায়|বাংলাতে|বাংলা লিখ|বাংলা লেখ)/i.test(combined);
    if (askedBangla) return "bn";
    return selectedLang || "both";
  }

  function generatePromo(cfg) {
    const lang = resolveLang(cfg.language, cfg.product, cfg.audience, cfg.benefit, cfg.offer);
    if (lang === "en") return buildEnglishPromo(cfg);
    if (lang === "bn") return buildBanglaPromo(cfg);
    return `${buildBanglaPromo(cfg)}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${buildEnglishPromo(cfg)}`;
  }

  // Creative Studio: Image Prompt Builder
  function generateImagePrompt({ subject, style, mood, ratio, headline }) {
    const s = subject.trim() || "luxury skincare bottle on natural stone";
    const textPart = headline && headline.trim()
      ? `, featuring crisp bold commercial typography reading "${headline.trim()}"`
      : ", clean negative space on the left for ad headline text";

    return [
      `🎯 READY-TO-USE AI IMAGE PROMPT (Use in Ideogram, Leonardo.ai, Bing Designer, or Recraft):`,
      ``,
      `Ultra-detailed ${style} marketing advertisement of ${s}, ${mood} atmosphere, professional studio rim lighting, sharp focus, high conversion commercial photography, subtle depth of field, vibrant color grading, 8k resolution${textPart} --ar ${ratio}`,
      ``,
      `💡 PRO TIPS FOR HIGH CTR:`,
      `• Neuromarketing Color Rule: Add a contrasting accent color for your CTA badge in Canva.`,
      `• Visual Hierarchy: Keep the main product 40–60% of the frame so mobile scrollers recognize it in 0.5s.`,
      `• Bangla Text Tip: Generate the clean image without text in Leonardo/Bing, then add crisp Bangla text in Canva using 'Hind Siliguri Bold'.`
    ].join("\n");
  }

  // Creative Studio: Audio / Voiceover & Jingle Generator
  function generateAudioScript({ product, offer, duration, lang }) {
    const p = product.trim() || "Anwar AI Marketing";
    const o = offer.trim() || "50% Off Today Only";
    const sec = duration || "30s";

    const enScript = `[VOICEOVER SCRIPT — ${sec} | Energetic & Persuasive]\n` +
      `(0:00-0:04) Stop scrolling! Still paying too much and getting too little?\n` +
      `(0:05-0:15) Meet ${p} — designed to give you faster results and effortless quality every single day.\n` +
      `(0:16-0:24) Right now, grab our exclusive offer: ${o}.\n` +
      `(0:25-${sec}) Don't wait until it's gone—tap the link below and order ${p} right now!`;

    const bnScript = `[বাংলা ভয়েসওভার স্ক্রিপ্ট — ${sec} | প্রাণবন্ত ও আকর্ষণীয়]\n` +
      `(০:০০-০:০৪) এক সেকেন্ড থামুন! এখনো কি সাধারণ মানের পণ্যে টাকা নষ্ট করছেন?\n` +
      `(০:০৫-০:১৫) পরিচিত হোন ${p}-এর সাথে — যা আপনাকে দেবে সেরা কোয়ালিটি আর শতভাগ নিশ্চয়তা।\n` +
      `(০:১৬-০:২৪) আজই অর্ডার করলে পাচ্ছেন দারুণ অফার: ${o}।\n` +
      `(০:২৫-${sec}) স্টক শেষ হওয়ার আগেই নিচের বাটনে ক্লিক করে এখনই অর্ডার করুন!`;

    const jinglePrompt = `\n\n🎵 SUNO AI JINGLE PROMPT (Paste into suno.com):\n` +
      `Style: Upbeat modern commercial pop jingle, catchy clap beat, bright synth, 122 BPM, energetic vocals.\n` +
      `Lyrics: "${p}, makes your day bright! Quality and value, always feels right! ${o} — grab it today!"`;

    const speechText = lang === "bn"
      ? `এক সেকেন্ড থামুন! পরিচিত হোন ${p} এর সাথে। আজই অর্ডার করলে পাচ্ছেন ${o}। স্টক শেষ হওয়ার আগেই এখনই অর্ডার করুন!`
      : `Stop scrolling! Meet ${p}, designed to give you faster results every single day. Grab our exclusive offer: ${o}. Tap the link below and order right now!`;

    const fullText = lang === "bn"
      ? `${bnScript}${jinglePrompt}`
      : lang === "en"
        ? `${enScript}${jinglePrompt}`
        : `${bnScript}\n\n━━━━━━━━━━━━━━━━━━━━━━\n\n${enScript}${jinglePrompt}`;

    return { fullText, speechText };
  }

  // Creative Studio: Video Storyboard & AI Video Prompt Generator
  function generateVideoBlueprint({ product, goal, style, duration }) {
    const p = product.trim() || "Smart Fitness Watch";
    const g = goal.trim() || "Drive instant website/inbox orders";
    const st = style || "Fast-Paced TikTok/Reels Ad";

    return [
      `🎬 AI VIDEO PRODUCTION BLUEPRINT (${st} | ${duration})`,
      `Goal: ${g}`,
      ``,
      `SCENE 1 (0:00–0:03) — SCROLL-STOPPER HOOK (Pattern Interrupt)`,
      `• Visual: Extreme close-up of ${p} with dramatic lighting reveal + bold on-screen caption.`,
      `• AI Video Prompt (Kling / Hailuo / Runway): "Cinematic macro slow-motion push-in shot of ${p} emerging from soft mist with golden rim light, ultra-sharp commercial look, 4k"`,
      ``,
      `SCENE 2 (0:03–0:10) — PAIN POINT & AGITATION`,
      `• Visual: Quick cut showing the everyday frustration your customer faces without ${p}.`,
      `• Editing Tip: Add a subtle 'whoosh' SFX in CapCut + red highlight word in captions.`,
      ``,
      `SCENE 3 (0:10–0:22) — PRODUCT DEMO & SOCIAL PROOF`,
      `• Visual: Happy customer using ${p} smoothly + floating 5-star review overlay.`,
      `• AI Video Prompt: "Lifestyle handheld shot of smiling person effortlessly using ${p} in a bright modern room, warm sunlight, authentic UGC ad style"`,
      ``,
      `SCENE 4 (0:22–END) — URGENCY OFFER & CTA`,
      `• Visual: Product hero shot + Offer badge + Animated arrow pointing to 'Order Now / Inbox'.`,
      `• Retention Pro Tip: Change camera angle or B-roll every 2.5 seconds to keep watch time above 65%.`
    ].join("\n");
  }

  // Dedicated Facebook Content Generator (Bangla + English)
  function generateFacebookContent({ topic, type, lang, neuro }) {
    const t = (topic || "").trim() || "Digital Marketing & AI Tools";
    const ct = type || "Viral Facebook Post";
    const l = resolveLang(lang, topic);
    const n = neuro || "curiosity";

    const hookMap = {
      curiosity: {
        en: `🔥 Most people are doing "${t}" completely wrong — here's the simple shift that changes everything:`,
        bn: `🔥 ৯০% মানুষ "${t}" নিয়ে এই ১টি বড় ভুল করছেন — আজই জানুন সঠিক উপায়:`
      },
      lossAversion: {
        en: `⚠️ Stop losing time & money on "${t}"! Avoid these 3 costly mistakes right now:`,
        bn: `⚠️ "${t}"-এ সময় আর টাকা নষ্ট করা বন্ধ করুন! এই ৩টি ভুল এড়িয়ে চলুন:`
      },
      socialProof: {
        en: `⭐ Why thousands of smart people are switching to this "${t}" method in 2026:`,
        bn: `⭐ কেন হাজারো মানুষ এখন "${t}"-এর এই নতুন পদ্ধতি অনুসরণ করছেন:`
      },
      scarcity: {
        en: `⏳ Quick heads-up on "${t}" — save this post before your competitors do!`,
        bn: `⏳ "${t}" নিয়ে দারুণ আপডেট — পোস্টটি এখনই সেভ করে রাখুন, পরে কাজে লাগবে!`
      }
    };

    const hk = hookMap[n] || hookMap.curiosity;

    const bnOut = [
      `=== 📘 বাংলা ফেসবুক কনটেন্ট (${ct}) ===`,
      ``,
      hk.bn,
      ``,
      ct.includes("Reels")
        ? `🎬 রিলস স্ক্রিপ্ট (৩০ সেকেন্ড):\n• (০-৩ সেকেন্ড হুক): ক্যামেরার দিকে তাকিয়ে বলুন — "${t} নিয়ে একটা গোপন টিপস জানেন কি?"\n• (৪-১৮ সেকেন্ড ভ্যালু): ৩টি সহজ পয়েন্টে সমাধান দেখান (প্রতি ২.৫ সেকেন্ডে শট কাটুন + CapCut বাংলা ক্যাপশন দিন)।\n• (১৯-৩০ সেকেন্ড CTA): "পুরো গাইড বা অফার পেতে কমেন্টে 'YES' লিখুন এবং পেজটি ফলো করুন!"`
        : ct.includes("Carousel")
          ? `🖼️ ৫-স্লাইড ফেসবুক ক্যারোসেল প্ল্যান:\n• স্লাইড ১ (কভার): বড় বোল্ড বাংলা ফন্টে (Hind Siliguri) — "${t}: যা আপনার জানা জরুরি!"\n• স্লাইড ২: আসল সমস্যা কী?\n• স্লাইড ৩: স্মার্ট সমাধান ও প্রমাণ\n• স্লাইড ৪: ফ্রি এআই/অ্যাকশন টিপস\n• স্লাইড ৫ (CTA): "শেয়ার করুন ও বিস্তারিত জানতে ইনবক্স করুন!"`
          : `✅ ১. সঠিক পরিকল্পনা দিয়ে শুরু করুন যাতে প্রথম দিন থেকেই ফলাফল পাওয়া যায়।\n✅ ২. ক্রেতার মস্তিষ্ক ও আবেগ বুঝে (নিউরোমার্কেটিং) কনটেন্ট সাজান।\n✅ ৩. ফ্রি এআই টুলস ব্যবহার করে সময় বাঁচান ও কোয়ালিটি বাড়ান।`,
      ``,
      `💬 এনগেজমেন্ট CTA: আপনার মতামত কী? কমেন্টে 'READY' লিখুন অথবা পেজে ইনবক্স করুন! 👇`,
      `#FacebookMarketing #BanglaContent #AnwarAIMarketing #ViralPost`
    ].join("\n");

    const enOut = [
      `=== 📘 ENGLISH FACEBOOK CONTENT (${ct}) ===`,
      ``,
      hk.en,
      ``,
      ct.includes("Reels")
        ? `🎬 30s Facebook Reels Script:\n• (0:00–0:03 Hook): Pattern-interrupt close-up + bold text: "Stop scrolling if you care about ${t}!"\n• (0:04–0:18 Value): Share 3 punchy actionable steps with fast B-roll cuts every 2.5 seconds.\n• (0:19–0:30 CTA): "Comment 'GUIDE' below and follow for daily pro tips!"`
        : ct.includes("Carousel")
          ? `🖼️ 5-Slide Facebook Carousel Plan:\n• Slide 1 (Hook Cover): Bold contrast headline on "${t}"\n• Slide 2: The Hidden Mistake costing people results\n• Slide 3: The Proven Framework / Solution\n• Slide 4: Real-World Example & Proof\n• Slide 5 (CTA): Save, Share & Message Us!`
          : `✅ Step 1: Focus on one clear outcome instead of overwhelming your audience.\n✅ Step 2: Lead with a Neuromarketing hook in the first 2 lines.\n✅ Step 3: Pair clean visuals with a single frictionless CTA.`,
      ``,
      `💬 Engagement CTA: Drop "YES" in the comments if you want Part 2 — and share this with a friend! 👇`,
      `#FacebookContent #AIMarketing #Neuromarketing #SocialMediaGrowth`
    ].join("\n");

    const tipFooter = `\n\n⏰ PRO FB POSTING TIP: Post between 7:00 PM – 10:00 PM local time, reply to every comment within 15 minutes to boost organic reach, and pin your offer link in the first comment.`;

    if (l === "bn") return bnOut + tipFooter;
    if (l === "en") return enOut + tipFooter;
    return `${bnOut}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${enOut}${tipFooter}`;
  }

  // Dedicated YouTube Content Generator (Bangla + English)
  function generateYouTubeContent({ topic, format, lang }) {
    const t = (topic || "").trim() || "AI Marketing Strategy";
    const fmt = format || "Full YouTube Video (5–10 min)";
    const l = resolveLang(lang, topic);
    const isShort = fmt.toLowerCase().includes("short");

    const bnOut = [
      `=== ▶️ বাংলা ইউটিউব কনটেন্ট প্যাক (${fmt}) ===`,
      ``,
      `🔥 হাই-CTR বাংলা টাইটেল আইডিয়া:`,
      `১. ${t} শিখুন মাত্র ১০ মিনিটে — সম্পূর্ণ গাইড (২০২৬)!`,
      `২. ${t}-এ এই ১টি ভুল করলে সব পরিশ্রম বৃথা! (বাস্তব প্রমাণসহ)`,
      `৩. ফ্রি এআই দিয়ে ${t} করার সহজ উপায় — নতুনদের জন্য সেরা ভিডিও`,
      ``,
      `🖼️ থাম্বনেইল আইডিয়া (High CTR):`,
      `• ছবি: আপনার এক্সপ্রেসিভ ফেস + বাম পাশে উজ্জ্বল কনট্রাস্ট ব্যাকগ্রাউন্ড`,
      `• থাম্বনেইল টেক্সট (সর্বোচ্চ ৩-৪ শব্দ): "১০০% কার্যকর!" বা "বড় ভুল বন্ধ করুন!"`,
      ``,
      isShort
        ? `🎬 ইউটিউব শর্টস স্ক্রিপ্ট (৬০ সেকেন্ড):\n• (০-৩ সেকেন্ড): "আপনি কি ${t} নিয়ে ঝামেলায় আছেন? তাহলে এই ৬০ সেকেন্ড আপনার জীবন বদলে দেবে!"\n• (৪-৪৫ সেকেন্ড): ৩টি দ্রুত, কাজের টিপস দিন (স্ক্রিনে বড় ক্যাপশন রাখুন)।\n• (৪৬-৬০ সেকেন্ড): "এরকম আরও ভিডিও পেতে এখনই চ্যানেলটি Subscribe করুন!"`
        : `🎬 সম্পূর্ণ ভিডিও স্ক্রিপ্ট আউটলাইন:\n• (০:০০–০:৩০ হুক): দর্শকের মূল সমস্যা বলুন এবং ভিডিওর শেষে কী শিখবে তার প্রমিস দিন।\n• (০:৩০–২:০০ কনটেক্সট): কেন সাধারণ পদ্ধতি কাজ করে না।\n• (২:০০–৬:৩০ মূল ৩টি ধাপ): স্ক্রিন-শেয়ার বা লাইভ উদাহরণসহ ${t} দেখান।\n• (৬:৩০–৮:০০ বোনাস + CTA): ফ্রি এআই টুল টিপস + Subscribe ও কমেন্ট করার আহ্বান।`,
      ``,
      `🏷️ বাংলা SEO ট্যাগস: ${t}, বাংলা টিউটোরিয়াল, AI Marketing Bangla, Digital Marketing BD, Anwar AI Marketing`
    ].join("\n");

    const enOut = [
      `=== ▶️ ENGLISH YOUTUBE CONTENT PACK (${fmt}) ===`,
      ``,
      `🔥 High-CTR YouTube Title Ideas:`,
      `1. How to Master ${t} in 2026 (Step-by-Step Pro Guide)`,
      `2. Stop Making This #1 Mistake With ${t} (Do This Instead)`,
      `3. Complete Free AI Workflow for ${t} — Beginner to Pro`,
      ``,
      `🖼️ Thumbnail Visual & AI Prompt (Use in Ideogram / Leonardo):`,
      `• Overlay Text (3 Words Max): "DO THIS NOW" or "3X RESULTS"`,
      `• AI Prompt: "High-contrast YouTube thumbnail background for ${t}, dramatic rim lighting, glowing neon accents, clean space on right for surprised creator face, 16:9 ultra sharp"`,
      ``,
      isShort
        ? `🎬 YouTube Shorts Script (60s Viral Loop):\n• (0:00–0:03 Hook): "Here is the fastest way to win at ${t}..."\n• (0:04–0:48 Value): Rapid 3-step breakdown with pattern interrupts every 3 seconds.\n• (0:49–0:60 Loop CTA): "Subscribe so you don't miss tomorrow's AI tool drop!"`
        : `🎬 Full Video Script Blueprint:\n• (0:00–0:20 Hook): Confirm the title promise immediately (no long channel intro!).\n• (0:20–1:30 Agitate & Proof): Show the before/after transformation.\n• (1:30–6:00 3 Core Pillars): Walk through ${t} step-by-step with visual B-roll.\n• (6:00–End CTA): Pitch your next related video (increases session watch time) + Subscribe.`,
      ``,
      `📝 SEO Description Snippet:\nIn this video, you'll learn the exact step-by-step system for ${t} using neuromarketing psychology and free AI tools. Subscribe for weekly marketing blueprints!\n\n🏷️ Tags: ${t}, AI Marketing, YouTube Growth, Neuromarketing, Free AI Tools`
    ].join("\n");

    if (l === "bn") return bnOut;
    if (l === "en") return enOut;
    return `${bnOut}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${enOut}`;
  }

  // Dedicated Product Marketing Kit Generator (Bangla + English)
  function generateProductMarketing({ name, category, offer, usp, lang }) {
    const p = (name || "").trim() || "Premium Organic Honey";
    const cat = category || "Physical / E-Commerce";
    const off = (offer || "").trim() || "৳1,190 (Regular ৳1,650) + Free Delivery on 2-Pack";
    const u = (usp || "").trim() || "100% pure, lab-tested quality with fast home delivery";
    const l = resolveLang(lang, name, offer, usp);

    const bnOut = [
      `=== 🛍️ বাংলা প্রোডাক্ট মার্কেটিং প্ল্যান (${cat}) ===`,
      `পণ্য: ${p}`,
      ``,
      `১. পজিশনিং ও FAB ফর্মুলা:`,
      `• ফিচার: ${u}`,
      `• আসল লাভ (Benefit): ঝামেলামুক্ত ব্যবহার, সময় ও টাকা সাশ্রয় এবং শতভাগ অরিজিনাল পণ্যের নিশ্চয়তা।`,
      ``,
      `২. নিউরোমার্কেটিং প্রাইসিং ও কম্বো স্ট্র্যাটেজি (AOV +35%):`,
      `• প্যাকেজ ১ (সিঙ্গেল): ১টি ${p} — স্ট্যান্ডার্ড মূল্য`,
      `• প্যাকেজ ২ (সবচেয়ে জনপ্রিয় — হাইলাইট করুন): ২টি কম্বো + ফ্রি হোম ডেলিভারি!`,
      `• অফার হুক: ${off}`,
      ``,
      `৩. রেডি ফেসবুক/ইনস্টাগ্রাম সেলস কপি (বাংলা):`,
      `⚠️ সাধারণ মানের নকল পণ্যে টাকা নষ্ট করা বন্ধ করুন!\n` +
      `হাজারো সন্তুষ্ট ক্রেতার পছন্দের ${p} এখন পাচ্ছেন ${u}।\n` +
      `🎁 আজকের স্পেশাল অফার: ${off}\n` +
      `✅ ডেলিভারি ম্যানের সামনে চেক করে ক্যাশ অন ডেলিভারিতে নেওয়ার সুবিধা।\n` +
      `👉 অর্ডার করতে এখনই 'ORDER' লিখে কমেন্ট বা ইনবক্স করুন!`,
      ``,
      `৪. আনবক্সিং রিলস হুক (প্রথম ৩ সেকেন্ড):`,
      `"এই ১টি ${p} ব্যবহার করার পর আপনি আর কখনো সাধারণ পণ্য কিনবেন না — দেখুন কেন!"`
    ].join("\n");

    const enOut = [
      `=== 🛍️ ENGLISH PRODUCT MARKETING KIT (${cat}) ===`,
      `Product: ${p}`,
      ``,
      `1. 4Ps Positioning & FAB Breakdown:`,
      `• Unique Selling Point: ${u}`,
      `• Buyer Transformation: Solves the everyday frustration faster, cleaner, and with zero risk.`,
      ``,
      `2. Neuromarketing Price Anchoring & Bundle Ladder:`,
      `• Single Unit (Anchor): Regular Price`,
      `• BEST VALUE 2-Pack (Highlight with badge): Extra Discount + Free Delivery (lifts AOV by 30%+)`,
      `• Active Offer: ${off}`,
      ``,
      `3. Ready Direct-Response Product Ad Copy:`,
      `⚠️ Stop wasting money on low-quality alternatives — upgrade to ${p}!\n` +
      `✅ ${u}\n` +
      `🎁 Limited Offer: ${off}\n` +
      `🛡️ Backed by our 100% inspection & satisfaction guarantee.\n` +
      `👉 Tap 'Shop Now' or message us to claim yours before stock runs out!`,
      ``,
      `4. High-Converting Product Visuals Checklist:`,
      `• Shoot 1 daylight unboxing clip + 1 before/after demo + pin 3 real customer photo reviews in the first comment.`
    ].join("\n");

    if (l === "bn") return bnOut;
    if (l === "en") return enOut;
    return `${bnOut}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${enOut}`;
  }

  // Dedicated Service Marketing Kit Generator (Bangla + English)
  function generateServiceMarketing({ name, type, client, proof, lang }) {
    const s = (name || "").trim() || "AI Digital Marketing Consultancy";
    const st = type || "Agency / Consulting / Freelance";
    const cl = (client || "").trim() || "Business owners & startups";
    const pr = (proof || "").trim() || "Proven results, transparent reporting & free 15-min audit";
    const l = resolveLang(lang, name, client, proof);

    const bnOut = [
      `=== 🤝 বাংলা সার্ভিস মার্কেটিং প্ল্যান (${st}) ===`,
      `সার্ভিস: ${s} | টার্গেট ক্লায়েন্ট: ${cl}`,
      ``,
      `১. সার্ভিস মার্কেটিংয়ের অতিরিক্ত ৩P (People, Process, Physical Evidence):`,
      `• People: দ্রুত রিপ্লাই ও এক্সপার্ট কনসালটেশন (বিশ্বাসই আপনার মূল পুঁজি)।`,
      `• Process: সহজ ৩-ধাপে সার্ভিস (ফ্রি কল → কাস্টম প্ল্যান → দ্রুত ডেলিভারি)।`,
      `• Physical Evidence: ক্লায়েন্ট রেজাল্ট স্ক্রিনশট, কেস স্টাডি ও রিভিউ দেখান।`,
      ``,
      `২. লিড-জেনারেশন হুক (Reciprocity + Authority):`,
      `• ফ্রি ভ্যালু অফার: "${cl}-এর জন্য সম্পূর্ণ ফ্রি ১৫ মিনিটের অডিট/কনসালটেশন!"`,
      `• প্রমাণ ও গ্যারান্টি: ${pr}`,
      ``,
      `৩. রেডি সার্ভিস প্রমো ও ক্লায়েন্ট আউটরিচ মেসেজ (বাংলা):`,
      `🚀 ${cl} হিসেবে কি আপনার গ্রোথ থমকে আছে?\n` +
      `আমাদের প্রো ${s} আপনাকে দেবে:\n` +
      `✅ ${pr}\n` +
      `✅ প্রতিটি ধাপে স্বচ্ছ রিপোর্ট ও ডেডিকেটেড সাপোর্ট\n` +
      `👉 ফ্রি কনসালটেশন বুক করতে আজই 'AUDIT' লিখে ইনবক্স বা হোয়াটসঅ্যাপ করুন!`
    ].join("\n");

    const enOut = [
      `=== 🤝 ENGLISH SERVICE MARKETING KIT (${st}) ===`,
      `Service: ${s} | Ideal Client: ${cl}`,
      ``,
      `1. Extended 7Ps Service Trust Blueprint:`,
      `• People: Show real experts & founder authority videos (clients buy trust before contracts).`,
      `• Process: Present a clear 3-Step Roadmap (Audit → Execution → Measurable ROI).`,
      `• Physical Evidence: Showcase case studies, before/after metrics, and verified testimonials.`,
      ``,
      `2. High-Converting Lead Magnet & Reciprocity Angle:`,
      `• Lead Magnet: Offer a Free 15-Min Strategy Audit or Custom Roadmap to eliminate buyer skepticism.`,
      `• Authority Proof: ${pr}`,
      ``,
      `3. Ready Lead-Gen Ad & Outreach Pitch:`,
      `🚀 Attention ${cl} — ready to get predictable results without trial-and-error?\n` +
      `Our ${s} delivers:\n` +
      `✅ ${pr}\n` +
      `✅ Done-for-you execution with transparent milestones\n` +
      `👉 Reply "CALL" or tap below to claim your Free Strategy Audit this week (limited slots)!`
    ].join("\n");

    if (l === "bn") return bnOut;
    if (l === "en") return enOut;
    return `${bnOut}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${enOut}`;
  }

  // Strict Pure Plain Text Sanitizer (removes markdown/HTML/decorative symbols)
  function toPureText(str) {
    return String(str || "")
      .replace(/<[^>]+>/g, "")
      .replace(/[*#`_~>]/g, "")
      .replace(/[━═=]{3,}/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  // Dedicated Instagram Content Making Logic (100% Pure Text Output)
  function generateInstagramPureText({ topic, audience, format, offer, lang }) {
    const t = (topic || "").trim();
    const aud = (audience || "").trim() || "smart followers";
    const fmt = format || "Instagram Post Caption";
    const off = (offer || "").trim() || "DM us today for our special offer";
    const l = resolveLang(lang, topic, audience, offer);

    if (!t) {
      return l === "bn"
        ? "অনুগ্রহ করে প্রথমে আপনার পণ্য, বিষয় বা নিশ লিখুন, তারপর জেনারেট বাটনে ক্লিক করুন।"
        : "Please enter your product, topic, or niche first, then click Generate.";
    }

    const cleanTag = t.replace(/[^a-zA-Z0-9]/g, "").slice(0, 24) || "InstagramGrowth";

    let bn = "";
    if (fmt === "Instagram Reels Script (30s)") {
      bn = [
        `ইনস্টাগ্রাম রিলস স্ক্রিপ্ট (৩০ সেকেন্ড) - ${t}`,
        ``,
        `০ থেকে ৩ সেকেন্ড (হুক):`,
        `এক সেকেন্ড থামুন। আপনি যদি ${aud} হয়ে থাকেন, তবে ${t} সম্পর্কে এই জরুরি বিষয়টি আপনার অবশ্যই জানা উচিত।`,
        ``,
        `৪ থেকে ২০ সেকেন্ড (মূল অংশ):`,
        `অনেকেই ভুল পদ্ধতিতে সময় আর টাকা নষ্ট করছেন। অথচ সঠিক উপায়ে ${t} ব্যবহার করলে আপনি খুব সহজেই সেরা ফলাফল পেতে পারেন।`,
        ``,
        `২১ থেকে ৩০ সেকেন্ড (অফার ও কল টু অ্যাকশন):`,
        `আজকের বিশেষ সুবিধা: ${off}। এখনই কমেন্টে YES লিখুন অথবা প্রোফাইলের লিংকে ক্লিক করুন এবং পেজটি ফলো করে রাখুন।`,
        ``,
        `হ্যাশট্যাগ: #${cleanTag} #InstagramReels #BanglaMarketing #TrendingNow`
      ].join("\n");
    } else if (fmt === "Instagram Carousel (5 Slides)") {
      bn = [
        `ইনস্টাগ্রাম ৫-স্লাইড ক্যারোসেল প্ল্যান - ${t}`,
        ``,
        `স্লাইড ১ (কভার): ${t} নিয়ে যে ভুলগুলো আপনার অগ্রগতি থামিয়ে দিচ্ছে`,
        `স্লাইড ২ (সমস্যা): কেন ${aud} সাধারণ উপায়ে কাঙ্ক্ষিত ফল পাচ্ছেন না`,
        `স্লাইড ৩ (সমাধান): ${t}-এর সবচেয়ে কার্যকর ও সহজ কৌশল`,
        `স্লাইড ৪ (প্রমাণ ও সুবিধা): সময় বাঁচিয়ে দ্রুত বাস্তব ফলাফল পাওয়ার ধাপ`,
        `স্লাইড ৫ (অফার ও CTA): ${off}। পোস্টটি সেভ করুন এবং বিস্তারিত জানতে ইনবক্স করুন।`,
        ``,
        `ক্যাপশন: আপনার বন্ধুদের সাথে শেয়ার করুন এবং আজই শুরু করুন। #${cleanTag} #InstagramCarousel #BanglaTips`
      ].join("\n");
    } else if (fmt === "Instagram Story Sequence (4 Frames)") {
      bn = [
        `ইনস্টাগ্রাম ৪-ফ্রেম স্টোরি সিকোয়েন্স - ${t}`,
        ``,
        `স্টোরি ১ (পোল): ${t} নিয়ে কি আপনি সেরা সমাধান খুঁজছেন? (হ্যাঁ / অবশ্যই)`,
        `স্টোরি ২ (ভ্যালু): ${aud}-এর জন্য সবচেয়ে সহজ ও পরীক্ষিত উপায় এখন হাতের নাগালে।`,
        `স্টোরি ৩ (অফার): আজকের স্পেশাল অফার: ${off}।`,
        `স্টোরি ৪ (ডাইরেক্ট CTA): এখনই DM বাটনে ক্লিক করে ORDER লিখুন।`
      ].join("\n");
    } else {
      bn = [
        `ইনস্টাগ্রাম পোস্ট ক্যাপশন - ${t}`,
        ``,
        `${aud}-এর জন্য দারুণ সুখবর। সাধারণ মানের বিকল্পে সময় ও টাকা নষ্ট করা বন্ধ করুন।`,
        ``,
        `${t} আপনাকে দেবে সহজ ব্যবহার, নির্ভরযোগ্য মান এবং বাস্তব ফলাফল।`,
        `বিশেষ অফার: ${off}।`,
        ``,
        `পোস্টটি সেভ করে রাখুন এবং অর্ডার বা বিস্তারিত জানতে এখনই আমাদের DM করুন।`,
        ``,
        `#${cleanTag} #InstagramMarketing #BanglaContent #SpecialOffer`
      ].join("\n");
    }

    let en = "";
    if (fmt === "Instagram Reels Script (30s)") {
      en = [
        `Instagram Reels Script (30 Seconds) - ${t}`,
        ``,
        `0:00 to 0:03 (Hook):`,
        `Stop scrolling. If you are among ${aud}, this one insight about ${t} will save you hours and budget.`,
        ``,
        `0:04 to 0:20 (Value and Proof):`,
        `Most people stick to outdated methods and see slow results. When you apply ${t} the right way, you get faster outcomes with far less effort.`,
        ``,
        `0:21 to 0:30 (Offer and Call to Action):`,
        `Current offer: ${off}. Comment YES below or tap the link in bio right now, and follow for daily strategies.`,
        ``,
        `Hashtags: #${cleanTag} #InstagramReels #MarketingTips #GrowthStrategy`
      ].join("\n");
    } else if (fmt === "Instagram Carousel (5 Slides)") {
      en = [
        `Instagram 5-Slide Carousel Plan - ${t}`,
        ``,
        `Slide 1 (Hook Cover): Stop making these common mistakes with ${t}`,
        `Slide 2 (The Problem): Why ${aud} struggle to get consistent results`,
        `Slide 3 (The Shift): The proven framework behind ${t}`,
        `Slide 4 (Action Steps): How to apply this in 3 simple steps today`,
        `Slide 5 (Offer and CTA): ${off}. Save this post and DM us to get started.`,
        ``,
        `Caption: Save this carousel for later and share it with someone who needs it today. #${cleanTag} #InstagramCarousel #DigitalMarketing`
      ].join("\n");
    } else if (fmt === "Instagram Story Sequence (4 Frames)") {
      en = [
        `Instagram 4-Frame Story Sequence - ${t}`,
        ``,
        `Story 1 (Poll Sticker): Looking for a smarter way to win with ${t}? (Yes / Tell Me More)`,
        `Story 2 (Pain to Solution): Built specifically for ${aud} who want fast, reliable results.`,
        `Story 3 (Offer Reveal): ${off}.`,
        `Story 4 (Direct CTA): Reply READY to this story or tap the link sticker now.`
      ].join("\n");
    } else {
      en = [
        `Instagram Post Caption - ${t}`,
        ``,
        `Attention ${aud}. Stop settling for average options when ${t} makes the entire process faster and simpler.`,
        ``,
        `With ${t}, you get dependable quality, clear everyday value, and real results without the usual guesswork.`,
        `Special Offer: ${off}.`,
        ``,
        `Save this post for reference and send us a DM right now to claim your spot.`,
        ``,
        `#${cleanTag} #InstagramGrowth #ContentMarketing #DirectResponse`
      ].join("\n");
    }

    if (l === "bn") return toPureText(bn);
    if (l === "en") return toPureText(en);
    return toPureText(`${bn}\n\n---\n\n${en}`);
  }

  // Dedicated Any Promotional Content Making Logic (100% Pure Text Output)
  function generateAnyPromoPureText({ name, channel, audience, offer, benefit, lang }) {
    const p = (name || "").trim();
    const ch = channel || "All-Purpose Promotional Copy";
    const aud = (audience || "").trim() || "valued customers";
    const off = (offer || "").trim() || "Limited-Time Special Discount";
    const ben = (benefit || "").trim() || "top quality, fast service, and guaranteed satisfaction";
    const l = resolveLang(lang, name, audience, offer, benefit);

    if (!p) {
      return l === "bn"
        ? "অনুগ্রহ করে আপনার ব্যবসা, পণ্য, সার্ভিস বা ইভেন্টের নাম লিখুন, তারপর জেনারেট বাটনে ক্লিক করুন।"
        : "Please enter your business, product, service, or event name first, then click Generate.";
    }

    let bn = "";
    if (ch === "SMS / WhatsApp Broadcast") {
      bn = [
        `এসএমএস / হোয়াটসঅ্যাপ প্রমোশনাল মেসেজ:`,
        `আসসালামু আলাইকুম। ${aud}-এর জন্য দারুণ সুখবর! ${p}-এ এখন চলছে ${off}। পাচ্ছেন ${ben}। অফারটি সীমিত সময়ের জন্য। এখনই অর্ডার বা বুকিং করতে এই নম্বরে রিপ্লাই দিন।`
      ].join("\n");
    } else if (ch === "Print Flyer / Banner / Leaflet") {
      bn = [
        `ফ্লায়ার / ব্যানার / লিফলেট টেক্সট:`,
        `শিরোনাম: ${p} - ${off}`,
        `উপ-শিরোনাম: ${aud}-এর জন্য সেরা ও নির্ভরযোগ্য সমাধান`,
        ``,
        `আমাদের বিশেষত্ব:`,
        `- ${ben}`,
        `- সহজ অর্ডার ও দ্রুত ডেলিভারি সুবিধা`,
        `- শতভাগ মানের নিশ্চয়তা`,
        ``,
        `যোগাযোগ ও অর্ডার: আজই কল করুন অথবা আমাদের শোরুম / পেজে যোগাযোগ করুন।`
      ].join("\n");
    } else if (ch === "Radio / Mic Announcement Script") {
      bn = [
        `রেডিও / মাইক অ্যানাউন্সমেন্ট স্ক্রিপ্ট (৩০ সেকেন্ড):`,
        `শুনছেন কি? ${aud}-এর জন্য চলে এলো দারুণ সুযোগ। এখন ${p} নিয়ে এসেছে অবিশ্বাস্য অফার: ${off}। আপনি পাচ্ছেন ${ben}। দেরি না করে আজই চলে আসুন অথবা যোগাযোগ করুন। মনে রাখবেন, ${p}, সেরা মানের বিশ্বস্ত নাম।`
      ].join("\n");
    } else if (ch === "Website / App Push Notification") {
      bn = [
        `পুশ নোটিফিকেশন:`,
        `শিরোনাম: ${p} - ${off}`,
        `বার্তা: ${ben}। সীমিত সময়ের অফার শেষ হওয়ার আগেই এখনই দেখুন।`
      ].join("\n");
    } else {
      bn = [
        `প্রমোশনাল কনটেন্ট (${ch}) - ${p}`,
        ``,
        `${aud}-এর জন্য বিশেষ ঘোষণা। আপনি যদি সত্যিকারের ভালো মান ও নিশ্চয়তা খুঁজে থাকেন, তবে ${p} আপনার জন্য সেরা পছন্দ।`,
        ``,
        `কেন বেছে নেবেন ${p}:`,
        `- ${ben}`,
        `- আজকের বিশেষ অফার: ${off}`,
        `- দ্রুত সাপোর্ট ও সম্পূর্ণ ঝুঁকিমুক্ত সেবা`,
        ``,
        `সুযোগ শেষ হওয়ার আগেই আজই যোগাযোগ করুন এবং আপনার অর্ডার নিশ্চিত করুন।`
      ].join("\n");
    }

    let en = "";
    if (ch === "SMS / WhatsApp Broadcast") {
      en = [
        `SMS / WhatsApp Promotional Message:`,
        `Hello! Exclusive news for ${aud}: ${p} is now offering ${off}. Enjoy ${ben}. Limited time only. Reply YES right now to claim your offer.`
      ].join("\n");
    } else if (ch === "Print Flyer / Banner / Leaflet") {
      en = [
        `Flyer / Banner / Leaflet Copy:`,
        `Headline: ${p} - ${off}`,
        `Subheadline: Trusted by ${aud} for quality and value`,
        ``,
        `Key Highlights:`,
        `- ${ben}`,
        `- Fast, convenient service and easy ordering`,
        `- 100% customer satisfaction commitment`,
        ``,
        `Call to Action: Visit us or contact us today before this offer expires.`
      ].join("\n");
    } else if (ch === "Radio / Mic Announcement Script") {
      en = [
        `Radio / Audio Announcement Script (30 Seconds):`,
        `Attention ${aud}! Ready for something better? Introducing ${p}, now available with ${off}. Experience ${ben} without the high price tag. Do not wait until this limited deal ends. Visit or call today and discover why everyone is choosing ${p}.`
      ].join("\n");
    } else if (ch === "Website / App Push Notification") {
      en = [
        `Push Notification:`,
        `Title: ${p} - ${off}`,
        `Body: Get ${ben}. Tap now before this limited-time offer closes.`
      ].join("\n");
    } else {
      en = [
        `Promotional Content (${ch}) - ${p}`,
        ``,
        `Special announcement for ${aud}. If you want dependable quality without wasting time or budget, ${p} is built for you.`,
        ``,
        `Why choose ${p}:`,
        `- ${ben}`,
        `- Active Promotion: ${off}`,
        `- Fast response and reliable customer support`,
        ``,
        `Act today while this promotion is still open. Contact us or place your order right now.`
      ].join("\n");
    }

    if (l === "bn") return toPureText(bn);
    if (l === "en") return toPureText(en);
    return toPureText(`${bn}\n\n---\n\n${en}`);
  }

  return {
    generatePromo,
    generateImagePrompt,
    generateAudioScript,
    generateVideoBlueprint,
    generateFacebookContent,
    generateYouTubeContent,
    generateProductMarketing,
    generateServiceMarketing,
    generateInstagramPureText,
    generateAnyPromoPureText
  };
})();

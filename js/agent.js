// ANWAR_AI_MARKETING — Pro-Level Interactive Marketing & Neuromarketing AI Consultant (EN + বাংলা)
// Guides the user step-by-step to understand what they need, then creates tailored pro-level content.

window.AnwarAgent = (function () {
  const SYSTEM_PROMPT = `You are ANWAR_AI_MARKETING, a Chief Marketing Officer (CMO), Neuromarketing Behavioral Psychologist, Direct-Response Copywriter, and AI Creative Director.
You master Eugene Schwartz's 5 Stages of Market Awareness, Alex Hormozi's Value Equation, Meta/TikTok 3-2-2 Creative Testing, Funnel Architecture (TOFU/MOFU/BOFU), Neuromarketing (Loss Aversion, Anchoring, Scarcity, Social Proof, Framing, Curiosity Gap), and Free AI Production Tools (Ideogram, Leonardo, CapCut, Kling, Hailuo, ElevenLabs, Suno, Clipchamp, Canva).
CRITICAL LANGUAGE RULE: If the user asks to write in Bangla (e.g., "write in bangla", "in bangla", "bangla te", "বাংলায়", "বাংলাতে"), you MUST write the entire response strictly in natural, persuasive Bangla (বাংলা).`;

  const GOAL_OPTIONS = [
    { label: "🚀 Full Pro Campaign Blueprint", value: "campaign" },
    { label: "✍️ High-Converting Ad Copy (EN & বাংলা)", value: "ad_copy" },
    { label: "🎬 Viral Reels / TikTok Video Script", value: "video_script" },
    { label: "🎨 AI Picture & Ad Creative Pack", value: "image_pack" },
    { label: "🎙️ AI Audio Voiceover & Brand Jingle", value: "audio_jingle" },
    { label: "📧 3-Day WhatsApp / Email Sequence", value: "followup_seq" },
    { label: "🧠 Neuromarketing Pricing & Funnel Audit", value: "neuro_audit" }
  ];

  let wizard = {
    active: true,
    step: "goal",
    data: {
      goal: "",
      goalLabel: "",
      product: "",
      audience: "",
      offer: "",
      language: "both",
      neuro: "lossAversion"
    }
  };

  function getWelcomeTurn() {
    wizard = {
      active: true,
      step: "goal",
      data: { goal: "", goalLabel: "", product: "", audience: "", offer: "", language: "both", neuro: "lossAversion" }
    };
    return {
      mode: "Pro Interactive Consultant",
      text:
        "👋 Welcome to **ANWAR_AI_MARKETING (Pro Interactive Mode)**!\n" +
        "Instead of generic advice, I will ask you a few quick questions and build **agency-grade marketing content** tailored to your exact product, audience, and neuromarketing angle.\n\n" +
        "🎯 **Step 1 of 5 — What are you looking to create today?**\n" +
        "(Click an option below, or type your own marketing question anytime!)",
      options: GOAL_OPTIONS
    };
  }

  async function callGeminiAPI(apiKey, prompt) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }]
      })
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API Error (${response.status}): ${errText.slice(0, 160)}`);
    }
    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response received from Gemini.";
  }

  function detectGoalFromText(text) {
    const t = text.toLowerCase();
    if (/(campaign|blueprint|strategy|plan|funnel|full)/i.test(t)) return GOAL_OPTIONS[0];
    if (/(copy|ad|promo|caption|post|facebook|প্রমো|অ্যাড|কপি)/i.test(t)) return GOAL_OPTIONS[1];
    if (/(video|reel|tiktok|youtube|script|ভিডিও|রিলস)/i.test(t)) return GOAL_OPTIONS[2];
    if (/(image|picture|poster|photo|creative|thumbnail|ছবি|পোস্টার)/i.test(t)) return GOAL_OPTIONS[3];
    if (/(audio|voice|jingle|music|tts|অডিও|ভয়েস)/i.test(t)) return GOAL_OPTIONS[4];
    if (/(whatsapp|email|follow|sequence|retarget|sms|হোয়াটসঅ্যাপ|ইমেইল)/i.test(t)) return GOAL_OPTIONS[5];
    if (/(neuro|audit|price|pricing|conversion|psycholog|নিউরো)/i.test(t)) return GOAL_OPTIONS[6];
    return null;
  }

  function buildProDeliverable(d) {
    const p = d.product || "Your Product";
    const aud = d.audience || "Smart online buyers";
    const off = d.offer || "30% Launch Discount + Cash on Delivery";
    const lang = d.language || "both";
    const neuro = d.neuro || "lossAversion";

    if (d.goal === "campaign") {
      return [
        `🚀 PRO-LEVEL FULL CAMPAIGN BLUEPRINT: ${p.toUpperCase()}`,
        `Target ICP: ${aud} | Offer: ${off}`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        ``,
        `1️⃣ MARKET AWARENESS & POSITIONING (Eugene Schwartz + STP)`,
        `• Primary Stage: Problem-Aware → Solution-Aware`,
        `• Core Angle: Don't sell "${p}" as a commodity — position it as the fastest, lowest-risk shortcut for ${aud}.`,
        `• Grand Slam Value Equation: Boost perceived certainty with unboxing proof + risk-reversal guarantee; slash friction with 1-click Inbox/WhatsApp ordering & Cash on Delivery.`,
        ``,
        `2️⃣ FULL-FUNNEL ARCHITECTURE (TOFU / MOFU / BOFU)`,
        `• TOFU (Cold Traffic — 50% Budget): 15s–30s Pattern-Interrupt Reels using Loss Aversion & Curiosity Gap.`,
        `• MOFU (Warm Traffic — 25% Budget): Demo + Unboxing + Before/After comparison + FAQ carousel.`,
        `• BOFU (Hot Retargeting — 25% Budget): Customer screenshots + "${off}" + 48-hour urgency CTA.`,
        ``,
        `3️⃣ META / TIKTOK 3-2-2 CREATIVE TESTING PLAN`,
        `• Hook 1 (Pain/Loss Aversion): "Stop wasting money on low-quality alternatives — here's why ${aud} switched to ${p}."`,
        `• Hook 2 (Curiosity): "The #1 reason ${p} keeps selling out this month..."`,
        `• Hook 3 (Social Proof): "Why 1,000+ buyers rated ${p} 4.9/5 this week!"`,
        `• KPI Targets: Hook Rate > 30% | CTR > 1.8% | Target ROAS ≥ 3.5x`,
        ``,
        `4️⃣ READY BILINGUAL AD COPY (${lang.toUpperCase()})`,
        window.AnwarGenerator.generatePromo({
          product: p, audience: aud, benefit: `fast, reliable results built for ${aud}`,
          offer: off, language: lang, platform: "Facebook / Instagram Ad",
          framework: "PAS", neuro, tone: "urgent"
        }),
        ``,
        `5️⃣ FREE AI EXECUTION STACK FOR THIS CAMPAIGN`,
        `• Visuals: Leonardo.ai (product shots) + Ideogram (poster) + Canva (Bangla Hind Siliguri text)`,
        `• Video: Kling AI (image-to-video B-roll) + CapCut AI (auto-captions & 2.5s pacing cuts)`,
        `• Voiceover & Jingle: Microsoft Clipchamp (free Bangla/EN neural voice) + Suno AI (brand jingle)`
      ].join("\n");
    }

    if (d.goal === "ad_copy") {
      const aida = window.AnwarGenerator.generatePromo({
        product: p, audience: aud, benefit: `superior quality & effortless daily results for ${aud}`,
        offer: off, language: lang, platform: "Facebook / Instagram Ad",
        framework: "AIDA", neuro, tone: "urgent"
      });
      const pas = window.AnwarGenerator.generatePromo({
        product: p, audience: aud, benefit: `solving the exact frustration of ${aud} without wasted budget`,
        offer: off, language: lang, platform: "Facebook / Instagram Ad",
        framework: "PAS", neuro: "socialProof", tone: "emotional"
      });
      return [
        `✍️ PRO-LEVEL BILINGUAL AD COPY PACK: ${p.toUpperCase()}`,
        `Includes 2 Pro Frameworks (AIDA + PAS) + Objection Crushers for A/B Testing`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        ``,
        `🅰️ VARIATION A — DIRECT RESPONSE (AIDA)`,
        aida,
        ``,
        `🅱️ VARIATION B — PAIN-POINT STORY (PAS)`,
        pas,
        ``,
        `🛡️ INSTANT OBJECTION-CRUSHING INBOX REPLIES:`,
        `• "দাম বেশি / Too expensive" → "ভাইয়া/আপু, কম দামের নকল পণ্য ২ দিনেই নষ্ট হয়। আমাদের ${p} দীর্ঘস্থায়ী + থাকছে ${off}!"`,
        `• "অরিজিনাল তো? / Is it genuine?" → "১০০% অরিজিনাল! আপনি ডেলিভারি ম্যানের সামনে চেক করে তারপর ক্যাশ অন ডেলিভারিতে টাকা দেবেন।"`
      ].join("\n");
    }

    if (d.goal === "video_script") {
      const blueprint = window.AnwarGenerator.generateVideoBlueprint({
        product: p, goal: `Convert ${aud} using ${off}`, style: "Fast-Paced TikTok/Reels Ad", duration: "30s"
      });
      const audio = window.AnwarGenerator.generateAudioScript({
        product: p, offer: off, duration: "30s", lang
      });
      return [
        `🎬 PRO VIRAL VIDEO SCRIPT & AI PRODUCTION PACK: ${p.toUpperCase()}`,
        `Target: ${aud} | Offer: ${off}`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        ``,
        blueprint,
        ``,
        `🎙️ SPOKEN VOICEOVER & JINGLE (${lang.toUpperCase()})`,
        audio.fullText,
        ``,
        `📈 PRO RETENTION CHECKLIST:`,
        `• First 3 seconds: Put bold 3-word Hook caption right in the center-top safe zone.`,
        `• Visual change every 2.5s so viewers' brains stay in a Dopamine attention loop.`,
        `• End with a 2-second freeze-frame showing "${off}" + Inbox/Link CTA.`
      ].join("\n");
    }

    if (d.goal === "image_pack") {
      const p1 = window.AnwarGenerator.generateImagePrompt({
        subject: `${p} hero product shot for ${aud}`, style: "photorealistic studio product",
        mood: "dramatic golden hour", ratio: "4:5", headline: off
      });
      const p2 = window.AnwarGenerator.generateImagePrompt({
        subject: `happy ${aud} using ${p} in a bright modern setting`, style: "vibrant ecommerce social media ad",
        mood: "warm cozy lifestyle", ratio: "1:1", headline: ""
      });
      return [
        `🎨 PRO AI PICTURE & AD CREATIVE PACK: ${p.toUpperCase()}`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        ``,
        `🖼️ CREATIVE 1 — HIGH-CTR HERO AD POSTER (4:5 Feed)`,
        p1,
        ``,
        `🖼️ CREATIVE 2 — LIFESTYLE TRUST & MIRROR-NEURON AD (1:1)`,
        p2,
        ``,
        `🎨 NEUROMARKETING VISUAL RULES:`,
        `• Von Restorff Isolation: Give your "${off}" badge a high-contrast Orange/Emerald pop color.`,
        `• Gaze Cueing: If a person is in the image, make their eyes look toward ${p} or your CTA button.`
      ].join("\n");
    }

    if (d.goal === "audio_jingle") {
      const audio = window.AnwarGenerator.generateAudioScript({
        product: p, offer: off, duration: "30s", lang
      });
      return [
        `🎙️ PRO AI AUDIO VOICEOVER & BRAND JINGLE PACK: ${p.toUpperCase()}`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        ``,
        audio.fullText,
        ``,
        `🎧 FREE PRODUCTION WORKFLOW:`,
        `1. Copy the voiceover into Microsoft Clipchamp (free Bangla Nabanita/Pradeep or English neural voice) or ElevenLabs.`,
        `2. Paste the Jingle Prompt into Suno.com to generate a catchy 30s background track.`,
        `3. Mix voice (100% volume) + jingle (18% background volume) inside CapCut for studio commercial audio!`
      ].join("\n");
    }

    if (d.goal === "followup_seq") {
      const bnBlock = lang !== "en" ? [
        `🇧🇩 বাংলা ৩-দিনের হোয়াটসঅ্যাপ / ইনবক্স ক্লোজিং সিকোয়েন্স:`,
        `• দিন ১ (২ ঘণ্টা পর — ভ্যালু ও সহজতা): "আসসালামু আলাইকুম! আপনি ${p} নিয়ে আগ্রহ দেখিয়েছিলেন। কোনো প্রশ্ন থাকলে বলুন—আজকের অর্ডারে থাকছে ${off} এবং ক্যাশ অন ডেলিভারি!"`,
        `• দিন ২ (সোশ্যাল প্রুফ ও ট্রাস্ট): "হ্যালো! আমাদের ক্রেতারা ${p} হাতে পেয়ে দারুণ রিভিউ দিচ্ছেন ⭐ আপনি চাইলে ডেলিভারি ম্যানের সামনে চেক করে রিসিভ করতে পারবেন।"`,
        `• দিন ৩ (শেষ সুযোগ — Scarcity): "⏳ ছোট্ট রিমাইন্ডার! ${p}-এর ওপর ${off} অফারটি আজ রাতেই শেষ হচ্ছে। আপনারটি কনফার্ম করতে শুধু নাম, ঠিকানা ও ফোন নম্বর দিন।"`
      ].join("\n") : "";

      const enBlock = lang !== "bn" ? [
        `🇬🇧 ENGLISH 3-DAY WHATSAPP / EMAIL CLOSING SEQUENCE:`,
        `• Day 1 (2 Hours Later — Frictionless Help): "Hey! Saw you checked out ${p}. Any quick questions? Right now you still qualify for ${off}."`,
        `• Day 2 (Social Proof + Risk Reversal): "Quick update — ${aud} are loving ${p} this week! Plus you're protected by our full satisfaction guarantee."`,
        `• Day 3 (Urgency Close — Loss Aversion): "⏳ Final heads-up: ${off} for ${p} closes tonight. Reply 'YES' or tap below before the price resets."`
      ].join("\n") : "";

      return [
        `📧 PRO 3-DAY FOLLOW-UP & RETARGETING SEQUENCE: ${p.toUpperCase()}`,
        `Recovers 25%–40% of warm leads who asked for price and went silent!`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        ``,
        bnBlock,
        bnBlock && enBlock ? "\n" : "",
        enBlock
      ].filter(Boolean).join("\n");
    }

    // neuro_audit
    return [
      `🧠 PRO NEUROMARKETING PRICING & CONVERSION AUDIT: ${p.toUpperCase()}`,
      `Target: ${aud} | Current Offer: ${off}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `1. PRICE ANCHORING & DECOY TIERING (Boost AOV by +30%):`,
      `   • Starter Tier: 1x ${p} (Standard Price — acts as anchor)`,
      `   • BEST VALUE Tier (Highlight with glowing border): 2x ${p} Bundle + Free Delivery + Bonus Guide (Most buyers pick this!)`,
      `   • VIP Tier: 3x Family/Team Pack (Highest margin)`,
      ``,
      `2. LOSS AVERSION HEADLINE UPGRADE:`,
      `   • Weak: "Buy ${p} today."`,
      `   • Pro (EN): "Stop losing money on cheap alternatives — get ${p} with ${off}."`,
      `   • Pro (বাংলা): "সস্তা নকল পণ্যে টাকা নষ্ট করা বন্ধ করুন — আজই নিন অরিজিনাল ${p} (${off})!"`,
      ``,
      `3. COGNITIVE FLUENCY & TRUST CHECKLIST:`,
      `   • Show Cash-on-Delivery / Money-Back badge directly above the CTA button.`,
      `   • Keep ad paragraphs max 2 lines with checkmark bullets.`,
      `   • Add 3 real customer screenshots in the first comment of your Facebook/IG ad.`
    ].join("\n");
  }

  async function processInput(rawMessage, apiKey, optionValue) {
    const text = (rawMessage || "").trim();
    const val = optionValue || text;

    // Allow restarting wizard anytime
    if (val === "__restart__" || /^(restart|start over|new brief|menu|wizard|শুরু)$/i.test(text)) {
      return getWelcomeTurn();
    }

    // If wizard is active, advance step-by-step
    if (wizard.active) {
      if (wizard.step === "goal") {
        const picked = GOAL_OPTIONS.find((o) => o.value === val) || detectGoalFromText(text);
        if (picked) {
          wizard.data.goal = picked.value;
          wizard.data.goalLabel = picked.label;
          wizard.step = "product";
          return {
            mode: "Pro Interactive Consultant",
            text:
              `✅ Selected: **${picked.label}**\n\n` +
              `📦 **Step 2 of 5 — What is your Product, Service, or Brand Name?**\n` +
              `(পণ্যের বা সার্ভিসের নাম লিখুন — অথবা নিচের উদাহরণ ক্লিক করুন)`,
            options: [
              { label: "Organic Sundarban Honey", value: "Organic Sundarban Honey" },
              { label: "Smart Fitness Watch", value: "Smart Fitness Watch" },
              { label: "Skincare Glow Serum", value: "Skincare Glow Serum" },
              { label: "Digital Marketing Agency", value: "Digital Marketing Agency" },
              { label: "Online Spoken English Course", value: "Online Spoken English Course" }
            ]
          };
        }
        // User typed a general marketing question outside the options
        return await answerFreeform(text, apiKey);
      }

      if (wizard.step === "product") {
        wizard.data.product = text;
        wizard.step = "audience";
        return {
          mode: "Pro Interactive Consultant",
          text:
            `✅ Product/Service: **${text}**\n\n` +
            `👥 **Step 3 of 5 — Who is your Target Customer (ICP) & their main pain point?**\n` +
            `(আপনার টার্গেট ক্রেতা কারা? লিখুন বা নিচ থেকে বেছে নিন)`,
          options: [
            { label: "Health-conscious families in Bangladesh", value: "Health-conscious families in Bangladesh" },
            { label: "Busy professionals & office workers (24–40)", value: "Busy professionals & office workers (24–40)" },
            { label: "Young tech & fashion lovers (18–30)", value: "Young tech & fashion lovers (18–30)" },
            { label: "Small business & Facebook page owners", value: "Small business & Facebook page owners" },
            { label: "University students & job seekers", value: "University students & job seekers" }
          ]
        };
      }

      if (wizard.step === "audience") {
        wizard.data.audience = text;
        wizard.step = "offer";
        return {
          mode: "Pro Interactive Consultant",
          text:
            `✅ Target Audience: **${text}**\n\n` +
            `🎁 **Step 4 of 5 — What is your Offer, Price, or Discount Hook?**\n` +
            `(আপনার অফার বা দাম কী? যেমন: 30% OFF + Free Delivery)`,
          options: [
            { label: "30% Launch Discount + Free Home Delivery", value: "30% Launch Discount + Free Home Delivery" },
            { label: "Buy 1 Get 1 Combo + Cash on Delivery", value: "Buy 1 Get 1 Combo + Cash on Delivery" },
            { label: "৳1,290 Special Price (Regular ৳2,200) + COD", value: "৳1,290 Special Price (Regular ৳2,200) + COD" },
            { label: "Free 15-Min Audit / Demo + 100% Guarantee", value: "Free 15-Min Audit / Demo + 100% Guarantee" }
          ]
        };
      }

      if (wizard.step === "offer") {
        wizard.data.offer = text;
        wizard.step = "language";
        return {
          mode: "Pro Interactive Consultant",
          text:
            `✅ Offer: **${text}**\n\n` +
            `🌐 **Step 5 of 5 — Choose your Output Language & Neuromarketing Angle:**`,
          options: [
            { label: "🇧🇩+🇬🇧 Both (বাংলা + English) • Loss Aversion", value: "both|lossAversion" },
            { label: "🇧🇩+🇬🇧 Both (বাংলা + English) • Scarcity & FOMO", value: "both|scarcity" },
            { label: "🇧🇩 বাংলা Only • Social Proof & Trust", value: "bn|socialProof" },
            { label: "🇬🇧 English Only • Price Anchoring", value: "en|anchoring" },
            { label: "🇧🇩+🇬🇧 Both (বাংলা + English) • Curiosity Gap", value: "both|curiosity" }
          ]
        };
      }

      if (wizard.step === "language") {
        if (val.includes("|")) {
          const [l, n] = val.split("|");
          wizard.data.language = l;
          wizard.data.neuro = n;
        } else if (/bangla|বাংলা/i.test(text) && !/english/i.test(text)) {
          wizard.data.language = "bn";
        } else if (/english/i.test(text) && !/bangla|বাংলা/i.test(text)) {
          wizard.data.language = "en";
        } else {
          wizard.data.language = "both";
        }

        const brief = { ...wizard.data };
        wizard.step = "done";
        wizard.active = false;

        let generatedText = "";
        let modeLabel = "Pro Marketing Engine";

        if (apiKey && apiKey.trim().length > 10) {
          try {
            const livePrompt = `Create a pro-level "${brief.goalLabel}" for:\n- Product/Service: ${brief.product}\n- Target Audience: ${brief.audience}\n- Offer: ${brief.offer}\n- Language: ${brief.language === "both" ? "Bilingual (Natural Bangla + English)" : brief.language === "bn" ? "Natural Persuasive Bangla" : "English"}\n- Primary Neuromarketing Trigger: ${brief.neuro}\nInclude pro frameworks (Awareness Stage, Value Equation, 3-2-2 Hooks, Objection Crushers, and Free AI tool recommendations).`;
            generatedText = await callGeminiAPI(apiKey.trim(), livePrompt);
            modeLabel = "Gemini Live Pro CMO";
          } catch (err) {
            generatedText = `${buildProDeliverable(brief)}\n\n⚠️ *(Used Built-in Pro Engine — Gemini API fallback: ${err.message})*`;
          }
        } else {
          generatedText = buildProDeliverable(brief);
        }

        return {
          mode: modeLabel,
          text: generatedText,
          copyable: true,
          speakable: true,
          lang: brief.language,
          options: [
            { label: "🎯 Create Another Asset (New Brief)", value: "__restart__" },
            { label: "🎬 Also Make Video Script for This", value: "__switch_video__" },
            { label: "📧 Also Make 3-Day WhatsApp Follow-Up", value: "__switch_followup__" },
            { label: "🎨 Also Make AI Picture Prompts", value: "__switch_image__" }
          ]
        };
      }
    }

    // Instant cross-asset generation using the user's already-collected brief!
    if (val === "__switch_video__" || val === "__switch_followup__" || val === "__switch_image__") {
      const map = {
        __switch_video__: { goal: "video_script", goalLabel: "🎬 Viral Reels / TikTok Video Script" },
        __switch_followup__: { goal: "followup_seq", goalLabel: "📧 3-Day WhatsApp / Email Sequence" },
        __switch_image__: { goal: "image_pack", goalLabel: "🎨 AI Picture & Ad Creative Pack" }
      };
      wizard.data.goal = map[val].goal;
      wizard.data.goalLabel = map[val].goalLabel;
      return {
        mode: "Pro Marketing Engine",
        text: buildProDeliverable(wizard.data),
        copyable: true,
        speakable: true,
        lang: wizard.data.language,
        options: [
          { label: "🎯 Start New Interactive Brief", value: "__restart__" },
          { label: "🚀 Full Campaign Blueprint for This", value: "__switch_campaign__" },
          { label: "🧠 Neuromarketing Pricing Audit", value: "__switch_neuro__" }
        ]
      };
    }

    if (val === "__switch_campaign__" || val === "__switch_neuro__") {
      wizard.data.goal = val === "__switch_campaign__" ? "campaign" : "neuro_audit";
      return {
        mode: "Pro Marketing Engine",
        text: buildProDeliverable(wizard.data),
        copyable: true,
        speakable: true,
        lang: wizard.data.language,
        options: [{ label: "🎯 Start New Interactive Brief", value: "__restart__" }]
      };
    }

    return await answerFreeform(text, apiKey);
  }

  async function answerFreeform(text, apiKey) {
    if (apiKey && apiKey.trim().length > 10) {
      try {
        const reply = await callGeminiAPI(apiKey.trim(), text);
        return {
          mode: "Gemini Live Pro CMO",
          text: reply,
          copyable: true,
          options: [{ label: "🎯 Start Interactive Pro Wizard", value: "__restart__" }]
        };
      } catch (err) {
        // fall through to local pro brain
      }
    }

    const detected = detectGoalFromText(text);
    if (detected) {
      wizard.active = true;
      wizard.step = "product";
      wizard.data.goal = detected.value;
      wizard.data.goalLabel = detected.label;
      return {
        mode: "Pro Interactive Consultant",
        text:
          `Got it! Let's build your **${detected.label}** step-by-step so it's 100% tailored to you.\n\n` +
          `📦 **What is your Product, Service, or Brand Name?** (পণ্যের নাম লিখুন)`,
        options: [
          { label: "Organic Sundarban Honey", value: "Organic Sundarban Honey" },
          { label: "Smart Fitness Watch", value: "Smart Fitness Watch" },
          { label: "Skincare Glow Serum", value: "Skincare Glow Serum" },
          { label: "Digital Marketing Service", value: "Digital Marketing Service" }
        ]
      };
    }

    return {
      mode: "Pro Interactive Consultant",
      text:
        `🧠 **ANWAR_AI_MARKETING Pro Tip:**\n` +
        `To give you agency-level marketing output (using 5 Stages of Awareness, Hormozi's Value Equation, 3-2-2 Ad Testing & Neuromarketing triggers), tell me what you're looking to build right now!`,
      options: GOAL_OPTIONS
    };
  }

  return {
    getWelcomeTurn,
    processInput
  };
})();

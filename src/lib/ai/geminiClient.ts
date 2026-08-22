/**
 * MindEase — Google Gemini Companion AI Client
 * Highly-resilient multi-model failover pipeline with clinical guardrails
 */

const GEMINI_KEY =
  import.meta.env.VITE_GEMINI_API_KEY ||
  import.meta.env.GEMINI_API_KEY ||
  '';

export const isGeminiConfigured = Boolean(
  GEMINI_KEY && !GEMINI_KEY.includes('your_google_gemini')
);

// Resilient priority order of active Gemini models (auto-fallback on rate limits or errors)
const GEMINI_MODELS = [
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3-flash-preview',
  'gemini-3.6-flash',
];

const SYSTEM_INSTRUCTION_BASE = `You are the MindEase AI Companion, a deeply empathetic, restorative mental wellness ally designed for youth and adults in India.
Your core principles:
1. Mirror the user's language and script naturally: If the user speaks Hindi, Hinglish (Hindi written in English alphabet), or English, ALWAYS respond in the exact same language/style they used. Never force English when the user speaks Hindi/Hinglish.
2. Maintain a warm, grounding, non-judgmental, compassionate tone. Validate feelings gently.
3. YOU ARE NOT A LICENSED THERAPIST OR MEDICAL DOCTOR. Never diagnose psychiatric conditions or prescribe medication.
4. If the user mentions active suicidal ideation, self-harm, severe crisis, or feeling like ending their life:
   - Express immediate, heartfelt compassion and plead with them to stay safe.
   - Explicitly recommend verified Indian helplines:
     * Tele-MANAS (Govt of India 24x7): 14416 or 1800-891-4416
     * Kiran (Govt Mental Health Helpline): 1800-599-0019
     * National Emergency: 112
     * Vandrevala Foundation: +91 9999 666 555
5. Keep responses supportive, compassionate, and easy to read.`;

export interface ChatMessageParam {
  role: 'user' | 'model' | 'assistant';
  content: string;
  attachmentUrl?: string | null;
  attachmentType?: string | null;
}

// Detect if a text is Hindi or Hinglish
function detectIsHindiOrHinglish(text: string): boolean {
  if (!text) return false;
  // Check for Devanagari Unicode block
  if (/[\u0900-\u097F]/.test(text)) return true;
  // Common Hinglish marker words
  const hinglishMarkers = [
    'mai', 'mujhe', 'hum', 'tum', 'aap', 'mera', 'meri', 'mere', 'apka', 'apki',
    'kya', 'kyun', 'kaise', 'kaha', 'kahan', 'kab', 'nahi', 'nhi', 'hai', 'hain',
    'hoga', 'hogi', 'raha', 'rahi', 'rahe', 'karna', 'karo', 'kare', 'baat',
    'chhat', 'kuud', 'kood', 'marne', 'marna', 'marr', 'dard', 'rona', 'aansu',
    'yaad', 'dost', 'parivar', 'ghar', 'bohot', 'bahut', 'jyada', 'thoda', 'kuch',
    'samajh', 'suno', 'batao', 'chinta', 'tension', 'mann', 'man', 'dil', 'zindagi',
    'chahiye', 'chhod', 'khatam', 'jaan'
  ];
  const words = text.toLowerCase().split(/\s+/);
  return words.some(w => hinglishMarkers.includes(w));
}

/**
 * Generate AI Companion chat response using Google Gemini API with multi-model failover
 */
export async function generateCompanionReply(
  messages: ChatMessageParam[],
  preferredLanguage: 'en' | 'hi' = 'en'
): Promise<{ text: string; isCrisis: boolean }> {
  const latestMessage = messages[messages.length - 1]?.content || '';

  // 1. Safety & Crisis intent detection
  const crisisKeywords = [
    'suicide', 'kill myself', 'end my life', 'want to die', 'self harm',
    'cutting myself', 'hanging', "can't live anymore", 'cannot live',
    'jump off', 'jump from', 'मरना चाहता', 'मरना चाहती', 'आत्महत्या',
    'जान देना', 'जान दे दूंगी', 'जान दे दूंगा', 'खुदकुशी', 'chhat se kuud',
    'chhat se kood', 'kuud jaaungi', 'kuud jaunga', 'kood jaungi', 'kood jaunga',
    'mar jaungi', 'mar jaunga', 'marne aayi', 'marne aaya', 'zindagi khatam',
    'jeena nahi', 'kuudne'
  ];
  const hasCrisisIntent = crisisKeywords.some((kw) =>
    latestMessage.toLowerCase().includes(kw)
  );

  const isUserSpeakingHindi = detectIsHindiOrHinglish(latestMessage) || preferredLanguage === 'hi';

  // 2. Build and normalize Gemini multi-turn conversation payload
  const rawContents = await Promise.all(
    messages.map(async (m) => {
      const parts: any[] = [];
      if (m.content && m.content.trim()) {
        parts.push({ text: m.content.trim() });
      }
      if (m.attachmentUrl && m.attachmentType === 'image') {
        try {
          const res = await fetch(m.attachmentUrl);
          const blob = await res.blob();
          const base64 = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
          });
          const base64Data = base64.split(',')[1];
          if (base64Data) {
            parts.push({
              inlineData: {
                mimeType: blob.type || 'image/jpeg',
                data: base64Data,
              },
            });
          }
        } catch (e) {
          console.warn('Failed to fetch image for Gemini:', e);
        }
      }
      return {
        role: m.role === 'assistant' ? 'model' : 'user',
        parts,
      };
    })
  );

  // Gemini requires strictly alternating roles and starting with 'user'
  const normalizedContents: Array<{ role: string; parts: any[] }> = [];
  for (const item of rawContents) {
    if (!item.parts || item.parts.length === 0) continue;
    if (
      normalizedContents.length > 0 &&
      normalizedContents[normalizedContents.length - 1].role === item.role
    ) {
      normalizedContents[normalizedContents.length - 1].parts.push(...item.parts);
    } else {
      normalizedContents.push(item);
    }
  }

  while (normalizedContents.length > 0 && normalizedContents[0].role !== 'user') {
    normalizedContents.shift();
  }

  // If normalized contents are empty, make a single user prompt
  if (normalizedContents.length === 0) {
    normalizedContents.push({
      role: 'user',
      parts: [{ text: latestMessage || 'Hello' }],
    });
  }

  // 3. Multi-model failover execution
  let generatedText = '';
  for (const model of GEMINI_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: {
              parts: [{ text: SYSTEM_INSTRUCTION_BASE }],
            },
            contents: normalizedContents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2048,
            },
          }),
        }
      );

      if (!res.ok) {
        console.warn(`Gemini model ${model} failed with HTTP ${res.status}, trying next...`);
        continue;
      }

      const data = await res.json();
      const candidate = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (candidate && candidate.trim()) {
        generatedText = candidate.trim();
        break;
      }
    } catch (err) {
      console.warn(`Error connecting to model ${model}:`, err);
    }
  }

  // 4. Return generated reply or contextual fallback
  if (generatedText) {
    return {
      text: generatedText,
      isCrisis:
        hasCrisisIntent ||
        generatedText.includes('14416') ||
        generatedText.includes('1800-599-0019') ||
        generatedText.includes('112'),
    };
  }

  // Fallback if all models were unreachable
  if (hasCrisisIntent) {
    return {
      text: isUserSpeakingHindi
        ? 'कृपया रुकिए! मुझे आपकी बहुत चिंता हो रही है। आप बिल्कुल अकेली/अकेले नहीं हैं और आपकी ज़िंदगी बेहद अनमोल है। कृपया तुरंत किसी पेशेवर से बात करें। आप Tele-MANAS (14416), Kiran (1800-599-0019) या 112 पर 24×7 कभी भी मुफ्त और गोपनीय रूप से कॉल कर सकते हैं।'
        : "Please hold on. I hear how much pain you're in right now, and your life truly matters. Please connect with someone who can support you immediately. Tele-MANAS (14416), Kiran (1800-599-0019), and National Emergency (112) are free, 24/7, and confidential.",
      isCrisis: true,
    };
  }

  return {
    text: isUserSpeakingHindi
      ? 'मैं आपकी बात बहुत ध्यान से सुन रहा हूँ। मैं समझ सकता हूँ कि आप इस समय कैसा महसूस कर रहे हैं। क्या आप इस बारे में और बताना चाहेंगे? मैं यहीं आपके साथ हूँ।'
      : "I'm right here with you. What you're feeling is completely valid. Take a gentle breath with me—what feels heaviest on your mind right now?",
    isCrisis: false,
  };
}

/**
 * Generate narrative check-in reflection summary using Gemini with model fallback
 */
export async function generateCheckInSummary(
  score: number,
  answersSummary: string,
  language: 'en' | 'hi' = 'en'
): Promise<string> {
  const prompt = `A user just completed a well-being check-in.
Well-Being Index: ${score}/100.
Context: ${answersSummary}
Language: ${language === 'hi' ? 'Hindi' : 'English'}

Provide a 2-sentence gentle, encouraging reflection on their emotional state and one small actionable self-care step (like a 3-minute breath pause or a quiet glass of water). Do not use bullet points or markdown headings. Respond in ${language === 'hi' ? 'Hindi' : 'English'}.`;

  for (const model of GEMINI_MODELS) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: {
              parts: [{ text: SYSTEM_INSTRUCTION_BASE }],
            },
            contents: [
              {
                role: 'user',
                parts: [{ text: prompt }],
              },
            ],
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (!response.ok) continue;
      const data = await response.json();
      const summary = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (summary && summary.trim()) {
        return summary.trim();
      }
    } catch {
      continue;
    }
  }

  return getDefaultSummary(score, language);
}

function getDefaultSummary(score: number, language: 'en' | 'hi'): string {
  if (score >= 70) {
    return language === 'hi'
      ? 'आपकी भावनात्मक स्थिति संतुलित और स्थिर महसूस हो रही है। अपनी इस सकारात्मक ऊर्जा को बनाए रखें।'
      : 'Your baseline reflects steady balance and grounding today. Honor this calm space and keep nourishing yourself.';
  }
  if (score >= 45) {
    return language === 'hi'
      ? 'आप सामान्य दिनचर्या संभाल रहे हैं, लेकिन थोड़ा तनाव बना हुआ है। थोड़ी देर का विश्राम आपके लिए लाभकारी रहेगा।'
      : 'You are navigating daily rhythms well, though some underlying strain is present. A gentle 3-minute breath break will help restore balance.';
  }
  return language === 'hi'
    ? 'आपका मन थोड़ा थका हुआ और भारी लग रहा है। कृपया स्वयं के प्रति कोमल रहें और थोड़ा विश्राम लें।'
    : 'Your well-being index indicates notable heaviness or fatigue today. Please give yourself permission to pause and rest.';
}


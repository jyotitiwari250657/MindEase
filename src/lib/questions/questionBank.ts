import type { CheckInType, LanguageCode } from '../../types';

export interface QuestionOption {
  value: number; // 0 to 4 (or 1 to 5)
  labelEn: string;
  labelHi: string;
}

export interface QuestionItem {
  id: string;
  category: 'mood' | 'stress' | 'sleep' | 'energy' | 'social' | 'focus' | 'open';
  promptEn: string;
  promptHi: string;
  type: 'likert' | 'slider' | 'text';
  weight: number;
  reverseScore?: boolean; // if high value indicates lower distress
  options?: QuestionOption[];
}

// 1. Initial Baseline Assessment Questions (~6 items)
export const initialAssessmentQuestions: QuestionItem[] = [
  {
    id: 'q_init_mood',
    category: 'mood',
    promptEn: 'How has your general emotional state been over the past few days?',
    promptHi: 'पिछले कुछ दिनों में आपकी सामान्य भावनात्मक स्थिति कैसी रही है?',
    type: 'likert',
    weight: 1.2,
    options: [
      { value: 1, labelEn: 'Very Low / Heavy', labelHi: 'बहुत उदास / भारी' },
      { value: 2, labelEn: 'Somewhat Low', labelHi: 'थोड़ी उदासी' },
      { value: 3, labelEn: 'Balanced / Neutral', labelHi: 'संतुलित / सामान्य' },
      { value: 4, labelEn: 'Mostly Positive', labelHi: 'सकारात्मक' },
      { value: 5, labelEn: 'Peaceful & Great', labelHi: 'शांत और बहुत अच्छा' },
    ],
  },
  {
    id: 'q_init_stress',
    category: 'stress',
    promptEn: 'How intense has your daily stress or pressure felt recently?',
    promptHi: 'हाल ही में आपने दैनिक तनाव या दबाव कितना महसूस किया है?',
    type: 'likert',
    weight: 1.3,
    reverseScore: true, // 1 (none) = best, 5 (extreme) = worst
    options: [
      { value: 1, labelEn: 'Almost None', labelHi: 'ना के बराबर' },
      { value: 2, labelEn: 'Mild / Manageable', labelHi: 'हल्का / नियंत्रित' },
      { value: 3, labelEn: 'Noticeable Stress', labelHi: 'काफ़ी तनाव' },
      { value: 4, labelEn: 'High Pressure', labelHi: 'बहुत अधिक दबाव' },
      { value: 5, labelEn: 'Overwhelming', labelHi: 'असहनीय / बहुत भारी' },
    ],
  },
  {
    id: 'q_init_sleep',
    category: 'sleep',
    promptEn: 'How restorative has your sleep been lately?',
    promptHi: 'हाल ही में आपकी नींद कितनी आरामदायक रही है?',
    type: 'likert',
    weight: 1.0,
    options: [
      { value: 1, labelEn: 'Restless / Insomnia', labelHi: 'बेचैन / नींद न आना' },
      { value: 2, labelEn: 'Broken Sleep', labelHi: 'टूटी-फूटी नींद' },
      { value: 3, labelEn: 'Adequate', labelHi: 'ठीक-ठाक' },
      { value: 4, labelEn: 'Good & Rested', labelHi: 'अच्छी और ताज़ा' },
      { value: 5, labelEn: 'Deep & Refreshing', labelHi: 'गहरी और सुकून भरी' },
    ],
  },
  {
    id: 'q_init_social',
    category: 'social',
    promptEn: 'Do you feel supported by friends, family, or your environment?',
    promptHi: 'क्या आप दोस्तों, परिवार या अपने परिवेश से सहारा महसूस करते हैं?',
    type: 'likert',
    weight: 1.0,
    options: [
      { value: 1, labelEn: 'Completely Isolated', labelHi: 'बिल्कुल अकेला' },
      { value: 2, labelEn: 'Rarely Supported', labelHi: 'शायद ही कभी' },
      { value: 3, labelEn: 'Sometimes', labelHi: 'कभी-कभी' },
      { value: 4, labelEn: 'Mostly Supported', labelHi: 'ज्यादातर सहारा मिलता है' },
      { value: 5, labelEn: 'Strongly Supported', labelHi: 'पूरी तरह सुरक्षित व साथ' },
    ],
  },
  {
    id: 'q_init_open',
    category: 'open',
    promptEn: 'Is there anything specific weighing on your mind today?',
    promptHi: 'क्या आज कोई विशेष बात आपके मन पर भारी पड़ रही है?',
    type: 'text',
    weight: 0,
  },
];

// 2. Periodic Check-In Questions (10 items)
export const periodicCheckInQuestions: QuestionItem[] = [
  {
    id: 'p_mood',
    category: 'mood',
    promptEn: 'How would you describe your mood right now?',
    promptHi: 'आप इस समय अपने मूड को कैसा बताएंगे?',
    type: 'likert',
    weight: 1.2,
    options: [
      { value: 1, labelEn: 'Exhausted / Low', labelHi: 'थका हुआ / उदास' },
      { value: 2, labelEn: 'Uneasy', labelHi: 'बेचैन' },
      { value: 3, labelEn: 'Okay / Neutral', labelHi: 'ठीक-ठाक' },
      { value: 4, labelEn: 'Content', labelHi: 'संतुष्ट' },
      { value: 5, labelEn: 'Energized & Calm', labelHi: 'ऊर्जावान और शांत' },
    ],
  },
  {
    id: 'p_stress',
    category: 'stress',
    promptEn: 'How high is your stress level today?',
    promptHi: 'आज आपका तनाव स्तर कितना है?',
    type: 'likert',
    weight: 1.3,
    reverseScore: true,
    options: [
      { value: 1, labelEn: 'Very Low', labelHi: 'बहुत कम' },
      { value: 2, labelEn: 'Mild', labelHi: 'हल्का' },
      { value: 3, labelEn: 'Moderate', labelHi: 'मध्यम' },
      { value: 4, labelEn: 'High', labelHi: 'अधिक' },
      { value: 5, labelEn: 'Extreme', labelHi: 'अत्यधिक' },
    ],
  },
  {
    id: 'p_sleep',
    category: 'sleep',
    promptEn: 'How was your sleep last night?',
    promptHi: 'कल रात आपकी नींद कैसी रही?',
    type: 'likert',
    weight: 1.0,
    options: [
      { value: 1, labelEn: 'Poor (< 4 hrs / restless)', labelHi: 'खराब (< 4 घंटे / बेचैन)' },
      { value: 2, labelEn: 'Disturbed', labelHi: 'परेशान करने वाली' },
      { value: 3, labelEn: 'Fair (6 hrs)', labelHi: 'सामान्य (6 घंटे)' },
      { value: 4, labelEn: 'Good (7-8 hrs)', labelHi: 'अच्छी (7-8 घंटे)' },
      { value: 5, labelEn: 'Excellent & Rested', labelHi: 'उत्कृष्ट और तरोताज़ा' },
    ],
  },
  {
    id: 'p_energy',
    category: 'energy',
    promptEn: 'How are your energy levels throughout the day?',
    promptHi: 'दिन भर आपका ऊर्जा स्तर कैसा रहता है?',
    type: 'likert',
    weight: 1.0,
    options: [
      { value: 1, labelEn: 'Completely Drained', labelHi: 'पूरी तरह खाली' },
      { value: 2, labelEn: 'Low Energy', labelHi: 'कम ऊर्जा' },
      { value: 3, labelEn: 'Moderate', labelHi: 'मध्यम' },
      { value: 4, labelEn: 'Good Energy', labelHi: 'अच्छी ऊर्जा' },
      { value: 5, labelEn: 'Vibrant & Active', labelHi: 'सक्रिय और स्फूर्तिवान' },
    ],
  },
  {
    id: 'p_focus',
    category: 'focus',
    promptEn: 'How easily can you focus on study or daily tasks?',
    promptHi: 'आप पढ़ाई या दैनिक कार्यों पर कितनी आसानी से ध्यान केंद्रित कर पाते हैं?',
    type: 'likert',
    weight: 1.0,
    options: [
      { value: 1, labelEn: 'Severe Brain Fog', labelHi: 'बिल्कुल ध्यान नहीं लग रहा' },
      { value: 2, labelEn: 'Easily Distracted', labelHi: 'जल्दी ध्यान भटकना' },
      { value: 3, labelEn: 'Average Focus', labelHi: 'सामान्य' },
      { value: 4, labelEn: 'Clear & Focused', labelHi: 'स्पष्ट और एकाग्र' },
      { value: 5, labelEn: 'In The Flow', labelHi: 'पूर्ण एकाग्रता' },
    ],
  },
  {
    id: 'p_social',
    category: 'social',
    promptEn: 'Have you felt connected with friends, family, or peers?',
    promptHi: 'क्या आपने दोस्तों, परिवार या साथियों से जुड़ाव महसूस किया?',
    type: 'likert',
    weight: 1.0,
    options: [
      { value: 1, labelEn: 'Isolated / Cut Off', labelHi: 'अकेला / सबसे कटा हुआ' },
      { value: 2, labelEn: 'Somewhat Withdrawn', labelHi: 'थोड़ा अलग-थलग' },
      { value: 3, labelEn: 'Normal Connection', labelHi: 'सामान्य बातचीत' },
      { value: 4, labelEn: 'Warm & Connected', labelHi: 'सकारात्मक जुड़ाव' },
      { value: 5, labelEn: 'Deeply Supported', labelHi: 'सच्चा अपनापन' },
    ],
  },
  {
    id: 'p_open',
    category: 'open',
    promptEn: 'Anything you would like to note about today? (Optional)',
    promptHi: 'क्या आप आज के बारे में कुछ लिखना चाहते हैं? (वैकल्पिक)',
    type: 'text',
    weight: 0,
  },
];

/**
 * Calculates a normalized 0–100 Well-Being Index from check-in answers.
 * Handles reverse-scored questions (where higher numeric choice means higher distress).
 */
export function calculateWellBeingIndex(
  type: CheckInType,
  answers: Record<string, number | string>
): number {
  const bank = type === 'initial' ? initialAssessmentQuestions : periodicCheckInQuestions;
  let totalWeightedScore = 0;
  let totalMaxWeight = 0;

  for (const q of bank) {
    if (q.type === 'text' || q.weight === 0) continue;

    const rawVal = Number(answers[q.id]);
    if (isNaN(rawVal) || rawVal < 1 || rawVal > 5) continue;

    // Normalize value from 1..5 to 0..100
    // If reverseScore is true: 1 -> 100, 5 -> 0
    let normalized = ((rawVal - 1) / 4) * 100;
    if (q.reverseScore) {
      normalized = 100 - normalized;
    }

    totalWeightedScore += normalized * q.weight;
    totalMaxWeight += q.weight;
  }

  if (totalMaxWeight === 0) return 50;

  const result = Math.round(totalWeightedScore / totalMaxWeight);
  return Math.max(0, Math.min(100, result));
}

/**
 * Generates an empathetic, non-clinical AI reflection based on scores and user input.
 */
export function generateReflectiveSummary(
  type: CheckInType,
  score: number,
  answers: Record<string, number | string>,
  lang: LanguageCode
): { summary: string; crisisDetected: boolean } {
  const openText = String(answers.q_init_open || answers.p_open || '').toLowerCase();
  
  // Crisis detection heuristic (self-harm, acute distress signals)
  const crisisKeywords = ['suicide', 'kill myself', 'end my life', 'don\'t want to live', 'मरना', 'आत्महत्या', 'जिंदगी खत्म'];
  const crisisDetected = crisisKeywords.some((kw) => openText.includes(kw)) || score <= 20;

  if (lang === 'hi') {
    if (crisisDetected) {
      return {
        summary: "हम देख सकते हैं कि आप इस समय बहुत भारी भावनात्मक दौर से गुजर रहे हैं। कृपया याद रखें कि आप अकेले नहीं हैं और तुरंत सहायता उपलब्ध है।",
        crisisDetected: true,
      };
    }
    if (score < 45) {
      return {
        summary: "ऐसा लग रहा है कि हाल के दिनों में पढ़ाई या दिनचर्या का दबाव काफी ज्यादा रहा है। खुद पर नरमी बरतें और थोड़ा विश्राम अवश्य लें।",
        crisisDetected: false,
      };
    }
    if (score < 70) {
      return {
        summary: "आपकी मनोदशा संतुलित लग रही है, हालांकि कुछ तनाव के क्षण भी हैं। नियमित छोटी राहत तकनीकें आपके तालमेल को बनाए रखने में मदद करेंगी।",
        crisisDetected: false,
      };
    }
    return {
      summary: "आप सकारात्मक और शांत महसूस कर रहे हैं। अपनी इस अच्छी लय को बनाए रखें और अपनी ऊर्जा का आनंद लें।",
      crisisDetected: false,
    };
  }

  // English fallback
  if (crisisDetected) {
    return {
      summary: "It sounds like you're carrying a very heavy burden right now. Please remember that you don't have to navigate this alone, and free, compassionate support is always available.",
      crisisDetected: true,
    };
  }
  if (score < 45) {
    return {
      summary: "It appears you've been experiencing high pressure and fatigue recently. Give yourself permission to pause and take gentle moments for rest.",
      crisisDetected: false,
    };
  }
  if (score < 70) {
    return {
      summary: "Your emotional rhythm shows a steady baseline with mild stress points. Practicing brief breathing exercises can help sustain your focus.",
      crisisDetected: false,
    };
  }
  return {
    summary: "You are experiencing a peaceful, grounded mindset. Keep embracing this restorative energy as you go through your day.",
    crisisDetected: false,
  };
}

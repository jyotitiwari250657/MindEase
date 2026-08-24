import type { CheckInType, LanguageCode } from '../../types';

export interface QuestionOption {
  value: number; // 1 to 5
  labelEn: string;
  labelHi: string;
  labelTa?: string;
  labelBn?: string;
  labelTe?: string;
  labelMr?: string;
  labelGu?: string;
  labelKn?: string;
}

export interface QuestionItem {
  id: string;
  category: 'mood' | 'stress' | 'sleep' | 'energy' | 'social' | 'focus' | 'open';
  promptEn: string;
  promptHi: string;
  promptTa?: string;
  promptBn?: string;
  promptTe?: string;
  promptMr?: string;
  promptGu?: string;
  promptKn?: string;
  type: 'likert' | 'slider' | 'text';
  weight: number;
  reverseScore?: boolean;
  options?: QuestionOption[];
}

// 1. Initial Baseline Assessment Questions (~5 items)
export const initialAssessmentQuestions: QuestionItem[] = [
  {
    id: 'q_init_mood',
    category: 'mood',
    promptEn: 'How has your general emotional state been over the past few days?',
    promptHi: 'पिछले कुछ दिनों में आपकी सामान्य भावनात्मक स्थिति कैसी रही है?',
    promptTa: 'கடந்த சில நாட்களில் உங்கள் பொதுவான மனநிலை எப்படி இருந்தது?',
    promptBn: 'গত কয়েক দিনে আপনার সাধারণ মানসিক অবস্থা কেমন ছিল?',
    promptTe: 'గత కొన్ని రోజులుగా మీ సాధారణ మానసిక స్థితి ఎలా ఉంది?',
    promptMr: 'गेल्या काही दिवसांत तुमची सर्वसाधारण भावनिक स्थिती कशी होती?',
    promptGu: 'છેલ્લા કેટલાક દિવસોમાં તમારી સામાન્ય ભાવનાત્મક સ્થિતિ કેવી રહી છે?',
    promptKn: 'ಕಳೆದ ಕೆಲವು ದಿನಗಳಲ್ಲಿ ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಭಾವನಾತ್ಮಕ ಸ್ಥಿತಿ ಹೇಗಿತ್ತು?',
    type: 'likert',
    weight: 1.2,
    options: [
      {
        value: 1,
        labelEn: 'Very Low / Heavy',
        labelHi: 'बहुत उदास / भारी',
        labelTa: 'மிகவும் சோர்வாக / பாரமாக',
        labelBn: 'খুবই হতাশ / ভারী',
        labelTe: 'చాలా నిరుత్సాహంగా / భారంగా',
        labelMr: 'खूप उदास / जड',
        labelGu: 'ખૂબ ઉદાસ / ભારે',
        labelKn: 'ತುಂಬಾ ಬೇಸರ / ಭಾರ',
      },
      {
        value: 2,
        labelEn: 'Somewhat Low',
        labelHi: 'थोड़ी उदासी',
        labelTa: 'கொஞ்சம் சோர்வு',
        labelBn: 'সামান্য মনখারাপ',
        labelTe: 'కొంచెం నిరుత్సాహం',
        labelMr: 'थोडी उदासी',
        labelGu: 'થોડી ઉદાસી',
        labelKn: 'ಸ್ವಲ್ಪ ಬೇಸರ',
      },
      {
        value: 3,
        labelEn: 'Balanced / Neutral',
        labelHi: 'संतुलित / सामान्य',
        labelTa: 'சமநிலையான / இயல்பான',
        labelBn: 'স্বাভাবিক / সাধারণ',
        labelTe: 'సాధారణం / సమతుల్యం',
        labelMr: 'संतुलित / सामान्य',
        labelGu: 'સંતુલિત / સામાન્ય',
        labelKn: 'ಸಮತೋಲನ / ಸಾಮಾನ್ಯ',
      },
      {
        value: 4,
        labelEn: 'Mostly Positive',
        labelHi: 'सकारात्मक',
        labelTa: 'நேர்மறையான',
        labelBn: 'ইতিবাচক',
        labelTe: 'సానుకూలంగా',
        labelMr: 'सकारात्मक',
        labelGu: 'સકારાત્મક',
        labelKn: 'ಸಕಾರಾತ್ಮಕ',
      },
      {
        value: 5,
        labelEn: 'Peaceful & Great',
        labelHi: 'शांत और बहुत अच्छा',
        labelTa: 'அமைதியாகவும் மிகச் சிறப்பாகவும்',
        labelBn: 'শান্ত ও চমৎকার',
        labelTe: 'ప్రశాంతంగా & అద్భుతంగా',
        labelMr: 'शांत आणि उत्तम',
        labelGu: 'શાંત અને ઉત્તમ',
        labelKn: 'ಪ್ರಶಾಂತ ಮತ್ತು ಉತ್ತಮ',
      },
    ],
  },
  {
    id: 'q_init_stress',
    category: 'stress',
    promptEn: 'How intense has your daily stress or pressure felt recently?',
    promptHi: 'हाल ही में आपने दैनिक तनाव या दबाव कितना महसूस किया है?',
    promptTa: 'சமீபத்தில் தினசரி மன அழுத்தம் அல்லது சுமையை எவ்வளவு உணர்ந்தீர்கள்?',
    promptBn: 'সম্প্রতি আপনি কতটা মানসিক চাপ বা বোঝা অনুভব করেছেন?',
    promptTe: 'ఇటీవల మీరు రోజువారీ ఒత్తిడిని ఎంతవరకు అనుభవించారు?',
    promptMr: 'नुकताच तुम्हाला दैनंदिन तणाव किंवा दबाव किती जाणवला?',
    promptGu: 'તાજેતરમાં તમે દૈનિક તણાવ અથવા દબાણ કેટલું અનુભવ્યું છે?',
    promptKn: 'ಇತ್ತೀಚೆಗೆ ನೀವು ದೈನಂದಿನ ಒತ್ತಡವನ್ನು ಎಷ್ಟು ಅನುಭವಿಸಿದ್ದೀರಿ?',
    type: 'likert',
    weight: 1.3,
    reverseScore: true,
    options: [
      {
        value: 1,
        labelEn: 'Almost None',
        labelHi: 'ना के बराबर',
        labelTa: 'கிட்டத்தட்ட இல்லை',
        labelBn: 'একেবারেই নেই',
        labelTe: 'దాదాపు లేదు',
        labelMr: 'नाहीच्या बरोबर',
        labelGu: 'નહિવત',
        labelKn: 'ಬಹುತೇಕ ಇಲ್ಲ',
      },
      {
        value: 2,
        labelEn: 'Mild / Manageable',
        labelHi: 'हल्का / नियंत्रित',
        labelTa: 'லேசானது / சமாளிக்கக்கூடியது',
        labelBn: 'হালকা / নিয়ন্ত্রণযোগ্য',
        labelTe: 'తేలికపాటి / నిర్వహించదగినది',
        labelMr: 'हलका / नियंत्रणात',
        labelGu: 'હળવો / નિયંત્રિત',
        labelKn: 'ಸೌಮ್ಯ / ನಿರ್ವಹಿಸಬಹುದಾದ',
      },
      {
        value: 3,
        labelEn: 'Noticeable Stress',
        labelHi: 'काफ़ी तनाव',
        labelTa: 'குறிப்பிடத்தக்க அழுத்தம்',
        labelBn: 'লক্ষণীয় চাপ',
        labelTe: 'గమనించదగిన ఒత్తిడి',
        labelMr: 'जाणवणारा तणाव',
        labelGu: 'નોંધપાત્ર તણાવ',
        labelKn: 'ಗಮನಾರ್ಹ ಒತ್ತಡ',
      },
      {
        value: 4,
        labelEn: 'High Pressure',
        labelHi: 'बहुत अधिक दबाव',
        labelTa: 'அதிக அழுத்தம்',
        labelBn: 'প্রচণ্ড চাপ',
        labelTe: 'అధిక ఒత్తిడి',
        labelMr: 'जास्त दबाव',
        labelGu: 'વધુ દબાણ',
        labelKn: 'ಹೆಚ್ಚಿನ ಒತ್ತಡ',
      },
      {
        value: 5,
        labelEn: 'Overwhelming',
        labelHi: 'असहनीय / बहुत भारी',
        labelTa: 'தாங்க முடியாதது',
        labelBn: 'অসহনীয় / মাত্রাতিরিক্ত',
        labelTe: 'భరించలేనిది',
        labelMr: 'असह्य / खूप जास्त',
        labelGu: 'અસહ્ય / ખૂબ ભારે',
        labelKn: 'ತಾಳಲಾರದ್ದು',
      },
    ],
  },
  {
    id: 'q_init_sleep',
    category: 'sleep',
    promptEn: 'How restorative has your sleep been lately?',
    promptHi: 'हाल ही में आपकी नींद कितनी आरामदायक रही है?',
    promptTa: 'சமீபகாலமாக உங்கள் தூக்கம் எவ்வளவு நிம்மதியாக இருந்தது?',
    promptBn: 'সম্প্রতি আপনার ঘুম কতটা আরামদায়ক ছিল?',
    promptTe: 'ఇటీవల మీ నిద్ర ఎంతవరకు విశ్రాంతినిచ్చింది?',
    promptMr: 'नुकतीच तुमची झोप किती शांत आणि विश्रांतीदायक होती?',
    promptGu: 'તાજેતરમાં તમારી ઊંઘ કેટલી આરામદાયક રહી છે?',
    promptKn: 'ಇತ್ತೀಚೆಗೆ ನಿಮ್ಮ ನಿದ್ರೆ ಎಷ್ಟು ಆರಾಮದಾಯಕವಾಗಿತ್ತು?',
    type: 'likert',
    weight: 1.0,
    options: [
      {
        value: 1,
        labelEn: 'Restless / Insomnia',
        labelHi: 'बेचैन / नींद न आना',
        labelTa: 'அமைதியற்ற / தூக்கமின்மை',
        labelBn: 'অশান্ত / অনিদ্রা',
        labelTe: 'అశాంతి / నిద్రలేమి',
        labelMr: 'अस्वस्थ / निद्रानाश',
        labelGu: 'બેચેન / અનિદ્રા',
        labelKn: 'ಅಶಾಂತ / ನಿದ್ರಾಹೀನತೆ',
      },
      {
        value: 2,
        labelEn: 'Broken Sleep',
        labelHi: 'टूटी-फूटी नींद',
        labelTa: 'விட்டு விட்டு தூக்கம்',
        labelBn: 'ভাঙা ভাঙা ঘুম',
        labelTe: 'అంతరాయాలతో కూడిన నిద్ర',
        labelMr: 'तुटक झोप',
        labelGu: 'તૂટક ઊંઘ',
        labelKn: 'ತುಂಡಾದ ನಿದ್ರೆ',
      },
      {
        value: 3,
        labelEn: 'Adequate',
        labelHi: 'ठीक-ठाक',
        labelTa: 'போதுமானது',
        labelBn: 'মোটামুটি',
        labelTe: 'సరిపడా',
        labelMr: 'साधारण',
        labelGu: 'યોગ્ય',
        labelKn: 'ಸಾಕಷ್ಟು',
      },
      {
        value: 4,
        labelEn: 'Good & Rested',
        labelHi: 'अच्छी और ताज़ा',
        labelTa: 'நல்ல நிம்மதியான தூக்கம்',
        labelBn: 'ভালো ও তরতাজা',
        labelTe: 'మంచి & విశ్రాంతినిచ్చే',
        labelMr: 'चांगली आणि ताजी',
        labelGu: 'સારી અને તાજગીભરી',
        labelKn: 'ಉತ್ತಮ ಮತ್ತು ವಿಶ್ರಾಂತಿ',
      },
      {
        value: 5,
        labelEn: 'Deep & Refreshing',
        labelHi: 'गहरी और सुकून भरी',
        labelTa: 'ஆழ்ந்த & புத்துணர்ச்சியூட்டும்',
        labelBn: 'গভীর ও সতেজ',
        labelTe: 'గాఢమైన & ఉత్తేజపరిచే',
        labelMr: 'गाढ आणि ताजीतवानी',
        labelGu: 'ગાઢ અને પ્રફુલ્લિત',
        labelKn: 'ಗಾಢ ಮತ್ತು ಉಲ್ಲಾಸಕರ',
      },
    ],
  },
  {
    id: 'q_init_social',
    category: 'social',
    promptEn: 'Do you feel supported by friends, family, or your environment?',
    promptHi: 'क्या आप दोस्तों, परिवार या अपने परिवेश से सहारा महसूस करते हैं?',
    promptTa: 'நண்பர்கள், குடும்பத்தினர் அல்லது சூழலில் இருந்து ஆதரவை உணர்கிறீர்களா?',
    promptBn: 'আপনি কি বন্ধুবান্ধব বা পরিবারের কাছ থেকে সমর্থন অনুভব করেন?',
    promptTe: 'స్నేహితులు, కుటుంబ సభ్యుల నుండి మద్దతు లభిస్తోందని భావిస్తున్నారా?',
    promptMr: 'तुम्हाला मित्र, कुटुंब किंवा वातावरणाकडून पाठिंबा जाणवतो का?',
    promptGu: 'શું તમે મિત્રો, પરિવાર કે તમારા વાતાવરણનો ટેકો અનુભવો છો?',
    promptKn: 'ಸ್ನೇಹಿತರು, ಕುಟುಂಬದಿಂದ ಬೆಂಬಲ ಸಿಗುತ್ತಿದೆ ಎಂದು ಭಾವಿಸುತ್ತೀರಾ?',
    type: 'likert',
    weight: 1.0,
    options: [
      {
        value: 1,
        labelEn: 'Completely Isolated',
        labelHi: 'बिल्कुल अकेला',
        labelTa: 'முற்றிலும் தனிமை',
        labelBn: 'সম্পূর্ণ একা',
        labelTe: 'పూర్తిగా ఒంటరి',
        labelMr: 'पूर्णपणे एकटे',
        labelGu: 'સંપૂર્ણ એકલવાયું',
        labelKn: 'ಸಂಪೂರ್ಣ ಒಂಟಿತನ',
      },
      {
        value: 2,
        labelEn: 'Rarely Supported',
        labelHi: 'शायद ही कभी',
        labelTa: 'அரிதாகவே ஆதரவு',
        labelBn: 'কদাচিৎ সমর্থন পাই',
        labelTe: 'అరుదుగా మద్దతు',
        labelMr: 'कधीतरीच',
        labelGu: 'ભાગ્યે જ ટેકો',
        labelKn: 'ಅಪರೂಪಕ್ಕೆ ಬೆಂಬಲ',
      },
      {
        value: 3,
        labelEn: 'Sometimes',
        labelHi: 'कभी-कभी',
        labelTa: 'சில நேரங்களில்',
        labelBn: 'মাঝে মাঝে',
        labelTe: 'కొన్నిసార్లు',
        labelMr: 'कधीकधी',
        labelGu: 'ક્યારેક',
        labelKn: 'ಕೆಲವೊಮ್ಮೆ',
      },
      {
        value: 4,
        labelEn: 'Mostly Supported',
        labelHi: 'ज्यादातर सहारा मिलता है',
        labelTa: 'பெரும்பாலும் ஆதரவு உண்டு',
        labelBn: 'বেশিরভাগ সময় সমর্থন পাই',
        labelTe: 'ఎక్కువగా మద్దతు ఉంది',
        labelMr: 'बहुतेक वेळा पाठिंबा मिळतो',
        labelGu: 'મોટાભાગે ટેકો મળે છે',
        labelKn: 'ಹೆಚ್ಚಾಗಿ ಬೆಂಬಲವಿದೆ',
      },
      {
        value: 5,
        labelEn: 'Strongly Supported',
        labelHi: 'पूरी तरह सुरक्षित व साथ',
        labelTa: 'முழுமையான பாதுகாப்பு & ஆதரவு',
        labelBn: 'সম্পূর্ণ নিরাপদ ও পাশে পাওয়া যায়',
        labelTe: 'పూర్తిగా మద్దతు & భద్రత',
        labelMr: 'पूर्ण पाठिंबा व सुरक्षा',
        labelGu: 'સંપૂર્ણ ટેકો અને સાથ',
        labelKn: 'ಸಂಪೂರ್ಣ ಭದ್ರತೆ ಮತ್ತು ಬೆಂಬಲ',
      },
    ],
  },
  {
    id: 'q_init_open',
    category: 'open',
    promptEn: 'Is there anything specific weighing on your mind today?',
    promptHi: 'क्या आज कोई विशेष बात आपके मन पर भारी पड़ रही है?',
    promptTa: 'இன்று உங்கள் மனதில் ஏதேனும் குறிப்பிட்ட பாரம் உள்ளதா?',
    promptBn: 'আজ কি মনের ওপর বিশেষ কোনো চাপ রয়েছে?',
    promptTe: 'ఈ రోజు మీ మనస్సులో ఏదైనా నిర్దిష్ట భారం ఉందా?',
    promptMr: 'आज काही विशिष्ट गोष्ट तुमच्या मनावर ओझे वाटत आहे का?',
    promptGu: 'આજે કોઈ ચોક્કસ બાબત તમારા મન પર ભારે પડી રહી છે?',
    promptKn: 'ಇಂದು ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಯಾವುದಾದರೂ ನಿರ್ದಿಷ್ಟ ಹೊರೆ ಇದೆಯೇ?',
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
    promptTa: 'இந்த நேரத்தில் உங்கள் மனநிலையை எப்படி விவரிப்பீர்கள்?',
    promptBn: 'এই মুহূর্তে আপনার মেজাজ কেমন বর্ণনা করবেন?',
    promptTe: 'ప్రస్తుతం మీ మానసిక స్థితిని ఎలా వివరిస్తారు?',
    promptMr: 'सध्या तुमचा मूड कसा आहे?',
    promptGu: 'આ સમયે તમે તમારા મૂડનું વર્ણન કેવી રીતે કરશો?',
    promptKn: 'ಪ್ರಸ್ತುತ ನಿಮ್ಮ ಮನಸ್ಥಿತಿಯನ್ನು ಹೇಗೆ ವಿವರಿಸುತ್ತೀರಿ?',
    type: 'likert',
    weight: 1.2,
    options: [
      { value: 1, labelEn: 'Exhausted / Low', labelHi: 'थका हुआ / उदास', labelTa: 'சோர்வு / மனச்சோர்வு', labelBn: 'ক্লান্ত / মনমরা', labelTe: 'అలసిపోయిన / నిరుత్సాహం', labelMr: 'थकलेला / उदास', labelGu: 'થાકેલું / ઉદાસ', labelKn: 'ದಣಿದ / ಬೇಸರ' },
      { value: 2, labelEn: 'Uneasy', labelHi: 'बेचैन', labelTa: 'அமைதியற்ற', labelBn: 'অস্থির', labelTe: 'అశాంతి', labelMr: 'अस्वस्थ', labelGu: 'બેચેન', labelKn: 'ಅಸ್ವಸ್ಥ' },
      { value: 3, labelEn: 'Okay / Neutral', labelHi: 'ठीक-ठाक', labelTa: 'பரவாயில்லை', labelBn: 'ঠিকঠাক', labelTe: 'పర్వాలేదు', labelMr: 'साधारण', labelGu: 'ઠીકઠીક', labelKn: 'ಪರವಾಗಿಲ್ಲ' },
      { value: 4, labelEn: 'Content', labelHi: 'संतुष्ट', labelTa: 'திருப்தி', labelBn: 'সন্তুষ্ট', labelTe: 'సంతృప్తి', labelMr: 'समाधानी', labelGu: 'સંતુષ્ટ', labelKn: 'ತೃಪ್ತಿ' },
      { value: 5, labelEn: 'Energized & Calm', labelHi: 'ऊर्जावान और शांत', labelTa: 'உற்சாகமாகவும் அமைதியாகவும்', labelBn: 'উদ্যমী ও শান্ত', labelTe: 'ఉత్సాహంగా & ప్రశాంతంగా', labelMr: 'ऊर्जावान आणि शांत', labelGu: 'ઊર્જાવાન અને શાંત', labelKn: 'ಉತ್ಸಾಹ ಮತ್ತು ಶಾಂತ' },
    ],
  },
  {
    id: 'p_stress',
    category: 'stress',
    promptEn: 'How high is your stress level today?',
    promptHi: 'आज आपका तनाव स्तर कितना है?',
    promptTa: 'இன்று உங்கள் மன அழுத்த அளவு எவ்வளவு?',
    promptBn: 'আজ আপনার মানসিক চাপের মাত্রা কেমন?',
    promptTe: 'ఈ రోజు మీ ఒత్తిడి స్థాయి ఎంత?',
    promptMr: 'आज तुमची तणावाची पातळी किती आहे?',
    promptGu: 'આજે તમારું તણાવનું સ્તર કેટલું છે?',
    promptKn: 'ಇಂದು ನಿಮ್ಮ ಒತ್ತಡದ ಮಟ್ಟ ಎಷ್ಟಿದೆ?',
    type: 'likert',
    weight: 1.3,
    reverseScore: true,
    options: [
      { value: 1, labelEn: 'Very Low', labelHi: 'बहुत कम', labelTa: 'மிகக் குறைவு', labelBn: 'খুবই কম', labelTe: 'చాలా తక్కువ', labelMr: 'खूप कमी', labelGu: 'ખૂબ ઓછો', labelKn: 'ತುಂಬಾ ಕಡಿಮೆ' },
      { value: 2, labelEn: 'Mild', labelHi: 'हल्का', labelTa: 'லேசானது', labelBn: 'হালকা', labelTe: 'తేలికపాటి', labelMr: 'हलका', labelGu: 'હળવો', labelKn: 'ಸೌಮ್ಯ' },
      { value: 3, labelEn: 'Moderate', labelHi: 'मध्यम', labelTa: 'மிதமானது', labelBn: 'মাঝারি', labelTe: 'మధ్యస్థం', labelMr: 'मध्यम', labelGu: 'મધ્યમ', labelKn: 'ಮಧ್ಯಮ' },
      { value: 4, labelEn: 'High', labelHi: 'अधिक', labelTa: 'அதிகம்', labelBn: 'বেশি', labelTe: 'ఎక్కువ', labelMr: 'जास्त', labelGu: 'વધુ', labelKn: 'ಹೆಚ್ಚು' },
      { value: 5, labelEn: 'Extreme', labelHi: 'अत्यधिक', labelTa: 'மிக அதிகம்', labelBn: 'অত্যধিক', labelTe: 'అత్యధికం', labelMr: 'अति जास्त', labelGu: 'અત્યંત વધુ', labelKn: 'ಅತ್ಯಧಿಕ' },
    ],
  },
  {
    id: 'p_sleep',
    category: 'sleep',
    promptEn: 'How was your sleep last night?',
    promptHi: 'कल रात आपकी नींद कैसी रही?',
    promptTa: 'நேற்றிரவு உங்கள் தூக்கம் எப்படி இருந்தது?',
    promptBn: 'গত রাতে আপনার ঘুম কেমন হয়েছে?',
    promptTe: 'నిన్న రాత్రి మీ నిద్ర ఎలా ఉంది?',
    promptMr: 'काल रात्री तुमची झोप कशी झाली?',
    promptGu: 'ગઈકાલે રાત્રે તમારી ઊંઘ કેવી રહી?',
    promptKn: 'ನಿನ್ನೆ ರಾತ್ರಿ ನಿಮ್ಮ ನಿದ್ರೆ ಹೇಗಿತ್ತು?',
    type: 'likert',
    weight: 1.0,
    options: [
      { value: 1, labelEn: 'Poor (< 4 hrs / restless)', labelHi: 'खराब (< 4 घंटे / बेचैन)', labelTa: 'மோசம் (< 4 மணிநேரம்)', labelBn: 'খারাপ (< ৪ ঘণ্টা)', labelTe: 'బాగాలేదు (< 4 గంటలు)', labelMr: 'खराब (< ४ तास)', labelGu: 'ખરાબ (< 4 કલાક)', labelKn: 'ಕಳಪೆ (< 4 ಗಂಟೆ)' },
      { value: 2, labelEn: 'Disturbed', labelHi: 'परेशान करने वाली', labelTa: 'சீரற்ற தூக்கம்', labelBn: 'বিঘ্নিত', labelTe: 'అంతరాయాలతో', labelMr: 'त्रासदायक', labelGu: 'વિક્ષેપિત', labelKn: 'ಅಡಚಣೆಯುಳ್ಳ' },
      { value: 3, labelEn: 'Fair (6 hrs)', labelHi: 'सामान्य (6 घंटे)', labelTa: 'சுமார் (6 மணிநேரம்)', labelBn: 'মোটামুটি (৬ ঘণ্টা)', labelTe: 'సాధారణం (6 గంటలు)', labelMr: 'साधारण (६ तास)', labelGu: 'સામાન્ય (6 કલાક)', labelKn: 'ಸಾಮಾನ್ಯ (6 ಗಂಟೆ)' },
      { value: 4, labelEn: 'Good (7-8 hrs)', labelHi: 'अच्छी (7-8 घंटे)', labelTa: 'நல்ல தூக்கம் (7-8 மணிநேரம்)', labelBn: 'ভালো (৭-৮ ঘণ্টা)', labelTe: 'మంచి నిద్ర (7-8 గంటలు)', labelMr: 'चांगली (७-८ तास)', labelGu: 'સારી (7-8 કલાક)', labelKn: 'ಉತ್ತಮ (7-8 ಗಂಟೆ)' },
      { value: 5, labelEn: 'Excellent & Rested', labelHi: 'उत्कृष्ट और तरोताज़ा', labelTa: 'மிகச் சிறந்த தூக்கம்', labelBn: 'চমৎকার ও সতেজ', labelTe: 'అద్భుతం & విశ్రాంతి', labelMr: 'उत्कृष्ट आणि ताजीतवानी', labelGu: 'ઉત્તમ અને તાજી', labelKn: 'ಅತ್ಯುತ್ತಮ ಮತ್ತು ಆರಾಮ' },
    ],
  },
  {
    id: 'p_open',
    category: 'open',
    promptEn: 'Anything you would like to note about today? (Optional)',
    promptHi: 'क्या आप आज के बारे में कुछ लिखना चाहते हैं? (वैकल्पिक)',
    promptTa: 'இன்றைய நாளைப் பற்றி ஏதேனும் எழுத விரும்புகிறீர்களா? (விருப்பத்திற்குரியது)',
    promptBn: 'আজকের দিনটি সম্পর্কে কিছু লিখতে চান? (ঐচ্ছিক)',
    promptTe: 'ఈ రోజు గురించి ఏదైనా రాయాలనుకుంటున్నారా? (ఐచ్ఛికం)',
    promptMr: 'आजच्या बद्दल काही लिहू इच्छिता का? (पर्यायी)',
    promptGu: 'આજના દિવસ વિશે કંઈક નોંધવા માંગો છો? (વૈકલ્પિક)',
    promptKn: 'ಇಂದಿನ ಬಗ್ಗೆ ಏನಾದರೂ ಬರೆಯಲು ಬಯಸುವಿರಾ? (ಐಚ್ಛಿಕ)',
    type: 'text',
    weight: 0,
  },
];

export function getQuestionPrompt(q: QuestionItem, lang: LanguageCode = 'en'): string {
  switch (lang) {
    case 'hi': return q.promptHi || q.promptEn;
    case 'ta': return q.promptTa || q.promptHi || q.promptEn;
    case 'bn': return q.promptBn || q.promptHi || q.promptEn;
    case 'te': return q.promptTe || q.promptHi || q.promptEn;
    case 'mr': return q.promptMr || q.promptHi || q.promptEn;
    case 'gu': return q.promptGu || q.promptHi || q.promptEn;
    case 'kn': return q.promptKn || q.promptHi || q.promptEn;
    default: return q.promptEn;
  }
}

export function getOptionLabel(opt: QuestionOption, lang: LanguageCode = 'en'): string {
  switch (lang) {
    case 'hi': return opt.labelHi || opt.labelEn;
    case 'ta': return opt.labelTa || opt.labelHi || opt.labelEn;
    case 'bn': return opt.labelBn || opt.labelHi || opt.labelEn;
    case 'te': return opt.labelTe || opt.labelHi || opt.labelEn;
    case 'mr': return opt.labelMr || opt.labelHi || opt.labelEn;
    case 'gu': return opt.labelGu || opt.labelHi || opt.labelEn;
    case 'kn': return opt.labelKn || opt.labelHi || opt.labelEn;
    default: return opt.labelEn;
  }
}

/**
 * Calculates a normalized 0–100 Well-Being Index from check-in answers.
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
 * Generates an empathetic, non-clinical AI reflection based on scores and user input across all languages.
 */
export function generateReflectiveSummary(
  type: CheckInType,
  score: number,
  answers: Record<string, number | string>,
  lang: LanguageCode = 'en'
): { summary: string; crisisDetected: boolean } {
  const openText = String(answers.q_init_open || answers.p_open || '').toLowerCase();
  
  const crisisKeywords = ['suicide', 'kill myself', 'end my life', "don't want to live", 'मरना', 'आत्महत्या', 'जिंदगी खत्म', 'தற்கொலை', 'আত্মহত্যা', 'ఆత్మహత్య', 'आत्महत्या'];
  const crisisDetected = crisisKeywords.some((kw) => openText.includes(kw)) || score <= 20;

  if (crisisDetected) {
    if (lang === 'hi') {
      return {
        summary: "हम देख सकते हैं कि आप इस समय बहुत भारी भावनात्मक दौर से गुजर रहे हैं। कृपया याद रखें कि आप अकेले नहीं हैं और तुरंत सहायता उपलब्ध है।",
        crisisDetected: true,
      };
    }
    if (lang === 'ta') {
      return {
        summary: "நீங்கள் தற்போது அதிக மன அழுத்தத்தில் இருப்பது தெரிகிறது. நீங்கள் தனியாக இல்லை என்பதை நினைவில் கொள்ளுங்கள், உடனடி உதவி இலவசமாகக் கிடைக்கிறது.",
        crisisDetected: true,
      };
    }
    if (lang === 'bn') {
      return {
        summary: "আমরা বুঝতে পারছি যে আপনি খুব কঠিন সময়ের মধ্য দিয়ে যাচ্ছেন। মনে রাখবেন আপনি একা নন, অবিলম্বে সহায়তা পাওয়া সম্ভব।",
        crisisDetected: true,
      };
    }
    if (lang === 'te') {
      return {
        summary: "మీరు ప్రస్తుతం చాలా కష్టమైన దశలో ఉన్నారని మేము అర్థం చేసుకోగలము. మీరు ఒంటరిగా లేరని గుర్తుంచుకోండి, తక్షణ సహాయం అందుబాటులో ఉంది.",
        crisisDetected: true,
      };
    }
    if (lang === 'mr') {
      return {
        summary: "आम्ही समजू शकतो की तुम्ही खूप कठीण भावनिक टप्प्यातून जात आहात. लक्षात ठेवा तुम्ही एकटे नाही आहात आणि त्वरित मदत उपलब्ध आहे.",
        crisisDetected: true,
      };
    }
    if (lang === 'gu') {
      return {
        summary: "અમે સમજી શકીએ છીએ કે તમે ખૂબ મુશ્કેલ તબક્કામાંથી પસાર થઈ રહ્યા છો. યાદ રાખો કે તમે એકલા નથી અને તાત્કાલિક સહાય ઉપલબ્ધ છે.",
        crisisDetected: true,
      };
    }
    if (lang === 'kn') {
      return {
        summary: "ನೀವು ಪ್ರಸ್ತುತ ಕಷ್ಟದ ಹಂತದಲ್ಲಿದ್ದೀರಿ ಎಂದು ನಾವು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದು. ನೀವು ಒಂಟಿಯಾಗಿಲ್ಲ ಎಂಬುದನ್ನು ನೆನಪಿಡಿ, ತಕ್ಷಣದ ನೆರವು ಲಭ್ಯವಿದೆ.",
        crisisDetected: true,
      };
    }
    return {
      summary: "It sounds like you're carrying a very heavy burden right now. Please remember that you don't have to navigate this alone, and free, compassionate support is always available.",
      crisisDetected: true,
    };
  }

  if (score < 45) {
    if (lang === 'hi') return { summary: "ऐसा लग रहा है कि हाल के दिनों में पढ़ाई या दिनचर्या का दबाव काफी ज्यादा रहा है। खुद पर नरमी बरतें और थोड़ा विश्राम अवश्य लें।", crisisDetected: false };
    if (lang === 'ta') return { summary: "சமீபத்தில் பணி அல்லது படிப்பின் அழுத்தம் அதிகமாக இருந்ததாகத் தெரிகிறது. உங்கள் மீது அன்பாக இருங்கள், சிறிது ஓய்வெடுங்கள்.", crisisDetected: false };
    if (lang === 'bn') return { summary: "মনে হচ্ছে সাম্প্রতিক সময়ে আপনার ওপর পড়াশোনা বা কাজের চাপ বেশি ছিল। নিজের প্রতি যত্নবান হোন এবং বিশ্রাম নিন।", crisisDetected: false };
    if (lang === 'te') return { summary: "ఇటీవలి రోజుల్లో ఒత్తిడి ఎక్కువగా ఉన్నట్లు కనిపిస్తోంది. మీ పట్ల దయగా ఉండండి మరియు కొంత విశ్రాంతి తీసుకోండి.", crisisDetected: false };
    if (lang === 'mr') return { summary: "असे वाटते की अलीकडच्या काळात कामाचा किंवा अभ्यासाचा ताण खूप जास्त होता. स्वतःची काळजी घ्या आणि विश्रांती घ्या.", crisisDetected: false };
    if (lang === 'gu') return { summary: "એવું લાગે છે કે તાજેતરમાં અભ્યાસ કે કામનું દબાણ વધુ રહ્યું છે. તમારી સંભાળ રાખો અને થોડો આરામ કરો.", crisisDetected: false };
    if (lang === 'kn') return { summary: "ಇತ್ತೀಚಿನ ದಿನಗಳಲ್ಲಿ ಒತ್ತಡ ಹೆಚ್ಚಾಗಿದೆ ಎಂದು ತೋರುತ್ತದೆ. ನಿಮ್ಮ ಬಗ್ಗೆ ಕಾಳಜಿ ವಹಿಸಿ ಮತ್ತು ಸ್ವಲ್ಪ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.", crisisDetected: false };
    return { summary: "It appears you've been experiencing high pressure and fatigue recently. Give yourself permission to pause and take gentle moments for rest.", crisisDetected: false };
  }

  if (score < 70) {
    if (lang === 'hi') return { summary: "आपकी मनोदशा संतुलित लग रही है, हालांकि कुछ तनाव के क्षण भी हैं। नियमित छोटी राहत तकनीकें आपके तालमेल को बनाए रखने में मदद करेंगी।", crisisDetected: false };
    if (lang === 'ta') return { summary: "உங்கள் மனநிலை சீராக உள்ளது, இருப்பினும் சில அழுத்தங்கள் உள்ளன. சிறிய சுவாசப் பயிற்சிகள் உங்கள் சமநிலையைத் தக்கவைக்க உதவும்.", crisisDetected: false };
    if (lang === 'bn') return { summary: "আপনার মানসিক অবস্থা সন্তোষজনক, তবে সামান্য চাপ রয়েছে। নিয়মিত ছোট শ্বাস-প্রশ্বাসের ব্যায়াম আপনাকে সাহায্য করবে।", crisisDetected: false };
    if (lang === 'te') return { summary: "మీ మానసిక స్థితి సమతుల్యంగా ఉంది, అయితే కొన్ని ఒత్తిడి క్షణాలు ఉన్నాయి. శ్వಾಸ వ్యాయామాలు మీకు సహాయపడతాయి.", crisisDetected: false };
    if (lang === 'mr') return { summary: "तुमची मनस्थिती संतुलित दिसत आहे, तरीही काही ताणाचे क्षण आहेत. नियमित लहान व्यायाम तुम्हाला मदत करतील.", crisisDetected: false };
    if (lang === 'gu') return { summary: "તમારો મૂડ સંતુલિત લાગે છે, જોકે થોડો તણાવ છે. નિયમિત શ્વાસ લેવાની કસરતો તમને મદદ કરશે.", crisisDetected: false };
    if (lang === 'kn') return { summary: "ನಿಮ್ಮ ಮನಸ್ಥಿತಿ ಸಮತೋಲನದಲ್ಲಿದೆ, ಆದಾಗ್ಯೂ ಸ್ವಲ್ಪ ಒತ್ತಡವಿದೆ. ಸರಳ ಉಸಿರಾಟದ ವ್ಯಾಯಾಮಗಳು ನಿಮಗೆ ನೆರವಾಗುತ್ತವೆ.", crisisDetected: false };
    return { summary: "Your emotional rhythm shows a steady baseline with mild stress points. Practicing brief breathing exercises can help sustain your focus.", crisisDetected: false };
  }

  if (lang === 'hi') return { summary: "आप सकारात्मक और शांत महसूस कर रहे हैं। अपनी इस अच्छी लय को बनाए रखें और अपनी ऊर्जा का आनंद लें।", crisisDetected: false };
  if (lang === 'ta') return { summary: "நீங்கள் நேர்மறையாகவும் அமைதியாகவும் உணர்கிறீர்கள். உங்கள் இந்த நல்ல ஆற்றலைத் தொடர்ந்து அனுபவிக்கவும்.", crisisDetected: false };
  if (lang === 'bn') return { summary: "আপনি ইতিবাচক ও শান্ত অনুভব করছেন। আপনার এই সুন্দর ছন্দ বজায় রাখুন।", crisisDetected: false };
  if (lang === 'te') return { summary: "మీరు సానుకూలంగా మరియు ప్రశాంతంగా ఉన్నారు. మీ ఈ ఉత్తేజాన్ని కొనసాగించండి.", crisisDetected: false };
  if (lang === 'mr') return { summary: "तुम्ही सकारात्मक आणि शांत अनुभवत आहात. तुमची ही लय अशीच पुढे चालू ठेवा.", crisisDetected: false };
  if (lang === 'gu') return { summary: "તમે સકારાત્મક અને શાંત અનુભવી રહ્યા છો. આ સુંદર લય જાળવી રાખો.", crisisDetected: false };
  if (lang === 'kn') return { summary: "ನೀವು ಸಕಾರಾತ್ಮಕ ಮತ್ತು ಪ್ರಶಾಂತವಾಗಿದ್ದೀರಿ. ಈ ಉತ್ತಮ ಲಯವನ್ನು ಮುಂದುವರಿಸಿ.", crisisDetected: false };
  return { summary: "You are experiencing a peaceful, grounded mindset. Keep embracing this restorative energy as you go through your day.", crisisDetected: false };
}

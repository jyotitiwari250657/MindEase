import { en, type TranslationKey } from './en';

export const hi: Record<TranslationKey, string> = {
  // Brand & General
  brand_name: "MindEase",
  brand_tagline: "तूफान आने से पहले, हम खामोशी को पहचानते हैं।",
  safety_banner_note: "MindEase एक सहायक मानसिक-स्वास्थ्य साथी है, क्लिनिकल उपचार का विकल्प नहीं। संकट की स्थिति में कृपया तुरंत 24×7 हेल्पलाइन से संपर्क करें।",
  emergency_call_112: "आपातकालीन सहायता (112)",
  cancel: "रद्द करें",
  submit: "जमा करें",
  save: "सहेजें",
  delete: "हटाएं",
  close: "बंद करें",
  back: "पीछे",
  next: "आगे",
  finish: "समाप्त",
  loading: "लोड हो रहा है...",
  view_all: "सभी देखें",
  start: "शुरू करें",
  explore: "देखें",

  // Nav
  nav_home: "होम",
  nav_checkins: "चेक-इन",
  nav_chat: "AI साथी",
  nav_resources: "हेल्पलाइन",
  nav_tools: "राहत तकनीकें",
  nav_settings: "सेटिंग्स",
  nav_start_checkin: "चेक-इन शुरू करें",

  // Landing
  landing_badge: "भारतीय छात्रों के लिए 24×7 निःशुल्क मानसिक स्वास्थ्य AI साथी",
  landing_cta_google: "Google से आगे बढ़ें",
  landing_subtext: "हमेशा मुफ़्त • पूरी तरह निजी व सुरक्षित • English और हिन्दी में उपलब्ध",
  landing_feature_1_title: "सहज प्रारंभिक चेक-इन",
  landing_feature_1_desc: "तनाव बढ़ने से पहले ही उसकी पहचान करने के लिए सरल मूड चेक-इन।",
  landing_feature_2_title: "सहानुभूतिपूर्ण AI साथी",
  landing_feature_2_desc: "24×7 सुरक्षित स्पेस, जहाँ आप लिखकर या दस्तावेज़/तस्वीर जोड़कर बात कर सकते हैं।",
  landing_feature_3_title: "सीधी हेल्पलाइन से जुड़ाव",
  landing_feature_3_desc: "किरण और टेली-मानस जैसी विश्वसनीय भारतीय राष्ट्रीय हेल्पलाइन से एक टैप में जुड़ें।",

  // Onboarding Language
  onboarding_lang_title: "अपनी पसंदीदा भाषा चुनें",
  onboarding_lang_subtitle: "MindEase आपसे उसी भाषा में बातचीत करेगा जिसमें आप सबसे अधिक सहज महसूस करते हैं।",
  lang_en_label: "English",
  lang_en_native: "English",
  lang_hi_label: "Hindi",
  lang_hi_native: "हिन्दी",

  // Onboarding Welcome & Baseline Assessment
  onboarding_welcome_title: "अपने शांत और सुरक्षित स्पेस में आपका स्वागत है।",
  onboarding_welcome_desc: "आइए 2 मिनट का प्रारंभिक चेक-इन करें ताकि आपका साथी आपकी मनोदशा को अच्छी तरह समझ सके।",
  onboarding_begin_btn: "बेसलाइन चेक-इन शुरू करें",
  onboarding_step_of: "प्रश्न {current} / {total}",
  onboarding_open_prompt: "क्या आज आपके मन में कोई विशेष बात चल रही है? (वैकल्पिक)",
  onboarding_open_placeholder: "उदा. आने वाली परीक्षाएं, अकेलापन, क्लास के बाद थकान...",
  onboarding_analyzing_title: "आपके उत्तरों का विश्लेषण...",
  onboarding_analyzing_desc: "आपकी मनोदशा का प्रारंभिक स्नैपशॉट तैयार किया जा रहा है...",

  // Snapshot / Baseline Result
  snapshot_title: "आपका प्रारंभिक स्नैपशॉट",
  snapshot_index_label: "प्रारंभिक स्वास्थ्य सूचकांक (Well-Being Index)",
  snapshot_cta_dashboard: "डैशबोर्ड पर जाएं",
  snapshot_cta_chat: "साथी से बात करें",

  // Home Dashboard
  dash_greeting_morning: "सुप्रभात",
  dash_greeting_afternoon: "शुभ दोपहर",
  dash_greeting_evening: "शुभ संध्या",
  dash_hero_checkin_title: "आप इस समय कैसा महसूस कर रहे हैं?",
  dash_hero_checkin_desc: "अपने तनाव और मूड के तालमेल को समझने के लिए 60 सेकंड का चेक-इन करें।",
  dash_hero_checkin_btn: "अभी चेक-इन करें",
  dash_trend_title: "आपकी भावनात्मक लय",
  dash_trend_empty: "मूड का रुझान देखने के लिए कुछ और बार चेक-इन करें।",
  dash_quick_tools_title: "त्वरित राहत तकनीकें",
  dash_chat_fab_label: "AI से बात करें",
  dash_helpline_banner_title: "किसी पेशेवर काउंसलर से बात करनी है?",
  dash_helpline_banner_desc: "निःशुल्क और गोपनीय भारतीय हेल्पलाइन 24×7 उपलब्ध हैं।",
  dash_helpline_banner_btn: "हेल्पलाइन देखें",

  // Check-In Flow
  checkin_periodic_title: "आवधिक भावनात्मक चेक-इन",
  checkin_complete_title: "चेक-इन पूरा हुआ",
  checkin_wellbeing_score: "स्वास्थ्य सूचकांक",
  checkin_ai_summary_title: "साथी का विचार व विश्लेषण",
  checkin_trend_vs_last: "हालिया रुझान",
  checkin_cta_tools: "राहत तकनीकें देखें",
  checkin_cta_chat: "इस बारे में चैट करें",

  // Check-In History
  history_title: "चेक-इन इतिहास",
  history_empty_title: "अभी तक कोई चेक-इन दर्ज नहीं हुआ",
  history_empty_desc: "अपनी मानसिक यात्रा को ट्रैक करने के लिए पहला चेक-इन करें।",

  // Chat
  chat_header_title: "MindEase AI साथी",
  chat_header_status: "24×7 सुरक्षित व मददगार",
  chat_placeholder: "अपने मन की बात कहें... (या नोट्स/फ़ोटो जोड़ें)",
  chat_send: "भेजें",
  chat_attach_title: "दस्तावेज़ या तस्वीर जोड़ें",
  chat_attach_desc: "PDF, नोट्स या इमेज (20MB तक) जोड़ें ताकि आपका साथी उसे समझ सके।",
  chat_suggestions_title: "सुझाए गए विषय:",
  chat_chip_exam_stress: "मुझे परीक्षा के दबाव से बहुत तनाव हो रहा है",
  chat_chip_breathing: "क्या आप मुझे सांस लेने का त्वरित व्यायाम करा सकते हैं?",
  chat_chip_sleep: "आज रात मुझे नींद नहीं आ रही है",
  chat_chip_lonely: "हाल ही में मुझे अकेलापन महसूस हो रहा है",
  chat_crisis_alert_title: "तुरंत सहायता उपलब्ध है",
  chat_crisis_alert_desc: "आपको अकेले यह सब सहने की ज़रूरत नहीं है। कृपया इन निःशुल्क 24×7 हेल्पलाइन से संपर्क करने पर विचार करें:",
  chat_new_conv: "नई बातचीत",
  chat_clear_confirm: "क्या आप वाकई इस बातचीत को हटाना चाहते हैं?",

  // Resources
  resources_title: "निःशुल्क भारतीय मानसिक स्वास्थ्य हेल्पलाइन",
  resources_subtitle: "भारत भर में 24×7 निःशुल्क और प्रमाणित सहायता संस्थाएं। सीधे कॉल करने के लिए टैप करें।",
  res_category_all: "सभी",
  res_category_helplines: "राष्ट्रीय हेल्पलाइन",
  res_category_chat: "ऑनलाइन काउंसलिंग",
  res_call_now: "कॉल करें",
  res_visit_site: "वेबसाइट खोलें",
  res_copy_number: "नंबर कॉपी करें",
  res_copied: "कॉपी हो गया!",

  // Coping Tools
  tools_title: "प्रमाणित राहत व विश्राम तकनीकें",
  tools_subtitle: "तनाव या घबराहट के क्षणों में मन को शांत करने के लिए सरल और प्रभावी अभ्यास।",
  tools_start_exercise: "अभ्यास शुरू करें",
  tools_inhale: "धीरे-धीरे सांस अंदर लें",
  tools_hold: "सांस रोक कर रखें",
  tools_exhale: "आराम से सांस बाहर छोड़ें",
  tools_rest: "विश्राम करें",
  tools_completed_cheer: "खुद को समय देने के लिए बहुत बढ़िया!",

  // Settings & Deletion
  settings_title: "अकाउंट और गोपनीयता सेटिंग्स",
  settings_profile_title: "आपकी न्यूनतम प्रोफ़ाइल",
  settings_name_label: "प्रदर्शन नाम (वैकल्पिक)",
  settings_lang_label: "इंटरफ़ेस की भाषा",
  settings_data_title: "डेटा संप्रभुता (Data Sovereignty)",
  settings_download_btn: "मेरा डेटा डाउनलोड करें (JSON)",
  settings_download_desc: "अपने सभी चेक-इन सारांश, प्रोफ़ाइल डेटा और चैट इतिहास की एक प्रति डाउनलोड करें।",
  settings_delete_title: "अकाउंट हटाना (Account Deletion)",
  settings_delete_desc: "72 घंटों के भीतर अपने अकाउंट और सभी डेटा को स्थायी रूप से हटाने का अनुरोध करें।",
  settings_delete_btn: "अकाउंट हटाने का अनुरोध करें",
  settings_sign_out: "साइन आउट",

  // Deletion Modal
  delete_modal_title: "अकाउंट हटाने का अनुरोध",
  delete_modal_warning: "आपका अकाउंट 72 घंटों के भीतर स्थायी रूप से हटा दिया जाएगा। इस दौरान आप कभी भी इसे रद्द कर सकते हैं।",
  delete_modal_reason_label: "कृपया बताएं कि आप क्यों छोड़ रहे हैं (आवश्यक, कम से कम 10 अक्षर):",
  delete_modal_reason_placeholder: "उदा. अब इस ऐप की ज़रूरत नहीं है / सिर्फ टेस्ट कर रहा था...",
  delete_modal_confirm_btn: "72-घंटे में हटाने की पुष्टि करें",
  delete_banner_active: "अकाउंट {hours} घंटों में स्थायी रूप से हटा दिया जाएगा।",
  delete_banner_cancel_btn: "हटाने का अनुरोध रद्द करें",
  delete_cancelled_toast: "हटाने का अनुरोध रद्द कर दिया गया है। आपका अकाउंट सक्रिय रहेगा।",
};

import type { TranslationKey } from './en';

export const bn: Record<TranslationKey, string> = {
  // Brand & General
  brand_name: "MindEase",
  brand_tagline: "ঝড়ের আগে, আমরা নীরবতাকে উপলব্ধি করি।",
  safety_banner_note: "MindEase একটি মানসিক সুস্থতার সহায়ক প্ল্যাটফর্ম, চিকিৎসার বিকল্প নয়। জরুরি প্রয়োজনে অবিলম্বে ২৪×৭ হেল্পলাইনে যোগাযোগ করুন।",
  emergency_call_112: "জরুরি সহায়তা (১১২)",
  cancel: "বাতিল",
  submit: "জমা দিন",
  save: "সংরক্ষণ",
  delete: "মুছুন",
  close: "বন্ধ করুন",
  back: "ফিরে যান",
  next: "পরবর্তী",
  finish: "সম্পন্ন",
  loading: "লোড হচ্ছে...",
  view_all: "সব দেখুন",
  start: "শুরু করুন",
  explore: "অন্বেষণ করুন",

  // Nav
  nav_home: "হোম",
  nav_checkins: "চেক-ইন",
  nav_chat: "AI সঙ্গী",
  nav_resources: "হেল্পলাইন",
  nav_tools: "শান্তির ব্যায়াম",
  nav_settings: "সেটিংস",
  nav_start_checkin: "চেক-ইন শুরু করুন",

  // Landing
  landing_badge: "ভারতীয় তরুণদের জন্য ২৪×৭ বিনামূল্যে মানসিক স্বাস্থ্য AI",
  landing_cta_google: "Google দিয়ে এগিয়ে যান",
  landing_subtext: "সর্বদা বিনামূল্যে • সম্পূর্ণ নিরাপদ ও গোপনীয় • বহু ভাষায় উপলব্ধ",
  landing_feature_1_title: "সহজ প্রাথমিক চেক-ইন",
  landing_feature_1_desc: "চাপ বাড়ার আগেই মন বোঝার সহজ চেক-ইন।",
  landing_feature_2_title: "সহানুভূতিশীল AI সঙ্গী",
  landing_feature_2_desc: "Gemini AI দ্বারা পরিচালিত ২৪×৭ সুরক্ষিত কথোপকথন।",
  landing_feature_3_title: "সরাসরি হেল্পলাইন সংযোগ",
  landing_feature_3_desc: "Tele-MANAS এবং Kiran-এর মতো হেল্পলাইনে এক ট্যাপে কল করুন।",

  // Onboarding Language
  onboarding_lang_title: "আপনার পছন্দের ভাষা নির্বাচন করুন",
  onboarding_lang_subtitle: "MindEase আপনার সবচেয়ে পছন্দের ও আরামদায়ক ভাষায় কথা বলবে।",
  lang_en_label: "English",
  lang_en_native: "English",
  lang_hi_label: "Hindi",
  lang_hi_native: "हिन्दी",

  // Onboarding Welcome & Baseline Assessment
  onboarding_welcome_title: "আপনার শান্তির জগতে স্বাগতম।",
  onboarding_welcome_desc: "আপনার মানসিক অবস্থা বুঝতে একটি ২ মিনিটের প্রাথমিক চেক-ইন করি।",
  onboarding_begin_btn: "প্রাথমিক চেক-ইন শুরু করুন",
  onboarding_step_of: "প্রশ্ন {current} / {total}",
  onboarding_open_prompt: "আজ কি বিশেষ কিছু মনে হচ্ছে? (ঐচ্ছিক)",
  onboarding_open_placeholder: "যেমন, পরীক্ষার চাপ, নিঃসঙ্গতা, ক্লান্ত লাগা...",
  onboarding_analyzing_title: "আপনার উত্তরগুলি বোঝা হচ্ছে...",
  onboarding_analyzing_desc: "আপনার মানসিক সুস্থতার স্ন্যাপশট তৈরি হচ্ছে...",

  // Snapshot / Baseline Result
  snapshot_title: "আপনার মানসিক সুস্থতার স্ন্যাপশট",
  snapshot_index_label: "প্রাথমিক সুস্থতা সূচক",
  snapshot_cta_dashboard: "ড্যাশবোর্ডে যান",
  snapshot_cta_chat: "সঙ্গীর সাথে কথা বলুন",

  // Home Dashboard
  dash_greeting_morning: "সুপ্রভাত",
  dash_greeting_afternoon: "শুভ অপরাহ্ন",
  dash_greeting_evening: "শুভ সন্ধ্যা",
  dash_hero_checkin_title: "এখন আপনার কেমন লাগছে?",
  dash_hero_checkin_desc: "আপনার মানসিক চাপ ট্র্যাক করতে ৬০ সেকেন্ডের একটি চেক-ইন করুন।",
  dash_hero_checkin_btn: "এখনই চেক-ইন করুন",
  dash_trend_title: "আপনার মানসিক অবস্থা",
  dash_trend_empty: "আপনার মেজাজ ট্র্যাক করতে আরও কয়েকবার চেক-ইন করুন।",
  dash_quick_tools_title: "দ্রুত শান্তির উপায়",
  dash_chat_fab_label: "AI-র সাথে কথা বলুন",
  dash_helpline_banner_title: "কাউন্সেলরের সাথে কথা বলতে চান?",
  dash_helpline_banner_desc: "২৪×৭ বিনামূল্যে ও গোপনীয় ভারতীয় হেল্পলাইন উপলব্ধ।",
  dash_helpline_banner_btn: "হেল্পলাইন দেখুন",

  // Check-In Flow
  checkin_periodic_title: "নিয়মিত মানসিক চেক-ইন",
  checkin_complete_title: "চেক-ইন সম্পন্ন হয়েছে",
  checkin_wellbeing_score: "সুস্থতা সূচক",
  checkin_ai_summary_title: "AI সঙ্গীর পর্যালোচনা",
  checkin_trend_vs_last: "সাম্প্রতিক চেক-ইনের সাথে তুলনা",
  checkin_cta_tools: "শান্তির উপায় দেখুন",
  checkin_cta_chat: "এই বিষয়ে কথা বলুন",

  // Check-In History
  history_title: "চেক-ইন ইতিহাস",
  history_empty_title: "এখনও কোনও চেক-ইন নেই",
  history_empty_desc: "মানসিক যাত্রার শুরু করতে প্রথম চেক-ইন করুন।",

  // Chat
  chat_header_title: "MindEase সঙ্গী",
  chat_header_status: "২৪×৭ নিরাপদ ও সহানুভূতিশীল",
  chat_placeholder: "মনের কথা শেয়ার করুন... (বা ছবি যুক্ত করুন)",
  chat_send: "পাঠান",
  chat_attach_title: "ফাইল বা ছবি সংযুক্ত করুন",
  chat_attach_desc: "PDF বা নোট আপলোড করুন।",
  chat_suggestions_title: "প্রস্তাবিত বিষয়সমূহ:",
  chat_chip_exam_stress: "পরীক্ষার চাপে আমি খুব উদ্বিগ্ন বোধ করছি",
  chat_chip_breathing: "আমাকে কি একটি শ্বাস-প্রশ্বাসের ব্যায়াম করাতে পারেন?",
  chat_chip_sleep: "আজ রাতে আমার ঘুম আসছে না",
  chat_chip_lonely: "ইদানীং আমি খুব একা অনুভব করছি",
  chat_crisis_alert_title: "অবিলম্বে সহায়তা উপলব্ধ",
  chat_crisis_alert_desc: "আপনাকে একা কষ্ট পেতে হবে না। অনুগ্রহ করে এই বিনামূল্যের হেল্পলাইনে যোগাযোগ করুন:",
  chat_new_conv: "নতুন কথোপকথন",
  chat_clear_confirm: "আপনি কি নিশ্চিত যে এই কথোপকথনটি মুছতে চান?",

  // Resources
  resources_title: "বিনামূল্যে ভারতীয় মানসিক স্বাস্থ্য হেল্পলাইন",
  resources_subtitle: "ভারতজুড়ে ২৪×৭ বিশ্বস্ত সহায়তা সংস্থা। সরাসরি কল করতে ট্যাপ করুন।",
  res_category_all: "সমস্ত",
  res_category_helplines: "জাতীয় হেল্পলাইন",
  res_category_chat: "অনলাইন কাউন্সেলিং",
  res_call_now: "এখনই কল করুন",
  res_visit_site: "ওয়েবসাইট দেখুন",
  res_copy_number: "নম্বর কপি করুন",
  res_copied: "কপি হয়েছে!",

  // Coping Tools
  tools_title: "মানসিক প্রশান্তির ব্যায়াম",
  tools_subtitle: "মানসিক চাপের মুহূর্তে মনকে শান্ত করার সহজ ও ফলপ্রসূ ব্যায়াম।",
  tools_start_exercise: "ব্যায়াম শুরু করুন",
  tools_inhale: "ধীরে ধীরে শ্বাস নিন",
  tools_hold: "শ্বাস ধরে রাখুন",
  tools_exhale: "ধীরে ধীরে শ্বাস ছাড়ুন",
  tools_rest: "বিশ্রাম নিন",
  tools_completed_cheer: "নিজের জন্য সময় নেওয়ার জন্য আপনাকে সাধুবাদ।",

  // Settings & Deletion
  settings_title: "অ্যাকাউন্ট ও গোপনীয়তা সেটিংস",
  settings_profile_title: "আপনার প্রোফাইল",
  settings_name_label: "প্রদর্শনের নাম (ঐচ্ছিক)",
  settings_lang_label: "ইন্টারফেস ভাষা",
  settings_data_title: "ডেটা সুরক্ষা",
  settings_download_btn: "আমার ডেটা ডাউনলোড করুন (JSON)",
  settings_download_desc: "আপনার সমস্ত চেক-ইন ও চ্যাটের ইতিহাস ডাউনলোড করুন।",
  settings_delete_title: "অ্যাকাউন্ট মুছে ফেলা",
  settings_delete_desc: "৭২ ঘণ্টার মধ্যে অ্যাকাউন্ট স্থায়ীভাবে মুছে ফেলার অনুরোধ করুন।",
  settings_delete_btn: "অ্যাকাউন্ট মোছার অনুরোধ",
  settings_sign_out: "সাইন আউট",

  // Deletion Modal
  delete_modal_title: "অ্যাকাউন্ট মোছার অনুরোধ",
  delete_modal_warning: "৭২ ঘণ্টার মধ্যে আপনার অ্যাকাউন্ট স্থায়ীভাবে মুছে ফেলা হবে।",
  delete_modal_reason_label: "ছেড়ে যাওয়ার কারণ জানান:",
  delete_modal_reason_placeholder: "যেমন, আর প্রয়োজন নেই...",
  delete_modal_confirm_btn: "৭২ ঘণ্টার মধ্যে মুছে ফেলা নিশ্চিত করুন",
  delete_banner_active: "অ্যাকাউন্ট {hours} ঘণ্টার মধ্যে মুছে ফেলা হবে।",
  delete_banner_cancel_btn: "বাতিল করুন",
  delete_cancelled_toast: "আপনার অনুরোধ বাতিল হয়েছে। অ্যাকাউন্ট সক্রিয় রয়েছে।",
};

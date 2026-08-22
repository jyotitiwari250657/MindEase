import type {
  UserProfile,
  CheckIn,
  Conversation,
  ChatMessage,
  DeletionLog,
  LanguageCode,
  CheckInType,
} from '../../types';
import { calculateWellBeingIndex, generateReflectiveSummary } from '../questions/questionBank';

const STORAGE_KEYS = {
  PROFILE: 'mindease_profile',
  CHECKINS: 'mindease_checkins',
  CONVERSATIONS: 'mindease_conversations',
  MESSAGES: 'mindease_messages',
  DELETION_LOG: 'mindease_deletion_log',
};

// Initial Mock Profile
const defaultProfile: UserProfile = {
  id: 'usr_mindease_demo_01',
  email: 'student@mindease.in',
  display_name: 'Aarav',
  avatar_initials: 'A',
  avatar_url: null,
  preferred_language: 'en',
  onboarding_completed: true,
  baseline_wellbeing_index: 68,
  deletion_requested: false,
  deletion_scheduled_at: null,
  deletion_cancelled_at: null,
  deletion_severity: null,
  deletion_alert_sent: false,
  notification_opt_out: false,
  created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  updated_at: new Date().toISOString(),
};

// Initial Seed Check-Ins
const defaultCheckIns: CheckIn[] = [
  {
    id: 'ck_seed_01',
    user_id: defaultProfile.id,
    type: 'initial',
    wellbeing_index: 68,
    answers: { q_init_mood: 4, q_init_stress: 2, q_init_sleep: 3, q_init_social: 4 },
    summary: 'Baseline check-in recorded a balanced emotional state with manageable stress.',
    ai_summary: 'You started with a balanced emotional rhythm. Stress was manageable.',
    crisis_flag: false,
    language: 'en',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ck_seed_02',
    user_id: defaultProfile.id,
    type: 'periodic',
    wellbeing_index: 54,
    answers: { p_mood: 3, p_stress: 4, p_sleep: 2, p_energy: 3, p_focus: 3, p_social: 3 },
    summary: 'Reported noticeable exam stress and disturbed sleep.',
    ai_summary: 'Exam pressure created mild tension. Breathing exercises helped reset your thoughts.',
    crisis_flag: false,
    language: 'en',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ck_seed_03',
    user_id: defaultProfile.id,
    type: 'periodic',
    wellbeing_index: 74,
    answers: { p_mood: 4, p_stress: 2, p_sleep: 4, p_energy: 4, p_focus: 4, p_social: 4 },
    summary: 'Feeling relaxed and energized after a restorative weekend.',
    ai_summary: 'You felt refreshed and in the flow. Steady energy throughout.',
    crisis_flag: false,
    language: 'en',
    created_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
];

// Initial Seed Conversations
const defaultConversations: Conversation[] = [
  {
    id: 'conv_seed_01',
    user_id: defaultProfile.id,
    title: 'Managing Exam Pressure & Sleep',
    language: 'en',
    attachment_count: 0,
    last_message_preview: 'Take gentle care of yourself. Remember to pause between study blocks.',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    last_message_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const defaultMessages: ChatMessage[] = [
  {
    id: 'msg_01',
    conversation_id: 'conv_seed_01',
    role: 'user',
    content: 'Hi, I have a big exam coming up in two days and I feel so restless.',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 1000).toISOString(),
  },
  {
    id: 'msg_02',
    conversation_id: 'conv_seed_01',
    role: 'assistant',
    content:
      "I hear you. Exam pressure can feel really intense, especially in the final few days. Remember that feeling anxious is a natural reaction when something matters to you. Would you like to try a quick 3-minute Box Breathing exercise together to calm your nervous system, or would you prefer to break down what's worrying you the most?",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 3000).toISOString(),
  },
];

export class MockBackendEngine {
  // Profiles
  static getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (data) return JSON.parse(data);
    } catch {
      // LocalStorage fallback
    }
    return defaultProfile;
  }

  static saveProfile(profile: UserProfile): void {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }

  static updateLanguage(lang: LanguageCode): UserProfile {
    const p = this.getProfile();
    p.preferred_language = lang;
    p.updated_at = new Date().toISOString();
    this.saveProfile(p);
    return p;
  }

  static completeOnboarding(displayName?: string, baselineScore?: number): UserProfile {
    const p = this.getProfile();
    p.onboarding_completed = true;
    if (displayName) p.display_name = displayName;
    if (baselineScore !== undefined) p.baseline_wellbeing_index = baselineScore;
    p.updated_at = new Date().toISOString();
    this.saveProfile(p);
    return p;
  }

  // Check-Ins
  static getCheckIns(): CheckIn[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHECKINS);
      if (data) return JSON.parse(data);
    } catch {
      // LocalStorage fallback
    }
    return defaultCheckIns;
  }

  static submitCheckIn(
    type: CheckInType,
    answers: Record<string, number | string>,
    lang: LanguageCode
  ): CheckIn {
    const list = this.getCheckIns();
    const score = calculateWellBeingIndex(type, answers);
    const reflection = generateReflectiveSummary(type, score, answers, lang);

    const newCheckIn: CheckIn = {
      id: `ck_${Date.now()}`,
      user_id: this.getProfile().id,
      type,
      wellbeing_index: score,
      answers,
      summary: reflection.summary,
      ai_summary: reflection.summary,
      crisis_flag: reflection.crisisDetected,
      language: lang,
      created_at: new Date().toISOString(),
    };

    list.unshift(newCheckIn);
    localStorage.setItem(STORAGE_KEYS.CHECKINS, JSON.stringify(list));

    // Update profile baseline if initial
    if (type === 'initial') {
      const p = this.getProfile();
      p.baseline_wellbeing_index = score;
      this.saveProfile(p);
    }

    return newCheckIn;
  }

  // Conversations & Messages
  static getConversations(): Conversation[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
      if (data) return JSON.parse(data);
    } catch {}
    return defaultConversations;
  }

  static createConversation(title?: string, lang: LanguageCode = 'en'): Conversation {
    const convs = this.getConversations();
    const newConv: Conversation = {
      id: `conv_${Date.now()}`,
      user_id: this.getProfile().id,
      title: title || (lang === 'hi' ? 'नई बातचीत' : 'New Conversation'),
      language: lang,
      attachment_count: 0,
      last_message_preview: '',
      created_at: new Date().toISOString(),
      last_message_at: new Date().toISOString(),
    };
    convs.unshift(newConv);
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(convs));
    return newConv;
  }

  static deleteConversation(id: string): void {
    const convs = this.getConversations().filter((c) => c.id !== id);
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(convs));

    const msgs = this.getMessages(id);
    const allMsgs = this.getAllMessages().filter((m) => m.conversation_id !== id);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(allMsgs));
  }

  static getAllMessages(): ChatMessage[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      if (data) return JSON.parse(data);
    } catch {}
    return defaultMessages;
  }

  static getMessages(conversationId: string): ChatMessage[] {
    return this.getAllMessages().filter((m) => m.conversation_id === conversationId);
  }

  static sendMessage(
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    attachment?: { url: string; type: 'image' | 'pdf' | 'document'; name: string }
  ): ChatMessage {
    const all = this.getAllMessages();
    const msg: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      conversation_id: conversationId,
      role,
      content,
      attachment_url: attachment?.url || null,
      attachment_type: attachment?.type || null,
      attachment_name: attachment?.name || null,
      created_at: new Date().toISOString(),
    };

    all.push(msg);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(all));

    // Update conversation preview
    const convs = this.getConversations();
    const idx = convs.findIndex((c) => c.id === conversationId);
    if (idx !== -1) {
      convs[idx].last_message_preview = content.substring(0, 80);
      convs[idx].last_message_at = msg.created_at;
      if (attachment) {
        convs[idx].attachment_count = (convs[idx].attachment_count || 0) + 1;
      }
      localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(convs));
    }

    return msg;
  }

  // Deletion Request Flow (72-hour window)
  static requestAccountDeletion(reason: string): UserProfile {
    const p = this.getProfile();
    p.deletion_requested = true;
    p.deletion_scheduled_at = new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString();
    p.deletion_cancelled_at = null;
    p.deletion_severity = 'none'; // Initial severity assessment placeholder
    p.updated_at = new Date().toISOString();
    this.saveProfile(p);

    // Write deletion log
    const logs: DeletionLog[] = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.DELETION_LOG) || '[]'
    );
    logs.push({
      id: `del_${Date.now()}`,
      user_id: p.id,
      reason,
      requested_at: new Date().toISOString(),
      cancelled_at: null,
      purged_at: null,
    });
    localStorage.setItem(STORAGE_KEYS.DELETION_LOG, JSON.stringify(logs));

    return p;
  }

  static cancelAccountDeletion(): UserProfile {
    const p = this.getProfile();
    p.deletion_requested = false;
    p.deletion_scheduled_at = null;
    p.deletion_cancelled_at = new Date().toISOString();
    p.updated_at = new Date().toISOString();
    this.saveProfile(p);

    return p;
  }

  // "Download My Data" Export (JSON)
  static exportUserData(): string {
    const profile = this.getProfile();
    const checkins = this.getCheckIns();
    const conversations = this.getConversations();
    const messages = this.getAllMessages();

    const exportBundle = {
      export_version: '1.0',
      exported_at: new Date().toISOString(),
      user: {
        id: profile.id,
        email: profile.email,
        display_name: profile.display_name,
        preferred_language: profile.preferred_language,
        baseline_wellbeing_index: profile.baseline_wellbeing_index,
        created_at: profile.created_at,
      },
      checkins: checkins.map((c) => ({
        id: c.id,
        type: c.type,
        wellbeing_index: c.wellbeing_index,
        summary: c.summary,
        created_at: c.created_at,
      })),
      conversations: conversations.map((conv) => ({
        id: conv.id,
        title: conv.title,
        language: conv.language,
        created_at: conv.created_at,
        messages: messages
          .filter((m) => m.conversation_id === conv.id)
          .map((m) => ({
            role: m.role,
            content: m.content,
            attachment_name: m.attachment_name,
            attachment_type: m.attachment_type,
            created_at: m.created_at,
          })),
      })),
    };

    return JSON.stringify(exportBundle, null, 2);
  }
}

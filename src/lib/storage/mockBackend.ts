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
import { supabase } from '../supabaseClient';

const STORAGE_KEYS = {
  PROFILE: 'mindease_profile',
  CHECKINS: 'mindease_checkins',
  CONVERSATIONS: 'mindease_conversations',
  MESSAGES: 'mindease_messages',
  DELETION_LOG: 'mindease_deletion_log',
};

function generateUUID(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Initial Mock Profile
const defaultProfile: UserProfile = {
  id: '00000000-0000-4000-a000-000000000001',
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
    id: '11111111-1111-4000-a000-000000000001',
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
    id: '11111111-1111-4000-a000-000000000002',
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
    id: '11111111-1111-4000-a000-000000000003',
    user_id: defaultProfile.id,
    type: 'periodic',
    wellbeing_index: 74,
    answers: { p_mood: 4, p_stress: 2, p_sleep: 4, p_energy: 4, p_focus: 4, p_social: 4 },
    summary: 'Restored steady emotional balance after practicing grounding exercises.',
    ai_summary: 'Your emotional state rebounded nicely with restful sleep and lower tension.',
    crisis_flag: false,
    language: 'en',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Initial Conversations
const defaultConversations: Conversation[] = [
  {
    id: '22222222-2222-4000-a000-000000000001',
    user_id: defaultProfile.id,
    title: 'Exam Pressure & Sleep Check',
    language: 'en',
    attachment_count: 0,
    last_message_preview: 'Take a gentle breath with me...',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    last_message_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Initial Messages
const defaultMessages: ChatMessage[] = [
  {
    id: '33333333-3333-4000-a000-000000000001',
    conversation_id: '22222222-2222-4000-a000-000000000001',
    role: 'assistant',
    content:
      "Hello, I'm your MindEase companion. Whether you're navigating exam anxiety, late-night thoughts, or just need a safe space to breathe, I'm here without any judgment. How are you feeling right now?",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class MockBackendEngine {
  // Profiles
  static getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (data) {
        const parsed = JSON.parse(data);
        if (!parsed.id || !parsed.id.includes('-')) {
          parsed.id = defaultProfile.id;
          localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(parsed));
        }
        return parsed;
      }
    } catch {
      // LocalStorage fallback
    }
    return defaultProfile;
  }

  static saveProfile(profile: UserProfile): void {
    if (!profile.id || !profile.id.includes('-')) {
      profile.id = defaultProfile.id;
    }
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));

    // Real-time Supabase sync
    Promise.resolve(
      supabase.from('profiles').upsert({
        id: profile.id,
        email: profile.email || 'user@mindease.in',
        display_name: profile.display_name,
        avatar_initials: profile.avatar_initials,
        avatar_url: profile.avatar_url,
        preferred_language: profile.preferred_language,
        onboarding_completed: profile.onboarding_completed,
        baseline_wellbeing_index: profile.baseline_wellbeing_index,
        deletion_requested: profile.deletion_requested,
        deletion_scheduled_at: profile.deletion_scheduled_at,
        deletion_cancelled_at: profile.deletion_cancelled_at,
        deletion_severity: profile.deletion_severity,
        deletion_alert_sent: profile.deletion_alert_sent,
        notification_opt_out: profile.notification_opt_out,
        updated_at: profile.updated_at || new Date().toISOString(),
      })
    ).catch(() => {});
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
    const profile = this.getProfile();

    const newCheckIn: CheckIn = {
      id: generateUUID(),
      user_id: profile.id,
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
      profile.baseline_wellbeing_index = score;
      this.saveProfile(profile);
    }

    // Real-time Supabase sync
    this.saveProfile(profile);
    Promise.resolve(
      supabase.from('checkins').insert({
        id: newCheckIn.id,
        user_id: profile.id,
        type: newCheckIn.type,
        wellbeing_index: newCheckIn.wellbeing_index,
        answers: newCheckIn.answers,
        summary: newCheckIn.summary,
        ai_summary: newCheckIn.ai_summary,
        crisis_flag: newCheckIn.crisis_flag,
        language: newCheckIn.language,
        created_at: newCheckIn.created_at,
      })
    ).catch(() => {});

    return newCheckIn;
  }

  // Conversations & Messages
  static getConversations(): Conversation[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
      if (data) {
        const parsed: Conversation[] = JSON.parse(data);
        let changed = false;
        parsed.forEach((c) => {
          if (!c.id || !c.id.includes('-')) {
            c.id = generateUUID();
            changed = true;
          }
        });
        if (changed) {
          localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(parsed));
        }
        return parsed;
      }
    } catch {}
    return defaultConversations;
  }

  static createConversation(title?: string, lang: LanguageCode = 'en'): Conversation {
    const convs = this.getConversations();
    const profile = this.getProfile();
    const newConv: Conversation = {
      id: generateUUID(),
      user_id: profile.id,
      title: title || (lang === 'hi' ? 'नई बातचीत' : 'New Conversation'),
      language: lang,
      attachment_count: 0,
      last_message_preview: '',
      created_at: new Date().toISOString(),
      last_message_at: new Date().toISOString(),
    };
    convs.unshift(newConv);
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(convs));

    // Ensure profile & conversation exist in Supabase
    this.saveProfile(profile);
    Promise.resolve(
      supabase.from('conversations').upsert({
        id: newConv.id,
        user_id: profile.id,
        title: newConv.title,
        language: newConv.language,
        created_at: newConv.created_at,
        last_message_at: newConv.last_message_at,
      })
    ).catch(() => {});

    return newConv;
  }

  static deleteConversation(id: string): void {
    const convs = this.getConversations().filter((c) => c.id !== id);
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(convs));

    const allMsgs = this.getAllMessages().filter((m) => m.conversation_id !== id);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(allMsgs));

    // Supabase Real-time delete
    Promise.resolve(supabase.from('chat_messages').delete().eq('conversation_id', id))
      .then(() => {
        Promise.resolve(supabase.from('conversations').delete().eq('id', id)).catch(() => {});
      })
      .catch(() => {});
  }

  static getAllMessages(): ChatMessage[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      if (data) {
        const parsed: ChatMessage[] = JSON.parse(data);
        let changed = false;
        parsed.forEach((m) => {
          if (!m.id || !m.id.includes('-')) {
            m.id = generateUUID();
            changed = true;
          }
        });
        if (changed) {
          localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(parsed));
        }
        return parsed;
      }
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
    const profile = this.getProfile();
    let validConvId = conversationId;

    // Ensure conversation id is a valid UUID
    if (!validConvId || !validConvId.includes('-')) {
      const conv = this.createConversation();
      validConvId = conv.id;
    }

    const msg: ChatMessage = {
      id: generateUUID(),
      conversation_id: validConvId,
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
    const idx = convs.findIndex((c) => c.id === validConvId);
    let convTitle = 'Conversation';
    if (idx !== -1) {
      convs[idx].last_message_preview = content.substring(0, 80);
      convs[idx].last_message_at = msg.created_at;
      if (attachment) {
        convs[idx].attachment_count = (convs[idx].attachment_count || 0) + 1;
      }
      convTitle = convs[idx].title || convTitle;
      localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(convs));
    }

    // Real-time Supabase sync: Upsert Profile -> Upsert Conversation -> Insert Message
    this.saveProfile(profile);
    Promise.resolve(
      supabase.from('conversations').upsert({
        id: validConvId,
        user_id: profile.id,
        title: convTitle,
        language: profile.preferred_language || 'en',
        last_message_at: msg.created_at,
      })
    )
      .then(() => {
        Promise.resolve(
          supabase.from('chat_messages').insert({
            id: msg.id,
            conversation_id: validConvId,
            role: msg.role,
            content: msg.content,
            attachment_url: msg.attachment_url,
            attachment_type: msg.attachment_type,
            created_at: msg.created_at,
          })
        ).catch(() => {});
      })
      .catch(() => {});

    return msg;
  }

  // Deletion Request Flow (72-hour window)
  static requestAccountDeletion(reason: string): UserProfile {
    const p = this.getProfile();
    p.deletion_requested = true;
    p.deletion_scheduled_at = new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString();
    p.deletion_cancelled_at = null;
    p.deletion_severity = 'none';
    p.updated_at = new Date().toISOString();
    this.saveProfile(p);

    const logId = generateUUID();
    const logs: DeletionLog[] = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.DELETION_LOG) || '[]'
    );
    logs.push({
      id: logId,
      user_id: p.id,
      reason,
      requested_at: new Date().toISOString(),
      cancelled_at: null,
      purged_at: null,
    });
    localStorage.setItem(STORAGE_KEYS.DELETION_LOG, JSON.stringify(logs));

    // Supabase sync
    Promise.resolve(
      supabase.from('deletion_log').insert({
        id: logId,
        user_id: p.id,
        reason,
        requested_at: new Date().toISOString(),
      })
    ).catch(() => {});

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
        ai_summary: c.ai_summary,
        created_at: c.created_at,
      })),
      conversations: conversations.map((conv) => ({
        id: conv.id,
        title: conv.title,
        created_at: conv.created_at,
        messages: messages
          .filter((m) => m.conversation_id === conv.id)
          .map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            attachment_name: m.attachment_name,
            created_at: m.created_at,
          })),
      })),
    };

    return JSON.stringify(exportBundle, null, 2);
  }
}

// Database & Domain Models matching TRD Section 4 & PRD Section 9

export type LanguageCode = 'en' | 'hi';

export type CheckInType = 'initial' | 'periodic';

export type DeletionSeverity = 'none' | 'serious' | 'uncertain';

export type ResourceCategory = 'helpline' | 'chat_support' | 'organization';

export type AttachmentType = 'image' | 'pdf' | 'document';

export interface UserProfile {
  id: string;
  email: string;
  display_name?: string | null;
  avatar_initials?: string | null;
  avatar_url?: string | null;
  preferred_language: LanguageCode;
  onboarding_completed: boolean;
  baseline_wellbeing_index?: number | null;
  deletion_requested: boolean;
  deletion_scheduled_at?: string | null;
  deletion_cancelled_at?: string | null;
  deletion_severity?: DeletionSeverity | null;
  deletion_alert_sent: boolean;
  notification_opt_out: boolean;
  created_at: string;
  updated_at: string;
}

export interface CheckIn {
  id: string;
  user_id: string;
  type: CheckInType;
  wellbeing_index: number; // 0–100
  answers: Record<string, number | string>;
  summary?: string | null;
  ai_summary?: string | null;
  crisis_flag: boolean;
  language: LanguageCode;
  created_at: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  title?: string | null;
  language: LanguageCode;
  attachment_count?: number;
  last_message_preview?: string | null;
  created_at: string;
  last_message_at: string;
}

export interface ChatMessage {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  attachment_url?: string | null;
  attachment_type?: AttachmentType | null;
  attachment_name?: string | null;
  created_at: string;
}

export interface MentalHealthResource {
  id: string;
  category: ResourceCategory;
  name: string;
  description: string;
  phone?: string | null;
  hours: string;
  url?: string | null;
  display_order: number;
  emergency?: boolean;
}

export interface CopingTool {
  id: string;
  category: 'breathing' | 'grounding' | 'journaling' | 'sleep' | 'study';
  titleKey: string;
  descriptionKey: string;
  durationMinutes: number;
  iconName: string;
  steps: {
    titleKey: string;
    instructionsKey: string;
    durationSeconds?: number;
  }[];
}

export interface DeletionLog {
  id: string;
  user_id: string;
  reason: string;
  requested_at: string;
  cancelled_at?: string | null;
  purged_at?: string | null;
}

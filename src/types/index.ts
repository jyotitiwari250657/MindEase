export * from './database';

export type AppScreen =
  | 'landing'
  | 'onboarding_language'
  | 'onboarding_assessment'
  | 'onboarding_snapshot'
  | 'home'
  | 'checkins'
  | 'checkin_flow'
  | 'checkin_result'
  | 'chat'
  | 'resources'
  | 'tools'
  | 'tool_detail'
  | 'settings';

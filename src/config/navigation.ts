export interface NavItem {
  id: string;
  label: string;
  path: string;
  iconName: string;
  badge?: string;
  group?: 'core' | 'sequence' | 'evaluate' | 'system';
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: 'vocabulary', label: 'Vocabulary Hub', path: '/vocabulary', iconName: 'Library', group: 'sequence' },
  { id: 'reading', label: 'Reading & Stories', path: '/reading', iconName: 'BookOpen', group: 'sequence' },
  { id: 'tenses', label: 'Tenses & Grammar', path: '/tenses', iconName: 'GraduationCap', group: 'sequence' },
  { id: 'modals', label: 'Modals & Connectors', path: '/modals', iconName: 'Layers', group: 'sequence' },
  { id: 'conversion', label: 'Conversations', path: '/conversion', iconName: 'MessageCircle', group: 'sequence', badge: 'NEW' },
  { id: 'tongue-twisters', label: 'Tongue Twisters', path: '/tongue-twisters', iconName: 'Mic', group: 'sequence', badge: 'NEW' },
  { id: 'translator', label: 'Translator & Check', path: '/translator', iconName: 'Languages', group: 'sequence', badge: 'NEW' },
  { id: 'progress', label: 'Progress Dashboard', path: '/progress', iconName: 'BarChart3', group: 'evaluate' },
  { id: 'weekly-test', label: 'Weekly Test', path: '/weekly-test', iconName: 'ClipboardCheck', group: 'evaluate', badge: 'TEST' },
  { id: 'admin', label: 'Admin Studio', path: '/admin', iconName: 'ShieldCheck', group: 'system', badge: 'CMS' },
];

export const MOBILE_DOCK_ITEMS: NavItem[] = [
  { id: 'vocabulary', label: 'Vocab', path: '/vocabulary', iconName: 'Library' },
  { id: 'reading', label: 'Reading', path: '/reading', iconName: 'BookOpen' },
  { id: 'tenses', label: 'Tenses', path: '/tenses', iconName: 'GraduationCap' },
  { id: 'modals', label: 'Modals', path: '/modals', iconName: 'Layers' },
  { id: 'conversion', label: 'Chats', path: '/conversion', iconName: 'MessageCircle' },
  { id: 'translator', label: 'Translate', path: '/translator', iconName: 'Languages' },
  { id: 'progress', label: 'Progress', path: '/progress', iconName: 'BarChart3' },
];

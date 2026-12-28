import type { Source } from './competitorFacts';

export const privacyReviewed = '2026-12-25';

export const privacySections = [
  {
    title: 'Storage and backups',
    features: ['account', 'offline', 'local', 'history', 'delivery', 'encryption', 'backup'],
  },
  {
    title: 'Caregiver access',
    features: ['sharing', 'login', 'caregivers', 'attribution', 'list', 'role', 'viewer', 'sitter', 'expiry', 'remove', 'copies'],
  },
  {
    title: 'Personal records',
    features: ['pumping', 'nursing', 'notes', 'photos'],
  },
  {
    title: 'AI and data use',
    features: ['voice', 'ai', 'training', 'assistants', 'ads', 'sale', 'analytics'],
  },
  {
    title: 'Export and deletion',
    features: ['export', 'deletion', 'retention'],
  },
] as const;

export type PrivacyFeature = typeof privacySections[number]['features'][number];

interface PrivacyApp {
  name: string;
  references: Partial<Record<Source, string>>;
}

export const privacyApps = [
  {
    name: 'Nubo',
    references: {
      nuboData: 'Privacy overview', nuboPolicy: 'Privacy policy', nuboSharing: 'Sharing',
      nuboTemporary: 'Sitter access', nuboNursing: 'Nursing', nuboPrivacy: 'Pumping',
      nuboAsk: 'Ask Nubo', nuboAlexa: 'Alexa', nuboExport: 'CSV export',
    },
  },
  {
    name: 'Huckleberry',
    references: {
      hprivacy: 'Privacy policy', hprice: 'Plans', hshare: 'Shared login', hoffline: 'Server sync',
      hfree: 'Tracking', hai: 'Voice logging', hsiri: 'Siri', hberry: 'Berry', hBerryPrivacy: 'Berry privacy',
      hBerryMemory: 'Chat memory', hplay: 'Google Play', hexport: 'CSV export',
      hcancel: 'Canceling a plan', hdelete: 'Account deletion',
    },
  },
  {
    name: 'Vaava',
    references: {
      vaavaPrivacy: 'Privacy policy', vaavaSharing: 'Local and Plus sharing',
      vaavaFamily: 'Family size', vaavaSitter: 'Sitter access', vaavaFeatures: 'Voice and AI',
    },
  },
  {
    name: 'Pebbi',
    references: {
      pebbiPrivacy: 'Privacy policy', pebbiPlans: 'Plans and export',
      pebbiAccess: 'Roles and removal', pebbiSync: 'Sync and encryption',
    },
  },
  {
    name: 'Miara',
    references: {
      miaraPrivacy: 'Privacy policy', miaraSharing: 'Caregiver roles', miaraSupport: 'Invites',
      miaraFunding: 'Export and plans', miaraLog: 'Offline logging', miaraAssistants: 'Assistant access', miaraSiri: 'Siri',
    },
  },
] as const satisfies PrivacyApp[];

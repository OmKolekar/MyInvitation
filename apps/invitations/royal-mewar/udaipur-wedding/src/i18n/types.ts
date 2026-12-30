import type { SupportedLocale } from '@invitation/core-security';

export type LocalizedText = Record<SupportedLocale, string>;

export interface UiDictionary {
  metaTitle: string;
  skipToContent: string;
  navAriaLabel: string;
  navLinks: {
    families: string;
    schedule: string;
    venue: string;
    gallery: string;
  };
  languageGroupLabel: string;
  hero: {
    invitationSealLabel: string;
    wedsLabel: string;
    countdownTitle: string;
    countdownPassed: string;
    countdownUnits: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    scrollCue: string;
  };
  families: {
    sectionTitle: string;
    sectionSubtitle: string;
    brideFamilyLabel: string;
    groomFamilyLabel: string;
    showLineageDetails: string;
    hideLineageDetails: string;
    gotraLabel: string;
    originLabel: string;
  };
  schedule: {
    sectionTitle: string;
    sectionSubtitle: string;
    dateLabel: string;
    timeLabel: string;
    dressCodeLabel: string;
    venueLabel: string;
  };
  venue: {
    sectionTitle: string;
    sectionSubtitle: string;
    openMapButton: string;
    parkingTitle: string;
    hospitalityTitle: string;
    travelTitle: string;
  };
  quotesGallery: {
    sectionTitle: string;
    sectionSubtitle: string;
  };
  footer: {
    calendarTitle: string;
    addMainCeremony: string;
    addAllEvents: string;
    contactsTitle: string;
    audioPlay: string;
    audioMute: string;
    audioAriaLabel: string;
    blessingSignoff: string;
  };
}

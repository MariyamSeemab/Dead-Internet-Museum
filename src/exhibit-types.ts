/**
 * Exhibit system types for the Dead Internet Museum
 */

export type ExhibitManifest = {
  id: string;
  title: string;
  wing: 'websites' | 'operating-systems' | 'messengers' | 'games' | 'communities';
  yearsActive: [number, number];
  era: string;
  summary: string;
  whyItDied: string;
  whatReplacedIt: string;
  mode: 'archived' | 'reconstructed' | 'hybrid';
  entry: string;  // path to entry HTML
  sources?: Array<{ label: string; url: string; license?: string }>;
  behaviorNotes?: string[];
  interactions?: string[];
  audio?: Array<{ file: string; caption: string }>;
  provenance?: {
    model?: string;
    promptVersion?: string;
    date?: string;
  };
};

export type ExhibitViewerState = {
  isOpen: boolean;
  currentExhibit: ExhibitManifest | null;
  iframe: HTMLIFrameElement | null;
};

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { MOCK_CHURCHES, type Church } from '../../data/mockChurches';
import { resolveChurchFromLocation, type ResolvedChurchTenant } from '../../utils/churchDomain';

export type LanguageMode = 'am' | 'en' | 'ge' | 'ti';

const VALID_VIEW_PREFIXES = [
  'home',
  'scripture',
  'resources',
  'orthodox-resources',
  'find-a-church',
  'give',
  'academy',
  'news',
  'our-church',
  'hirarchy',
];

function viewToPath(view: string): string {
  const clean = view.replace(/^\/+|\/+$/g, '');
  if (!clean || clean === 'home') return '/';
  if (clean === 'hirarchy') return '/hierarchy';
  return `/${clean}`;
}

function pathToView(pathname: string, search: string): string {
  const params = new URLSearchParams(search);
  const queryView = params.get('view');
  if (queryView) {
    return queryView === 'hierarchy' ? 'hirarchy' : queryView;
  }

  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (!clean) return 'home';
  if (clean === 'hierarchy') return 'hirarchy';

  const rootSegment = clean.split('/')[0];
  if (VALID_VIEW_PREFIXES.includes(rootSegment)) {
    return clean;
  }
  return 'home';
}

interface LanguageContextType {
  language: LanguageMode;
  setLanguage: (lang: LanguageMode) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  activeChurchTenant: ResolvedChurchTenant | null;
  openChurchPublicSite: (church: Church) => void;
  exitChurchPublicSite: () => void;
  activeTrackId: string | null;
  setActiveTrackId: (id: string | null) => void;
  selectedBookId: string | null;
  setSelectedBookId: (id: string | null) => void;
  selectedChapter: number;
  setSelectedChapter: (num: number) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageMode>(() => {
    const saved = localStorage.getItem('eotc_language') as LanguageMode | null;
    return saved || 'en';
  });

  const setLanguage = (lang: LanguageMode) => {
    setLanguageState(lang);
    localStorage.setItem('eotc_language', lang);
  };

  const [activeView, setActiveViewState] = useState<string>(() =>
    pathToView(window.location.pathname, window.location.search)
  );
  const [activeChurchTenant, setActiveChurchTenant] = useState<ResolvedChurchTenant | null>(() =>
    resolveChurchFromLocation(MOCK_CHURCHES)
  );
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [selectedBookId, setSelectedBookId] = useState<string | null>('john');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  const setActiveView = useCallback((view: string) => {
    const normalized = view === 'hierarchy' ? 'hirarchy' : view;
    setActiveViewState(normalized);

    const targetPath = viewToPath(normalized);
    const url = new URL(window.location.href);
    url.searchParams.delete('view');
    if (url.pathname !== targetPath || window.location.search !== url.search) {
      url.pathname = targetPath;
      window.history.pushState({ view: normalized }, '', url.toString());
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActiveChurchTenant(resolveChurchFromLocation(MOCK_CHURCHES));
      setActiveViewState(pathToView(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openChurchPublicSite = useCallback((church: Church) => {
    const url = new URL(window.location.href);
    url.pathname = '/';
    url.searchParams.set('church', church.slug);
    url.searchParams.delete('view');
    window.history.pushState({ churchSlug: church.slug }, '', url.toString());
    setActiveChurchTenant({ church, mode: 'query' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const exitChurchPublicSite = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('church');
    if (url.pathname.startsWith('/churches/')) {
      url.pathname = viewToPath(activeView);
    }
    window.history.pushState({ view: activeView }, '', url.toString());
    setActiveChurchTenant(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        activeView,
        setActiveView,
        activeChurchTenant,
        openChurchPublicSite,
        exitChurchPublicSite,
        activeTrackId,
        setActiveTrackId,
        selectedBookId,
        setSelectedBookId,
        selectedChapter,
        setSelectedChapter,
        isAuthOpen,
        setIsAuthOpen,
        isAdminOpen,
        setIsAdminOpen,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

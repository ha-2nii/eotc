import React, { useEffect } from 'react';
import type { Church } from '../../data/mockChurches';
import { useLanguage } from '../layout/LanguageContext';
import { ChurchDetailView } from './ChurchDetailView';
import { getChurchSubdomainHost, getMainPortalUrl } from '../../utils/churchDomain';
import { Globe, Heart, ArrowLeft, MapPin, Phone, Mail, Radio } from 'lucide-react';

interface ChurchPublicSiteProps {
  church: Church;
  mode: 'subdomain' | 'path' | 'query';
  onExitPreview?: () => void;
  onDonateToChurch?: (church: Church) => void;
}

export const ChurchPublicSite: React.FC<ChurchPublicSiteProps> = ({
  church,
  mode,
  onExitPreview,
  onDonateToChurch,
}) => {
  const { language, setLanguage } = useLanguage();
  const isAmharic = language === 'am';
  const subdomainHost = getChurchSubdomainHost(church);

  // Set browser tab title to this church's name
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${church.nameEnglish} | ${subdomainHost}`;
    return () => {
      document.title = prevTitle;
    };
  }, [church.nameEnglish, subdomainHost]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBackToMainPortal = () => {
    if (mode !== 'subdomain' && onExitPreview) {
      onExitPreview();
      return;
    }
    window.location.href = getMainPortalUrl();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C1D07]">
      {/* ── PARISH PUBLIC SITE HEADER ────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#051F17]/95 backdrop-blur-md border-b border-[#C8A84B]/30 text-white shadow-md">
        <div className="max-w-[1580px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
          {/* Brand: EOTC Emblem + Specific Church Name + Subdomain */}
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/assets/images/eotc_emblem.png"
              alt="EOTC Emblem"
              className="w-11 h-11 object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-bold text-sm sm:text-base text-white truncate">
                  {isAmharic ? church.nameAmharic : church.nameEnglish}
                </h1>
                {church.hasLiveStream && (
                  <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-red-500/20 border border-red-400/40 px-2 py-0.5 text-[10px] font-bold text-red-200">
                    <Radio className="w-2.5 h-2.5 animate-pulse" />
                    LIVE
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#E5C158] truncate">
                <Globe className="w-3 h-3 shrink-0" />
                <span>{subdomainHost}</span>
                <span className="hidden sm:inline text-white/40">•</span>
                <span className="hidden sm:inline text-stone-300 font-sans">{church.diocese}</span>
              </div>
            </div>
          </div>

          {/* Section Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-sans font-semibold text-stone-200">
            {[
              { id: 'church-about', label: isAmharic ? 'ስለ ደብሩ' : 'About' },
              { id: 'church-schedule', label: isAmharic ? 'መርሐ ግብር' : 'Schedule' },
              { id: 'church-contact', label: isAmharic ? 'አድራሻና ካርታ' : 'Contact & Map' },
              { id: 'church-gallery', label: isAmharic ? 'ፎቶዎች' : 'Gallery' },
              { id: 'church-events', label: isAmharic ? 'በዓላት' : 'Events' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="hover:text-[#E5C158] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions: Language, Donate, Return to EOTC.org */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setLanguage(isAmharic ? 'en' : 'am')}
              className="px-2.5 py-1.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-xs font-semibold text-stone-100 transition cursor-pointer"
              title="Switch Language"
            >
              {isAmharic ? 'EN' : 'አማ'}
            </button>

            <button
              onClick={() => onDonateToChurch?.(church)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C8A84B] hover:bg-[#D5B85E] text-[#051F17] text-xs font-bold font-sans shadow-sm transition cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isAmharic ? 'ለደብሩ ይለግሱ' : 'Give'}</span>
            </button>

            <button
              onClick={handleBackToMainPortal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 text-xs font-semibold text-stone-200 transition cursor-pointer"
              title="Back to main EOTC portal"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#E5C158]" />
              <span className="hidden md:inline">eotc.org</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── PARISH CONTENT ───────────────────────────────────────────── */}
      <div className="flex-1">
        <ChurchDetailView
          church={church}
          onBack={handleBackToMainPortal}
          isStandaloneSite
          onDonateToChurch={onDonateToChurch}
        />
      </div>

      {/* ── PARISH PUBLIC SITE FOOTER ────────────────────────────────── */}
      <footer className="bg-[#051F17] text-stone-300 border-t border-[#C8A84B]/30 py-12">
        <div className="max-w-[1580px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/images/eotc_emblem.png"
                alt="EOTC Emblem"
                className="w-10 h-10 object-contain"
              />
              <div>
                <div className="font-geez font-bold text-base text-[#E5C158]">{church.nameAmharic}</div>
                <div className="font-serif font-bold text-sm text-white">{church.nameEnglish}</div>
              </div>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              {church.diocese} · Ethiopian Orthodox Tewahedo Church. Official parish website hosted at{' '}
              <span className="text-[#E5C158] font-mono">{subdomainHost}</span>.
            </p>
          </div>

          <div className="space-y-2 text-xs font-sans">
            <h4 className="text-[#E5C158] font-bold uppercase tracking-wider mb-3">Parish Contact</h4>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C8A84B] shrink-0 mt-0.5" />
              <span>{church.address}, {church.city}, {church.country}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#C8A84B] shrink-0" />
              <span>{church.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#C8A84B] shrink-0" />
              <span>{church.email}</span>
            </div>
          </div>

          <div className="space-y-3 text-xs font-sans md:text-right">
            <h4 className="text-[#E5C158] font-bold uppercase tracking-wider">EOTC Network</h4>
            <p className="text-stone-400">
              Part of the global Ethiopian Orthodox Tewahedo Church directory.
            </p>
            <button
              onClick={handleBackToMainPortal}
              className="inline-flex items-center gap-1.5 text-[#E5C158] hover:underline font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Visit Main EOTC Portal (eotc.org)</span>
            </button>
          </div>
        </div>

        <div className="max-w-[1580px] mx-auto px-6 sm:px-10 lg:px-12 mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-400 font-sans">
          <span>© {new Date().getFullYear()} {church.nameEnglish}. All rights reserved.</span>
          <span className="font-mono text-[#E5C158]/80">{subdomainHost}</span>
        </div>
      </footer>
    </div>
  );
};

export default ChurchPublicSite;

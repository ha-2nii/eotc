import React, { useMemo, useState } from 'react';
import { useLanguage } from '../layout/LanguageContext';
import {
  Search,
  BookOpen,
  Calendar,
  MapPin,
  Newspaper,
  ChevronRight,
  GraduationCap,
  Music,
  Church as ChurchIcon,
} from 'lucide-react';
import { MOCK_ARTICLES } from '../../data/mockNews';
import { MOCK_CHURCHES } from '../../data/mockChurches';
import { EOTC_81_BOOKS } from '../../data/mockScripture';
import { MOCK_EVENTS } from '../../data/mockEvents';
import { MOCK_ZEMA_TRACKS } from '../../data/mockZema';
import { MOCK_COURSES } from '../../data/mockAcademy';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SearchCategory = 'all' | 'churches' | 'books' | 'courses' | 'events' | 'zema' | 'news';

interface SearchResultItem {
  id: string;
  category: Exclude<SearchCategory, 'all'>;
  badge: string;
  title: string;
  subtitle: string;
  onSelect: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const {
    language,
    setActiveView,
    setSelectedBookId,
    setSelectedChapter,
    setActiveTrackId,
    openChurchPublicSite,
  } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<SearchCategory>('all');

  const quickLinks = [
    { title: language === 'en' ? 'Find Nearby Parish' : 'የቅርብ ርቀት ቤተክርስቲያን', view: 'find-a-church', icon: MapPin },
    { title: language === 'en' ? 'Liturgical Calendar' : 'የቤተክርስቲያን የቀን መቁጠሪያ', view: 'resources/calendar', icon: Calendar },
    { title: language === 'en' ? '81 Bible Canon' : '81 ቅዱሳት መጻሕፍት', view: 'scripture', icon: BookOpen },
    { title: language === 'en' ? 'Tewahedo Academy' : 'ተዋሕዶ አካዳሚ', view: 'academy', icon: GraduationCap },
    { title: language === 'en' ? 'Zema & Mezmur Library' : 'የዜማና መዝሙር ማኅደር', view: 'resources/mezmur', icon: Music },
    { title: language === 'en' ? 'Patriarchate News' : 'የቤተክርስቲያን ዜናዎች', view: 'news', icon: Newspaper },
  ];

  const allResults = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const churchHits: SearchResultItem[] = MOCK_CHURCHES.filter(
      (c) =>
        c.nameEnglish.toLowerCase().includes(q) ||
        c.nameAmharic.includes(query) ||
        c.city.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.diocese.toLowerCase().includes(q) ||
        c.tabotPatron.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q)
    ).map((c) => ({
      id: `church-${c.id}`,
      category: 'churches',
      badge: `${c.churchType} · ${c.city}`,
      title: language === 'en' ? c.nameEnglish : c.nameAmharic,
      subtitle: `${c.slug}.eotc.org · ${c.tabotPatron}`,
      onSelect: () => {
        openChurchPublicSite(c);
        onClose();
      },
    }));

    const bookHits: SearchResultItem[] = EOTC_81_BOOKS.filter(
      (b) =>
        b.nameEnglish.toLowerCase().includes(q) ||
        b.nameAmharic.includes(query) ||
        b.nameGeez.includes(query) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
    ).map((b) => ({
      id: `book-${b.id}`,
      category: 'books',
      badge: b.category,
      title: `${b.nameEnglish} (${b.nameAmharic})`,
      subtitle: `${b.chaptersCount} chapters · ${b.description}`,
      onSelect: () => {
        setSelectedBookId(b.id);
        setSelectedChapter(1);
        setActiveView('scripture/bible');
        onClose();
      },
    }));

    const courseHits: SearchResultItem[] = MOCK_COURSES.filter(
      (c) =>
        c.titleEn.toLowerCase().includes(q) ||
        c.titleAm.includes(query) ||
        c.categoryEn.toLowerCase().includes(q) ||
        c.descriptionEn.toLowerCase().includes(q)
    ).map((c) => ({
      id: `course-${c.id}`,
      category: 'courses',
      badge: `${c.level} · ${c.duration}`,
      title: language === 'en' ? c.titleEn : c.titleAm,
      subtitle: `${c.instructor} · ${c.categoryEn}`,
      onSelect: () => {
        setActiveView(`academy/${c.trackId}`);
        onClose();
      },
    }));

    const eventHits: SearchResultItem[] = MOCK_EVENTS.filter(
      (ev) =>
        ev.titleEn.toLowerCase().includes(q) ||
        ev.titleAm.includes(query) ||
        ev.churchNameEnglish.toLowerCase().includes(q) ||
        ev.city.toLowerCase().includes(q) ||
        ev.eventType.toLowerCase().includes(q)
    ).map((ev) => ({
      id: `event-${ev.id}`,
      category: 'events',
      badge: `${ev.eventType} · ${ev.city}`,
      title: language === 'en' ? ev.titleEn : ev.titleAm,
      subtitle: `${ev.churchNameEnglish} · ${ev.gregorianDate} (${ev.startTime})`,
      onSelect: () => {
        setActiveView('find-a-church/events');
        onClose();
      },
    }));

    const zemaHits: SearchResultItem[] = MOCK_ZEMA_TRACKS.filter(
      (z) =>
        z.titleEnglish.toLowerCase().includes(q) ||
        z.titleAmharic.includes(query) ||
        z.titleGeez.includes(query) ||
        z.mode.toLowerCase().includes(q) ||
        z.category.toLowerCase().includes(q)
    ).map((z) => ({
      id: `zema-${z.id}`,
      category: 'zema',
      badge: `${z.mode} Mode · ${z.category}`,
      title: language === 'en' ? z.titleEnglish : z.titleAmharic,
      subtitle: `${z.cantor} · ${z.duration}`,
      onSelect: () => {
        setActiveTrackId(z.id);
        setActiveView('resources/mezmur');
        onClose();
      },
    }));

    const newsHits: SearchResultItem[] = MOCK_ARTICLES.filter(
      (a) =>
        a.titleAmharic.includes(query) ||
        a.titleEnglish.toLowerCase().includes(q) ||
        a.summaryEnglish.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    ).map((a) => ({
      id: `news-${a.id}`,
      category: 'news',
      badge: a.category,
      title: language === 'en' ? a.titleEnglish : a.titleAmharic,
      subtitle: a.summaryEnglish,
      onSelect: () => {
        setActiveView('news');
        onClose();
      },
    }));

    return [...churchHits, ...bookHits, ...courseHits, ...eventHits, ...zemaHits, ...newsHits];
  }, [
    query,
    language,
    openChurchPublicSite,
    onClose,
    setSelectedBookId,
    setSelectedChapter,
    setActiveView,
    setActiveTrackId,
  ]);

  const filteredResults = useMemo(() => {
    if (activeCategory === 'all') return allResults;
    return allResults.filter((r) => r.category === activeCategory);
  }, [allResults, activeCategory]);

  const categoryIcon = (cat: SearchResultItem['category']) => {
    switch (cat) {
      case 'churches':
        return ChurchIcon;
      case 'books':
        return BookOpen;
      case 'courses':
        return GraduationCap;
      case 'events':
        return Calendar;
      case 'zema':
        return Music;
      default:
        return Newspaper;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        className="bg-[#0e1b30] border-2 border-[#d4af37] text-white max-w-2xl rounded-2xl shadow-2xl p-0 gap-0
          top-[12%] translate-y-0 data-[state=open]:animate-fadeIn"
      >
        {/* ── Search bar ── */}
        <div className="p-4 bg-[#070f1e] border-b border-[#d4af37]/30 flex items-center gap-3 rounded-t-2xl">
          <Search className="w-5 h-5 text-[#d4af37] shrink-0" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'en'
                ? 'Search churches, 81 Bible books, courses, events, Zema, news...'
                : 'አብያተ ክርስቲያናት፣ ፹፩ መጻሕፍት፣ ትምህርቶች፣ በዓላት፣ ዜማ፣ ዜናዎች ይፈልጉ...'
            }
            className="flex-1 bg-transparent border-none shadow-none text-sm text-white placeholder:text-gray-400 focus-visible:ring-0 h-auto p-0"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-gray-400 hover:text-white cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* ── Category filter pills when searching ── */}
        {query.trim() !== '' && (
          <div className="px-4 py-2.5 bg-[#0a1426] border-b border-[#d4af37]/20 flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `All (${allResults.length})` },
                { id: 'churches', label: 'Churches' },
                { id: 'books', label: 'Scripture' },
                { id: 'courses', label: 'Academy' },
                { id: 'events', label: 'Events' },
                { id: 'zema', label: 'Zema' },
                { id: 'news', label: 'News' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#d4af37] text-[#070f1e]'
                    : 'bg-[#162846] text-gray-300 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* ── Content area ── */}
        <ScrollArea className="max-h-[60vh]">
          <div className="p-6 space-y-6">
            {query.trim() === '' ? (
              <div>
                <h4 className="text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-3">
                  {language === 'en' ? 'Suggested Portals' : 'ፈጣን መዳረሻዎች'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {quickLinks.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Button
                        key={idx}
                        variant="outline"
                        onClick={() => {
                          setActiveView(item.view);
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 h-auto rounded-xl bg-[#162846] border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#1a3258] text-left text-white hover:text-white"
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-5 h-5 text-[#d4af37]" />
                          <span className="text-xs font-semibold">{item.title}</span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                      </Button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#d4af37] uppercase tracking-wider">
                  {language === 'en'
                    ? `${filteredResults.length} Results for "${query}"`
                    : `ለ "${query}" የተገኙ ${filteredResults.length} ውጤቶች`}
                </h4>
                <div className="space-y-2">
                  {filteredResults.length === 0 ? (
                    <p className="text-sm text-[#9ba6b8] text-center py-4">
                      {language === 'en' ? 'No matching results found.' : 'ምንም ውጤት አልተገኘም።'}
                    </p>
                  ) : (
                    filteredResults.slice(0, 20).map((item) => {
                      const ItemIcon = categoryIcon(item.category);
                      return (
                        <div
                          key={item.id}
                          onClick={item.onSelect}
                          className="p-3 bg-[#162846] rounded-xl border border-[#d4af37]/20 hover:border-[#d4af37] cursor-pointer transition-colors flex items-start gap-3"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#0e1b30] border border-[#d4af37]/30 flex items-center justify-center shrink-0 mt-0.5">
                            <ItemIcon className="w-4 h-4 text-[#d4af37]" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <Badge className="bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/50 hover:bg-[#d4af37]/20 text-[10px] rounded-full px-2 mb-1">
                              {item.badge}
                            </Badge>
                            <h5 className="text-sm font-bold text-white font-geez truncate">{item.title}</h5>
                            <p className="text-xs text-gray-300 line-clamp-1">{item.subtitle}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400 shrink-0 self-center" />
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

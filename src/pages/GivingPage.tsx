import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../components/layout/LanguageContext';
import {
  MOCK_CAMPAIGNS,
  MOCK_MONASTERIES,
  GENERAL_FUND_PILLARS,
  MOCK_DONOR_HISTORY,
} from '../data/mockGive';
import { MOCK_CHURCHES } from '../data/mockChurches';
import {
  Heart, CheckCircle,
  Sparkles, Church as ChurchIcon, Landmark,
  ShieldCheck, FileText, ArrowRight, Download,
  Search, Target,
  Clock, Copy, Check,
  BarChart3,
  Building,
  Mail, Phone, MapPin, Calendar,
  Info, Coins,
  MessageSquare, Share2, Play, MoreVertical,
  ChevronRight, Send, MoreHorizontal, Users,
  Flame, X, Link2
} from 'lucide-react';

export const GivingView: React.FC = () => {
  const { language, activeView } = useLanguage();

  /* ── Active Giving Sub-section ── */
  type GiveSection = 'hub' | 'causes' | 'campaign_detail' | 'account';
  type CausesTab = 'campaigns' | 'monasteries' | 'parishes' | 'general';

  interface ReceiptData {
    receiptNo: string;
    date: string;
    amount: number;
    currency: 'ETB' | 'USD' | 'EUR' | 'GBP';
    designation: string;
    donorName: string;
    paymentMethod: string;
    frequency: 'one-time' | 'monthly' | 'annual';
  }

  const resolveGiveRoute = (view: string): { section: GiveSection; causesTab?: CausesTab; campaignSlug?: string } => {
    if (view === 'give/account' || view === 'give/my-giving') {
      return { section: 'account' };
    }
    if (view.startsWith('give/campaigns/')) {
      return { section: 'campaign_detail', campaignSlug: view.replace('give/campaigns/', '') };
    }
    if (
      view === 'give/causes' ||
      view === 'give/campaigns' ||
      view === 'give/monasteries' ||
      view === 'give/parishes' ||
      view === 'give/general'
    ) {
      const tab: CausesTab =
        view === 'give/monasteries'
          ? 'monasteries'
          : view === 'give/parishes'
          ? 'parishes'
          : view === 'give/general'
          ? 'general'
          : 'campaigns';
      return { section: 'causes', causesTab: tab };
    }
    return { section: 'hub' };
  };

  const initialGiveRoute = resolveGiveRoute(activeView);
  const [currentSection, setCurrentSection] = useState<GiveSection>(initialGiveRoute.section);
  const [selectedCampaignSlug, setSelectedCampaignSlug] = useState<string | null>(initialGiveRoute.campaignSlug || null);
  const [donorTab, setDonorTab] = useState<'overview' | 'my_giving' | 'pledges' | 'campaigns' | 'impact' | 'documents' | 'settings'>('overview');
  const [causesTab, setCausesTab] = useState<CausesTab>(initialGiveRoute.causesTab || 'campaigns');
  const [prevActiveView, setPrevActiveView] = useState(activeView);

  if (prevActiveView !== activeView) {
    setPrevActiveView(activeView);
    const next = resolveGiveRoute(activeView);
    setCurrentSection(next.section);
    if (next.campaignSlug) setSelectedCampaignSlug(next.campaignSlug);
    if (next.causesTab) setCausesTab(next.causesTab);
  }

  /* ── Donation Form Global State ── */
  const [selectedCurrency, setSelectedCurrency] = useState<'ETB' | 'USD' | 'EUR' | 'GBP'>('ETB');
  const [amountPreset, setAmountPreset] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly' | 'annual'>('one-time');
  const [paymentMethod, setPaymentMethod] = useState<'telebirr' | 'cbe' | 'card' | 'paypal'>('telebirr');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donationDesignation, setDonationDesignation] = useState('General Church Fund (የመንበረ ፓትርያርክ ማዕከላዊ ፈንድ)');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessToast, setIsSuccessToast] = useState(false);
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

  /* ── Search & Filter states ── */
  const [campaignSearch, setCampaignSearch] = useState('');
  const [churchSearch, setChurchSearch] = useState('');
  const [churchDioceseFilter, setChurchDioceseFilter] = useState('ALL');
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);
  const [previewVideoTitle, setPreviewVideoTitle] = useState<string>('');

  /* ── Share Campaign Helper ── */
  const handleShare = (camp: { titleEnglish: string; titleAmharic: string; slug: string }) => {
    const url = `${window.location.origin}/#give/campaigns/${camp.slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        setShareToast(`Link for "${camp.titleEnglish}" copied to clipboard!`);
        setTimeout(() => setShareToast(null), 3000);
      }).catch(() => {
        setShareToast(`Campaign: ${camp.titleEnglish}`);
        setTimeout(() => setShareToast(null), 3000);
      });
    } else {
      setShareToast(`Campaign: ${camp.titleEnglish}`);
      setTimeout(() => setShareToast(null), 3000);
    }
  };

  /* ── Featured & Trending Causes for Giving Hub ── */
  const [activeFeaturedIndex, setActiveFeaturedIndex] = useState(0);

  const featuredCampaign = useMemo(() => {
    return MOCK_CAMPAIGNS[activeFeaturedIndex % MOCK_CAMPAIGNS.length] || MOCK_CAMPAIGNS[0];
  }, [activeFeaturedIndex]);

  const trendingCauses = useMemo(() => {
    return [
      MOCK_CAMPAIGNS[1],
      MOCK_CAMPAIGNS[2],
      MOCK_CAMPAIGNS[3],
      MOCK_CAMPAIGNS[4],
      MOCK_CAMPAIGNS[7],
    ].filter(Boolean);
  }, []);

  /* ── Campaign detail helper ── */
  const currentCampaign = useMemo(() => {
    if (!selectedCampaignSlug) return MOCK_CAMPAIGNS[0];
    return MOCK_CAMPAIGNS.find((c) => c.slug === selectedCampaignSlug) || MOCK_CAMPAIGNS[0];
  }, [selectedCampaignSlug]);

  /* ── Open Donation Modal Helper ── */
  const openDonationModal = (designationText: string, suggestedAmount?: number) => {
    setDonationDesignation(designationText);
    if (suggestedAmount) {
      setAmountPreset(suggestedAmount);
      setCustomAmount('');
    }
    setIsModalOpen(true);
  };

  /* ── Handle Donation Submission ── */
  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmount ? parseFloat(customAmount) : amountPreset;
    const receiptNo = `EOTC-REC-${Math.floor(100000 + Math.random() * 900000)}`;

    setReceiptData({
      receiptNo,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      amount: finalAmount,
      currency: selectedCurrency,
      designation: donationDesignation,
      donorName: isAnonymous ? 'Anonymous Faithful' : donorName || 'Devout Orthodox Believer',
      paymentMethod: paymentMethod.toUpperCase(),
      frequency,
    });

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#C8A84B', '#800020', '#006B3C', '#FFD700'],
    });

    setIsSuccessToast(true);
    setIsModalOpen(false);
  };

  /* ── Download Receipt Simulation ── */
  const handleDownloadReceipt = () => {
    if (!receiptData) return;
    const content = `=====================================================
ETHIOPIAN ORTHODOX TEWAHEDO CHURCH
HOLY SYNOD PATRIARCHATE OF ETHIOPIA
OFFICIAL DONATION RECEIPT & TAX ACKNOWLEDGMENT
=====================================================
Receipt Number: ${receiptData.receiptNo}
Date of Contribution: ${receiptData.date}
Donor Name: ${receiptData.donorName}
Designation: ${receiptData.designation}
Amount: ${receiptData.currency} ${receiptData.amount.toLocaleString()}
Contribution Frequency: ${receiptData.frequency}
Payment Channel: ${receiptData.paymentMethod}
Status: VERIFIED & AUDITED

"እግዚአብሔር በደስታ የሚሰጠውን ይወዳልና።" (፪ኛ ቆሮንቶስ ፱ ፡ ፯)
"For God loves a cheerful giver." (2 Corinthians 9:7)
=====================================================
This official receipt is eligible for charitable tax deduction.`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${receiptData.receiptNo}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  /* ── Filtered Campaigns ── */
  const filteredCampaigns = useMemo(() => {
    return MOCK_CAMPAIGNS.filter((c) => {
      const matchQuery =
        c.titleEnglish.toLowerCase().includes(campaignSearch.toLowerCase()) ||
        c.titleAmharic.toLowerCase().includes(campaignSearch.toLowerCase()) ||
        c.description.toLowerCase().includes(campaignSearch.toLowerCase());
      return matchQuery;
    });
  }, [campaignSearch]);

  /* ── Filtered Churches for Giving ── */
  const filteredChurches = useMemo(() => {
    return MOCK_CHURCHES.filter((ch) => {
      const matchDiocese = churchDioceseFilter === 'ALL' || ch.diocese.includes(churchDioceseFilter);
      const matchQuery =
        ch.nameEnglish.toLowerCase().includes(churchSearch.toLowerCase()) ||
        ch.nameAmharic.toLowerCase().includes(churchSearch.toLowerCase()) ||
        ch.city.toLowerCase().includes(churchSearch.toLowerCase()) ||
        ch.tabotPatron.toLowerCase().includes(churchSearch.toLowerCase());
      return matchDiocese && matchQuery;
    });
  }, [churchDioceseFilter, churchSearch]);



  return (
    <div className="w-full animate-fadeIn">
      {/* ══ GIVING HUB (PARCHMENT THEME MATCHING SCRIPTURE PAGE) ══ */}
      {currentSection === 'hub' && (
        <div className="w-full min-h-screen bg-[#FAF8F3] text-[#2C1D07] pt-[68px] sm:pt-[76px] pb-10 sm:pb-12">
          {/* Success Receipt Banner (If Donated) */}
          {isSuccessToast && receiptData && (
            <div className="w-full px-3 sm:px-4 md:px-6 mb-4 animate-fadeIn">
              <div className="bg-gradient-to-r from-[#1A2C1C] to-[#2C1D07] text-white p-4 sm:p-5 rounded-2xl border-2 border-[#C8A84B] shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 animate-scaleUp">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#C8A84B] text-[#1A2C1C] flex items-center justify-center font-bold shrink-0 shadow-lg">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-wider text-[#F3CE65]">
                      CONTRIBUTION SUCCESSFUL • በረከቱ ይድረስዎ
                    </div>
                    <h3 className="text-lg font-bold text-white font-geez">
                      Thank You, {receiptData.donorName}!
                    </h3>
                    <p className="text-xs text-stone-300">
                      Receipt #{receiptData.receiptNo} • {receiptData.currency} {receiptData.amount.toLocaleString()} for {receiptData.designation}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 w-full md:w-auto">
                  <button
                    onClick={handleDownloadReceipt}
                    className="flex-1 md:flex-none btn-gold px-4 py-2 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Tax Receipt</span>
                  </button>
                  <button
                    onClick={() => setIsSuccessToast(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 1. FEATURED CAUSE BILLBOARD (HERO - FULL WIDTH) */}
          <div className="relative w-full bg-[#120B04] shadow-xl min-h-[360px] sm:min-h-[400px] md:min-h-[440px] flex flex-col justify-end overflow-hidden border-b border-[#E6DFD1]/30">
            {/* Background Lalibela Image */}
            <img
              src={featuredCampaign.image || '/assets/images/lalibela_hero_cinematic.jpg'}
              alt={featuredCampaign.titleEnglish}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Cinematic Vignette & Readability Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.45)_100%)]" />

            {/* Center Circular Play Button */}
            <button
              onClick={() => {
                setPreviewVideoUrl(featuredCampaign.videoUrl || 'https://assets.mixkit.co/videos/preview/mixkit-candles-in-a-church-in-the-dark-42410-large.mp4');
                setPreviewVideoTitle(featuredCampaign.titleEnglish);
              }}
              className="absolute inset-0 m-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:scale-110 hover:bg-black/80 transition-all duration-300 cursor-pointer shadow-2xl z-20"
              title="Play Featured Video"
            >
              <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white translate-x-0.5" />
            </button>

            {/* Next Slide Arrow Button on Right */}
            <button
              onClick={() => setActiveFeaturedIndex((prev) => (prev + 1) % MOCK_CAMPAIGNS.length)}
              className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-stone-200 hover:text-white hover:scale-110 transition-all cursor-pointer shadow-lg z-20"
              title="Next Cause"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Bottom Center Pagination Dots */}
            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
              {[0, 1, 2, 3].map((dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActiveFeaturedIndex(dotIdx)}
                  className={`transition-all duration-300 cursor-pointer ${
                    activeFeaturedIndex % 4 === dotIdx
                      ? 'w-4 h-1.5 rounded-full bg-[#E5C158]'
                      : 'w-1.5 h-1.5 rounded-full bg-white/40 hover:bg-white/70'
                  }`}
                  title={`Slide ${dotIdx + 1}`}
                />
              ))}
            </div>

            {/* Content Overlay - Minimal side padding */}
            <div className="relative z-10 w-full px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-10">
              <div className="max-w-xl space-y-2">
                {/* Gold Featured Badge */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2A2111]/85 border border-[#855B09]/80 text-[#F3CE65] text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                  <Sparkles className="w-3 h-3 text-[#F3CE65]" />
                  <span>FEATURED CAUSE</span>
                </div>

                {/* Hero Title */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white font-serif leading-[1.12] tracking-tight drop-shadow-lg">
                  {featuredCampaign.titleEnglish}
                </h1>

                {/* Subtitle */}
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed drop-shadow line-clamp-2">
                  {featuredCampaign.description}
                </p>

                {/* Financial Stats & Progress */}
                <div className="space-y-1 pt-0.5">
                  <div className="flex items-baseline gap-2 text-white">
                    <span className="font-extrabold text-sm sm:text-base">
                      ETB {featuredCampaign.raisedAmountETB.toLocaleString()}
                    </span>
                    <span className="text-stone-400 text-xs">raised</span>
                  </div>

                  {/* Progress Bar with Percentage */}
                  <div className="flex items-center gap-2.5">
                    <div className="flex-1 max-w-md bg-stone-800/80 h-1.5 rounded-full overflow-hidden border border-white/10">
                      <div
                        className="bg-gradient-to-r from-[#B38038] to-[#F3CE65] h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${Math.round(
                            (featuredCampaign.raisedAmountETB / featuredCampaign.targetAmountETB) * 100
                          )}%`,
                        }}
                      />
                    </div>
                    <span className="text-stone-300 text-xs font-bold">
                      {Math.round(
                        (featuredCampaign.raisedAmountETB / featuredCampaign.targetAmountETB) * 100
                      )}%
                    </span>
                  </div>

                  <div className="text-stone-400 text-[11px]">
                    of ETB {featuredCampaign.targetAmountETB.toLocaleString()} goal
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    onClick={() => openDonationModal(featuredCampaign.titleEnglish, 2500)}
                    className="px-5 py-2.5 rounded-full bg-[#B38038] hover:bg-[#C89243] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-xl hover:shadow-[0_0_20px_rgba(179,128,56,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    <span>Donate Now</span>
                  </button>

                  <button
                    onClick={() => handleShare(featuredCampaign)}
                    className="px-4 py-2.5 rounded-full bg-black/45 hover:bg-black/70 border border-white/35 hover:border-white/70 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 backdrop-blur-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share Cause</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ══ Full Width Sections (Trending Causes, Value Props, Share) with Minimal Padding ══ */}
          <div className="w-full px-3 sm:px-4 md:px-6 space-y-5 sm:space-y-6 pt-5 sm:pt-6 animate-fadeIn">

            {/* ── Explore Causes & Initiatives (Header, Search & Tabs) ── */}
            <div className="space-y-4 pt-1">
              {/* Header Title & Search Row */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#855B09]">
                    {language === 'am' ? 'የቅድስት ቤተ ክርስቲያን ተልዕኮ' : 'FAITHFUL STEWARDSHIP'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2C1D07] font-serif mt-1">
                    {language === 'am' ? 'የበረከትና የልገሳ ማዕከል' : 'Explore Causes & Initiatives'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-2xl leading-relaxed">
                    {language === 'am'
                      ? 'የቅድስት ቤተ ክርስቲያንን ተልዕኮ ይደግፉ፤ ገዳማትን፣ አጥቢያዎችንና ወቅታዊ የልማት ፕሮጀክቶችን ያግዙ።'
                      : 'Support Holy Synod sanctioned causes across active relief campaigns, ancient monastery sustenance, parish projects, and general mission funds.'}
                  </p>
                </div>

                <div className="relative w-full md:w-80 shrink-0">
                  <Search className="w-4 h-4 text-[#855B09] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={language === 'am' ? 'ዘመቻዎችን፣ ገዳማትን ይፈልጉ...' : 'Search campaigns, monasteries...'}
                    value={campaignSearch}
                    onChange={(e) => setCampaignSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setCurrentSection('causes');
                      }
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E6DFD1] text-xs focus:outline-none focus:border-[#C8A84B] bg-white shadow-sm"
                  />
                </div>
              </div>

              {/* Horizontal Causes Tabs */}
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {([
                  { id: 'campaigns',   labelEn: 'Active Campaigns',    labelAm: 'ወቅታዊ ዘመቻዎች',  icon: Target,     count: `${MOCK_CAMPAIGNS.length}` },
                  { id: 'monasteries', labelEn: 'Adopt a Monastery',   labelAm: 'ገዳማትን ይደግፉ',   icon: Landmark,   count: `${MOCK_MONASTERIES.length}` },
                  { id: 'parishes',    labelEn: 'Give to a Parish',    labelAm: 'አጥቢያ አብያተ ክርስቲያናት', icon: ChurchIcon, count: `${MOCK_CHURCHES.length}+` },
                  { id: 'general',     labelEn: 'General Church Fund', labelAm: 'አጠቃላይ ፈንድ', icon: Building,   count: '5 Pillars' },
                ] as const).map((tab) => {
                  const Icon = tab.icon;
                  const isActive = causesTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setCausesTab(tab.id);
                      }}
                      className={`flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                        isActive
                          ? 'bg-[#06382D] text-white shadow-md border border-[#06382D]'
                          : 'bg-white text-stone-600 hover:bg-stone-50 border border-[#E6DFD1]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#E5C158]' : 'text-stone-400'}`} />
                      <span>{language === 'am' ? tab.labelAm : tab.labelEn}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                        isActive ? 'bg-white/20 text-[#E5C158]' : 'bg-stone-100 text-stone-500'
                      }`}>{tab.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Content: Active Campaigns (Trending) ── */}
            {causesTab === 'campaigns' && (
              <>
                {/* 2. TRENDING CAUSES SECTION */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Flame className="w-5 h-5 text-[#855B09] fill-[#855B09]" />
                      <h2 className="text-base sm:text-lg font-bold text-[#2C1D07] font-serif tracking-tight">
                        Trending Causes
                      </h2>
                    </div>
                    <button
                      onClick={() => { setCurrentSection('causes'); setCausesTab('campaigns'); }}
                      className="text-xs font-bold text-[#855B09] hover:text-[#5C3E06] flex items-center gap-1 transition-colors cursor-pointer group"
                    >
                      <span>View All Causes</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
                    {trendingCauses.map((camp) => {
                      const percent = Math.round((camp.raisedAmountETB / camp.targetAmountETB) * 100);
                      const isEducation = camp.category === 'Education';
                      const isRelief = camp.category === 'Relief';
                      const isWorship = camp.category === 'Worship';
                      const isMonasteries = camp.category === 'Monasteries';
                      const badgeClass = isEducation
                        ? 'bg-[#1E4D2B] text-[#A3E635] border border-[#22C55E]/40'
                        : isRelief ? 'bg-[#1E3A8A] text-[#93C5FD] border border-[#3B82F6]/40'
                        : isWorship ? 'bg-[#581C87] text-[#E9D5FF] border border-[#A855F7]/40'
                        : isMonasteries ? 'bg-[#854D0E] text-[#FEF08A] border border-[#EAB308]/40'
                        : 'bg-[#7C2D12] text-[#FED7AA] border border-[#F97316]/40';
                      const progressColor = isEducation ? '#16A34A' : isRelief ? '#2563EB' : isWorship ? '#9333EA' : isMonasteries ? '#D97706' : '#EA580C';
                      return (
                        <div key={camp.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
                          <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-stone-900">
                            <img src={camp.image} alt={camp.titleEnglish} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
                            <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-mono text-stone-200 border border-white/10 shadow">{camp.videoDuration || '0:30'}</div>
                            <button onClick={() => { setPreviewVideoUrl(camp.videoUrl || null); setPreviewVideoTitle(camp.titleEnglish); }} className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-110 hover:bg-black/80 transition-all cursor-pointer shadow-lg" title="Watch Video">
                              <Play className="w-4 h-4 fill-white translate-x-0.5" />
                            </button>
                            <div className="absolute bottom-2 left-2">
                              <span className={`text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow ${badgeClass}`}>{camp.categoryBadge || camp.category.toUpperCase()}</span>
                            </div>
                          </div>
                          <div className="p-2.5 sm:p-3 space-y-2 flex-1 flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <h3 onClick={() => { setSelectedCampaignSlug(camp.slug); setCurrentSection('campaign_detail'); }} className="text-xs font-bold text-[#2C1D07] leading-snug line-clamp-2 hover:text-[#855B09] transition-colors cursor-pointer">{camp.titleEnglish}</h3>
                              <div className="space-y-0.5 text-[10px]">
                                <div className="font-bold text-[#2C1D07]">ETB {camp.raisedAmountETB.toLocaleString()} <span className="font-normal text-[#6B7280]">raised</span></div>
                                <div className="text-[#6B7280]">of ETB {camp.targetAmountETB.toLocaleString()} goal</div>
                                <div className="flex items-center gap-1.5 pt-0.5">
                                  <div className="flex-1 bg-[#FAF8F3] h-1.5 rounded-full overflow-hidden border border-[#E6DFD1]">
                                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: progressColor }} />
                                  </div>
                                  <span className="text-[10px] font-bold text-[#855B09] min-w-[26px] text-right">{percent}%</span>
                                </div>
                              </div>
                            </div>
                            <div className="pt-1.5 flex items-center gap-1.5">
                              <button onClick={() => openDonationModal(camp.titleEnglish, 1000)} className="flex-1 btn-gold py-1.5 px-2 text-[11px] font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                                <Heart className="w-3 h-3 fill-current" /><span>Donate</span>
                              </button>
                              <button onClick={() => handleShare(camp)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] flex items-center justify-center text-[#855B09] transition-colors cursor-pointer shrink-0" title="Share Cause">
                                <Share2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. VALUE PROPOSITIONS CARD */}
                <div className="bg-white rounded-2xl border border-[#E6DFD1] p-4 sm:p-5 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-[#E6DFD1]">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#FFF8E7] border border-[#E6DFD1] flex items-center justify-center text-[#855B09] shrink-0 shadow-xs"><ChurchIcon className="w-5 h-5" /></div>
                      <div><h4 className="text-sm font-bold text-[#2C1D07]">Faith in Action</h4><p className="text-[11px] text-[#6B7280] mt-0.5 leading-relaxed">Every donation strengthens the body of Christ.</p></div>
                    </div>
                    <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:pl-6">
                      <div className="w-11 h-11 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#059669] shrink-0 shadow-xs"><Users className="w-5 h-5" /></div>
                      <div><h4 className="text-sm font-bold text-[#2C1D07]">Real Impact</h4><p className="text-[11px] text-[#6B7280] mt-0.5 leading-relaxed">Direct support to churches, communities & the needy.</p></div>
                    </div>
                    <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:pl-6">
                      <div className="w-11 h-11 rounded-full bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center text-[#D97706] shrink-0 shadow-xs"><ShieldCheck className="w-5 h-5" /></div>
                      <div><h4 className="text-sm font-bold text-[#2C1D07]">Transparent Giving</h4><p className="text-[11px] text-[#6B7280] mt-0.5 leading-relaxed">Your gift makes a lasting and visible difference.</p></div>
                    </div>
                  </div>
                </div>

                {/* 4. SHARE BAR */}
                <div className="bg-white rounded-2xl border border-[#E6DFD1] p-3.5 sm:p-4.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-sm">
                  <div className="space-y-0.5">
                    <h4 className="text-sm sm:text-base font-bold text-[#2C1D07]">Share to Multiply Good</h4>
                    <p className="text-xs text-[#6B7280]">Share a cause with your family and friends and help spread hope.</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                    <button onClick={() => { if (navigator.clipboard) { navigator.clipboard.writeText(window.location.origin + '/#give'); setShareToast('Giving Hub link copied to clipboard!'); setTimeout(() => setShareToast(null), 3000); } }} className="px-3.5 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] text-[#2C1D07] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95"><Link2 className="w-3.5 h-3.5 text-[#855B09]" /><span>Share Link</span></button>
                    <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')} className="px-3.5 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] text-[#2C1D07] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95"><span className="font-bold text-sm text-[#1877F2]">f</span><span>Facebook</span></button>
                    <button onClick={() => window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent('Ethiopian Orthodox Tewahedo Church - Giving & Stewardship Hub')}`, '_blank')} className="px-3.5 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] text-[#2C1D07] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95"><Send className="w-3 h-3 text-[#229ED9]" /><span>Telegram</span></button>
                    <button onClick={() => { if (navigator.share) { navigator.share({ title: 'EOTC Giving Hub', text: 'Support Ethiopian Orthodox Churches, monasteries, and urgent humanitarian relief.', url: window.location.href }).catch(() => {}); } else { setShareToast('Share options opened'); setTimeout(() => setShareToast(null), 3000); } }} className="px-3.5 py-2 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] text-[#2C1D07] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95"><MoreHorizontal className="w-3.5 h-3.5 text-[#855B09]" /><span>More</span></button>
                  </div>
                </div>
              </>
            )}

            {/* ── Content: Adopt a Monastery ── */}
            {causesTab === 'monasteries' && (
              <div className="space-y-5 pt-1 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
                  {MOCK_MONASTERIES.map((monastery) => {
                    const pct = Math.min(100, Math.round((monastery.raisedMonthlyETB / monastery.monthlyTargetETB) * 100));
                    return (
                      <div key={monastery.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
                        {/* Image */}
                        <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-stone-900">
                          <img src={monastery.image} alt={monastery.nameEnglish} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
                          {/* Century badge */}
                          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-mono text-stone-200 border border-white/10 shadow">
                            {monastery.centuryFounded.split(' ').slice(0,2).join(' ')}
                          </div>
                          {/* Category badge */}
                          <div className="absolute bottom-2 left-2">
                            <span className="text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow bg-[#854D0E] text-[#FEF08A] border border-[#EAB308]/40">
                              MONASTERY
                            </span>
                          </div>
                        </div>
                        {/* Content */}
                        <div className="p-2.5 sm:p-3 space-y-2 flex-1 flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <h3 className="text-xs font-bold text-[#2C1D07] leading-snug line-clamp-2 font-serif">
                              {monastery.nameEnglish}
                            </h3>
                            <div className="text-[10px] text-[#855B09] font-geez line-clamp-1">{monastery.nameAmharic}</div>
                            <div className="space-y-0.5 text-[10px]">
                              <div className="font-bold text-[#2C1D07]">
                                ETB {monastery.raisedMonthlyETB.toLocaleString()} <span className="font-normal text-[#6B7280]">/ mo raised</span>
                              </div>
                              <div className="text-[#6B7280]">of ETB {monastery.monthlyTargetETB.toLocaleString()} / mo · {monastery.currentSponsors} sponsors</div>
                              <div className="flex items-center gap-1.5 pt-0.5">
                                <div className="flex-1 bg-[#FAF8F3] h-1.5 rounded-full overflow-hidden border border-[#E6DFD1]">
                                  <div className="h-full rounded-full bg-[#C8A84B] transition-all duration-700" style={{ width: `${pct}%` }} />
                                </div>
                                <span className="text-[10px] font-bold text-[#855B09] min-w-[26px] text-right">{pct}%</span>
                              </div>
                            </div>
                          </div>
                          <div className="pt-1.5 flex items-center gap-1.5">
                            <button onClick={() => openDonationModal(`${monastery.nameEnglish} (${monastery.nameAmharic})`, 1500)} className="flex-1 btn-gold py-1.5 px-2 text-[11px] font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                              <Heart className="w-3 h-3 fill-current" /><span>Sponsor</span>
                            </button>
                            <button onClick={() => handleShare({ titleEnglish: monastery.nameEnglish, titleAmharic: monastery.nameAmharic, slug: monastery.slug })} className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] flex items-center justify-center text-[#855B09] transition-colors cursor-pointer shrink-0" title="Share">
                              <Share2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Content: Give to a Parish ── */}
            {causesTab === 'parishes' && (
              <div className="space-y-5 pt-1 animate-fadeIn">
                {/* Search filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#855B09] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input type="text" placeholder="Search parish by name or city..." value={churchSearch} onChange={(e) => setChurchSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DFD1] text-xs focus:outline-none focus:border-[#C8A84B] bg-white" />
                  </div>
                  <select value={churchDioceseFilter} onChange={(e) => setChurchDioceseFilter(e.target.value)} className="bg-white border border-[#E6DFD1] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#2C1D07] focus:outline-none focus:border-[#C8A84B]">
                    <option value="ALL">All Dioceses Worldwide</option>
                    <option value="Addis Ababa">Addis Ababa Diocese</option>
                    <option value="Gondar">Gondar Diocese</option>
                    <option value="Lalibela">Lalibela Diocese</option>
                    <option value="Axum">Axum Diocese</option>
                    <option value="North America">North America Diocese</option>
                    <option value="UK & Europe">UK & Europe Diocese</option>
                    <option value="Canada">Canada Diocese</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
                  {filteredChurches.map((church) => (
                    <div key={church.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
                      {/* Image */}
                      <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-stone-900">
                        <img src={church.photoUrl} alt={church.nameEnglish} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
                        <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-mono text-stone-200 border border-white/10 shadow">{church.city}</div>
                        <div className="absolute bottom-2 left-2">
                          <span className="text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow bg-[#1E4D2B] text-[#A3E635] border border-[#22C55E]/40">PARISH</span>
                        </div>
                      </div>
                      {/* Content */}
                      <div className="p-2.5 sm:p-3 space-y-2 flex-1 flex flex-col justify-between">
                        <div className="space-y-1">
                          <h3 className="text-xs font-bold text-[#2C1D07] leading-snug line-clamp-2 font-serif">{church.nameEnglish}</h3>
                          <div className="text-[10px] text-[#855B09] font-geez line-clamp-1">{church.nameAmharic}</div>
                          <div className="text-[10px] text-[#6B7280]">{church.tabotPatron} · {church.diocese}</div>
                        </div>
                        <div className="pt-1.5 flex items-center gap-1.5">
                          <button onClick={() => openDonationModal(`${church.nameEnglish} (${church.nameAmharic})`, 1000)} className="flex-1 btn-gold py-1.5 px-2 text-[11px] font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                            <Heart className="w-3 h-3 fill-current" /><span>Give</span>
                          </button>
                          <button onClick={() => handleShare({ titleEnglish: church.nameEnglish, titleAmharic: church.nameAmharic, slug: church.id })} className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] flex items-center justify-center text-[#855B09] transition-colors cursor-pointer shrink-0" title="Share">
                            <Share2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Content: General Church Fund ── */}
            {causesTab === 'general' && (
              <div className="space-y-5 pt-1 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
                  {GENERAL_FUND_PILLARS.map((pillar, idx) => {
                    const pillarBadges = [
                      'bg-[#1E3A8A] text-[#93C5FD] border border-[#3B82F6]/40',
                      'bg-[#1E4D2B] text-[#A3E635] border border-[#22C55E]/40',
                      'bg-[#854D0E] text-[#FEF08A] border border-[#EAB308]/40',
                      'bg-[#581C87] text-[#E9D5FF] border border-[#A855F7]/40',
                      'bg-[#7C2D12] text-[#FED7AA] border border-[#F97316]/40',
                    ];
                    const pillarProgressColors = ['#2563EB', '#16A34A', '#C8A84B', '#9333EA', '#EA580C'];
                    const pillarsImgs = [
                      'https://images.unsplash.com/photo-1548625361-1858548972b2?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1584794171574-fe3f84b43838?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=800',
                    ];
                    const pct = pillar.percentageAllocation;
                    return (
                      <div key={pillar.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
                        {/* Image */}
                        <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-stone-900">
                          <img src={pillarsImgs[idx]} alt={pillar.titleEn} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
                          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-mono text-stone-200 border border-white/10 shadow">{pct}% Alloc</div>
                          <div className="absolute bottom-2 left-2">
                            <span className={`text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow ${pillarBadges[idx % pillarBadges.length]}`}>PILLAR {idx + 1}</span>
                          </div>
                        </div>
                        {/* Content */}
                        <div className="p-2.5 sm:p-3 space-y-2 flex-1 flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <h3 className="text-xs font-bold text-[#2C1D07] leading-snug line-clamp-2 font-serif">{pillar.titleEn}</h3>
                            <div className="text-[10px] text-[#855B09] font-geez line-clamp-1">{pillar.titleAm}</div>
                            <div className="space-y-0.5 text-[10px]">
                              <div className="font-bold text-[#2C1D07]">ETB {(pillar.annualBudgetETB / 1000000).toFixed(0)}M <span className="font-normal text-[#6B7280]">annual budget</span></div>
                              <div className="flex items-center gap-1.5 pt-0.5">
                                <div className="flex-1 bg-[#FAF8F3] h-1.5 rounded-full overflow-hidden border border-[#E6DFD1]">
                                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct * 4}%`, backgroundColor: pillarProgressColors[idx % pillarProgressColors.length] }} />
                                </div>
                                <span className="text-[10px] font-bold text-[#855B09] min-w-[26px] text-right">{pct}%</span>
                              </div>
                            </div>
                          </div>
                          <div className="pt-1.5 flex items-center gap-1.5">
                            <button onClick={() => openDonationModal(`Pillar: ${pillar.titleEn}`, 1500)} className="flex-1 btn-gold py-1.5 px-2 text-[11px] font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                              <Heart className="w-3 h-3 fill-current" /><span>Donate</span>
                            </button>
                            <button onClick={() => handleShare({ titleEnglish: pillar.titleEn, titleAmharic: pillar.titleAm, slug: pillar.id })} className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF8F3] hover:bg-[#FFF8E7] border border-[#E6DFD1] hover:border-[#C8A84B] flex items-center justify-center text-[#855B09] transition-colors cursor-pointer shrink-0" title="Share">
                              <Share2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────
          VIEW C: CAUSES & GIVING DIRECTORY (/give/causes) - FULL WIDTH
      ─────────────────────────────────────────────────────────── */}
      {currentSection === 'causes' && (
        <div className="animate-fadeIn w-full min-h-screen bg-[#FBF9F4] pt-[84px] sm:pt-[96px] pb-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

            {/* Top Navigation & Breadcrumb */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6DFD1]">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentSection('hub')}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#855B09] border border-[#E6DFD1] hover:bg-stone-50 hover:text-[#5C3E06] transition shadow-sm cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                  <span>{language === 'am' ? 'ወደ ዋናው ማዕከል ተመለስ' : 'Back to Giving Hub'}</span>
                </button>
                <span className="text-stone-300">/</span>
                <span className="text-xs font-semibold text-stone-500">
                  {language === 'am' ? 'የበረከትና የልገሳ ዘርፎች' : 'Causes & Initiatives'}
                </span>
              </div>

              {/* Need Assistance Quick Contact */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => alert('EOTC Donor Desk: info@eotc-stewardship.org')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-stone-600 hover:text-[#855B09] transition cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#C8A84B]" />
                  <span>{language === 'am' ? 'ድጋፍ ይፈልጋሉ?' : 'Need Assistance?'}</span>
                </button>
              </div>
            </div>

            {/* Header Title & Search Row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#855B09]">
                  {language === 'am' ? 'የቅድስት ቤተ ክርስቲያን ተልዕኮ' : 'Faithful Stewardship'}
                </span>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2C1D07] font-serif mt-1">
                  {language === 'am' ? 'የበረከትና የልገሳ ማዕከል' : 'Explore Causes & Initiatives'}
                </h1>
                <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-2xl leading-relaxed">
                  {language === 'am'
                    ? 'የቅድስት ቤተ ክርስቲያንን ተልዕኮ ይደግፉ፤ ገዳማትን፣ አጥቢያዎችንና ወቅታዊ የልማት ፕሮጀክቶችን ያግዙ።'
                    : 'Support Holy Synod sanctioned causes across active relief campaigns, ancient monastery sustenance, parish projects, and general mission funds.'}
                </p>
              </div>

              <div className="relative w-full md:w-80 shrink-0">
                <Search className="w-4 h-4 text-[#855B09] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={language === 'am' ? 'ዘመቻዎችን፣ ገዳማትን ይፈልጉ...' : 'Search campaigns, monasteries...'}
                  value={campaignSearch}
                  onChange={(e) => setCampaignSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E6DFD1] text-xs focus:outline-none focus:border-[#C8A84B] bg-white shadow-sm"
                />
              </div>
            </div>

            {/* Horizontal Causes Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E6DFD1]">
              {([
                { id: 'campaigns',   labelEn: 'Active Campaigns',    labelAm: 'ወቅታዊ ዘመቻዎች',  icon: Target,     count: `${MOCK_CAMPAIGNS.length}` },
                { id: 'monasteries', labelEn: 'Adopt a Monastery',   labelAm: 'ገዳማትን ይደግፉ',   icon: Landmark,   count: `${MOCK_MONASTERIES.length}` },
                { id: 'parishes',    labelEn: 'Give to a Parish',    labelAm: 'አጥቢያ አብያተ ክርስቲያናት', icon: ChurchIcon, count: `${MOCK_CHURCHES.length}+` },
                { id: 'general',     labelEn: 'General Church Fund', labelAm: 'አጠቃላይ ፈንድ', icon: Building,   count: '5 Pillars' },
              ] as const).map((tab) => {
                const Icon = tab.icon;
                const isActive = causesTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setCausesTab(tab.id)}
                    className={`flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-[#06382D] text-white shadow-md'
                        : 'bg-white text-stone-600 hover:bg-stone-50 border border-[#E6DFD1]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#E5C158]' : 'text-stone-400'}`} />
                    <span>{language === 'am' ? tab.labelAm : tab.labelEn}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                      isActive ? 'bg-white/20 text-[#E5C158]' : 'bg-stone-100 text-stone-500'
                    }`}>{tab.count}</span>
                  </button>
                );
              })}
            </div>

            {/* ── Active Campaigns Tab ── */}
            {causesTab === 'campaigns' && (
              <div id="give-campaigns" className="space-y-6 animate-fadeIn">
                {/* Section Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-[#855B09] flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#855B09]" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-[#2C1D07] font-serif">
                        {language === 'am' ? 'ወቅታዊ የልማትና የበረከት ዘመቻዎች' : 'Active Church Campaigns & Relief Funds'}
                      </h2>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Holy Synod authorized crowdfunding initiatives for heritage preservation, rural wells, youth theological education, and humanitarian relief.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-[#4A3B22] font-semibold self-end sm:self-auto shrink-0 cursor-pointer">
                    <span className="text-[#6B7280]">Sort by:</span>
                    <span className="text-[#855B09] font-bold">Recently Added ▾</span>
                  </div>
                </div>



                {/* ══ 4-COLUMN VIDEO CAMPAIGN CARDS GRID ══ */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-2">
                  {filteredCampaigns.map((camp) => {
                    const pct = Math.round((camp.raisedAmountETB / camp.targetAmountETB) * 100);
                    return (
                      <div
                        key={camp.id}
                        className="rounded-3xl border border-stone-800/80 bg-[#141716] p-4 flex flex-col justify-between hover:border-[#C8A84B]/60 transition-all duration-300 shadow-xl group"
                      >
                        {/* ── Top: Short Video Player with Overlays ── */}
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 mb-3.5 select-none">
                          {camp.videoUrl ? (
                            <video
                              src={camp.videoUrl}
                              poster={camp.image}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                              loop
                              muted
                              playsInline
                              onMouseEnter={(e) => {
                                e.currentTarget.play().catch(() => {});
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.pause();
                                e.currentTarget.currentTime = 0;
                              }}
                              onClick={() => {
                                setSelectedCampaignSlug(camp.slug);
                                setCurrentSection('campaign_detail');
                              }}
                            />
                          ) : (
                            <img
                              src={camp.image}
                              alt={camp.titleEnglish}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                              onClick={() => {
                                setSelectedCampaignSlug(camp.slug);
                                setCurrentSection('campaign_detail');
                              }}
                            />
                          )}

                          {/* Top Right Duration & Menu */}
                          <div className="absolute top-2.5 right-2.5 flex flex-col items-end gap-1.5 z-10 pointer-events-auto">
                            <span className="bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white/90 shadow">
                              {camp.videoDuration || '0:30'}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleShare(camp);
                              }}
                              className="text-white/80 hover:text-white p-0.5 transition cursor-pointer"
                              title="Share"
                            >
                              <MoreVertical className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Center Play Indicator on Hover */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-black/25">
                            <div className="w-10 h-10 rounded-full bg-black/70 backdrop-blur-md flex items-center justify-center text-white shadow-lg border border-white/20">
                              <Play className="w-4 h-4 fill-current translate-x-0.5 text-[#E5C158]" />
                            </div>
                          </div>

                          {/* Bottom Left Category Badge */}
                          <div className="absolute bottom-2.5 left-2.5 z-10">
                            <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded tracking-wider shadow-md ${camp.badgeBgColor || 'bg-[#855B09] text-[#FFDF80]'}`}>
                              {camp.categoryBadge || camp.category}
                            </span>
                          </div>
                        </div>

                        {/* ── Center: Title & Raised Progress ── */}
                        <div className="space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3
                              onClick={() => {
                                setSelectedCampaignSlug(camp.slug);
                                setCurrentSection('campaign_detail');
                              }}
                              className="font-serif text-[15px] font-bold text-white line-clamp-2 leading-snug cursor-pointer hover:text-[#E5C368] transition-colors"
                            >
                              {camp.titleEnglish}
                            </h3>
                            <div className="text-[11px] text-[#C8A84B] font-geez line-clamp-1 mt-0.5">
                              {camp.titleAmharic}
                            </div>
                          </div>

                          {/* Raised & Target Metrics */}
                          <div className="space-y-1.5 pt-1">
                            <div className="text-xs font-bold text-white font-mono">
                              ETB {camp.raisedAmountETB.toLocaleString()}{' '}
                              <span className="text-white/45 text-[11px] font-normal font-sans">raised</span>
                            </div>
                            <div className="text-[11px] text-white/45">
                              of ETB {camp.targetAmountETB.toLocaleString()} goal
                            </div>

                            {/* Progress Bar & Percentage */}
                            <div className="flex items-center gap-2.5 pt-1">
                              <div className="flex-1 bg-white/10 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{
                                    width: `${Math.min(pct, 100)}%`,
                                    backgroundColor: camp.accentColor || '#C8A84B'
                                  }}
                                />
                              </div>
                              <span className="text-[11px] font-mono font-bold text-white/70 shrink-0">
                                {pct}%
                              </span>
                            </div>
                          </div>

                          {/* ── Bottom: Share Button ── */}
                          <div className="pt-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleShare(camp);
                              }}
                              className="w-full py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white/90 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer shadow-sm active:scale-[0.98]"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                              <span>Share</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ══ BOTTOM PROMO BANNER (MATCHING DESIGN) ══ */}
                <div className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-r from-[#1E1710] via-[#161A17] to-[#121614] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
                  <div className="flex items-center gap-6">
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border border-white/10 shadow-lg hidden sm:block">
                      <img
                        src="/assets/images/sermon_prayer_candle.jpg"
                        alt="Sacred blessing"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#FAF8F3]">
                        {language === 'am' ? 'ስጦታዎ ለዘላለም ይኖራል።' : 'Your gift changes eternity.'}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-stone-300 max-w-lg leading-relaxed">
                        {language === 'am'
                          ? 'እያንዳንዱ የቸርነት ተግባር እምነትን ያጸናል፣ ተስፋን ያድሳል፣ ለተቸገሩትም ብርሃንን ያመጣል።'
                          : 'Every act of generosity builds faith, restores hope, and brings light to those in need.'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => openDonationModal('Memorial Church Campaign', 2000)}
                    className="btn-gold px-6 py-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 shadow-xl shrink-0 cursor-pointer hover:scale-105 transition-transform"
                  >
                    <span>📋 {language === 'am' ? 'የራስዎን ዘመቻ ይጀምሩ' : 'Create Your Campaign'}</span>
                  </button>
                </div>

                {/* Toast Notification */}
                {shareToast && (
                  <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#06382D] text-white px-4 py-3 rounded-2xl shadow-2xl border border-[#C8A84B] animate-fadeIn">
                    <Check className="w-4 h-4 text-[#E5C158]" />
                    <span className="text-xs font-bold">{shareToast}</span>
                  </div>
                )}
              </div>
            )}

            {/* ── Adopt a Monastery Tab ── */}
            {causesTab === 'monasteries' && (
              <div id="give-monastery" className="space-y-6 animate-fadeIn">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-[#855B09] flex items-center justify-center shrink-0 mt-0.5">
                      <Landmark className="w-4 h-4 text-[#855B09]" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-[#2C1D07] font-serif">
                        {language === 'am' ? 'የገዳማውያን ጉዲፈቻና የድጋፍ መርሐ ግብር' : 'Adopt & Sponsor an Ancient Monastery'}
                      </h2>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Guarantee food, medical care, and altar supplies for Ethiopia's 1,600-year-old desert monasteries.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#4A3B22] font-semibold self-end sm:self-auto shrink-0">
                    <span className="text-[#6B7280]">Sort by:</span>
                    <span className="text-[#855B09] font-bold">Most Urgent ▾</span>
                  </div>
                </div>

                {/* Dark 4-Column Card Grid — same as Active Campaigns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-2">
                  {MOCK_MONASTERIES.map((monastery) => {
                    const pct = Math.min(100, Math.round((monastery.raisedMonthlyETB / monastery.monthlyTargetETB) * 100));
                    return (
                      <div
                        key={monastery.id}
                        className="rounded-3xl border border-stone-800/80 bg-[#141716] p-4 flex flex-col justify-between hover:border-[#C8A84B]/60 transition-all duration-300 shadow-xl group"
                      >
                        {/* Thumbnail */}
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 mb-3.5 select-none">
                          <img
                            src={monastery.image}
                            alt={monastery.nameEnglish}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {/* Century badge top-right */}
                          <div className="absolute top-2.5 right-2.5 z-10">
                            <span className="bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white/90 shadow">
                              {monastery.centuryFounded.split(' ').slice(0,2).join(' ')}
                            </span>
                          </div>
                          {/* Share button */}
                          <button
                            onClick={() => handleShare({ titleEnglish: monastery.nameEnglish, titleAmharic: monastery.nameAmharic, slug: monastery.slug })}
                            className="absolute top-2.5 left-2.5 text-white/80 hover:text-white p-0.5 transition cursor-pointer z-10"
                            title="Share"
                          >
                            <MoreVertical className="w-3.5 h-3.5" />
                          </button>
                          {/* Monastery category badge */}
                          <div className="absolute bottom-2.5 left-2.5 z-10">
                            <span className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded tracking-wider shadow-md bg-[#854D0E] text-[#FEF08A] border border-[#EAB308]/40">
                              MONASTERY
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif text-[15px] font-bold text-white line-clamp-2 leading-snug">
                              {monastery.nameEnglish}
                            </h3>
                            <div className="text-[11px] text-[#C8A84B] font-geez line-clamp-1 mt-0.5">
                              {monastery.nameAmharic}
                            </div>
                          </div>

                          {/* Metrics */}
                          <div className="space-y-1.5 pt-1">
                            <div className="text-xs font-bold text-white font-mono">
                              ETB {monastery.raisedMonthlyETB.toLocaleString()}{' '}
                              <span className="text-white/45 text-[11px] font-normal font-sans">/ mo raised</span>
                            </div>
                            <div className="text-[11px] text-white/45">
                              of ETB {monastery.monthlyTargetETB.toLocaleString()} / mo · {monastery.currentSponsors} sponsors
                            </div>
                            <div className="flex items-center gap-2.5 pt-1">
                              <div className="flex-1 bg-white/10 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-500 bg-[#C8A84B]"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="text-[11px] font-mono font-bold text-white/70 shrink-0">{pct}%</span>
                            </div>
                          </div>

                          {/* Sponsor button */}
                          <div className="pt-2">
                            <button
                              onClick={() => openDonationModal(`${monastery.nameEnglish} (${monastery.nameAmharic})`, 1500)}
                              className="w-full py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white/90 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer shadow-sm active:scale-[0.98]"
                            >
                              <Heart className="w-3.5 h-3.5 fill-current text-[#C8A84B]" />
                              <span>Sponsor Monastery</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Give to a Parish Tab ── */}
            {causesTab === 'parishes' && (
              <div id="give-parish" className="space-y-6 animate-fadeIn">
                {/* Header + Search/Filter Row */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-[#855B09] flex items-center justify-center shrink-0 mt-0.5">
                      <ChurchIcon className="w-4 h-4 text-[#855B09]" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-[#2C1D07] font-serif">
                        {language === 'am' ? 'ለአጥቢያ ቤተ ክርስቲያንዎ መዋጮ ያድርጉ' : 'Give Directly to Your Local Parish'}
                      </h2>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Select your home parish to remit monthly tithes (ዐሥራት), building donations, or Sunday school sponsorships.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#4A3B22] font-semibold self-end sm:self-auto shrink-0">
                    <span className="text-[#6B7280]">Sort by:</span>
                    <span className="text-[#855B09] font-bold">Recently Added ▾</span>
                  </div>
                </div>

                {/* Search & Diocese Filter */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#855B09] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search parish by name or city..."
                      value={churchSearch}
                      onChange={(e) => setChurchSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-800/50 text-xs focus:outline-none focus:border-[#C8A84B] bg-[#1A1A1A] text-white placeholder-white/30"
                    />
                  </div>
                  <select
                    value={churchDioceseFilter}
                    onChange={(e) => setChurchDioceseFilter(e.target.value)}
                    className="bg-[#1A1A1A] border border-stone-800/50 rounded-xl px-4 py-2.5 text-xs font-semibold text-white focus:outline-none focus:border-[#C8A84B]"
                  >
                    <option value="ALL">All Dioceses Worldwide</option>
                    <option value="Addis Ababa">Addis Ababa Diocese</option>
                    <option value="Gondar">Gondar Diocese</option>
                    <option value="Lalibela">Lalibela Diocese</option>
                    <option value="Axum">Axum Diocese</option>
                    <option value="North America">North America Diocese</option>
                    <option value="UK & Europe">UK & Europe Diocese</option>
                    <option value="Canada">Canada Diocese</option>
                  </select>
                </div>

                {/* Dark 4-Column Card Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-2">
                  {filteredChurches.map((church) => (
                    <div
                      key={church.id}
                      className="rounded-3xl border border-stone-800/80 bg-[#141716] p-4 flex flex-col justify-between hover:border-[#C8A84B]/60 transition-all duration-300 shadow-xl group"
                    >
                      {/* Photo */}
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 mb-3.5 select-none">
                        <img
                          src={church.photoUrl}
                          alt={church.nameEnglish}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {/* Location badge */}
                        <div className="absolute top-2.5 right-2.5 z-10">
                          <span className="bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white/90 shadow">
                            {church.city}
                          </span>
                        </div>
                        <button
                          onClick={() => handleShare({ titleEnglish: church.nameEnglish, titleAmharic: church.nameAmharic, slug: church.id })}
                          className="absolute top-2.5 left-2.5 text-white/80 hover:text-white p-0.5 transition cursor-pointer z-10"
                          title="Share"
                        >
                          <MoreVertical className="w-3.5 h-3.5" />
                        </button>
                        <div className="absolute bottom-2.5 left-2.5 z-10">
                          <span className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded tracking-wider shadow-md bg-[#1E4D2B] text-[#A3E635] border border-[#22C55E]/40">
                            PARISH
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif text-[15px] font-bold text-white line-clamp-2 leading-snug">
                            {church.nameEnglish}
                          </h3>
                          <div className="text-[11px] text-[#C8A84B] font-geez line-clamp-1 mt-0.5">
                            {church.nameAmharic}
                          </div>
                          <div className="text-[10px] text-white/40 mt-1">
                            {church.tabotPatron} · {church.diocese}
                          </div>
                        </div>

                        {/* Give button */}
                        <div className="pt-2">
                          <button
                            onClick={() => openDonationModal(`${church.nameEnglish} (${church.nameAmharic})`, 1000)}
                            className="w-full py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white/90 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer shadow-sm active:scale-[0.98]"
                          >
                            <Heart className="w-3.5 h-3.5 fill-current text-[#C8A84B]" />
                            <span>Give to this Church</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── General Church Fund Tab ── */}
            {causesTab === 'general' && (
              <div id="give-general" className="space-y-6 animate-fadeIn">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-[#855B09] flex items-center justify-center shrink-0 mt-0.5">
                      <Building className="w-4 h-4 text-[#855B09]" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-[#2C1D07] font-serif">
                        {language === 'am' ? 'የመንበረ ፓትርያርክ ማዕከላዊ ፈንድ ምሰሶዎች' : 'General Church Fund — 5 Core Pillars'}
                      </h2>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Unrestricted central contributions distributed according to Holy Synod annual budget allocations.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => openDonationModal('General Patriarchate Central Fund', 2000)}
                    className="btn-gold px-5 py-2.5 text-xs font-bold flex items-center gap-2 shadow-sm shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Give to General Fund</span>
                  </button>
                </div>

                {/* Dark 4-Column (but 5 pillars → wraps nicely) Card Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-2">
                  {GENERAL_FUND_PILLARS.map((pillar, idx) => {
                    const pillarColors = [
                      { badge: 'bg-[#1E3A8A] text-[#93C5FD] border border-[#3B82F6]/40', accent: '#60A5FA' },
                      { badge: 'bg-[#1E4D2B] text-[#A3E635] border border-[#22C55E]/40', accent: '#4ADE80' },
                      { badge: 'bg-[#854D0E] text-[#FEF08A] border border-[#EAB308]/40', accent: '#C8A84B' },
                      { badge: 'bg-[#581C87] text-[#E9D5FF] border border-[#A855F7]/40', accent: '#C084FC' },
                      { badge: 'bg-[#7C2D12] text-[#FED7AA] border border-[#F97316]/40', accent: '#FB923C' },
                    ];
                    const color = pillarColors[idx % pillarColors.length];
                    const pillarsImgs = [
                      'https://images.unsplash.com/photo-1548625361-1858548972b2?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1584794171574-fe3f84b43838?auto=format&fit=crop&q=80&w=800',
                      'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=800',
                    ];
                    const pct = pillar.percentageAllocation;
                    return (
                      <div
                        key={pillar.id}
                        className="rounded-3xl border border-stone-800/80 bg-[#141716] p-4 flex flex-col justify-between hover:border-[#C8A84B]/60 transition-all duration-300 shadow-xl group"
                      >
                        {/* Thumbnail */}
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 mb-3.5 select-none">
                          <img
                            src={pillarsImgs[idx]}
                            alt={pillar.titleEn}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          {/* Allocation badge top-right */}
                          <div className="absolute top-2.5 right-2.5 z-10">
                            <span className="bg-black/75 backdrop-blur-md text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white/90 shadow">
                              {pct}% Alloc
                            </span>
                          </div>
                          <button
                            onClick={() => handleShare({ titleEnglish: pillar.titleEn, titleAmharic: pillar.titleAm, slug: pillar.id })}
                            className="absolute top-2.5 left-2.5 text-white/80 hover:text-white p-0.5 transition cursor-pointer z-10"
                            title="Share"
                          >
                            <MoreVertical className="w-3.5 h-3.5" />
                          </button>
                          <div className="absolute bottom-2.5 left-2.5 z-10">
                            <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded tracking-wider shadow-md ${color.badge}`}>
                              PILLAR {idx + 1}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif text-[15px] font-bold text-white line-clamp-2 leading-snug">
                              {pillar.titleEn}
                            </h3>
                            <div className="text-[11px] text-[#C8A84B] font-geez line-clamp-1 mt-0.5">
                              {pillar.titleAm}
                            </div>
                            <p className="text-[11px] text-white/45 line-clamp-2 mt-1 leading-relaxed">
                              {pillar.descriptionEn}
                            </p>
                          </div>

                          {/* Budget metric */}
                          <div className="space-y-1.5 pt-1">
                            <div className="text-xs font-bold text-white font-mono">
                              ETB {(pillar.annualBudgetETB / 1000000).toFixed(0)}M{' '}
                              <span className="text-white/45 text-[11px] font-normal font-sans">annual budget</span>
                            </div>
                            <div className="flex items-center gap-2.5 pt-1">
                              <div className="flex-1 bg-white/10 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{ width: `${pct * 4}%`, backgroundColor: color.accent }}
                                />
                              </div>
                              <span className="text-[11px] font-mono font-bold text-white/70 shrink-0">{pct}%</span>
                            </div>
                          </div>

                          {/* Designate button */}
                          <div className="pt-2">
                            <button
                              onClick={() => openDonationModal(`Pillar: ${pillar.titleEn}`, 1500)}
                              className="w-full py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white/90 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer shadow-sm active:scale-[0.98]"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                              <span>Designate to Pillar</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────
          VIEW E: INDIVIDUAL CAMPAIGN PAGE (/give/campaigns/[slug])
      ─────────────────────────────────────────────────────────── */}
      {currentSection === 'campaign_detail' && currentCampaign && (
        <div className="w-full min-h-screen bg-[#FBF9F4] pt-[88px] sm:pt-[104px] md:pt-[116px] pb-20 animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

            {/* Top Return Breadcrumb Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E6DFD1]">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentSection('causes')}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#855B09] border border-[#E6DFD1] hover:bg-stone-50 hover:text-[#5C3E06] transition shadow-sm cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                  <span>{language === 'am' ? 'ወደ ዘመቻዎች ዝርዝር' : 'Back to Campaigns'}</span>
                </button>
                <button
                  onClick={() => setCurrentSection('hub')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#855B09] transition cursor-pointer"
                >
                  <span>{language === 'am' ? 'ዋና ማዕከል' : 'Giving Hub'}</span>
                </button>
                <span className="text-stone-300">/</span>
                <span className="text-xs font-bold text-stone-700 truncate max-w-xs sm:max-w-md">
                  {currentCampaign.titleEnglish}
                </span>
              </div>

              {/* Share Campaign Action */}
              <button
                onClick={() => handleShare(currentCampaign)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#855B09] bg-white border border-[#E6DFD1] px-3.5 py-2 rounded-xl hover:bg-stone-50 shadow-sm transition cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Campaign</span>
              </button>
            </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Col (8 cols) - Story, Updates, Budget */}
            <div className="lg:col-span-8 space-y-8">
              {/* Campaign Banner Header */}
              <div className="bg-white rounded-3xl border border-[#E6DFD1] overflow-hidden shadow-sm">
                <div className="relative h-72 sm:h-96 w-full">
                  <img
                    src={currentCampaign.image}
                    alt={currentCampaign.titleEnglish}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="badge-gold text-xs font-bold uppercase shadow-lg">
                      {currentCampaign.category}
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-geez">{currentCampaign.titleAmharic}</h2>
                    <p className="text-sm font-medium text-[#C8A84B]">{currentCampaign.titleEnglish}</p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[#855B09]">Project Background & Spiritual Mandate</h4>
                    <p className="text-xs sm:text-sm text-[#2C1D07] font-geez leading-relaxed bg-[#FAF8F3] p-4 rounded-2xl border border-[#E6DFD1]">
                      {currentCampaign.longDescriptionAm}
                    </p>
                    <p className="text-xs sm:text-sm text-[#4A3B22] leading-relaxed pt-2">
                      {currentCampaign.longDescriptionEn}
                    </p>
                  </div>

                  {/* Leadership Box */}
                  <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#E6DFD1] text-xs space-y-1">
                    <div><strong>Supervising Authority:</strong> {currentCampaign.organizer}</div>
                    <div><strong>Episcopal Overseer:</strong> {currentCampaign.leadBishop}</div>
                  </div>
                </div>
              </div>

              {/* Budget Allocation Breakdown */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DFD1] shadow-sm space-y-4">
                <h3 className="text-lg font-black text-[#2C1D07] font-serif flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#855B09]" />
                  <span>Transparent Budget Allocation (የበጀት ክፍፍል ዝርዝር)</span>
                </h3>
                <div className="space-y-3">
                  {currentCampaign.budgetBreakdown.map((b, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-[#2C1D07]">{b.category}</span>
                        <span className="font-mono text-[#855B09]">ETB {b.amountETB.toLocaleString()} ({b.percentage}%)</span>
                      </div>
                      <div className="w-full bg-[#FAF8F3] h-2.5 rounded-full overflow-hidden border border-[#E6DFD1]">
                        <div className="bg-[#C8A84B] h-full rounded-full" style={{ width: `${b.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Bank Accounts */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DFD1] shadow-sm space-y-4">
                <h3 className="text-lg font-black text-[#2C1D07] font-serif flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#855B09]" />
                  <span>Direct Bank Wire & App Accounts (የባንክ ሒሳብ ቁጥሮች)</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentCampaign.bankAccounts.map((b, i) => (
                    <div key={i} className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#E6DFD1] space-y-1 text-xs">
                      <div className="font-bold text-[#855B09]">{b.bank}</div>
                      <div className="font-mono text-base font-black text-[#2C1D07]">{b.account}</div>
                      <div className="text-[11px] text-[#6B7280]">Branch: {b.branch}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Updates */}
              {currentCampaign.updates && currentCampaign.updates.length > 0 && (
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DFD1] shadow-sm space-y-4">
                  <h3 className="text-lg font-black text-[#2C1D07] font-serif flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#855B09]" />
                    <span>Field Progress Updates (የሥራ እንቅስቃሴ ሪፖርቶች)</span>
                  </h3>
                  <div className="space-y-4">
                    {currentCampaign.updates.map((up, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E6DFD1] space-y-1 text-xs">
                        <div className="flex justify-between items-center font-bold text-[#855B09]">
                          <span>{up.title}</span>
                          <span className="font-mono text-[10px] text-[#6B7280]">{up.date} ({up.ethiopianDate})</span>
                        </div>
                        <p className="text-[#4A3B22] leading-relaxed pt-1">{up.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Col (4 cols) - Sticky Donation Card */}
            <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#C8A84B] shadow-xl space-y-6 lg:sticky lg:top-28">
              <div className="space-y-2">
                <span className="badge-gold text-[9px] uppercase font-bold">ONLINE GIVING GATEWAY</span>
                <div className="text-2xl font-black text-[#2C1D07] font-mono">
                  ETB {currentCampaign.raisedAmountETB.toLocaleString()}
                </div>
                <div className="text-xs text-[#6B7280]">
                  raised of ETB {currentCampaign.targetAmountETB.toLocaleString()} goal
                </div>
                <div className="w-full bg-[#FAF8F3] h-3 rounded-full overflow-hidden border border-[#E6DFD1]">
                  <div
                    className="bg-[#C8A84B] h-full rounded-full"
                    style={{ width: `${Math.round((currentCampaign.raisedAmountETB / currentCampaign.targetAmountETB) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-bold text-[#855B09] pt-1">
                  <span>{Math.round((currentCampaign.raisedAmountETB / currentCampaign.targetAmountETB) * 100)}% Funded</span>
                  <span>{currentCampaign.donorsCount.toLocaleString()} Donors</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6DFD1] space-y-3">
                <button
                  onClick={() => openDonationModal(currentCampaign.titleEnglish, 2500)}
                  className="w-full btn-gold py-3 text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Donate to This Fund</span>
                </button>

                <button
                  onClick={() => {
                    const url = `${window.location.origin}/give/campaigns/${currentCampaign.slug}`;
                    navigator.clipboard.writeText(url);
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 2000);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#FAF8F3] border border-[#E6DFD1] hover:border-[#C8A84B] text-xs font-bold text-[#855B09] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Link Copied!' : 'Share Campaign Link'}</span>
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────
          VIEW H: DONOR ACCOUNT PORTAL (/give/account)
      ─────────────────────────────────────────────────────────── */}
      {currentSection === 'account' && (
        <div className="container mx-auto px-4 pt-[88px] sm:pt-[104px] pb-16 space-y-6 animate-fadeIn max-w-7xl">
          {/* Top Return Button */}
          <div className="flex items-center justify-between pb-3 border-b border-[#E6DFD1]">
            <button
              onClick={() => setCurrentSection('hub')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-1.5 text-xs font-bold text-[#855B09] border border-[#E6DFD1] hover:bg-stone-50 transition shadow-sm cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              <span>Back to Giving Hub</span>
            </button>
            <span className="badge-gold text-[10px] uppercase font-bold tracking-wider">
              EOTC Official Faithful Portal
            </span>
          </div>

          {/* ══ FULL-WIDTH MAIN CONTENT ══ */}
          <main className="w-full space-y-6">
              {/* 1. Profile Overview Card */}
              <div className="bg-white rounded-2xl border border-[#E6DFD1] p-6 sm:p-7 shadow-sm space-y-5">
                <h3 className="text-base font-bold text-[#2C1D07] font-serif">Profile Overview</h3>

                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  {/* Left: Avatar & Personal Info */}
                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full overflow-hidden shrink-0 border-2 border-[#E6DFD1] shadow-sm relative">
                      <img
                        src="/assets/images/holy_trinity_interior.jpg"
                        alt="Profile avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg sm:text-xl font-bold text-[#2C1D07] font-serif">
                          Yohannes Wolde Mariam
                        </h2>
                        <span className="bg-[#FFF8E7] text-[#855B09] border border-[#E6DFD1] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          Faithful Member
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#6B7280]">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#C8A84B] font-bold">†</span>
                          <span>Baptized: Haile Sellassie (ኃይለ ሥላሴ)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#855B09] shrink-0" />
                          <span>Holy Trinity Cathedral, Addis Ababa</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#855B09] shrink-0" />
                          <span>yohannes.mariam@email.com</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[#855B09] shrink-0" />
                          <span>+251 91 123 4567</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Lifetime Giving & Donate Button */}
                  <div className="flex flex-col items-start md:items-end gap-2 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-[#E6DFD1]">
                    <div className="flex items-center gap-1 text-xs text-[#6B7280]">
                      <span>Lifetime Giving</span>
                      <Info className="w-3.5 h-3.5 text-[#855B09]" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-[#2C1D07] font-sans">
                      ETB 48,500
                    </div>
                    <div className="text-[11px] text-[#6B7280]">
                      Since Jun 12, 2023
                    </div>
                    <button
                      onClick={() => openDonationModal('General Church Fund', 2000)}
                      className="mt-1 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C8A84B] hover:from-[#C8A84B] hover:to-[#D4AF37] text-[#1A2C1C] text-xs font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      <span>Make a Donation</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. 5-Metrics Stat Strip */}
              <div className="bg-white rounded-2xl border border-[#E6DFD1] p-5 shadow-sm grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E6DFD1] gap-4 sm:gap-0">
                {[
                  { label: 'Given This Year', val: 'ETB 12,500', icon: Coins },
                  { label: 'Total Donations', val: '8', icon: Heart },
                  { label: 'Active Pledges', val: '2', icon: Calendar },
                  { label: 'Causes Supported', val: '3', icon: ChurchIcon },
                  { label: 'Tax Statement Available', val: '1', icon: FileText },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className={`flex items-center gap-3 ${i > 0 ? 'sm:pl-5' : ''} ${i < 4 ? 'sm:pr-5' : ''} pt-2 sm:pt-0`}>
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F3] text-[#855B09] border border-[#E6DFD1] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-base font-black text-[#2C1D07] font-sans">{stat.val}</div>
                        <div className="text-[10px] font-medium text-[#6B7280] leading-tight">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 3. Two-Column Middle Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Card: Recent Giving Activity */}
                <div className="bg-white rounded-2xl border border-[#E6DFD1] p-6 shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-[#2C1D07] font-serif">Recent Giving Activity</h3>
                      <button
                        onClick={() => setDonorTab('my_giving')}
                        className="text-xs font-bold text-[#855B09] hover:underline cursor-pointer"
                      >
                        View All
                      </button>
                    </div>

                    <div className="space-y-3.5">
                      {[
                        {
                          date: 'Aug 14, 2026',
                          title: 'Lalibela Rock-Hewn Churches Emergency Fund',
                          desc: 'Preserving UNESCO heritage churches',
                          amount: 'ETB 5,000',
                          method: 'Telebirr',
                          img: '/assets/images/lalibela_sunset.jpg',
                        },
                        {
                          date: 'Aug 01, 2026',
                          title: 'Debre Damo Monastery Monthly Adoption',
                          desc: 'Supporting ancient monastic life',
                          amount: 'ETB 1,500',
                          method: 'CBE Birr',
                          img: '/assets/images/debre_damo.jpg',
                        },
                        {
                          date: 'Jul 15, 2026',
                          title: 'General Patriarchate Theological Fund',
                          desc: 'Investing in clergy & theological education',
                          amount: 'ETB 2,500',
                          method: 'Visa **** 4012',
                          img: '/assets/images/hero_church.jpg',
                        },
                        {
                          date: 'Jun 22, 2026',
                          title: 'Saint Yared Manuscripts Digitization',
                          desc: 'Preserving our sacred manuscripts',
                          amount: 'ETB 3,000',
                          method: 'Telebirr',
                          img: '/assets/images/liturgical_manuscript_featured.jpg',
                        },
                      ].map((act, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-[#FAF8F3] transition-colors">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-[#E6DFD1]">
                              <img src={act.img} alt={act.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] text-[#6B7280] font-mono">{act.date}</div>
                              <h4 className="text-xs font-bold text-[#2C1D07] truncate">{act.title}</h4>
                              <p className="text-[11px] text-[#6B7280] truncate">{act.desc}</p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-xs font-black text-[#2C1D07] font-sans">{act.amount}</div>
                            <span className="text-[9px] font-bold text-[#6B7280] bg-[#FAF8F3] px-2 py-0.5 rounded border border-[#E6DFD1]">
                              {act.method}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E6DFD1] text-center">
                    <button
                      onClick={() => setDonorTab('my_giving')}
                      className="text-xs font-bold text-[#855B09] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Full Giving History</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Card: Active Monthly Commitments */}
                <div className="bg-white rounded-2xl border border-[#E6DFD1] p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#2C1D07] font-serif">Active Monthly Commitments</h3>
                    <button
                      onClick={() => setDonorTab('pledges')}
                      className="text-xs font-bold text-[#855B09] hover:underline cursor-pointer"
                    >
                      Manage All
                    </button>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        title: 'Debre Damo Hermitage',
                        sub: 'Monthly Sustenance',
                        amount: 'ETB 1,500',
                        cadence: '/ Monthly',
                        next: 'Sept 01, 2026',
                        img: '/assets/images/debre_damo.jpg',
                      },
                      {
                        title: 'Parish Tithe (Asrat) – Holy Trinity Cathedral',
                        sub: '',
                        amount: 'ETB 2,000',
                        cadence: '/ Monthly',
                        next: 'Sept 05, 2026',
                        img: '/assets/images/hero_church.jpg',
                      },
                    ].map((com, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-[#E6DFD1] bg-[#FAF8F3]/50 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#E6DFD1]">
                            <img src={com.img} alt={com.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="space-y-0.5 min-w-0">
                            <h4 className="text-xs font-bold text-[#2C1D07] truncate">{com.title}</h4>
                            {com.sub && <p className="text-[11px] text-[#6B7280]">{com.sub}</p>}
                            <div className="text-xs font-black text-[#855B09]">
                              {com.amount} <span className="text-[10px] font-normal text-[#6B7280]">{com.cadence}</span>
                            </div>
                            <div className="text-[10px] text-[#6B7280]">
                              Next Donation: {com.next}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                            Active
                          </span>
                          <button
                            onClick={() => alert(`Managing pledge for ${com.title}`)}
                            className="px-3 py-1 rounded-lg border border-[#E6DFD1] bg-white hover:bg-[#FFF8E7] hover:border-[#C8A84B] text-[11px] font-bold text-[#4A3B22] cursor-pointer"
                          >
                            Manage
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Bottom Card: Causes You Support */}
              <div className="bg-white rounded-2xl border border-[#E6DFD1] p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#2C1D07] font-serif">Causes You Support</h3>
                  <button
                    onClick={() => setDonorTab('campaigns')}
                    className="text-xs font-bold text-[#855B09] hover:underline cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: 'Lalibela Preservation Project',
                      raised: 'Raised: ETB 38,450,000',
                      goal: 'Goal: ETB 50,000,000',
                      pct: 77,
                      img: '/assets/images/lalibela_monastery.png',
                      slug: 'lalibela-restoration-2026',
                    },
                    {
                      title: 'Theological Education Fund',
                      raised: 'Raised: ETB 17,820,000',
                      goal: 'Goal: ETB 30,000,000',
                      pct: 59,
                      img: '/assets/images/news_youth_conference.png',
                      slug: 'zema-heritage-digitization',
                    },
                  ].map((cau, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-[#E6DFD1] bg-white hover:border-[#C8A84B] transition-all flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E6DFD1]">
                        <img src={cau.img} alt={cau.title} className="w-full h-full object-cover" />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <h4 className="text-xs font-bold text-[#2C1D07] truncate">{cau.title}</h4>
                        
                        <div className="space-y-1">
                          <div className="w-full bg-[#FAF8F3] h-2 rounded-full overflow-hidden border border-[#E6DFD1]">
                            <div className="bg-gradient-to-r from-[#D4AF37] to-[#C8A84B] h-full rounded-full" style={{ width: `${cau.pct}%` }} />
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-[#6B7280]">
                            <span>{cau.raised}</span>
                            <span className="font-bold text-[#855B09]">{cau.pct}%</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[10px] text-[#6B7280]">{cau.goal}</span>
                          <button
                            onClick={() => {
                              setSelectedCampaignSlug(cau.slug);
                              setCurrentSection('campaign_detail');
                            }}
                            className="px-2.5 py-1 rounded-lg border border-[#E6DFD1] bg-[#FAF8F3] hover:bg-[#FFF8E7] hover:border-[#C8A84B] text-[10px] font-bold text-[#855B09] cursor-pointer"
                          >
                            View Progress
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents & Receipts History Table (when documents tab or my_giving tab is active) */}
              {(donorTab === 'documents' || donorTab === 'my_giving') && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6DFD1] shadow-sm space-y-4 animate-fadeIn">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-black text-[#2C1D07] font-serif flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#855B09]" />
                      <span>Giving History & Tax Receipts (የልገሳ ታሪክ)</span>
                    </h3>
                    <button
                      onClick={handleDownloadReceipt}
                      className="text-xs font-bold text-[#855B09] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Annual Statement</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[#E6DFD1] text-[#855B09] uppercase tracking-wider font-bold">
                          <th className="py-3 px-3">Date</th>
                          <th className="py-3 px-3">Designation</th>
                          <th className="py-3 px-3">Amount</th>
                          <th className="py-3 px-3">Method</th>
                          <th className="py-3 px-3">Receipt No.</th>
                          <th className="py-3 px-3 text-right">Tax Receipt</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E6DFD1]">
                        {MOCK_DONOR_HISTORY.map((txn) => (
                          <tr key={txn.id} className="hover:bg-[#FAF8F3] transition-colors">
                            <td className="py-3 px-3 font-mono text-[#6B7280]">{txn.date}</td>
                            <td className="py-3 px-3">
                              <div className="font-bold text-[#2C1D07]">{txn.designation}</div>
                              <div className="text-[10px] text-[#855B09] font-geez">{txn.designationAm}</div>
                            </td>
                            <td className="py-3 px-3 font-mono font-bold text-[#855B09]">
                              {txn.currency} {txn.amount.toLocaleString()}
                            </td>
                            <td className="py-3 px-3 text-[#6B7280]">{txn.paymentMethod}</td>
                            <td className="py-3 px-3 font-mono text-[11px] text-[#6B7280]">{txn.receiptNumber}</td>
                            <td className="py-3 px-3 text-right">
                              <button
                                onClick={handleDownloadReceipt}
                                className="px-3 py-1 rounded-lg bg-white border border-[#E6DFD1] hover:border-[#C8A84B] text-[11px] font-bold text-[#855B09] inline-flex items-center gap-1 shadow-sm cursor-pointer"
                              >
                                <Download className="w-3 h-3" />
                                <span>PDF</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </main>
        </div>
      )}

      {/* ══ 4. UNIFIED PAYMENT MODAL / GATEWAY ═════════════════════ */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="bg-white rounded-3xl max-w-xl w-full border-2 border-[#C8A84B] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-scaleUp">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#1A2C1C] to-[#2C1D07] p-6 text-white relative">
              <div className="flex items-center gap-2 mb-1">
                <span className="badge-gold text-[9px] uppercase font-bold">SECURE ONLINE GIVING</span>
                <span className="text-[10px] text-stone-300">256-Bit SSL Encrypted</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white font-geez leading-tight">
                {donationDesignation}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleDonateSubmit} className="p-6 overflow-y-auto space-y-5 text-xs text-[#4A3B22]">
              {/* Currency & Presets */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-[#855B09] uppercase tracking-wider text-[10px]">
                    Select Donation Amount
                  </label>
                  <div className="flex gap-1 bg-[#FAF8F3] p-1 rounded-lg border border-[#E6DFD1]">
                    {(['ETB', 'USD', 'EUR', 'GBP'] as const).map((curr) => (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => setSelectedCurrency(curr)}
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                          selectedCurrency === curr ? 'bg-[#C8A84B] text-[#1A2C1C]' : 'text-[#6B7280]'
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[500, 1000, 2500, 5000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmountPreset(amt);
                        setCustomAmount('');
                      }}
                      className={`p-3 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                        amountPreset === amt && !customAmount
                          ? 'bg-[#C8A84B] text-[#1A2C1C] border-[#C8A84B] ring-2 ring-[#C8A84B]/30'
                          : 'bg-[#FAF8F3] border-[#E6DFD1] text-[#2C1D07]'
                      }`}
                    >
                      {selectedCurrency} {amt}
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  placeholder="Or enter custom amount..."
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-[#FAF8F3] border border-[#E6DFD1] rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:border-[#C8A84B]"
                />
              </div>

              {/* Giving Frequency */}
              <div className="space-y-1.5">
                <label className="font-bold text-[#855B09] uppercase tracking-wider text-[10px]">Frequency</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'one-time', l: 'One-Time' },
                    { id: 'monthly', l: 'Monthly Tithe' },
                    { id: 'annual', l: 'Annual Pledge' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFrequency(f.id as 'one-time' | 'monthly' | 'annual')}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        frequency === f.id
                          ? 'bg-[#1A2C1C] text-[#C8A84B] border-[#1A2C1C]'
                          : 'bg-[#FAF8F3] border-[#E6DFD1] text-[#6B7280]'
                      }`}
                    >
                      {f.l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-1.5">
                <label className="font-bold text-[#855B09] uppercase tracking-wider text-[10px]">Payment Gateway</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'telebirr', name: 'Telebirr', sub: 'Instant App/QR' },
                    { id: 'cbe', name: 'CBE Birr', sub: 'Direct Bank' },
                    { id: 'card', name: 'Card / Stripe', sub: 'Visa/Mastercard' },
                    { id: 'paypal', name: 'PayPal', sub: 'International' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as 'telebirr' | 'cbe' | 'card' | 'paypal')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        paymentMethod === m.id
                          ? 'bg-[#FFF8E7] border-2 border-[#C8A84B] text-[#855B09]'
                          : 'bg-[#FAF8F3] border-[#E6DFD1] text-[#6B7280]'
                      }`}
                    >
                      <div className="font-bold text-xs">{m.name}</div>
                      <div className="text-[9px] opacity-75">{m.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Donor Details */}
              <div className="space-y-2 pt-2 border-t border-[#E6DFD1]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Your Full Name (or Baptismal Name)"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    disabled={isAnonymous}
                    className="bg-[#FAF8F3] border border-[#E6DFD1] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#C8A84B]"
                  />
                  <input
                    type="email"
                    placeholder="Email for Receipt"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    required
                    className="bg-[#FAF8F3] border border-[#E6DFD1] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#C8A84B]"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded border-[#E6DFD1] text-[#855B09] focus:ring-[#C8A84B]"
                  />
                  <span className="text-[11px] text-[#6B7280]">Keep my contribution anonymous in public donor registers</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full btn-gold py-3 text-xs font-black flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>
                  Confirm Contribution of {selectedCurrency} {(customAmount ? parseFloat(customAmount) : amountPreset).toLocaleString()}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ══ VIDEO PREVIEW MODAL ══ */}
      {previewVideoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-[#141815] rounded-3xl overflow-hidden border border-[#232B25] shadow-2xl space-y-4 p-4 sm:p-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#232B25]">
              <h3 className="text-sm sm:text-base font-bold text-white truncate pr-4">
                {previewVideoTitle}
              </h3>
              <button
                onClick={() => setPreviewVideoUrl(null)}
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center cursor-pointer transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black">
              <video
                src={previewVideoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* ══ SHARE TOAST NOTIFICATION ══ */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141815] text-white px-5 py-3 rounded-2xl border border-[#C8A84B] shadow-2xl flex items-center gap-3 animate-bounce">
          <Check className="w-4 h-4 text-[#F3CE65]" />
          <span className="text-xs font-bold">{shareToast}</span>
        </div>
      )}
    </div>
  );
};

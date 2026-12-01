import React, { useState } from 'react';
import {
  Crown,
  Church,
  Shield,
  Users,
  Scroll,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Sparkles,
  Network
} from 'lucide-react';
import { useLanguage } from '../components/layout/LanguageContext';
import {
  SACRAMENTAL_HIERARCHY,
  MONASTIC_AND_FUNCTIONAL_ROLES,
  HOLY_SYNOD_SPECIFICATION
} from '../data/mockHierarchy';

export const HirarchyView: React.FC = () => {
  const { language, setActiveView } = useLanguage();
  const isAmharic = language === 'am';

  // Active view mode: 'diagram' (matching user's flowchart) or 'list'
  const [viewMode, setViewMode] = useState<'diagram' | 'list'>('diagram');

  // State to track which tiers have "Learn more" expanded
  const [expandedTiers, setExpandedTiers] = useState<Record<string, boolean>>({});

  // Active filter for other roles (All, Monastic, Administration, Teaching)
  const [roleTab, setRoleTab] = useState<'all' | 'monastic' | 'admin' | 'scholarship'>('all');

  const toggleTier = (id: string) => {
    setExpandedTiers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allExpanded: Record<string, boolean> = {};
    SACRAMENTAL_HIERARCHY.forEach((tier) => {
      allExpanded[tier.id] = true;
    });
    setExpandedTiers(allExpanded);
  };

  const collapseAll = () => {
    setExpandedTiers({});
  };

  const isAllExpanded = SACRAMENTAL_HIERARCHY.every((t) => expandedTiers[t.id]);

  // Group orders for the Diagram
  const patriarch = SACRAMENTAL_HIERARCHY.find((t) => t.id === 'patriarch')!;
  const episcopateOrders = SACRAMENTAL_HIERARCHY.filter((t) => t.id === 'archbishop' || t.id === 'bishop');
  const presbyterateOrders = SACRAMENTAL_HIERARCHY.filter((t) => t.id === 'archpriest' || t.id === 'priest');
  const diaconateOrders = SACRAMENTAL_HIERARCHY.filter(
    (t) => t.id === 'archdeacon' || t.id === 'deacon' || t.id === 'sub_deacon'
  );

  // Filtered other roles
  const filteredRoles = MONASTIC_AND_FUNCTIONAL_ROLES.filter((role) => {
    if (roleTab === 'all') return true;
    if (roleTab === 'monastic') return role.category === 'Monastic Vocation';
    if (roleTab === 'admin') return role.category === 'Administrative Governance';
    if (roleTab === 'scholarship') return role.category === 'Theological & Liturgical Scholarship';
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0F253C]">
      {/* ── 1. INTRO SECTION ────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#E8E2D5] bg-[#F4EFE6]/75 pb-12 pt-10 sm:pb-16 sm:pt-14">
        {/* Subtle decorative Ethiopian cross watermark */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 select-none opacity-5 sm:h-96 sm:w-96"
          style={{
            backgroundImage: "url('/assets/images/eotc_cross_watermark.png')",
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-stone-500">
            <button
              onClick={() => setActiveView('home')}
              className="cursor-pointer transition-colors hover:text-[#0F253C]"
            >
              {isAmharic ? 'መነሻ' : 'Home'}
            </button>
            <span className="text-stone-400">/</span>
            <span className="font-semibold text-[#855B09]">
              {isAmharic ? 'የቤተ ክርስቲያን መዋቅር' : 'Church Hierarchy'}
            </span>
          </nav>

          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A84B]/40 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#855B09] shadow-sm">
            <span>†</span>
            <span>{isAmharic ? 'ሐዋርያዊ ትውፊትና ሥርዓተ ቤተ ክርስቲያን' : 'Apostolic Order & Governance'}</span>
          </div>

          {/* Title */}
          <h1 className="mt-4 font-serif text-3xl font-extrabold tracking-tight text-[#0F253C] sm:text-5xl lg:text-6xl">
            {isAmharic ? 'የቤተ ክርስቲያን መዋቅር' : 'Church Hierarchy'}
          </h1>

          {/* Short Sentence Required in Point 1 */}
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone-700 sm:text-base sm:leading-8">
            {isAmharic
              ? 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አመራር የክህነት ማዕረጋትን፣ ገዳማዊ ሕይወትን እና አስተዳደራዊ ኃላፊነቶችን ያካተተ ነው።'
              : 'The Church’s leadership includes sacramental orders, monastic life, and administrative roles.'}
          </p>

          {/* Quick Overview Tags */}
          <div className="mt-8 flex flex-wrap gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCC9] bg-white px-3 py-1.5 font-medium text-stone-700 shadow-sm">
              <Crown className="h-3.5 w-3.5 text-[#855B09]" />
              <span>{isAmharic ? '፰ የክህነት ማዕረጋት (ከፓትርያርክ እስከ ንፍቀ ዲያቆን)' : '8 Holy Orders (Patriarch to Sub-Deacon)'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCC9] bg-white px-3 py-1.5 font-medium text-stone-700 shadow-sm">
              <Users className="h-3.5 w-3.5 text-[#855B09]" />
              <span>{isAmharic ? 'ቅዱስ ሲኖዶስ (የበላይ አስተዳዳሪ ጉባኤ)' : 'The Holy Synod (Governing Body)'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCC9] bg-white px-3 py-1.5 font-medium text-stone-700 shadow-sm">
              <Scroll className="h-3.5 w-3.5 text-[#855B09]" />
              <span>{isAmharic ? 'ገዳማዊና አስተዳደራዊ ኃላፊነቶች' : 'Monastic & Functional Paths'}</span>
            </span>
          </div>
        </div>
      </section>

      {/* ── 2 & 3. MAIN CANONICAL HIERARCHY (ORGANIZATIONAL DIAGRAM) ── */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Section Control Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E8E2D5] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#855B09]">
              <Network className="h-4 w-4" />
              <span>{isAmharic ? 'ቀኖናዊ የክህነት ሥርዓተ መዋቅር' : 'Canonical Holy Orders Diagram'}</span>
            </div>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F253C] sm:text-3xl">
              {isAmharic ? 'የክህነት ማዕረጋት ሐዋርያዊ ሰንጠረዥ' : 'The Threefold Apostolic Ministry'}
            </h2>
            <p className="mt-1 text-xs text-stone-600 sm:text-sm">
              {isAmharic
                ? 'በፓትርያርኩ መሪነት፣ በቅዱስ ሲኖዶስ ጉባኤ እና በሦስቱ ሐዋርያዊ አዕማድ (ኤጲስ ቆጶሳት፣ ክህነት፣ ዲያቆናት) የተዋቀረ።'
                : 'A structured ecclesiastical chart showing the Patriarch, Holy Synod, and the Threefold Holy Orders.'}
            </p>
          </div>

          {/* Controls: Diagram / List Switcher & Expand All */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-xl border border-[#D5C7B0] bg-white p-1 text-xs font-semibold shadow-sm">
              <button
                onClick={() => setViewMode('diagram')}
                className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                  viewMode === 'diagram'
                    ? 'bg-[#0F253C] text-white shadow-xs'
                    : 'text-stone-600 hover:text-[#0F253C]'
                }`}
              >
                {isAmharic ? 'የመዋቅር ሰንጠረዥ (Diagram)' : 'Diagram View'}
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#0F253C] text-white shadow-xs'
                    : 'text-stone-600 hover:text-[#0F253C]'
                }`}
              >
                {isAmharic ? 'ዝርዝር እይታ (List)' : 'List View'}
              </button>
            </div>

            <button
              onClick={isAllExpanded ? collapseAll : expandAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D9D0BE] bg-white px-3.5 py-2 text-xs font-semibold text-[#855B09] shadow-sm transition hover:bg-[#FAF7F2] cursor-pointer"
            >
              <span>{isAllExpanded ? (isAmharic ? 'ሰብስብ' : 'Collapse') : (isAmharic ? 'ዘርጋ' : 'Expand details')}</span>
              {isAllExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* ── VIEW A: DIAGRAM VIEW (EXACTLY MATCHING USER'S FLOWCHART) ── */}
        {viewMode === 'diagram' && (
          <div className="relative overflow-x-auto pb-8 pt-2">
            <div className="min-w-[760px] max-w-5xl mx-auto flex flex-col items-center">
              
              {/* ── LEVEL 1: TOP NODE (ROUNDED RECTANGLE) ──────────── */}
              <div className="w-full max-w-md">
                <div
                  className={`relative overflow-hidden rounded-3xl border-2 bg-white p-5 text-center shadow-md transition-all hover:shadow-lg ${
                    expandedTiers['patriarch'] ? 'border-[#C8A84B] ring-2 ring-[#C8A84B]/20' : 'border-[#0B3B2B]'
                  }`}
                >
                  {/* Decorative badge */}
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0B3B2B] text-[#E5C158] shadow-sm">
                    <Crown className="h-5 w-5" />
                  </div>

                  <span className="inline-block rounded-full bg-[#0B3B2B]/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0B3B2B]">
                    ደረጃ ፩ • Level 1: Supreme Head
                  </span>

                  <h3 className="mt-2 font-serif text-xl font-black text-[#0F253C] sm:text-2xl">
                    {isAmharic ? patriarch.titleAm : patriarch.titleEn}
                  </h3>
                  <p className="text-xs font-semibold text-[#855B09]">
                    {isAmharic ? patriarch.titleEn : patriarch.titleAm}
                  </p>

                  <p className="mt-2.5 text-xs leading-relaxed text-stone-600">
                    {isAmharic ? patriarch.canonicalRoleAm : patriarch.canonicalRoleEn}
                  </p>

                  <div className="mt-3.5 border-t border-stone-100 pt-2.5">
                    <button
                      onClick={() => toggleTier('patriarch')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#855B09] hover:underline cursor-pointer"
                    >
                      <span>{expandedTiers['patriarch'] ? (isAmharic ? 'አሳንስ' : 'Hide details') : (isAmharic ? 'ተጨማሪ ይመልከቱ' : 'Learn more')}</span>
                      {expandedTiers['patriarch'] ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  {expandedTiers['patriarch'] && (
                    <div className="mt-3 text-left rounded-xl border border-[#E8E2D5] bg-[#FAF8F5] p-3 text-[11px] space-y-2">
                      <p className="text-stone-700 leading-relaxed">
                        <strong className="text-[#0F253C]">{isAmharic ? 'ሥልጣን' : 'Scope'}:</strong>{' '}
                        {isAmharic ? patriarch.sacramentalScopeAm : patriarch.sacramentalScopeEn}
                      </p>
                      <p className="text-stone-700 leading-relaxed">
                        <strong className="text-[#0F253C]">{isAmharic ? 'አልባሳትና ምልክቶች' : 'Insignia'}:</strong>{' '}
                        {isAmharic ? patriarch.insigniaAm : patriarch.insigniaEn}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* ── STEM 1: VERTICAL CONNECTOR ─────────────────────── */}
              <div className="h-8 w-0.5 bg-[#C8A84B]" />

              {/* ── LEVEL 2: RECTANGULAR BOX (THE HOLY SYNOD) ──────── */}
              <div className="w-full max-w-xl">
                <div className="relative rounded-xl border-2 border-[#C8A84B]/60 bg-gradient-to-r from-[#0B1E36] via-[#102742] to-[#0B1E36] p-5 text-center text-white shadow-lg">
                  <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C158]">
                    <Shield className="h-4 w-4" />
                    <span>{isAmharic ? 'የቤተ ክርስቲያን የበላይ አስተዳዳሪ አካል' : 'Supreme Ecclesiastical Council'}</span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-xl font-bold text-white sm:text-2xl">
                    {isAmharic ? 'ቅዱስ ሲኖዶስ' : 'The Holy Synod'}
                  </h3>
                  <p className="text-xs font-medium text-[#DFC996]">
                    {isAmharic ? HOLY_SYNOD_SPECIFICATION.leadershipAm : HOLY_SYNOD_SPECIFICATION.leadershipEn}
                  </p>

                  <p className="mt-2.5 text-xs leading-relaxed text-stone-200">
                    {isAmharic
                      ? 'ቅዱስ ሲኖዶስ ብፁዕ ወቅዱስ ፓትርያርኩን እና በሥራ ላይ ያሉ ጳጳሳትን በሙሉ ያካተተ ሲሆን፣ የቤተ ክርስቲያኒቱን ቀኖና፣ ዶግማ እና ዋና አስተዳደራዊ ውሳኔዎችን ይመራል።'
                      : 'Includes the Patriarch and all active bishops; governs canon law, dogma, episcopal elections, and global church policy.'}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-4 border-t border-white/10 pt-2.5 text-[11px] text-stone-300">
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#E5C158]" />
                      <span>{isAmharic ? 'አባላት፡ ፓትርያርክና ጳጳሳት ብቻ' : 'Members: Patriarch & Consecrated Bishops only'}</span>
                    </span>
                    <button
                      onClick={() => setActiveView('our-church/synod')}
                      className="inline-flex items-center gap-1 text-[#E5C158] hover:underline cursor-pointer font-semibold"
                    >
                      <span>{isAmharic ? 'የሲኖዶስ ገጽ' : 'Synod Hub'}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* ── STEM 2: VERTICAL CONNECTOR DOWN TO FORK ────────── */}
              <div className="h-8 w-0.5 bg-[#C8A84B]" />

              {/* ── LEVEL 3: 3-COLUMN TREE FORK (THE THREEFOLD MINISTRY) ─ */}
              <div className="w-full">
                
                {/* Crossbar Horizontal Branching Line */}
                <div className="grid grid-cols-3">
                  <div className="border-t-2 border-r-2 border-[#C8A84B] h-7 rounded-tr-lg" />
                  <div className="border-t-2 border-l-2 border-[#C8A84B] h-7 -ml-[2px]" />
                  <div className="border-t-2 border-l-2 border-[#C8A84B] h-7 -ml-[2px] rounded-tl-lg" />
                </div>

                {/* The 3 Columns */}
                <div className="grid grid-cols-3 gap-5">
                  
                  {/* ── COLUMN 1: EPISCOPATE (ጳጳሳት) ──────────────── */}
                  <div className="flex flex-col items-center">
                    {/* Header: Rounded Box */}
                    <div className="w-full rounded-2xl border-2 border-[#855B09] bg-white p-3.5 text-center shadow-sm">
                      <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-[#855B09] text-white">
                        <Crown className="h-4 w-4" />
                      </div>
                      <h4 className="font-serif text-base font-bold text-[#0F253C]">
                        {isAmharic ? '፩. ኤጲስ ቆጶሳት (ጳጳሳት)' : '1. Episcopate (Bishops)'}
                      </h4>
                      <p className="text-[10px] font-semibold text-[#855B09]">
                        {isAmharic ? 'የአህጉረ ስብከት እረኞች' : 'Diocesan Shepherds & Consecrators'}
                      </p>
                    </div>

                    {/* Connector line */}
                    <div className="h-5 w-0.5 bg-[#C8A84B]" />

                    {/* Rectangular Orders Box */}
                    <div className="w-full space-y-3.5">
                      {episcopateOrders.map((tier) => (
                        <div
                          key={tier.id}
                          className={`rounded-xl border bg-white p-3.5 text-left shadow-xs transition hover:shadow-sm ${
                            expandedTiers[tier.id] ? 'border-[#C8A84B] ring-1 ring-[#C8A84B]/20' : 'border-[#E8E2D5]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="font-serif text-sm font-bold text-[#0F253C]">
                                {isAmharic ? tier.titleAm : tier.titleEn}
                              </h5>
                              <p className="text-[11px] font-semibold text-[#855B09]">
                                {isAmharic ? tier.titleEn : tier.titleAm}
                              </p>
                            </div>
                            <span className="rounded bg-[#FAF7F2] border border-[#E8E2D5] px-1.5 py-0.5 text-[9px] font-bold text-stone-600">
                              {tier.badge}
                            </span>
                          </div>

                          <p className="mt-2 text-[11px] leading-relaxed text-stone-600">
                            {isAmharic ? tier.canonicalRoleAm : tier.canonicalRoleEn}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between border-t border-stone-100 pt-2 text-[10px]">
                            <button
                              onClick={() => toggleTier(tier.id)}
                              className="font-bold text-[#855B09] hover:underline cursor-pointer flex items-center gap-1"
                            >
                              <span>{expandedTiers[tier.id] ? (isAmharic ? 'አሳንስ' : 'Close') : (isAmharic ? 'ተጨማሪ' : 'Details')}</span>
                              {expandedTiers[tier.id] ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                            </button>
                            <span className="text-stone-400">ደረጃ {tier.geezNumeral}</span>
                          </div>

                          {expandedTiers[tier.id] && (
                            <div className="mt-2 rounded-lg bg-[#FAF8F5] border border-stone-200/70 p-2 text-[10px] space-y-1.5">
                              <p>
                                <strong className="text-stone-800">{isAmharic ? 'ሥልጣን' : 'Scope'}:</strong>{' '}
                                {isAmharic ? tier.sacramentalScopeAm : tier.sacramentalScopeEn}
                              </p>
                              {tier.insigniaEn && (
                                <p>
                                  <strong className="text-stone-800">{isAmharic ? 'አልባሳት' : 'Insignia'}:</strong>{' '}
                                  {isAmharic ? tier.insigniaAm : tier.insigniaEn}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ── COLUMN 2: PRESBYTERATE (ክህነት / ቄስ) ────────── */}
                  <div className="flex flex-col items-center">
                    {/* Header: Rounded Box */}
                    <div className="w-full rounded-2xl border-2 border-[#19352D] bg-white p-3.5 text-center shadow-sm">
                      <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-[#19352D] text-white">
                        <Church className="h-4 w-4" />
                      </div>
                      <h4 className="font-serif text-base font-bold text-[#0F253C]">
                        {isAmharic ? '፪. ክህነት (ቄስ / ካህን)' : '2. Presbyterate (Priests)'}
                      </h4>
                      <p className="text-[10px] font-semibold text-[#855B09]">
                        {isAmharic ? 'የቅዳሴና የምሥጢራት አገልጋዮች' : 'Liturgical Celebrants & Pastors'}
                      </p>
                    </div>

                    {/* Connector line */}
                    <div className="h-5 w-0.5 bg-[#C8A84B]" />

                    {/* Rectangular Orders Box */}
                    <div className="w-full space-y-3.5">
                      {presbyterateOrders.map((tier) => (
                        <div
                          key={tier.id}
                          className={`rounded-xl border bg-white p-3.5 text-left shadow-xs transition hover:shadow-sm ${
                            expandedTiers[tier.id] ? 'border-[#C8A84B] ring-1 ring-[#C8A84B]/20' : 'border-[#E8E2D5]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="font-serif text-sm font-bold text-[#0F253C]">
                                {isAmharic ? tier.titleAm : tier.titleEn}
                              </h5>
                              <p className="text-[11px] font-semibold text-[#855B09]">
                                {isAmharic ? tier.titleEn : tier.titleAm}
                              </p>
                            </div>
                            <span className="rounded bg-[#FAF7F2] border border-[#E8E2D5] px-1.5 py-0.5 text-[9px] font-bold text-stone-600">
                              {tier.badge}
                            </span>
                          </div>

                          <p className="mt-2 text-[11px] leading-relaxed text-stone-600">
                            {isAmharic ? tier.canonicalRoleAm : tier.canonicalRoleEn}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between border-t border-stone-100 pt-2 text-[10px]">
                            <button
                              onClick={() => toggleTier(tier.id)}
                              className="font-bold text-[#855B09] hover:underline cursor-pointer flex items-center gap-1"
                            >
                              <span>{expandedTiers[tier.id] ? (isAmharic ? 'አሳንስ' : 'Close') : (isAmharic ? 'ተጨማሪ' : 'Details')}</span>
                              {expandedTiers[tier.id] ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                            </button>
                            <span className="text-stone-400">ደረጃ {tier.geezNumeral}</span>
                          </div>

                          {expandedTiers[tier.id] && (
                            <div className="mt-2 rounded-lg bg-[#FAF8F5] border border-stone-200/70 p-2 text-[10px] space-y-1.5">
                              <p>
                                <strong className="text-stone-800">{isAmharic ? 'ሥልጣን' : 'Scope'}:</strong>{' '}
                                {isAmharic ? tier.sacramentalScopeAm : tier.sacramentalScopeEn}
                              </p>
                              {tier.insigniaEn && (
                                <p>
                                  <strong className="text-stone-800">{isAmharic ? 'አልባሳት' : 'Insignia'}:</strong>{' '}
                                  {isAmharic ? tier.insigniaAm : tier.insigniaEn}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ── COLUMN 3: DIACONATE (ዲያቆናት) ──────────────── */}
                  <div className="flex flex-col items-center">
                    {/* Header: Rounded Box */}
                    <div className="w-full rounded-2xl border-2 border-[#2A4736] bg-white p-3.5 text-center shadow-sm">
                      <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-[#2A4736] text-white">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <h4 className="font-serif text-base font-bold text-[#0F253C]">
                        {isAmharic ? '፫. ዲያቆናት (አገልጋዮች)' : '3. Diaconate (Deacons)'}
                      </h4>
                      <p className="text-[10px] font-semibold text-[#855B09]">
                        {isAmharic ? 'የመቅደስና የሥርዓት አገልጋዮች' : 'Sanctuary Order & Scripture'}
                      </p>
                    </div>

                    {/* Connector line */}
                    <div className="h-5 w-0.5 bg-[#C8A84B]" />

                    {/* Rectangular Orders Box */}
                    <div className="w-full space-y-3.5">
                      {diaconateOrders.map((tier) => (
                        <div
                          key={tier.id}
                          className={`rounded-xl border bg-white p-3.5 text-left shadow-xs transition hover:shadow-sm ${
                            expandedTiers[tier.id] ? 'border-[#C8A84B] ring-1 ring-[#C8A84B]/20' : 'border-[#E8E2D5]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="font-serif text-sm font-bold text-[#0F253C]">
                                {isAmharic ? tier.titleAm : tier.titleEn}
                              </h5>
                              <p className="text-[11px] font-semibold text-[#855B09]">
                                {isAmharic ? tier.titleEn : tier.titleAm}
                              </p>
                            </div>
                            <span className="rounded bg-[#FAF7F2] border border-[#E8E2D5] px-1.5 py-0.5 text-[9px] font-bold text-stone-600">
                              {tier.badge}
                            </span>
                          </div>

                          <p className="mt-2 text-[11px] leading-relaxed text-stone-600">
                            {isAmharic ? tier.canonicalRoleAm : tier.canonicalRoleEn}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between border-t border-stone-100 pt-2 text-[10px]">
                            <button
                              onClick={() => toggleTier(tier.id)}
                              className="font-bold text-[#855B09] hover:underline cursor-pointer flex items-center gap-1"
                            >
                              <span>{expandedTiers[tier.id] ? (isAmharic ? 'አሳንስ' : 'Close') : (isAmharic ? 'ተጨማሪ' : 'Details')}</span>
                              {expandedTiers[tier.id] ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                            </button>
                            <span className="text-stone-400">ደረጃ {tier.geezNumeral}</span>
                          </div>

                          {expandedTiers[tier.id] && (
                            <div className="mt-2 rounded-lg bg-[#FAF8F5] border border-stone-200/70 p-2 text-[10px] space-y-1.5">
                              <p>
                                <strong className="text-stone-800">{isAmharic ? 'ሥልጣን' : 'Scope'}:</strong>{' '}
                                {isAmharic ? tier.sacramentalScopeAm : tier.sacramentalScopeEn}
                              </p>
                              {tier.insigniaEn && (
                                <p>
                                  <strong className="text-stone-800">{isAmharic ? 'አልባሳት' : 'Insignia'}:</strong>{' '}
                                  {isAmharic ? tier.insigniaAm : tier.insigniaEn}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* ── VIEW B: VERTICAL LIST VIEW (ALTERNATIVE TAB) ──────────── */}
        {viewMode === 'list' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8 space-y-4">
              {SACRAMENTAL_HIERARCHY.map((tier, index) => (
                <article
                  key={tier.id}
                  className={`rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${
                    expandedTiers[tier.id] ? 'border-[#C8A84B] ring-1 ring-[#C8A84B]/30' : 'border-[#E8E2D5]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-[#855B09]">ደረጃ {tier.geezNumeral} • {tier.orderBranch}</span>
                      <h4 className="font-serif text-lg font-bold text-[#0F253C]">{isAmharic ? tier.titleAm : tier.titleEn}</h4>
                      <p className="text-xs font-semibold text-[#855B09]">{isAmharic ? tier.titleEn : tier.titleAm}</p>
                    </div>
                    <span className="rounded-lg bg-[#FAF7F2] border border-[#E8E2D5] px-2 py-1 text-[10px] font-bold text-stone-700">
                      #{index + 1}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-stone-600 leading-relaxed sm:text-sm">
                    {isAmharic ? tier.canonicalRoleAm : tier.canonicalRoleEn}
                  </p>
                  <button
                    onClick={() => toggleTier(tier.id)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#855B09] hover:underline cursor-pointer"
                  >
                    <span>{expandedTiers[tier.id] ? 'Hide' : 'Learn more'}</span>
                    {expandedTiers[tier.id] ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>
                  {expandedTiers[tier.id] && (
                    <div className="mt-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D5] p-3.5 text-xs text-stone-700 space-y-2">
                      <p><strong>{isAmharic ? 'ሥልጣን' : 'Scope'}:</strong> {isAmharic ? tier.sacramentalScopeAm : tier.sacramentalScopeEn}</p>
                      {tier.insigniaEn && <p><strong>{isAmharic ? 'አልባሳት' : 'Insignia'}:</strong> {isAmharic ? tier.insigniaAm : tier.insigniaEn}</p>}
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Holy Synod Side Card in List View */}
            <aside className="lg:col-span-4 rounded-3xl border border-[#C8A84B]/40 bg-[#0B1E36] p-6 text-white shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                <Shield className="h-4 w-4" />
                <span>Supreme Synod</span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-bold">The Holy Synod (ቅዱስ ሲኖዶስ)</h3>
              <p className="mt-3 text-xs leading-relaxed text-stone-300">
                Presided over by the Patriarch and composed of all active bishops, holding supreme ecclesiastical jurisdiction.
              </p>
            </aside>
          </div>
        )}
      </section>

      {/* ── 4. OTHER PATHS AND ROLES (SEPARATE FROM MAIN LADDER) ───── */}
      <section className="border-t border-[#E8E2D5] bg-[#F7F4EC]/65 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#855B09]">
              <Scroll className="h-4 w-4" />
              <span>{isAmharic ? 'የተለያዩ መንፈሳዊና አስተዳደራዊ መስኮች' : 'Parallel Vocations & Offices'}</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F253C] sm:text-4xl">
              {isAmharic ? 'ሌሎች መንፈሳዊ መስኮችና ኃላፊነቶች' : 'Other Paths and Roles'}
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm sm:leading-7">
              {isAmharic
                ? 'እነዚህ ማዕረጋት ከዋናው የክህነት ተዋረድ ውጭ የሚገኙ ራሳቸውን የቻሉ ገዳማዊ፣ አስተዳደራዊና የትምህርት መስኮች ናቸው። ሁሉም ማዕረግ በአንድ ደረጃ ውስጥ አይካተትም።'
                : 'These roles and callings are kept separate from the main hierarchy, as they govern monastic vocation, church administration, and theological scholarship rather than acting as rungs in a single ladder.'}
            </p>
          </div>

          {/* Filter Sub-Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E5DCC9] pb-3">
            {[
              { id: 'all', labelEn: 'All Other Roles', labelAm: 'ሁሉም' },
              { id: 'monastic', labelEn: 'Monastic Life (Monk/Nun)', labelAm: 'ገዳማዊ ሕይወት (መነኩሴ)' },
              { id: 'admin', labelEn: 'Church Administration (Alaqa, Nebura-Id)', labelAm: 'አስተዳደር (አለቃ፣ ንቡረ እድ)' },
              { id: 'scholarship', labelEn: 'Teaching & Service (Memhir, Debtera)', labelAm: 'ትምህርትና አገልግሎት (መምህር፣ ደብተራ)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRoleTab(tab.id as 'all' | 'monastic' | 'admin' | 'scholarship')}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  roleTab === tab.id
                    ? 'bg-[#0F253C] text-white shadow-sm'
                    : 'border border-[#E5DCC9] bg-white text-stone-600 hover:bg-[#FAF7F2]'
                }`}
              >
                {isAmharic ? tab.labelAm : tab.labelEn}
              </button>
            ))}
          </div>

          {/* 3 Categories Cards Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRoles.map((role) => {
              const isMonastic = role.roleKey === 'MONK_NUN';
              const isAdmin = role.roleKey === 'ALAQA' || role.roleKey === 'NEBURA_ID';
              const isScholar = role.roleKey === 'MEMHIR' || role.roleKey === 'DEBTERA';

              return (
                <div
                  key={role.roleKey}
                  className="flex flex-col justify-between rounded-2xl border border-[#E8E2D5] bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md"
                >
                  <div>
                    {/* Category Label */}
                    <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3">
                      <span
                        className={`inline-block rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          isMonastic
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : isAdmin
                            ? 'bg-sky-50 text-sky-800 border border-sky-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        {role.category}
                      </span>
                      <span className="text-[10px] font-mono text-stone-400">
                        {isMonastic ? 'VOCATION' : isAdmin ? 'OFFICE' : 'SCHOLARSHIP'}
                      </span>
                    </div>

                    {/* Titles */}
                    <div className="mt-4">
                      <h3 className="font-serif text-xl font-bold text-[#0F253C]">
                        {isAmharic ? role.titleAm : role.titleEn}
                      </h3>
                      <p className="text-xs font-semibold text-[#855B09] mt-0.5">
                        {isAmharic ? role.titleEn : role.titleAm}
                      </p>
                    </div>

                    {/* Role Description */}
                    <p className="mt-3.5 text-xs leading-relaxed text-stone-600">
                      {isAmharic ? role.functionAm : role.functionEn}
                    </p>
                  </div>

                  {/* Canonical Insight Footer */}
                  <div className="mt-5 border-t border-stone-100 pt-3 text-[11px]">
                    {isMonastic && (
                      <div className="rounded-lg bg-[#FAF8F2] p-2.5 text-stone-700 border border-[#E8E2D5]">
                        <strong className="text-[#855B09] block mb-0.5">
                          {isAmharic ? 'ቀኖናዊ መሥፈርት' : 'Canonical Rule'}:
                        </strong>
                        <span>
                          {isAmharic
                            ? 'በቤተ ክርስቲያኒቱ ቀኖና መሠረት ሁሉም ጳጳሳት የሚመረጡት በድንግልና ከሚኖሩ መነኮሳት ብቻ ነው።'
                            : 'In Church canon law, all Bishops are drawn exclusively from celibate monks.'}
                        </span>
                      </div>
                    )}
                    {isAdmin && (
                      <div className="rounded-lg bg-stone-50 p-2.5 text-stone-600 border border-stone-200/60">
                        <span className="font-medium text-[#0F253C]">
                          {isAmharic ? 'አስተዳደራዊ ሚና' : 'Administrative scope'}:
                        </span>{' '}
                        <span>
                          {role.roleKey === 'ALAQA'
                            ? (isAmharic ? 'በአጥቢያ ካህናትና በቤተ ክርስቲያን ንብረት ላይ ሙሉ ኃላፊነት።' : 'Direct management of cathedral operations and local clergy.')
                            : (isAmharic ? 'የታሪካዊ መንበረ ጵጵስናዎች (እንደ አክሱም ጽዮን) የበላይ ሹመት።' : 'High deanery over historic sees such as Axum Zion.')}
                        </span>
                      </div>
                    )}
                    {isScholar && (
                      <div className="rounded-lg bg-[#F5F8F6] p-2.5 text-emerald-900 border border-emerald-100">
                        <span className="font-medium text-emerald-800">
                          {isAmharic ? 'የሊቃውንት ክብር' : 'Scholarly legacy'}:
                        </span>{' '}
                        <span>
                          {role.roleKey === 'MEMHIR'
                            ? (isAmharic ? 'የጉባኤ ቤት ሊቃውንት መምህርና አበምኔት።' : 'Master teacher of traditional theological schools (Gubae Bet).')
                            : (isAmharic ? 'የቅዱስ ያሬድ የዜማና የማኅሌት ሊቅ፣ ገጣሚና የቅኔ አዋቂ።' : 'Master of St. Yared’s sacred chant (Deggwa), hymnody, and poetry.')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Canonical Footer Note */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#DFC996]/60 bg-white p-6 shadow-sm sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF7F2] text-[#855B09] border border-[#E8E2D5]">
                <Shield className="h-5 w-5" />
              </div>
              <p className="text-xs text-stone-600">
                {isAmharic
                  ? 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ቀኖናዊ ሕግጋት በፍትሐ ነገሥትና በቅዱስ ሲኖዶስ ደንቦች ይመራል።'
                  : 'Canonical governance adheres strictly to the Fetha Negest (Law of Kings) and Holy Synod statutes.'}
              </p>
            </div>

            <button
              onClick={() => setActiveView('our-church')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0F253C] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1a385c] cursor-pointer"
            >
              <span>{isAmharic ? 'ስለ ቤተ ክርስቲያናችን የበለጠ ይወቁ' : 'Explore Church History & Sees'}</span>
              <ChevronRight className="h-3.5 w-3.5 text-[#E5C158]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HirarchyView;

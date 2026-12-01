import React, { useState } from 'react';
import {
  ArrowDown,
  Church,
  Crown,
  Globe2,
  Network,
  Users,
  ChevronRight,
  Shield,
  BookOpen,
  Layers,
  Code2,
  CheckCircle2,
  FileText,
  Sparkles,
  Scroll
} from 'lucide-react';
import { useLanguage } from '../components/layout/LanguageContext';
import {
  SACRAMENTAL_HIERARCHY,
  MONASTIC_AND_FUNCTIONAL_ROLES,
  HOLY_SYNOD_SPECIFICATION,
  SYSTEM_DESIGN_RECOMMENDATION,
  type SacramentalTier
} from '../data/mockHierarchy';

export const HirarchyView: React.FC = () => {
  const { language, setActiveView } = useLanguage();
  const isAmharic = language === 'am';

  const [activeTab, setActiveTab] = useState<'sacramental' | 'synod' | 'monastic' | 'system'>('sacramental');
  const [selectedBranch, setSelectedBranch] = useState<'ALL' | 'Episcopate' | 'Presbyterate' | 'Diaconate'>('ALL');

  const filteredOrders = SACRAMENTAL_HIERARCHY.filter((item) => {
    if (selectedBranch === 'ALL') return true;
    return item.orderBranch === selectedBranch;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#19352D]">
      {/* Hero Header */}
      <section className="relative min-h-[320px] overflow-hidden bg-[#06382D] text-white sm:min-h-[380px]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/assets/images/find_hero_cathedral.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06382D] via-[#06382D]/95 to-[#06382D]/60" />
        
        <div className="relative mx-auto flex min-h-[320px] max-w-6xl flex-col justify-center px-6 pb-12 pt-16 sm:min-h-[380px] sm:px-10 lg:px-8">
          <div className="mb-6 flex items-center gap-2 text-[11px] font-medium text-stone-300">
            <button
              onClick={() => setActiveView('home')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {isAmharic ? 'መነሻ' : 'Home'}
            </button>
            <span>/</span>
            <span className="text-[#E5C158] font-semibold">{isAmharic ? 'ተዋረድ' : 'Hierarchy'}</span>
            <span>/</span>
            <span className="text-stone-400">{isAmharic ? 'ቀኖናዊ መዋቅር' : 'Canonical Specification'}</span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5C158]">
            <Network className="h-4 w-4" />
            <span>{isAmharic ? 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን መዋቅር' : 'Canonical & Functional Hierarchy'}</span>
          </div>

          <h1 className="mt-4 max-w-3xl font-serif text-3xl font-black leading-tight sm:text-5xl lg:text-6xl text-[#FAF8F3]">
            {isAmharic ? 'የቅዱስ ተዋረድና የክህነት ሥርዓት' : 'Canonical & Functional Hierarchy'}
          </h1>
          <p className="mt-4 max-w-2xl text-xs leading-6 text-stone-200 sm:text-sm sm:leading-7">
            {isAmharic
              ? 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን በሦስትዮሽ የክህነት ማዕረግ (ኤጲስ ቆጶሳት፣ ካህናት፣ ዲያቆናት)፣ በገዳማዊ ሕይወት እና በአስተዳደራዊ መዋቅር የተደራጀች ናት።'
              : 'The canonical structure of the EOTC operates across three dimensions: Sacramental Holy Orders (The Threefold Ministry), Monastic Vocation, and Administrative / Functional Governance.'}
          </p>

          {/* Quick Stats Pill */}
          <div className="mt-8 flex flex-wrap gap-3 text-xs">
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md border border-white/15">
              <Crown className="h-3.5 w-3.5 text-[#E5C158]" />
              <span>3 Sacramental Orders</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md border border-white/15">
              <Users className="h-3.5 w-3.5 text-[#E5C158]" />
              <span>Holy Synod Governance</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md border border-white/15">
              <Layers className="h-3.5 w-3.5 text-[#E5C158]" />
              <span>Multi-Dimensional Roles</span>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <div className="sticky top-16 z-20 border-b border-[#E6DFD1] bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl overflow-x-auto px-6 sm:px-10 lg:px-8">
          {[
            { id: 'sacramental', labelEn: '1. Sacramental Orders', labelAm: '፩. የክህነት ማዕረጋት', icon: Crown },
            { id: 'synod', labelEn: '2. The Holy Synod', labelAm: '፪. ቅዱስ ሲኖዶስ', icon: Users },
            { id: 'monastic', labelEn: '3. Monastic & Functional Titles', labelAm: '፫. ገዳማዊና አስተዳደራዊ ማዕረጋት', icon: Scroll },
            { id: 'system', labelEn: '4. System Architecture & Schema', labelAm: '፬. የሲስተም አርክቴክቸር', icon: Code2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex shrink-0 items-center gap-2.5 border-b-2 px-5 py-4 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#855B09] text-[#855B09]'
                    : 'border-transparent text-stone-600 hover:text-[#19352D]'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#855B09]' : 'text-stone-400'}`} />
                <span>{isAmharic ? tab.labelAm : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Container */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:px-8">
        
        {/* TAB 1: SACRAMENTAL HIERARCHY */}
        {activeTab === 'sacramental' && (
          <div>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#855B09]">
                  {isAmharic ? 'የሦስትዮሽ አገልግሎት' : 'The Threefold Ministry'}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-black text-[#19352D] sm:text-3xl">
                  {isAmharic ? 'ቀኖናዊ የክህነት ማዕረጋት' : 'Canonical Sacramental Orders'}
                </h2>
                <p className="mt-2 text-xs text-stone-600 sm:text-sm">
                  {isAmharic
                    ? 'ጳጳሳት (Episcopate)፣ ክህነት (Presbyterate)፣ እና ዲያቆናት (Diaconate) በሐዋርያዊ ትውፊት የተደራጁ ናቸው።'
                    : 'Governed under apostolic succession divided into Episcopate, Presbyterate, and Diaconate.'}
                </p>
              </div>

              {/* Filter pills */}
              <div className="flex flex-wrap gap-2">
                {(['ALL', 'Episcopate', 'Presbyterate', 'Diaconate'] as const).map((branch) => (
                  <button
                    key={branch}
                    onClick={() => setSelectedBranch(branch)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      selectedBranch === branch
                        ? 'bg-[#06382D] text-white'
                        : 'border border-[#E6DFD1] bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    {branch === 'ALL' ? (isAmharic ? 'ሁሉም' : 'All Orders') : branch}
                  </button>
                ))}
              </div>
            </div>

            {/* List of Sacramental Orders */}
            <div className="space-y-4">
              {filteredOrders.map((tier: SacramentalTier, index) => (
                <article
                  key={tier.id}
                  className={`relative overflow-hidden rounded-2xl border ${tier.border} bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7`}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    {/* Badge & Order Icon */}
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${tier.color} shadow-sm`}>
                      {tier.orderBranch === 'Episcopate' ? (
                        <Crown className="h-7 w-7" />
                      ) : tier.orderBranch === 'Presbyterate' ? (
                        <Church className="h-7 w-7" />
                      ) : (
                        <Sparkles className="h-7 w-7" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3 className="font-serif text-xl font-bold text-[#19352D] sm:text-2xl">
                            {isAmharic ? tier.titleAm : tier.titleEn}
                          </h3>
                          <span className="text-xs font-semibold text-[#855B09]">
                            {isAmharic ? tier.titleEn : tier.titleAm}
                          </span>
                        </div>
                        <span className="inline-block rounded-lg bg-stone-100 px-2.5 py-1 text-[11px] font-bold text-stone-700">
                          {tier.orderBranch} • {tier.badge}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 rounded-xl bg-stone-50 p-4 text-xs sm:grid-cols-2">
                        <div>
                          <strong className="text-stone-800 block mb-1">
                            {isAmharic ? 'ቀኖናዊ ሚናና ኃላፊነት' : 'Canonical Role'}:
                          </strong>
                          <span className="text-stone-600 leading-relaxed">
                            {isAmharic ? tier.canonicalRoleAm : tier.canonicalRoleEn}
                          </span>
                        </div>
                        <div>
                          <strong className="text-stone-800 block mb-1">
                            {isAmharic ? 'ምሥጢራተ ቤተ ክርስቲያን አፈጻጸም' : 'Sacramental Scope'}:
                          </strong>
                          <span className="text-stone-600 leading-relaxed">
                            {isAmharic ? tier.sacramentalScopeAm : tier.sacramentalScopeEn}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: THE HOLY SYNOD */}
        {activeTab === 'synod' && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-[#C8A84B]/40 bg-gradient-to-br from-white to-[#FDFBF7] p-8 shadow-sm">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#855B09]">
                <Shield className="h-4 w-4" />
                <span>{isAmharic ? 'የቤተ ክርስቲያን የበላይ አስተዳደራዊ አካል' : 'Supreme Governing Body'}</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-black text-[#19352D]">
                {HOLY_SYNOD_SPECIFICATION.titleEn}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600">
                {isAmharic
                  ? 'ቅዱስ ሲኖዶስ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ከፍተኛው መንፈሳዊና አስተዳደራዊ የበላይ ጉባኤ ነው።'
                  : 'The Holy Synod is the supreme ecclesiastical authority preserving dogmatic purity, canonical order, and apostolic continuity across all dioceses globally.'}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-[#19352D] mb-2 flex items-center gap-2">
                    <Users className="h-5 w-5 text-[#855B09]" />
                    {isAmharic ? 'አወቃቀር' : 'Composition'}
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-600">
                    {isAmharic ? HOLY_SYNOD_SPECIFICATION.compositionAm : HOLY_SYNOD_SPECIFICATION.compositionEn}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-[#19352D] mb-2 flex items-center gap-2">
                    <Crown className="h-5 w-5 text-[#855B09]" />
                    {isAmharic ? 'አመራር' : 'Leadership'}
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-600">
                    {isAmharic ? HOLY_SYNOD_SPECIFICATION.leadershipAm : HOLY_SYNOD_SPECIFICATION.leadershipEn}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-[#19352D] mb-2 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#855B09]" />
                    {isAmharic ? 'ሥልጣንና ኃላፊነት' : 'Canonical Authority'}
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-600">
                    {isAmharic ? HOLY_SYNOD_SPECIFICATION.authorityAm : HOLY_SYNOD_SPECIFICATION.authorityEn}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <div>
                <h4 className="font-serif text-lg font-bold text-[#19352D]">
                  {isAmharic ? 'የሲኖዶስ ውሳኔዎችንና አባላትን ይመልከቱ' : 'Explore Synod Members & Decrees'}
                </h4>
                <p className="text-xs text-stone-500 mt-1">
                  {isAmharic ? 'በቤተ ክርስቲያን ማዕከል ገጽ ላይ የተሟላ መረጃ ያገኛሉ።' : 'Access active archbishops, synod sessions, and seasonal declarations.'}
                </p>
              </div>
              <button
                onClick={() => setActiveView('our-church/synod')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#06382D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0a473a] cursor-pointer"
              >
                <span>{isAmharic ? 'ወደ ቅዱስ ሲኖዶስ ገጽ ሂድ' : 'Open Synod Hub'}</span>
                <ChevronRight className="h-4 w-4 text-[#E5C158]" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: MONASTIC & FUNCTIONAL TITLES */}
        {activeTab === 'monastic' && (
          <div className="space-y-6">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#855B09]">
                {isAmharic ? 'ገዳማዊ ሕይወትና ማዕረጋት' : 'Vocation, Governance & Scholarship'}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-black text-[#19352D] sm:text-3xl">
                {isAmharic ? 'ገዳማዊና አስተዳደራዊ ማዕረጋት' : 'Monastic Track & Administrative Titles'}
              </h2>
              <p className="mt-2 text-xs text-stone-600 sm:text-sm">
                {isAmharic
                  ? 'ከክህነታዊው ቅዱስ ማዕረግ ጎን ለጎን የቤተ ክርስቲያኒቱን አስተዳደርና ትምህርት የሚመሩ ማዕረጋት።'
                  : 'Distinct from sacramental orders, these titles govern monastery administration, cathedral governance, and traditional theological schools.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {MONASTIC_AND_FUNCTIONAL_ROLES.map((role) => (
                <div
                  key={role.roleKey}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#FAF8F3] border border-[#E6DFD1] px-2.5 py-1 text-[10px] font-bold text-[#855B09]">
                        {role.category}
                      </span>
                      <code className="text-[10px] text-stone-400 font-mono">[{role.roleKey}]</code>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <h3 className="font-serif text-xl font-bold text-[#19352D]">
                        {isAmharic ? role.titleAm : role.titleEn}
                      </h3>
                      <span className="text-xs font-semibold text-stone-500">
                        {isAmharic ? role.titleEn : role.titleAm}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-stone-600">
                      {isAmharic ? role.functionAm : role.functionEn}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-stone-100 pt-3 text-[11px] text-stone-500">
                    {role.roleKey === 'MONK_NUN' && (
                      <span className="text-[#855B09] font-medium">
                        ✦ Prerequisite for Episcopal candidacy (All Bishops are celibate monks).
                      </span>
                    )}
                    {role.roleKey === 'DEBTERA' && (
                      <span className="text-emerald-800 font-medium">
                        ✦ Masters of St. Yared's sacred chant (Deggwa), sacred poetry, and calligraphy.
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SYSTEM ARCHITECTURE & SCHEMA */}
        {activeTab === 'system' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-[#C8A84B]/30 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#855B09]">
                <Code2 className="h-4 w-4" />
                <span>{SYSTEM_DESIGN_RECOMMENDATION.modelName}</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-black text-[#19352D]">
                Multi-Dimensional Role Model Architecture
              </h2>
              <div className="mt-3 rounded-xl border-l-4 border-[#855B09] bg-[#FAF8F3] p-4 text-xs sm:text-sm text-stone-700">
                <strong>Canonical System Rule:</strong> {SYSTEM_DESIGN_RECOMMENDATION.principle}
              </div>

              {/* Schema Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50 text-stone-700">
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Attribute Name</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Data Type</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Canonical Scope & Allowed Values</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {SYSTEM_DESIGN_RECOMMENDATION.attributes.map((attr) => (
                      <tr key={attr.name} className="hover:bg-stone-50/70">
                        <td className="py-3.5 px-4 font-mono font-bold text-[#06382D]">
                          {attr.name}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-stone-600">
                          {attr.dataType}
                        </td>
                        <td className="py-3.5 px-4 text-stone-700 font-mono text-[11px]">
                          {attr.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TypeScript Code Block Preview */}
            <div className="rounded-2xl border border-stone-800 bg-[#0B1512] p-6 text-stone-200 shadow-lg">
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-mono text-xs text-stone-400">src/data/mockHierarchy.ts</span>
                </div>
                <span className="text-[11px] font-semibold text-[#E5C158]">TypeScript Schema Definition</span>
              </div>
              <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-stone-300">
{`export type SacramentalOrder =
  | 'PATRIARCH'
  | 'ARCHBISHOP'
  | 'BISHOP'
  | 'ARCHPRIEST'
  | 'PRIEST'
  | 'ARCHDEACON'
  | 'DEACON'
  | 'SUB_DEACON'
  | 'LAITY';

export type FunctionalRole =
  | 'ALAQA'
  | 'NEBURA_ID'
  | 'MEMHIR'
  | 'DEBTERA';

export interface ClergyProfile {
  id: string;
  name: string;
  nameAm: string;
  sacramental_order: SacramentalOrder;
  is_monastic: boolean;
  is_synod_member: boolean;
  functional_roles: FunctionalRole[];
  assigned_diocese_or_parish?: string;
}`}
              </pre>
            </div>
          </div>
        )}

        {/* Canonical Reference Notice & Documentation Footer */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E6DFD1] bg-white p-7 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F3] text-[#855B09] border border-[#E6DFD1]">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#19352D]">
                {isAmharic ? 'ቀኖናዊ የሰነድ ማጣቀሻ' : 'Canonical Specification Document'}
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                {isAmharic
                  ? 'ሰነዱ በ document/EOTC_Hierarchy_Canonical_Specification.html እና .md ተቀምጧል።'
                  : 'Stored in codebase under document/EOTC_Hierarchy_Canonical_Specification.html & .md'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveView('our-church/dioceses')}
              className="rounded-xl border border-[#D5C7B0] bg-[#FAF8F3] px-4 py-2 text-xs font-bold text-[#19352D] hover:bg-[#F2ECE1] transition cursor-pointer"
            >
              {isAmharic ? 'አህጉረ ስብከት' : 'View Dioceses'}
            </button>
            <button
              onClick={() => setActiveView('find/churches')}
              className="rounded-xl bg-[#06382D] px-4 py-2 text-xs font-bold text-white hover:bg-[#0a473a] transition cursor-pointer"
            >
              {isAmharic ? 'አጥቢያዎችን ፈልግ' : 'Find Parishes'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HirarchyView;
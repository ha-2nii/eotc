/**
 * Canonical & Functional Hierarchy Specification of the Ethiopian Orthodox Tewahedo Church (EOTC)
 * Reference: Canonical Structure, Sacramental Hierarchy & Role-Based System Design
 */

export type SacramentalOrder =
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
  assigned_diocese_or_parish_am?: string;
}

export interface SacramentalTier {
  id: string;
  orderBranch: string;
  orderBranchAm: string;
  rankKey: SacramentalOrder;
  titleEn: string;
  titleAm: string;
  canonicalRoleEn: string;
  canonicalRoleAm: string;
  sacramentalScopeEn: string;
  sacramentalScopeAm: string;
  color: string;
  border: string;
  badge: string;
  geezNumeral?: string;
  insigniaEn?: string;
  insigniaAm?: string;
  scripturalBasis?: string;
}

export interface MonasticFunctionalTitle {
  roleKey: string;
  titleEn: string;
  titleAm: string;
  functionEn: string;
  functionAm: string;
  category: 'Monastic Vocation' | 'Administrative Governance' | 'Theological & Liturgical Scholarship';
}

export const SACRAMENTAL_HIERARCHY: SacramentalTier[] = [
  // Episcopate (ጳጳሳት)
  {
    id: 'patriarch',
    orderBranch: 'Episcopate',
    orderBranchAm: 'ጳጳሳት',
    rankKey: 'PATRIARCH',
    titleEn: 'Patriarch & Catholicos',
    titleAm: 'ርዕሰ ሊቃነ ጳጳሳት',
    canonicalRoleEn: 'Supreme spiritual head of the Church, Archbishop of Axum, Ichege of the See of St. Tekle Haymanot, and Chairman of the Holy Synod.',
    canonicalRoleAm: 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የበላይ መንፈሳዊ መሪ፣ የቅዱስ ሲኖዶስ ሰብሳቢ፣ የዘመነ አክሱም ሊቀ ጳጳስ እና የእጨጌ እጨጌነት ማዕረግ ያዢ።',
    sacramentalScopeEn: 'Holds supreme sacramental and administrative jurisdiction over the worldwide Church; leads episcopal ordinations and consecrates Holy Myron.',
    sacramentalScopeAm: 'በዓለም አቀፍ ደረጃ በሁሉም አህጉረ ስብከት ላይ የበላይ መንፈሳዊና አስተዳደራዊ ሥልጣን አላቸው፤ ቅዱስ ሜሮን ያፈላሉ፤ ኤጲስ ቆጶሳትን በቅዱስ ሲኖዶስ ይሾማሉ።',
    color: 'bg-[#0B3B2B] text-[#E5C158]',
    border: 'border-[#0B3B2B]/30',
    badge: 'Supreme Head',
    geezNumeral: '፩',
    insigniaEn: 'Patriarchal Crown, Golden Hand Cross, Pastoral Staff (Asko)',
    insigniaAm: 'የፓትርያርክ ዘውድ፣ የወርቅ የእጅ መስቀል፣ ዘንገ መንግሥት (አስኮ)',
    scripturalBasis: '1 Peter 5:1–4 · Matthew 16:18–19'
  },
  {
    id: 'archbishop',
    orderBranch: 'Episcopate',
    orderBranchAm: 'ጳጳሳት',
    rankKey: 'ARCHBISHOP',
    titleEn: 'Archbishop / Metropolitan',
    titleAm: 'ሊቀ ጳጳስ',
    canonicalRoleEn: 'Senior hierarch presiding over a major archdiocese, province, or international see. Full member of the Holy Synod.',
    canonicalRoleAm: 'ታላላቅ አህጉረ ስብከትንና ክፍላተ ዓለምን የሚመሩ፣ የቅዱስ ሲኖዶስ ቋሚ አባል የሆኑ ከፍተኛ አባት።',
    sacramentalScopeEn: 'Consecrates priests, deacons, churches, and holy altars (Tabots); participates with the Synod in episcopal consecrations.',
    sacramentalScopeAm: 'ካህናትንና ዲያቆናትን ይሾማሉ፤ ታቦታትንና አብያተ ክርስቲያናትን ያከብራሉ፤ በኤጲስ ቆጶሳት ሹመት ይሳተፋሉ።',
    color: 'bg-[#855B09] text-white',
    border: 'border-[#855B09]/30',
    badge: 'Metropolitan',
    geezNumeral: '፪',
    insigniaEn: 'Episcopal Crown, Engolpion (Pectoral Icon), Pastoral Staff',
    insigniaAm: 'የኤጲስ ቆጶሳት ዘውድ፣ እንቆልጵዮን (የደረት አዶናይ)፣ የጵጵስና በትር',
    scripturalBasis: 'Titus 1:5–9 · 1 Timothy 3:1–7'
  },
  {
    id: 'bishop',
    orderBranch: 'Episcopate',
    orderBranchAm: 'ጳጳሳት',
    rankKey: 'BISHOP',
    titleEn: 'Bishop',
    titleAm: 'ጳጳስ',
    canonicalRoleEn: 'Diocesan shepherd with full episcopal authority over parishes, clergy, and spiritual life within their diocese. Full member of the Holy Synod.',
    canonicalRoleAm: 'በተሰጣቸው ሀገረ ስብከት ሙሉ ሐዋርያዊ ሥልጣን ያላቸው፣ የቅዱስ ሲኖዶስ አባልና የአህጉረ ስብከት እረኛ።',
    sacramentalScopeEn: 'Oversees and ordains all local clergy, blesses altars, and shepherds the diocesan flock in apostolic faith.',
    sacramentalScopeAm: 'በሀገረ ስብከቱ ካህናትንና ዲያቆናትን ይሾማሉ፤ አብያተ ክርስቲያናትን ይባርካሉ፤ መንጋውን በእምነት ይጠብቃሉ።',
    color: 'bg-[#7D2E2E] text-white',
    border: 'border-[#7D2E2E]/30',
    badge: 'Episcopal',
    geezNumeral: '፫',
    insigniaEn: 'Pectoral Cross, Episcopal Staff, Hand Cross',
    insigniaAm: 'የደረት መስቀል፣ የጵጵስና በትር፣ የእጅ መስቀል',
    scripturalBasis: 'Acts 20:28 · Philippians 1:1'
  },

  // Presbyterate (ክህነት / ቄስ)
  {
    id: 'archpriest',
    orderBranch: 'Presbyterate',
    orderBranchAm: 'ክህነት',
    rankKey: 'ARCHPRIEST',
    titleEn: 'Archpriest / Hegumen',
    titleAm: 'ሊቀ ካህናት / ሄጉሜን',
    canonicalRoleEn: 'Senior priest serving as regional dean, monastic superior, or head of a major cathedral under the diocesan bishop.',
    canonicalRoleAm: 'በሀገረ ስብከቱ ጳጳስ ሥር ሆኖ የአውራጃ ወይም የታላላቅ አድባራትና ገዳማት የበላይ ሆኖ የሚያገለግል ከፍተኛ ካህን።',
    sacramentalScopeEn: 'Liturgical celebrant, spiritual confessor (Father of Confession), supervisor of parish priests and diaconal teams.',
    sacramentalScopeAm: 'ቅዳሴን ይመራሉ፤ በንስሐ አባትነትና በአጥቢያ ካህናት የበላይ አስተባባሪነት ያገለግላሉ።',
    color: 'bg-[#3D2612] text-[#F3E5C8]',
    border: 'border-[#3D2612]/30',
    badge: 'Dean / Vicar',
    geezNumeral: '፬',
    insigniaEn: 'Hand Cross, Priestly Vestments (Aksumas, Qemis)',
    insigniaAm: 'የእጅ መስቀል፣ የክህነት አልባሳት (አክሱማስ፣ ቀሚስ)',
    scripturalBasis: '1 Timothy 5:17'
  },
  {
    id: 'priest',
    orderBranch: 'Presbyterate',
    orderBranchAm: 'ክህነት',
    rankKey: 'PRIEST',
    titleEn: 'Priest (Presbyter)',
    titleAm: 'ቄስ / ካህን',
    canonicalRoleEn: 'Ordained minister empowered to celebrate the Divine Liturgy (Qeddase) and administer Holy Sacraments to the faithful.',
    canonicalRoleAm: 'ቅዳሴን ለመቀደስና ምሥጢራተ ቤተ ክርስቲያንን ለምእመናን ለመፈጸም የተሾመ አገልጋይ ካህን።',
    sacramentalScopeEn: 'Celebrates Divine Liturgy, administers Holy Communion, Baptism, Matrimony, Confession, and Holy Unction.',
    sacramentalScopeAm: 'ምሥጢረ ጥምቀት፣ ምሥጢረ ቁርባን፣ ምሥጢረ ተክሊል፣ ንስሐ እና ቀንዲልን ይፈጽማሉ፤ ያስተምራሉ።',
    color: 'bg-[#19352D] text-[#FAF8F3]',
    border: 'border-[#19352D]/30',
    badge: 'Presbyter',
    geezNumeral: '፭',
    insigniaEn: 'Priestly Vestments, Censer (Meqtet), Hand Cross',
    insigniaAm: 'የቅዳሴ ካባ፣ የክህነት ጥምጥም፣ የእጅ መስቀልና ማዕጠንት',
    scripturalBasis: 'James 5:14–15 · Hebrews 5:1–4'
  },

  // Diaconate (ዲያቆናት)
  {
    id: 'archdeacon',
    orderBranch: 'Diaconate',
    orderBranchAm: 'ዲያቆናት',
    rankKey: 'ARCHDEACON',
    titleEn: 'Archdeacon',
    titleAm: 'ሊቀ ዲያቆን',
    canonicalRoleEn: 'Chief deacon leading the diaconal order, coordinating sanctuary ministries and liturgical duties during major solemn feasts.',
    canonicalRoleAm: 'በታላላቅ በዓላትና አገልግሎቶች የዲያቆናትን ሥርዓትና አገልግሎት በበላይነት የሚመራ አለቃ።',
    sacramentalScopeEn: 'Leads liturgical litanies and incensing during solemn liturgies; coordinates diaconal service beside bishops.',
    sacramentalScopeAm: 'በቅዳሴ ጊዜ የዲያቆናትን አሰላለፍ ያስተባብራል፤ በታላላቅ ሥርዓታት ከጳጳሱ ጎን ያገለግላል።',
    color: 'bg-[#5C4515] text-white',
    border: 'border-[#5C4515]/30',
    badge: 'Chief Deacon',
    geezNumeral: '፮',
    insigniaEn: 'Orarion (Stole), Liturgical Cross, Censer',
    insigniaAm: 'ኦራሪዮን (የዲቁና ዝናር)፣ የመቅደስ መስቀል',
    scripturalBasis: 'Acts 6:1–6'
  },
  {
    id: 'deacon',
    orderBranch: 'Diaconate',
    orderBranchAm: 'ዲያቆናት',
    rankKey: 'DEACON',
    titleEn: 'Full Deacon',
    titleAm: 'ዲያቆን',
    canonicalRoleEn: 'Ordained assistant to the priest during Divine Liturgy, scripture proclamations, and sacred ceremonies.',
    canonicalRoleAm: 'በመለኮታዊ ቅዳሴ እና በመንፈሳዊ አገልግሎቶች ካህኑን የሚያግዝ የተሾመ ዲያቆን።',
    sacramentalScopeEn: 'Reads the Holy Gospel and epistles, chants liturgical petitions, handles sacred vessels, and assists with Holy Communion.',
    sacramentalScopeAm: 'ወንጌልንና መልእክታትን ያነባል፤ ጸሎተ ቅዳሴውን ያደርሳል፤ ቅዱስ ደሙን ያቀብላል።',
    color: 'bg-[#2A4736] text-white',
    border: 'border-[#2A4736]/30',
    badge: 'Full Order',
    geezNumeral: '፯',
    insigniaEn: 'Deacon Alb (Qemis), Orarion worn over left shoulder',
    insigniaAm: 'የዲቁና ቀሚስ፣ በትከሻ የሚታሰር ኦራሪዮን',
    scripturalBasis: '1 Timothy 3:8–13'
  },
  {
    id: 'sub_deacon',
    orderBranch: 'Diaconate',
    orderBranchAm: 'ዲያቆናት',
    rankKey: 'SUB_DEACON',
    titleEn: 'Sub-Deacon (Epideacon)',
    titleAm: 'ንፍቀ ዲያቆን',
    canonicalRoleEn: 'Minor clerical order assisting full deacons and priests inside the Holy of Holies (Meqdes) and preparing the sanctuary.',
    canonicalRoleAm: 'በመቅደስ ውስጥ ካህናትንና ዲያቆናትን የሚያግዝ የመጀመሪያ ደረጃ ማዕረግ።',
    sacramentalScopeEn: 'Prepares liturgical vestments, lights sanctuary tapers, assists during readings and maintains altar order.',
    sacramentalScopeAm: 'መቅደሱን ያዘጋጃል፤ ጧፍ ያበራል፤ ንባባትንና ሥርዓተ አገልግሎቱን ይረዳል ያግዛል።',
    color: 'bg-[#4A5D4E] text-stone-100',
    border: 'border-[#4A5D4E]/30',
    badge: 'Minor Order',
    geezNumeral: '፰',
    insigniaEn: 'White vestment, Orarion girded around the waist',
    insigniaAm: 'ነጭ የንፍቀ ዲያቆን አልባሳት፣ በወገብ የታጠቀ ኦራሪዮን',
    scripturalBasis: 'Apostolic Tradition VIII'
  },
];

export const MONASTIC_AND_FUNCTIONAL_ROLES: MonasticFunctionalTitle[] = [
  {
    roleKey: 'MONK_NUN',
    titleEn: 'Monk / Nun',
    titleAm: 'መነኩሴ / መነኩሴት',
    functionEn: 'Consecrated monastic vocation living in vows of poverty, chastity, and obedience. In canon law, all Bishops are drawn exclusively from celibate monks.',
    functionAm: 'በድንግልና፣ በጸሎትና በብህትውና የተወሰኑ ገዳማውያን። በቤተ ክርስቲያኒቱ ቀኖና መሠረት ሁሉም ጳጳሳት የሚመረጡት ከመነኮሳት ብቻ ነው።',
    category: 'Monastic Vocation',
  },
  {
    roleKey: 'ALAQA',
    titleEn: 'Alaqa',
    titleAm: 'አለቃ',
    functionEn: 'Chief administrator and governor of a parish cathedral or historic monastery, exercising direct administrative oversight over parish clergy and operations.',
    functionAm: 'የአንድ ደብር ወይም ገዳም ዋና አስተዳዳሪ፤ በካህናቱና በንብረት አስተዳደሩ ላይ የበላይ ኃላፊነት ያለው።',
    category: 'Administrative Governance',
  },
  {
    roleKey: 'NEBURA_ID',
    titleEn: 'Nebura-Id / Liqe Siltanat',
    titleAm: 'ንቡረ እድ / ሊቀ ሥልጣናት',
    functionEn: 'High administrative prelates and cathedral deans historically vested with sovereign governance over ancient sees (e.g., Axum Zion) or principal patriarchal cathedrals.',
    functionAm: 'የታሪካዊ ማዕከላት (እንደ አክሱም ጽዮን) ወይም የታላላቅ መንበረ ፓትርያርክ አድባራት የበላይ አስተዳዳሪ ክቡር ማዕረግ።',
    category: 'Administrative Governance',
  },
  {
    roleKey: 'MEMHIR',
    titleEn: 'Memhir',
    titleAm: 'መምህር',
    functionEn: 'Master theological teacher, biblicist, and monastic Abbot responsible for traditional higher theological schools (Gubae Bet) and spiritual guidance.',
    functionAm: 'የጉባኤ ቤት ሊቅ፣ የመጻሕፍት መተርጉም እና የገዳም አበምኔት ሆኖ መንፈሳዊ ትምህርትና አባታዊ ምክር የሚሰጥ።',
    category: 'Theological & Liturgical Scholarship',
  },
  {
    roleKey: 'DEBTERA',
    titleEn: 'Debtera',
    titleAm: 'ደብተራ',
    functionEn: 'Highly educated liturgical scholar, sacred cantor (Mahletay), scribe, and hymnographer specializing in the sacred Deggwa chants of St. Yared.',
    functionAm: 'የቅዱስ ያሬድን ዝማሬ (ድጓ) የተማረ፣ ማኅሌት የሚቆም፣ የዜማና የቅኔ ሊቅ የሆነ የተከበረ አገልጋይ።',
    category: 'Theological & Liturgical Scholarship',
  },
];

export const HOLY_SYNOD_SPECIFICATION = {
  titleEn: 'The Holy Synod (ቅዱስ ሲኖዶስ)',
  compositionEn: 'Composed of all active Bishops, Archbishops, and the Patriarch.',
  compositionAm: 'ከሁሉም ጳጳሳት፣ ሊቃነ ጳጳሳት እና ከብፁዕ ወቅዱስ ፓትርያርኩ የተዋቀረ።',
  leadershipEn: 'Presided over by His Holiness the Patriarch as Chairman.',
  leadershipAm: 'በብፁዕ ወቅዱስ ፓትርያርኩ ሰብሳቢነት ይመራል።',
  authorityEn: 'Decides on canon law, dogma, election and consecration of bishops, inter-church relations, and major administrative policy.',
  authorityAm: 'በቀኖና፣ በዶግማ፣ በኤጲስ ቆጶሳት ምርጫና ሹመት፣ በውጭ ግንኙነት እና በከፍተኛ አስተዳደራዊ ፖሊሲዎች ላይ የበላይ ውሳኔ ይሰጣል።',
};

export const SYSTEM_DESIGN_RECOMMENDATION = {
  modelName: 'Multi-Dimensional Role Model',
  principle: 'Store sacramental status and administrative roles as separate schema attributes rather than flattening them into a single linear integer.',
  attributes: [
    {
      name: 'sacramental_order',
      dataType: 'Enum',
      description: 'PATRIARCH, ARCHBISHOP, BISHOP, ARCHPRIEST, PRIEST, ARCHDEACON, DEACON, SUB_DEACON, LAITY',
    },
    {
      name: 'is_monastic',
      dataType: 'Boolean',
      description: 'true if consecrated monk/nun (Prerequisite for episcopal candidacy)',
    },
    {
      name: 'is_synod_member',
      dataType: 'Boolean',
      description: 'true for active members of the Holy Synod (PATRIARCH, ARCHBISHOP, BISHOP)',
    },
    {
      name: 'functional_roles',
      dataType: 'Array / JSON',
      description: '["ALAQA"], ["NEBURA_ID"], ["MEMHIR"], ["DEBTERA"]',
    },
  ],
};

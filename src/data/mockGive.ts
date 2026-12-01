/* ═══════════════════════════════════════════════════════════════
   EOTC — Comprehensive Mock Data for Giving & Stewardship
═══════════════════════════════════════════════════════════════ */

export interface CampaignUpdate {
  date: string;
  ethiopianDate: string;
  title: string;
  body: string;
}

export interface BudgetBreakdownItem {
  category: string;
  percentage: number;
  amountETB: number;
}

export type CampaignCategory =
  | 'For You'
  | 'Heritage'
  | 'Education'
  | 'Relief'
  | 'Community'
  | 'Worship'
  | 'Youth'
  | 'Monasteries'
  | 'Heritage Restoration'
  | 'Education & Archive'
  | 'Community Support'
  | 'Humanitarian Relief';

export interface Campaign {
  id: string;
  slug: string;
  titleAmharic: string;
  titleEnglish: string;
  targetAmountETB: number;
  raisedAmountETB: number;
  donorsCount: number;
  daysRemaining: number;
  category: CampaignCategory;
  categoryBadge?: string;
  badgeBgColor?: string;
  accentColor?: string;
  image: string;
  videoUrl?: string;
  videoDuration?: string;
  description: string;
  longDescriptionEn: string;
  longDescriptionAm: string;
  organizer: string;
  leadBishop: string;
  updates: CampaignUpdate[];
  budgetBreakdown: BudgetBreakdownItem[];
  bankAccounts: { bank: string; account: string; branch: string }[];
}

export interface Monastery {
  id: string;
  slug: string;
  nameAmharic: string;
  nameEnglish: string;
  diocese: string;
  location: string;
  centuryFounded: string;
  monksCount: number;
  nunsCount?: number;
  monthlyTargetETB: number;
  raisedMonthlyETB: number;
  currentSponsors: number;
  image: string;
  needDescription: string;
  urgentNeeds: string[];
  historySummary: string;
  dailyRoutine: string;
}

export interface GeneralFundPillar {
  id: string;
  titleEn: string;
  titleAm: string;
  descriptionEn: string;
  descriptionAm: string;
  iconName: string;
  percentageAllocation: number;
  annualBudgetETB: number;
}

export interface DonorHistoryItem {
  id: string;
  date: string;
  designation: string;
  designationAm: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  receiptNumber: string;
  status: 'Completed' | 'Recurring Active' | 'Processing';
  taxDeductible: boolean;
}

export interface RecurringPledge {
  id: string;
  designation: string;
  amount: number;
  currency: string;
  frequency: 'Monthly' | 'Quarterly' | 'Annually';
  nextBillingDate: string;
  paymentMethod: string;
  status: 'Active' | 'Paused';
}

/* ── Active Video Campaigns (Matching Design) ────────────────────────────────── */
export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 'c-1',
    slug: 'lalibela-restoration-2026',
    titleAmharic: 'የላሊበላ ውቅር አብያተ ክርስቲያናት ጥበቃ',
    titleEnglish: "Preserving Lalibela's Ancient Churches",
    targetAmountETB: 5000000,
    raisedAmountETB: 2450000,
    donorsCount: 4210,
    daysRemaining: 34,
    category: 'Heritage',
    categoryBadge: 'HERITAGE',
    badgeBgColor: 'bg-[#855B09] text-[#FFDF80]',
    accentColor: '#C8A84B',
    videoDuration: '0:28',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-candles-in-a-church-in-the-dark-42410-large.mp4',
    image: '/assets/images/lalibela_monastery.png',
    description: 'Preserving the 12th-century UNESCO World Heritage rock-hewn holy churches against weathering, micro-fractures, and rainfall.',
    longDescriptionEn:
      'The monolithic rock-hewn churches of Lalibela carved in the 12th century are an irreplaceable treasure of the Ethiopian Orthodox Tewahedo Church. This project finances structural engineering, drainage diversion, and protective shelters.',
    longDescriptionAm:
      'በ፲፪ኛው መቶ ክፍለ ዘመን በቅዱስ ላሊበላ የታነጹት ዐሥራ አንዱ አብያተ ክርስቲያናት በዝናብና በአየር ንብረት ለውጥ ሳቢያ ጉዳት እንዳይደርስባቸው የሚደረግ የጥበቃ ፕሮጀክት።',
    organizer: 'Holy Synod Heritage Protection Department & Lalibela Diocese',
    leadBishop: 'His Grace Abune Ermias, Archbishop of North Wollo & Lalibela',
    updates: [
      {
        date: 'Aug 10, 2026',
        ethiopianDate: 'ነሐሴ ፬, ፳፻፲፰ ዓ.ም',
        title: 'Completion of Drainage Network around Biete Medhane Alem',
        body: 'Subterranean water channels have been successfully reinforced, redirecting rainwater away from monoliths.',
      },
    ],
    budgetBreakdown: [
      { category: 'Structural Rock Engineering', percentage: 50, amountETB: 2500000 },
      { category: 'Drainage & Conservation', percentage: 50, amountETB: 2500000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100023458921', branch: 'Patriarchate Branch' },
    ],
  },
  {
    id: 'c-2',
    slug: 'building-children-future',
    titleAmharic: 'ለህፃናት ብሩህ ተስፋን መገንባት',
    titleEnglish: 'Building a Brighter Future for Our Children',
    targetAmountETB: 3000000,
    raisedAmountETB: 1780000,
    donorsCount: 3120,
    daysRemaining: 28,
    category: 'Education',
    categoryBadge: 'EDUCATION',
    badgeBgColor: 'bg-[#1E4D2B] text-[#A3E635]',
    accentColor: '#22C55E',
    videoDuration: '0:32',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-little-girl-studying-in-a-library-41584-large.mp4',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    description: 'Providing parish school supplies, nutritious school meals, and spiritual education to vulnerable children across dioceses.',
    longDescriptionEn:
      'Empowering parish elementary schools and Sunday schools with textbooks, desk furniture, meal support, and qualified teachers to give rural youth a flourishing future rooted in Christian virtue and academic excellence.',
    longDescriptionAm:
      'በገጠርና በከተሞች ለሚገኙ የአብነትና የሰንበት ትምህርት ቤት ህፃናት የመማሪያ ቁሳቁስና የምግብ ዋስትና የሚያቀርብ ፕሮጀክት።',
    organizer: 'EOTC Sunday School & Youth Development Commission',
    leadBishop: 'His Grace Abune Sawiros, Archbishop of Youth & Sunday Schools',
    updates: [
      {
        date: 'Aug 01, 2026',
        ethiopianDate: 'ሐምሌ ፳፭, ፳፻፲፰ ዓ.ም',
        title: 'Over 2,400 Student Kits Distributed',
        body: 'Exercise books, pens, and school uniforms were handed out in three rural deaneries.',
      },
    ],
    budgetBreakdown: [
      { category: 'Textbooks & Educational Supplies', percentage: 60, amountETB: 1800000 },
      { category: 'Nutritional Meal Support', percentage: 40, amountETB: 1200000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100055492102', branch: 'Patriarchate Branch' },
    ],
  },
  {
    id: 'c-3',
    slug: 'emergency-flood-relief',
    titleAmharic: 'ለጎርፍ አደጋ ተጎጂዎች ድንገተኛ ዕርዳታ',
    titleEnglish: 'Emergency Aid for Flood Victims',
    targetAmountETB: 2000000,
    raisedAmountETB: 950000,
    donorsCount: 1650,
    daysRemaining: 14,
    category: 'Relief',
    categoryBadge: 'RELIEF',
    badgeBgColor: 'bg-[#1E3A8A] text-[#93C5FD]',
    accentColor: '#3B82F6',
    videoDuration: '0:26',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-rural-landscape-with-a-river-42354-large.mp4',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800',
    description: 'Delivering urgent food supplies, emergency blankets, temporary shelter, and sanitation kits for flood-displaced communities.',
    longDescriptionEn:
      'Following flash floods affecting multiple dioceses, the Church emergency relief taskforce mobilizes immediate food baskets, clean drinking water, waterproof sheeting, and medical aid to displaced families.',
    longDescriptionAm:
      'በድንገተኛ የጎርፍ አደጋ የተፈናቀሉ ወገኖችን ለመደገፍ ምግብ፣ አልባሳት፣ ድንኳኖችና የሕክምና ቁሳቁሶችን የሚያቀርብ ፈንድ።',
    organizer: 'DICAC — Relief & Humanitarian Department',
    leadBishop: 'His Grace Abune Samuel, Archbishop of Aid & Humanitarian Services',
    updates: [
      {
        date: 'Jul 28, 2026',
        ethiopianDate: 'ሐምሌ ፳፩, ፳፻፲፰ ዓ.ም',
        title: 'Emergency Rations Dispatched to 1,200 Families',
        body: 'Grain, edible oil, and water purification tablets delivered via local parish distribution centers.',
      },
    ],
    budgetBreakdown: [
      { category: 'Emergency Rations & Water', percentage: 70, amountETB: 1400000 },
      { category: 'Shelter Kits & Blankets', percentage: 30, amountETB: 600000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100038920194', branch: 'DICAC Main Branch' },
    ],
  },
  {
    id: 'c-4',
    slug: 'support-choir-worship',
    titleAmharic: 'የሰንበት ት/ቤት መዘምራንና አምልኮ ድጋፍ',
    titleEnglish: 'Support Church Choir & Worship',
    targetAmountETB: 1500000,
    raisedAmountETB: 780000,
    donorsCount: 1980,
    daysRemaining: 21,
    category: 'Worship',
    categoryBadge: 'WORSHIP',
    badgeBgColor: 'bg-[#581C87] text-[#E9D5FF]',
    accentColor: '#A855F7',
    videoDuration: '0:30',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-candles-burning-in-the-dark-42364-large.mp4',
    image: '/assets/images/holy_trinity_interior.jpg',
    description: 'Equipping choir ministries with traditional musical instruments (Begena, Kebero, Tsenatsil) and sacred robes.',
    longDescriptionEn:
      'Sustaining traditional liturgical chanting and liturgical music training across cathedrals and rural parish choirs by providing handmade church drums (Kebero), sistrums (Tsenatsil), Begena lyres, and festive vestments.',
    longDescriptionAm:
      'የሰንበት ት/ቤት መዘምራን የያሬዳዊ ዜማ መሣሪያዎችን (ከበሮ፣ ጸናጽል፣ በገና) እና የደንብ ልብሶችን እንዲያሟሉ የሚያግዝ ፕሮጀክት።',
    organizer: 'Holy Synod Zema & Liturgy Council',
    leadBishop: 'His Grace Abune Gabriel, Archbishop of Sacred Music & Liturgy',
    updates: [
      {
        date: 'Aug 04, 2026',
        ethiopianDate: 'ሐምሌ ፳፰, ፳፻፲፰ ዓ.ም',
        title: '300 Traditional Kebero & Tsenatsil Delivered to Parishes',
        body: 'Handcrafted church instruments consecrated and delivered to 45 rural parish choirs.',
      },
    ],
    budgetBreakdown: [
      { category: 'Traditional Instruments & Fabrication', percentage: 65, amountETB: 975000 },
      { category: 'Choir Robes & Liturgical Vestments', percentage: 35, amountETB: 525000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100099482012', branch: 'Synod Branch' },
    ],
  },
  {
    id: 'c-5',
    slug: 'restoring-holy-monasteries',
    titleAmharic: 'ቅዱሳን ገዳማትን ማደስና መንከባከብ',
    titleEnglish: 'Restoring Our Holy Monasteries',
    targetAmountETB: 6000000,
    raisedAmountETB: 3250000,
    donorsCount: 4610,
    daysRemaining: 45,
    category: 'Monasteries',
    categoryBadge: 'MONASTERIES',
    badgeBgColor: 'bg-[#855B09] text-[#FEF08A]',
    accentColor: '#EAB308',
    videoDuration: '0:31',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-mountain-landscape-with-dense-mist-42362-large.mp4',
    image: '/assets/images/debre_damo.jpg',
    description: 'Renovating historic monastic hermitages, sacred water wells, and solar electricity for ancient monastic communities.',
    longDescriptionEn:
      'Historic mountain and island monasteries have sheltered Orthodox Christian prayer for over fifteen centuries. This campaign repairs crumbling cells, secures clean mountain springs, and installs solar lighting so monks and hermits can live safely.',
    longDescriptionAm:
      'ከዘመናት በፊት የተመሠረቱ ጥንታውያን ገዳማትን ሕንፃ፣ የውኃ አቅርቦትና የብራና ማከማቻ ማደስና መንከባከብ።',
    organizer: 'Monastic Affairs Board of the Holy Synod',
    leadBishop: 'His Grace Abune Lukas, Archbishop of Monastic Heritage',
    updates: [
      {
        date: 'Jul 15, 2026',
        ethiopianDate: 'ሐምሌ ፰, ፳፻፲፰ ዓ.ም',
        title: 'Solar Installation Completed in 3 Mountain Hermitages',
        body: 'Clean solar lighting installed in prayer cells and night vigil sanctuaries.',
      },
    ],
    budgetBreakdown: [
      { category: 'Monastic Cell Restoration', percentage: 50, amountETB: 3000000 },
      { category: 'Water Well & Solar Arrays', percentage: 50, amountETB: 3000000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100023458921', branch: 'Patriarchate Branch' },
    ],
  },
  {
    id: 'c-6',
    slug: 'conserving-sacred-manuscripts',
    titleAmharic: 'ቅዱሳት ብራናዎችና ሥዕላትን መጠበቅ',
    titleEnglish: 'Conserving Sacred Manuscripts & Icons',
    targetAmountETB: 2500000,
    raisedAmountETB: 1120000,
    donorsCount: 2190,
    daysRemaining: 19,
    category: 'Heritage',
    categoryBadge: 'HERITAGE',
    badgeBgColor: 'bg-[#855B09] text-[#FDE68A]',
    accentColor: '#F59E0B',
    videoDuration: '0:25',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-flame-of-a-candle-in-the-dark-42411-large.mp4',
    image: '/assets/images/liturgical_manuscript_featured.jpg',
    description: 'Microfilm and high-definition digitization of endangered centuries-old parchment Gospels, Senkesar, and miraculous icons.',
    longDescriptionEn:
      'Archival conservation of fragile Ge’ez manuscripts and wooden panel icons dating back to the Solomonic and Zagwe dynasties. Mobile preservation teams treat humidity damage and store digital replicas in patriarchal archives.',
    longDescriptionAm:
      'በገዳማትና አድባራት የሚገኙ ጥንታዊ የብራና መጻሕፍትን፣ ወንጌሎችንና ሥዕላትን በልዩ ጥበቃ ማከም፣ ዲጂታል ማድረግና ማቆየት።',
    organizer: 'National Church Archive & Manuscript Conservation Institute',
    leadBishop: 'His Holiness Patriarch Mathias I, Patriarchate See',
    updates: [
      {
        date: 'Aug 08, 2026',
        ethiopianDate: 'ነሐሴ ፪, ፳፻፲፰ ዓ.ም',
        title: '520 Rare Parchment Pages Restored',
        body: 'Acidity reduction and binding repair completed on a 15th-century Miracles of Mary (Ta’amire Maryam) volume.',
      },
    ],
    budgetBreakdown: [
      { category: 'Specialized Chemical & Parchment Repair', percentage: 55, amountETB: 1375000 },
      { category: 'Archival Vault Storage & Digitization', percentage: 45, amountETB: 1125000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100055492102', branch: 'Holy Trinity Branch' },
    ],
  },
  {
    id: 'c-7',
    slug: 'youth-discipleship-mentorship',
    titleAmharic: 'የወጣቶች መንፈሳዊ ሥልጠናና አብሮነት',
    titleEnglish: 'Youth Discipleship & Mentorship',
    targetAmountETB: 1200000,
    raisedAmountETB: 560000,
    donorsCount: 1420,
    daysRemaining: 29,
    category: 'Youth',
    categoryBadge: 'YOUTH',
    badgeBgColor: 'bg-[#115E59] text-[#99F6E4]',
    accentColor: '#14B8A6',
    videoDuration: '0:29',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-writing-on-a-paper-42417-large.mp4',
    image: '/assets/images/news_youth_conference.png',
    description: 'Mentoring young university scholars and high school disciples in Orthodox Christian apologetics, ethics, and community leadership.',
    longDescriptionEn:
      'Hosting weekend spiritual retreat conferences, theological workshops, and moral mentorship seminars for hundreds of high school and university students to foster grounded Orthodox leadership.',
    longDescriptionAm:
      'ለዩኒቨርሲቲና ሁለተኛ ደረጃ ተማሪዎች መንፈሳዊ ጉባኤያት፣ የነገረ መለኮትና የሥነ ምግባር ሥልጠናዎችን ማዘጋጀት።',
    organizer: 'National Orthodox University Students Fellowship',
    leadBishop: 'His Grace Abune Sawiros, Archbishop of Sunday Schools',
    updates: [
      {
        date: 'Jul 20, 2026',
        ethiopianDate: 'ሐምሌ ፲፫, ፳፻፲፰ ዓ.ም',
        title: 'National Youth Retreat Held in Debre Libanos',
        body: 'Over 800 young scholars participated in three days of prayer, lecture series, and fellowship.',
      },
    ],
    budgetBreakdown: [
      { category: 'Conference Facilities & Materials', percentage: 60, amountETB: 720000 },
      { category: 'Speaker Lodging & Travel Grants', percentage: 40, amountETB: 480000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100099482012', branch: 'Synod Branch' },
    ],
  },
  {
    id: 'c-8',
    slug: 'clean-water-rural-communities',
    titleAmharic: 'ለንጹሕ ውኃ አቅርቦት በገጠር አህጉረ ስብከት',
    titleEnglish: 'Clean Water for Rural Communities',
    targetAmountETB: 3000000,
    raisedAmountETB: 1650000,
    donorsCount: 2910,
    daysRemaining: 27,
    category: 'Community',
    categoryBadge: 'COMMUNITY',
    badgeBgColor: 'bg-[#7C2D12] text-[#FED7AA]',
    accentColor: '#F97316',
    videoDuration: '0:27',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-clear-water-running-from-a-fountain-42352-large.mp4',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186f5f7?auto=format&fit=crop&q=80&w=800',
    description: 'Drilling deep-well borehole water points and solar pumps adjacent to rural parish churches to serve whole villages.',
    longDescriptionEn:
      'Providing safe drinking water reduces waterborne disease and saves mothers and children from trekking hours daily. Parish boreholes provide clean water freely to thousands of village families.',
    longDescriptionAm:
      'በገጠር አብያተ ክርስቲያናት አቅራቢያ ንጹሕ የውኃ ጉድጓዶችን በመቆፈር ለአካባቢው ማኅበረሰብ ንጹሕ መጠጥ ውኃ ማቅረብ።',
    organizer: 'EOTC DICAC Water Development Directorate',
    leadBishop: 'His Grace Abune Samuel, Archbishop of Development & Aid',
    updates: [
      {
        date: 'Aug 03, 2026',
        ethiopianDate: 'ሐምሌ ፳፯, ፳፻፲፰ ዓ.ም',
        title: 'Two Boreholes Completed in Borena Zone',
        body: 'Clean subterranean spring water successfully tapped, serving 6,500 pastoralist villagers.',
      },
    ],
    budgetBreakdown: [
      { category: 'Deep Well Drilling & Casing', percentage: 70, amountETB: 2100000 },
      { category: 'Solar Pump & Distribution Kiosks', percentage: 30, amountETB: 900000 },
    ],
    bankAccounts: [
      { bank: 'Commercial Bank of Ethiopia (CBE)', account: '100038920194', branch: 'DICAC Main Branch' },
    ],
  },
];

/* ── Monasteries to Adopt ────────────────────────────────────── */
export const MOCK_MONASTERIES: Monastery[] = [
  {
    id: 'm-1',
    slug: 'debre-damo',
    nameAmharic: 'ደብረ ዳሞ አቡነ አረጋዊ ገዳም',
    nameEnglish: 'Debre Damo Monastery (Abune Aregawi)',
    diocese: 'Axum Diocese, Tigray',
    location: 'Tigray Region, Northern Ethiopia',
    centuryFounded: '6th Century AD (c. 550 AD)',
    monksCount: 160,
    monthlyTargetETB: 150000,
    raisedMonthlyETB: 118000,
    currentSponsors: 245,
    image: 'https://images.unsplash.com/photo-1548625361-1858548972b2?auto=format&fit=crop&q=80&w=800',
    needDescription: 'Providing essential wheat, incense, holy oil, solar batteries, and winter blankets for 160 ascetics living atop the precipitous 25-meter cliff accessible only by leather rope.',
    urgentNeeds: ['Grain & Legume Food Supplies', 'Olive Oil & Incense for Altar', 'Rainwater Cistern Sealing', 'Solar Power Battery Storage'],
    historySummary: 'Founded by Abune Aregawi, one of the Nine Saints who arrived in Axum from Syria. The monastery sits atop an inaccessible sheer mountain plateau.',
    dailyRoutine: '3:00 AM Nocturnal prayer (Mahelet), 6:00 AM Kidase, manual parchment making and terraced farming, 5:00 PM Vespers.',
  },
  {
    id: 'm-2',
    slug: 'waldiba-complex',
    nameAmharic: 'ዋልድባ አብርሃንታንት ገዳም',
    nameEnglish: 'Waldiba Monastic Complex',
    diocese: 'Gondar & Semien Diocese',
    location: 'Semien Mountains Wilderness, Amhara',
    centuryFounded: '4th Century AD',
    monksCount: 620,
    nunsCount: 180,
    monthlyTargetETB: 350000,
    raisedMonthlyETB: 285000,
    currentSponsors: 510,
    image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800',
    needDescription: 'Supporting desert hermits dedicated to unceasing prayer for national unity and world peace in the deep forested wilderness of Waldiba.',
    urgentNeeds: ['Grain Mill Maintenance', 'Medicines for Malarial Care', 'Beekeeping & Wax Equipment', 'Parchment Skin Curing Salt'],
    historySummary: 'Considered the premier cradle of Ethiopian monastic asceticism, home to thousands of anchorites through sixteen centuries.',
    dailyRoutine: 'Continuous round-the-clock Psalter recitation (Dawit), silent contemplation, communal bread making, and hermitage fasting.',
  },
  {
    id: 'm-3',
    slug: 'debre-libanos',
    nameAmharic: 'ደብረ ሊባኖስ ገዳም (አቡነ ተክለ ሃይማኖት)',
    nameEnglish: 'Debre Libanos Monastery (Abune Tekle Haymanot)',
    diocese: 'North Shewa Diocese',
    location: 'North Shewa, Oromia Region',
    centuryFounded: '13th Century AD (1284 AD)',
    monksCount: 380,
    nunsCount: 120,
    monthlyTargetETB: 250000,
    raisedMonthlyETB: 215000,
    currentSponsors: 430,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&q=80&w=800',
    needDescription: 'Funding monastic education for 150 novice students (Deqiqe Tekle Haymanot), traditional medicine botanical garden, and pilgrims hostel.',
    urgentNeeds: ['Novice Student Food & Textbooks', 'Holy Cave Preservation', 'Botanical Herbal Nursery', 'Clean Drinking Water Pipeline'],
    historySummary: 'The historic patriarchal seat of the Echege of Debre Libanos, established by the great father St. Tekle Haymanot on the edge of the Jemma river gorge.',
    dailyRoutine: '4:00 AM Midnight hymnody, theological study in Ge’ez grammar and Qene poetry, caring for aged monks, communal dining.',
  },
  {
    id: 'm-4',
    slug: 'lake-tana-monasteries',
    nameAmharic: 'የጣና ሐይቅ ደሴታት ገዳማት (ደብረ ማርያም፣ ኡራ ኪዳነ ምሕረት)',
    nameEnglish: 'Lake Tana Island Monasteries (Ura Kidane Mihret & Daga Estifanos)',
    diocese: 'Bahir Dar Diocese, Amhara',
    location: 'Lake Tana Islands, Bahir Dar',
    centuryFounded: '14th Century AD',
    monksCount: 220,
    monthlyTargetETB: 180000,
    raisedMonthlyETB: 142000,
    currentSponsors: 310,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    needDescription: 'Boat transportation fuel between islands, restoration of circular mud-and-thatch straw sanctuaries, and manuscript moisture-proof vaults.',
    urgentNeeds: ['Solar-Powered Eco Boat Transportation', 'Dehumidifiers for Manuscript Safes', 'Roof Thatched Grass Replacements', 'Basic Food Supplies'],
    historySummary: 'Fabled island sanctuaries where the Ark of the Covenant was sheltered, containing the embalmed remains of medieval Ethiopian monarchs.',
    dailyRoutine: 'Morning Kidase on island waters, fishing, coffee bean harvesting, manuscript binding, and nighttime vigil prayer.',
  },
];

/* ── General Church Fund Pillars ─────────────────────────────── */
export const GENERAL_FUND_PILLARS: GeneralFundPillar[] = [
  {
    id: 'g-1',
    titleEn: 'Patriarchate & Holy Synod Administration',
    titleAm: 'የመንበረ ፓትርያርክና የቅዱስ ሲኖዶስ ማዕከላዊ አስተዳደር',
    descriptionEn: 'Supports overall governance, canon law tribunals, diocese management, and official representations across 65 global dioceses.',
    descriptionAm: 'የቤተ ክርስቲያኒቱን ዓለም አቀፍ አስተዳደር፣ የሕግና ቀኖና ሥራዎችን እንዲሁም አህጉረ ስብከትን የሚያስተዳድር ማዕከላዊ ፈንድ።',
    iconName: 'Landmark',
    percentageAllocation: 25,
    annualBudgetETB: 75000000,
  },
  {
    id: 'g-2',
    titleEn: 'Theological Seminaries & Scholar Training',
    titleAm: 'የመንፈሳዊ ኮሌጆችና የአብነት ትምህርት ቤቶች ድጋፍ',
    descriptionEn: 'Funding tuition, dormitories, and textbooks for thousands of students at Holy Trinity, St. Paul, and traditional Abnet schools.',
    descriptionAm: 'በቅዱስ ሥላሴ፣ በቅዱስ ጳውሎስና በገዳማት የአብነት ት/ቤቶች ለሚማሩ ደቀ መዛሙርት የትምህርትና የምግብ ወጪ የሚሸፍን ፈንድ።',
    iconName: 'GraduationCap',
    percentageAllocation: 25,
    annualBudgetETB: 75000000,
  },
  {
    id: 'g-3',
    titleEn: 'Clergy & Monastic Healthcare and Pension',
    titleAm: 'የካህናትና የገዳማውያን የጤና መድንና ጡረታ',
    descriptionEn: 'Guarantees medical insurance, emergency hospital assistance, and dignified retirement pensions for over 45,000 clergy members.',
    descriptionAm: 'ለመላው የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ካህናትና ገዳማውያን የሕክምና አገልግሎትና የጡረታ ዋስትና የሚሰጥ መሠረታዊ ፈንድ።',
    iconName: 'HeartHandshake',
    percentageAllocation: 20,
    annualBudgetETB: 60000000,
  },
  {
    id: 'g-4',
    titleEn: 'Global Evangelism & Diaspora Youth Missions',
    titleAm: 'ስብከተ ወንጌልና የዲያስፖራ ወጣቶች ተልእኮ',
    descriptionEn: 'Publishing multilingual catechism books, planting new mission centers in Africa, Asia, and the Americas, and digital ministry broadcast.',
    descriptionAm: 'ኦርቶዶክሳዊ ትምህርትን በዓለም ዙሪያ ለማዳረስ፣ መጻሕፍትን በየቋንቋው ለማሳተምና ወጣቶችን ወደ ሃይማኖት ለማቅረብ የተቋቋመ።',
    iconName: 'Globe',
    percentageAllocation: 15,
    annualBudgetETB: 45000000,
  },
  {
    id: 'g-5',
    titleEn: 'Emergency Famine, Flood & Disaster Relief',
    titleAm: 'የአደጋ መከላከልና የሰብአዊ እርዳታ ማዕከል (DICAC)',
    descriptionEn: 'Rapid response humanitarian food distribution, blankets, and housing reconstruction during natural and man-made emergencies.',
    descriptionAm: 'ድርቅ፣ ጎርፍና ሰው ሠራሽ አደጋዎች በሚከሰቱበት ወቅት ፈጣን የምግብና የሕክምና እርዳታ ለተጎዱ ወገኖች የሚያደርስ የሰብአዊ ፈንድ።',
    iconName: 'ShieldAlert',
    percentageAllocation: 15,
    annualBudgetETB: 45000000,
  },
];

/* ── Financial Transparency & Audited Reports ───────────────── */
export const TRANSPARENCY_STATS = {
  totalRaisedYearETB: 284500000,
  churchesSupported: 520,
  monasteriesAdopted: 42,
  scholarshipsGranted: 1850,
  emergencyAidRecipients: 145000,
  fiscalYear: '2025/2026 (፳፻፲፰ ዓ.ም)',
  auditFirm: 'Audit Services Corporation & Ernst & Young Global',
  auditReportUrl: '#',
  incomeSources: [
    { source: 'Parish Tithes & Sunday Collections (ዐሥራትና ምጽዋት)', percentage: 42, amountETB: 119490000 },
    { source: 'Diaspora Direct & Online Giving (የውጭ አገር ምዕመናን)', percentage: 28, amountETB: 79660000 },
    { source: 'Special Synod Campaigns & Endowments (ልዩ ዘመቻዎች)', percentage: 18, amountETB: 51210000 },
    { source: 'Monastic Agriculture & Book Enterprises (የልማት ገቢ)', percentage: 12, amountETB: 34140000 },
  ],
  expenditureBreakdown: [
    { sector: 'Parish & Monastery Direct Subsidies (አብያተ ክርስቲያናትና ገዳማት)', percentage: 38, amountETB: 108110000 },
    { sector: 'Theological Education & Seminars (ትምህርትና ኮሌጆች)', percentage: 22, amountETB: 62590000 },
    { sector: 'Clergy Healthcare, Welfare & Pensions (የካህናት ደህንነት)', percentage: 18, amountETB: 51210000 },
    { sector: 'Humanitarian & Disaster Relief (DICAC) (ሰብአዊ እርዳታ)', percentage: 14, amountETB: 39830000 },
    { sector: 'Administrative Audits, IT & Governance (አስተዳደራዊ ወጪ)', percentage: 8, amountETB: 22760000 },
  ],
  auditedReports: [
    { title: 'EOTC Comprehensive Annual Audit Report 2025/2026', size: '4.8 MB', date: 'July 2026', fileType: 'PDF' },
    { title: 'Lalibela World Heritage Restoration Financial Review', size: '2.1 MB', date: 'June 2026', fileType: 'PDF' },
    { title: 'DICAC Humanitarian Relief & Food Security Audit', size: '3.4 MB', date: 'May 2026', fileType: 'PDF' },
    { title: 'Global Dioceses Revenue & Remittance Compliance', size: '1.9 MB', date: 'March 2026', fileType: 'PDF' },
  ],
  oversightCouncil: [
    { name: 'His Grace Abune Abraham', title: 'Chairman of Holy Synod Audit Commission' },
    { name: 'Ato Berhanu Nega (CPA)', title: 'Lead Independent External Auditor' },
    { name: 'Dr. Woizero Aster Gebre', title: 'Legal & Fiscal Governance Advisor' },
  ],
};

/* ── Mock Logged-in Donor Account Data ──────────────────────── */
export const MOCK_DONOR_PROFILE = {
  name: 'Yohannes Wolde Mariam',
  baptismalName: 'Haile Sellassie (ኃይለ ሥላሴ)',
  email: 'yohannes.wm@gmail.com',
  phone: '+251 91 140 8822',
  memberParish: 'Holy Trinity Cathedral, Addis Ababa',
  memberSince: '2022',
  totalLifetimeETB: 48500,
  taxIdNumber: 'TIN-9948201',
  activePledgesCount: 2,
};

export const MOCK_DONOR_HISTORY: DonorHistoryItem[] = [
  {
    id: 'txn-101',
    date: 'Aug 14, 2026',
    designation: 'Lalibela Restoration Emergency Fund',
    designationAm: 'የላሊበላ አብያተ ክርስቲያናት ጥገና',
    amount: 5000,
    currency: 'ETB',
    paymentMethod: 'Telebirr',
    receiptNumber: 'REC-2026-0814-99',
    status: 'Completed',
    taxDeductible: true,
  },
  {
    id: 'txn-102',
    date: 'Aug 01, 2026',
    designation: 'Debre Damo Monastery Monthly Adoption',
    designationAm: 'ደብረ ዳሞ አቡነ አረጋዊ ገዳም ጉዲፈቻ',
    amount: 1500,
    currency: 'ETB',
    paymentMethod: 'CBE Birr',
    receiptNumber: 'REC-2026-0801-42',
    status: 'Recurring Active',
    taxDeductible: true,
  },
  {
    id: 'txn-103',
    date: 'Jul 15, 2026',
    designation: 'General Patriarchate Theological Fund',
    designationAm: 'የመንበረ ፓትርያርክ አጠቃላይ ፈንድ',
    amount: 2500,
    currency: 'ETB',
    paymentMethod: 'Visa Card (Ending 4012)',
    receiptNumber: 'REC-2026-0715-18',
    status: 'Completed',
    taxDeductible: true,
  },
  {
    id: 'txn-104',
    date: 'Jun 22, 2026',
    designation: 'Saint Yared Manuscripts Digitization',
    designationAm: 'የቅዱስ ያሬድ ዜማና ብራና ጥበቃ',
    amount: 3000,
    currency: 'ETB',
    paymentMethod: 'Telebirr',
    receiptNumber: 'REC-2026-0622-04',
    status: 'Completed',
    taxDeductible: true,
  },
];

export const MOCK_RECURRING_PLEDGES: RecurringPledge[] = [
  {
    id: 'plg-1',
    designation: 'Debre Damo Hermitage Monthly Sustenance',
    amount: 1500,
    currency: 'ETB',
    frequency: 'Monthly',
    nextBillingDate: 'Sept 01, 2026',
    paymentMethod: 'CBE Birr (Account *8822)',
    status: 'Active',
  },
  {
    id: 'plg-2',
    designation: 'Parish Tithe (Asrat) — Holy Trinity Cathedral',
    amount: 2000,
    currency: 'ETB',
    frequency: 'Monthly',
    nextBillingDate: 'Sept 05, 2026',
    paymentMethod: 'Telebirr Auto-Debit',
    status: 'Active',
  },
];

import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../components/layout/LanguageContext';
import {
  MOCK_COURSES,
  MOCK_WEBINARS,
  MOCK_CERTIFICATES,
  type Course,
  type Lesson,
  type UserCertificate,
} from '../data/mockAcademy';
import {
  GraduationCap, Play, CheckCircle, Award,
  Tv, HelpCircle, Download,
  ShieldCheck,
  ChevronRight, X, Search, Video,
  Church, Users, Globe, BookOpen, ArrowRight,
  Clock, BookMarked, Calendar, FileText,
  Library, Scroll, User, LogIn, UserPlus,
  HeartHandshake, Landmark, ArrowLeft
} from 'lucide-react';

export const AcademyView: React.FC = () => {
  const { language, activeView } = useLanguage();

  /* ── Active Academy Sub-section ── */
  type AcademySection = 'hub' | 'children' | 'youth' | 'gebi-gubaye' | 'adults' | 'clergy' | 'certificates' | 'webinars';
  const resolveSection = (view: string): { section: AcademySection; gebiYear?: 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' } => {
    if (view === 'academy/children') return { section: 'children' };
    if (view === 'academy/youth') return { section: 'youth' };
    if (view === 'academy/gebi' || view === 'academy/gebi-gubaye') return { section: 'gebi-gubaye' };
    if (view === 'academy/gebi-gubaye/year-1') return { section: 'gebi-gubaye', gebiYear: 'Year 1' };
    if (view === 'academy/gebi-gubaye/year-2') return { section: 'gebi-gubaye', gebiYear: 'Year 2' };
    if (view === 'academy/gebi-gubaye/year-3') return { section: 'gebi-gubaye', gebiYear: 'Year 3' };
    if (view === 'academy/gebi-gubaye/year-4') return { section: 'gebi-gubaye', gebiYear: 'Year 4' };
    if (view === 'academy/adults' || view === 'academy/adult') return { section: 'adults' };
    if (view === 'academy/clergy') return { section: 'clergy' };
    if (view === 'academy/certificates') return { section: 'certificates' };
    if (view === 'academy/webinars') return { section: 'webinars' };
    return { section: 'hub' };
  };

  const initialAcademy = resolveSection(activeView);
  const [currentSection, setCurrentSection] = useState<AcademySection>(initialAcademy.section);
  const [selectedGebiYear, setSelectedGebiYear] = useState<'All' | 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4'>(initialAcademy.gebiYear || 'All');
  const [prevActiveView, setPrevActiveView] = useState(activeView);

  if (prevActiveView !== activeView) {
    setPrevActiveView(activeView);
    const next = resolveSection(activeView);
    setCurrentSection(next.section);
    if (next.gebiYear) setSelectedGebiYear(next.gebiYear);
  }

  /* ── Course Player & Lesson Modal State ── */
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [showCertificateModal, setShowCertificateModal] = useState<UserCertificate | null>(null);
  const [showIntroModal, setShowIntroModal] = useState<boolean>(false);

  /* ── Search State ── */
  const [courseSearch, setCourseSearch] = useState('');

  /* ── Filtered Courses for Active Track ── */
  const trackCourses = useMemo(() => {
    return MOCK_COURSES.filter((c) => {
      // Track match
      if (currentSection === 'children' && c.trackId !== 'children') return false;
      if (currentSection === 'youth' && c.trackId !== 'youth') return false;
      if (currentSection === 'gebi-gubaye') {
        if (c.trackId !== 'gebi-gubaye') return false;
        if (selectedGebiYear !== 'All' && c.yearLevel !== selectedGebiYear) return false;
      }
      if (currentSection === 'adults' && c.trackId !== 'adults') return false;
      if (currentSection === 'clergy' && c.trackId !== 'clergy') return false;

      // Search match
      if (courseSearch) {
        const q = courseSearch.toLowerCase();
        const matches =
          c.titleEn.toLowerCase().includes(q) ||
          c.titleAm.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q) ||
          c.descriptionEn.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [currentSection, selectedGebiYear, courseSearch]);

  /* ── Open Course Player ── */
  const openCoursePlayer = (course: Course, lessonIndex: number = 0) => {
    setActiveCourse(course);
    setActiveLesson(course.lessons[lessonIndex] || course.lessons[0] || null);
    setQuizSelectedOption(null);
    setQuizSubmitted(false);
  };

  /* ── Handle Quiz Submission ── */
  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quizSelectedOption === null || !activeLesson) return;
    setQuizSubmitted(true);
    if (quizSelectedOption === activeLesson.quiz.correctIndex) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C8A84B', '#800020', '#006B3C', '#FFD700'],
      });
    }
  };

  /* ── Download Certificate Text Simulation ── */
  const handleDownloadCert = (cert: UserCertificate) => {
    const certText = `=====================================================
ETHIOPIAN ORTHODOX TEWAHEDO CHURCH
TEWAHEDO ACADEMY & MAHIBERE KIDUSAN
OFFICIAL CERTIFICATE OF THEOLOGICAL COMPLETION
=====================================================
Certificate Number: ${cert.certificateNumber}
This certifies that:
        ${cert.recipientName}
has successfully completed the prescribed curriculum for:
        ${cert.courseTitleEn}
        (${cert.courseTitleAm})
Track: ${cert.trackName}
Grade Achieved: ${cert.grade}
Date Issued: ${cert.issueDate} (${cert.issueDateAm})
Endorsed by: ${cert.endorsedBy}

"ጥበብን የሚወድድ አባቱን ደስ ያሰኛል" — ምሳሌ ፳፱ ፡ ፫
"Whoever loves wisdom brings joy to his father" (Proverbs 29:3)
=====================================================
Digitally signed & verified by Holy Synod Sunday School Dept.`;

    const blob = new Blob([certText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cert.certificateNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8 animate-fadeIn max-w-7xl">

      {/* ══ 1. ACADEMY HUB (HERO + CLEAN HUB SECTIONS) ══════════════ */}
      {currentSection === 'hub' && (
        <div className="space-y-8 animate-fadeIn">
          {/* ── HERO SECTION (MATCHING DESIGN MOCKUP EXACTLY) ── */}
          <section className="bg-gradient-to-r from-[#FAF6EE] via-[#F7F2E7] to-[#ECE1CE] rounded-[32px] sm:rounded-[36px] border border-[#EADBCA] shadow-sm relative overflow-hidden min-h-[480px] lg:min-h-[510px] flex items-center">
            {/* Subtle sacred radial watermark pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#C8A84B_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

            {/* Seamless edge-to-edge background image on the right with soft fade */}
            <div className="absolute inset-y-0 right-0 w-full lg:w-[54%] h-full pointer-events-none select-none overflow-hidden">
              <img
                src="/assets/images/academy_hero_bible.jpg"
                alt="Ethiopian Orthodox Scripture and Holy Cross"
                className="w-full h-full object-cover object-center scale-105"
              />
              {/* Wide gradient blend into background parchment on left and bottom */}
              <div className="absolute inset-y-0 left-0 w-32 sm:w-48 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/80 to-transparent hidden lg:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE] via-transparent to-transparent lg:hidden" />
            </div>

            {/* Content Left Column */}
            <div className="relative z-10 w-full lg:w-[56%] p-8 sm:p-12 lg:p-14 space-y-6">
              {/* Badge */}
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF4E8]/90 backdrop-blur-sm border border-[#DECCA4] text-[#855B09] text-[11px] font-bold tracking-wider uppercase shadow-2xs">
                  <GraduationCap className="w-3.5 h-3.5 text-[#C8A84B]" />
                  {language === 'am' ? 'ተዋሕዶ አካደሚ' : 'TEWAHEDO ACADEMY'}
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-[45px] font-black text-[#2C1D07] font-serif leading-[1.14] tracking-tight">
                {language === 'am' ? 'ትምህርተ ተዋሕዶ — ሥርዓታዊ የኦርቶዶክስ ትምህርት' : 'Structured Orthodox Theological Education'}
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-[#5D4C3A] leading-relaxed max-w-xl font-normal">
                {language === 'am'
                  ? 'እምነትዎን ያጽኑ። በዕውቀት ያድጉ። ቤተ ክርስቲያንንና ዓለምን ያገልግሉ።'
                  : 'Deepen your faith. Grow in knowledge. Serve the Church and the world.'}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#learning-paths"
                  className="bg-[#B9892B] hover:bg-[#A37722] text-white px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-sm hover:shadow-md transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{language === 'am' ? 'የትምህርት መስመሮችን ይመልከቱ' : 'Explore Learning Tracks'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowIntroModal(true)}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F3] text-[#2C1D07] border border-[#D5C7B3] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-2xs transition-all hover:border-[#C8A84B]"
                >
                  <Play className="w-3.5 h-3.5 fill-[#2C1D07] text-[#2C1D07]" />
                  <span>{language === 'am' ? 'መግቢያ ይመልከቱ' : 'Watch Introduction'}</span>
                </button>
              </div>

              {/* 4 Feature Pillars (Exact Clean Line-Icon Style from Mockup) */}
              <div className="pt-6 border-t border-[#E5DAC8] grid grid-cols-4 gap-2 sm:gap-4 items-start text-center">
                {/* Pillar 1 */}
                <div className="space-y-2 flex flex-col items-center">
                  <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-[#8A6324] stroke-[1.5]" />
                  <div className="text-[11px] sm:text-xs font-semibold text-[#2C1D07] leading-tight">
                    {language === 'am' ? 'ጥራት ያለው ትምህርት' : 'Quality Education'}
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="space-y-2 flex flex-col items-center border-l border-[#E5DAC8] pl-2 sm:pl-4">
                  <Church className="w-6 h-6 sm:w-7 sm:h-7 text-[#8A6324] stroke-[1.5]" />
                  <div className="text-[11px] sm:text-xs font-semibold text-[#2C1D07] leading-tight">
                    {language === 'am' ? 'በተዋሕዶ እምነት የጸና' : 'Rooted in Orthodox Faith'}
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="space-y-2 flex flex-col items-center border-l border-[#E5DAC8] pl-2 sm:pl-4">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 text-[#8A6324] stroke-[1.5]" />
                  <div className="text-[11px] sm:text-xs font-semibold text-[#2C1D07] leading-tight">
                    {language === 'am' ? 'ለሁሉም ትውልድ' : 'For All Generations'}
                  </div>
                </div>

                {/* Pillar 4 */}
                <div className="space-y-2 flex flex-col items-center border-l border-[#E5DAC8] pl-2 sm:pl-4">
                  <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-[#8A6324] stroke-[1.5]" />
                  <div className="text-[11px] sm:text-xs font-semibold text-[#2C1D07] leading-tight">
                    {language === 'am' ? 'በዓለም ዙሪያ ተደራሽ' : 'Accessible Worldwide'}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── FLOATING QUICK NAV BAR (OVERLAPPING PILL SHAPE MATCHING MOCKUP) ── */}
          <div className="-mt-6 sm:-mt-7 relative z-20 mx-2 sm:mx-6 bg-white rounded-3xl sm:rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.06)] border border-[#EDE4D5] py-4 sm:py-5 px-6 sm:px-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center">
              {/* Item 1 */}
              <div
                onClick={() => setCurrentSection('gebi-gubaye')}
                className="flex items-center gap-3.5 cursor-pointer group p-1 hover:bg-[#FAF8F3] rounded-2xl transition-all"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FCF8EE] border border-[#F2E5C8] flex items-center justify-center text-[#B8860B] shrink-0 group-hover:scale-105 transition-transform">
                  <BookOpen className="w-5 h-5 text-[#B8860B]" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#2C1D07] group-hover:text-[#B8860B] transition-colors">
                    {language === 'am' ? 'ንቁ ኮርሶች' : 'Active Courses'}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#827464]">8 Courses</div>
                </div>
              </div>

              {/* Item 2 */}
              <a
                href="#give"
                className="flex items-center gap-3.5 group p-1 hover:bg-[#FAF8F3] rounded-2xl transition-all border-l md:border-l border-[#EFE8DC] pl-3 sm:pl-5"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FCF8EE] border border-[#F2E5C8] flex items-center justify-center text-[#B8860B] shrink-0 group-hover:scale-105 transition-transform">
                  <Church className="w-5 h-5 text-[#B8860B]" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#2C1D07] group-hover:text-[#B8860B] transition-colors">
                    {language === 'am' ? 'ገዳማትን ይደግፉ' : 'Adopt a Monastery'}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#827464]">4 Monasteries</div>
                </div>
              </a>

              {/* Item 3 */}
              <a
                href="#give"
                className="flex items-center gap-3.5 group p-1 hover:bg-[#FAF8F3] rounded-2xl transition-all border-l md:border-l border-[#EFE8DC] pl-3 sm:pl-5"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FCF8EE] border border-[#F2E5C8] flex items-center justify-center text-[#B8860B] shrink-0 group-hover:scale-105 transition-transform">
                  <HeartHandshake className="w-5 h-5 text-[#B8860B]" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#2C1D07] group-hover:text-[#B8860B] transition-colors">
                    {language === 'am' ? 'ለአጥቢያ ይለግሱ' : 'Give to a Parish'}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#827464]">33+ Parishes</div>
                </div>
              </a>

              {/* Item 4 */}
              <div className="flex items-center justify-between border-l md:border-l border-[#EFE8DC] pl-3 sm:pl-5">
                <a
                  href="#give"
                  className="flex items-center gap-3.5 group p-1 hover:bg-[#FAF8F3] rounded-2xl transition-all flex-1"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FCF8EE] border border-[#F2E5C8] flex items-center justify-center text-[#B8860B] shrink-0 group-hover:scale-105 transition-transform">
                    <Landmark className="w-5 h-5 text-[#B8860B]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#2C1D07] group-hover:text-[#B8860B] transition-colors">
                      {language === 'am' ? 'የአጠቃላይ ቤተ ክርስቲያን ፈንድ' : 'General Church Fund'}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#827464]">5 Pillars</div>
                  </div>
                </a>
                <ChevronRight className="w-5 h-5 text-[#B8860B] shrink-0" />
              </div>
            </div>
          </div>

          {/* ── LEARNING PATHS (EXACTLY 4 CLEAN CARDS AS REQUESTED) ── */}
          <section id="learning-paths" className="space-y-5 pt-2">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#855B09] uppercase tracking-widest">
                  {language === 'am' ? 'የትምህርት መስመሮች' : 'LEARNING PATHS'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#2C1D07] font-serif">
                  {language === 'am' ? 'ለእርስዎ የሚስማማውን መስመር ይምረጡ' : 'Find the Path That Fits You'}
                </h2>
              </div>
              <button
                onClick={() => setCurrentSection('children')}
                className="text-xs font-bold text-[#855B09] hover:underline flex items-center gap-1 group"
              >
                <span>{language === 'am' ? 'ሁሉንም መስመሮች ይመልከቱ' : 'View all tracks'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Card 1: Children Track */}
              <div
                onClick={() => setCurrentSection('children')}
                className="bg-white rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF8F3]">
                    <img
                      src="/assets/images/academy_track_children.jpg"
                      alt="Children Track"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 pt-1 space-y-1">
                    <span className="inline-block text-[10px] font-bold text-[#B87333] bg-[#FBF3E8] px-2.5 py-0.5 rounded-md border border-[#F2DEBF]">
                      Ages 5–12
                    </span>
                    <h3 className="text-base font-bold text-[#2C1D07] font-serif group-hover:text-[#855B09] transition-colors">
                      {language === 'am' ? 'የሕፃናት ትምህርት' : 'Children Track'}
                    </h3>
                    <p className="text-xs text-[#6B7280]">6 Courses</p>
                  </div>
                </div>
                <div className="p-4 pt-0 flex justify-end">
                  <div className="w-7 h-7 rounded-full border border-[#D5C295] flex items-center justify-center text-[#855B09] group-hover:bg-[#C8A84B] group-hover:text-[#1A2C1C] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Card 2: Youth Track */}
              <div
                onClick={() => setCurrentSection('youth')}
                className="bg-white rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF8F3]">
                    <img
                      src="/assets/images/academy_track_youth.jpg"
                      alt="Youth Track"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 pt-1 space-y-1">
                    <span className="inline-block text-[10px] font-bold text-[#B87333] bg-[#FBF3E8] px-2.5 py-0.5 rounded-md border border-[#F2DEBF]">
                      Ages 13–18
                    </span>
                    <h3 className="text-base font-bold text-[#2C1D07] font-serif group-hover:text-[#855B09] transition-colors">
                      {language === 'am' ? 'የወጣቶች ትምህርት' : 'Youth Track'}
                    </h3>
                    <p className="text-xs text-[#6B7280]">8 Courses</p>
                  </div>
                </div>
                <div className="p-4 pt-0 flex justify-end">
                  <div className="w-7 h-7 rounded-full border border-[#D5C295] flex items-center justify-center text-[#855B09] group-hover:bg-[#C8A84B] group-hover:text-[#1A2C1C] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Card 3: University Track */}
              <div
                onClick={() => setCurrentSection('gebi-gubaye')}
                className="bg-white rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF8F3]">
                    <img
                      src="/assets/images/academy_track_university.jpg"
                      alt="University Track (Gebi Gubaye)"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 pt-1 space-y-1">
                    <span className="inline-block text-[10px] font-bold text-[#B87333] bg-[#FBF3E8] px-2.5 py-0.5 rounded-md border border-[#F2DEBF]">
                      Ages 18–25
                    </span>
                    <h3 className="text-base font-bold text-[#2C1D07] font-serif group-hover:text-[#855B09] transition-colors">
                      {language === 'am' ? 'ግቢ ጉባኤ (የከፍተኛ ትምህርት)' : 'University Track'}
                    </h3>
                    <p className="text-xs text-[#6B7280]">16 Courses</p>
                  </div>
                </div>
                <div className="p-4 pt-0 flex justify-end">
                  <div className="w-7 h-7 rounded-full border border-[#D5C295] flex items-center justify-center text-[#855B09] group-hover:bg-[#C8A84B] group-hover:text-[#1A2C1C] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Card 4: Ordained & Scholars */}
              <div
                onClick={() => setCurrentSection('clergy')}
                className="bg-white rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF8F3]">
                    <img
                      src="/assets/images/academy_track_clergy.jpg"
                      alt="Ordained & Scholars Track"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 pt-1 space-y-1">
                    <span className="inline-block text-[10px] font-bold text-[#B87333] bg-[#FBF3E8] px-2.5 py-0.5 rounded-md border border-[#F2DEBF]">
                      {language === 'am' ? 'ሊቃውንትና ካህናት' : 'Ordained & Scholars'}
                    </span>
                    <h3 className="text-base font-bold text-[#2C1D07] font-serif group-hover:text-[#855B09] transition-colors">
                      {language === 'am' ? 'የሊቃውንትና ካህናት ማሰልጠኛ' : 'Ordained & Scholars'}
                    </h3>
                    <p className="text-xs text-[#6B7280]">7 Courses</p>
                  </div>
                </div>
                <div className="p-4 pt-0 flex justify-end">
                  <div className="w-7 h-7 rounded-full border border-[#D5C295] flex items-center justify-center text-[#855B09] group-hover:bg-[#C8A84B] group-hover:text-[#1A2C1C] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── FEATURED PROGRAM & MESSAGE FROM THE CHURCH (INCREASED SIZE & PADDING) ── */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
            {/* Left Column (8 cols): Featured Program Spotlight */}
            <div className="lg:col-span-8 bg-gradient-to-r from-[#FAF6EE] via-[#F8F3E8] to-[#EFE4D2] rounded-[32px] sm:rounded-[36px] border border-[#E6DFD1] shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px] lg:min-h-[410px]">
              {/* Edge-to-edge Book & Mequteria Image on Right */}
              <div className="absolute inset-y-0 right-0 w-full md:w-[48%] h-full pointer-events-none select-none overflow-hidden">
                <img
                  src="/assets/images/academy_featured_book.jpg"
                  alt="Tewahedo Theological Holy Book and Mequteria"
                  className="w-full h-full object-cover object-center scale-105"
                />
                {/* Soft gradient blend into card background */}
                <div className="absolute inset-y-0 left-0 w-32 sm:w-44 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/80 to-transparent hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE] via-transparent to-transparent md:hidden" />
              </div>

              {/* Content on Left */}
              <div className="relative z-10 w-full md:w-[58%] p-8 sm:p-10 lg:p-12 space-y-5">
                <div>
                  <span className="inline-block px-3.5 py-1.5 rounded-md bg-[#E8F3EB] text-[#2D6A4F] font-bold text-[11px] uppercase tracking-wider border border-[#CFE7D6]">
                    FEATURED PROGRAM
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-2xl sm:text-3xl lg:text-[31px] font-black text-[#2C1D07] font-serif leading-[1.18]">
                    Tewahdo Christology: The One Nature of Christ
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#61503A] leading-relaxed max-w-md">
                    Understand the mystery of Incarnation: One Incarnate Nature of God the Word without confusion, change, division, or separation.
                  </p>
                </div>

                {/* Chips: Duration / Lessons / Certificate with vertical dividers */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-1 text-xs sm:text-[13px]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#FCF5E8] flex items-center justify-center text-[#B8860B] shrink-0 border border-[#F2E5C8]">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-[#8C7A65]">Duration</div>
                      <div className="font-bold text-[#2C1D07] text-xs sm:text-sm">4h 20m</div>
                    </div>
                  </div>

                  <div className="h-8 w-[1px] bg-[#E5DAC8] hidden sm:block" />

                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#FCF5E8] flex items-center justify-center text-[#B8860B] shrink-0 border border-[#F2E5C8]">
                      <BookMarked className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-[#8C7A65]">Lessons</div>
                      <div className="font-bold text-[#2C1D07] text-xs sm:text-sm">4 Lessons</div>
                    </div>
                  </div>

                  <div className="h-8 w-[1px] bg-[#E5DAC8] hidden sm:block" />

                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#EBF7EE] flex items-center justify-center text-[#2D6A4F] shrink-0 border border-[#CEEAD4]">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-[#8C7A65]">Certificate</div>
                      <div className="font-bold text-[#2D6A4F] text-xs sm:text-sm">Endorsed</div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    onClick={() => openCoursePlayer(MOCK_COURSES[2])}
                    className="bg-[#B9892B] hover:bg-[#A37722] text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm hover:shadow-md transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Start Learning</span>
                  </button>
                  <button
                    onClick={() => setCurrentSection('gebi-gubaye')}
                    className="px-6 py-3 rounded-xl bg-white border border-[#D5C7B3] hover:border-[#B9892B] text-[#2C1D07] text-xs sm:text-sm font-bold transition-all shadow-2xs"
                  >
                    View Syllabus
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column (4 cols): Message from the Church */}
            <div className="lg:col-span-4 bg-[#F4F8FA] rounded-[32px] sm:rounded-[36px] border border-[#DCE8F0] p-8 sm:p-10 lg:p-11 flex flex-col justify-between text-center relative shadow-sm min-h-[380px] lg:min-h-[410px]">
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B7398]">
                  MESSAGE FROM THE CHURCH
                </span>

                <div className="pt-3 px-2">
                  <span className="text-4xl text-[#96BFD7] font-serif inline-block leading-none select-none mr-1 -translate-y-1">“</span>
                  <span className="text-base sm:text-lg lg:text-[19px] font-normal text-[#173042] leading-relaxed">
                    Education is the <strong className="font-bold text-[#0D1F2D]">light</strong> that guides our faith and shapes the future of the Church.
                  </span>
                  <span className="text-4xl text-[#96BFD7] font-serif inline-block leading-none select-none ml-1 translate-y-1">”</span>
                </div>

                <div className="w-14 h-0.5 bg-[#BCD4E4] mx-auto my-4" />
              </div>

              {/* Patriarch Profile (Horizontal layout matching mockup) */}
              <div className="flex items-center justify-center gap-4 pt-3">
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden border border-[#C8A84B]/40 shadow-sm shrink-0 bg-white">
                  <img
                    src="/assets/images/patriarch_hero_altar.jpg"
                    alt="His Holiness Abune Mathias"
                    className="w-full h-full object-cover object-top scale-135"
                  />
                </div>
                <div className="text-left space-y-0.5">
                  <div className="text-xs text-[#5C6E7D]">His Holiness</div>
                  <div className="text-base sm:text-lg font-bold text-[#142633] font-serif leading-tight">
                    Abune Mathias
                  </div>
                  <div className="text-xs text-[#5C6E7D]">Patriarch of the EOTC</div>
                </div>
              </div>
            </div>
          </section>

          {/* ── UPCOMING LIVE WEBINAR BANNER ── */}
          <section className="bg-[#FAF3F2] rounded-2xl border border-[#F2DDD8] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#7B1E28] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Calendar className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#8A252E]">
                  UPCOMING LIVE WEBINAR
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#2C1D07]">
                  Defending Oriental Orthodox Christology in 2026
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#7A6B5A]">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#8A252E]" />
                    Friday, Aug 28, 2026
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#8A252E]" />
                    7:00 PM – 9:00 PM EAT
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0 self-start md:self-auto">
              <a
                href={MOCK_WEBINARS[0]?.zoomUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="bg-[#7B1E28] hover:bg-[#65151D] text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
              >
                <Video className="w-4 h-4" />
                <span>Join Webinar</span>
              </a>
            </div>
          </section>

          {/* ── EXPLORE RESOURCES (4 COMPACT CARDS) ── */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-black text-[#2C1D07] font-serif">
                {language === 'am' ? 'የትምህርት መርጃዎችን ይመልከቱ' : 'Explore Resources'}
              </h2>
              <a
                href="#resources"
                className="text-xs font-bold text-[#855B09] hover:underline flex items-center gap-1 group"
              >
                <span>{language === 'am' ? 'ሁሉንም መርጃዎች ይመልከቱ' : 'Browse all resources'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href="#resources"
                className="bg-white p-4 rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF5E8] border border-[#F0E2C1] flex items-center justify-center text-[#855B09] shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="w-5 h-5 text-[#855B09]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#2C1D07] group-hover:text-[#855B09] transition-colors">
                      Articles & Teachings
                    </div>
                    <div className="text-[11px] text-[#6B7280]">
                      In-depth theological papers and articles
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#855B09] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#resources"
                className="bg-white p-4 rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF5E8] border border-[#F0E2C1] flex items-center justify-center text-[#855B09] shrink-0 group-hover:scale-105 transition-transform">
                    <Library className="w-5 h-5 text-[#855B09]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#2C1D07] group-hover:text-[#855B09] transition-colors">
                      EOTC Library
                    </div>
                    <div className="text-[11px] text-[#6B7280]">
                      Books, manuscripts & reference materials
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#855B09] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#resources"
                className="bg-white p-4 rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF5E8] border border-[#F0E2C1] flex items-center justify-center text-[#855B09] shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-5 h-5 text-[#855B09]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#2C1D07] group-hover:text-[#855B09] transition-colors">
                      Study Guides
                    </div>
                    <div className="text-[11px] text-[#6B7280]">
                      Structured materials for every level
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#855B09] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#resources"
                className="bg-white p-4 rounded-2xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF5E8] border border-[#F0E2C1] flex items-center justify-center text-[#855B09] shrink-0 group-hover:scale-105 transition-transform">
                    <Scroll className="w-5 h-5 text-[#855B09]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#2C1D07] group-hover:text-[#855B09] transition-colors">
                      Church Documents
                    </div>
                    <div className="text-[11px] text-[#6B7280]">
                      Official teachings and faith resources
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#855B09] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </section>

          {/* ── CONTINUE YOUR LEARNING JOURNEY (BOTTOM BANNER) ── */}
          <section className="bg-[#12281D] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-[#234533]">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-48 opacity-10 pointer-events-none">
              <img
                src="/assets/images/eotc_cross_watermark.png"
                alt="Cross"
                className="w-full h-full object-contain filter invert"
              />
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-full border border-[#D5C295]/40 flex items-center justify-center text-[#C8A84B] shrink-0 bg-white/5">
                <User className="w-6 h-6 text-[#C8A84B]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-white font-serif">
                  Continue Your Learning Journey
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
                  Create an account to save your progress, earn certificates, and access personalized learning.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 relative z-10">
              <button
                onClick={() => alert('Account login system')}
                className="btn-gold px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Login</span>
              </button>
              <button
                onClick={() => alert('Account registration')}
                className="px-5 py-2.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-bold text-xs flex items-center gap-2 transition-all"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Create Account</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ══ 3. TRACK-SPECIFIC COURSE LISTINGS ══════════════════════ */}
      {currentSection !== 'hub' && currentSection !== 'certificates' && currentSection !== 'webinars' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Track Header & Filter Bar */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DFD1] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <button
                onClick={() => setCurrentSection('hub')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#855B09] hover:text-[#C8A84B] group transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>{language === 'am' ? 'ወደ አካደሚ ዋና ገጽ ተመለስ' : 'Back to Academy Hub'}</span>
              </button>
              <div>
                <span className="badge-gold text-[10px] uppercase font-bold">CURRICULUM TRACK</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2C1D07] font-serif">
                {currentSection === 'children' && 'Wetatoch (Children Ages 5–12)'}
                {currentSection === 'youth' && 'Timhirotoch (Youth Ages 13–18)'}
                {currentSection === 'gebi-gubaye' && 'Mahibere Kidusan Gebi Gubaye (University Fellowship)'}
                {currentSection === 'adults' && 'Yemistir Lij (Adults & Catechumens)'}
                {currentSection === 'clergy' && 'Clergy & Theological Scholars Track'}
              </h2>
              <p className="text-xs sm:text-sm text-[#6B7280]">
                {currentSection === 'children' && 'Interactive 81-book Bible stories, saint profiles, prayers, and Ge’ez alphabet songs.'}
                {currentSection === 'youth' && 'Dogmatic theology, 7 Sacraments, Tewahedo Christology, and Christian ethics.'}
                {currentSection === 'gebi-gubaye' && 'Full 4-Year university curriculum in dogma, scripture, canon law, and apologetics.'}
                {currentSection === 'adults' && 'Catechumen preparation for holy baptism, theology of icons, and marriage prep.'}
                {currentSection === 'clergy' && 'Advanced Ge’ez syntax, Zema chant modes, homiletics, and parish administration.'}
              </p>
            </div>

            {/* Gebi Gubaye Year Filter Tabs */}
            {currentSection === 'gebi-gubaye' && (
              <div className="flex flex-wrap gap-1.5 bg-[#FAF8F3] p-1.5 rounded-2xl border border-[#E6DFD1] shrink-0">
                {(['All', 'Year 1', 'Year 2', 'Year 3', 'Year 4'] as const).map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setSelectedGebiYear(yr)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedGebiYear === yr
                        ? 'bg-[#1A2C1C] text-[#C8A84B] shadow-sm'
                        : 'text-[#6B7280] hover:text-[#2C1D07]'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Box */}
          <div className="bg-white p-4 rounded-2xl border border-[#E6DFD1] shadow-sm">
            <div className="relative">
              <Search className="w-4 h-4 text-[#855B09] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search lessons and courses in this track..."
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-[#E6DFD1] text-xs sm:text-sm focus:outline-none focus:border-[#C8A84B] bg-[#FAF8F3]"
              />
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trackCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-3xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={course.thumbnail}
                    alt={course.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="badge-gold text-[9px] uppercase font-bold shadow-md">
                      {course.categoryEn}
                    </span>
                    {course.yearLevel && (
                      <span className="bg-white/90 text-[#1A2C1C] text-[9px] font-bold px-2 py-0.5 rounded-full">
                        {course.yearLevel}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h4 className="text-base font-bold font-geez">{course.titleAm}</h4>
                    <p className="text-xs text-stone-200">{course.titleEn}</p>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <p className="text-xs text-[#4A3B22] leading-relaxed line-clamp-2">
                      {course.descriptionEn}
                    </p>

                    <div className="bg-[#FAF8F3] p-3 rounded-2xl border border-[#E6DFD1] text-[11px] space-y-1 text-[#6B7280]">
                      <div><strong>Instructor:</strong> {course.instructor}</div>
                      <div><strong>Total Duration:</strong> {course.duration} ({course.totalLessons} Lessons)</div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E6DFD1] flex items-center justify-between gap-3">
                    <button
                      onClick={() => openCoursePlayer(course)}
                      className="w-full btn-gold py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{course.completedLessons > 0 ? 'Continue Learning' : 'Start Course'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ 4. MY CERTIFICATES VIEW ════════════════════════════════ */}
      {currentSection === 'certificates' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DFD1] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="badge-gold text-[10px] uppercase font-bold">OFFICIAL ACCREDITATION</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2C1D07] font-serif flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-[#855B09]" />
                <span>{language === 'am' ? 'የተረጋገጡ የትምህርት ምስክር ወረቀቶች' : 'My Verified Digital Certificates'}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#6B7280]">
                Official theological completion diplomas stamped and certified by the EOTC Sunday School Department and Mahibere Kidusan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MOCK_CERTIFICATES.map((cert) => (
              <div
                key={cert.id}
                className="bg-gradient-to-br from-[#FFF8E7] to-white p-8 rounded-3xl border-2 border-[#C8A84B] shadow-lg space-y-6 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8A84B]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-[#E6DFD1] pb-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-6 h-6 text-[#855B09]" />
                      <span className="font-bold text-xs text-[#855B09] uppercase tracking-wider">EOTC Certificate of Completion</span>
                    </div>
                    <span className="badge-gold text-[9px]">{cert.grade}</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#2C1D07] font-geez">{cert.courseTitleAm}</h3>
                    <p className="text-sm font-semibold text-[#855B09]">{cert.courseTitleEn}</p>
                    <p className="text-xs text-[#6B7280] mt-1">Track: {cert.trackName}</p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-[#E6DFD1] text-xs space-y-1">
                    <div><strong>Conferred To:</strong> {cert.recipientName}</div>
                    <div><strong>Certificate Number:</strong> <span className="font-mono text-[#855B09]">{cert.certificateNumber}</span></div>
                    <div><strong>Issue Date:</strong> {cert.issueDate} ({cert.issueDateAm})</div>
                    <div className="text-[11px] text-[#6B7280]"><strong>Endorsed By:</strong> {cert.endorsedBy}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6DFD1] flex gap-3">
                  <button
                    onClick={() => handleDownloadCert(cert)}
                    className="flex-1 btn-gold py-2.5 text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Official Certificate</span>
                  </button>
                  <button
                    onClick={() => setShowCertificateModal(cert)}
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD1] hover:border-[#C8A84B] text-xs font-bold text-[#2C1D07]"
                  >
                    Preview
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ 5. LIVE WEBINARS VIEW ══════════════════════════════════ */}
      {currentSection === 'webinars' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DFD1] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="badge-gold text-[10px] uppercase font-bold">LIVE THEOLOGICAL Q&A</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2C1D07] font-serif flex items-center gap-3">
                <Tv className="w-7 h-7 text-[#855B09]" />
                <span>{language === 'am' ? 'የቀጥታ ስርጭት ስብከቶችና የጥያቄና መልስ መድረኮች' : 'Scheduled Live Webinars & Clergy Q&A'}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#6B7280]">
                Join live interactive Zoom/YouTube streams with leading scholars, archbishops, and apologists of the Holy Synod.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_WEBINARS.map((web) => (
              <div
                key={web.id}
                className="bg-white rounded-3xl border border-[#E6DFD1] hover:border-[#C8A84B] shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
              >
                <div className="relative h-48 w-full">
                  <img src={web.image} alt={web.titleEn} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-600 text-white text-[9px] font-bold uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Tv className="w-3 h-3" /> LIVE STREAM
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h4 className="text-base font-bold font-geez">{web.titleAm}</h4>
                    <p className="text-xs text-stone-200">{web.titleEn}</p>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#E6DFD1] space-y-1.5 text-xs text-[#4A3B22]">
                    <div><strong>Speaker:</strong> {web.speaker}</div>
                    <div className="text-[11px] text-[#855B09]">{web.speakerTitle}</div>
                    <div className="text-[11px] text-[#6B7280]">📅 {web.dateGregorian} ({web.dateEthiopian})</div>
                    <div className="text-[11px] text-[#6B7280]">⏰ {web.time}</div>
                  </div>

                  <div className="pt-3 border-t border-[#E6DFD1] flex gap-2">
                    <a
                      href={web.zoomUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 btn-gold py-2.5 text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Video className="w-4 h-4" />
                      <span>Join Live Zoom Stream</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ 6. INTERACTIVE LESSON PLAYER & QUIZ MODAL ══════════════ */}
      {activeCourse && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCourse(null);
          }}
        >
          <div className="bg-white rounded-3xl max-w-4xl w-full border-2 border-[#C8A84B] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-scaleUp">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#1A2C1C] to-[#2C1D07] p-6 text-white flex items-center justify-between">
              <div>
                <span className="badge-gold text-[9px] uppercase font-bold">COURSE LESSON PLAYER</span>
                <h3 className="text-xl font-bold font-geez text-white">{activeCourse.titleAm}</h3>
                <p className="text-xs text-[#C8A84B]">{activeCourse.titleEn}</p>
              </div>
              <button
                onClick={() => setActiveCourse(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-[#4A3B22]">
              {/* Video Player Box */}
              {activeLesson && (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden bg-black aspect-video border border-[#E6DFD1]">
                    <video
                      controls
                      src={activeLesson.videoUrl}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center">
                      <h4 className="text-lg font-bold text-[#2C1D07] font-geez">{activeLesson.titleAm}</h4>
                      <span className="text-xs font-mono text-[#855B09]">{activeLesson.duration}</span>
                    </div>
                    <p className="text-xs text-[#855B09] font-medium">{activeLesson.titleEn}</p>
                    <p className="text-xs text-[#4A3B22] leading-relaxed mt-2 bg-[#FAF8F3] p-4 rounded-2xl border border-[#E6DFD1]">
                      {activeLesson.summaryEn}
                    </p>
                  </div>

                  {/* Interactive Lesson Quiz */}
                  {activeLesson.quiz && (
                    <div className="bg-gradient-to-br from-[#FFF8E7] to-[#FAF8F3] p-6 rounded-2xl border-2 border-[#C8A84B] space-y-4">
                      <div className="flex items-center gap-2">
                        <HelpCircle className="w-5 h-5 text-[#855B09]" />
                        <span className="font-bold text-xs uppercase tracking-wider text-[#855B09]">
                          Lesson Comprehension Assessment (የምዕራፉ ጥያቄ)
                        </span>
                      </div>

                      <div className="font-bold text-sm text-[#2C1D07]">
                        {activeLesson.quiz.question}
                      </div>

                      <form onSubmit={handleQuizSubmit} className="space-y-3">
                        <div className="space-y-2">
                          {activeLesson.quiz.options.map((opt, i) => (
                            <label
                              key={i}
                              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                                quizSelectedOption === i
                                  ? 'bg-[#1A2C1C] text-[#C8A84B] border-[#C8A84B] font-bold'
                                  : 'bg-white border-[#E6DFD1] text-[#2C1D07]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="quizOpt"
                                checked={quizSelectedOption === i}
                                onChange={() => setQuizSelectedOption(i)}
                                className="hidden"
                              />
                              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px] shrink-0 font-mono">
                                {String.fromCharCode(65 + i)}
                              </span>
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>

                        {quizSubmitted && (
                          <div className={`p-4 rounded-xl text-xs font-bold flex items-center gap-2 ${
                            quizSelectedOption === activeLesson.quiz.correctIndex
                              ? 'bg-green-100 text-green-800 border border-green-300'
                              : 'bg-red-100 text-red-800 border border-red-300'
                          }`}>
                            {quizSelectedOption === activeLesson.quiz.correctIndex ? (
                              <>
                                <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                                <span>Correct! {activeLesson.quiz.explanation}</span>
                              </>
                            ) : (
                              <>
                                <X className="w-4 h-4 text-red-600 shrink-0" />
                                <span>Incorrect. Try again! {activeLesson.quiz.explanation}</span>
                              </>
                            )}
                          </div>
                        )}

                        <button
                          type="submit"
                          className="btn-gold py-2.5 px-6 text-xs font-bold shadow-sm"
                        >
                          Submit Answer
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              )}

              {/* Lesson Playlist */}
              <div className="space-y-3 pt-4 border-t border-[#E6DFD1]">
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#855B09]">All Course Lessons</h4>
                <div className="space-y-2">
                  {activeCourse.lessons.map((lsn, idx) => (
                    <div
                      key={lsn.id}
                      onClick={() => {
                        setActiveLesson(lsn);
                        setQuizSelectedOption(null);
                        setQuizSubmitted(false);
                      }}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                        activeLesson?.id === lsn.id
                          ? 'bg-[#FFF8E7] border-[#C8A84B] font-bold text-[#855B09]'
                          : 'bg-[#FAF8F3] border-[#E6DFD1] text-[#2C1D07] hover:border-[#C8A84B]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold ${
                          activeLesson?.id === lsn.id ? 'bg-[#C8A84B] text-[#1A2C1C]' : 'bg-white text-[#6B7280] border border-[#E6DFD1]'
                        }`}>
                          {idx + 1}
                        </div>
                        <div>
                          <div className="font-geez">{lsn.titleAm}</div>
                          <div className="text-[11px] text-[#6B7280]">{lsn.titleEn}</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono">{lsn.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ 7. CERTIFICATE PREVIEW MODAL ═══════════════════════════ */}
      {showCertificateModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCertificateModal(null);
          }}
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full border-4 border-[#C8A84B] shadow-2xl p-8 space-y-6 text-center animate-scaleUp relative">
            <button
              onClick={() => setShowCertificateModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FAF8F3] hover:bg-[#E6DFD1] text-[#2C1D07] flex items-center justify-center font-bold"
            >
              ✕
            </button>

            <div className="space-y-2">
              <Award className="w-14 h-14 text-[#C8A84B] mx-auto" />
              <span className="badge-gold text-[10px] uppercase font-bold tracking-widest">
                HOLY SYNOD OF ETHIOPIA & MAHIBERE KIDUSAN
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2C1D07] font-geez">የምስክር ወረቀት (Certificate of Completion)</h2>
            </div>

            <div className="space-y-3 py-4 border-y border-[#E6DFD1]">
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">This is proudly awarded to</p>
              <div className="text-2xl font-black text-[#855B09] font-serif">{showCertificateModal.recipientName}</div>
              <p className="text-xs text-[#4A3B22]">for successfully mastering the curriculum of</p>
              <div className="text-lg font-bold text-[#2C1D07] font-geez">{showCertificateModal.courseTitleAm}</div>
              <div className="text-xs font-semibold text-[#855B09]">{showCertificateModal.courseTitleEn}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-left text-xs bg-[#FAF8F3] p-4 rounded-2xl border border-[#E6DFD1]">
              <div><strong>Certificate ID:</strong> {showCertificateModal.certificateNumber}</div>
              <div><strong>Final Grade:</strong> {showCertificateModal.grade}</div>
              <div><strong>Date Issued:</strong> {showCertificateModal.issueDate}</div>
              <div><strong>Endorsement:</strong> {showCertificateModal.endorsedBy}</div>
            </div>

            <button
              onClick={() => handleDownloadCert(showCertificateModal)}
              className="btn-gold w-full py-3 text-xs font-bold flex items-center justify-center gap-2 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Official Printable Diploma</span>
            </button>
          </div>
        </div>
      )}

      {/* ══ 8. INTRO VIDEO MODAL ═══════════════════════════════════ */}
      {showIntroModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIntroModal(false);
          }}
        >
          <div className="bg-[#1A1815] rounded-3xl max-w-3xl w-full border-2 border-[#C8A84B] shadow-2xl overflow-hidden animate-scaleUp relative text-white">
            <div className="p-4 sm:p-5 flex items-center justify-between border-b border-stone-800">
              <div className="flex items-center gap-2">
                <span className="badge-gold text-[9px] uppercase font-bold">INTRODUCTORY LECTURE</span>
                <h3 className="text-sm sm:text-base font-bold text-white font-geez">
                  {language === 'am' ? 'የተዋሕዶ አካደሚ መግቢያ' : 'Introduction to Tewahedo Academy'}
                </h3>
              </div>
              <button
                onClick={() => setShowIntroModal(false)}
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Tewahedo Academy Introduction"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-5 space-y-2 bg-[#141210]">
              <h4 className="text-sm font-bold text-[#C8A84B]">Preserving 2,000 Years of Sacred Heritage</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                Learn how the Ethiopian Orthodox Tewahedo Church curates world-class theological education across Sunday school, youth ministry, university campus fellowships (Gebi Gubaye), and ordained scholar formations.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

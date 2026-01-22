import { createContext, useContext, useState, ReactNode } from "react";

type Language = "ar" | "en" | "zh";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Header
    appTitle: "تعلم الصينية",
    appSubtitle: "رحلتك للغة الصينية",
    
    // Tabs
    home: "الرئيسية",
    lessons: "الدروس",
    progress: "التقدم",
    profile: "الحساب",
    
    // Progress Card
    currentLevel: "مستواك الحالي",
    beginner: "مبتدئ - A1",
    totalProgress: "التقدم الكلي",
    streak: "متتالية",
    days: "أيام",
    thisWeek: "هذا الأسبوع",
    points: "نقطة",
    
    // Daily Challenge
    dailyChallenge: "تحدي اليوم",
    challengeDesc: "أكمل 3 دروس واربح 50 نقطة!",
    new: "جديد",
    endsIn: "ينتهي خلال 6 ساعات",
    startNow: "ابدأ الآن",
    
    // Quick Actions
    quickActions: "إجراءات سريعة",
    dailyListening: "استماع يومي",
    minutes: "دقائق",
    review: "مراجعة",
    words: "كلمة",
    challenges: "التحديات",
    schedule: "جدولي",
    view: "عرض",
    
    // Lesson Categories
    categoriesTitle: "الفئات التعليمية",
    lesson: "درس",
    of: "من",
    
    // Categories
    basics: "الأحرف والأساسيات",
    pronunciation: "النطق والاستماع",
    conversation: "المحادثة اليومية",
    writing: "الكتابة والخط",
    grammar: "القواعد",
    food: "الطعام والمطاعم",
    business: "العمل والأعمال",
    travel: "السفر والسياحة",
    
    // Lessons View
    myLessons: "دروسي",
    continueJourney: "تابع رحلتك التعليمية",
    easy: "سهل",
    medium: "متوسط",
    hard: "صعب",
    continueLessonBtn: "متابعة الدرس",
    repeatLessonBtn: "إعادة الدرس",
    
    // Progress View
    myProgress: "تقدمي",
    trackAchievements: "تتبع إنجازاتك وتطورك",
    nextLevel: "التقدم إلى المستوى التالي",
    streakLabel: "سلسلة متتالية",
    lessonsCompleted: "دروس مكتملة",
    wordsMastered: "كلمات محفوظة",
    listeningHours: "ساعات استماع",
    weeklyActivity: "النشاط الأسبوعي",
    achievements: "الإنجازات",
    monthlyStats: "إحصائيات الشهر",
    activeDay: "يوم نشط",
    hoursPerDay: "ساعة/يوم",
    
    // Profile View
    settings: "الإعدادات",
    manageAccount: "إدارة حسابك",
    notifications: "الإشعارات",
    notificationSettings: "إعدادات التنبيهات",
    language: "اللغة",
    privacy: "الخصوصية",
    securitySettings: "إعدادات الأمان",
    helpSupport: "المساعدة والدعم",
    faq: "الأسئلة الشائعة",
    logout: "تسجيل الخروج",
    version: "الإصدار 1.0.0",
    premiumMember: "عضو مميز",
    latestAchievements: "آخر الإنجازات",
    learningStats: "إحصائيات التعلم",
    weeklyLearningTime: "وقت التعلم الأسبوعي",
    completionRate: "معدل الإكمال",
    pronunciationAccuracy: "دقة النطق",
    
    // AI Tutor
    aiTutor: "المعلم الذكي",
    askQuestion: "اسألني أي سؤال عن اللغة الصينية...",
    send: "إرسال",
  },
  en: {
    // Header
    appTitle: "Learn Chinese",
    appSubtitle: "Your Chinese Journey",
    
    // Tabs
    home: "Home",
    lessons: "Lessons",
    progress: "Progress",
    profile: "Profile",
    
    // Progress Card
    currentLevel: "Current Level",
    beginner: "Beginner - A1",
    totalProgress: "Total Progress",
    streak: "Streak",
    days: "Days",
    thisWeek: "This Week",
    points: "Points",
    
    // Daily Challenge
    dailyChallenge: "Daily Challenge",
    challengeDesc: "Complete 3 lessons and earn 50 points!",
    new: "New",
    endsIn: "Ends in 6 hours",
    startNow: "Start Now",
    
    // Quick Actions
    quickActions: "Quick Actions",
    dailyListening: "Daily Listening",
    minutes: "Minutes",
    review: "Review",
    words: "Words",
    challenges: "Challenges",
    schedule: "Schedule",
    view: "View",
    
    // Lesson Categories
    categoriesTitle: "Learning Categories",
    lesson: "Lesson",
    of: "of",
    
    // Categories
    basics: "Letters & Basics",
    pronunciation: "Pronunciation & Listening",
    conversation: "Daily Conversation",
    writing: "Writing & Calligraphy",
    grammar: "Grammar",
    food: "Food & Restaurants",
    business: "Work & Business",
    travel: "Travel & Tourism",
    
    // Lessons View
    myLessons: "My Lessons",
    continueJourney: "Continue your learning journey",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    continueLessonBtn: "Continue Lesson",
    repeatLessonBtn: "Repeat Lesson",
    
    // Progress View
    myProgress: "My Progress",
    trackAchievements: "Track your achievements and development",
    nextLevel: "Progress to Next Level",
    streakLabel: "Day Streak",
    lessonsCompleted: "Lessons Completed",
    wordsMastered: "Words Mastered",
    listeningHours: "Listening Hours",
    weeklyActivity: "Weekly Activity",
    achievements: "Achievements",
    monthlyStats: "Monthly Statistics",
    activeDay: "Active Day",
    hoursPerDay: "Hours/Day",
    
    // Profile View
    settings: "Settings",
    manageAccount: "Manage your account",
    notifications: "Notifications",
    notificationSettings: "Alert settings",
    language: "Language",
    privacy: "Privacy",
    securitySettings: "Security settings",
    helpSupport: "Help & Support",
    faq: "Frequently Asked Questions",
    logout: "Logout",
    version: "Version 1.0.0",
    premiumMember: "Premium Member",
    latestAchievements: "Latest Achievements",
    learningStats: "Learning Statistics",
    weeklyLearningTime: "Weekly Learning Time",
    completionRate: "Completion Rate",
    pronunciationAccuracy: "Pronunciation Accuracy",
    
    // AI Tutor
    aiTutor: "AI Tutor",
    askQuestion: "Ask me anything about Chinese...",
    send: "Send",
  },
  zh: {
    // Header
    appTitle: "学中文",
    appSubtitle: "您的中文学习之旅",
    
    // Tabs
    home: "主页",
    lessons: "课程",
    progress: "进度",
    profile: "个人",
    
    // Progress Card
    currentLevel: "当前等级",
    beginner: "初级 - A1",
    totalProgress: "总进度",
    streak: "连续",
    days: "天",
    thisWeek: "本周",
    points: "分",
    
    // Daily Challenge
    dailyChallenge: "每日挑战",
    challengeDesc: "完成3节课，获得50分！",
    new: "新",
    endsIn: "6小时后结束",
    startNow: "开始",
    
    // Quick Actions
    quickActions: "快速操作",
    dailyListening: "每日听力",
    minutes: "分钟",
    review: "复习",
    words: "词",
    challenges: "挑战",
    schedule: "日程",
    view: "查看",
    
    // Lesson Categories
    categoriesTitle: "学习分类",
    lesson: "课",
    of: "/",
    
    // Categories
    basics: "字母和基础",
    pronunciation: "发音和听力",
    conversation: "日常对话",
    writing: "写作和书法",
    grammar: "语法",
    food: "食物和餐厅",
    business: "工作和商业",
    travel: "旅游和观光",
    
    // Lessons View
    myLessons: "我的课程",
    continueJourney: "继续您的学习之旅",
    easy: "简单",
    medium: "中等",
    hard: "困难",
    continueLessonBtn: "继续课程",
    repeatLessonBtn: "重复课程",
    
    // Progress View
    myProgress: "我的进度",
    trackAchievements: "跟踪您的成就和发展",
    nextLevel: "升级进度",
    streakLabel: "连续天数",
    lessonsCompleted: "完成课程",
    wordsMastered: "掌握词汇",
    listeningHours: "听力小时",
    weeklyActivity: "每周活动",
    achievements: "成就",
    monthlyStats: "月度统计",
    activeDay: "活跃日",
    hoursPerDay: "小时/天",
    
    // Profile View
    settings: "设置",
    manageAccount: "管理您的账户",
    notifications: "通知",
    notificationSettings: "提醒设置",
    language: "语言",
    privacy: "隐私",
    securitySettings: "安全设置",
    helpSupport: "帮助与支持",
    faq: "常见问题",
    logout: "登出",
    version: "版本 1.0.0",
    premiumMember: "高级会员",
    latestAchievements: "最新成就",
    learningStats: "学习统计",
    weeklyLearningTime: "每周学习时间",
    completionRate: "完成率",
    pronunciationAccuracy: "发音准确度",
    
    // AI Tutor
    aiTutor: "AI导师",
    askQuestion: "问我关于中文的任何问题...",
    send: "发送",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    // Update document direction based on language
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

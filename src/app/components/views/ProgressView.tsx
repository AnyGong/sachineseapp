import { Card } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { 
  TrendingUp, 
  Award, 
  Target, 
  Calendar,
  BarChart3,
  Flame,
  Brain,
  Volume2,
  Sparkles
} from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export function ProgressView() {
  const { t } = useLanguage();

  const stats = [
    {
      icon: <Flame className="size-6" />,
      label: t("streakLabel"),
      value: `7 ${t("days")}`,
      color: "bg-gradient-to-br from-destructive to-orange-500",
      glowColor: "shadow-destructive/50",
    },
    {
      icon: <Target className="size-6" />,
      label: t("lessonsCompleted"),
      value: `28 ${t("lesson")}`,
      color: "bg-gradient-to-br from-primary to-emerald-600",
      glowColor: "shadow-primary/50",
    },
    {
      icon: <Brain className="size-6" />,
      label: t("wordsMastered"),
      value: `156 ${t("words")}`,
      color: "bg-gradient-to-br from-[#1e90ff] to-blue-600",
      glowColor: "shadow-blue-500/50",
    },
    {
      icon: <Volume2 className="size-6" />,
      label: t("listeningHours"),
      value: "12.5",
      color: "bg-gradient-to-br from-accent to-amber-500",
      glowColor: "shadow-accent/50",
    },
  ];

  const weeklyProgress = [
    { day: "السبت", progress: 45 },
    { day: "الأحد", progress: 80 },
    { day: "الإثنين", progress: 60 },
    { day: "الثلاثاء", progress: 90 },
    { day: "الأربعاء", progress: 70 },
    { day: "الخميس", progress: 100 },
    { day: "الجمعة", progress: 55 },
  ];

  const achievements = [
    {
      id: 1,
      title: "بداية قوية",
      description: "أكمل أول 5 دروس",
      icon: "🎯",
      unlocked: true,
    },
    {
      id: 2,
      title: "متعلم ملتزم",
      description: "حافظ على سلسلة 7 أيام",
      icon: "🔥",
      unlocked: true,
    },
    {
      id: 3,
      title: "خبير الكلمات",
      description: "احفظ 100 كلمة",
      icon: "📚",
      unlocked: true,
    },
    {
      id: 4,
      title: "نجم النطق",
      description: "احصل على تقييم ممتاز 10 مرات",
      icon: "⭐",
      unlocked: false,
    },
    {
      id: 5,
      title: "متحدث طلق",
      description: "أكمل 50 محادثة",
      icon: "💬",
      unlocked: false,
    },
    {
      id: 6,
      title: "بطل الأسبوع",
      description: "كن الأفضل هذا الأسبوع",
      icon: "🏆",
      unlocked: false,
    },
  ];

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-foreground">{t("myProgress")}</h1>
          <Sparkles className="size-6 text-accent fill-accent" />
        </div>
        <p className="text-muted-foreground mt-1">{t("trackAchievements")}</p>
      </div>

      {/* Overall Progress */}
      <Card className="p-6 bg-gradient-to-br from-primary via-primary to-emerald-600 text-primary-foreground relative overflow-hidden shadow-lg">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 opacity-10">
          <Sparkles className="size-32" />
        </div>
        <div className="absolute bottom-0 left-0 opacity-10">
          <Award className="size-28" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90 mb-1">{t("currentLevel")}</p>
              <h2 className="text-3xl font-bold">{t("beginner")}</h2>
            </div>
            <div className="size-16 rounded-full bg-accent flex items-center justify-center shadow-lg ring-4 ring-primary-foreground/20">
              <Award className="size-9 text-accent-foreground" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{t("nextLevel")}</span>
              <span className="font-bold">37%</span>
            </div>
            <div className="relative">
              <Progress value={37} className="h-3 bg-primary-foreground/20" />
              <div className="absolute -top-1 right-[37%] transform translate-x-1/2">
                <div className="size-5 bg-accent rounded-full border-2 border-primary-foreground shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4 active:scale-95 transition-transform cursor-pointer">
            <div className={`${stat.color} ${stat.glowColor} text-white w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-md`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Weekly Activity */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground flex items-center gap-2">
            <Calendar className="size-5 text-primary" />
            {t("weeklyActivity")}
          </h3>
        </div>
        <div className="space-y-3">
          {weeklyProgress.map((day, index) => (
            <div key={index}>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-foreground">{day.day}</span>
                <span className="text-muted-foreground font-semibold bg-muted px-2 py-0.5 rounded">{day.progress}%</span>
              </div>
              <div className="relative">
                <Progress value={day.progress} className="h-2" />
                {day.progress === 100 && (
                  <Sparkles className="absolute -top-1 left-[95%] size-4 text-accent fill-accent" />
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Achievements */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground flex items-center gap-2">
            <Award className="size-5 text-accent" />
            {t("achievements")}
          </h3>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center p-3 transition-transform cursor-pointer active:scale-95 ${
                achievement.unlocked
                  ? "bg-gradient-to-br from-accent/20 to-accent/10 border-accent shadow-lg"
                  : "bg-muted/50 border-muted opacity-50"
              }`}
            >
              <div className="text-3xl mb-2 relative">
                {achievement.icon}
                {achievement.unlocked && (
                  <div className="absolute -top-1 -right-1 size-3 bg-primary rounded-full border-2 border-card" />
                )}
              </div>
              <p className="text-xs text-center font-semibold text-foreground leading-tight">
                {achievement.title}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Monthly Stats */}
      <Card className="p-4 bg-gradient-to-br from-[#1e90ff]/10 to-[#1e90ff]/5 border-2 border-[#1e90ff]/20">
        <div className="flex items-center gap-3 mb-3">
          <div className="size-12 rounded-full bg-gradient-to-br from-[#1e90ff] to-blue-600 text-white flex items-center justify-center shadow-lg">
            <BarChart3 className="size-6" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">{t("monthlyStats")}</h3>
            <p className="text-sm text-muted-foreground">يناير 2026</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-3 border-t">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">145</p>
            <p className="text-xs text-muted-foreground">{t("points")}</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">21</p>
            <p className="text-xs text-muted-foreground">{t("activeDay")}</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">3.2</p>
            <p className="text-xs text-muted-foreground">{t("hoursPerDay")}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
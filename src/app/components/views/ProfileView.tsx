import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { 
  User, 
  Settings, 
  Bell, 
  Globe, 
  Shield, 
  HelpCircle,
  LogOut,
  ChevronLeft,
  Crown,
  Award,
  Sparkles
} from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export function ProfileView() {
  const { language, setLanguage, t } = useLanguage();

  const languages = [
    { code: "ar", label: "العربية", flag: "🇸🇦" },
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "zh", label: "中文", flag: "🇨🇳" },
  ];

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Profile Header */}
      <Card className="p-6 bg-gradient-to-br from-primary via-primary to-emerald-600 text-primary-foreground relative overflow-hidden shadow-lg">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 opacity-10">
          <Sparkles className="size-32" />
        </div>
        <div className="absolute bottom-0 left-0 opacity-10">
          <Crown className="size-24" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="size-20 rounded-full bg-accent flex items-center justify-center text-accent-foreground relative shadow-lg ring-4 ring-primary-foreground/20">
              <User className="size-10" />
              <div className="absolute -bottom-1 -end-1 size-8 rounded-full bg-gradient-to-br from-accent to-amber-500 border-4 border-primary flex items-center justify-center shadow-md">
                <Crown className="size-4 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-1">أحمد محمد</h2>
              <p className="text-sm opacity-90">ahmed.m@example.com</p>
              <Badge className="mt-2 bg-gradient-to-r from-accent to-amber-500 text-accent-foreground border-0 shadow-md">
                <Crown className="size-3 me-1" />
                {t("premiumMember")}
              </Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-primary-foreground/20">
            <div className="text-center">
              <p className="text-2xl font-bold">28</p>
              <p className="text-xs opacity-90">{t("lessons")}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">145</p>
              <p className="text-xs opacity-90">{t("points")}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">7</p>
              <p className="text-xs opacity-90">{t("days")}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="size-11 rounded-xl bg-gradient-to-br from-accent to-amber-500 text-white flex items-center justify-center shadow-md">
              <Bell className="size-5" />
            </div>
            <div>
              <p className="font-semibold text-foreground">{t("notifications")}</p>
              <p className="text-sm text-muted-foreground">{t("notificationSettings")}</p>
            </div>
          </div>
          <Badge className="bg-destructive text-destructive-foreground">3</Badge>
        </div>
      </Card>

      {/* Language Selector */}
      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="size-11 rounded-xl bg-gradient-to-br from-[#1e90ff] to-blue-600 text-white flex items-center justify-center shadow-md">
            <Globe className="size-5" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground">{t("language")}</p>
            <p className="text-sm text-muted-foreground">Select interface language</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as "ar" | "en" | "zh")}
              className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all active:scale-95 ${
                language === lang.code
                  ? "bg-primary/10 border-primary"
                  : "border-muted bg-muted/30"
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
              <span className={`text-xs font-semibold ${
                language === lang.code ? "text-primary" : "text-muted-foreground"
              }`}>
                {lang.label}
              </span>
            </button>
          ))}
        </div>
      </Card>

      {/* Achievements Preview */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-foreground flex items-center gap-2">
            <Award className="size-5 text-accent" />
            {t("latestAchievements")}
          </h3>
        </div>
        <div className="flex gap-3">
          {["🎯", "🔥", "📚"].map((emoji, index) => (
            <div
              key={index}
              className="size-16 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 border-2 border-accent flex items-center justify-center text-2xl active:scale-95 transition-transform cursor-pointer shadow-md relative"
            >
              {emoji}
              <div className="absolute -top-1 -right-1 size-3 bg-primary rounded-full border-2 border-card" />
            </div>
          ))}
          <div className="size-16 rounded-xl bg-gradient-to-br from-muted to-muted/50 border-2 border-dashed border-muted-foreground/30 flex items-center justify-center active:scale-95 transition-transform cursor-pointer">
            <span className="text-2xl text-muted-foreground">+3</span>
          </div>
        </div>
      </Card>

      {/* Learning Stats */}
      <Card className="p-4">
        <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
          <Sparkles className="size-5 text-primary" />
          {t("learningStats")}
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-foreground">{t("weeklyLearningTime")}</span>
              <span className="font-semibold text-primary">12.5</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-emerald-600 rounded-full shadow-sm" style={{ width: "75%" }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-foreground">{t("completionRate")}</span>
              <span className="font-semibold text-[#1e90ff]">85%</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#1e90ff] to-blue-600 rounded-full shadow-sm" style={{ width: "85%" }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-foreground">{t("pronunciationAccuracy")}</span>
              <span className="font-semibold text-accent">92%</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-accent to-amber-500 rounded-full shadow-sm" style={{ width: "92%" }} />
            </div>
          </div>
        </div>
      </Card>

      {/* Settings Menu */}
      <Card className="overflow-hidden shadow-md">
        <button className="w-full flex items-center gap-3 p-4 border-b active:bg-muted/50 transition-colors">
          <div className="size-11 rounded-xl bg-gradient-to-br from-primary to-emerald-600 text-white flex items-center justify-center shadow-md">
            <Settings className="size-5" />
          </div>
          <div className="flex-1 text-right">
            <p className="font-semibold text-foreground">{t("settings")}</p>
            <p className="text-sm text-muted-foreground">{t("manageAccount")}</p>
          </div>
          <ChevronLeft className="size-5 text-muted-foreground" />
        </button>
        
        <button className="w-full flex items-center gap-3 p-4 border-b active:bg-muted/50 transition-colors">
          <div className="size-11 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 text-white flex items-center justify-center shadow-md">
            <Shield className="size-5" />
          </div>
          <div className="flex-1 text-right">
            <p className="font-semibold text-foreground">{t("privacy")}</p>
            <p className="text-sm text-muted-foreground">{t("securitySettings")}</p>
          </div>
          <ChevronLeft className="size-5 text-muted-foreground" />
        </button>
        
        <button className="w-full flex items-center gap-3 p-4 active:bg-muted/50 transition-colors">
          <div className="size-11 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white flex items-center justify-center shadow-md">
            <HelpCircle className="size-5" />
          </div>
          <div className="flex-1 text-right">
            <p className="font-semibold text-foreground">{t("helpSupport")}</p>
            <p className="text-sm text-muted-foreground">{t("faq")}</p>
          </div>
          <ChevronLeft className="size-5 text-muted-foreground" />
        </button>
      </Card>

      {/* Logout Button */}
      <Button
        variant="outline"
        className="w-full text-destructive border-2 border-destructive active:scale-95 shadow-md font-semibold transition-transform"
      >
        <LogOut className="size-4 ms-2" />
        {t("logout")}
      </Button>

      {/* Version */}
      <p className="text-center text-sm text-muted-foreground">{t("version")}</p>
    </div>
  );
}
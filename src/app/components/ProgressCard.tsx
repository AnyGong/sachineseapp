import { Card } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { Award, Flame, TrendingUp, Sparkles } from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export function ProgressCard() {
  const { t } = useLanguage();

  return (
    <Card className="p-5 bg-gradient-to-br from-primary via-primary to-[#22923f] text-primary-foreground shadow-lg border-0 rounded-2xl relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 opacity-10">
        <Sparkles className="size-32" />
      </div>
      <div className="absolute bottom-0 left-0 opacity-10">
        <Sparkles className="size-24" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm opacity-90 mb-1 flex items-center gap-1">
              <Award className="size-4" />
              {t("currentLevel")}
            </p>
            <h2 className="text-2xl font-bold">{t("beginner")}</h2>
          </div>
          <div className="size-16 rounded-full bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-lg ring-4 ring-primary-foreground/20">
            <Award className="size-8 text-accent-foreground" />
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="opacity-90">{t("totalProgress")}</span>
            <span className="font-bold text-lg">37%</span>
          </div>
          <div className="relative">
            <Progress value={37} className="h-3 bg-primary-foreground/20" />
            <div className="absolute -top-1 right-[37%] transform translate-x-1/2">
              <div className="size-5 bg-accent rounded-full border-2 border-primary-foreground shadow-lg" />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 bg-primary-foreground/15 rounded-xl p-3 backdrop-blur-sm border border-primary-foreground/20">
            <div className="size-10 bg-gradient-to-br from-destructive to-orange-500 rounded-lg flex items-center justify-center shadow-md">
              <Flame className="size-5 text-white" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-base">7 {t("days")}</div>
              <div className="opacity-90">{t("streak")}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-primary-foreground/15 rounded-xl p-3 backdrop-blur-sm border border-primary-foreground/20">
            <div className="size-10 bg-gradient-to-br from-accent to-yellow-500 rounded-lg flex items-center justify-center shadow-md">
              <TrendingUp className="size-5 text-accent-foreground" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-base">145 {t("points")}</div>
              <div className="opacity-90">{t("thisWeek")}</div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
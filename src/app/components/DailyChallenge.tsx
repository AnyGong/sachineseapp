import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Star, Clock, ArrowLeft, Sparkles, Target } from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export function DailyChallenge() {
  const { t } = useLanguage();

  return (
    <div className="px-4 mb-6">
      <Card className="p-5 bg-gradient-to-br from-accent/30 via-accent/20 to-accent/10 border-2 border-accent/40 shadow-md rounded-2xl relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 opacity-10">
          <Target className="size-32 text-accent" />
        </div>
        <div className="absolute bottom-0 left-0 opacity-5">
          <Sparkles className="size-40 text-accent" />
        </div>

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="size-8 bg-gradient-to-br from-accent to-amber-500 rounded-lg flex items-center justify-center shadow-md">
                  <Star className="size-5 text-white fill-white" />
                </div>
                <h3 className="font-bold text-foreground text-lg">{t("dailyChallenge")}</h3>
              </div>
              <p className="text-sm text-foreground/80 mt-1">{t("challengeDesc")}</p>
            </div>
            <Badge className="bg-primary text-primary-foreground shadow-sm shrink-0">
              {t("new")}
            </Badge>
          </div>

          <div className="flex items-center gap-2 mb-4 text-sm bg-card/60 rounded-lg p-2 backdrop-blur-sm">
            <div className="size-6 bg-destructive/20 rounded flex items-center justify-center">
              <Clock className="size-4 text-destructive" />
            </div>
            <span className="text-muted-foreground font-medium">{t("endsIn")}</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 bg-card/60 rounded-full h-3 shadow-inner relative overflow-hidden">
              <div className="bg-gradient-to-r from-accent to-amber-500 h-3 rounded-full shadow-sm relative" style={{ width: "33%" }}>
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
            <span className="text-sm font-bold text-foreground bg-accent/20 px-2 py-1 rounded-lg">1/3</span>
          </div>

          <Button className="w-full bg-gradient-to-r from-primary to-emerald-600 active:scale-95 shadow-lg rounded-xl font-bold text-base transition-transform">
            {t("startNow")}
            <ArrowLeft className="size-5 ms-2" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
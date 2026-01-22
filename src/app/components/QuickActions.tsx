import { Card } from "@/app/components/ui/card";
import { Headphones, BookText, Trophy, Calendar, Zap } from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export function QuickActions() {
  const { t } = useLanguage();

  const actions = [
    {
      id: 1,
      icon: <Headphones className="size-6" />,
      title: t("dailyListening"),
      subtitle: `5 ${t("minutes")}`,
      color: "bg-gradient-to-br from-primary to-emerald-600",
      glowColor: "shadow-primary/50",
    },
    {
      id: 2,
      icon: <BookText className="size-6" />,
      title: t("review"),
      subtitle: `12 ${t("words")}`,
      color: "bg-gradient-to-br from-[#1e90ff] to-blue-600",
      glowColor: "shadow-blue-500/50",
    },
    {
      id: 3,
      icon: <Trophy className="size-6" />,
      title: t("challenges"),
      subtitle: t("new"),
      color: "bg-gradient-to-br from-accent to-amber-500",
      glowColor: "shadow-accent/50",
      badge: true,
    },
    {
      id: 4,
      icon: <Calendar className="size-6" />,
      title: t("schedule"),
      subtitle: t("view"),
      color: "bg-gradient-to-br from-purple-500 to-purple-700",
      glowColor: "shadow-purple-500/50",
    },
  ];

  return (
    <div className="px-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-muted-foreground">{t("quickActions")}</h3>
        <Zap className="size-4 text-accent fill-accent" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {actions.map((action) => (
          <Card
            key={action.id}
            className="p-3 flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform border-0 shadow-sm relative"
          >
            {action.badge && (
              <div className="absolute -top-1 -right-1 size-3 bg-destructive rounded-full border-2 border-card animate-pulse" />
            )}
            <div className={`${action.color} ${action.glowColor} text-white p-2.5 rounded-xl shadow-lg`}>
              {action.icon}
            </div>
            <div className="text-center">
              <p className="text-xs font-bold text-foreground leading-tight">{action.title}</p>
              <p className="text-[10px] text-muted-foreground">{action.subtitle}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
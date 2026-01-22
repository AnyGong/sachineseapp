import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Progress } from "@/app/components/ui/progress";
import { 
  BookOpen, 
  Volume2, 
  MessageCircle, 
  PenTool, 
  Languages,
  Utensils,
  Briefcase,
  Plane,
  GraduationCap,
  Sparkles
} from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

interface LessonCategory {
  id: number;
  titleKey: string;
  titleChinese: string;
  icon: React.ReactNode;
  lessons: number;
  completed: number;
  color: string;
  glowColor: string;
  isNew?: boolean;
}

export function LessonCategories() {
  const { t } = useLanguage();

  const categories: LessonCategory[] = [
    {
      id: 1,
      titleKey: "basics",
      titleChinese: "字母和基础",
      icon: <BookOpen className="size-6" />,
      lessons: 24,
      completed: 12,
      color: "bg-gradient-to-br from-primary to-emerald-600",
      glowColor: "shadow-primary/50",
    },
    {
      id: 2,
      titleKey: "pronunciation",
      titleChinese: "发音和听力",
      icon: <Volume2 className="size-6" />,
      lessons: 18,
      completed: 8,
      color: "bg-gradient-to-br from-accent to-amber-500",
      glowColor: "shadow-accent/50",
    },
    {
      id: 3,
      titleKey: "conversation",
      titleChinese: "日常对话",
      icon: <MessageCircle className="size-6" />,
      lessons: 30,
      completed: 5,
      color: "bg-gradient-to-br from-[#1e90ff] to-blue-600",
      glowColor: "shadow-blue-500/50",
      isNew: true,
    },
    {
      id: 4,
      titleKey: "writing",
      titleChinese: "写作和书法",
      icon: <PenTool className="size-6" />,
      lessons: 20,
      completed: 0,
      color: "bg-gradient-to-br from-purple-500 to-purple-700",
      glowColor: "shadow-purple-500/50",
    },
    {
      id: 5,
      titleKey: "grammar",
      titleChinese: "语法",
      icon: <Languages className="size-6" />,
      lessons: 15,
      completed: 3,
      color: "bg-gradient-to-br from-pink-500 to-rose-600",
      glowColor: "shadow-pink-500/50",
    },
    {
      id: 6,
      titleKey: "food",
      titleChinese: "食物和餐厅",
      icon: <Utensils className="size-6" />,
      lessons: 12,
      completed: 0,
      color: "bg-gradient-to-br from-orange-500 to-red-600",
      glowColor: "shadow-orange-500/50",
    },
    {
      id: 7,
      titleKey: "business",
      titleChinese: "工作和商业",
      icon: <Briefcase className="size-6" />,
      lessons: 16,
      completed: 0,
      color: "bg-gradient-to-br from-slate-600 to-slate-800",
      glowColor: "shadow-slate-500/50",
    },
    {
      id: 8,
      titleKey: "travel",
      titleChinese: "旅游和观光",
      icon: <Plane className="size-6" />,
      lessons: 14,
      completed: 0,
      color: "bg-gradient-to-br from-cyan-500 to-teal-600",
      glowColor: "shadow-cyan-500/50",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4 px-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-foreground">{t("categoriesTitle")}</h2>
          <Sparkles className="size-5 text-accent fill-accent" />
        </div>
        <GraduationCap className="size-6 text-primary" />
      </div>
      
      <div className="grid gap-3 px-4">
        {categories.map((category) => {
          const progress = (category.completed / category.lessons) * 100;
          
          return (
            <Card 
              key={category.id}
              className="p-4 active:scale-[0.98] transition-transform cursor-pointer border-0 shadow-sm relative overflow-hidden"
            >
              {/* Subtle background decoration */}
              {category.completed > 0 && (
                <div className="absolute top-0 right-0 opacity-5">
                  <Sparkles className="size-24 text-primary" />
                </div>
              )}

              <div className="flex items-start gap-3 relative z-10">
                <div className={`${category.color} ${category.glowColor} text-white p-3 rounded-xl shrink-0 shadow-lg`}>
                  {category.icon}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground">{t(category.titleKey)}</h3>
                      <p className="text-sm text-muted-foreground">{category.titleChinese}</p>
                    </div>
                    {category.isNew && (
                      <Badge className="bg-gradient-to-r from-primary to-emerald-600 text-primary-foreground shrink-0 shadow-sm animate-pulse">
                        {t("new")}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {category.completed} {t("of")} {category.lessons} {t("lesson")}
                      </span>
                      <span className="font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                        {Math.round(progress)}%
                      </span>
                    </div>
                    <div className="relative">
                      <Progress value={progress} className="h-2" />
                      {progress > 0 && (
                        <div 
                          className="absolute -top-0.5 h-3 w-3 bg-primary rounded-full shadow-md"
                          style={{ left: `${progress}%`, transform: 'translateX(-50%)' }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
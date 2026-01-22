import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Play, Lock, CheckCircle2, Clock, Star, Sparkles } from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

interface Lesson {
  id: number;
  title: string;
  titleChinese: string;
  duration: string;
  difficulty: string;
  status: "completed" | "current" | "locked";
  stars: number;
  category: string;
}

export function LessonsView() {
  const { t } = useLanguage();

  const lessons: Lesson[] = [
    {
      id: 1,
      title: "التحيات الأساسية",
      titleChinese: "基本问候",
      duration: "8 دقائق",
      difficulty: "سهل",
      status: "completed",
      stars: 3,
      category: "أساسيات",
    },
    {
      id: 2,
      title: "التعريف بالنفس",
      titleChinese: "自我介绍",
      duration: "10 دقائق",
      difficulty: "سهل",
      status: "completed",
      stars: 2,
      category: "أساسيات",
    },
    {
      id: 3,
      title: "الأرقام من 1-10",
      titleChinese: "数字 1-10",
      duration: "12 دقائق",
      difficulty: "سهل",
      status: "current",
      stars: 0,
      category: "أساسيات",
    },
    {
      id: 4,
      title: "أيام الأسبوع",
      titleChinese: "星期",
      duration: "9 دقائق",
      difficulty: "سهل",
      status: "locked",
      stars: 0,
      category: "أساسيات",
    },
    {
      id: 5,
      title: "طلب الطعام",
      titleChinese: "点餐",
      duration: "15 دقائق",
      difficulty: "متوسط",
      status: "locked",
      stars: 0,
      category: "محادثة",
    },
    {
      id: 6,
      title: "في المطعم",
      titleChinese: "在餐厅",
      duration: "18 دقائق",
      difficulty: "متوسط",
      status: "locked",
      stars: 0,
      category: "محادثة",
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "سهل":
        return "bg-primary/10 text-primary";
      case "متوسط":
        return "bg-[#1e90ff]/10 text-[#1e90ff]";
      case "صعب":
        return "bg-destructive/10 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="px-4 py-6">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-foreground">{t("myLessons")}</h1>
          <Sparkles className="size-6 text-accent fill-accent" />
        </div>
        <p className="text-muted-foreground mt-1">{t("continueJourney")}</p>
      </div>

      <div className="space-y-4">
        {lessons.map((lesson) => (
          <Card
            key={lesson.id}
            className={`p-4 transition-transform relative overflow-hidden ${
              lesson.status === "locked"
                ? "opacity-60"
                : "cursor-pointer active:scale-[0.98]"
            }`}
          >
            {/* Decorative element for completed lessons */}
            {lesson.status === "completed" && (
              <div className="absolute top-0 right-0 opacity-5">
                <CheckCircle2 className="size-20 text-primary" />
              </div>
            )}

            <div className="flex items-start gap-4 relative z-10">
              {/* Icon/Status */}
              <div
                className={`size-14 rounded-full flex items-center justify-center shrink-0 shadow-lg ${
                  lesson.status === "completed"
                    ? "bg-gradient-to-br from-primary to-emerald-600"
                    : lesson.status === "current"
                    ? "bg-gradient-to-br from-[#1e90ff] to-blue-600"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {lesson.status === "completed" ? (
                  <CheckCircle2 className="size-7 text-white" />
                ) : lesson.status === "locked" ? (
                  <Lock className="size-6" />
                ) : (
                  <Play className="size-6 text-white" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-bold text-foreground">{lesson.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {lesson.titleChinese}
                    </p>
                  </div>
                  {lesson.status === "completed" && (
                    <div className="flex items-center gap-1">
                      {[...Array(3)].map((_, i) => (
                        <Star
                          key={i}
                          className={`size-4 ${
                            i < lesson.stars
                              ? "fill-accent text-accent"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground bg-muted/50 px-2 py-1 rounded-lg">
                    <Clock className="size-4" />
                    <span>{lesson.duration}</span>
                  </div>
                  <Badge className={getDifficultyColor(lesson.difficulty)}>
                    {lesson.difficulty}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {lesson.category}
                  </Badge>
                </div>

                {lesson.status !== "locked" && (
                  <Button
                    className={`w-full shadow-md transition-transform active:scale-95 ${
                      lesson.status === "current"
                        ? "bg-gradient-to-r from-primary to-emerald-600"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {lesson.status === "current" ? t("continueLessonBtn") : t("repeatLessonBtn")}
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
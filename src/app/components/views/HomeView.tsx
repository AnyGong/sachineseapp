import { ProgressCard } from "@/app/components/ProgressCard";
import { QuickActions } from "@/app/components/QuickActions";
import { DailyChallenge } from "@/app/components/DailyChallenge";
import { LessonCategories } from "@/app/components/LessonCategories";

export function HomeView() {
  return (
    <div className="space-y-6 pt-6">
      {/* Progress Overview */}
      <div className="px-4">
        <ProgressCard />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Daily Challenge */}
      <DailyChallenge />

      {/* Lesson Categories */}
      <div className="mb-6">
        <LessonCategories />
      </div>
    </div>
  );
}
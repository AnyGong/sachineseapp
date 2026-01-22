import { Home, BookOpen, BarChart3, User } from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { t } = useLanguage();

  const navItems = [
    { id: "home", icon: Home, label: t("home") },
    { id: "lessons", icon: BookOpen, label: t("lessons") },
    { id: "progress", icon: BarChart3, label: t("progress") },
    { id: "profile", icon: User, label: t("profile") },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t-2 shadow-2xl z-40">
      <div className="flex items-center justify-around px-2 py-3 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center gap-1.5 py-2 px-5 rounded-2xl transition-all active:scale-95 ${
                isActive
                  ? "bg-[#1e90ff] text-white scale-105 shadow-lg"
                  : "text-[#9ca3af]"
              }`}
            >
              <Icon className="size-6" />
              <span className="text-xs font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
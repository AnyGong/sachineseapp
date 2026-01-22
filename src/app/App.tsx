import { useState, useEffect } from "react";
import { LanguageProvider } from "@/app/contexts/LanguageContext";
import { HomeView } from "@/app/components/views/HomeView";
import { LessonsView } from "@/app/components/views/LessonsView";
import { ProgressView } from "@/app/components/views/ProgressView";
import { ProfileView } from "@/app/components/views/ProfileView";
import { AITutor } from "@/app/components/AITutor";
import { BottomNav } from "@/app/components/BottomNav";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    // Set RTL direction for Arabic by default
    document.documentElement.dir = "rtl";
    document.documentElement.lang = "ar";
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeView />;
      case "lessons":
        return <LessonsView />;
      case "progress":
        return <ProgressView />;
      case "profile":
        return <ProfileView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background pb-20">
        <main className="max-w-md mx-auto">
          {renderContent()}

          {/* Bottom spacing for nav */}
          <div className="h-4" />
        </main>

        {/* AI Tutor Floating Button & Chat */}
        <AITutor />

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </LanguageProvider>
  );
}
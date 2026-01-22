import { Home, Settings, User, ChevronRight, Search } from "lucide-react";
import { Card } from "@/app/components/ui/card";

interface NavigationDemoProps {
  isRTL: boolean;
}

export function NavigationDemo({ isRTL }: NavigationDemoProps) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        {isRTL ? "التنقل والأيقونات" : "Navigation & Icons"}
      </h2>
      
      {/* Breadcrumb */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">
            {isRTL ? "الرئيسية" : "Home"}
          </span>
          <ChevronRight className="size-4 text-muted-foreground" />
          <span className="text-muted-foreground">
            {isRTL ? "المنتجات" : "Products"}
          </span>
          <ChevronRight className="size-4 text-muted-foreground" />
          <span>{isRTL ? "التفاصيل" : "Details"}</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="space-y-2">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-accent">
          <Home className="size-5" />
          <span>{isRTL ? "الصفحة الرئيسية" : "Home"}</span>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
          <User className="size-5" />
          <span>{isRTL ? "الملف الشخصي" : "Profile"}</span>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
          <Settings className="size-5" />
          <span>{isRTL ? "الإعدادات" : "Settings"}</span>
        </div>
      </nav>

      {/* Search Bar */}
      <div className="mt-6 relative">
        <Search className="absolute top-1/2 -translate-y-1/2 start-3 size-4 text-muted-foreground" />
        <input
          type="text"
          placeholder={isRTL ? "بحث..." : "Search..."}
          className="w-full ps-10 pe-4 py-2 rounded-lg border bg-background"
        />
      </div>
    </Card>
  );
}

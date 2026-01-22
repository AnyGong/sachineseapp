import { Languages } from "lucide-react";
import { Button } from "@/app/components/ui/button";

interface RTLHeaderProps {
  isRTL: boolean;
  onToggle: () => void;
}

export function RTLHeader({ isRTL, onToggle }: RTLHeaderProps) {
  return (
    <header className="border-b bg-background p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Languages className="size-6" />
          <h1 className="text-2xl font-semibold">
            {isRTL ? "عرض المرآة RTL" : "RTL Mirroring Demo"}
          </h1>
        </div>
        <Button onClick={onToggle} variant="outline">
          {isRTL ? "التبديل إلى LTR" : "Switch to RTL"}
        </Button>
      </div>
    </header>
  );
}

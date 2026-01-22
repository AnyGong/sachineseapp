import { Card } from "@/app/components/ui/card";
import { CheckCircle2, Circle, Clock } from "lucide-react";

interface TimelineDemoProps {
  isRTL: boolean;
}

export function TimelineDemo({ isRTL }: TimelineDemoProps) {
  const timelineItems = [
    {
      id: 1,
      title: isRTL ? "الطلب مؤكد" : "Order Confirmed",
      time: isRTL ? "٢:٣٠ م" : "2:30 PM",
      status: "completed",
    },
    {
      id: 2,
      title: isRTL ? "قيد المعالجة" : "Processing",
      time: isRTL ? "٣:١٥ م" : "3:15 PM",
      status: "completed",
    },
    {
      id: 3,
      title: isRTL ? "جاهز للشحن" : "Ready to Ship",
      time: isRTL ? "٤:٠٠ م" : "4:00 PM",
      status: "current",
    },
    {
      id: 4,
      title: isRTL ? "تم التسليم" : "Delivered",
      time: isRTL ? "قريباً" : "Soon",
      status: "pending",
    },
  ];

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-6">
        {isRTL ? "تتبع الطلب" : "Order Timeline"}
      </h2>

      <div className="space-y-6">
        {timelineItems.map((item, index) => (
          <div key={item.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`size-8 rounded-full flex items-center justify-center ${
                  item.status === "completed"
                    ? "bg-green-500 text-white"
                    : item.status === "current"
                    ? "bg-blue-500 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {item.status === "completed" ? (
                  <CheckCircle2 className="size-5" />
                ) : item.status === "current" ? (
                  <Clock className="size-5" />
                ) : (
                  <Circle className="size-5" />
                )}
              </div>
              {index < timelineItems.length - 1 && (
                <div
                  className={`w-0.5 h-12 ${
                    item.status === "completed" ? "bg-green-500" : "bg-muted"
                  }`}
                />
              )}
            </div>

            <div className="flex-1 pb-8">
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

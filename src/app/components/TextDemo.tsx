import { Card } from "@/app/components/ui/card";
import { Separator } from "@/app/components/ui/separator";

interface TextDemoProps {
  isRTL: boolean;
}

export function TextDemo({ isRTL }: TextDemoProps) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        {isRTL ? "تنسيق النص" : "Text Formatting"}
      </h2>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold mb-2">
            {isRTL ? "فقرة نموذجية" : "Sample Paragraph"}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {isRTL
              ? "هذا نص تجريبي لعرض كيفية ظهور الفقرات في اللغة العربية. يجب أن يتم محاذاة النص تلقائياً إلى الجهة اليمنى عند استخدام اللغة العربية، وهذا يشمل جميع عناصر النص في الصفحة."
              : "This is a sample paragraph to demonstrate how text appears in left-to-right languages. The text should be automatically aligned to the left when using English, and this includes all text elements on the page."}
          </p>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-2">
            {isRTL ? "قائمة مرتبة" : "Ordered List"}
          </h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>{isRTL ? "العنصر الأول" : "First item"}</li>
            <li>{isRTL ? "العنصر الثاني" : "Second item"}</li>
            <li>{isRTL ? "العنصر الثالث" : "Third item"}</li>
          </ol>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-2">
            {isRTL ? "قائمة نقطية" : "Bullet List"}
          </h3>
          <ul className="list-disc list-inside space-y-1">
            <li>{isRTL ? "محاذاة تلقائية" : "Automatic alignment"}</li>
            <li>{isRTL ? "انعكاس الأيقونات" : "Icon mirroring"}</li>
            <li>{isRTL ? "تخطيط مرن" : "Flexible layout"}</li>
          </ul>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-2">
            {isRTL ? "اقتباس" : "Blockquote"}
          </h3>
          <blockquote className="border-s-4 border-primary ps-4 italic text-muted-foreground">
            {isRTL
              ? "التصميم الجيد هو الذي يتكيف مع جميع اللغات والثقافات."
              : "Good design adapts to all languages and cultures."}
          </blockquote>
        </div>
      </div>
    </Card>
  );
}

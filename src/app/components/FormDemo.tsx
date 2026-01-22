import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Switch } from "@/app/components/ui/switch";

interface FormDemoProps {
  isRTL: boolean;
}

export function FormDemo({ isRTL }: FormDemoProps) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        {isRTL ? "نموذج التسجيل" : "Registration Form"}
      </h2>
      
      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">
            {isRTL ? "الاسم الكامل" : "Full Name"}
          </Label>
          <Input
            id="name"
            placeholder={isRTL ? "أدخل اسمك" : "Enter your name"}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            {isRTL ? "البريد الإلكتروني" : "Email Address"}
          </Label>
          <Input
            id="email"
            type="email"
            placeholder={isRTL ? "example@email.com" : "example@email.com"}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">
            {isRTL ? "رقم الهاتف" : "Phone Number"}
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder={isRTL ? "+966 50 123 4567" : "+1 (555) 123-4567"}
          />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox id="terms" />
          <Label htmlFor="terms" className="font-normal">
            {isRTL
              ? "أوافق على الشروط والأحكام"
              : "I agree to the terms and conditions"}
          </Label>
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="notifications">
            {isRTL ? "إشعارات البريد الإلكتروني" : "Email Notifications"}
          </Label>
          <Switch id="notifications" />
        </div>

        <Button className="w-full">
          {isRTL ? "إرسال" : "Submit"}
        </Button>
      </form>
    </Card>
  );
}

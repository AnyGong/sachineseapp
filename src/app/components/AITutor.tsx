import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Card } from "@/app/components/ui/card";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";
import { useLanguage } from "@/app/contexts/LanguageContext";

export function AITutor() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    { 
      role: "assistant", 
      content: "مرحباً! أنا معلمك الذكي. كيف يمكنني مساعدتك اليوم في تعلم اللغة الصينية؟ 👋" 
    },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { role: "user", content: message }]);
      // Simulate AI response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { 
            role: "assistant", 
            content: "شكراً على سؤالك! سأساعدك بكل سرور. هذه نسخة تجريبية من المعلم الذكي. 🤖" 
          },
        ]);
      }, 1000);
      setMessage("");
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 left-4 size-14 rounded-full bg-gradient-to-br from-[#1e90ff] to-blue-600 active:scale-90 shadow-xl z-50 p-0 transition-transform"
        >
          <div className="relative">
            <Bot className="size-6 text-white" />
            <div className="absolute -top-1 -right-1">
              <Sparkles className="size-4 text-accent fill-accent animate-pulse" />
            </div>
          </div>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 left-4 right-4 max-w-md mx-auto h-[32rem] flex flex-col z-50 shadow-2xl border-2 border-[#1e90ff]/30">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-[#1e90ff] to-blue-600 text-white rounded-t-lg">
            <div className="flex items-center gap-2">
              <div className="size-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Bot className="size-6" />
              </div>
              <div>
                <h3 className="font-bold">{t("aiTutor")}</h3>
                <p className="text-xs opacity-90">Online</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-white active:bg-white/20"
            >
              <X className="size-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-white to-gray-50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="size-8 bg-gradient-to-br from-[#1e90ff] to-blue-600 rounded-full flex items-center justify-center shrink-0 shadow-md">
                    <Bot className="size-5 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] p-3 rounded-2xl shadow-sm ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-primary to-emerald-600 text-primary-foreground rounded-br-sm"
                      : "bg-white border border-gray-200 text-foreground rounded-bl-sm"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
                {msg.role === "user" && (
                  <div className="size-8 bg-gradient-to-br from-primary to-emerald-600 rounded-full flex items-center justify-center shrink-0 shadow-md">
                    <User className="size-5 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-card">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder={t("askQuestion")}
                className="flex-1 rounded-xl border-2 focus:border-[#1e90ff]"
              />
              <Button
                onClick={handleSend}
                className="bg-gradient-to-br from-[#1e90ff] to-blue-600 active:scale-90 shadow-md rounded-xl px-4 transition-transform"
              >
                <Send className="size-5" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
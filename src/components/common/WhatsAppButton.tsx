import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  variant?: "floating" | "inline";
  message?: string;
  label?: string;
  className?: string;
}

export default function WhatsAppButton({
  variant = "inline",
  message,
  label = "Chat on WhatsApp",
  className,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppLink(message);

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        onClick={() => trackEvent("whatsapp_clicked")}
        className={cn(
          "fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-cardHover transition-transform hover:scale-105 sm:h-auto sm:w-auto sm:gap-2 sm:rounded-full sm:px-5 sm:py-3",
          className
        )}
      >
        <MessageCircle className="h-6 w-6 sm:h-5 sm:w-5" />
        <span className="hidden sm:inline text-sm font-semibold">{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_clicked")}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-green-600 px-6 h-12 text-sm font-semibold text-green-700 transition-colors hover:bg-green-600 hover:text-white",
        className
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </a>
  );
}

function trackEvent(name: string) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", name);
  }
}

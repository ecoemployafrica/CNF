import { whatsappChatUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/social-icons";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappChatUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-whatsapp p-4 text-whatsapp-foreground shadow-lg shadow-ink/25 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-whatsapp md:bottom-8 md:right-8 md:px-5 md:py-3.5"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-semibold md:inline">Chat with us</span>
    </a>
  );
}

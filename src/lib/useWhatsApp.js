import { useToast } from "../context/ToastContext.jsx";
import {
  INSTAGRAM_URL,
  TIKTOK_URL,
  WHATSAPP_EMPTY_MESSAGE,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from "../data/wisataData.js";
import { isSafeUrl } from "./security.js";

export function useWhatsApp() {
  const { showToast } = useToast();

  return (message) => {
    const url = buildWhatsAppUrl(message, WHATSAPP_NUMBER);
    if (url && isSafeUrl(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
      return true;
    }
    showToast(WHATSAPP_EMPTY_MESSAGE, {
      links: [
        { label: "Instagram", href: INSTAGRAM_URL },
        { label: "TikTok", href: TIKTOK_URL },
      ],
    });
    return false;
  };
}

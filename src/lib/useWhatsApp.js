import { useToast } from "../context/ToastContext.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import {
  INSTAGRAM_URL,
  TIKTOK_URL,
  WHATSAPP_EMPTY_MESSAGE,
  buildWhatsAppUrl,
} from "../data/wisataData.js";
import { isSafeUrl } from "./security.js";

export function useWhatsApp() {
  const { showToast } = useToast();
  const { settings } = useSiteData();

  return (message) => {
    const url = buildWhatsAppUrl(message, settings?.whatsappNumber ?? "");
    if (url && isSafeUrl(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
      return true;
    }
    showToast(WHATSAPP_EMPTY_MESSAGE, {
      links: [
        { label: "Instagram", href: settings?.instagramUrl || INSTAGRAM_URL },
        { label: "TikTok", href: settings?.tiktokUrl || TIKTOK_URL },
      ],
    });
    return false;
  };
}

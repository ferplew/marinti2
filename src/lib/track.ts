declare global {
  interface Window {
    fbq?: (event: string, name: string, params?: Record<string, string>) => void;
  }
}

/** Dispara evento do Meta Pixel se o script já tiver carregado. */
export const track = (event: "Contact" | "Lead", contentName: string) => {
  if (typeof window.fbq === "function") {
    window.fbq("track", event, { content_name: contentName });
  }
};

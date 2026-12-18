import { ContactInfo } from "./ContactInfo";

export function Footer() {
  return (
    <footer className="site-footer flex flex-col gap-3 border-t border-(--border) px-(--page-gutter) py-4">
      <ContactInfo idPrefix="footer-contact" />
      <p className="text-xs text-(--fg-muted)">© 2026 Ding Ren Tuan. All rights reserved.</p>
    </footer>
  );
}

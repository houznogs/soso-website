import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants/site";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-orange-100 bg-white">
      <Container className="py-6">
        <div className="flex flex-col gap-2 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-gray-500">{SITE_CONFIG.playfulTagline}</p>
        </div>
      </Container>
    </footer>
  );
}

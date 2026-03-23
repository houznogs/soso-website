import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";

interface PageSectionProps {
  children: ReactNode;
  className?: string;
}

export function PageSection({ children, className }: PageSectionProps) {
  return (
    <section className={`py-12 md:py-16 ${className ?? ""}`}>
      <Container>{children}</Container>
    </section>
  );
}

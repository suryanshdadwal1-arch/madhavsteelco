import { SharedFooter } from "./SharedFooter";

export function HomeFooter({ logoSrc, backgroundSrc }: { logoSrc?: string; backgroundSrc?: string }) {
  return <SharedFooter logoSrc={logoSrc} backgroundSrc={backgroundSrc} />;
}

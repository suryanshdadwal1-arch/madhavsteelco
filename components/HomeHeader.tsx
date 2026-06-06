import { SiteHeader } from "./SiteHeader";

export function HomeHeader({ logoSrc }: { logoSrc?: string }) {
  return <SiteHeader logoSrc={logoSrc} logoClassName="h-9 w-auto origin-left scale-[1.14]" />;
}

import { HomeFooter } from "@/components/HomeFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function PeoplePage() {
  return (
    <>
      <SiteHeader />
      <main className="route-placeholder">
        <section>
          <p>People</p>
          <h1>People</h1>
          <p>Content pending approved People build.</p>
        </section>
      </main>
      <HomeFooter logoSrc="/assets/home/madhav-logo.png" backgroundSrc="/assets/home/power-lines-01.png" />
    </>
  );
}

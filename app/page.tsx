import { Hero } from "@/components/hero"
import { PodiumSection } from "@/components/podium-section"
import { ConstructorsSection } from "@/components/constructors-section"
import { DriversSection } from "@/components/drivers-section"
import { SiteFooter } from "@/components/site-footer"
import { F1Chatbot } from "@/components/f1-chatbot"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <PodiumSection />
      <ConstructorsSection />
      <DriversSection />
      <SiteFooter />
      <F1Chatbot />
    </main>
  )
}

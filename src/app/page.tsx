import Image from "next/image"
import { BRAND_LOGO_DIMENSIONS, ARTWORK_DIMENSIONS, SOCIAL_LINKS } from "@/constants"
import TrackPreview from "@/components/campaign/TrackPreview"
import InvestmentForm from "@/components/campaign/InvestmentForm"
import MerchDisplay from "@/components/campaign/MerchDisplay"
import SocialLinks from "@/components/ui/SocialLinks"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-900 to-black">
      <div className="container mx-auto px-4 max-w-7xl py-12">
        {/* Hero Section */}
        <section className="text-center space-y-8"> {/* Reduced space-y */}
          {/* Genie KG Logo */}
          <div className="mb-4"> {/* Added specific margin */}
            <Image 
              src="/images/logo.png"
              alt="Genie KG"
              width={BRAND_LOGO_DIMENSIONS.width * 2.5}
              height={BRAND_LOGO_DIMENSIONS.height * 2.5}
              className="mx-auto transform hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>

          {/* 1st Installment Image */}
          <div className="relative max-w-3xl mx-auto mb-12"> {/* Increased max-width and added margin */}
            <Image
              src="/images/1st-installment.png"
              alt="1st Installment"
              width={ARTWORK_DIMENSIONS.width * 2.5}
              height={ARTWORK_DIMENSIONS.height * 2.5}
              className="rounded-2xl shadow-2xl transform hover:scale-[1.02] 
                         transition-all duration-300 hover:shadow-red-500/20"
              priority
            />
          </div>

          {/* Live Streaming Section */}
          <div className="relative w-full mx-auto">
            <div className="rounded-2xl shadow-2xl bg-black/60 p-16 text-center"> {/* Increased padding */}
              <h3 className="text-5xl font-bold text-white">Live Streaming</h3>
              <p className="text-gray-300 mt-6 text-xl">Join us for live sessions and exclusive content.</p>
            </div>
          </div>

     


          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r 
                         from-white to-gray-300 bg-clip-text text-transparent">
              SCARFACE REPUBLIC
            </h1>
            <h2 className="text-xl font-medium text-gray-300">
              CROWD FUNDING / EARLY RELEASE
            </h2>
          </div>
        </section>

        {/* Interactive Sections with refined spacing */}
        <div className="space-y-16">
          <TrackPreview />
          <InvestmentForm />
          <MerchDisplay />
        </div>

        {/* Refined Footer */}
        <footer className="mt-24 pt-12 border-t border-white/10">
          <SocialLinks />
        </footer>
      </div>
    </main>
  )
}
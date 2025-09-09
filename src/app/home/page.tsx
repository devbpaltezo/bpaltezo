import About from "@/components/about/page"
import Banner from "@/components/banner/page"
import Carousel from "@/components/carousel/page"
import Contact from "@/components/contact/page"

export default function Page() {
  return (
    <div className="font-sans min-h-screen bg-navyblue-300">
      
      <Banner title="Bryan Paulo Altezo" />
      
      <div className="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <div className="" style={{width: '100%'}}>
          <About />
        </div>
        <div style={{width: '100%'}}>
          <Carousel />
        </div>
      </div>

      <Contact />

    </div>
  )
}
'use-client'

import './style.css'

export default function About() {
  return (
    <div className="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
      <section>
        <h4 className="font-semibold font-sans text-3xl">About Me 👴🏼</h4>
        <div className="mt-10 text-xl">
          <p>I am a fullstack software developer with 5 years of professional experience. 
            I have built many applications across all platforms throughout my software development
            journey, from basic inventory systems to e-commerce mobile applications and many more. </p>
        </div>
        <br></br>
      </section>
    </div>
  )
}
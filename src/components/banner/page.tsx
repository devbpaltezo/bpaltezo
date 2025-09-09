'use-client'

import { Button } from 'flowbite-react'

import './style.css'

export default function Banner({title}: {title: string}) {
  return (
    <div>
      <section className="border-radius-2 text-white p-20 pt-30 bg-gradient-to-r from-gray-900 to-gray-400 wave">
        <div className="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
          <img className="mx-auto block h-48 rounded-full sm:mx-0 sm:shrink-0" src="/profile.jpg" alt="" />
          <div className="space-y-2x text-center sm:text-left">
            <div className="space-y-0.5x">
              <br></br>
              <p className="text-4xl font-semibold text-white font-sans">Bryan Paulo Altezo</p>
              <br></br>
              <p className="text-xl text-gray-900 mt-3 font-semibold">Software Developer</p>
            </div>
            <br></br>
            {/* <button className="text-medium text-gray-900 p-5 font-mono font-semibold px-1 py-0.5 btn btn-primary">
              Get In Touch 👋🏻
            </button> */}
            <Button>Get In Touch 👋🏻</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
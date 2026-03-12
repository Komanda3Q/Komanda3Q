import React from 'react'
import groun from './assets/groun.png'
import graund from "./assets/graund.png"
import main from "./assets/main.png"
import footer from "./assets/footer.png"
import $$$ from "./assets/main$.png"

const Hamidulloh = () => {
  return (
    <div>
      <div>
        <div className='flex m-0 ml-50 mt-20'>
            <div>
                <img src= {groun} alt="" className='w-[456px] h-[424px]' />
            </div>
            <div>
              <h1 className="font-['Roboto'] font-normal text-[36px] leading-[39px] tracking-normal">Discover a Supportive <br /> Community</h1>
              <p>We’ve built a private online community where you can talk <br /> about your conditions, and discover relevant health <br /> information through our forums and resources. Together, <br /> we’ll thrive.</p>
            </div>
        </div>
        <img src={graund} alt="" className='mt-8 text-center ml-150' />
        <div className='flex gap-10'>
            <div className='mt-15'>
              <h1 className="font-['Roboto'] font-normal text-[36px] leading-[39px] tracking-normal ml-20 mt-8">Mental Health on Your Terms</h1>
              <p className='ml-20 '>We’ve all got our problems. Superbloom is the best place to select an emotional <br /> wellness plan that works for your time and budget from our offerings <br /> of group workshops,  Super Circle cohorts, and 1-1 therapy <br /> all guided by compassionate and experienced therapists.</p>
            </div>
            <div className='mt-5 '>
              <img src={main} alt=""  className='w-[456px] h-[424px]'/>
            </div>
        </div>
         <img src={graund} alt="" className='mt-8 text-center ml-150' />
         <div className='flex m-0 ml-45 mt-20 gap-10'>
            <div className=''>
                <img src= { footer} alt="" className='w-[506px] h-[424px]' />
            </div>
            <div>
              <h1 className="font-['Roboto'] font-normal text-[36px] leading-[39px] tracking-normal mt-10">Educational Resources for <br /> Mind-Body Support</h1>
              <p>Our content is created by wellness experts and community members <br /> who have gone through physical and mental health challenges of their own. <br /> Explore our Journal and join our workshops for guidance on movement, <br /> nutrition and mindfulness. Because emotional wellbeing is so much more than mental!</p>
            </div>
        </div>
        <img src={$$$} alt="" className='mt-20 ml-158' />
      </div>
    </div>
  )
}

export default Hamidulloh

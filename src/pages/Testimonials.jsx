import React from "react";

const Testimonials = () => {
  return (
    <div className="w-full bg-[#F6EBDD]">

      {/* title */}
      <div className="w-full text-center pt-[60px]">
        <h1 className="text-[32px] text-[#0B3D2E] font-semibold">
          Testimonials
        </h1>
      </div>

      {/* cards */}
      <div className="flex justify-center gap-[80px] mt-[60px] pb-[80px]">

        {/* card 1 */}
        <div className="w-[240px] h-[260px] bg-[#6F8F85] text-white p-[25px]">
          <p className="text-[14px] leading-[20px]">
            I've had my fair share of undiagnosed/under-treated health issues
            including depression over the years and it can be a lonely journey,
            often without support - the world needs Superbloom!
          </p>

          <p className="text-[12px] mt-[20px]">Amanda • 34yrs</p>

          <p className="text-[11px]">
            Concerned about her postpartum depression challenges.
          </p>
        </div>

        {/* card 2 */}
        <div className="w-[240px] h-[260px] bg-[#6F8F85] text-white p-[25px]">
          <p className="text-[14px] leading-[20px]">
            As a woman of color recovering from the allopathic medical world
            with wellbeing, integration, and thriving can be so challenging to
            uncover and maintain, I need my community and sisterhood more than
            ever.
          </p>

          <p className="text-[12px] mt-[20px]">Palomi S • 32yrs</p>

          <p className="text-[11px]">
            Concerned about the lack of empowerment in healthcare.
          </p>
        </div>

        {/* card 3 */}
        <div className="w-[240px] h-[260px] bg-[#6F8F85] text-white p-[25px]">
          <p className="text-[14px] leading-[20px]">
            I made a Superbloom account to check out the platform and was so
            inspired by the honest conversations and advice women were sharing
            with each other.
          </p>

          <p className="text-[12px] mt-[20px]">Emma • 21yrs</p>

          <p className="text-[11px]">
            Concerned about her migraines and mental health.
          </p>
        </div>

      </div>

      {/* bottom section */}
      <div className="w-full bg-[#5A243A] text-white text-center pt-[80px] pb-[80px]">

        <p className="text-[18px] leading-[28px] w-[650px] m-auto">
          At Superbloom, we know that none of our members share the same health
          journey. No two stories are the same, and no two bodies are either.
          That’s why we believe in building a platform that empowers you to take
          control of your mental health to feel your best self – today and every
          day.
        </p>

        <button className="w-[180px] h-[36px] bg-white text-[#0B3D2E] text-[12px] font-semibold rounded-[20px] mt-[30px]">
          GO TO OUR FORUM
        </button>

      </div>
      {/* footer */}
<div className="w-full bg-[#E5E5E5] h-[120px] flex items-center justify-between">

  {/* left */}
  <div className="w-[300px] pl-[60px]">
    <p className="text-[12px] text-[#00402F]">@superbloom.health</p>

    <p className="text-[10px] text-[#00402F] leading-[14px] mt-[12px]">
      If you're experiencing a clinical emergency and need immediate
      help, call 911 or go to the nearest emergency room.
    </p>
  </div>

  {/* center */}
  <div className="text-[22px] text-[#00402F]">
    ∞
  </div>

  {/* right */}
  <div className="w-[300px] pr-[60px] text-right">
    <p className="text-[10px] text-[#00402F]">
      Terms & Conditions | Privacy Policy
    </p>

    <p className="text-[10px] text-[#00402F] mt-[12px] leading-[14px]">
      National Suicide Prevention Lifeline: 800-273-8255 <br/>
      Crisis Text Line: Text HOME to 741741
    </p>
  </div>

</div>

    </div>
  );
};

export default Testimonials;
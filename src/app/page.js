import React from "react";

function page() {
  return (
    <div className="bg-[#050522] text-white min-h-screen">

      {/* ===== section 1 ===== */}
      <div className="flex justify-between items-center py-[10px] px-[70px]">
        <p className="text-[30px] font-bold">NextJs</p>
        <button className="bg-blue-300 text-black px-[50px] py-[8px] rounded-full">
          CV
        </button>
      </div>

      {/* ===== Section 2 ===== */}
      <div className="bg-yellow-500 w-[50%] m-auto mt-[60px] mb-[80px]
        flex flex-col items-center justify-center text-center
        py-[40px]">

        <h1 className="text-[28px] font-bold mb-2">John Wick</h1>
        <h3 className="text-[18px] mb-3">Actor and Artist</h3>

        <p className="text-[14px] w-[80%] mb-4">
          It gives people a way to express emotions, ideas, and experiences
          that words alone cannot always capture, helping individuals connect
          across different backgrounds and perspectives.
        </p>

        {/* === ICON PLACEHOLDER SECTION === */}
        <div className="w-[200px] flex justify-between text-[18px] font-semibold mb-5">
          <span>icon1</span>
          <span>icon2</span>
          <span>icon3</span>
        </div>

        <img
          src="goldenhour.avif"
          className="h-[120px] w-[120px] rounded-full border-4 border-white"
        />
      </div>

      {/* ===== Section 3 ===== */}
      <div className="bg-blue-500 w-[50%] m-auto rounded-xl py-[40px] mb-[60px]">

        <h1 className="text-[24px] font-bold text-center mb-3">
          Services I Offer
        </h1>

        <p className="text-[13px] text-gray-200 w-[80%] mx-auto mb-[30px] leading-6 text-center">
          Legendary assassin John Wick retired from his violent career after marrying
          the love of his life. Her sudden death leaves John in deep mourning. When
          mobsters steal John's prized car and kill the puppy, John seeks vengeance.
        </p>

        <div className="flex justify-center gap-[15px]">

          <div className="bg-white text-black w-[260px] p-[20px] rounded-lg text-center">
            <h3 className="font-bold mb-2">Dummy Text</h3>
            <p className="text-[13px] text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div className="bg-white text-black w-[260px] p-[20px] rounded-lg text-center">
            <h3 className="font-bold mb-2">Dummy Text</h3>
            <p className="text-[13px] text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div className="bg-white text-black w-[260px] p-[20px] rounded-lg text-center">
            <h3 className="font-bold mb-2">Dummy Text</h3>
            <p className="text-[13px] text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

        </div>
      </div>

      {/* ===== Section 4 ===== */}
      <div className="bg-orange-400 w-[50%] m-auto rounded-xl p-[30px] text-white">

        <h1 className="text-[24px] font-bold mb-2">
          Services I Offer
        </h1>

        <p className="text-[13px] text-gray-200 leading-6 mb-[25px]">
          Legendary assassin John Wick retired from his violent career after marrying
          the love of his life. Her sudden death leaves John in deep mourning.
        </p>

        <div className="grid grid-cols-2 gap-[10px]">
          <img src="goldenhour.avif" className="w-full h-[200px] object-cover rounded-lg" />
          <img src="goldenhour.avif" className="w-full h-[200px] object-cover rounded-lg" />
          <img src="goldenhour.avif" className="w-full h-[200px] object-cover rounded-lg" />
          <img src="goldenhour.avif" className="w-full h-[200px] object-cover rounded-lg" />
        </div>

      </div>

    </div>
  );
}

export default page;

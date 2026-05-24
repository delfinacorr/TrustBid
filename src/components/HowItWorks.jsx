// src/components/HowItWorks.jsx

import React from "react";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* =====================================================
            LEFT SIDE
        ===================================================== */}
        <div className="relative h-[520px]">

          {/* =====================================================
              MAIN CIRCLE
          ===================================================== */}

          <div
            className="
              absolute

              w-[760px]
              h-[760px]

              rounded-full

              border-[72px]
              border-blue-700

              left-[-360px]
              top-[-40px]

              rotate-[32deg]
            "
          />

          {/* =====================================================
              CUT 1
          ===================================================== */}

          <div
            className="
              absolute

              bg-white

              w-[120px]
              h-[240px]

              left-[170px]
              top-[20px]

              rotate-[32deg]

              z-10
            "
          />

          {/* =====================================================
              CUT 2
          ===================================================== */}

          <div
            className="
              absolute

              bg-white

              w-[120px]
              h-[240px]

              left-[420px]
              top-[180px]

              rotate-[32deg]

              z-10
            "
          />

          {/* =====================================================
              STEP 1
          ===================================================== */}

          <div
            className="
              absolute

              w-[110px]
              h-[110px]

              rounded-full

              bg-white
              border-[5px]
              border-blue-700

              left-[90px]
              top-[40px]

              flex
              items-center
              justify-center

              z-20
            "
          >
            <span className="text-[58px] font-medium text-blue-700 leading-none">
              1
            </span>
          </div>

          <p
            className="
              absolute

              left-[220px]
              top-[62px]

              text-[32px]
              font-medium
              text-blue-700

              whitespace-nowrap

              z-20
            "
          >
            Allocate funds
          </p>

          {/* =====================================================
              STEP 2
          ===================================================== */}

          <div
            className="
              absolute

              w-[110px]
              h-[110px]

              rounded-full

              bg-white
              border-[5px]
              border-blue-700

              left-[420px]
              top-[160px]

              flex
              items-center
              justify-center

              z-20
            "
          >
            <span className="text-[58px] font-medium text-blue-700 leading-none">
              2
            </span>
          </div>

          <p
            className="
              absolute

              left-[550px]
              top-[185px]

              text-[30px]
              font-medium
              text-blue-700

              whitespace-nowrap

              z-20
            "
          >
            Record transactions
          </p>

          {/* =====================================================
              STEP 3
          ===================================================== */}

          <div
            className="
              absolute

              w-[110px]
              h-[110px]

              rounded-full

              bg-white
              border-[5px]
              border-blue-700

              left-[610px]
              top-[380px]

              flex
              items-center
              justify-center

              z-20
            "
          >
            <span className="text-[58px] font-medium text-blue-700 leading-none">
              3
            </span>
          </div>

          <p
            className="
              absolute

              left-[740px]
              top-[405px]

              text-[32px]
              font-medium
              text-blue-700

              whitespace-nowrap

              z-20
            "
          >
            Generate reports
          </p>
        </div>

        {/* =====================================================
            RIGHT SIDE
        ===================================================== */}
        <div className="max-w-lg">

          <h2
            className="
              text-5xl
              md:text-6xl
              font-bold
              leading-tight
              tracking-tight
              text-black
            "
          >
            How It{" "}
            <span className="text-blue-600">
              Works
            </span>
          </h2>

          <p
            className="
              mt-6
              text-xl
              leading-relaxed
              text-gray-600
            "
          >
            TrustBid turns fund execution into something you can
            see, report, and verify in real time.
          </p>

        </div>
      </div>
    </section>
  );
}
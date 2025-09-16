"use client";

import AppearingAnimation from "./AppearingAnimation";

function SectionHeader({ number, title, heading, description }) {
  return (
    <AppearingAnimation>
      <div className="grid grid-cols-1 lg:grid-cols-3 md:gap-8 gap-5 items-center">
        <div className="flex items-start gap-4">
          <div className="w-0.5 h-14 bg-orange-500"></div>
          <div>
            <div className="text-orange-500 text-sm font-medium mb-1">
              {number}
            </div>
            <div className="font-medium">{title}</div>
          </div>
        </div>

        <div className="md:text-center lg:text-left">
          <h1 className="text-6xl lg:text-8xl font-bold mb-4">{heading}</h1>
        </div>

        {description && (
          <div className="text-gray-400 leading-relaxed">{description}</div>
        )}
      </div>
    </AppearingAnimation>
  );
}

export default SectionHeader;

import React from "react";

const QuoteBlock = () => {
  return (
    <div className="flex items-center  justify-center  bg-gray">
      <div className="relative  w-fit text-white p-8 rounded-lg border ">
        {/* Left Quote Marks */}
        <div className="absolute top-2 left-4 text-2xl text-gray-500">
          <span>&ldquo;</span>
        </div>

        {/* Quote Text */}
        <p className="text-center text-xl font-medium">
          Talk is cheap. Show me the code.
        </p>

        {/* Author Section */}
        <div className="mt-4 text-right">
          <span className="block text-gray-400">- Linus Torvalds</span>
        </div>

        {/* Right Quote Marks */}
        <div className="absolute bottom-2 right-4 text-2xl text-gray-500">
          <span>&rdquo;</span>
        </div>
      </div>
    </div>
  );
};

export default QuoteBlock;

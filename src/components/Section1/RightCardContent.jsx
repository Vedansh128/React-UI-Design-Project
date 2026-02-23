import React from "react";
const RightCardContent = ({ title, number }) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between">
      <h2 className="bg-white rounded-full text-xl font-bold h-10 w-10 flex items-center justify-center">
        {number}
      </h2>

      <div>
        <p className="text-sm font-semibold text-white">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <button className="bg-blue-600 mt-3 text-white font-semibold px-4 py-1 rounded-full text-sm">
          {title}
        </button>
      </div>
    </div>
  )
}

export default RightCardContent
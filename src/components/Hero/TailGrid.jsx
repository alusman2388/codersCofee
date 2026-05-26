import React from "react";

const TailGrid = () => {
  return (
    <div className="grid gap-3 m-3 sm:grid-cols-10 ">
      <div className="bg-orange-400 min-h-[100px] rounded sm:col-span-2 "></div>
      <div className="bg-green-400 min-h-[100px] rounded sm:col-span-6"></div>
      <div className="bg-red-400 min-h-[100px] rounded sm:col-span-2"></div>
    </div>
  );
};

export default TailGrid;

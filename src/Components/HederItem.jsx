import React from "react";

function HederItem({ name, Icone }) {
  return (
    <div className="text-white flex items-center gap-3 text-[15px] font-semibold cursor-pointer hover:underline underline-offset-8 mb-2">
      <Icone />
      <h2 className="">{name}</h2>
    </div>
  );
}

export default HederItem;

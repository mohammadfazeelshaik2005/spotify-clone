import React from "react";

const ArtistItem = ({ name, image, id }) => {
  return (
    <div>
      <div className="min-w-[180px] p-2 px-3 w-48 h-48 rounded cursor-pointer hover:bg-[#ffffff26]">
        <img className=" h-35 m-auto rounded-full" src={image} alt="" />
        <p className="font-bold mt-2 mb-1">{name}</p>
      </div>
    </div>
  );
};

export default ArtistItem;

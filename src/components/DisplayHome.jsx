import React from "react";
import Navbar from "./Navbar";
import { albumsData } from "../assets/assets";
import Alubumitem from "./Alubumitem";
import { songsData } from "../assets/assets";
import Songitem from "./Songitem";
import { artistData } from "../assets/assets";
import ArtistItem from "./ArtistItem";
const DisplayHome = () => {
  return (
    <>
      <Navbar />
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Featured charts</h1>
        <div className="flex overflow-auto">
          {albumsData.map((item, index) => (
            <Alubumitem
              key={index}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Today's biggest hit</h1>
        <div className="flex overflow-auto">
          {songsData.map((item, index) => (
            <Songitem
              key={index}
              name={item.name}
              desc={item.desc}
              image={item.image}
              id={item.id}
            />
          ))}
        </div>
      </div>
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Popular Artist</h1>
        <div className="flex overflow-auto">
          {artistData.map((item, index) => (
            <ArtistItem
              key={index}
              name={item.name}
              image={item.image}
              id={item.id}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default DisplayHome;

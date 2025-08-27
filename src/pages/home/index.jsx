import React from "react";
import CarouselMovie from "./components/CarouselMovie";
import HomeShowtimes from "./components/HomeShowtimes";
import ListMovie from "./components/ListMovie";
import Section from "../../HOC/Section";

const HomePage = () => {
  return (
    <div>
      <CarouselMovie />

      <Section titleSection={"Danh sách phim"} subtitle={"Những bộ phim đang hot tại rạp"}>
        <ListMovie />
      </Section>

      <Section titleSection={"Lịch chiếu"} subtitle={"Chọn cụm rạp & giờ chiếu phù hợp"}>
        <div className="bg-white rounded-2xl shadow p-6 text-slate-500">
          {/* cards showtimes */}\n          <HomeShowtimes />
        </div>
      </Section>
    </div>
  );
};

export default HomePage;

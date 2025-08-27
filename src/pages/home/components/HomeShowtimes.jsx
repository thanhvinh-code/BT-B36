
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setListMovieAction } from "../../../stores/movie";
import { movieService } from "../../../service/movieService";
import { Card, Button } from "antd";
import { Link } from "react-router-dom";

const grid = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4";

const HomeShowtimes = () => {
  const dispatch = useDispatch();
  const listMovie = useSelector((s)=> s.movieSlice.listMovie);

  useEffect(()=>{
    if (!listMovie || listMovie.length === 0) {
      movieService.getListMovie().then(res=>{
        dispatch(setListMovieAction(res.data.content));
      }).catch(()=>{});
    }
  },[]);

  return (
    <div className={grid}>
      {(listMovie || []).slice(0, 8).map(m => (
        <Card key={m.maPhim} className="rounded-2xl overflow-hidden bg-white dark:bg-zinc-900" hoverable
          cover={<img src={m.hinhAnh} alt={m.tenPhim} className="w-full aspect-[2/3] object-cover" />}>
          <h4 className="font-semibold line-clamp-2 min-h-[44px]">{m.tenPhim}</h4>
          <p className="text-sm text-slate-500 line-clamp-2 mt-1">{m.moTa || '—'}</p>
          <Link to={`/movie-detail/${m.maPhim}`}>
            <Button type="primary" className="mt-3 w-full">Xem lịch chiếu</Button>
          </Link>
        </Card>
      ))}
    </div>
  );
};

export default HomeShowtimes;

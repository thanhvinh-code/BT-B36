
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setListMovieAction } from "../../../stores/movie";
import { movieService } from "../../../service/movieService";
import { Card, Button, Tag } from "antd";
import { useNavigate } from "react-router-dom";

const gridClass = "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4";

const MovieCard = ({ movie, onClick }) => {
  return (
    <Card
      hoverable
      className="overflow-hidden rounded-2xl shadow-sm bg-white dark:bg-zinc-900"
      cover={
        <div className="relative">
          <img
            className="w-full aspect-[2/3] object-cover"
            src={movie.hinhAnh}
            alt={movie.tenPhim}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-2 left-2 flex gap-2">
            {movie.dangChieu && <Tag color="green">Đang chiếu</Tag>}
            {movie.sapChieu && <Tag color="blue">Sắp chiếu</Tag>}
            {movie.hot && <Tag color="red">Hot</Tag>}
          </div>
        </div>
      }
    >
      <h3 className="font-semibold leading-tight line-clamp-2 min-h-[44px]">{movie.tenPhim}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
        {movie.moTa || "—"}
      </p>
      <Button type="primary" className="mt-3 w-full" onClick={onClick}>
        Xem chi tiết
      </Button>
    </Card>
  );
};

const ListMovie = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const listMovie = useSelector((state) => state.movieSlice.listMovie);

  const fetchListMovie = async () => {
    try {
      const responseListMovie = await movieService.getListMovie();
      dispatch(setListMovieAction(responseListMovie.data.content));
    } catch (error) {
      console.log("error: ", error);
    }
  };

  useEffect(() => { fetchListMovie(); }, []);

  return (
    <div className={gridClass}>
      {listMovie?.slice(0, 20).map((movie) => (
        <MovieCard
          key={movie.maPhim}
          movie={movie}
          onClick={() => navigate(`/movie-detail/${movie.maPhim}`)}
        />
      ))}
    </div>
  );
};

export default ListMovie;

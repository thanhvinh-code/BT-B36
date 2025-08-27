
import React, { useEffect, useState } from "react";
import { movieService } from "../../service/movieService";
import { rapService } from "../../service/rapService";
import { useParams, Link } from "react-router-dom";
import { Tag, Button } from "antd";

const MovieDetailPage = () => {
  const { movieId } = useParams();
  const [data, setData] = useState(null);
  const [lichChieu, setLichChieu] = useState([]);
  const [loadingShowtime, setLoadingShowtime] = useState(false);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        const responseMovieDetail = await movieService.getMovieDetail(movieId);
        setData(responseMovieDetail.data.content);
      } catch (error) {
        console.log("error: ", error);
      }
    };
    fetchMovieDetail();
  }, [movieId]);

  useEffect(() => {
    const loadShowtimes = async () => {
      setLoadingShowtime(true);
      try {
        const res = await rapService.getShowtimesByFilm(movieId);
        const heThong = res.data.content?.heThongRapChieu || [];
        const flat = [];
        heThong.forEach(ht => {
          ht.cumRapChieu?.forEach(cum => {
            cum.lichChieuPhim?.forEach(lc => { flat.push({ ...lc, tenCumRap: cum.tenCumRap, heThong: ht.tenHeThongRap }); });
          })
        });
        setLichChieu(flat.slice(0, 30)); // limit
      } catch(e){ console.log(e); }
      finally { setLoadingShowtime(false); }
    };
    loadShowtimes();
  }, [movieId]);

  if (!data) return <div className="py-10 text-center text-slate-500">Đang tải...</div>;

  return (
    <div className="py-8">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow overflow-hidden flex flex-col md:flex-row">
        <img src={data.hinhAnh} alt={data.tenPhim} className="md:w-64 h-72 object-cover" />
        <div className="p-6 flex-1">
          <h1 className="text-3xl font-bold">{data.tenPhim}</h1>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.dangChieu && <Tag color="green">Đang chiếu</Tag>}
            {data.sapChieu && <Tag color="blue">Sắp chiếu</Tag>}
            {data.hot && <Tag color="red">Hot</Tag>}
          </div>
          <p className="mt-3 text-slate-600 dark:text-slate-300">{data.moTa}</p>
          {data.trailer && <a className="inline-block mt-4 text-emerald-600" href={data.trailer} target="_blank" rel="noreferrer">Xem trailer →</a>}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-3">Lịch chiếu</h3>
        <div className="card p-4">
          {loadingShowtime && <div className="text-slate-500">Đang tải lịch chiếu...</div>}
          {!loadingShowtime && lichChieu.length === 0 && <div className="text-slate-500">Chưa có lịch chiếu</div>}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {lichChieu.map((lc) => (
              <div key={lc.maLichChieu} className="border rounded-lg p-3 bg-white dark:bg-zinc-900">
                <div className="flex gap-3">
                  <img src={data.hinhAnh} alt={data.tenPhim} className="w-14 h-20 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-medium">{data.tenPhim}</div>
                    <div className="text-xs text-slate-500">{lc.heThong} · {lc.tenCumRap}</div>
                    <div className="font-semibold mt-1">{lc.ngayChieu} {lc.gioChieu}</div>
                    <Link to={`/booking/${lc.maLichChieu}`}>
                      <Button size="small" type="primary" className="mt-2">Đặt vé</Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;

import { axiosCustom } from "./config";

export const rapService = {
  getSystems: () => axiosCustom.get("/QuanLyRap/LayThongTinHeThongRap"),
  getShowtimesByFilm: (maPhim) => axiosCustom.get(`/QuanLyRap/LayThongTinLichChieuPhim?MaPhim=${maPhim}`),
  getShowtimesBySystem: (maHeThongRap) => axiosCustom.get(`/QuanLyRap/LayThongTinCumRapTheoHeThong?maHeThongRap=${maHeThongRap}`),
};

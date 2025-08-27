import { axiosCustom } from "./config";

export const movieService = {
  getListMovies: () => axiosCustom.get("/QuanLyPhim/LayDanhSachPhim?maNhom=GP01"),
  getListMovie: () => axiosCustom.get("/QuanLyPhim/LayDanhSachPhim?maNhom=GP01"),
  getMovieDetail: (movieId) => axiosCustom.get(`/QuanLyPhim/LayThongTinPhim?MaPhim=${movieId}`),

  // Admin CRUD
  addMovie: (formData) => axiosCustom.post("/QuanLyPhim/ThemPhimUploadHinh", formData),
  updateMovie: (formData) => axiosCustom.post("/QuanLyPhim/CapNhatPhimUpload", formData),
  deleteMovie: (maPhim) => axiosCustom.delete(`/QuanLyPhim/XoaPhim?MaPhim=${maPhim}`),
};

import { axiosCustom } from "./config";

export const datVeService = {
  getSeats: (maLichChieu) => axiosCustom.get(`/QuanLyDatVe/LayDanhSachPhongVe?MaLichChieu=${maLichChieu}`),
  bookTickets: (payload) => axiosCustom.post("/QuanLyDatVe/DatVe", payload),
};

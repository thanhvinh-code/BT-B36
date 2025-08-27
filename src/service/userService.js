import { axiosCustom } from "./config";

export const userService = {
  login: (infoUser) => axiosCustom.post("/QuanLyNguoiDung/DangNhap", infoUser),
  postLogin: (infoUser) => axiosCustom.post("/QuanLyNguoiDung/DangNhap", infoUser),

  // Admin CRUD
  getUsers: (tuKhoa = "") =>
    axiosCustom.get(`/QuanLyNguoiDung/LayDanhSachNguoiDung?MaNhom=GP01${tuKhoa ? `&tuKhoa=${tuKhoa}` : ""}`),
  addUser: (payload) => axiosCustom.post("/QuanLyNguoiDung/ThemNguoiDung", payload),
  updateUser: (payload) => axiosCustom.post("/QuanLyNguoiDung/CapNhatThongTinNguoiDung", payload),
  deleteUser: (taiKhoan) =>
    axiosCustom.delete(`/QuanLyNguoiDung/XoaNguoiDung?TaiKhoan=${taiKhoan}`),
};

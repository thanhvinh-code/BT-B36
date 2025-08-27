import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, message } from 'antd';
import { datVeService } from '../../service/datVeService';
import { useSelector } from 'react-redux';

export default function BookingPage() {
  const { showtimeId } = useParams();
  const navigate = useNavigate();
  const { infoUser } = useSelector((s) => s.userSlice);
  const [dsGhe, setDsGhe] = useState([]);
  const [thongTinPhim, setThongTinPhim] = useState(null);
  const [selected, setSelected] = useState(new Set());

  useEffect(() => {
    const fetchSeats = async () => {
      try {
        const res = await datVeService.getSeats(showtimeId);
        setDsGhe(res.data.content.danhSachGhe || []);
        setThongTinPhim(res.data.content.thongTinPhim);
      } catch (e) {
        console.log(e);
        message.error('Không tải được danh sách ghế');
      }
    };
    fetchSeats();
  }, [showtimeId]);

  const toggleSeat = (ghe) => {
    if (ghe.daDat) return;
    const code = ghe.maGhe;
    const next = new Set(selected);
    next.has(code) ? next.delete(code) : next.add(code);
    setSelected(next);
  };

  const total = Array.from(selected).reduce((sum, ma) => {
    const ghe = dsGhe.find((g) => g.maGhe === ma);
    return sum + (ghe?.giaVe || 0);
  }, 0);

  const handleBook = async () => {
    if (!infoUser) {
      message.warning('Vui lòng đăng nhập trước khi đặt vé');
      navigate('/login');
      return;
    }
    try {
      const danhSachVe = Array.from(selected).map((ma) => ({ maGhe: ma, giaVe: dsGhe.find(g=>g.maGhe===ma)?.giaVe || 0 }));
      await datVeService.bookTickets({ maLichChieu: Number(showtimeId), danhSachVe });
      message.success('Đặt vé thành công!');
      setSelected(new Set());
      navigate('/');
    } catch (e) {
      console.log(e);
      message.error('Đặt vé thất bại');
    }
  };

  return (
    <div className="py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 card p-4">
        <h2 className="text-xl font-semibold mb-1">Chọn ghế</h2>
        {thongTinPhim && (
          <p className="text-slate-500 mb-3 text-sm">{thongTinPhim.tenPhim} · {thongTinPhim.tenCumRap} · {thongTinPhim.ngayChieu} {thongTinPhim.gioChieu}</p>
        )}
        <div className="mb-4 h-2 rounded bg-gradient-to-r from-emerald-400 to-indigo-500" />
        <div className="grid grid-cols-12 gap-2">
          {dsGhe.map((ghe) => {
            const isSelected = selected.has(ghe.maGhe);
            const cls = ghe.daDat
              ? 'bg-slate-400 cursor-not-allowed text-white'
              : isSelected
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-slate-700 hover:bg-emerald-50';
            return (
              <button
                key={ghe.maGhe}
                onClick={() => toggleSeat(ghe)}
                className={`w-9 h-9 rounded-md text-xs font-medium shadow ${cls}`}
                title={ghe.tenGhe}
              >
                {ghe.tenGhe}
              </button>
            );
          })}
        </div>
      </div>
      <div className="card p-4 h-fit">
        <h3 className="font-semibold mb-2">Thông tin vé</h3>
        <div className="space-y-1 text-sm text-slate-600">
          <div>Ghế đã chọn: <strong>{Array.from(selected).join(', ') || '—'}</strong></div>
          <div>Tổng tiền: <strong>{total.toLocaleString('vi-VN')}đ</strong></div>
        </div>
        <Button type="primary" className="mt-3 w-full" disabled={!selected.size} onClick={handleBook}>
          Thanh toán
        </Button>
      </div>
    </div>
  );
}

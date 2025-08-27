
import React, { useEffect, useState } from 'react';
import { Form, Input, Button, DatePicker, Select, Modal, message } from 'antd';
import { movieService } from '../../service/movieService';
import { axiosCustom } from '../../service/config';

export default function ShowtimesAdmin() {
  const [form] = Form.useForm();
  const [movies, setMovies] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(()=>{
    const load = async () => {
      try {
        const res = await movieService.getListMovies();
        setMovies(res.data.content || []);
      } catch (e) { message.error('Không tải được phim'); }
    };
    load();
  },[]);

  const onSubmit = async () => {
    try {
      const v = await form.validateFields();
      const payload = {
        maPhim: Number(v.maPhim),
        ngayChieuGioChieu: v.ngayChieuGioChieu.format('DD/MM/YYYY HH:mm:ss'),
        maRap: v.maRap,
        giaVe: Number(v.giaVe),
      };
      await axiosCustom.post('/QuanLyDatVe/TaoLichChieu', payload);
      message.success('Tạo lịch chiếu thành công');
      form.resetFields();
      setOpen(false);
    } catch (e) { console.log(e); message.error('Tạo lịch chiếu thất bại'); }
  };

  return (
    <div>
      <div className="flex justify-between mb-3">
        <h3 className="font-semibold">Quản lý lịch chiếu</h3>
        <Button type="primary" onClick={()=>setOpen(true)}>Thêm lịch chiếu</Button>
      </div>
      <Modal title="Thêm lịch chiếu" open={open} onOk={onSubmit} onCancel={()=>setOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="maPhim" label="Phim" rules={[{required:true,message:'Chọn phim'}]}>
            <Select options={movies.map(m=>({value:m.maPhim, label:m.tenPhim}))}/>
          </Form.Item>
          <Form.Item name="maRap" label="Mã rạp" rules={[{required:true,message:'Nhập mã rạp'}]}>
            <Input placeholder="VD: 457" />
          </Form.Item>
          <Form.Item name="ngayChieuGioChieu" label="Ngày giờ chiếu" rules={[{required:true,message:'Chọn ngày giờ'}]}>
            <DatePicker showTime format="DD/MM/YYYY HH:mm:ss" className="w-full" />
          </Form.Item>
          <Form.Item name="giaVe" label="Giá vé" rules={[{required:true,message:'Nhập giá vé'}]}>
            <Input type="number" placeholder="75000" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

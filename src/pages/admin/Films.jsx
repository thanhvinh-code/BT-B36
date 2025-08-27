
import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, DatePicker, Upload, message } from 'antd';
import { movieService } from '../../service/movieService';
import dayjs from 'dayjs';

export default function FilmsAdmin() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const [file, setFile] = useState(null);

  const fetchFilms = async () => {
    setLoading(true);
    try {
      const res = await movieService.getListMovies();
      setData((res.data.content || []).map((m) => ({ key: m.maPhim, ...m })));
    } catch (e) { message.error('Tải phim thất bại'); }
    finally { setLoading(false); }
  };
  useEffect(()=>{ fetchFilms(); }, []);

  const onCreate = () => { setEditing(null); setFile(null); form.resetFields(); setOpen(true); };
  const onEdit = (record) => {
    setEditing(record); setOpen(true); setFile(null);
    form.setFieldsValue({ ...record, ngayKhoiChieu: record.ngayKhoiChieu ? dayjs(record.ngayKhoiChieu) : null });
  };

  const onDelete = (record) => {
    Modal.confirm({
      title: 'Xóa phim?',
      onOk: async () => {
        try {
          await movieService.deleteMovie(record.maPhim);
          message.success('Đã xóa');
          fetchFilms();
        } catch (e) { message.error('Xóa thất bại'); }
      }
    });
  };

  const onSubmit = async () => {
    try {
      const values = await form.validateFields();
      const fd = new FormData();
      fd.append('tenPhim', values.tenPhim);
      fd.append('trailer', values.trailer || '');
      fd.append('moTa', values.moTa || '');
      if (values.ngayKhoiChieu) fd.append('ngayKhoiChieu', values.ngayKhoiChieu.format('DD/MM/YYYY'));
      fd.append('sapChieu', values.sapChieu ? true : false);
      fd.append('dangChieu', values.dangChieu ? true : false);
      fd.append('hot', values.hot ? true : false);
      fd.append('maNhom', 'GP01');
      if (file) fd.append('File', file, file.name);
      if (editing) {
        fd.append('maPhim', editing.maPhim);
        await movieService.updateMovie(fd);
        message.success('Cập nhật thành công');
      } else {
        await movieService.addMovie(fd);
        message.success('Thêm phim thành công');
      }
      setOpen(false);
      fetchFilms();
    } catch (e) { console.log(e); message.error('Lưu thất bại'); }
  };

  const columns = [
    { title:'Mã', dataIndex:'maPhim', width:80 },
    { title:'Tên phim', dataIndex:'tenPhim' },
    { title:'Poster', dataIndex:'hinhAnh', render:(src)=> <img src={src} alt="" className="w-12 h-16 object-cover rounded" /> },
    { title:'Hành động', render:(_,record)=> (
      <Space>
        <Button onClick={()=>onEdit(record)}>Sửa</Button>
        <Button danger onClick={()=>onDelete(record)}>Xóa</Button>
      </Space>
    ) },
  ];

  return (
    <div>
      <div className="flex justify-between mb-3">
        <h3 className="font-semibold">Quản lý phim</h3>
        <Button type="primary" onClick={onCreate}>Thêm phim</Button>
      </div>
      <Table columns={columns} dataSource={data} loading={loading} />

      <Modal title={editing?'Cập nhật phim':'Thêm phim'} open={open} onOk={onSubmit} onCancel={()=>setOpen(false)} width={700}>
        <Form form={form} layout="vertical">
          <Form.Item name="tenPhim" label="Tên phim" rules={[{required:true,message:'Nhập tên phim'}]}><Input/></Form.Item>
          <Form.Item name="trailer" label="Trailer"><Input/></Form.Item>
          <Form.Item name="moTa" label="Mô tả"><Input.TextArea rows={3}/></Form.Item>
          <Form.Item name="ngayKhoiChieu" label="Ngày khởi chiếu" rules={[{required:true,message:'Chọn ngày'}]}>
            <DatePicker format="DD/MM/YYYY" className="w-full"/>
          </Form.Item>
          <div className="grid grid-cols-2 gap-3">
            <Form.Item name="dangChieu" valuePropName="checked"><Input type="checkbox"/> Đang chiếu</Form.Item>
            <Form.Item name="sapChieu" valuePropName="checked"><Input type="checkbox"/> Sắp chiếu</Form.Item>
            <Form.Item name="hot" valuePropName="checked"><Input type="checkbox"/> Hot</Form.Item>
          </div>
          <Form.Item label="Poster" required={!editing}>
            <Upload beforeUpload={(f)=>{ setFile(f); return false; }} maxCount={1} listType="picture" accept="image/*">
              <Button>Chọn ảnh</Button>
            </Upload>
            {editing && <img src={editing.hinhAnh} alt="" className="mt-2 w-24 rounded" />}
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

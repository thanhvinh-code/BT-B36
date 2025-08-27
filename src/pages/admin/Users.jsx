
import React, { useEffect, useState } from 'react';
import { Table, Button, Tag, Space, Modal, Form, Input, Select, message } from 'antd';
import { userService } from '../../service/userService';

export default function UsersAdmin() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.getUsers();
      setData((res.data.content || []).map((u, idx) => ({ key: u.taiKhoan || String(idx), ...u })));
    } catch (e) {
      console.log(e);
      message.error('Tải danh sách người dùng thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const onCreate = () => { setEditing(null); form.resetFields(); setOpen(true); };
  const onEdit = (record) => { setEditing(record); form.setFieldsValue(record); setOpen(true); };

  const onDelete = async (record) => {
    Modal.confirm({
      title: 'Xóa người dùng?',
      centered: true,
      onOk: async () => {
        try {
          await userService.deleteUser(record.taiKhoan);
          message.success('Đã xóa');
          fetchUsers();
        } catch (e) { message.error('Xóa thất bại'); }
      }
    });
  };

  const onSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) {
        await userService.updateUser(values);
        message.success('Cập nhật thành công');
      } else {
        await userService.addUser({ ...values, maNhom: 'GP01' });
        message.success('Thêm thành công');
      }
      setOpen(false);
      fetchUsers();
    } catch (e) {
      console.log(e);
      message.error('Lưu thất bại');
    }
  };

  const columns = [
    { title:'Tài khoản', dataIndex:'taiKhoan' },
    { title:'Họ tên', dataIndex:'hoTen' },
    { title:'Email', dataIndex:'email' },
    { title:'SĐT', dataIndex:'soDT' },
    { title:'Loại', dataIndex:'maLoaiNguoiDung', render:(v)=> <Tag color={v==='QuanTri'?'purple':'blue'}>{v}</Tag> },
    { title:'Hành động', render:(_,record)=> (
      <Space>
        <Button onClick={()=>onEdit(record)}>Sửa</Button>
        <Button danger onClick={()=>onDelete(record)}>Xóa</Button>
      </Space>
    )},
  ];

  return (
    <div>
      <div className="flex justify-between mb-3">
        <h3 className="font-semibold">Quản lý người dùng</h3>
        <Button type="primary" onClick={onCreate}>Thêm người dùng</Button>
      </div>
      <Table columns={columns} dataSource={data} loading={loading} />

      <Modal title={editing?'Cập nhật người dùng':'Thêm người dùng'} open={open} onOk={onSubmit} onCancel={()=>setOpen(false)}>
        <Form form={form} layout="vertical" initialValues={{ maLoaiNguoiDung:'KhachHang' }}>
          <Form.Item name="taiKhoan" label="Tài khoản" rules={[{required:true, message:'Nhập tài khoản'}]}>
            <Input disabled={!!editing}/>
          </Form.Item>
          {!editing && (
            <Form.Item name="matKhau" label="Mật khẩu" rules={[{required:true, message:'Nhập mật khẩu'}]}>
              <Input.Password />
            </Form.Item>
          )}
          <Form.Item name="hoTen" label="Họ tên" rules={[{required:true, message:'Nhập họ tên'}]}><Input/></Form.Item>
          <Form.Item name="email" label="Email" rules={[{required:true, type:'email', message:'Email không hợp lệ'}]}><Input/></Form.Item>
          <Form.Item name="soDT" label="SĐT" rules={[{required:true, pattern:/^\d+$/, message:'Chỉ nhập số'}]}><Input/></Form.Item>
          <Form.Item name="maLoaiNguoiDung" label="Loại" rules={[{required:true}]}>
            <Select options={[{value:'KhachHang', label:'Khách hàng'},{value:'QuanTri', label:'Quản trị'}]} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

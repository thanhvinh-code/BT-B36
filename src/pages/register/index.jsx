import React from "react";
import { Button, Form, Input, Select } from "antd";
import { userService } from "../../service/userService";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      await userService.postRegister(values);
      navigate("/login");
    } catch (e) { console.log(e); }
  };

  return (
    <div className="w-full max-w-xl bg-white/95 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold text-center">Tạo tài khoản</h2>
      <p className="text-center text-slate-500 mb-4">Đăng ký để đặt vé nhanh chóng</p>
      <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Form.Item label="Tài khoản" name="taiKhoan" rules={[{ required: true }]}>
            <Input size="large" placeholder="account" />
          </Form.Item>
          <Form.Item label="Mật khẩu" name="matKhau" rules={[{ required: true }]}>
            <Input.Password size="large" placeholder="••••••••" />
          </Form.Item>
          <Form.Item label="Họ tên" name="hoTen" rules={[{ required: true }]}>
            <Input size="large" placeholder="Nguyễn Văn A" />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type:'email' }]}>
            <Input size="large" placeholder="email@domain.com" />
          </Form.Item>
          <Form.Item label="Số điện thoại" name="soDT" rules={[{ required: true }]}>
            <Input size="large" placeholder="090..." />
          </Form.Item>
          <Form.Item label="Nhóm" name="maNhom" initialValue="GP01" className="sm:col-span-1">
            <Select
              options={[{value:'GP01', label:'GP01'}]}
              size="large"
            />
          </Form.Item>
        </div>
        <Button type="primary" htmlType="submit" size="large" className="w-full">Đăng ký</Button>
        <p className="text-sm text-center text-slate-500 mt-3">
          Đã có tài khoản?{" "}
          <button className="text-emerald-600" onClick={() => navigate('/login')}>Đăng nhập</button>
        </p>
      </Form>
    </div>
  );
};

export default RegisterPage;

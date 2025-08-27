import React from "react";
import { Button, Checkbox, Form, Input } from "antd";
import { userService } from "../../service/userService";
import { useDispatch, useSelector } from "react-redux";
import { setInfoUserAction } from "../../stores/user";
import { keysLocalStorage, localStorageUtil } from "../../util/localStorage";
import { useNavigate } from "react-router-dom";

const onFinishFailed = (errorInfo) => { console.log("Failed:", errorInfo); };

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      const res = await userService.postLogin(values);
      localStorageUtil.set(keysLocalStorage.user, res.data.content);
      dispatch(setInfoUserAction(res.data.content));
      navigate("/");
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold text-center">Đăng nhập</h2>
      <p className="text-center text-slate-500 mb-4">Chào mừng bạn quay lại</p>
      <Form
        name="login"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        requiredMark={false}
      >
        <Form.Item label="Tài khoản" name="taiKhoan" rules={[{ required: true, message: 'Nhập tài khoản' }]}>
          <Input size="large" placeholder="Nhập tài khoản" />
        </Form.Item>
        <Form.Item label="Mật khẩu" name="matKhau" rules={[{ required: true, message: 'Nhập mật khẩu' }]}>
          <Input.Password size="large" placeholder="••••••••" />
        </Form.Item>
        <div className="flex items-center justify-between mb-3">
          <Checkbox>Ghi nhớ</Checkbox>
          <button type="button" className="text-sm text-emerald-600">Quên mật khẩu?</button>
        </div>
        <Button type="primary" htmlType="submit" size="large" className="w-full">Đăng nhập</Button>
        <p className="text-sm text-center text-slate-500 mt-3">
          Chưa có tài khoản?{" "}
          <button className="text-emerald-600" onClick={() => navigate('/register')}>Đăng ký</button>
        </p>
      </Form>
    </div>
  );
};

export default LoginPage;

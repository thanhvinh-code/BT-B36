import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import { setLogoutAction } from "../../stores/user";
import ThemeToggle from "../ThemeToggle";

const HeaderPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { infoUser } = useSelector((state) => state.userSlice);

  const handleLogout = () => {
    dispatch(setLogoutAction());
  };

  const NavItem = ({ to, children }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 rounded-lg transition ${
          isActive ? "bg-white/20 text-white" : "text-white/80 hover:text-white hover:bg-white/10"
        }`
      }
    >
      {children}
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 to-slate-800 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-6xl mx-auto px-4">
        <div className="h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="text-white font-semibold tracking-wide">
              🎬 <span className="hidden sm:inline">MovieBC</span>
            </button>
            <nav className="hidden md:flex items-center gap-2 ml-4">
              <NavItem to="/">Trang chủ</NavItem>
              <NavItem to="/movies">Phim</NavItem>
              <NavItem to="/news">Tin tức</NavItem>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {!infoUser ? (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-1.5 rounded-xl text-white/90 hover:text-white hover:bg-white/10"
                >
                  Đăng nhập
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white shadow"
                >
                  Đăng ký
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 text-white/90">
                  <img
                    alt="avatar"
                    className="w-8 h-8 rounded-full"
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(infoUser.hoTen || 'User')}`}
                  />
                  <span className="max-w-[140px] truncate">{infoUser.hoTen}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white shadow"
                >
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderPage;

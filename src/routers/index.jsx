import { Route } from "react-router-dom";
import HomePage from "../pages/home";
import MovieDetailPage from "../pages/movie-detail";
import HomeTemplate from "../templates/HomeTemplate";
import AuthTemplate from "../templates/AuthTemplate";
import LoginPage from "../pages/login";
import RegisterPage from "../pages/register";
import AuthCheck from "../HOC/AuthCheck";
import NewsPage from "../pages/news";
import NewsDetail from "../pages/news/detail";
import BookingPage from "../pages/booking";
import AdminLayout from "../pages/admin/Layout";
import UsersAdmin from "../pages/admin/Users";
import FilmsAdmin from "../pages/admin/Films";
import ShowtimesAdmin from "../pages/admin/Showtimes";

const routers = [
  {
    path: "",
    element: <HomeTemplate />,
    child: [
      { path: "", element: <HomePage /> },
      { path: "movie-detail/:movieId", element: <MovieDetailPage /> },
      { path: "news", element: <NewsPage /> },
      { path: "news/:id", element: <NewsDetail /> },
      { path: "booking/:showtimeId", element: <BookingPage /> },
      {
        path: "admin",
        element: <AdminLayout />,
        child: [
          { path: "users", element: <UsersAdmin /> },
          { path: "films", element: <FilmsAdmin /> },
          { path: "showtimes", element: <ShowtimesAdmin /> },
        ]
      },
    ],
  },
  {
    path: "",
    element: <AuthTemplate />,
    child: [
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
    ],
  },
];

export const renderRoutes = () => {
  return routers.map((template, index) => {
    return (
      <Route key={index} path={template.path} element={template.element}>
        {template.child.map((item, indexChild) => {
          if (item.child) {
            return (
              <Route key={indexChild} path={item.path} element={item.element}>
                {item.child.map((c, i) => (
                  <Route key={i} path={c.path} element={c.element} />
                ))}
              </Route>
            );
          }
          return <Route key={indexChild} path={item.path} element={item.element} />;
        })}
      </Route>
    );
  });
};

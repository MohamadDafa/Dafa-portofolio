
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useTheme from "../hooks/useTheme";

const MainLayout = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;

import Navbar from '../organisms/Navbar/Navbar';
import Footer from '../organisms/Footer/Footer';

const MainLayout = ({ children,cartCount,isLoggedIn }) => {
  return (
    <>
      <Navbar cartCount={cartCount} isLoggedIn={isLoggedIn}/>
      <main  className=" relative z-0"
  style={{ pointerEvents: "auto" }}>{children}</main> 
      <Footer />
    </>
  );
};

export default MainLayout;
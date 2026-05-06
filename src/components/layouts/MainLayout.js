import Navbar from '../organisms/Navbar/Navbar';
import Footer from '../organisms/Footer/Footer';

const MainLayout = ({ children,cartCount,isLoggedIn }) => {
  return (
    <>
      <Navbar cartCount={cartCount} isLoggedIn={isLoggedIn}/>
      <main>{children}</main> {/* هنا ستظهر الصفحات (Home, Products, إلخ) */}
      {/* <Footer /> يمكن إضافة الفوتر هنا لاحقاً */}
      <Footer />
    </>
  );
};

export default MainLayout;
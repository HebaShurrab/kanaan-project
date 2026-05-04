import Navbar from '../organisms/Navbar/Navbar';

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main> {/* هنا ستظهر الصفحات (Home, Products, إلخ) */}
      {/* <Footer /> يمكن إضافة الفوتر هنا لاحقاً */}
    </>
  );
};

export default MainLayout;
import React, { useState, useEffect } from "react";
import {
  User, Phone, Calendar, 
  ChevronRight, Heart, Edit3, Trash2, LayoutGrid,
  DollarSign, ListOrdered, Home, Briefcase, Plus,
  Package, Map,
  Eye, EyeOff
} from "lucide-react"; 
import "./UserProfile.css"; 
import { validateUpdateProfile, validateUpdatePassword } from "../../../validations/authValidation";
import ConfirmationModal from "../../molecules/ConfirmationModal/ConfirmationModal";

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState("info");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loadingOrders, setLoadingOrders] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [orders, setOrders] = useState([]); 

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [profileErrors, setProfileErrors] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});
  const [toastMessage, setToastMessage] = useState("");


  const showCanaanToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const statusTranslations = {
    pending: "قيد الانتظار",
    processing: "قيد التحضير",
    shipped: "قيد الشحن",
    delivered: "تم التسليم",
    cancelled: "ملغي",
  };

  const [user, setUser] = useState({
    _id: "64f3a1b2c3d4e5f6a7b8c9d0",
    name: "هبة منير",
    email: "hiba.munir@example.ps",
    phone: "0599123456",
    memberSince: "يناير 2024",
    stats: {
      totalOrders: 12,
      totalSpentILS: 1250, 
      favoritesCount: 8
    }
  });

  //  حالات تعديل البيانات الشخصية
  const [nameState, setNameState] = useState(user.name);
  const [phoneState, setPhoneState] = useState(user.phone);

  //  حالات تعديل كلمات المرور
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // العناوين الثابتة
  const addresses = [
    { type: "المنزل", location: "غزة، الرمال", street: "شارع الشهداء، عمارة 5", phone: "+970599123456" },
    { type: "العمل", location: "غزة، النصر", street: "بالقرب من المستشفى السويدي", phone: "+970599765432" }
  ];

  //  جلب طلبات المستخدم بمجرد تحميل الصفحة
  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        setLoadingOrders(true);
        // محاكاة البيانات
        const mockData = [
          { _id: "ORD-2026-001", createdAt: "2026-06-10", totalAmount: 13500, status: "delivered" },
          { _id: "ORD-2026-002", createdAt: "2026-06-12", totalAmount: 8500, status: "shipped" },
          { _id: "ORD-2026-003", createdAt: "2026-06-15", totalAmount: 6000, status: "processing" }
        ];
        setOrders(mockData);
      } catch (error) {
        console.error("خطأ في جلب الطلبات:", error);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchUserOrders();
  }, []);

  
  const handleUpdateProfileSubmit = (e) => {
    e.preventDefault();
    setProfileErrors({}); 

    // فحص صحة البيانات من خلال ملف التحقق
    const validationErrors = validateUpdateProfile({ name: nameState, phone: phoneState });
    if (Object.keys(validationErrors).length > 0) {
      setProfileErrors(validationErrors);
      return;
    }

    if (nameState.trim() === user.name && phoneState.trim() === user.phone) {
      showCanaanToast("لم تقم بإجراء أي تغييرات على البيانات الحالية!");
      return;
    }

    setShowConfirmModal(true);
  };

  const confirmSaveProfile = async () => {
    setShowConfirmModal(false); 
    
    try {
      setSavingProfile(true);
      setTimeout(() => {
        setUser(prev => ({ ...prev, name: nameState, phone: phoneState }));
        showCanaanToast("تم تعديل البيانات الشخصية بنجاح! 🎉");
        setSavingProfile(false);
      }, 800);
    } catch (error) {
      console.error(error);
      showCanaanToast("عذراً، حدث خطأ أثناء التحديث");
      setSavingProfile(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setPasswordErrors({}); 

    const validationErrors = validateUpdatePassword({ 
      currentPassword, 
      newPassword, 
      confirmPassword 
    });

    if (Object.keys(validationErrors).length > 0) {
      setPasswordErrors(validationErrors); 
      return;
    }

    try {
      setSavingPassword(true);
      setTimeout(() => {
        showCanaanToast("تم تغيير كلمة المرور بنجاح! 🔒");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setSavingPassword(false);
      }, 800);
    } catch (error) {
      console.error(error);
      setSavingPassword(false);
    }
  };

  return (
    <div className="canaan-dashboard-wrapper">
      <div className="pt-[100px]"> 
        <main className="dashboard-grid-canaan">
        
          {/*  العمود الأيمن الثابت: القائمة الجانبية */}
          <aside className="profile-sidebar-canaan">
            <div className="user-profile-card">
              <div className="user-avatar-large-fallback">
                {user.name ? user.name.charAt(0) : <User />}
              </div>
              <h3>{user.name}</h3>
              <p className="user-email">{user.email}</p>
              <button className="edit-account-btn" onClick={() => setActiveTab("settings")}>
                <Edit3 size={13} /> تعديل الحساب
              </button>
            </div>
            
            <ul className="sidebar-menu-canaan">
              <li className={activeTab === "info" ? "active" : ""} onClick={() => setActiveTab("info")}>
                <User size={15} /> معلوماتي
              </li>
              <li className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
                <ListOrdered size={15} /> طلباتي
              </li>
              <li className={activeTab === "addresses" ? "active" : ""} onClick={() => setActiveTab("addresses")}>
                <Map size={15} /> العناوين
              </li>
              <li className={activeTab === "settings" ? "active" : ""} onClick={() => setActiveTab("settings")}>
                <LayoutGrid size={15} /> الإعدادات
              </li>
              <li className="menu-logout">
                <Plus size={15} style={{ transform: "rotate(45deg)" }} /> تسجيل الخروج
              </li>
            </ul>
          </aside>

          {/*  المنطقة اليسرى العريضة */}
          <section className="dashboard-main-canaan">
            
            {/*  تبويب معلوماتي (Info) */}
            {activeTab === "info" && (
              <div className="tab-content-fade">
                <div className="main-content-header mb-6">
                  <h1 className="greeting-text">مرحباً، {user.name.split(" ")[0]} 👋</h1>
                  <p className="sub-greeting">أهلاً بكِ مجدداً في لوحة تحكم حسابكِ الشخصي على منصة كنعان.</p>
                </div>

                <div className="stats-cards-grid mb-8">
                  <div className="stat-card-canaan">
                    <div className="stat-icon-box"><Calendar size={18} /></div>
                    <div className="stat-info">
                      <span>عضو منذ</span>
                      <p className="stat-value">{user.memberSince}</p>
                    </div>
                  </div>
                  <div className="stat-card-canaan">
                    <div className="stat-icon-box"><Package size={18} /></div>
                    <div className="stat-info">
                      <span>عدد الطلبات</span>
                      <p className="stat-value">{user.stats.totalOrders} <span className="stat-unit">طلب</span></p>
                    </div>
                  </div>
                  <div className="stat-card-canaan">
                    <div className="stat-icon-box"><DollarSign size={18} /></div>
                    <div className="stat-info">
                      <span>مجموع المشتريات</span>
                      <p className="stat-value">{user.stats.totalSpentILS.toFixed(2)} <span className="stat-unit">شيكل</span></p>
                    </div>
                  </div>
                  <div className="stat-card-canaan">
                    <div className="stat-icon-box"><Heart size={18} /></div>
                    <div className="stat-info">
                      <span>المفضلة</span>
                      <p className="stat-value">{user.stats.favoritesCount} <span className="stat-unit">عناصر</span></p>
                    </div>
                  </div>
                </div>

                <div className="dashboard-section-canaan">
                  <div className="section-header-canaan">
                    <h2>البيانات الشخصية المسجلة</h2>
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-gray-100 flex flex-col gap-3 text-sm text-gray-600">
                    <p><strong>الاسم بالكامل:</strong> {user.name}</p>
                    <p><strong>البريد الإلكتروني:</strong> {user.email}</p>
                    <p><strong>رقم الهاتف:</strong> {user.phone}</p>
                  </div>
                </div>
              </div>
            )}

            {/*  تبويب الطلبات (Orders) */}
            {activeTab === "orders" && (
              <div className="dashboard-section-canaan tab-content-fade">
                <div className="section-header-canaan">
                  <div>
                    <h2>سجل الطلبات الشخصية</h2>
                    <p className="section-subtitle-canaan">تتبع حالة طلباتك الحالية وتفاصيل مشترياتك السابقة</p>
                  </div>
                </div>

                {loadingOrders ? (
                  <div className="text-center py-8 text-xs font-bold text-gray-400">جاري جلب سجل طلباتك...</div>
                ) : (
                  <div className="orders-list-canaan">
                    {orders.map((order) => {
                      const orderDetails = {
                        "ORD-2026-001": { title: "شال مطرز كنعاني + قطع أخرى", count: 3 },
                        "ORD-2026-002": { title: "زيت زيتون بكر ممتاز", count: 1 },
                        "ORD-2026-003": { title: "صندوق هدايا تراثي خشب", count: 2 }
                      }[order._id] || { title: "منتجات محلية متنوعة", count: 1 };

                      return (
                        <div key={order._id} className="modern-order-card">
                          <div className="order-main-details">
                            <div className="order-package-icon">
                              <Package size={22} className="text-amber-800" />
                            </div>
                            <div className="order-text-meta">
                              <div className="order-id-date-row">
                                <span className="modern-order-id">{order._id}</span>
                                <span className="modern-order-divider">•</span>
                                <span className="modern-order-date">{order.createdAt}</span>
                              </div>
                              <h4 className="modern-order-title">{orderDetails.title}</h4>
                              <p className="modern-order-count">عدد العناصر: {orderDetails.count} قطع</p>
                            </div>
                          </div>

                          <div className="order-status-price-zone">
                            <div className="price-status-block">
                              <span className={`status-badge tag-${order.status}`}>
                                {statusTranslations[order.status] || order.status}
                              </span>
                              <span className="modern-price-display">
                                {(order.totalAmount / 100).toFixed(2)} <span className="currency-unit">شيكل</span>
                              </span>
                            </div>
                            
                            <button className="modern-view-details-btn">
                              <span>تفاصيل الطلب</span>
                              <ChevronRight size={16} className="rotate-180" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/*  تبويب العناوين (Addresses) */}
            {activeTab === "addresses" && (
              <div className="dashboard-section-canaan tab-content-fade">
                <div className="section-header-canaan">
                  <h2>دفتر العناوين الشخصية والتوصيل</h2>
                </div>
                <div className="addresses-grid-canaan">
                  {addresses.map((addr, index) => (
                    <div key={index} className="address-card-canaan">
                      <div className="address-header-canaan">
                        <div className="address-type-info">
                          {addr.type === "المنزل" ? <Home size={15} /> : <Briefcase size={15} />}
                          <h3>{addr.type}</h3>
                        </div>
                        <div className="address-controls">
                          <Edit3 size={13} className="cursor-pointer hover:text-amber-700" />
                          <Trash2 size={13} className="cursor-pointer hover:text-rose-600" />
                        </div>
                      </div>
                      <p className="address-location">{addr.location}</p>
                      <p className="address-street">{addr.street}</p>
                      <p className="address-phone"><Phone size={12} /> {addr.phone}</p>
                    </div>
                  ))}
                  <div className="add-address-card-blank">
                    <Plus size={24} />
                    <p>إضافة عنوان توصيل جديد</p>
                  </div>
                </div>
              </div>
            )}

            {/*  تبويب إعدادات الحساب (Settings) */}
            {activeTab === "settings" && (
              <div className="dashboard-section-canaan tab-content-fade">
                <div className="section-header-canaan">
                  <h2>إعدادات الحساب وتغيير كلمة المرور</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-2">
                  
                  {/* فورم تعديل البيانات الأساسية - تم ربطه بالدالة الصحيحة المصلحة 🎯 */}
                  <form onSubmit={handleUpdateProfileSubmit} className="flex flex-col gap-4 bg-gray-50/40 border border-gray-100 rounded-2xl p-5">
                    <h3 className="text-xs font-bold text-[#1a3a1a] border-b border-gray-200/60 pb-2 mb-1 text-right">البيانات الأساسية</h3>
                    
                    <div className="flex flex-col gap-1 text-right">
                      <label className="text-xs font-bold text-gray-700">الاسم بالكامل</label>
                      <input 
                        type="text" 
                        className={`border rounded-xl p-2.5 text-sm bg-white outline-none transition-all text-right rtl ${
                          profileErrors.name 
                            ? 'border-red-500 focus:border-red-500 bg-red-50/30' 
                            : 'border-gray-200 focus:border-amber-700'
                        }`} 
                        value={nameState}
                        onChange={(e) => setNameState(e.target.value)}
                      />
                      {profileErrors.name && <span className="text-[11px] text-red-600 font-bold mt-0.5 text-right">{profileErrors.name}</span>}
                    </div>
                    
                    <div className="flex flex-col gap-1 text-right">
                      <label className="text-xs font-bold text-gray-700">رقم الهاتف</label>
                      <input 
                        type="text" 
                        className={`border rounded-xl p-2.5 text-sm bg-white font-mono outline-none transition-all text-left placeholder:text-right ${
                          profileErrors.phone 
                            ? 'border-red-500 focus:border-red-500 bg-red-50/30' 
                            : 'border-gray-200 focus:border-amber-700'
                        }`} 
                        style={{ direction: "ltr" }}
                        placeholder="أدخل رقم الهاتف (مثلاً 0599123456)"
                        value={phoneState} 
                        onChange={(e) => setPhoneState(e.target.value)}
                      />
                      {profileErrors.phone && <span className="text-[11px] text-red-600 font-bold mt-0.5 text-right" style={{ direction: "rtl" }}>{profileErrors.phone}</span>}
                    </div>

                    <button 
                      type="submit"
                      disabled={savingProfile}
                      className="bg-[#1a3a1a] text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-opacity-90 transition-all mt-2 self-start disabled:opacity-50"
                    >
                      {savingProfile ? "جاري الحفظ..." : "حفظ التغييرات الأساسية"}
                    </button>
                  </form>

                  {/* فورم تعديل أمان الحساب */}
                  <form onSubmit={handleUpdatePassword} className="flex flex-col gap-4 bg-gray-50/40 border border-gray-100 rounded-2xl p-5">
                    <h3 className="text-xs font-bold text-[#1a3a1a] border-b border-gray-200/60 pb-2 mb-1 text-right">أمان الحساب</h3>
                    
                    <div className="flex flex-col gap-1 text-right">
                      <label className="text-xs font-bold text-gray-700">كلمة المرور الحالية</label>
                      <div className="relative w-full">
                        <input 
                          type={showCurrentPassword ? "text" : "password"} 
                          className={`w-full border rounded-xl p-2.5 pl-10 text-sm bg-white outline-none transition-all text-right rtl ${
                            passwordErrors.currentPassword 
                              ? 'border-red-500 focus:border-red-500 bg-red-50/30' 
                              : 'border-gray-200 focus:border-amber-700'
                          }`} 
                          placeholder="اكتب كلمة المرور الحالية" 
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                        />
                        <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" onClick={() => setShowCurrentPassword(!showCurrentPassword)}>
                          {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {passwordErrors.currentPassword && <span className="text-[11px] text-red-600 font-bold mt-0.5 text-right">{passwordErrors.currentPassword}</span>}
                    </div>

                    <div className="flex flex-col gap-1 text-right">
                      <label className="text-xs font-bold text-gray-700">كلمة المرور الجديدة</label>
                      <div className="relative w-full">
                        <input 
                          type={showNewPassword ? "text" : "password"} 
                          className={`w-full border rounded-xl p-2.5 pl-10 text-sm bg-white outline-none transition-all text-right rtl ${
                            passwordErrors.newPassword 
                              ? 'border-red-500 focus:border-red-500 bg-red-50/30' 
                              : 'border-gray-200 focus:border-amber-700'
                          }`} 
                          placeholder="8 أحرف، حرف كبير ورقم على الأقل" 
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" onClick={() => setShowNewPassword(!showNewPassword)}>
                          {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {passwordErrors.newPassword && <span className="text-[11px] text-red-600 font-bold mt-0.5 text-right">{passwordErrors.newPassword}</span>}
                    </div>

                    <div className="flex flex-col gap-1 text-right">
                      <label className="text-xs font-bold text-gray-700">تأكيد كلمة المرور الجديدة</label>
                      <div className="relative w-full">
                        <input 
                          type={showConfirmPassword ? "text" : "password"} 
                          className={`w-full border rounded-xl p-2.5 pl-10 text-sm bg-white outline-none transition-all text-right rtl ${
                            passwordErrors.confirmPassword 
                              ? 'border-red-500 focus:border-red-500 bg-red-50/30' 
                              : 'border-gray-200 focus:border-amber-700'
                          }`} 
                          placeholder="أعد كتابة كلمة المرور الجديدة للتأكيد" 
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                          {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {passwordErrors.confirmPassword && <span className="text-[11px] text-red-600 font-bold mt-0.5 text-right">{passwordErrors.confirmPassword}</span>}
                    </div>

                    <button 
                      type="submit"
                      disabled={savingPassword}
                      className="bg-amber-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-amber-800 transition-all mt-2 self-start disabled:opacity-50"
                    >
                      {savingPassword ? "جاري التحديث..." : "تحديث كلمة المرور"}
                    </button>
                  </form>
                </div>
              </div>
            )}

          </section>
        </main>
      </div>

      <ConfirmationModal 
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmSaveProfile}
        title="تأكيد حفظ التعديلات"
        message="هل أنتِ متأكدة من رغبتكِ في حفظ التغييرات الجديدة على بيانات حسابكِ الشخصية؟"
        confirmText="نعم، احفظ التغييرات"
      />

      {/*  الـ Toast الاحترافي المتناسق مع ألوان كنعان */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-[#1a3a1a] text-white px-5 py-3 rounded-xl shadow-lg text-xs font-bold z-[99999] animate-bounce rtl">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
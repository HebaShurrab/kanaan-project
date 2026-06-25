
import React, { useState } from "react";
import "./CustomerManagement.css";
import {
  Search,
  Users,
  User,
  Mail,
  Phone,
  Calendar,
  ShoppingBag,
  MapPin,
  ShieldCheck,
  Eye
} from "lucide-react";

const initialCustomers = [
  {
    _id: "USR-9901",
    name: "هبة شورب",
    email: "heba@example.ps",
    phone: "+970599123456",
    role: "customer",
    createdAt: "2026-01-15",
    totalOrders: 4,
    totalSpent: 48000, // 480.00 شيكل
    address: "غزة، الرمال - بالقرب من ساحة الكتيبة"
  },
  {
    _id: "USR-9902",
    name: "أحمد النابلسي",
    email: "ahmed@example.ps",
    phone: "+970599765432",
    role: "customer",
    createdAt: "2026-03-22",
    totalOrders: 1,
    totalSpent: 7500, // 75.00 شيكل
    address: "نابلس، البلدة القديمة"
  },
  {
    _id: "USR-9903",
    name: "مريم المقدسي",
    email: "maryam@example.ps",
    phone: "+970592888111",
    role: "customer",
    createdAt: "2025-11-01",
    totalOrders: 12,
    totalSpent: 185000, // 1850.00 شيكل
    address: "القدس، الشيخ جراح"
  }
];

export default function CustomerManagement() {
  const [customers] = useState(initialCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState(initialCustomers[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = customers.filter((customer) => {
    if (customer.role === "admin") return false;
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery);

    return matchesSearch;
  });

  return (
    <div className="customer-management-container">
      
      <section className="customer-details-card">
        <div className="card-header-with-icon">
          <Eye size={18} />
          <h2>ملف العميل المتقدم</h2>
        </div>

        {selectedCustomer ? (
          <div className="customer-details-content">
            {/* الهوية المصغرة */}
            <div className="customer-avatar-wrapper">
              <div className="avatar-circle">
                {selectedCustomer.name.charAt(0)}
              </div>
              <h3 className="customer-profile-name">{selectedCustomer.name}</h3>
              <span className="role-tag role-customer">
                زبون المنصة
              </span>
            </div>

            {/* تفاصيل الاتصال */}
            <div className="info-block-section">
              <h4 className="section-subtitle-with-icon"><User size={13} /> بيانات الحساب</h4>
              <div className="contact-item">
                <Mail size={14} className="text-gray-400" />
                <span className="text-xs text-gray-700">{selectedCustomer.email}</span>
              </div>
              <div className="contact-item mt-2">
                <Phone size={14} className="text-gray-400" />
                <span className="text-xs font-mono text-gray-700">{selectedCustomer.phone}</span>
              </div>
              <div className="contact-item mt-2">
                <Calendar size={14} className="text-gray-400" />
                <span className="text-xs text-gray-500">تاريخ الانضمام: {selectedCustomer.createdAt}</span>
              </div>
            </div>

            {/* إحصائيات النشاط التجاري للعميل */}
            <div className="info-block-section">
              <h4 className="section-subtitle-with-icon"><ShoppingBag size={13} /> ملخص النشاط</h4>
              <div className="stats-mini-grid">
                <div className="stat-box">
                  <span className="stat-label">عدد الطلبات</span>
                  <strong className="stat-value">{selectedCustomer.totalOrders}</strong>
                </div>
                <div className="stat-box">
                  <span className="stat-label">إجمالي المدفوعات</span>
                  <strong className="stat-value text-[#1a3a1a]">
                    {(selectedCustomer.totalSpent / 100).toFixed(2)} ₪
                  </strong>
                </div>
              </div>
            </div>

            {/* العنوان الافتراضي للشحن */}
            <div className="info-block-section">
              <h4 className="section-subtitle-with-icon"><MapPin size={13} /> عنوان التوصيل الافتراضي</h4>
              <p className="text-xs text-gray-600 bg-[#fdfcf9] p-3 border border-[#eae6dc]/60 rounded-xl leading-relaxed">
                {selectedCustomer.address}
              </p>
            </div>

            {/* معرف الأمان الداخلي */}
            <div className="customer-id-footer">
              <ShieldCheck size={13} className="text-gray-400" />
              <span>رقم العميل المرجعي: <b className="font-mono">{selectedCustomer._id}</b></span>
            </div>
          </div>
        ) : (
          <div className="no-customer-selected">
            <p>الرجاء اختيار أحد العملاء من الجدول لعرض ملفه التفصيلي.</p>
          </div>
        )}
      </section>

      {/* القسم الأيسر: جدول استعراض قائمة زبائن ومستخدمي المنصة */}
      <section className="customers-list-section">
        <div className="section-title-wrapper">
          <div className="title-flex">
            <Users />
            <h2>إدارة زبائن ومستخدمي كنعان</h2>
          </div>
          <span className="count-badge">
            {filteredCustomers.length} زبون متواجد
          </span>
        </div>

        {/* أداة البحث السريع النظيفة (تم استبعاد القائمة المنسدلة للرتب لعدم الحاجة لها) */}
        <div className="table-toolbar">
          <div className="search-wrapper w-full">
            <Search size={18} />
            <input
              className="search-input"
              placeholder="ابحث بالاسم، البريد أو رقم الهاتف..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* جدول البيانات الرئيسي للزبائن */}
        <div className="customers-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>الاسم والبريد الإلكتروني</th>
                <th>رقم الهاتف</th>
                <th>تاريخ التسجيل</th>
                <th>الطلبات</th>
                <th>إجمالي الإنفاق</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr 
                    key={customer._id}
                    className={selectedCustomer && selectedCustomer._id === customer._id ? "active-row" : ""}
                    onClick={() => setSelectedCustomer(customer)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>
                      <div className="customer-cell-name">{customer.name}</div>
                      <div className="customer-cell-email">{customer.email}</div>
                    </td>
                    <td className="font-mono text-xs text-gray-700">{customer.phone}</td>
                    <td className="text-xs text-gray-400">{customer.createdAt}</td>
                    <td className="text-center font-semibold text-xs">{customer.totalOrders}</td>
                    <td className="customer-spent-cell">{(customer.totalSpent / 100).toFixed(2)} ₪</td>
                    <td>
                      <button 
                        className="action-btn view"
                        onClick={(e) => {
                          e.stopPropagation(); 
                          setSelectedCustomer(customer);
                        }}
                        title="مشاهدة الملف الشخصي"
                      >
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-table-message">
                    لا يوجد زبائن يطابقون معايير البحث الحالية.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
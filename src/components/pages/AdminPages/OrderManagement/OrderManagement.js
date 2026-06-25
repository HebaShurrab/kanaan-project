import React, { useState } from "react";
import "./OrderManagement.css";
import {
  Search,
  ShoppingBag,
  User,
  Truck,
  Eye,
  ClipboardList,
  AlertCircle
} from "lucide-react";

const initialOrders = [
  {
    _id: "64a7b8c9d1e2f3a4b5c6d7e8",
    orderId: "ORD-2026-001",
    userId: { 
      _id: "usr_1",
      name: "هبة شورب", 
      email: "heba@example.ps", 
      phone: "+970599123456" 
    },
    items: [
      { productId: "1", name: "ثوب فلسطيني مطرز يدوي", quantity: 1, price: 12000 },
      { productId: "2", name: "زيت زيتون بكر ممتاز - 1 لتر", quantity: 2, price: 3500 }
    ],
    totalAmount: 19000,
    shippingAddress: {
      governorate: "غزة",
      city: "غزة",
      street: "الرمال - بالقرب من ساحة الكتيبة",
      phone: "+970599123456"
    },
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: "2026-06-10"
  },
  {
    _id: "64a7b8c9d1e2f3a4b5c6d7e9",
    orderId: "ORD-2026-002",
    userId: { 
      _id: "usr_2",
      name: "أحمد النابلسي", 
      email: "ahmed@example.ps", 
      phone: "+970592987654" 
    },
    items: [
      { productId: "3", name: "صندوق هدايا حرف يدوية خشبية", quantity: 1, price: 8500 }
    ],
    totalAmount: 8500,
    shippingAddress: {
      governorate: "خانيونس",
      city: "خانيونس",
      street: "وسط البلد - بجانب المسجد الكبير",
      phone: "+970592987654"
    },
    status: "processing",
    paymentStatus: "paid",
    createdAt: "2026-06-12"
  }
];

// 🗺️ قاموس ترجمة الحالات لضمان مرونة العرض في الجدول والقائمة الجانبية
const statusTranslations = {
  pending: "قيد الانتظار",
  processing: "قيد التنفيذ",
  shipped: "تم الشحن",
  delivered: "تم التوصيل",
  cancelled: "ملغي"
};

export default function OrderManagement() {
  const [orders, setOrders] = useState(initialOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(initialOrders[0] || null);

  const handleUpdateStatus = (id, newStatus) => {
    setOrders(orders.map(o => o._id === id ? { ...o, status: newStatus } : o));
    if (selectedOrder?._id === id) {
      setSelectedOrder(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleUpdatePaymentStatus = (id, newPaymentStatus) => {
    setOrders(orders.map(o => o._id === id ? { ...o, paymentStatus: newPaymentStatus } : o));
    if (selectedOrder?._id === id) {
      setSelectedOrder(prev => ({ ...prev, paymentStatus: newPaymentStatus }));
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.userId.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.userId.phone.includes(searchTerm);
    return matchesSearch && (statusFilter === "all" || order.status === statusFilter);
  });

  return (
    <div className="order-management-container" dir="rtl">
      
      {/* 📥 بطاقة تفاصيل الطلب الفردي - يسار الشاشة */}
      <aside className="order-details-card">
        {selectedOrder ? (
          <>
            <div className="card-header-with-icon">
              <ShoppingBag size={18} className="text-[#1a3a1a]" />
              <h2>تفاصيل الطلب الفردي</h2>
            </div>

            <div className="order-details-content">
              <div className="order-id-badge">
                <span className="font-bold text-[#1a3a1a]">{selectedOrder.orderId}</span>
                <span>{selectedOrder.createdAt}</span>
              </div>

              <div className="info-block-section">
                <div className="section-subtitle-with-icon">
                  <User size={14} />
                  <span>بيانات الزبون</span>
                </div>
                <div className="text-xs text-gray-700 flex flex-col gap-1 pr-1">
                  <p><strong>الاسم:</strong> {selectedOrder.userId.name}</p>
                  <p><strong>الهاتف:</strong> {selectedOrder.userId.phone}</p>
                  <p><strong>البريد:</strong> {selectedOrder.userId.email}</p>
                </div>
              </div>

              <div className="info-block-section">
                <div className="section-subtitle-with-icon">
                  <Truck size={14} />
                  <span>العنوان والتوصيل</span>
                </div>
                <div className="text-xs text-gray-700 flex flex-col gap-1 pr-1">
                  <p><strong>المحافظة:</strong> {selectedOrder.shippingAddress.governorate}</p>
                  <p><strong>المدينة:</strong> {selectedOrder.shippingAddress.city}</p>
                  <p><strong>تفاصيل الشارع:</strong> {selectedOrder.shippingAddress.street}</p>
                </div>
              </div>

              <div className="info-block-section">
                <div className="section-subtitle-with-icon">
                  <ClipboardList size={14} />
                  <span>المنتجات المطلوبة</span>
                </div>
                <div className="order-items-mini-list">
                  {selectedOrder.items.map((item, index) => (
                    <div className="mini-item-row" key={index}>
                      <div className="mini-item-info">
                        <span className="mini-item-name">{item.name}</span>
                        <span className="mini-item-qty">الكمية: {item.quantity}</span>
                      </div>
                      <span className="mini-item-price">
                        {((item.price * item.quantity) / 100).toFixed(2)} ₪
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="total-amount-row">
                <span>المبلغ الإجمالي المالي:</span>
                <span className="text-base text-[#2a6c2a] font-mono">
                  {(selectedOrder.totalAmount / 100).toFixed(2)} ₪
                </span>
              </div>

              <div className="form-group mt-2">
                <label>تعديل حالة الطلب:</label>
                <select
                  className="order-select-input"
                  value={selectedOrder.status}
                  onChange={(e) => handleUpdateStatus(selectedOrder._id, e.target.value)}
                >
                  <option value="pending">قيد الانتظار</option>
                  <option value="processing">قيد التنفيذ</option>
                  <option value="shipped">تم الشحن</option>
                  <option value="delivered">تم التوصيل</option>
                  <option value="cancelled">ملغي</option>
                </select>
              </div>

              <div className="form-group">
                <label>تعديل حالة الدفع:</label>
                <select
                  className="order-select-input"
                  value={selectedOrder.paymentStatus}
                  onChange={(e) => handleUpdatePaymentStatus(selectedOrder._id, e.target.value)}
                >
                  <option value="unpaid">غير مدفوع</option>
                  <option value="paid">مدفوع</option>
                </select>
              </div>

              <button 
              className="bg-amber-700 text-white text-xs font-bold py-2 px-4 rounded-xl hover:bg-amber-800 transition-all"
              onClick={() => window.print()}
              >
              طباعة بوليصة الشحن 
              </button>

            </div>
          </>
        ) : (
          <div className="no-order-selected">
            <AlertCircle size={24} className="mx-auto mb-2 text-gray-300" />
            <p>الرجاء تحديد طلب من الجدول لعرض تفاصيله.</p>
          </div>
        )}
      </aside>

      {/*  قسم جدول الطلبات الكلي   */}
      <section className="orders-list-section">
        <div className="section-title-wrapper">
          <div className="title-flex">
            <ClipboardList size={22} />
            <h2>طلبات المنصة</h2>
          </div>
          <span className="count-badge">{filteredOrders.length} طلب</span>
        </div>

        <div className="table-toolbar">
          <div className="search-wrapper">
            <Search size={16} />
            <input
              type="text"
              className="search-input"
              placeholder="ابحث برقم الطلب، اسم الزبون..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">كل الحالات</option>
            <option value="pending">قيد الانتظار</option>
            <option value="processing">قيد التنفيذ</option>
            <option value="shipped">تم الشحن</option>
            <option value="delivered">تم التوصيل</option>
            <option value="cancelled">ملغي</option>
          </select>
        </div>

        <div className="orders-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>الزبون</th>
                <th>تاريخ الطلب</th>
                <th>الإجمالي</th>
                <th>حالة الطلب</th>
                <th>الدفع</th>
                <th>التحكم</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr 
                  key={order._id}
                  className={selectedOrder?._id === order._id ? "active-row" : ""}
                  onClick={() => setSelectedOrder(order)}
                  style={{ cursor: "pointer" }}
                >
                  <td className="font-bold">{order.orderId}</td>
                  <td>
                    <div className="customer-cell-name">{order.userId.name}</div>
                    <div className="customer-cell-phone">{order.userId.phone}</div>
                  </td>
                  <td className="text-xs text-gray-400">{order.createdAt}</td>
                  <td className="order-price-cell font-semibold">{(order.totalAmount / 100).toFixed(2)} ₪</td>
                  <td>
                    <span className={`status-badge tag-${order.status}`}>
                      {statusTranslations[order.status] || order.status}
                    </span>
                  </td>
                  <td>
                    <span className={`payment-badge is-${order.paymentStatus}`}>
                      {order.paymentStatus === "paid" ? "مدفوع" : "غير مدفوع"}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn view" onClick={(e) => { e.stopPropagation(); setSelectedOrder(order); }}>
                      <Eye size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
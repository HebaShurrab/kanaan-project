// src/services/couponService.js

export const couponService = {
  // دالة لفحص صلاحية الكوبون (حالياً وهمية ومجهزة للباك-إند)
  validateCoupon: async (code) => {
    return new Promise((resolve, reject) => {
      // بنعمل تأخير بسيط (نصف ثانية) عشان نعطي إحساس السيرفر الحقيقي والـ Loading
      setTimeout(() => {
        if (code.trim().toUpperCase() === 'GAZA') {
          // النتيجة الناجحة المتوقعة مستقبلاً من الباك-إند
          resolve({ code: 'GAZA', discountPercentage: 10 });
        } else {
          // النتيجة الفاشلة في حال الكوبون خاطئ
          reject(new Error('الكوبون غير صحيح أو منتهي'));
        }
      }, 500);
    });
  }
};
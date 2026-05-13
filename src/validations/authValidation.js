export const validateSignup = (formData) => {
    let errors = {};

 // التغيير هنا ليطابق الاسم الجديد
    if (!formData.name?.trim()) {
        errors.name = "الاسم مطلوب";
    } else if (formData.name.length < 2 || formData.name.length > 80) {
        errors.name = "يجب أن يكون الاسم بين 2 إلى 80 حرفاً";
    }

    // الإيميل: Valid email address
    const emailRegex = /\S+@\S+\.\S+/;
    if (!formData.email) {
        errors.email = "البريد الإلكتروني مطلوب";
    } else if (!emailRegex.test(formData.email)) {
        errors.email = "صيغة البريد الإلكتروني غير صحيحة";
    }

    // الهاتف: Palestinian phone format
    // مثال بسيط للتحقق من الأرقام الفلسطينية (تبدأ بـ 059 أو 056 وتتكون من 10 أرقام)
    const phoneRegex = /^(059|056)\d{7}$/; 
    if (!formData.phone) {
        errors.phone = "رقم الهاتف مطلوب";
    } else if (!phoneRegex.test(formData.phone)) {
        errors.phone = "يجب إدخال رقم هاتف فلسطيني صحيح (مثلاً 059xxxxxxx)";
    }

    // كلمة السر: Min 8 chars, 1 uppercase, 1 digit
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!formData.password) {
        errors.password = "كلمة السر مطلوبة";
    } else if (!passwordRegex.test(formData.password)) {
        errors.password = "يجب أن تكون 8 أحرف على الأقل، وتحتوي على حرف كبير ورقم";
    }

    // تأكيد كلمة السر (مهمة للـ Frontend)
    if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "كلمة السر غير متطابقة";
    }

    return errors;
};

export const validateLogin = (formData) => {
    let errors = {};

    // التحقق من البريد الإلكتروني
    if (!formData.email) {
        errors.email = "البريد الإلكتروني مطلوب";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = "صيغة البريد الإلكتروني غير صحيحة";
    }

    // التحقق من كلمة المرور (في تسجيل الدخول نكتفي بالتأكد أنها ليست فارغة)
    if (!formData.password) {
        errors.password = "كلمة المرور مطلوبة";
    }

    return errors;
};

// دالة التحقق الخاصة بنسيان كلمة المرور
export const validateForgotPassword = (formData) => {
    let errors = {};

    // التحقق من وجود البريد الإلكتروني
    if (!formData.email) {
        errors.email = "البريد الإلكتروني مطلوب لإرسال كود التحقق";
    } 
    // التحقق من صيغة البريد الإلكتروني باستخدام Regex
    else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = "صيغة البريد الإلكتروني غير صحيحة، يرجى التأكد منه";
    }

    return errors;
};



export const validateResetPassword = (formData) => {
    let errors = {};

    // 1. منطق كلمة المرور (نفس منطق الـ Signup)
    if (!formData.newPassword) {
        errors.newPassword = "كلمة المرور الجديدة مطلوبة";
    } else if (formData.newPassword.length < 8) {
        errors.newPassword = "يجب أن تكون كلمة المرور 8 خانات على الأقل";
    } 
    // إذا كنتِ تستخدمين Regex لفحص القوة (أحرف كبيرة، صغيرة، وأرقام)
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])/.test(formData.newPassword)) {
        errors.newPassword = "يجب أن تحتوي على حروف كبيرة، صغيرة، وأرقام";
    }

    // 2. منطق التطابق
    if (!formData.confirmPassword) {
        errors.confirmPassword = "يرجى تأكيد كلمة المرور";
    } else if (formData.confirmPassword !== formData.newPassword) {
        errors.confirmPassword = "كلمات المرور غير متطابقة!";
    }

    return errors;
};
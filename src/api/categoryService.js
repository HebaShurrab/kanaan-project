// 

import { storage } from '../utils/localStorage';
import { categoriesData } from '../mock/categoryMock';

const CATEGORIES_STORAGE_KEY = 'kanaan_categories';

export const categoryService = {
  // جلب كل التصنيفات المتاحة بالمنصة
  getAllCategories: async () => {
    let categories = storage.get(CATEGORIES_STORAGE_KEY);
    if (!categories) {
      storage.set(CATEGORIES_STORAGE_KEY, categoriesData);
      categories = categoriesData;
    }
    return categories;
  },

  // حفظ مصفوفة تصنيفات كاملة (أو مزامنة القائمة)
  saveAllCategories: async (categories) => {
    return storage.set(CATEGORIES_STORAGE_KEY, categories);
  },

  // جلب المعرف الأول للتصنيفات لضبط الحالة الافتراضية للفورم
  getDefaultCategoryId: async () => {
    const categories = await categoryService.getAllCategories();
    return categories[0]?._id || "";
  }
};
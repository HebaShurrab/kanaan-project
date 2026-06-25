import { storage } from '../utils/localStorage';
import { productsData } from '../mock/productsData';

const PRODUCTS_STORAGE_KEY = 'kanaan_products';

export const productService = {
  // جلب كافة المنتجات من المخزن
  getProducts: async () => {
    let products = storage.get(PRODUCTS_STORAGE_KEY);
    if (!products) {
      storage.set(PRODUCTS_STORAGE_KEY, productsData);
      products = productsData;
    }
    return products;
  },

  // حفظ قائمة المنتجات كاملة (مزامنة)
  saveAllProducts: async (products) => {
    return storage.set(PRODUCTS_STORAGE_KEY, products);
  },

  // إضافة منتج تراثي جديد للمنصة
  addProduct: async (newProductData, currentProducts) => {
    const newProduct = {
      _id: `prod_${Date.now()}`,
      averageRating: 5.0,
      reviewCount: 0,
      ...newProductData
    };
    const updatedList = [newProduct, ...currentProducts];
    storage.set(PRODUCTS_STORAGE_KEY, updatedList);
    return { newProduct, updatedList };
  },

  // تحديث بيانات منتج موجود بالمنصة
  updateProduct: async (productId, updatedData, currentProducts) => {
    const updatedList = currentProducts.map((prod) => {
      if (prod._id === productId) {
        return { ...prod, ...updatedData };
      }
      return prod;
    });
    storage.set(PRODUCTS_STORAGE_KEY, updatedList);
    return updatedList;
  },

  // حذف منتج نهائياً من المنصة
  deleteProduct: async (productId, currentProducts) => {
    const updatedList = currentProducts.filter((product) => product._id !== productId);
    storage.set(PRODUCTS_STORAGE_KEY, updatedList);
    return updatedList;
  },

  // 🚀 الدالة الجديدة المضافة لصفحة التفاصيل متناسقة مئة بالمئة ومحمية من أخطاء السكوب والـ ESLint
  getProductById: async (productId) => {
    try {
      // استدعاء دالة الجلب المباشرة من الكائن المصدر
      const allProducts = await productService.getProducts();
      
      if (!allProducts || !Array.isArray(allProducts)) {
        return { product: null, relatedProducts: [] };
      }

      const foundProduct = allProducts.find(
        item => String(item._id || item.id) === String(productId)
      );

      if (!foundProduct) {
        return { product: null, relatedProducts: [] };
      }

      // حساب معرف القسم التراثي للمنتج الحالي
      const getCategoryIdentifier = (prod) => {
        if (!prod) return '';
        if (prod.category && typeof prod.category === 'object') {
          return String(prod.category._id || prod.category.id || prod.category.name || '').toLowerCase().trim();
        }
        return String(prod.categoryId || prod.category || '').toLowerCase().trim();
      };

      const currentProductCat = getCategoryIdentifier(foundProduct);

      // تصفية المنتجات ذات الصلة بحسب القسم أو الاسم الهجائي
      const related = allProducts
        .filter(item => {
          const itemId = item._id || item.id;
          const currentId = foundProduct._id || foundProduct.id;
          if (String(itemId) === String(currentId)) return false;

          const itemCat = getCategoryIdentifier(item);
          if (itemCat === currentProductCat && currentProductCat !== '' && itemCat !== 'all') {
            return true;
          }

          const itemCatName = typeof item.category === 'object' ? String(item.category.name || '') : String(item.category || '');
          const currentCatName = typeof foundProduct.category === 'object' ? String(foundProduct.category.name || '') : String(foundProduct.category || '');
          
          return itemCatName && currentCatName && itemCatName.toLowerCase().trim() === currentCatName.toLowerCase().trim();
        })
        .sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
          const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
          return dateA - dateB;
        })
        .slice(0, 8);

      if (related.length > 0) {
        return { product: foundProduct, relatedProducts: related };
      }

      // خطة الدعم الاحتياطية في حال عدم وجود منتجات في نفس القسم
      const absoluteFallback = allProducts
        .filter(item => String(item._id || item.id) !== String(foundProduct._id || foundProduct.id))
        .sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
          const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
          return dateA - dateB;
        })
        .slice(0, 8);

      return { product: foundProduct, relatedProducts: absoluteFallback };
      
    } catch (error) {
      console.error("Error inside getProductById service:", error);
      return { product: null, relatedProducts: [] };
    }
  }
};
// import { storage } from '../utils/localStorage';

// const CART_STORAGE_KEY = 'kanaan_cart_items';

// export const cartService = {
//   // 1. جلب عناصر السلة من اللوكال ستورج
//   getCart: async () => {
//     const items = storage.get(CART_STORAGE_KEY) || [];
//     return { items }; // بنلفها بكائن فيه items عشان نقلد شكل بيانات الباك-إند المستقبلية
//   },

//   // 2. حفظ السلة كاملة
//   saveCart: async (items) => {
//     storage.set(CART_STORAGE_KEY, items);
//     return { items };
//   }
// };

import { storage } from '../utils/localStorage';

const CART_KEY = 'kanaan_cart_items';

export const cartService = {
  getCart: async () => {
    const items = storage.get(CART_KEY) || [];
    return { items };
  },

  addToCart: async (productId, quantity, fullProduct, index = null) => {
    let items = storage.get(CART_KEY) || [];
    const existingItem = items.find(item => item._id === productId);

    if (existingItem) {
      items = items.map(item => 
        item._id === productId ? { ...item, quantity: item.quantity + quantity } : item
      );
    } else {
      const newItem = { ...fullProduct, quantity };
      if (index !== null) {
        items.splice(index, 0, newItem); // للاستعادة في نفس المكان
      } else {
        items.push(newItem);
      }
    }
    storage.set(CART_KEY, items);
    return { items };
  },

  updateQuantity: async (productId, newQuantity) => {
    let items = storage.get(CART_KEY) || [];
    items = items.map(item => 
      item._id === productId ? { ...item, quantity: newQuantity } : item
    );
    storage.set(CART_KEY, items);
    return { items };
  },

  removeFromCart: async (productId) => {
    let items = storage.get(CART_KEY) || [];
    items = items.filter(item => item._id !== productId);
    storage.set(CART_KEY, items);
    return { items };
  }
};
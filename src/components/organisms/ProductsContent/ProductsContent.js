import React, { useState, useEffect } from 'react';
import FiltersSidebar from '../FiltersSidebar/FiltersSidebar'; 
import { createPortal } from 'react-dom';
import ProductsToolbar from '../ProductsToolbar/ProductsToolbar';
import ProductsGrid from '../ProductsGrid/ProductsGrid';
import { productsData } from '../../../mock/productsData'; 
import { categoriesData } from '../../../mock/categoryMock';
import { Filter, X } from 'lucide-react';
import './ProductsContent.css';

const CATEGORIES_STORAGE_KEY = 'kanaan_categories';
const PRODUCTS_STORAGE_KEY = 'kanaan_products';

const ProductsContent = ({ activeCategory, onAddToCart }) => {
  const [maxPrice, setMaxPrice] = useState(500);
  const [tempPrice, setTempPrice] = useState(500);
  const [sortBy, setSortBy] = useState('latest');
  const [inStockOnly, setInStockOnly] = useState(false);
  
  const [selectedExtraFilters, setSelectedExtraFilters] = useState({});
  const [tempExtraFilters, setTempExtraFilters] = useState({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const [categoriesList, setCategoriesList] = useState([]);
  const [liveProducts, setLiveProducts] = useState([]);

  useEffect(() => {
    const savedCategories = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (savedCategories) {
      setCategoriesList(JSON.parse(savedCategories));
    } else {
      setCategoriesList(categoriesData);
    }

    const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (savedProducts) {
      setLiveProducts(JSON.parse(savedProducts));
    } else {
      setLiveProducts(productsData);
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsData));
    }

    setSelectedExtraFilters({});
    setTempExtraFilters({});
    setMaxPrice(500);
    setTempPrice(500);
    setInStockOnly(false);
    setSortBy('latest');
    setIsFilterOpen(false);
  }, [activeCategory]);


  const getActiveCategoryName = () => {
    if (activeCategory === 'all') return 'الكل';
    const found = categoriesList.find(cat => cat._id === activeCategory);
    return found ? found.name : 'قسم مخصص';
  };
const getFilteredAndSortedProducts = () => {
    
    let result = liveProducts.filter(product => {
      const matchCategory = 
        activeCategory === 'all' || 
        (product.category && product.category._id === activeCategory); 
      
      const matchPrice = product.price <= (maxPrice * 100);
      const matchStock = !inStockOnly || (product.stockQuantity && product.stockQuantity > 0);

      return matchCategory && matchPrice && matchStock;
    });

    if (selectedExtraFilters && typeof selectedExtraFilters === 'object' && Object.keys(selectedExtraFilters).length > 0) {
      
      Object.keys(selectedExtraFilters).forEach((attrName) => {
        const allowedValues = selectedExtraFilters[attrName] || [];
        
        if (Array.isArray(allowedValues) && allowedValues.length > 0) {
          result = result.filter((product) => {
            
            const productAttrVal = product.attributes?.[attrName];

            if (productAttrVal === undefined || productAttrVal === null) return false;

            const productValuesArray = Array.isArray(productAttrVal) ? productAttrVal : [productAttrVal];

            const normalizedAllowedValues = allowedValues.map(v => v.toString().trim().toLowerCase());
            const normalizedProductValues = productValuesArray.map(v => v.toString().trim().toLowerCase());

            return normalizedProductValues.some(val => normalizedAllowedValues.includes(val));
          });
        }
      });
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }

    return result;
  };
  const processedProducts = getFilteredAndSortedProducts();
  const totalFilteredCount = processedProducts.length;

  const handleApplyFilters = () => {
    setMaxPrice(tempPrice);
    setSelectedExtraFilters(tempExtraFilters); 
    setIsFilterOpen(false);
  };

  return (
    <div className="products-content-layout" dir="rtl">
      
      {/* استخدام الـ Portal في الجوال */}
      {isFilterOpen && typeof window !== 'undefined' && createPortal(
        <>
          <div 
            className="mobile-overlay"
            onClick={() => setIsFilterOpen(false)} 
          />
          
          <aside className={`sidebar-wrapper open`}>
            <div className="flex lg:hidden justify-between items-center mb-4 pb-2 border-b border-gray-100">
              <span className="font-bold text-gray-800 text-sm">خيارات التصفية</span>
              <button 
                onClick={() => setIsFilterOpen(false)}
                className="p-1.5 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <FiltersSidebar 
              activeCategory={activeCategory} 
              maxPrice={tempPrice} 
              setMaxPrice={setTempPrice}
              sortBy={sortBy}
              setSortBy={setSortBy}
              inStockOnly={inStockOnly}
              setInStockOnly={setInStockOnly}
              selectedExtraFilters={tempExtraFilters}
              setSelectedExtraFilters={setTempExtraFilters}
              onApply={handleApplyFilters} 
            />
          </aside>
        </>,
        document.body
      )}

      <div className="lg:hidden mb-4 flex justify-end">
        <button 
          onClick={() => setIsFilterOpen(true)}
          className="flex items-center gap-2 bg-[#2a6c2d] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-[#1f4d1f] transition-all"
        >
          <Filter size={16} />
          تصفية المنتجات
        </button>
      </div>

      <ProductsToolbar 
        activeCategoryName={getActiveCategoryName()} 
        totalProducts={totalFilteredCount} 
      />
      
      <div className="products-main-grid">
        <aside className="sidebar-wrapper hidden lg:block">
          <FiltersSidebar 
            activeCategory={activeCategory} 
            maxPrice={tempPrice} 
            setMaxPrice={setTempPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
            inStockOnly={inStockOnly}
            setInStockOnly={setInStockOnly}
            selectedExtraFilters={tempExtraFilters}
            setSelectedExtraFilters={setTempExtraFilters}
            onApply={handleApplyFilters} 
          />
        </aside>

        <main className="grid-and-toolbar-wrapper">
          <ProductsGrid 
            products={processedProducts} 
            activeCategory={activeCategory}
            maxPrice={maxPrice}
            onAddToCart={onAddToCart}
          />
        </main>
      </div>
    </div>
  );
};

export default ProductsContent;
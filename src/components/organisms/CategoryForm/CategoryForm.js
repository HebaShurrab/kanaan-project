import React, { useState, useEffect } from 'react';
import { LuPlus, LuFolderPlus, LuCheck, LuX } from 'react-icons/lu';
import { availableIcons, getIconComponent } from '../../../utils/iconHelper';
import toast from 'react-hot-toast';

export default function CategoryForm({ 
  onSubmit, 
  isEditingId, 
  onCancelEdit,
  initialData 
}) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [slug, setSlug] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Package');
  
  // الخصائص الديناميكية (Attributes Builder)
  const [attributes, setAttributes] = useState([]); 
  const [attrName, setAttrName] = useState('');      
  const [attrType, setAttrType] = useState('string'); 
  const [attrRequired, setAttrRequired] = useState(false); 
  const [attrIsSelectable, setAttrIsSelectable] = useState(false); 
  
  const [optionInput, setOptionInput] = useState(''); 
  const [currentAttrOptions, setCurrentAttrOptions] = useState([]); 

  // الأخطاء والـ Validation
  const [formErrors, setFormErrors] = useState({ name: false }); 
  const [attrNameError, setAttrNameError] = useState(false);     
  const [optionInputError, setOptionInputError] = useState(false); 

  const ICONS_PER_PAGE = 10;
  const [iconPage, setIconPage] = useState(0);

  // تحديث الحقول فوراً عند اختيار تصنيف للتعديل
  useEffect(() => {
    if (isEditingId && initialData) {
      setName(initialData.name || '');
      setDesc(initialData.description || '');
      setSlug(initialData.slug || '');
      const targetIcon = initialData.icon || 'Package';
      setSelectedIcon(targetIcon);
      setAttributes(initialData.attributes || []);
      
      const iconIndex = availableIcons.findIndex(([iconName]) => iconName === targetIcon);
      setIconPage(iconIndex !== -1 ? Math.floor(iconIndex / ICONS_PER_PAGE) : 0);
    } else {
      resetForm();
    }
  }, [isEditingId, initialData]);

  const resetForm = () => {
    setName('');
    setDesc('');
    setSlug('');
    setSelectedIcon('Package');
    setAttributes([]);
    setCurrentAttrOptions([]);
    setOptionInput('');
    setAttrType('string');
    setIconPage(0);
    setFormErrors({ name: false });
    setAttrNameError(false);
    setOptionInputError(false);
  };

  const handleAddOption = () => {
    const trimmed = optionInput.trim();
    if (!trimmed) {
      setOptionInputError(true);
      toast.error('الرجاء كتابة اسم الخيار أولاً');
      return;
    }
    if (currentAttrOptions.includes(trimmed)) {
      toast.error('هذا الخيار مضاف بالفعل');
      return;
    }
    setCurrentAttrOptions([...currentAttrOptions, trimmed]);
    setOptionInput('');
    setOptionInputError(false);
  };

  const handleAddAttribute = () => {
    if (!attrName.trim()) {
      setAttrNameError(true);
      toast.error('الرجاء إدخال اسم الخاصية أولاً');
      return;
    }
    if (attrType === 'array' && currentAttrOptions.length === 0) {
      setOptionInputError(true);
      toast.error('الرجاء إضافة خيار واحد على الأقل للقائمة');
      return;
    }

    const newAttr = {
      name: attrName.trim(),
      type: attrType,
      required: attrRequired,
      isSelectable: attrIsSelectable,
      options: attrType === 'array' ? currentAttrOptions : [] 
    };

    setAttributes([...attributes, newAttr]);
    setAttrName('');
    setAttrNameError(false);
    setAttrType('string');
    setAttrRequired(false);
    setAttrIsSelectable(false);
    setCurrentAttrOptions([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormErrors({ name: true });
      toast.error('اسم التصنيف حقل إجباري');
      return;
    }
    
    onSubmit({ name, desc, slug, selectedIcon, attributes });
    if (!isEditingId) resetForm();
  };

  const totalPages = Math.ceil(availableIcons.length / ICONS_PER_PAGE);
  const visibleIcons = availableIcons.slice(iconPage * ICONS_PER_PAGE, (iconPage + 1) * ICONS_PER_PAGE);

  return (
    <section className="add-category-card">
      <div className="card-header-with-icon">
        <LuFolderPlus size={20} className="text-[#2a6c2a]" />
        <h2>{isEditingId ? 'تعديل التصنيف الحالي' : 'إضافة تصنيف جديد بالمنصة'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="category-form" noValidate>
        <div className="form-group">
          <label>اسم التصنيف <span className="text-red-500">*</span></label>
          <input
            type="text"
            placeholder="مثال: تحف خشبية، منتجات عناية"
            value={name}
            className={formErrors.name ? "border-red-500 bg-red-50/30 focus:border-red-500" : ""}
            onChange={(e) => {
              setName(e.target.value);
              if (e.target.value.trim()) setFormErrors({ name: false });
            }}
          />
          {formErrors.name && <span className="text-[11px] text-red-500 font-medium">يرجى كتابة اسم التصنيف الرئيسي أولاً</span>}
          
          <label className="mt-2">رابط القسم (Slug)</label>
          <input
            type="text"
            placeholder="اتركه فارغاً للتوليد التلقائي أو اكتبه بالإنجليزية"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />

          <label className="mt-2">وصف التصنيف</label>
          <textarea
            placeholder="اكتب وصفاً مختصراً..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows="3"
            className="category-textarea-input"
          />
          
          {/* Attributes Builder */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <label className="font-bold text-[#2a6c2a] text-sm block mb-2">منشئ الخصائص الديناميكية (Attributes Builder)</label>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 mb-3 text-right">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">اسم الخاصية</label>
                <input 
                  type="text" 
                  value={attrName} 
                  className={`w-full text-xs p-2 border rounded-lg bg-white outline-none ${attrNameError ? "border-red-500" : "border-gray-300"}`}
                  onChange={(e) => { setAttrName(e.target.value); if(e.target.value.trim()) setAttrNameError(false); }}
                />
              </div>
              
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">نوع البيانات</label>
                <select value={attrType} onChange={(e) => { setAttrType(e.target.value); if(e.target.value !== 'array') setCurrentAttrOptions([]); }} className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white">
                  <option value="string">نص</option>
                  <option value="number">رقم</option>
                  <option value="array">قائمة خيارات</option>
                </select>
              </div>

              {attrType === 'array' && (
                <div className="md:col-span-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100 space-y-2">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={optionInput} 
                      className={`w-full text-xs p-2 border rounded-lg ${optionInputError ? "border-red-500" : "border-gray-300"}`}
                      onChange={(e) => { setOptionInput(e.target.value); if(e.target.value.trim()) setOptionInputError(false); }}
                    />
                    <button type="button" onClick={handleAddOption} className="bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs">إضافة</button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {currentAttrOptions.map((opt, oIdx) => (
                      <span key={oIdx} className="bg-white border border-emerald-200 text-emerald-800 text-[11px] px-2 py-0.5 rounded-md flex items-center gap-1">
                        {opt}
                        <button type="button" onClick={() => setCurrentAttrOptions(currentAttrOptions.filter((_, idx) => idx !== oIdx))} className="text-red-400 ml-1">×</button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="md:col-span-2 flex flex-col gap-4 mt-1 bg-white p-3 rounded-lg border border-gray-100">
                <div className="flex items-center gap-6 pb-2 border-b border-gray-50/50">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 cursor-pointer">
                    <input type="checkbox" checked={attrRequired} onChange={(e) => setAttrRequired(e.target.checked)} className="accent-[#2a6c2a]" />
                    <span>حقل إجباري</span>
                  </label>
                  <label className={`flex items-center gap-1.5 text-xs font-semibold text-gray-700 cursor-pointer ${attrType !== 'array' ? 'opacity-40' : ''}`}>
                    <input type="checkbox" checked={attrIsSelectable} disabled={attrType !== 'array'} onChange={(e) => setAttrIsSelectable(e.target.checked)} className="accent-[#2a6c2a]" />
                    <span>قابل للفلترة</span>
                  </label>
                </div>
                <div className="flex justify-end">
                  <button type="button" onClick={handleAddAttribute} className="bg-[#2a6c2a] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5">
                    <LuPlus size={14} /> إضافة الخاصية للقسم
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {attributes.map((attr, index) => (
                <span key={index} className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 text-slate-800 text-xs px-2.5 py-1 rounded-full">
                  <strong>{attr.name}</strong>
                  <button type="button" onClick={() => setAttributes(attributes.filter((_, idx) => idx !== index))} className="text-gray-400 hover:text-rose-600"><LuX size={12} /></button>
                </span>
              ))}
            </div>
          </div>

          {/* Icons Picker */}
          <label className="mt-4 block">أيقونة التصنيف</label>
          <div className="selected-icon-preview">
            {React.createElement(getIconComponent(selectedIcon), { size: 22, className: "text-[#2a6c2a]" })}
            <span>{selectedIcon}</span>
          </div>

          <div className="icons-grid">
            {visibleIcons.map(([iconName]) => {
              const Icon = getIconComponent(iconName);
              return (
                <button key={iconName} type="button" className={`icon-option ${selectedIcon === iconName ? 'active' : ''}`} onClick={() => setSelectedIcon(iconName)}>
                  <Icon size={18} />
                </button>
              );
            })}
          </div>

          <div className="icons-pagination">
            <button type="button" disabled={iconPage === 0} onClick={() => setIconPage((prev) => prev - 1)}>◀</button>
            <span className="text-xs font-semibold text-gray-500">{iconPage + 1} / {totalPages}</span>
            <button type="button" disabled={iconPage === totalPages - 1} onClick={() => setIconPage((prev) => prev + 1)}>▶</button>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-4">
          <button type="submit" className="submit-category-btn">
            {isEditingId ? <LuCheck size={18} /> : <LuPlus size={18} />}
            {isEditingId ? 'تحديث وتثبيت التعديلات' : 'حفظ وتثبيت التصنيف'}
          </button>
          {isEditingId && (
            <button type="button" onClick={() => { resetForm(); onCancelEdit(); }} className="text-xs text-gray-500 hover:text-rose-600 underline text-center py-1 cursor-pointer">
              إلغاء وضع التعديل
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
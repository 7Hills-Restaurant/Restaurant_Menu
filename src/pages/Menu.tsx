@@ .. @@
 import React, { useState, useEffect, useMemo } from 'react';
+import { useTranslation } from 'react-i18next';
 import axios from 'axios';
 import { Search, ChevronDown, Leaf, UtensilsCrossed } from 'lucide-react';

@@ .. @@
 const Menu: React.FC = () => {
   // --- State with Type Annotations ---
+  const { t, i18n } = useTranslation();
   const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
   const [menuCategories, setMenuCategories] = useState<Category[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [error, setError] = useState<string | null>(null);

@@ .. @@
       <div className="py-12 text-white bg-red-900">
         <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
           <div className="text-center">
-            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Our Menu</h1>
+            <h1 className="mb-4 text-4xl font-bold md:text-5xl">{t('menu.title')}</h1>
             <div className="w-24 h-1 mx-auto mb-6 bg-yellow-500"></div>
             <p className="text-xl text-gray-200">
-              Discover authentic Indian flavors crafted with traditional recipes
+              {t('menu.subtitle')}
             </p>
           </div>
         </div>
@@ .. @@
           <div className="relative mb-4">
             <Search className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" size={20} />
             <input
               type="text"
-              placeholder="Search for dishes..."
+              placeholder={t('menu.searchPlaceholder')}
               value={searchTerm}
               onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
               className="w-full py-3 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
@@ .. @@
                   }}
                   className="px-4 py-2 pr-8 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                 >
-                  <option value="all">All Categories</option>
+                  <option value="all">{t('menu.allCategories')}</option>
                   {menuCategories.map(category => (
-                    <option key={category._id} value={category.id_name}>{category.name}</option>
+                    <option key={category._id} value={category.id_name}>{category.name[i18n.language] || category.name}</option>
                   ))}
                 </select>
                 <ChevronDown className="absolute text-gray-400 transform -translate-y-1/2 right-2 top-1/2" size={16} />
@@ .. @@
                     onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedSubcategory(e.target.value)}
                     className="px-4 py-2 pr-8 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                   >
-                    <option value="all">All Subcategories</option>
+                    <option value="all">{t('menu.allSubcategories')}</option>
                     {getSubcategories().map(subcategory => (
                       <option key={subcategory} value={subcategory}>{subcategory}</option>
                     ))}
@@ .. @@
               <div className="flex p-1 bg-gray-100 rounded-lg">
                 <button onClick={() => setDietaryFilter('all')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${ dietaryFilter === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}> All </button>
-                <button onClick={() => setDietaryFilter('veg')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${ dietaryFilter === 'veg' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}><Leaf size={16} /> Veg </button>
-                <button onClick={() => setDietaryFilter('non-veg')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${ dietaryFilter === 'non-veg' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}><UtensilsCrossed size={16} /> Non-Veg </button>
+                <button onClick={() => setDietaryFilter('all')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${ dietaryFilter === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}> {t('menu.all')} </button>
+                <button onClick={() => setDietaryFilter('veg')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${ dietaryFilter === 'veg' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}><Leaf size={16} /> {t('menu.veg')} </button>
+                <button onClick={() => setDietaryFilter('non-veg')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${ dietaryFilter === 'non-veg' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}><UtensilsCrossed size={16} /> {t('menu.nonVeg')} </button>
               </div>
             </div>

@@ .. @@
             <div className="relative">
               <select value={sortBy} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value as typeof sortBy)} className="px-4 py-2 pr-8 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
-                <option value="name">Sort by Name</option>
-                <option value="price-low">Price: Low to High</option>
-                <option value="price-high">Price: High to Low</option>
+                <option value="name">{t('menu.sortByName')}</option>
+                <option value="price-low">{t('menu.priceLowToHigh')}</option>
+                <option value="price-high">{t('menu.priceHighToLow')}</option>
               </select>
               <ChevronDown className="absolute text-gray-400 transform -translate-y-1/2 right-2 top-1/2" size={16} />
             </div>
@@ .. @@
           {/* Results Count */}
           <div className="mt-4 text-sm text-gray-600">
-            Showing {filteredAndSortedItems.length} dish{filteredAndSortedItems.length !== 1 ? 'es' : ''}
+            {t('menu.showingResults', { count: filteredAndSortedItems.length })}
           </div>
         </div>
       </div>
@@ .. @@
         {filteredAndSortedItems.length === 0 ? (
           <div className="py-12 text-center">
             <Search size={48} className="mx-auto mb-4 text-gray-400" />
-            <h3 className="mb-2 text-xl font-semibold text-gray-600">No dishes found</h3>
-            <p className="text-gray-500">Try adjusting your search or filters</p>
+            <h3 className="mb-2 text-xl font-semibold text-gray-600">{t('menu.noDishesFound')}</h3>
+            <p className="text-gray-500">{t('menu.tryAdjusting')}</p>
           </div>
         ) : (
           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
@@ .. @@
                 </div>
                 <div className="p-4">
-                  <h3 className="mb-2 text-lg font-bold text-red-900 line-clamp-2">{item.name}</h3>
+                  <h3 className="mb-2 text-lg font-bold text-red-900 line-clamp-2">{item.name[i18n.language] || item.name}</h3>
                   <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
                     <span className="px-2 py-1 text-xs bg-gray-100 rounded">
-                      {item.category?.name}
+                      {item.category?.name[i18n.language] || item.category?.name}
                     </span>
                   </div>
                   {item.subcategory && (
import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Search, ChevronDown, Leaf, UtensilsCrossed } from 'lucide-react';

// --- Type Definitions ---
interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subcategory?: string;
  image?: string;
  isVeg: boolean;
  isAvailable: boolean;
  spiceLevel?: 'mild' | 'medium' | 'hot';
  allergens?: string[];
}

interface Category {
  _id: string;
  id_name: string;
  name: string;
  description?: string;
}

const Menu: React.FC = () => {
  // --- State with Type Annotations ---
  const { t, i18n } = useTranslation();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuCategories, setMenuCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high'>('name');

  // --- Data Fetching ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [itemsResponse, categoriesResponse] = await Promise.all([
          axios.get('/api/menu-items'),
          axios.get('/api/categories')
        ]);
        
        setMenuItems(itemsResponse.data);
        setMenuCategories(categoriesResponse.data);
      } catch (err) {
        setError('Failed to load menu data');
        console.error('Error fetching menu data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // --- Computed Values ---
  const getSubcategories = useMemo(() => {
    return () => {
      if (selectedCategory === 'all') {
        return [...new Set(menuItems.map(item => item.subcategory).filter(Boolean))];
      }
      return [...new Set(
        menuItems
          .filter(item => item.category === selectedCategory)
          .map(item => item.subcategory)
          .filter(Boolean)
      )];
    };
  }, [menuItems, selectedCategory]);

  const filteredAndSortedItems = useMemo(() => {
    let filtered = menuItems.filter(item => {
      // Search filter
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Category filter
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      
      // Subcategory filter
      const matchesSubcategory = selectedSubcategory === 'all' || item.subcategory === selectedSubcategory;
      
      // Dietary filter
      const matchesDietary = dietaryFilter === 'all' || 
                            (dietaryFilter === 'veg' && item.isVeg) ||
                            (dietaryFilter === 'non-veg' && !item.isVeg);

      return matchesSearch && matchesCategory && matchesSubcategory && matchesDietary && item.isAvailable;
    });

    // Sort items
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        default:
          return 0;
      }
    });

    return filtered;
  }, [menuItems, searchTerm, selectedCategory, selectedSubcategory, dietaryFilter, sortBy]);

  // --- Reset subcategory when category changes ---
  useEffect(() => {
    setSelectedSubcategory('all');
  }, [selectedCategory]);

  // --- Render Loading State ---
  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">{t('common.loading')}</div>;
  }

  // --- Render Error State ---
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-bold text-red-600">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="py-16 text-white bg-gradient-to-r from-orange-600 to-red-600">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">{t('menu.title')}</h1>
            <div className="w-24 h-1 mx-auto mb-6 bg-yellow-500"></div>
            <p className="text-xl text-gray-200">
              {t('menu.subtitle')}
            </p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="py-8 bg-white shadow-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" size={20} />
            <input
              type="text"
              placeholder={t('menu.searchPlaceholder')}
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="w-full py-3 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                  setSelectedCategory(e.target.value);
                }}
                className="px-4 py-2 pr-8 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              >
                <option value="all">{t('menu.allCategories')}</option>
                {menuCategories.map(category => (
                  <option key={category._id} value={category.id_name}>{category.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute text-gray-400 transform -translate-y-1/2 right-2 top-1/2" size={16} />
            </div>

            {/* Subcategory Filter */}
            {getSubcategories().length > 0 && (
              <div className="relative">
                <select
                  value={selectedSubcategory}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedSubcategory(e.target.value)}
                  className="px-4 py-2 pr-8 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="all">{t('menu.allSubcategories')}</option>
                  {getSubcategories().map(subcategory => (
                    <option key={subcategory} value={subcategory}>{subcategory}</option>
                  ))}
                </select>
                <ChevronDown className="absolute text-gray-400 transform -translate-y-1/2 right-2 top-1/2" size={16} />
              </div>
            )}

            {/* Dietary Filter */}
            <div className="flex p-1 bg-gray-100 rounded-lg">
              <button onClick={() => setDietaryFilter('all')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${ dietaryFilter === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}> {t('menu.all')} </button>
              <button onClick={() => setDietaryFilter('veg')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${ dietaryFilter === 'veg' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}><Leaf size={16} /> {t('menu.veg')} </button>
              <button onClick={() => setDietaryFilter('non-veg')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${ dietaryFilter === 'non-veg' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-gray-900' }`}><UtensilsCrossed size={16} /> {t('menu.nonVeg')} </button>
            </div>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center justify-between">
            <div className="relative">
              <select value={sortBy} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value as typeof sortBy)} className="px-4 py-2 pr-8 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
                <option value="name">{t('menu.sortByName')}</option>
                <option value="price-low">{t('menu.priceLowToHigh')}</option>
                <option value="price-high">{t('menu.priceHighToLow')}</option>
              </select>
              <ChevronDown className="absolute text-gray-400 transform -translate-y-1/2 right-2 top-1/2" size={16} />
            </div>

         {/* Results Count */}
         <div className="mt-4 text-sm text-gray-600">
            {t('menu.showingResults', { count: filteredAndSortedItems.length })}
         </div>
       </div>
     </div>
   </div>

      {/* Menu Items Grid */}
      <div className="py-12">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {filteredAndSortedItems.length === 0 ? (
          <div className="py-12 text-center">
            <Search size={48} className="mx-auto mb-4 text-gray-400" />
            <h3 className="mb-2 text-xl font-semibold text-gray-600">{t('menu.noDishesFound')}</h3>
            <p className="text-gray-500">{t('menu.tryAdjusting')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAndSortedItems.map((item) => (
              <div key={item._id} className="overflow-hidden transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg">
                {/* Item Image */}
                {item.image && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-cover w-full h-full transition-transform hover:scale-105"
                    />
                  </div>
                )}
                
                {/* Item Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <div className="flex items-center gap-1">
                      {item.isVeg ? (
                        <div className="w-4 h-4 border-2 border-green-500">
                          <div className="w-2 h-2 m-0.5 bg-green-500 rounded-full"></div>
                        </div>
                      ) : (
                        <div className="w-4 h-4 border-2 border-red-500">
                          <div className="w-2 h-2 m-0.5 bg-red-500 rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <p className="mb-3 text-sm text-gray-600 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-orange-600">₹{item.price}</span>
                    {item.spiceLevel && (
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        item.spiceLevel === 'mild' ? 'bg-green-100 text-green-800' :
                        item.spiceLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {item.spiceLevel}
                      </span>
                    )}
                  </div>
                  
                  {item.allergens && item.allergens.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs text-gray-500">
                        Allergens: {item.allergens.join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
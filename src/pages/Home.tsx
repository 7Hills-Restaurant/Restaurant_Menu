import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom'; // Removed this import
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { ArrowRight } from 'lucide-react';

// --- Types ---
interface FeaturedDish {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: {
    id: number;
    id_name: string;
    name: string;
  };
}

interface Category {
  id: number;
  id_name: string;
  name: string;
  description: string;
  image_url: string;
}

const Home: React.FC = () => {
  // --- State for Dynamic Data ---
  const { t, i18n } = useTranslation();
  const [featuredDishes, setFeaturedDishes] = useState<FeaturedDish[]>([]);
  const [menuCategories, setMenuCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // --- Fetch Data on Component Mount ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch featured dishes and menu categories in parallel
        const [dishesResponse, categoriesResponse] = await Promise.all([
          axios.get('/api/dishes/featured'),
          axios.get('/api/categories')
        ]);

        setFeaturedDishes(dishesResponse.data);
        setMenuCategories(categoriesResponse.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-orange-700">
        {/* Background Image Overlay */}
        <div 
          className="absolute inset-0 bg-black bg-opacity-40"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1936&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        
        <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="text-white">
              <h1 className="mb-6 text-5xl font-bold lg:text-6xl animate-fade-in">
                {t('hero.welcomeMessage')}
              </h1>
              <p className="mb-8 text-xl leading-relaxed text-orange-100">
                {t('hero.subtitle')}
              </p>
               <div className="flex flex-col gap-4 sm:flex-row">
                 <a
                   href="/menu"
                   className="flex items-center justify-center px-8 py-4 text-lg font-bold text-red-900 transition-all duration-300 transform bg-white rounded-full hover:bg-orange-50 hover:scale-105 group"
                 >
                   {t('hero.exploreMenu')}
                   <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                 </a>
                 <a
                   href="tel:+32470652489"
                   className="flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 transform border-2 border-white rounded-full hover:bg-white hover:text-red-900 hover:scale-105"
                 >
                   {t('hero.callNow')}
                 </a>
               </div>
            </div>
            
            <div className="relative">
              <div className="relative overflow-hidden bg-white rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Delicious Indian cuisine"
                  className="object-cover w-full h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-400 rounded-full opacity-60 animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-red-900 md:text-5xl">{t('featuredDishes.title')}</h2>
            <div className="w-24 h-1 mx-auto mb-6 bg-yellow-500"></div>
            <p className="max-w-3xl mx-auto text-xl text-gray-700">
              {t('featuredDishes.subtitle')}
            </p>
          </div>
          
          {loading && <p className="text-center">{t('common.loading')}</p>}
          {error && <p className="text-center text-red-500">{error}</p>}
          
          {!loading && !error && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredDishes.map((dish) => (
                <div key={dish.id} className="overflow-hidden transition-all duration-300 transform bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-105">
                  <div className="relative">
                    <img
                      src={dish.image_url}
                      alt={dish.name}
                      className="object-cover w-full h-64"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 text-sm font-bold text-white bg-red-600 rounded-full">
                        €{dish.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-3 text-2xl font-bold text-red-900">{dish.name}</h3>
                    <p className="mb-4 text-gray-600 line-clamp-3">{dish.description}</p>
                    <h4 className="mb-3 text-xl font-bold text-red-900">{dish.name}</h4>
                    <a
                      href={`/menu?category=${dish.category.id_name}`}
                      className="inline-flex items-center font-medium text-yellow-600 hover:text-yellow-700"
                    >
                     {t('featuredDishes.exploreFullMenu')} <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Menu Categories Section */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-red-900 md:text-5xl">{t('menuCategories.title')}</h2>
            <div className="w-24 h-1 mx-auto mb-6 bg-yellow-500"></div>
            <p className="max-w-3xl mx-auto text-xl text-gray-700">
              {t('menuCategories.subtitle')}
            </p>
          </div>

          {loading && <p className="text-center">{t('common.loading')}</p>}
          {error && <p className="text-center text-red-500">{error}</p>}

          {!loading && !error && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {menuCategories.map((category) => (
                <a
                  key={category.id}
                  href={`/menu?category=${category.id_name}`}
                  className="block overflow-hidden transition-all duration-300 transform bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 group"
                >
                  <div className="relative">
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="mb-2 text-xl font-bold text-white">{category.name}</h3>
                      <p className="text-sm text-gray-200 line-clamp-2">{category.description}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 text-white bg-red-900">
        <div className="max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">{t('cta.title')}</h2>
          <p className="mb-8 text-xl text-gray-200">
            {t('cta.subtitle')}
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-black transition-all duration-300 transform bg-yellow-500 rounded-full hover:bg-yellow-400 hover:scale-105"
            >
              {t('cta.contactUs')}
            </a>
            <a
              href="/menu"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-yellow-500 transition-all duration-300 transform border-2 border-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black hover:scale-105"
            >
              {t('cta.viewFullMenu')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
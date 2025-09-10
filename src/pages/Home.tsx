@@ .. @@
 import React, { useState, useEffect } from 'react';
 // import { Link } from 'react-router-dom'; // Removed this import
+import { useTranslation } from 'react-i18next';
 import axios from 'axios';
 import { ArrowRight } from 'lucide-react';

@@ .. @@
 const Home: React.FC = () => {
   // --- State for Dynamic Data ---
+  const { t, i18n } = useTranslation();
   const [featuredDishes, setFeaturedDishes] = useState<FeaturedDish[]>([]);
   const [menuCategories, setMenuCategories] = useState<Category[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [error, setError] = useState<string | null>(null);

@@ .. @@
           <div className="grid items-center gap-12 lg:grid-cols-2">
             <div className="text-white">
               <h1 className="mb-6 text-5xl font-bold lg:text-6xl animate-fade-in">
-                Welcome to
+                {t('hero.welcomeMessage').split(' ').slice(0, 2).join(' ')}
                 <span className="block text-yellow-300">7 Hills</span>
-                <span className="text-3xl lg:text-4xl">Indian Restaurant</span>
+                <span className="text-3xl lg:text-4xl">{t('hero.welcomeMessage').split(' ').slice(-2).join(' ')}</span>
               </h1>
               <p className="mb-8 text-xl leading-relaxed text-orange-100">
-                Experience the authentic flavors of India in the heart of Leuven. 
-                From aromatic spices to traditional recipes, we bring you a culinary 
-                journey that celebrates the rich heritage of Indian cuisine.
+                {t('hero.subtitle')}
               </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <a
                    href="/menu"
                    className="flex items-center justify-center px-8 py-4 text-lg font-bold text-red-900 transition-all duration-300 transform bg-white rounded-full hover:bg-orange-50 hover:scale-105 group"
                  >
-                   Explore Menu
+                   {t('hero.exploreMenu')}
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  <a
                    href="tel:+32470652489"
                    className="flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 transform border-2 border-white rounded-full hover:bg-white hover:text-red-900 hover:scale-105"
                  >
-                   Call Now
+                   {t('hero.callNow')}
                  </a>
                </div>
             </div>
@@ .. @@
         <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
           <div className="mb-16 text-center">
-            <h2 className="mb-4 text-4xl font-bold text-red-900 md:text-5xl">Featured Dishes</h2>
+            <h2 className="mb-4 text-4xl font-bold text-red-900 md:text-5xl">{t('featuredDishes.title')}</h2>
             <div className="w-24 h-1 mx-auto mb-6 bg-yellow-500"></div>
             <p className="max-w-3xl mx-auto text-xl text-gray-700">
-              Discover our most popular dishes that showcase the authentic flavors of India
+              {t('featuredDishes.subtitle')}
             </p>
           </div>
           
-          {loading && <p className="text-center">Loading featured dishes...</p>}
+          {loading && <p className="text-center">{t('loading', 'Loading featured dishes...')}</p>}
           {error && <p className="text-center text-red-500">{error}</p>}
           
           {!loading && !error && (
@@ -104,7 +109,7 @@ const Home: React.FC = () => {
                   </div>
                   <div className="p-6">
-                    <h4 className="mb-3 text-xl font-bold text-red-900">{dish.name}</h4>
+                    <h4 className="mb-3 text-xl font-bold text-red-900">{dish.name[i18n.language] || dish.name}</h4>
                     <a
                       href={`/menu?category=${dish.category.id_name}`}
                       className="inline-flex items-center font-medium text-yellow-600 hover:text-yellow-700"
                     >
-                     Explore Our Full Menu <ArrowRight className="w-4 h-4 ml-1" />
+                     {t('featuredDishes.exploreFullMenu')} <ArrowRight className="w-4 h-4 ml-1" />
                     </a>
                   </div>
                 </div>
@@ .. @@
         <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
           <div className="mb-16 text-center">
-            <h2 className="mb-4 text-4xl font-bold text-red-900 md:text-5xl">Menu Categories</h2>
+            <h2 className="mb-4 text-4xl font-bold text-red-900 md:text-5xl">{t('menuCategories.title')}</h2>
             <div className="w-24 h-1 mx-auto mb-6 bg-yellow-500"></div>
             <p className="max-w-3xl mx-auto text-xl text-gray-700">
-              Explore our diverse menu categories, each offering authentic Indian flavors
+              {t('menuCategories.subtitle')}
             </p>
           </div>

-          {loading && <p className="text-center">Loading categories...</p>}
+          {loading && <p className="text-center">{t('loading', 'Loading categories...')}</p>}
           {error && <p className="text-center text-red-500">{error}</p>}

           {!loading && !error && (
@@ .. @@
                   </div>

                   <div className="absolute inset-0 transition-colors duration-300 bg-black/40 group-hover:bg-black/50"></div>
-                  <h3 className="relative px-4 text-xl font-bold text-center text-white">{category.name}</h3>
+                  <h3 className="relative px-4 text-xl font-bold text-center text-white">{category.name[i18n.language] || category.name}</h3>
                 </a>
               ))}
             </div>
@@ .. @@
       <section className="py-20 text-white bg-red-900">
         <div className="max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8">
-          <h2 className="mb-6 text-4xl font-bold md:text-5xl">Ready to Experience Authentic Indian Cuisine?</h2>
+          <h2 className="mb-6 text-4xl font-bold md:text-5xl">{t('cta.title')}</h2>
           <p className="mb-8 text-xl text-gray-200">
-            Visit us today and embark on a culinary journey through the diverse flavors of India
+            {t('cta.subtitle')}
           </p>
           <div className="flex flex-col justify-center gap-4 sm:flex-row">
             <a
               href="/contact"
               className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-black transition-all duration-300 transform bg-yellow-500 rounded-full hover:bg-yellow-400 hover:scale-105"
             >
-              Contact Us
+              {t('cta.contactUs')}
             </a>
             <a
               href="/menu"
               className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-yellow-500 transition-all duration-300 transform border-2 border-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black hover:scale-105"
             >
-              View Full Menu
+              {t('cta.viewFullMenu')}
             </a>
           </div>
         </div>
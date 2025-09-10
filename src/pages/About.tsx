@@ .. @@
 import React from 'react';
+import { useTranslation } from 'react-i18next';

 const About: React.FC = () => {
 }
+  const { t } = useTranslation();
+
   return (
     <div className="pt-16">
       {/* Hero Section */}
       <section className="relative py-20 bg-red-900 text-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center">
-            <h1 className="text-4xl md:text-6xl font-bold mb-6">About 7 Hills</h1>
+            <h1 className="text-4xl md:text-6xl font-bold mb-6">{t('about.title')}</h1>
             <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
             <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
-              Bringing authentic Indian flavors to your table 
+              {t('about.subtitle')}
             </p>
           </div>
         </div>
@@ .. @@
             </div>
             
             <div className="space-y-6">
-              <h3 className="text-3xl font-bold text-red-900 mb-6">Our Story</h3>
+              <h3 className="text-3xl font-bold text-red-900 mb-6">{t('about.ourStory')}</h3>
               <p className="text-lg text-gray-700 leading-relaxed">
-               We're two friends brought together by a shared passion for cooking and a dedication to serving others. This restaurant is our dream come true — a place where every dish is made with care, and every guest is treated like family.
-
+                {t('about.storyText1')}
               </p>
               <p className="text-lg text-gray-700 leading-relaxed">
-                We live by the belief <span className="font-bold text-red-500">"Atithi Devo Bhava"</span> — the guest is God — so your comfort and satisfaction will always be our top priority. From the kitchen to your table, we aim to serve not just food, but warmth, happiness, and unforgettable flavors.
+                {t('about.storyText2')}
               </p>
         
             </div>
@@ .. @@
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
-            <h2 className="text-4xl font-bold text-red-900 mb-4">Our Values</h2>
+            <h2 className="text-4xl font-bold text-red-900 mb-4">{t('about.ourValues')}</h2>
             <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
           </div>
           
@@ -67,9 +70,9 @@ const About: React.FC = () => {
               <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <span className="text-2xl">🌶️</span>
               </div>
     }
   )
-              <h3 className="text-xl font-bold text-red-900 mb-4">Authentic Flavors</h3>
+              <h3 className="text-xl font-bold text-red-900 mb-4">{t('about.authenticFlavors')}</h3>
               <p className="text-gray-700">
-                We use traditional recipes and imported spices to ensure every dish delivers the authentic taste of India.
+                {t('about.authenticFlavorsDesc')}
               </p>
             </div>
             <div className="text-center">
@@ .. @@
               <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <span className="text-2xl">👨‍🍳</span>
               </div>
-              <h3 className="text-xl font-bold text-red-900 mb-4">Expert Chefs</h3>
+              <h3 className="text-xl font-bold text-red-900 mb-4">{t('about.expertChefs')}</h3>
               <p className="text-gray-700">
-                Our master chefs bring decades of experience and traditional cooking techniques to every dish.
+                {t('about.expertChefsDesc')}
               </p>
             </div>
             <div className="text-center">
               <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <span className="text-2xl">🥘</span>
               </div>
-              <h3 className="text-xl font-bold text-red-900 mb-4">Fresh Ingredients</h3>
+              <h3 className="text-xl font-bold text-red-900 mb-4">{t('about.freshIngredients')}</h3>
               <p className="text-gray-700">
-                We source the finest and freshest ingredients daily to ensure the highest quality in every meal.
+                {t('about.freshIngredientsDesc')}
               </p>
             </div>
           </div>
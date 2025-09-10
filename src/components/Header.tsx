@@ .. @@
 import React, { useState } from 'react';
 import { Link, useLocation } from 'react-router-dom';
+import { useTranslation } from 'react-i18next';
 import { Menu as MenuIcon, X } from 'lucide-react';
 import logo from '../assets/logo.png'; // Adjust the path as necessary  

 const Header: React.FC = () => {
   const location = useLocation();
+  const { t, i18n } = useTranslation();
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   const isActive = (path: string) => {
     return location.pathname === path;
   };

+  const changeLanguage = (lng: string) => {
+    i18n.changeLanguage(lng);
+  };
+
   const mainNavItems = [
-    { path: '/', label: 'Home' },
-    { path: '/about', label: 'About Us' },
-    { path: '/contact', label: 'Contact' },
-    { path: '/menu', label: 'Menu' }
+    { path: '/', label: t('navigation.home') },
+    { path: '/about', label: t('navigation.about') },
+    { path: '/contact', label: t('navigation.contact') },
+    { path: '/menu', label: t('navigation.menu') }
   ];

   return (
@@ .. @@
           {/* Desktop Navigation */}
           <div className="hidden lg:flex items-center space-x-8">
             {mainNavItems.map((item) => (
               <Link
                 key={item.path}
                 to={item.path}
                 className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                   isActive(item.path)
                     ? 'text-yellow-600 border-b-2 border-yellow-600'
                     : 'text-gray-700 hover:text-red-900'
                 }`}
               >
                 {item.label}
               </Link>
             ))}
+            
+            {/* Language Switcher */}
+            <div className="flex items-center space-x-2 ml-4 border-l border-gray-300 pl-4">
+              <button
+                onClick={() => changeLanguage('en')}
+                className={`px-3 py-1 text-sm font-medium rounded transition-colors duration-200 ${
+                  i18n.language === 'en'
+                    ? 'bg-yellow-500 text-black'
+                    : 'text-gray-700 hover:text-red-900 hover:bg-gray-100'
+                }`}
+              >
+                EN
+              </button>
+              <button
+                onClick={() => changeLanguage('fr')}
+                className={`px-3 py-1 text-sm font-medium rounded transition-colors duration-200 ${
+                  i18n.language === 'fr'
+                    ? 'bg-yellow-500 text-black'
+                    : 'text-gray-700 hover:text-red-900 hover:bg-gray-100'
+                }`}
+              >
+                FR
+              </button>
+              <button
+                onClick={() => changeLanguage('nl')}
+                className={`px-3 py-1 text-sm font-medium rounded transition-colors duration-200 ${
+                  i18n.language === 'nl'
+                    ? 'bg-yellow-500 text-black'
+                    : 'text-gray-700 hover:text-red-900 hover:bg-gray-100'
+                }`}
+              >
+                NL
+              </button>
+            </div>
           </div>

           {/* Mobile menu button */}
@@ .. @@
                 {item.label}
               </Link>
             ))}
+            
+            {/* Mobile Language Switcher */}
+            <div className="px-3 py-2 border-t border-gray-200">
+              <div className="flex justify-center space-x-2">
+                <button
+                  onClick={() => {
+                    changeLanguage('en');
+                    setIsMenuOpen(false);
+                  }}
+                  className={`px-3 py-1 text-sm font-medium rounded transition-colors duration-200 ${
+                    i18n.language === 'en'
+                      ? 'bg-yellow-500 text-black'
+                      : 'text-gray-700 hover:text-red-900 hover:bg-gray-100'
+                  }`}
+                >
+                  EN
+                </button>
+                <button
+                  onClick={() => {
+                    changeLanguage('fr');
+                    setIsMenuOpen(false);
+                  }}
+                  className={`px-3 py-1 text-sm font-medium rounded transition-colors duration-200 ${
+                    i18n.language === 'fr'
+                      ? 'bg-yellow-500 text-black'
+                      : 'text-gray-700 hover:text-red-900 hover:bg-gray-100'
+                  }`}
+                >
+                  FR
+                </button>
+                <button
+                  onClick={() => {
+                    changeLanguage('nl');
+                    setIsMenuOpen(false);
+                  }}
+                  className={`px-3 py-1 text-sm font-medium rounded transition-colors duration-200 ${
+                    i18n.language === 'nl'
+                      ? 'bg-yellow-500 text-black'
+                      : 'text-gray-700 hover:text-red-900 hover:bg-gray-100'
+                  }`}
+                >
+                  NL
+                </button>
+              </div>
+            </div>
           </div>
         </div>
       )}
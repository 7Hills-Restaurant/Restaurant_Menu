@@ .. @@
 import React from 'react';
+import { useTranslation } from 'react-i18next';
 import { MapPin, Phone, Mail, Clock } from 'lucide-react';

 const Contact: React.FC = () => {
 }
+  const { t } = useTranslation();
+
   return (
     <div className="pt-16">
       {/* Hero Section */}
       <section className="relative py-20 bg-red-900 text-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center">
-            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
+            <h1 className="text-4xl md:text-6xl font-bold mb-6">{t('contact.title')}</h1>
             <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
             <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
-              Visit us today and experience the authentic taste of India
+              {t('contact.subtitle')}
             </p>
           </div>
         </div>
@@ .. @@
               <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <MapPin className="text-black" size={24} />
               </div>
-              <h3 className="text-xl font-bold text-red-900 mb-2">Address</h3>
+              <h3 className="text-xl font-bold text-red-900 mb-2">{t('contact.address')}</h3>
               <p className="text-gray-700">
            FONTEINSTRAAT 123, 3000 LEUVEN, BELGIUM
               </p>
@@ .. @@
               <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Phone className="text-black" size={24} />
               </div>
-              <h3 className="text-xl font-bold text-red-900 mb-2">Phone</h3>
+              <h3 className="text-xl font-bold text-red-900 mb-2">{t('contact.phone')}</h3>
               <p className="text-gray-700">
               +32 470 65 24 89
               </p>
@@ .. @@
               <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Mail className="text-black" size={24} />
               </div>
-              <h3 className="text-xl font-bold text-red-900 mb-2">Email</h3>
+              <h3 className="text-xl font-bold text-red-900 mb-2">{t('contact.email')}</h3>
               <p className="text-gray-700">
            info@7hillsrestaurant.com<br />
               
@@ .. @@
               <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Clock className="text-black" size={24} />
               </div>
-              <h3 className="text-xl font-bold text-red-900 mb-2">Hours</h3>
+              <h3 className="text-xl font-bold text-red-900 mb-2">{t('contact.hours')}</h3>
                <div className="text-center">
           
             <div className="space-y-2">
           
               <div className="flex justify-between">
-                <span>Monday:</span>
+                <span>{t('contact.monday')}:</span>
                 <span>11:30 – 14:30 & 18:00 – 22:30</span>
               </div>
                  <div className="flex justify-between">
-                <span>Tuesday:</span>
-                <span>Closed</span>
+                <span>{t('contact.tuesday')}:</span>
+                <span>{t('contact.closed')}</span>
               </div>
               
               <div className="flex justify-between">
-                <span>Wednesday - Sunday:</span>
+                <span>{t('contact.wednesday')} - {t('contact.sunday')}:</span>
                 <span>11:30 – 14:30 & 18:00 – 22:30</span>
               </div>
           
@@ .. @@
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
-            <h2 className="text-4xl font-bold text-red-900 mb-4">Find Us</h2>
+            <h2 className="text-4xl font-bold text-red-900 mb-4">{t('contact.findUs')}</h2>
             <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
           </div>
   )
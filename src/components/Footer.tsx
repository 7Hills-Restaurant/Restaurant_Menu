@@ .. @@
 import React from 'react';
+import { useTranslation } from 'react-i18next';
 import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

 const Footer: React.FC = () => {
 }
+  const { t } = useTranslation();
+
   return (
     <footer className="bg-red-900 text-white py-16">
       <div className="max-w-7xl   mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
-          <h2 className="text-4xl font-bold mb-4">Visit Us</h2>
+          <h2 className="text-4xl font-bold mb-4">{t('footer.visitUs')}</h2>
           <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
         </div>

@@ .. @@
           {/* Contact Info */}
           <div className="text-center md:text-left">
-            <h3 className="text-2xl font-bold mb-6 text-yellow-400">Contact Information</h3>
+            <h3 className="text-2xl font-bold mb-6 text-yellow-400">{t('footer.contactInformation')}</h3>
             <div className="space-y-4">
               <div className="flex items-center justify-center md:justify-start space-x-3">
                 <MapPin className="text-yellow-400" size={20} />
@@ .. @@
           {/* Hours */}
           <div className="text-center">
-            <h3 className="text-2xl font-bold mb-6 text-yellow-400">Hours of Operation</h3>
+            <h3 className="text-2xl font-bold mb-6 text-yellow-400">{t('footer.hoursOfOperation')}</h3>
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
           {/* Social Media */}
           <div className="text-center md:text-right">
-            <h3 className="text-2xl font-bold mb-6 text-yellow-400">Follow Us</h3>
+            <h3 className="text-2xl font-bold mb-6 text-yellow-400">{t('contact.followUs')}</h3>
             <div className="flex justify-center md:justify-end space-x-4">
            
               <a href="https://www.instagram.com/7hills_indianrestaurant/ " target="_blank" className="bg-yellow-500 hover:bg-yellow-400 text-black p-3 rounded-full transition-colors duration-300">
@@ -85,7 +88,7 @@ const Footer: React.FC = () => {
      
             </div>
             <p className="mt-6 text-gray-300">
     }
   )
-              Stay connected for special offers, events, and new menu items!
+              {t('contact.stayConnected')}
             </p>
           </div>
         </div>
@@ .. @@
         {/* Copyright */}
         <div className="text-center border-t border-red-800 pt-8">
           <p className="text-gray-300">
-            © 2025 7 Hills Indian Restaurant. All rights reserved. | Bringing authentic Indian flavors to your table.
+            {t('contact.copyright')}
           </p>
         </div>
       </div>
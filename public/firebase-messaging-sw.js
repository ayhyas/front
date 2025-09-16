// Give the service worker access to Firebase Messaging.
// Note that you can only use Firebase Messaging here. Other Firebase libraries
// are not available in the service worker.
// Replace 10.13.2 with latest version of the Firebase JS SDK.
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing in
// your app's Firebase config object.
// https://firebase.google.com/docs/web/setup#config-object
firebase.initializeApp({
  // apiKey: "AIzaSyCt__0T_4TqExWp9ZKb26nn6U38uqqUyHg",
  // authDomain: "test-iot--app.firebaseapp.com",
  // projectId: "test-iot--app",
  // storageBucket: "test-iot--app.firebasestorage.app",
  // messagingSenderId: "835614680256",
  // appId: "1:835614680256:web:e1bcbd94305eb5d20c7925",
  // measurementId: "G-CVG78LRG5F"
  apiKey: "AIzaSyDGHez_MMs9rY14SMAoOSJI1T7a7UaNyQo",
  authDomain: "watermeter-c3ce0.firebaseapp.com",
  projectId: "watermeter-c3ce0",
  storageBucket: "watermeter-c3ce0.firebasestorage.app",
  messagingSenderId: "336890066024",
  appId: "1:336890066024:web:70c0434d4498f143b177dd"
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();
// messaging.onBackgroundMessage((payload) => {
//     console.log(
//       '[firebase-messaging-sw.js] Received background message ',
//       payload
//     );
    // Customize notification here
    // const notificationTitle = 'Background Message Title';
    // const notificationOptions = {
    //   body: 'Background Message body.',
    //   icon: '/firebase-logo.png'
    // };
  
  //   self.registration.showNotification(notificationTitle, notificationOptions);
  // });

// firebase-messaging-sw.js
// importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
// importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// const firebaseConfig = {
//   apiKey: "AIzaSyCt__0T_4TqExWp9ZKb26nn6U38uqqUyHg",
//   authDomain: "test-iot--app.firebaseapp.com",
//   projectId: "test-iot--app",
//   storageBucket: "test-iot--app.firebasestorage.app",
//   messagingSenderId: "835614680256",
//   appId: "1:835614680256:web:e1bcbd94305eb5d20c7925",
//   measurementId: "G-CVG78LRG5F"
// };

// firebase.initializeApp(firebaseConfig);
// const messaging = firebase.messaging();

// // Log when the service worker is installing
// self.addEventListener('install', (event) => {
//   console.log('[Firebase SW] Installing Service Worker ...', event);
//   self.skipWaiting();
// });

// // Log when the service worker is activating
// self.addEventListener('activate', (event) => {
//   console.log('[Firebase SW] Activating Service Worker ...', event);
//   return self.clients.claim();
// });

// // Log when a push message is received
// self.addEventListener('push', function(event) {
//   console.log('[Firebase SW] Push Received.', event);
// });

// messaging.onBackgroundMessage((payload) => {
//   console.log('[Firebase SW] Received background message:', payload);
  
//   const notificationTitle = payload.notification.title;
//   const notificationOptions = {
//     body: payload.notification.body,
//     icon: '/firebase-logo.png'
//   };

//   return self.registration.showNotification(notificationTitle, notificationOptions);
// });
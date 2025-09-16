// firebase.conf.ts
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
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
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export const subscribeToTopic = async (token: string, topic: string) => {
  try {
    // You'll need to implement a backend endpoint to handle topic subscription
    const response = await fetch('/api/subscribe-to-topic/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token, topic }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to subscribe to topic');
    }
    
    console.log(`Successfully subscribed to topic: ${topic}`);
  } catch (error) {
    console.error('Error subscribing to topic:', error);
  }
};

export const subscribeToNotifications = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY
      });

      if (!token) {
        throw new Error('No token received');
      }
      
      // Subscribe to the water consumption alerts topic
      await subscribeToTopic(token, 'water_consumption_alerts');
      
      // console.log('Successfully subscribed to notifications with token:', token);
      return token;
    }
  } catch (error) {
    console.error('Failed to subscribe to notifications:', error);
    return null;
  }
};

export const listenToMessages = (callback: (payload: any) => void) => {
  return onMessage(messaging, (payload) => {
    // console.log('Received foreground message:', payload);
    
    // Show toast notification for the received message
    // if (payload.notification) {
    //   toast.success(payload.notification.body, {
    //     duration: 5000,
    //     position: 'top-right',
    //   });
    // }
    
    callback(payload);
  });
};


// export const subscribeToNotifications = async () => {
//   try {
//     const permission = await Notification.requestPermission();
//     if (permission === 'granted') {
//       // Get FCM token
//       const token = await getToken(messaging, {
//         vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY
//       });

//       if (!token) {
//         throw new Error('No token received');
//       }
//       console.log('Successfully subscribed to notifications with token:', token);
//     }
//   } catch (error) {
//     console.error('Failed to subscribe to notifications:', error);
//     return null;
//   }
// };

// Function to listen for messages
// export const listenToMessages = (callback) => {
//   return onMessage(messaging, (payload) => {
//     console.log('Received foreground message:', payload);
//     callback(payload);
//   });
// };

// export const generateToken = async () => {
//   try {
//     // Request notification permission if not granted
//       const permission = await Notification.requestPermission();
//       console.log('Notification permission status:', permission);
//       if (permission !== 'granted') {
//         throw new Error('Notification permission denied');
//       }
//     const currentToken = await getToken(messaging,
//       {
//         vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
//       }
//     );
//     if (currentToken) {
//       console.log('FCM Token received successfully: '+ currentToken );
//     } else {
//       throw new Error('No FCM token received');
//     }
//   } catch (err) {
//     console.error('Error getting FCM token:', err);
    
//   }
// }
// export const onMessageListener = onMessage;
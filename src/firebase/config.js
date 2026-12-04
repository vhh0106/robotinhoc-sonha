import { initializeApp } from 'firebase/app';
import { initializeFirestore, memoryLocalCache } from 'firebase/firestore';

export const FIREBASE_CONFIG = {
  projectId: 'gen-lang-client-0677896995',
  appId: '1:113792955955:web:a83851f5772221ec37d546',
  storageBucket: 'gen-lang-client-0677896995.firebasestorage.app',
  apiKey: 'AIzaSyBnK6Giqd4XVjmRjAL0otMmEBpeGAsk4t0',
  authDomain: 'gen-lang-client-0677896995.firebaseapp.com',
  messagingSenderId: '113792955955',
};

// Exact named Firestore Enterprise database containing Trường Tiểu học Sơn Hạ student & teacher accounts
export const FIRESTORE_DATABASE_ID =
  'ai-studio-tinhctiuhcktnitr-b1615a7b-e0fc-416e-abdd-2bc84f366e50';

export const app = initializeApp(FIREBASE_CONFIG);

// Strictly NO persistent IndexedDB offline cache — pure in-memory + live server realtime sync!
export const db = initializeFirestore(
  app,
  {
    localCache: memoryLocalCache(),
  },
  FIRESTORE_DATABASE_ID
);

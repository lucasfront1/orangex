// 🔥 Configuração Firebase - Realtime Database
import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'
import { getAuth } from 'firebase/auth'

// 🔧 Configuração oficial conforme console Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDB9Gqgg2YpEG3lZrJM1VVnSmx3Q2eU8Eo",
  authDomain: "novoback-end.firebaseapp.com",
  databaseURL: "https://novoback-end-default-rtdb.firebaseio.com",
  projectId: "novoback-end",
  storageBucket: "novoback-end.firebasestorage.app",
  messagingSenderId: "900736060766",
  appId: "1:900736060766:web:3ec3b8b80c35bda91193cf"
}

// 🚀 Inicializar Firebase
const app = initializeApp(firebaseConfig)

// 📊 Inicializar Realtime Database
export const database = getDatabase(app)

// 🔐 Inicializar Authentication
export const auth = getAuth(app)

export default app 
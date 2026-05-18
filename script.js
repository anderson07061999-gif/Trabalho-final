// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC-8SAclIHErA6xomtq0fNQA3Qw_-rmuD0",
  authDomain: "game-store-63c4f.firebaseapp.com",
  projectId: "game-store-63c4f",
  storageBucket: "game-store-63c4f.firebasestorage.app",
  messagingSenderId: "571801832061",
  appId: "1:571801832061:web:46fe689fd35c06961e7f14",
  measurementId: "G-93M7EG7JHS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Função Login
function login() {
    const email = document.getElementByld("email").value;
    const senha = document.getElementByld("senha").value;

    auth.signlnWithEmailAndPassword(email, senha).then(() => { msg.innerText = "Login realizado com sucesso!";
        msg.style.color = "green";
    })

    .cath(error => { msg.innerText = error.message;
        msg.style.color ="Red";
    });
}
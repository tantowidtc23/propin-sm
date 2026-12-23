importScripts("https://www.gstatic.com/firebasejs/9.19.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.19.1/firebase-messaging-compat.js");

   /*Update with yours config*/
  const firebaseConfig = {
    // apiKey: "AIzaSyDaKY53nq9sxBJJ3vsg4gSQMLUn3xlUG3o",
    // authDomain: "propinspector-67e21.firebaseapp.com",
    // databaseURL: "https://propinspector-67e21.firebaseio.com",
    // projectId: "propinspector-67e21",
    // storageBucket: "propinspector-67e21.appspot.com",
    // messagingSenderId: "610994437357",
    // appId: "1:610994437357:web:01b97a27460e4bfd5b0799",
    // measurementId: "G-BFCBWCK70H"
    apiKey: "AIzaSyA9fHU4Ww46HRXtFlMrQu0Kkbe5ggp27Fo",
    authDomain: "propinspector-67e21.firebaseapp.com",
    databaseURL: "https://propinspector-67e21-default-rtdb.firebaseio.com",
    projectId: "propinspector-67e21",
    storageBucket: "propinspector-67e21.firebasestorage.app",
    messagingSenderId: "610994437357",
    appId: "1:610994437357:web:c2b154cd9cc67fb96d60e4",
    measurementId: "G-43EN69GLBG"
  };
  firebase.initializeApp(firebaseConfig);
  const messaging = firebase.messaging();

import firebase from "firebase"
import "firebase/firestore"
import "firebase/auth"

const firebaseConfig = {
    apiKey: "AIzaSyByVgmvoMDvGylG6cIjHVF8S9ZgVrMyjvc",
    authDomain: "vue-blog-system-b0c37.firebaseapp.com",
    projectId: "vue-blog-system-b0c37",
    storageBucket: "vue-blog-system-b0c37.appspot.com",
    messagingSenderId: "1098826761015",
    appId: "1:1098826761015:web:255714fc066c199b93d0b2"
  };

  firebase.initializeApp(firebaseConfig)
  let db=firebase.firestore()
  let auth=firebase.auth()
  let timestamp=firebase.firestore.FieldValue.serverTimestamp;

  export {db,auth,timestamp}
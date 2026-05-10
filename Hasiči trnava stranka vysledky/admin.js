import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAphu_aFYH3SixOXZ6-AC8Y17rl2kBXRq8",
  authDomain: "hasici-vysledkova-stranka.firebaseapp.com",
  projectId: "hasici-vysledkova-stranka",
  storageBucket: "hasici-vysledkova-stranka.firebasestorage.app",
  messagingSenderId: "124388109544",
  appId: "1:124388109544:web:61edf15423cb21b680ad5d",
  measurementId: "G-L3X2HPD4CG"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.login = function() {

  const password = document.getElementById('password').value;

  if(password === 'hasici123') {

    document.getElementById('loginBox').classList.add('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');

  } else {
    alert('Špatné heslo');
  }
}

window.addTeam = async function() {

  const team = document.getElementById('team').value;
  const time = document.getElementById('time').value;
  const status = document.getElementById('status').value;

  await addDoc(collection(db, 'teams'), {
    team,
    time,
    status
  });

  document.getElementById('team').value = '';
  document.getElementById('time').value = '';
}

const adminTeams = document.getElementById('adminTeams');

onSnapshot(collection(db, 'teams'), (snapshot) => {

  adminTeams.innerHTML = '';

  snapshot.forEach((doc) => {

    const data = doc.data();

    adminTeams.innerHTML += `
      <div class="admin-card">
        <h3>${data.team}</h3>
        <p>Čas: ${data.time}</p>
        <p>Stav: ${data.status}</p>
      </div>
    `;
  });
});
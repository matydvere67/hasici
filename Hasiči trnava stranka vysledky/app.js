import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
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

const results = document.getElementById('results');
const podium = document.getElementById('podium');

onSnapshot(collection(db, "teams"), (snapshot) => {

  let teams = [];

  snapshot.forEach((doc) => {
    teams.push(doc.data());
  });

  const sorted = teams
    .filter(t => t.time && t.time !== '-')
    .sort((a,b) => parseFloat(a.time) - parseFloat(b.time));

  podium.innerHTML = '';

  sorted.slice(0,3).forEach((team,index) => {

    let className = '';

    if(index === 0) className = 'first';
    if(index === 1) className = 'second';
    if(index === 2) className = 'third';

    podium.innerHTML += `
      <div class="podium-card ${className}">
        <h1>${index+1}. 🏆</h1>
        <h2>${team.team}</h2>
        <p>${team.time} s</p>
      </div>
    `;
  });

  results.innerHTML = '';

  sorted.forEach((team,index) => {

    let statusClass = 'waiting';

    if(team.status === 'Připravují se') statusClass = 'ready';
    if(team.status === 'Právě běží') statusClass = 'running';
    if(team.status === 'Dokončili') statusClass = 'finished';

    results.innerHTML += `
      <tr>
        <td>${index+1}</td>
        <td>${team.team}</td>
        <td>${team.time}</td>
        <td>
          <span class="status ${statusClass}">
            ${team.status}
          </span>
        </td>
      </tr>
    `;
  });
});
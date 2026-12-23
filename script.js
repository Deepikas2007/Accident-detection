let monitoring = false;
let time = 0;
let timer;

// LOAD SAVED DATA
window.onload = () => {
  loadProfile();
  loadContacts();
};

// MONITORING
function toggleMonitoring() {
  monitoring = !monitoring;
  const badge = document.getElementById("statusBadge");

  if (monitoring) {
    badge.innerText = "Active";
    badge.className = "badge active";
    document.getElementById("sysStatus").innerText = "Active";

    timer = setInterval(() => {
      time++;
      document.getElementById("monitorTime").innerText = time + "s";
    }, 1000);

    getLocation();
  } else {
    clearInterval(timer);
    badge.innerText = "Inactive";
    badge.className = "badge inactive";
    document.getElementById("sysStatus").innerText = "Inactive";
  }
}

// PROFILE SAVE
function saveProfile() {
  const profile = {
    name: pname.value,
    phone: pphone.value,
    blood: pblood.value,
    vehicle: pvehicle.value,
    medical: pmedical.value
  };
  localStorage.setItem("profile", JSON.stringify(profile));
  alert("Profile saved successfully!");
}

function loadProfile() {
  const p = JSON.parse(localStorage.getItem("profile"));
  if (!p) return;
  pname.value = p.name;
  pphone.value = p.phone;
  pblood.value = p.blood;
  pvehicle.value = p.vehicle;
  pmedical.value = p.medical;
}

// CONTACTS
function addContact() {
  const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  contacts.push({
    name: cname.value,
    phone: cphone.value,
    relation: crelation.value
  });
  localStorage.setItem("contacts", JSON.stringify(contacts));
  cname.value = cphone.value = crelation.value = "";
  loadContacts();
}

function loadContacts() {
  const list = document.getElementById("contactList");
  list.innerHTML = "";
  const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  document.getElementById("contactCount").innerText = contacts.length;

  contacts.forEach((c, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${c.name} (${c.relation}) - ${c.phone}
      <span class="delete" onclick="deleteContact(${i})">❌</span>`;
    list.appendChild(li);
  });
}

function deleteContact(i) {
  const contacts = JSON.parse(localStorage.getItem("contacts"));
  contacts.splice(i, 1);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  loadContacts();
}

// LOCATION + MAP (SHOW AFTER SCROLL)
function getLocation() {
  if (!navigator.geolocation) return;

  navigator.geolocation.getCurrentPosition(pos => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    document.getElementById("locationText").innerHTML =
      `Latitude: ${lat}<br>Longitude: ${lon}<br>
       <a target="_blank" href="https://maps.google.com/?q=${lat},${lon}">
       Open in Google Maps</a>`;

    document.getElementById("mapFrame").src =
      `https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`;
  });
}

// SHOW MAP AFTER SCROLL
window.addEventListener("scroll", () => {
  document.getElementById("mapSection").style.display = "block";
});

const guests = [
  ["Mr. Sanath Amarasekera", 1],
  ["Mrs. Priyangani Amarasekera", 1],
  ["Mrs. Anoma Amarasekera", 1],
  ["Mr. Keerthi Amarasekera", 1],
  ["Ms. Priyanthi Samarasinghe", 1],
  ["Mr. Mahesh Wijewardena", 1],
  ["Mrs. Thushari Wijewardena", 1],
  ["Mrs. Minoli Wijewardena", 1],
  ["Mr. Indika Wijewardena", 1],
  ["Ms. Dhammika Amarasekera", 1],

  ["Ms. Kavindi Wijewardena", 2],
  ["Ms. Oshadhi Amarasekera", 2],
  ["Ms. Subodhi Amarasekera", 2],
  ["Ms. Binguni Shakya", 2],
  ["Mr. Kushan Rehana", 2],
  ["Mr. Enuka Wijewardena", 2],
  ["Mr. Ashan Senanayake", 2],
  ["Mr. Chamod Perera", 2],
  ["Mrs. Amanda Amarasekera", 2],
  ["Mr. Supun Amarasekera", 2],

  ["Mr. Keerthi Rewatha", 3],
  ["Mrs. Shakila Polgampola", 3],
  ["Mrs. Aranayaka", 3],
  ["Mr. Chenitha Aranayaka", 3],
  ["Mr. Aranayaka", 3],
  ["Mr. Oliver Nanayakkara", 3],
  ["Dr. Chanith Peduruarachchi", 3],
  ["Mrs. Chathurika Peduruarachchi", 3],
  ["Mrs. Renu Jayasinghe", 3],
  ["Mr. Sampath Jayasinghe", 3],

  ["Ms. Kawmini Jayasekara", 4],
  ["Ms. Subhavi Kariyawasam", 4],
  ["Ms. Chanuli Senadheera", 4],
  ["Ms. Dineli Francisco", 4],
  ["Mr. Chanu Munasinghe", 4],
  ["Mrs. Uditha Kevitiyagala", 4],
  ["Ms. Rasandie Hiruni", 4],
  ["Ms. Binuri Gunawardena", 4],
  ["Ms. Dulma Kasthuriarachchi", 4],

  ["Mr. Nimal Rathnayake", 5],
  ["Mrs. Anoma Rathnayake", 5],
  ["Mr. Pemaratne", 5],
  ["Mrs. Pathmini Chandralatha", 5],
  ["Seeya", 5],
  ["Mr. Ruwan Attanayake", 5],
  ["Miss. Ovini Attanayake", 5],
  ["Mrs. Thushari Attanayake", 5],
  ["Mrs. Champika Premarathna", 5],
  ["Mr. Premarathna", 5],

  ["Mr. Wilson Saparamadu", 6],
  ["Mrs. Marie Saparamadu", 6],
  ["Mrs. Thanuja Pasquel", 6],
  ["Mrs. Probodini Senadheera", 6],
  ["Mr. Sarath Senadheera", 6],
  ["Mr. Harischandra", 6],
  ["Mrs. Geethanjali Harischandra", 6],
  ["Mrs. Manel Senanayake", 6],
  ["Mrs. Surangi Jayaranjan", 6],
  ["Achchamma", 6],

  ["Mrs. Binuri Karapitiya", 7],
  ["Mrs. Priyanka Karapitiya", 7],
  ["Mr. Nalaka Karapitiya", 7],
  ["Mr. Rajive De Silva", 7],
  ["Mrs. Jeeva De Silva", 7],
  ["Ms. Thedani Gampolage", 7],
  ["Mrs. Sandya Gampolage", 7],
  ["Mr. Uditha Gampolage", 7],
  ["Mr. Anura Kariyawasam", 7],
  ["Mrs. Samanthi Kariyawasam", 7],

  ["Mr. Nimantha Fernando", 8],
  ["Mr. Ashan Vijay", 8],
  ["Mr. Arun Viraj", 8],
  ["Mr. Thivaharan Ratnathas", 8],
  ["Ms. Dinusha Jayawardena", 8],
  ["Sushmitha", 8],
  ["Sushmitha", 8],
  ["Malshan", 8],

  ["Mr. Tharuk Thebuwana", 9],
  ["Ms. Thanuri Thebuwana", 9],
  ["Mr. Sachin Thenuwara", 9],
  ["Mrs. Thilhara Thenuwara", 9],
  ["Mr. Imesh Jayakody", 9],
  ["Mr. Ananda Thebuwana", 9],
  ["Mrs. C Thenuwara", 9],
  ["Mr. Chandradasa Thenuwara", 9],
  ["Mr. Ajith Jaykody", 9],
  ["Mrs. Geetha Thalagala", 9],

  ["Mr. Ajith Abenarayana", 10],
  ["Mrs. Abenarayana", 10],
  ["Mr. Isharu Dilmin", 10],
  ["Mr. Madusha Heshan", 10],
  ["Mr. Yasiru Ravishan", 10],
  ["Mr. Anura Jayantha", 10],
  ["Mrs. Shyamalee Thebuwana", 10],
  ["Mrs. Keshani Abenarayana", 10],
  ["Ms. Menushi Koshila", 10],
  ["Mrs. Yasindra Chandrasiri", 10],

  ["Mrs. Jayanthi D Gamage", 11],
  ["Mrs. Manel Perera", 11],
  ["Mrs. Sepali Thenuwara", 11],
  ["Mr. Lionel Thenuwara", 11],
  ["Ms. Senali Thenuwara", 11],
  ["Mr. Kanishka Kuruvitage", 11],
  ["Mrs. Alyssa Paige Brizendine", 11],
  ["Mr. Harin Thenuwara", 11],
  ["Mr. Nick Perera", 11],
  ["Mr. Rahal Perera", 11],

  ["Mr. Dineth Perera", 12],
  ["Mrs. Dileka Perera", 12],
  ["Mr. Pasindu Kalansooriya", 12],
  ["Mr. Ruvin Perera", 12],
  ["Mr. Gevindu Perera", 12],
  ["Mr. Dinesh Ranadeva", 12],
  ["Mr. Zulfi Sathar", 12],
  ["Mrs. Za Zu", 12],
  ["Mr. Pasindu Liyanage", 12],
  ["Ms. Chamashi Senanayaka", 12],

  ["Mr. Galappatti", 13],
  ["Mrs. Galappatti", 13],
  ["Mr. Malith Mihiran", 13],
  ["Mrs. Nilakshi Chethana", 13],
  ["Baby Soniru", 13],
  ["Mr. Mahinda Chandrasiri", 13],
  ["Mrs. Pradeepa Sriyakanthi", 13],
  ["Mrs. Dilini Niranjala", 13],
  ["Baby Divane", 13],
  ["Mr. Teshan Nileshaka", 13],

  ["Mrs. Pasindu Nayanthara", 14],
  ["Mr. Bhathiya Kalansuriya", 14],
  ["Master Kivein Kalansuriya", 14],
  ["Baby Kiaan Kalansuriya", 14],
  ["Mrs. Achini Vithanage", 14],
  ["Mr. Mahindapala", 14],
  ["Mrs. Dayanthi Mallika", 14],
  ["Mr. Sarath Gamini", 14],
  ["Mrs. Sumana Hettiarachchi", 14],
  ["Mr. Pamoda Madushan", 14],

  ["Mr. Gayanaka Perera", 15],
  ["Mr. Nihad Najeem", 15],
  ["Mr. Thevin Pethiyagoda", 15],
  ["Mr. Lasith Amarasinghe", 15],
  ["Mrs. Kaumada Witharana", 15],

  ["Sounding Crew", 16],
  ["Minesh Dissanayake", 16],
  ["Nuran Gomez", 16],
  ["Lydia Goonetilleke", 16],
  ["Amarsha Tissera", 16],
  ["Sounding Crew", 16],
  ["Sounding Crew", 16],
  ["Sounding Crew", 16],
  ["J's Dreams", 16],
  ["J's Dreams", 16]
];


// Remove titles, punctuation and extra spaces
function normaliseName(name) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.'’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b(mr|mrs|ms|miss|dr|master|baby)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}


// Safely display guest names
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}


// Main search function
function findGuest() {
  const searchInput = document.getElementById("searchName");
  const result = document.getElementById("result");

  if (!searchInput || !result) {
    console.error("Search input or result element is missing.");
    return;
  }

  const search = normaliseName(searchInput.value);

  if (!search) {
    result.innerHTML = `
      <h3>Please enter a name</h3>
      <p>Enter your first name, last name or full name to find your table.</p>
    `;
    return;
  }

  // Find all guests matching the search
  const matches = guests.filter(guest => {
    const guestName = normaliseName(guest[0]);
    return guestName.includes(search);
  });

  if (matches.length === 0) {
    result.innerHTML = `
      <h3>We couldn't find that name</h3>
      <p>Please check the spelling and try again.</p>
    `;
    return;
  }

  // One matching guest
  if (matches.length === 1) {
    displayGuest(matches[0]);
    return;
  }

  // Multiple matching guests
  matches.sort((a, b) => a[1] - b[1]);

  const cards = matches.map(guest => `
    <div class="guest-card">
      <div class="guest-name">${escapeHTML(guest[0])}</div>
      <div class="guest-table">Table ${guest[1]}</div>
    </div>
  `).join("");

  result.innerHTML = `
    <h2>Guests Found</h2>

    <p class="message">
      We are so grateful you're here to celebrate this chapter with us.
    </p>

    <p class="message">
      We found ${matches.length} matching entries for
      "<strong>${escapeHTML(searchInput.value.trim())}</strong>".
    </p>

    <div class="guest-list">
      ${cards}
    </div>

    <p class="message seating-message">
      Here is the table layout to help you find your seats.
    </p>

    <img
      src="./layout.png"
      alt="Wedding Seating Layout"
      class="floorplan"
      onerror="this.alt='Seating layout image could not be loaded. Please check the image filename.'"
    >
  `;

  result.scrollIntoView({ behavior: "smooth", block: "start" });
}


// Display an individual guest's table
function displayGuest(guest) {
  const result = document.getElementById("result");

  result.innerHTML = `
    <h2>Welcome, ${escapeHTML(guest[0])}</h2>

    <p class="table-label">Your table is</p>

    <h1>${guest[1]}</h1>

    <p class="message">
      We are so grateful you're here to celebrate this chapter with us.
    </p>

    <p class="message seating-message">
      Here is the table layout to help you find your seat.
    </p>

    <img
      src="./layout.png"
      alt="Wedding Seating Layout"
      class="floorplan"
      onerror="this.alt='Seating layout image could not be loaded. Please check the image filename.'"
    >
  `;

  result.scrollIntoView({ behavior: "smooth", block: "start" });
}


// Make the function available to the HTML button
window.findGuest = findGuest;


// Allow Enter key to search
document.addEventListener("DOMContentLoaded", function() {
  const searchInput = document.getElementById("searchName");

  if (searchInput) {
    searchInput.addEventListener("keydown", function(event) {
      if (event.key === "Enter") {
        event.preventDefault();
        findGuest();
      }
    });
  }
});



function setupWeddingMusic() {
    const music = document.getElementById("weddingMusic");

    if (!music) {
        console.error("Wedding music audio element not found.");
        return;
    }

    music.volume = 0.1;

    const startMusic = () => {
        music.play()
            .then(() => {
                document.removeEventListener("click", startMusic);
                document.removeEventListener("touchstart", startMusic);
                document.removeEventListener("keydown", startMusic);
            })
            .catch(error => {
                console.log("Music playback failed:", error);
            });
    };

    // Register interaction listeners first.
    document.addEventListener("click", startMusic);
    document.addEventListener("touchstart", startMusic);
    document.addEventListener("keydown", startMusic);

    // Attempt autoplay when the website opens.
    startMusic();

    // Pause music when the visitor leaves the tab.
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            music.pause();
        } else {
            // Resume music when the visitor returns.
            music.play().catch(error => {
                console.log("Music could not resume:", error);
            });
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupWeddingMusic);
} else {
    setupWeddingMusic();
}

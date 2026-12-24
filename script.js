
const guests = [
  // TABLE 1
  { name: "Mr. Sanath Amarasekera", table: 1 },
  { name: "Mrs. Priyangani Amarasekera", table: 1 },
  { name: "Mrs. Anoma Amarasekera", table: 1 },
  { name: "Mr. Keerthi Amarasekera", table: 1 },
  { name: "Ms. Priyanthi Samarasinghe", table: 1 },
  { name: "Mr. Mahesh Wijewardena", table: 1 },
  { name: "Mrs. Thushari Wijewardena", table: 1 },
  { name: "Mrs. Minoli Wijewardena", table: 1 },
  { name: "Mr. Indika Wijewardena", table: 1 },
  { name: "Ms. Dhammika Amarasekera", table: 1 },

  // TABLE 2
  { name: "Ms. Kavindi Wijewardena", table: 2 },
  { name: "Ms. Oshadhi Amarasekera", table: 2 },
  { name: "Ms. Subodhi Amarasekera", table: 2 },
  { name: "Ms. Binguni Shakya", table: 2 },
  { name: "Mr. Kushan Rehana", table: 2 },
  { name: "Mr. Enuka Wijewardena", table: 2 },
  { name: "Mr. Ashan Senanayake", table: 2 },
  { name: "Mr. Chamod Perera", table: 2 },
  { name: "Mrs. Amanda Amarasekera", table: 2 },
  { name: "Mr. Supun Amarasekera", table: 2 },

  // TABLE 3
  { name: "Mr. Keerthi Rewatha", table: 3 },
  { name: "Mrs. Shakila Polgampola", table: 3 },
  { name: "Mrs. Aranayaka", table: 3 },
  { name: "Mr. Chenitha Aranayaka", table: 3 },
  { name: "Mr. Aranayaka", table: 3 },
  { name: "Mr. Oliver Nanayakkara", table: 3 },
  { name: "Dr. Chanith Peduruarachchi", table: 3 },
  { name: "Mrs. Chathurika Peduruarachchi", table: 3 },
  { name: "Mrs. Renu Jayasinghe", table: 3 },
  { name: "Mr. Sampath Jayasinghe", table: 3 },

  // TABLE 4
  { name: "Ms. Kawmini Jayasekara", table: 4 },
  { name: "Ms. Subhavi Kariyawasam", table: 4 },
  { name: "Ms. Chanuli Senadheera", table: 4 },
  { name: "Ms. Dineli Francisco", table: 4 },
  { name: "Mr. Chanu Munasinghe", table: 4 },
  { name: "Mrs. Uditha Kevitiyagala", table: 4 },
  { name: "Ms. Rasandie Hiruni", table: 4 },
  { name: "Ms. Binuri Gunawardena", table: 4 },
  { name: "Ms. Dulma Kasthuriarachchi", table: 4 },

  // TABLE 5
  { name: "Mr. Nimal Rathnayake", table: 5 },
  { name: "Mrs. Anoma Rathnayake", table: 5 },
  { name: "Mr. Pemaratne", table: 5 },
  { name: "Mrs. Pathmini Chandralatha", table: 5 },
  { name: "Mr. Percy Perera", table: 5 },
  { name: "Mr. Ruwan Attanayake", table: 5 },
  { name: "Miss. Ovini Attanayake", table: 5 },
  { name: "Mrs. Thushari Attanayake", table: 5 },
  { name: "Mrs. Champika Premarathna", table: 5 },
  { name: "Mr. Premarathna", table: 5 },

  // TABLE 6
  { name: "Mr. Wilson Saparamadu", table: 6 },
  { name: "Mrs. Marie Saparamadu", table: 6 },
  { name: "Mrs. Thanuja Pasquel", table: 6 },
  { name: "Mrs. Probodini Senadheera", table: 6 },
  { name: "Mr. Sarath Senadheera", table: 6 },
  { name: "Mr. Harischandra", table: 6 },
  { name: "Mrs. Geethanjali Harischandra", table: 6 },
  { name: "Mrs. Manel Senanayake", table: 6 },
  { name: "Mrs. Surangi Jayaranjan", table: 6 },
  { name: "Mrs. Leelawathi", table: 6 },

  // TABLE 7
  { name: "Mrs. Binuri Karapitiya", table: 7 },
  { name: "Mrs. Priyanka Karapitiya", table: 7 },
  { name: "Mr. Nalaka Karapitiya", table: 7 },
  { name: "Mr. Rajive De Silva", table: 7 },
  { name: "Mrs. Jeeva De Silva", table: 7 },
  { name: "Ms. Thedani Gampolage", table: 7 },
  { name: "Mrs. Sandya Gampolage", table: 7 },
  { name: "Mr. Uditha Gampolage", table: 7 },
  { name: "Mr. Anura Kariyawasam", table: 7 },
  { name: "Mrs. Samanthi Kariyawasam", table: 7 },

  // TABLE 8
  { name: "Mr. Nimantha Fernando", table: 8 },
  { name: "Mr. Ashan Vijay", table: 8 },
  { name: "Mr. Arun Viraj", table: 8 },
  { name: "Mr. Thivaharan Ratnathas", table: 8 },
  { name: "Ms. Dinusha Jayawardena", table: 8 },
  { name: "Sushmitha?", table: 8 },
  { name: "Sushmitha?", table: 8 },
  { name: "Malshan?", table: 8 },

  // TABLE 9
  { name: "Mr. Tharuk Thebuwana", table: 9 },
  { name: "Ms. Thanuri Thebuwana", table: 9 },
  { name: "Mr. Sachin Thenuwara", table: 9 },
  { name: "Mrs. Thilhara Thenuwara", table: 9 },
  { name: "Mr. Imesh Jayakody", table: 9 },
  { name: "Mr. Ananda Thebuwana", table: 9 },
  { name: "Mrs. C Thenuwara", table: 9 },
  { name: "Mr. Chandradasa Thenuwara", table: 9 },
  { name: "Mr. Ajith Jaykody", table: 9 },
  { name: "Mrs. Geetha Thalagala", table: 9 },

  // TABLE 10
  { name: "Mr. Ajith Abenarayana", table: 10 },
  { name: "Mrs. Abenarayana", table: 10 },
  { name: "Mr. Isharu Dilmin", table: 10 },
  { name: "Mr. Madusha Heshan", table: 10 },
  { name: "Mr. Yasiru Ravishan", table: 10 },
  { name: "Mr. Anura Jayantha", table: 10 },
  { name: "Mrs. Shyamalee Thebuwana", table: 10 },
  { name: "Mrs. Keshani Abenarayana", table: 10 },
  { name: "Ms. Menushi Koshila", table: 10 },
  { name: "Mrs. Yasindra Chandrasiri", table: 10 },

  // TABLE 11
  { name: "Mrs. Jayanthi D Gamage", table: 11 },
  { name: "Mrs. Manel Perera", table: 11 },
  { name: "Mrs. Sepali Thenuwara", table: 11 },
  { name: "Mr. Lionel Thenuwara", table: 11 },
  { name: "Ms. Senali Thenuwara", table: 11 },
  { name: "Mr. Kanishka Kuruvitage", table: 11 },
  { name: "Mrs. Alyssa Paige Brizendine", table: 11 },
  { name: "Mr. Harin Thenuwara", table: 11 },
  { name: "Mr. Nick Perera", table: 11 },
  { name: "Mr. Rahal Perera", table: 11 },

  // TABLE 12
  { name: "Mr. Dineth Perera", table: 12 },
  { name: "Mrs. Dileka Perera", table: 12 },
  { name: "Mr. Pasindu Kalansooriya", table: 12 },
  { name: "Mr. Ruvin Perera", table: 12 },
  { name: "Mr. Gevindu Perera", table: 12 },
  { name: "Mr. Dinesh Ranadeva", table: 12 },
  { name: "Mr. Zulfi Sathar", table: 12 },
  { name: "Mrs. Za Zu❤️", table: 12 },
  { name: "Mr. Pasindu Liyanage", table: 12 },
  { name: "Ms. Chamashi Senanayaka", table: 12 },

  // TABLE 13
  { name: "Mr. Galappatti", table: 13 },
  { name: "Mrs. Galappatti", table: 13 },
  { name: "Mr. Malith Mihiran", table: 13 },
  { name: "Mrs. Nilakshi Chethana", table: 13 },
  { name: "Baby Soniru", table: 13 },
  { name: "Mr. Mahinda Chandrasiri", table: 13 },
  { name: "Mrs. Pradeepa Sriyakanthi", table: 13 },
  { name: "Mrs. Dilini Niranjala", table: 13 },
  { name: "Baby Divane", table: 13 },
  { name: "Mr. Teshan Nileshaka", table: 13 },

  // TABLE 14
  { name: "Mrs. Pasindu Nayanthara", table: 14 },
  { name: "Mr. Bhathiya Kalansuriya", table: 14 },
  { name: "Master Kivein Kalansuriya", table: 14 },
  { name: "Baby Kiaan Kalansuriya", table: 14 },
  { name: "Mrs. Achini Vithanage", table: 14 },
  { name: "Mr. Mahindapala", table: 14 },
  { name: "Mrs. Dayanthi Mallika", table: 14 },
  { name: "Mr. Sarath Gamini", table: 14 },
  { name: "Mrs. Sumana Hettiarachchi", table: 14 },
  { name: "Mr. Pamoda Madushan", table: 14 },

  // TABLE 15
  { name: "Mr. Gayanaka Perera", table: 15 },
  { name: "Mr. Nihad Najeem", table: 15 },
  { name: "Mr. Thevin Pethiyagoda", table: 15 },
  { name: "Mr. Lasith Amarasinghe", table: 15 },
  { name: "Mrs. Kaumada Witharana", table: 15 },

  // TABLE 16
  { name: "Sounding Crew", table: 16 },
  { name: "Minesh Dissanayake", table: 16 },
  { name: "Nuran Gomez", table: 16 },
  { name: "Lydia Goonetilleke", table: 16 },
  { name: "Amarsha Tissera", table: 16 },
  { name: "Sounding Crew", table: 16 },
  { name: "Sounding Crew", table: 16 },
  { name: "Sounding Crew", table: 16 },
  { name: "J's Dreams", table: 16 },
  { name: "J's Dreams", table: 16 }
];


function findGuest() {

  const search = document
    .getElementById("searchName")
    .value
    .trim()
    .toLowerCase();

  const result = document.getElementById("result");

  // Empty search
  if (search === "") {
    result.innerHTML = `
      <h3>Please enter a name</h3>
      <p>Enter your first name, last name, or full name to find your table.</p>
    `;
    return;
  }

  // Search by first name, last name, OR full name
  const matches = guests.filter(guest => {
    const fullName = `${guest.firstName} ${guest.lastName}`.toLowerCase();

    return (
      fullName === search ||
      guest.firstName.toLowerCase() === search ||
      guest.lastName.toLowerCase() === search
    );
  });

  // No match
  if (matches.length === 0) {
    result.innerHTML = `
      <h3>We couldn't find that name</h3>
      <p>Please check the spelling and try again.</p>
    `;
    return;
  }

  // ONE guest found
  if (matches.length === 1) {
    const guest = matches[0];

    result.innerHTML = `
      <h2>Welcome, ${guest.firstName} ${guest.lastName}</h2>

      <p class="table-label">Your table is</p>

      <h1>${guest.table}</h1>

      <p class="message">
        We are so grateful you're here to celebrate this chapter with us.
      </p>

      <img
        src="layout.png"
        alt="Wedding Floor Plan"
        class="layout"
      >
    `;

    return;
  }

  // MULTIPLE guests found
  matches.sort((a, b) => a.table - b.table);

  let guestCards = "";

  matches.forEach(guest => {
    guestCards += `
      <div class="guest-card">
        <div class="guest-name">${guest.firstName} ${guest.lastName}</div>
        <div class="guest-table">Table ${guest.table}</div>
      </div>
    `;
  });

  result.innerHTML = `
    <h2>Guests Found</h2>

    <p class="message">
      We found ${matches.length} guests matching "<strong>${search}</strong>".
    </p>

    <div class="guest-list">
      ${guestCards}
    </div>

    <p class="message seating-message">
      Here is the seating plan so you can see where everyone is seated.
    </p>

    <img
      src="layout.png"
      alt="Wedding Floor Plan"
      class="layout"
    >
  `;
}
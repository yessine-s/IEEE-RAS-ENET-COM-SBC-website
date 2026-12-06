const domains = [
  { number: '01', title: 'Robotics', description: 'Dream it, design it, make it move. Explore the machines that make the impossible feel close.', icon: '<svg viewBox="0 0 40 40"><path d="M20 7v6m-7 0h14a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V17a4 4 0 0 1 4-4Z"/><path d="M15 21h.01M25 21h.01M15 27h10M5 19v9m30-9v9M16 7a4 4 0 1 1 8 0"/></svg>' },
  { number: '02', title: 'Automation', description: 'Turn repetitive tasks into elegant systems. Learn how sensors, logic, and control work together.', icon: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="12"/><circle cx="20" cy="20" r="4"/><path d="M20 4v4m0 24v4M4 20h4m24 0h4M8.7 8.7l2.8 2.8m17 17 2.8 2.8m0-22.6-2.8 2.8m-17 17-2.8 2.8"/></svg>' },
  { number: '03', title: 'AI & Vision', description: 'Give machines a way to see, learn, and make sense of the world around them.', icon: '<svg viewBox="0 0 40 40"><path d="M4 20s6-10 16-10 16 10 16 10-6 10-16 10S4 20 4 20Z"/><circle cx="20" cy="20" r="5"/><path d="M20 3v3m0 28v3M3 20h3m28 0h3"/></svg>' },
  { number: '04', title: 'Build & Compete', description: 'Join a team, take on a challenge, and turn your skills into something you can show the world.', icon: '<svg viewBox="0 0 40 40"><path d="M8 7h24v26H8zM13 13h14M13 19h8M13 25h14"/><path d="m24 22 3 3 6-7"/></svg>' }
];

const events = [
  { title: 'TRSYP 2.0', description: 'IEEE Tunisian RAS Student and Young Professional Congress (TRSYP 2.0) brought together engineering students, young professionals, and industry experts to explore the future of robotics under the theme “Embodied AI.” The event featured an international robotics competition, autonomous vehicle challenges, technical workshops, keynote sessions, and interactive discussions, offering participants valuable opportunities to develop their technical skills and exchange knowledge. Through its diverse activities and collaborative atmosphere, the Congress promoted innovation, professional growth, and stronger connections within the IEEE RAS community.', location: 'Sousse', date: 'November 8, 2025', link: 'https://events.vtools.ieee.org/m/499122', category: 'CONGRESS · EMBODIED AI', photos: ['assets/TRSYP/trsyp%203.jpg', 'assets/TRSYP/trsyp%202.jpg', 'assets/TRSYP/trsyp%201.jpg', 'assets/TRSYP/trsyp%204.jpg'] },
{ title: 'Raspberry Pi Bootcamp Competition', description: 'The Raspberry Pi Bootcamp, organized by IEEE RAS ENET’Com SBC in collaboration with IEEE CASS ENET’Com SBC, introduced participants to embedded systems and IoT development through hands-on learning. The bootcamp covered GPIO control, sensor integration, and practical IoT applications using Raspberry Pi, equipping attendees with essential skills to build connected solutions.', location: "ENET'COM", date: 'February 24, 2025', link: 'https://events.vtools.ieee.org/m/470844', category: 'EMBEDDED SYSTEMS & IoT', photos: ['assets/Raspberry%20Pi%20Bootcamp/1.jpg', 'assets/Raspberry%20Pi%20Bootcamp/2.jpg', 'assets/Raspberry%20Pi%20Bootcamp/3.jpg'] },
  { title: 'TECHTREK', description: 'In celebration of IEEE Education Week, the IEEE ENETCOM Student Branch joined forces with the IEEE CASS, RAS, and EMBS ENETCOM Student Branch Chapters, as well as the IEEE WIE ENETCOM Affinity Group. Together, in collaboration with ENET’Com University, JCI Sfax Sekiet Eddair, and the Regional Commission for Education – Sfax 2, they proudly hosted the second edition of TECHTREK. Dedicated to educators and pre-university students.', location: "ENET'COM", date: 'April 12, 2026', link: 'https://events.vtools.ieee.org/m/555510', category: 'EDUCATION WEEK', photos: ['assets/TechTrek/techtrek%20(1).webp', 'assets/TechTrek/techtrek%20(2).webp', 'assets/TechTrek/techtrek%20(3).webp', 'assets/TechTrek/techtrek%20(4).webp', 'assets/TechTrek/techtrek%20(5).webp'] },
  { title: 'RAS DAY', description: 'IEEE RAS Day 2026 celebrated the power of teamwork and collaborative innovation through a two-day experience combining hands-on robotics challenges with an interactive IEEE RAS booth during the IEEE ENET’Com SB Opening Ceremony. Through engaging activities, technical discovery, and knowledge-sharing sessions, participants strengthened their communication, problem-solving, and teamwork skills while building connections between officers and new recruits.', location: 'YOLO Park', date: 'September 12, 2026', link: 'https://events.vtools.ieee.org/m/577718', category: 'ROBOTICS & COMMUNITY', photos: ['assets/Ras%20Day/ras%20day%201.jpg', 'assets/Ras%20Day/ras%20day%202.jpg', 'assets/Ras%20Day/ras%20day%203.jpg', 'assets/Ras%20Day/ras%20day%204.jpg', 'assets/Ras%20Day/ras%20day%205.jpg'] },
  { title: 'Robotics Bootcamp Competition', description: 'The Robotics Bootcamp brought participants together for a final autonomous robotics competition organized by IEEE RAS and IEEE CASS ENET’Com SBCs. After a series of hands-on sessions covering robot design, wiring, construction, and programming, teams put their skills to the test by competing with their line-following robots. The challenge emphasized precision, speed, problem-solving, and autonomous operation while encouraging teamwork, creativity, and technical excellence. The event concluded with the recognition of the top-performing teams, celebrating a journey of learning, collaboration, and innovation.', location: "ENET'COM", date: 'October 4, 2026', link: 'https://events.vtools.ieee.org/m/583163', category: 'COMPETITION', photoLabel: 'ROBOTICS BOOTCAMP', photos: ['assets/Robotics%20Bootcamp/bootcamp%201.webp', 'assets/Robotics%20Bootcamp/bootcamp%202.webp', 'assets/Robotics%20Bootcamp/bootcamp%203.webp', 'assets/Robotics%20Bootcamp/bootcamp%204.webp'] },
  { title: 'Hard Rand', description: 'Where Innovation Meets Hardware brought students together for an intensive hardware prototyping challenge organized by IEEE RAS ENET’Com SBC. Working in teams with mystery boxes of electronic components, participants designed and built functional smart solutions, including automated pet feeders, smart elevators, smart doors, and smart bins. The event challenged their creativity, technical skills, and teamwork under time constraints, concluding with final presentations where teams showcased their prototypes and engineering decisions to the jury. It was an enriching experience that encouraged hands-on learning, problem-solving, and innovation.', location: 'Hay Ons, Sfax', date: 'October 7, 2026', link: 'https://events.vtools.ieee.org/m/583301', category: 'HARDWARE PROTOTYPING', photos: ['assets/Hard%20Rand/Hard%20Rand%201.webp', 'assets/Hard%20Rand/Hard%20Rand%202.webp', 'assets/Hard%20Rand/Hard%20Rand%203.webp', 'assets/Hard%20Rand/Hard%20Rand%204.webp'] },
  { title: 'NEXUS', description: 'Your Steps in the World of Industry. IEEE RAS ENET’Com Student Branch Chapter and IEEE CASS ENET’Com Student Branch Chapter joined forces to organize an in-person event in celebration of IEEE Day, bringing together engineering students for a day of inspiration, knowledge sharing, and hands-on learning.', location: "ENET'COM", date: 'October 10, 2026', link: 'https://events.vtools.ieee.org/m/584993', category: 'IEEE DAY', photoLabel: 'NEXUS', photos: ['assets/Nexus/nexus%201.webp', 'assets/Nexus/nexus%202.webp', 'assets/Nexus/nexus%203.webp', 'assets/Nexus/nexus%204.webp', 'assets/Nexus/nexus%205.webp', 'assets/Nexus/nexus%206.webp'] },
];

const domainGrid = document.querySelector('#domain-grid');
domainGrid.innerHTML = domains.map(item => `
  <article class="domain-card reveal">
    <div class="domain-icon">${item.icon}</div><span class="domain-number">${item.number} / 04</span>
    <h3>${item.title}</h3><p>${item.description}</p><span class="card-arrow" aria-hidden="true">↗</span>
  </article>`).join('');

const eventStops = document.querySelector('#event-stops');
const eventRobot = document.querySelector('#event-robot');
let activeEventIndex = 0;
let nexusPhotoTimer = null;
let nexusPhotoIndex = 0;
const eventPhotoImage = document.querySelector('#event-photo-image');
const eventPhotoPlaceholder = document.querySelector('#event-photo-placeholder');
const eventPhotoLabel = document.querySelector('#event-photo-label');
eventStops.innerHTML = events.map((event, index) => `
  <button class="event-road-stop" type="button" data-event-index="${index}" aria-label="Show ${event.title}" aria-current="${index === 0 ? 'step' : 'false'}">
    <span>${event.title}</span>
  </button>`).join('');

function showEvent(index) {
  activeEventIndex = (index + events.length) % events.length;
  const event = events[activeEventIndex];
  window.clearInterval(nexusPhotoTimer);
  nexusPhotoTimer = null;
  nexusPhotoIndex = 0;
  eventPhotoImage.hidden = !event.photos;
  eventPhotoPlaceholder.hidden = Boolean(event.photos);
  eventPhotoLabel.hidden = Boolean(event.photos);
  if (event.photos) {
    const showNexusPhoto = () => {
      const imagePath = event.photos[nexusPhotoIndex];
      eventPhotoImage.src = imagePath;
      eventPhotoImage.alt = `${event.title} photo ${nexusPhotoIndex + 1} of ${event.photos.length}`;
      nexusPhotoIndex = (nexusPhotoIndex + 1) % event.photos.length;
    };
    showNexusPhoto();
    nexusPhotoTimer = window.setInterval(showNexusPhoto, 3000);
  } else {
    eventPhotoImage.removeAttribute('src');
    eventPhotoImage.alt = '';
    eventPhotoLabel.hidden = false;
    eventPhotoLabel.textContent = 'EVENT PHOTO';
  }
  document.querySelector('#event-title').textContent = event.title;
  document.querySelector('#event-description').textContent = event.description;
  document.querySelector('#event-location').textContent = event.location;
  document.querySelector('#event-date').textContent = event.date;
  const eventLink = document.querySelector('#event-link');
  eventLink.href = event.link;
  eventStops.querySelectorAll('.event-road-stop').forEach((stop, stopIndex) => {
    stop.setAttribute('aria-current', stopIndex === activeEventIndex ? 'step' : 'false');
  });
  const activeStop = eventStops.children[activeEventIndex];
  const roadBounds = document.querySelector('#event-road').getBoundingClientRect();
  const stopBounds = activeStop.getBoundingClientRect();
  eventRobot.style.left = `${stopBounds.left - roadBounds.left + stopBounds.width / 2}px`;
}

eventStops.querySelectorAll('.event-road-stop').forEach(stop => {
  stop.addEventListener('click', () => showEvent(Number(stop.dataset.eventIndex)));
});
document.querySelector('#event-previous').onclick = () => showEvent(activeEventIndex - 1);
document.querySelector('#event-next').onclick = () => showEvent(activeEventIndex + 1);
window.addEventListener('resize', () => showEvent(activeEventIndex));
showEvent(0);

document.querySelector('#year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const awardDialog = document.querySelector('#award-dialog');
const awardDialogImage = document.querySelector('#award-dialog-image');
const awardDialogTitle = document.querySelector('#award-dialog-title');
document.querySelectorAll('.about-award-card').forEach(card => card.addEventListener('click', () => {
  awardDialogImage.src = card.dataset.awardSrc;
  awardDialogImage.alt = card.dataset.awardName;
  awardDialogTitle.textContent = card.dataset.awardName;
  awardDialog.showModal();
}));
document.querySelector('.award-dialog-close').addEventListener('click', () => awardDialog.close());
awardDialog.addEventListener('click', event => {
  if (event.target === awardDialog) awardDialog.close();
});

const chapterPhotos = [
  { name: 'RAS Day 1', src: 'assets/screen/ras%20day%201.webp' },
  { name: 'Hard Rand 1', src: 'assets/screen/Hard%20Rand%201.webp' },
  { name: 'NEXUS 6', src: 'assets/screen/nexus%206.webp' },
  { name: 'RAS Day 7', src: 'assets/screen/ras%20day%207.jpg' },
  { name: 'TECHTREK 1', src: 'assets/screen/techtrek%201.webp' },
  { name: 'TECHTREK 3', src: 'assets/screen/techtrek%203.webp' },
  { name: 'TRSYP 2', src: 'assets/screen/trsyp%202.webp' }
];
const raisedChapterPhotos = new Set(['Hard Rand 1', 'RAS Day 7', 'NEXUS 6', 'TRSYP 2', 'RAS Day 1']);

const photoImage = document.querySelector('#chapter-photo');
const photoCount = document.querySelector('#chapter-photo-count');
const photoToggle = document.querySelector('#photo-toggle');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let currentPhotoIndex = 0;
let photoTimer = null;

function showChapterPhoto(index) {
  currentPhotoIndex = ((index % chapterPhotos.length) + chapterPhotos.length) % chapterPhotos.length;
  const photo = chapterPhotos[currentPhotoIndex];
  photoImage.classList.toggle('show-bottom', raisedChapterPhotos.has(photo.name));
  const slideDirection = currentPhotoIndex % 2 === 0 ? 'slide-from-left' : 'slide-from-right';
  photoImage.classList.remove('is-changing', 'is-entering', 'slide-from-left', 'slide-from-right');
  photoImage.classList.add('is-changing', slideDirection);
  window.setTimeout(() => {
    photoImage.src = photo.src;
    photoImage.alt = photo.name;
    if (photoCount) photoCount.textContent = `${String(currentPhotoIndex + 1).padStart(2, '0')} / ${String(chapterPhotos.length).padStart(2, '0')}`;
    photoImage.classList.remove('is-changing');
    photoImage.classList.add('is-entering');
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => photoImage.classList.remove('is-entering')));
  }, prefersReducedMotion ? 0 : 220);
}

function startPhotoRotation() {
  if (photoTimer) return;
  photoToggle.textContent = 'Ⅱ';
  photoToggle.setAttribute('aria-label', 'Pause photo rotation');
  photoToggle.setAttribute('aria-pressed', 'true');
  photoTimer = window.setInterval(() => showChapterPhoto(currentPhotoIndex + 1), 3000);
}

function stopPhotoRotation() {
  window.clearInterval(photoTimer);
  photoTimer = null;
  photoToggle.textContent = '▶';
  photoToggle.setAttribute('aria-label', 'Start photo rotation');
  photoToggle.setAttribute('aria-pressed', 'false');
}

if (photoImage && photoToggle) {
  photoImage.classList.toggle('show-bottom', raisedChapterPhotos.has(chapterPhotos[0].name));
  if (photoCount) photoCount.textContent = `01 / ${String(chapterPhotos.length).padStart(2, '0')}`;
  startPhotoRotation();
  photoToggle.addEventListener('click', () => photoTimer ? stopPhotoRotation() : startPhotoRotation());
}

const teamCards = [...document.querySelectorAll('.team-member-card')];
const featuredTeamCard = document.querySelector('.team-feature-card');

function readTeamPerson(card) {
  return {
    name: card.dataset.memberName,
    role: card.dataset.memberRole,
    photo: card.dataset.memberPhoto,
    bio: card.dataset.memberBio
  };
}

function writeTeamPerson(card, person, isFeatured) {
  card.dataset.memberName = person.name;
  card.dataset.memberRole = person.role;
  card.dataset.memberPhoto = person.photo;
  card.dataset.memberBio = person.bio;
  const motif = card.querySelector('.team-member-motif');
  const motifByMember = {
    'Louay Mestiri': 'assets/motif/motif.louay.webp',
    'Maryem Bouajila': 'assets/motif/motif.maryem.webp',
    'Nour Ahmed': 'assets/motif/motif.nour.webp',
    'Tasnim Ghariani': 'assets/motif/motif.tasnim.webp',
    'Mohamed Amine Nasri': 'assets/motif/motif.nasri.webp',
    'Mouhamed Amine Nasri': 'assets/motif/motif.nasri.webp'
  };
  if (motif && motifByMember[person.name]) motif.src = motifByMember[person.name];
  const photo = card.querySelector('.team-person-photo');
  const photoPrompt = card.querySelector('.team-photo-prompt');
  photo.classList.toggle('louay-small-photo', person.name === 'Louay Mestiri' && !isFeatured);
  if (person.photo) {
    photo.src = person.photo;
    photo.alt = `${person.name} portrait`;
    photo.hidden = false;
    photoPrompt.hidden = true;
  } else {
    photo.removeAttribute('src');
    photo.alt = '';
    photo.hidden = true;
    photoPrompt.hidden = false;
  }

  if (isFeatured) {
    card.querySelector('.team-feature-copy h3').textContent = person.name;
    card.querySelector('.team-role-placeholder').textContent = person.role;
    card.querySelector('.team-feature-copy p').textContent = person.bio;
  } else {
    card.querySelector('.team-member-meta h3').textContent = person.name;
    card.querySelector('.team-member-meta p').textContent = person.role;
    card.setAttribute('aria-label', `Feature ${person.name} in the team profile`);
  }
}

teamCards.forEach(card => card.addEventListener('click', () => {
  const selectedPerson = readTeamPerson(card);
  const featuredPerson = readTeamPerson(featuredTeamCard);
  [card, featuredTeamCard].forEach(profile => {
    profile.classList.remove('team-profile-swapped', 'team-photo-from-left', 'team-photo-from-right');
  });
  writeTeamPerson(card, featuredPerson, false);
  writeTeamPerson(featuredTeamCard, selectedPerson, true);
  requestAnimationFrame(() => {
    card.classList.add('team-profile-swapped', 'team-photo-from-right');
    featuredTeamCard.classList.add('team-profile-swapped', 'team-photo-from-left');
  });
}));

/**
 * quiz-data.js — static question bank for the Daily Quiz.
 * No database, no network: everything lives right here.
 * Exposed globally so quiz.js can read it.
 *
 * Each item:
 *   q           -> the question text
 *   options     -> array of answer choices
 *   answer      -> index of the correct option
 *   explanation -> shown after answering
 */
window.QUIZ_QUESTIONS = [
  {
    q: "Apa ibu kota Indonesia?",
    options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
    answer: 0,
    explanation: "Jakarta is the capital city of Indonesia (with Nusantara under development as the future capital).",
  },
  {
    q: "Berapa jumlah pulau yang membentuk Indonesia (perkiraan resmi)?",
    options: ["Sekitar 1.000", "Sekitar 5.000", "Lebih dari 17.000", "Tepat 100"],
    answer: 2,
    explanation: "Indonesia is an archipelago of more than 17,000 islands, of which around 6,000 are inhabited.",
  },
  {
    q: "Hewan endemik yang menjadi ikon pulau Komodo adalah?",
    options: ["Orangutan", "Komodo dragon", "Anoa", "Babirusa"],
    answer: 1,
    explanation: "The Komodo dragon (Varanus komodoensis) is the world's largest living lizard and is endemic to Indonesia.",
  },
  {
    q: "Lagu kebangsaan Indonesia berjudul?",
    options: ["Garuda Pancasila", "Indonesia Raya", "Tanah Airku", "Rayuan Pulau Kelapa"],
    answer: 1,
    explanation: "“Indonesia Raya”, composed by W.R. Supratman, is the national anthem of Indonesia.",
  },
  {
    q: "Gunung berapi tertinggi di Indonesia adalah?",
    options: ["Gunung Merapi", "Gunung Agung", "Puncak Jaya", "Gunung Rinjani"],
    answer: 2,
    explanation: "Puncak Jaya (Carstensz Pyramid) in Papua is the highest peak, though it is a rock peak rather than an active volcano.",
  },
  {
    q: "Alat musik tradisional dari Jawa Barat yang terbuat dari bambu adalah?",
    options: ["Angklung", "Gamelan", "Sasando", "Kolintang"],
    answer: 0,
    explanation: "The angklung is a bamboo musical instrument from West Java, recognized by UNESCO as intangible cultural heritage.",
  },
];

/* =====================================================================
   YOUR WEBSITE CONTENT. This is the only file you need for everyday edits.

   - Change only the text between the "quotes". Keep the quotes and commas.
   - To add an item, copy a whole { ... }, block and paste it below itself.
   - To remove an item, delete its whole { ... }, block.
   - Link inside text:  [words to click](https://address.com)
   - New line in text:  \n        A quote mark in text:  \"
   - Photos: put the file in the images folder and write "images/name.jpg"
   - No photo wanted? Use ""
   ===================================================================== */
window.SITE = {

  /* ---------- BASICS ---------- */
  logo: "yourname",
  bigHeading: "yourname.com",
  ownerName: "Your Name",
  year: "2026",

  colors: {
    background: "#ffffff",
    text: "#333333",
    links: "#337ab7",
    lines: "#333333",
    warning: "#ff0000"
  },

  // Icon names: youtube, instagram, twitter, linkedin, facebook, github, twitch, envelope
  social: [
    { icon: "youtube",   name: "YouTube",   link: "https://www.youtube.com/" },
    { icon: "instagram", name: "Instagram", link: "https://www.instagram.com/" },
    { icon: "twitter",   name: "Twitter",   link: "https://twitter.com/" },
    { icon: "linkedin",  name: "LinkedIn",  link: "https://www.linkedin.com/" }
  ],

  // Menu order and names. Delete a line to hide that page from the menu.
  menu: [
    { name: "Home",       page: "home" },
    { name: "About Me",   page: "about-me" },
    { name: "FAQ",        page: "faq" },
    { name: "Projects",   page: "projects" },
    { name: "Contact Me", page: "contact-me" }
  ],

  /* ---------- HOME ---------- */
  home: {
    shopText: "get the new shirt here!",
    shopLink: "https://example.com/shop",
    heading: "COMING SOON",
    text: [
      "Hello I am Bikesh Karki. I am gen z. [contact me](#contact-me) page.",
      "Over time I’ll post write-ups of the things I make here, along with answers to the questions I get most under my videos."
    ],
    warning: "seriously, these projects can hurt you, so watch the videos and don’t copy them",
    photo: "images/home.svg"
  },

  /* ---------- ABOUT ME ---------- */
  about: {
    tagline: "Your job title or tagline",
    text: [
      "Introduce yourself here. Say who you are, what you make and how long you have been making it.",
      "Use this paragraph for how you work. Do you design everything on a computer first, or start cutting metal and see what happens?",
      "Finish with what you hope people take away from your videos."
    ],
    photo: "images/about.svg",

    // photoStyle: "round" (left side), "tall" (right side) or "wide" (right side)
    sections: [
      {
        heading: "How It Started",
        text: [
          "Tell the story of your first project. What was it, how old were you, and did it work?",
          "If your hobby is risky, this is a good spot to explain how you learned to do it safely."
        ],
        photo: "images/started.svg",
        photoStyle: "round"
      },
      {
        heading: "Personal Life",
        text: [
          "Where you live and what it is like there.",
          "Your hobbies away from the workshop: sports, music, pets, whatever people keep asking about.",
          "What you would love to be doing in ten years."
        ],
        photo: "images/personal.svg",
        photoStyle: "tall"
      },
      {
        heading: "Quick Facts",
        text: [
          "The short version:",
          "Location: your region\nOccupation: what you do\nFavorite tool: the one you always lose\nFavorite project: your best one so far"
        ],
        photo: "images/facts.svg",
        photoStyle: "wide"
      }
    ]
  },

  /* ---------- FAQ ----------
     Each topic gets its own page automatically. */
  faq: {
    heading: "Common Questions",
    note: "(more on the way)",
    topics: [
      {
        name: "Laser FAQ",
        photo: "images/faq-laser.svg",
        questions: [
          { question: "Will you build or sell me a laser?",
            answer: "No. Anything above 500 mW is Class 4, and even a scattered reflection can injure an eye." },
          { question: "Which safety goggles should I buy?",
            answer: "Ones rated for your exact wavelength and power, certified to EN 207 or ANSI Z136, from a maker who publishes the optical density." }
        ]
      },
      {
        name: "Electronics FAQ",
        photo: "images/faq-electronics.svg",
        questions: [
          { question: "How do I get started?",
            answer: "Start with batteries. A breadboard, a multimeter, some LEDs and a 9 V supply cover most of the basics." },
          { question: "Where do you get your parts?",
            answer: "Replace this with your own answer: surplus shops, broken appliances, online sellers." }
        ]
      }
    ]
  },

  /* ---------- PROJECTS ----------
     With a link, the title is big and blue. With link: "" it is small and plain. */
  projects: {
    intro: "Write-ups of finished builds and the ones still on my bench will go here.",
    list: [
      { title: "Your First Project",                 text: "", link: "https://www.youtube.com/", photo: "images/project-1.svg" },
      { title: "Your Second Project (coming soon)",  text: "", link: "",                         photo: "images/project-2.svg" },
      { title: "Your Third Project (coming soon)",   text: "", link: "",                         photo: "images/project-3.svg" }
    ]
  },

  /* ---------- CONTACT ME ---------- */
  contact: [
    { text: ["For business and sponsorships, email me at:", "[hello@example.com](mailto:hello@example.com)"], photo: "images/contact.svg" },
    { text: ["Want to talk about projects with other makers? Join the community:", "[example.com/community](https://example.com/community)"], photo: "" },
    { text: ["Send me mail", "Your Name\nPO Box number\nCity, State and ZIP"], photo: "" }
  ],

  /* ---------- FOOTER ---------- */
  footer: [
    "Subscribe on [YouTube](https://www.youtube.com/)",
    "Follow on [Instagram](https://www.instagram.com/)",
    "Get in [touch](#contact-me)"
  ]
};

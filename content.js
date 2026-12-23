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
  // To add your resume: put resume.pdf in this folder and add
  //   { name: "Resume", link: "resume.pdf" },
  menu: [
    { name: "Home",       page: "home" },
    { name: "Projects",   page: "projects" },
    { name: "About Me",   page: "about-me" },
    { name: "FAQ",        page: "faq" },
    { name: "Contact Me", page: "contact-me" }
  ],

  /* ---------- HOME ---------- */
  home: {
    shopText: "see what I’m building",
    shopLink: "#projects",
    heading: "HEY, WELCOME",
    text: [
      "I’m a student who builds things: some for class, most because I wanted to see if they would work. This is where I write them up.",
      "Every project has photos, what went wrong and what I’d do differently. If you want to ask about one, my [contact](#contact-me) page has everything."
    ],
    warning: "some of this stuff can hurt you, so please don’t copy it without knowing what you’re doing",
    photo: "images/home.svg"
  },

  /* ---------- ABOUT ME ---------- */
  about: {
    tagline: "What you study, and where",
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
     Projects sit in groups. Each project is a photo card, and clicking it opens
     its write-up. The write-up is a list of boxes, and each box can have:
       heading, text, photo, caption, video   (leave out any you don't need)
     video takes a normal YouTube address.
     links adds buttons at the end for GitHub, CAD files, reports and so on. */
  projects: {
    intro: "Sample projects for now. Click one to read how it was made.",
    showOnHome: 3,      // how many of the first projects appear on the home page (0 for none)
    groups: [
      {
        heading: "Recent",
        list: [
          {
            title: "Pen Plotter",
            date: "Fall 2026",
            summary: "A two-axis drawing machine made from old printer parts.",
            photo: "images/project-plotter.svg",
            boxes: [
              { heading: "What It Is",
                text: ["A pen plotter is a robot that draws. Two motors move the pen left, right, up and down, and a small servo lifts it off the paper between lines.",
                       "I wanted one because printers are boring to watch and this is not."],
                photo: "images/project-plotter.svg", caption: "First sketch, before I knew how much belts stretch." },
              { heading: "Hardware",
                text: ["The rails and one of the motors came out of a dead inkjet printer. The rest is 3D printed or cut from scrap aluminum.",
                       "The hardest part was keeping the pen arm stiff. Mine sagged until I added a second rail."] },
              { heading: "Software",
                text: ["An Arduino runs the motors. My laptop turns a drawing into a list of moves and sends them over USB, one line at a time."] },
              { heading: "What I’d Change",
                text: ["Limit switches from day one. Without them it drove itself into the frame more than once."] }
            ],
            links: [ { name: "Code on GitHub", link: "https://github.com/" } ]
          },
          {
            title: "Bench Power Supply",
            date: "Summer 2026",
            summary: "An old computer supply turned into something useful for the desk.",
            photo: "images/project-psu.svg",
            boxes: [
              { heading: "Why",
                text: ["I was tired of running every project off a 9 V battery. A desk supply gives a steady voltage and shuts off when I wire something backwards."],
                photo: "images/project-psu.svg", caption: "Front panel layout." },
              { heading: "How It Went",
                text: ["The electronics worked the first time. The case took three tries, because I kept forgetting the knobs need room behind the panel."] }
            ],
            links: []
          },
          {
            title: "Camera Rocket",
            date: "Spring 2026",
            summary: "A model rocket that films its own flight, and sometimes its own crash.",
            photo: "images/project-rocket.svg",
            boxes: [
              { heading: "The Plan",
                text: ["Take a normal model rocket kit, stretch the body and fit a tiny camera that looks down at the ground."],
                photo: "images/project-rocket.svg", caption: "Camera near the top, parachute below it." },
              { heading: "Flights",
                text: ["The first flight was perfect and I forgot to press record. On the second one I got the video but the parachute stayed inside."] }
            ],
            links: []
          }
        ]
      },
      {
        heading: "Older Stuff",
        list: [
          {
            title: "RC Car",
            date: "Fall 2025",
            summary: "3D printed, too fast for the hallway.",
            photo: "images/project-car.svg",
            boxes: [ { heading: "Write-up", text: ["Write a few lines about this project here."], photo: "images/project-car.svg" } ],
            links: []
          },
          {
            title: "My First Circuit Board",
            date: "Spring 2025",
            summary: "Third version. We don’t talk about the first two.",
            photo: "images/project-board.svg",
            boxes: [ { heading: "Write-up", text: ["Write a few lines about this project here."], photo: "images/project-board.svg" } ],
            links: []
          },
          {
            title: "LED Clock",
            date: "Fall 2024",
            summary: "Tells the time, as long as you know how to read it.",
            photo: "images/project-clock.svg",
            boxes: [ { heading: "Write-up", text: ["Write a few lines about this project here."], photo: "images/project-clock.svg" } ],
            links: []
          }
        ]
      }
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

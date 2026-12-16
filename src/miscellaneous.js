export const entries = [
  {
    slug: "discovery-suit",
    title: "2001: A Space Odyssey — Discovery Suit",
    kind: "Costume",
    image: "discovery-suit.webp",
    position: "center 23%",
    alt: "I’m wearing my red Discovery suit with a wraparound visor and orange chest panel in front of a glass display case.",
    intro:
      "Inspired by Stanley Kubrick’s 1968 film 2001: A Space Odyssey and the replica work of Adam Savage, I set out to create a screen-accurate, wearable replica of the red Discovery spacesuit.",
    steps: [
      {
        title: "Research and 3D Modeling",
        text: "I began by collecting reference photographs and film stills. With limited documentation available, I used these images to determine the proportions of each component. I then created 3D models of the helmet, chest control panel, and various accessories, repeatedly comparing them to the original design.",
      },
      {
        title: "3D Printing and Assembly",
        text: "Once the models were complete, I 3D printed the individual components. I temporarily assembled the helmet using painter’s tape to check alignment, proportions, and fit before permanently joining the pieces.",
      },
      {
        title: "Surface Preparation and Painting",
        text: "To eliminate visible print lines and seams, I taught myself automotive bodywork techniques. I applied filler, sanded the surfaces, and added multiple coats of primer, repeating the process until I achieved a smooth finish. I then painted each component to match its appearance in the film.",
      },
      {
        title: "Final Assembly",
        text: "I installed the wraparound visor, assembled the orange chest control panel, and integrated the printed components into the red suit. The completed replica was fully wearable and won my school’s Halloween costume contest.",
      },
    ],
    galleryTitle: "Building the helmet",
    photos: [
      {
        image: "discovery-fit.webp",
        alt: "White helmet sections held together with strips of blue tape.",
        caption: "Checking the fit",
      },
      {
        image: "discovery-shell.webp",
        alt: "The gray helmet shell on a stand with the visor opening exposed.",
        caption: "Ready for red",
      },
      {
        image: "discovery-costumes.webp",
        alt: "The finished red suit in the middle of a group in costume.",
        caption: "The suit in action",
      },
    ],
  },
  {
    slug: "harry-potter-wii-remote",
    title: "Harry Potter Wii Remote",
    kind: "Controller project",
    image: "wii-remote.webp",
    position: "center 60%",
    alt: "I point my white Wii Remote at a shop window and the display lights up.",
    video: "/videos/wii-remote.mp4",
    poster: "wii-remote-demo.webp",
    captions: "/videos/wii-remote.vtt",
    intro:
      "The night before my trip to Universal Studios Florida, I had a Wii Remote with a broken shell and a slightly ridiculous idea. Could I use it to cast spells?",
    steps: [
      {
        title: "Designing the Circuit",
        text: "I wanted a cheaper way to try the interactive spells at The Wizarding World of Harry Potter. I designed a simple circuit around an infrared LED. The idea was to give the park’s sensors a point of infrared light to follow as I moved the remote.",
      },
      {
        title: "Wiring the A Button",
        text: "I rewired the Wii Remote so pressing the A button turned on the LED. That way, I could switch on the light with my thumb and wave the remote like a wand without changing my grip.",
      },
      {
        title: "Casting a Spell",
        text: "At the park, I pointed the remote at a shop window, pressed A and gave it a flick. The display lit up! I’d spent less than I would have on an interactive wand, and I got to cast a spell with a Wii Remote.",
      },
    ],
  },
  {
    slug: "omuc-internship",
    title: "Ontario Municipal Utilities Company Internship",
    kind: "Internship",
    image: "omuc-engineering.webp",
    position: "center 75%",
    alt: "I’m presenting what I learned about engineering at Ontario Municipal Utilities Company.",
    intro:
      "In the summer of 2026, I spent six weeks working alongside engineers at Ontario Municipal Utilities Company.",
    notes: [
      "I worked with Excel, learned to read engineering plans and sat in on land development meetings. For capital improvement projects, I learned how to estimate costs and evaluate proposals.",
      "One highlight was getting to work on the same sewer expansion project in the office and out in the field. I used the city’s geographic information system (GIS) to map backflow devices and grease interceptors. Later, I helped install and inspect the equipment I’d plotted on the map.",
    ],
    galleryTitle: "Internship highlights",
    photos: [
      {
        image: "omuc-backhoe.webp",
        alt: "A view into the cab of a yellow backhoe from the equipment yard.",
        caption: "Inside the backhoe",
      },
      {
        image: "omuc-truck.webp",
        alt: "A utility truck and hose set up beside an open manhole on a residential street.",
        caption: "Utility work in the field",
      },
      {
        image: "omuc-certificates.webp",
        alt: "Two interns holding their certificates with members of the utilities team.",
        caption: "With the OMUC team",
      },
    ],
  },
  {
    slug: "shelbytron",
    title: "Shelbytron",
    kind: "Antweight robotics · 2024",
    image: "shelbytron-drive.webp",
    position: "center 56%",
    alt: "Shelbytron, my red one-pound robot, turning in place and driving across the floor.",
    video: "/videos/shelbytron.mp4",
    captions: "/videos/shelbytron.vtt",
    intro:
      "I built Shelbytron and Kenergy for the same one-pound antweight class. Both robots made their competition debut in 2024.",
    notes: [
      "I drew some of my inspiration for Shelbytron from watching Tombstone on BattleBots. I’d designed Kenergy as a flipper, and I wanted to see what I could do with a vertical spinner under the same weight limit.",
      "I enjoyed the engineering challenge, but Shelbytron had recurring overheating issues and never matched Kenergy’s results in competition.",
      "The crowd helped me decide which robot to bring back for a second season. Kenergy had become a fan favorite, while Shelbytron got a lukewarm reception. I retired Shelbytron at the end of 2024 and focused on Kenergy.",
    ],
  },
  {
    slug: "gamecube-controller-mods",
    title: "GameCube Controller Mods",
    kind: "Controller mods",
    image: "gamecube.svg",
    alt: "Illustration of a purple GameCube controller with a yellow C stick.",
    comingSoon: true,
  },
  {
    slug: "game-boy-advance",
    title: "Modded Game Boy Advance",
    kind: "Handheld mods",
    image: "game-boy.svg",
    alt: "Illustration of a pink Game Boy Advance.",
    comingSoon: true,
  },
  {
    slug: "open-sauce-trips",
    title: "Open Sauce Trips",
    kind: "Photo journal",
    featured: true,
    image: "open-sauce.svg",
    alt: "Illustration of a camera with a pink lens and a flash.",
    comingSoon: true,
  },
];

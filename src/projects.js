export const projects = [
  {
    slug: "contour-atlas",
    title: "Kenergy",
    kind: "Combat Robotics",
    summary:
      "Our one-pound flipper battle bot is the 2026 Robot Rumble champion.",
    image: "kenergy-0437.webp",
    alt: "Pink Kenergy robot in front of a boxed Ken doll, with a trophy on the left.",
    photos: [
      {
        year: 2024,
        title: "SLCR debut",
        description:
          "We wanted to see how far a simple flipper could go in SLCR’s one-pound antweight class. We didn’t think every combat robot had to look intimidating or spend the whole match on the attack. The Barbie movie gave us the name and the look. Our first design was rough around the edges, but it was bright pink and had Ken in sunglasses right up front.",
        image: "kenergy-2024.webp",
        alt: "The original pink Kenergy robot held up in front of the competition field.",
        framing: { transform: "scale(1.74)", transformOrigin: "left 62%" },
      },
      {
        year: 2025,
        title: "District award and regional podium",
        description:
          "For Kenergy’s second season, we focused on how it felt to drive. Our updated drivetrain made Kenergy faster and gave us finer control over its speed. In May, we won the CJUHSD District Award at Plastic Pandemonium. We also made the regional podium that year, placing third at the DOD6 Regional.",
        image: "kenergy-2025.webp",
        alt: "Matthew and two fellow competitors holding their trophies in the gym.",
      },
      {
        year: 2026,
        title: "Robot Rumble champion",
        description:
          "In year three, we designed a Formula-style rear bumper that helped us earn the Control Award. We also improved Kenergy’s wheels and drive strength. The flipper had more lifting force, and we had finer control over it. On April 25, 2026, we won Robot Rumble and brought home the gold trophy alongside our little pink champion.",
        image: "kenergy-award.webp",
        alt: "Matthew holding Kenergy and the gold Robot Rumble trophy.",
        framing: { objectPosition: "center 20%" },
      },
      {
        year: 2027,
        title: "Final season",
        description:
          "We’re bringing Kenergy back to SLCR for its fourth and final season. Our goals are to reclaim the district title and win the regional championship. In three seasons, our little pink robot has become a serious contender in Southern California and a crowd favorite. We want to give everyone who remembers Ken in his sunglasses one last reason to cheer.",
        image: "kenergy-2027.webp",
        alt: "Trophies from past seasons on display beside Kenergy’s boxed Ken doll.",
        framing: { objectPosition: "center 28%" },
      },
    ],
  },
  {
    slug: "ftc",
    title: "FTC",
    kind: "FIRST Tech Challenge",
    summary: "From our workbench to the FIRST Tech Challenge field.",
    alt: "Team members gathered around a robot and laptop at a competition.",
    intro:
      "Pink Robotics has provided the robot code for all three seasons we’ve competed as Oaxis, Chaffey High School’s FIRST Tech Challenge team.",
    seasons:
      "We started with INTO THE DEEP in 2024–25, returned for DECODE in 2025–26, and are now competing in BIOBUZZ for the 2026–27 season.",
    update: {
      title: "Entity identification",
      description:
        "We’re working on entity identification for the 2026–27 BIOBUZZ FTC season. In this test, our code draws a green box around each yellow ball it detects as the balls roll and bounce across the camera’s view.",
      video: "/videos/biobuzz-entity-identification.mp4",
      poster: "/images/ftc-biobuzz.webp",
    },
    image: "ftc-team.webp",
    photos: [
      {
        image: "ftc-field.webp",
        alt: "Team 28217 robot beside a laptop near the playing field.",
        title: "Programming for competition",
        description:
          "Matthew wrote our autonomous routines so the robot could follow a path and score on its own. He built driver assists, fine-tuned the controls with our driver, and fixed bugs between matches based on what we saw on the field.",
      },
      {
        image: "ftc-engineering.webp",
        alt: "Team members working together on the FTC robot’s frame and intake at a workbench.",
        title: "Our engineering process",
        description:
          "During DECODE, Matthew worked with our 3D designer on a ramp to guide game pieces into the robot. We tested how reliably the robot picked them up, revised the design, and tested again. Matthew updated the control code as the intake changed.",
      },
    ],
    outreach:
      "Through Curiosity Crew, we shared coding, circuits, and 3D modeling with younger students at the Ovitt Family Community Library.",
    interleague:
      "As lead coder and assistant engineer, Matthew Pankratz-Ruiz also wrote Team #28218’s FTC drive code. The team earned second place in the Outreach Award category at the regional FTC Interleague Tournament.",
  },
  {
    slug: "curiosity-crew",
    title: "Curiosity Crew",
    kind: "Team projects",
    summary: "Hands-on science and robotics activities in our community.",
    alt: "Participants working together at an outdoor activity table.",
    caption: "Community activity day",
    text: "At our outdoor activity table, we invite visitors to try a project together. At the booth, we share our robots, trophies, and examples of our work.",
    image: "crew-outdoors.webp",
    photos: [
      {
        image: "crew-booth.webp",
        alt: "Outdoor display with a project board, robots, and trophies.",
      },
    ],
  },
  {
    slug: "miscellaneous",
    title: "Miscellaneous",
    kind: "Project notebook",
    summary: "Our costumes, workshops, and side projects.",
    alt: "A person in a red space suit with a visor and an orange chest panel, standing with two others in costume.",
    caption: "Space suit costume",
    text: "We make time for projects outside the arena, too. Here we’re sharing a red space suit with an orange control panel and a look inside one of our group workshops.",
    image: "misc-costume.webp",
    photos: [
      {
        image: "workshop.webp",
        alt: "Workshop participants gathered around a table with craft materials.",
      },
    ],
  },
];

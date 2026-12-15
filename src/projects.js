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
      "We started Oaxis at Chaffey High School in Ontario, California, in January 2025. We joined the INTO THE DEEP season with a REV DUO starter robot. By the next season, the eight of us were designing and printing our own parts.",
    roles:
      "Matthew Pankratz-Ruiz served as our lead engineer and programmer, working alongside our driver to connect what we saw on the field with what we changed in the code.",
    image: "ftc-team.webp",
    photos: [
      {
        image: "ftc-pit.webp",
        alt: "Close-up of a team member working on the robot in the pit.",
        title: "Three ways to pick up a game piece",
        description:
          "Our first design depended on a human player to load the robot. That slowed us down, so we tried an elastic intake. It struggled to collect balls on the left side. For our third design, we added 3D-printed omni wheels to guide the balls onto a curved ramp.",
        detail:
          "Our 10-inch ramp was too big for our printer. We tested two pieces with a dovetail joint, then narrowed the ramp to 9 inches so we could print it in one piece.",
      },
      {
        image: "ftc-field.webp",
        alt: "Team 28217 robot beside a laptop near the playing field.",
        title: "From the laptop to the field",
        description:
          "We programmed the robot to follow its own paths during the autonomous period. When our driver took over, we wanted the controls to feel like a familiar game controller. The left stick moved the robot across the field, and the right stick turned it.",
        detail:
          "One driving problem turned out to be a wheel we had installed backwards. We corrected it and calibrated each wheel individually. During matches, our driver and coach kept talking about positioning and how much time we had left.",
      },
    ],
    outreach:
      "At a school rally, our robot delivered the Homecoming Court results. Through Curiosity Crew, we also brought engineering workshops to the Ovitt Family Community Library in Ontario, where younger students explored 3D modeling, circuits, and coding.",
    interleague:
      "Matthew Pankratz-Ruiz was lead coder and assistant engineer for the team, which earned second place in the Outreach Award category at the regional FTC Interleague Tournament.",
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

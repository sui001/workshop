// The whole site is driven by this list. To add a project, add an entry to a group's `projects`.
// Each project has `items`, the things you can flip between on its page:
//   { label, page: "https://..." }            a live page (build guide, visualisation), shown in a frame
//   { label, readme: "repo", path: "dir/" }   a README from GitHub, rendered here (path optional)
// `private: true` shows the card but not the contents (the repo is private on GitHub).
// `locked: [{ label, url }]` on a private project adds links that only open for Sui (e.g. a claude.ai page).
window.SITE = {
  title: "Sui's workshop",
  intro:
    "The machines and creatures I am building for the Cybernetic Garden, my PhD artwork at the ANU School of " +
    "Cybernetics. A garden of machines that sense the room and react to the people in it. " +
    "Pick a group, then a project. Use the arrow keys (or the buttons) to walk through everything in order.",
  groups: [
    {
      id: "homeostat",
      title: "The Homeostat",
      colour: "#0a7d32",
      blurb:
        "Rebuilding W. Ross Ashby's 1948 Homeostat, a machine that keeps itself steady by rewiring itself when " +
        "pushed. First as a simulation, then as real hardware: knobs, needles, faders and a robot arm.",
      projects: [
        {
          id: "sim",
          title: "The Homeostat, Digital Edition",
          blurb: "The whole machine on one web page. Four units pushing on each other until they settle. Drag the needles and watch it recover.",
          items: [
            { label: "Simulation", page: "https://sui001.github.io/homeostat/sim/homeostat.html" },
            { label: "Read me", readme: "homeostat", path: "sim/" },
          ],
        },
        {
          id: "pot-node",
          title: "Pot nodes and the wired ring",
          blurb: "Four small hand-built units, each a knob and a needle, wired in a ring so they push on each other like Ashby's originals.",
          items: [
            { label: "Build guide", page: "https://sui001.github.io/homeostat/visualiser/homeostat_pot_node_build_guide.html" },
            { label: "Build log", page: "https://sui001.github.io/homeostat/visualiser/homeostat_pot_node_build.html" },
            { label: "Boards journey", page: "https://sui001.github.io/homeostat/visualiser/homeostat_pot_node_boards.html" },
            { label: "Foil board layout", page: "https://sui001.github.io/homeostat/builds/node/boards/foilboard.html" },
            { label: "Read me", readme: "homeostat", path: "builds/node/" },
          ],
        },
        {
          id: "fader",
          title: "Motorised fader",
          blurb: "A motorised slider from a mixing desk that moves by itself when the homeostat moves, and pushes back when you move it.",
          items: [
            { label: "Build log", page: "https://sui001.github.io/homeostat/visualiser/homeostat_tl_fader_build.html" },
            { label: "Read me", readme: "homeostat", path: "builds/fader/" },
          ],
        },
        {
          id: "bench",
          title: "Bench build",
          blurb: "The first homeostat on the bench, step by step.",
          items: [{ label: "Build log", page: "https://sui001.github.io/homeostat/visualiser/homeostat_bench_build.html" }],
        },
        {
          id: "unit",
          title: "Ashby's unit, redrawn",
          blurb: "Drawings and visualisations of how one of Ashby's units actually works inside.",
          items: [
            { label: "Unit redrawn", page: "https://sui001.github.io/homeostat/visualiser/homeostat_unit_redrawn.html" },
            { label: "Glade visualiser", page: "https://sui001.github.io/homeostat/visualiser/homeostat_glade_visualiser_v1_1.html" },
            { label: "With sound", page: "https://sui001.github.io/homeostat/visualiser/homeostat_visualiser_v1_1_audio.html" },
          ],
        },
        {
          id: "kinova",
          title: "Robot arm strand printer",
          blurb: "A Kinova robot arm that draws in light and prints in strands, driven by the homeostat.",
          items: [
            { label: "Read me", readme: "homeostat", path: "kinova/" },
            { label: "Print simulation", page: "https://sui001.github.io/homeostat/kinova/arm/print_sim.html" },
            { label: "Spiral simulation", page: "https://sui001.github.io/homeostat/kinova/arm/spiral_sim.html" },
          ],
        },
        {
          id: "distributed",
          title: "Homeostat ii: room scale",
          blurb: "Four wireless units and a motion sensor spread around a room. People walking past are the disturbance.",
          items: [{ label: "Read me", readme: "homeostat", path: "builds/distributed/" }],
        },
        {
          id: "led",
          title: "Homeostat i: LEDs",
          blurb: "The very first version, May 2026. Lights instead of needles.",
          items: [{ label: "Read me", readme: "homeostat", path: "builds/led/" }],
        },
        {
          id: "toilet",
          title: "The Toilet Homeostat",
          blurb: "Door counters on a building's toilet doors, feeding a homeostat. Yes, really.",
          items: [
            { label: "Neural field", page: "https://sui001.github.io/tn/" },
            { label: "Read me", readme: "homeostat", path: "builds/toilet/" },
          ],
        },
        {
          id: "uniselector",
          title: "Uniselector from relays",
          blurb: "Ashby's machine rewired itself with a telephone exchange part called a uniselector. Rebuilding that behaviour with clicking relays.",
          items: [{ label: "Read me", readme: "homeostat", path: "experiments/uniselector/" }],
        },
        {
          id: "all-pages",
          title: "Every homeostat page",
          blurb: "The full index of build logs and visualisations in the homeostat repo.",
          items: [
            { label: "Index", page: "https://sui001.github.io/homeostat/visualiser/" },
            { label: "Front page", page: "https://sui001.github.io/homeostat/" },
          ],
        },
      ],
    },
    {
      id: "drawing",
      title: "Drawing machines",
      colour: "#0b4fb3",
      blurb: "Plotters, arms and gadgets that make marks on paper, driven by sound, movement and maths.",
      projects: [
        {
          id: "piplot",
          title: "piplot",
          blurb: "A pen plotter run from a Raspberry Pi, with a curve studio in the browser.",
          items: [
            { label: "Site", page: "https://sui001.github.io/piplot/" },
            { label: "Read me", readme: "piplot" },
          ],
        },
        {
          id: "pointillism-arm",
          title: "Pointillism arm",
          blurb: "Visitors draw on a pad, and a robot arm paints what they drew, one dab at a time.",
          items: [
            { label: "Site", page: "https://sui001.github.io/pointillism-arm/" },
            { label: "Read me", readme: "pointillism-arm" },
          ],
        },
        {
          id: "gen2d",
          title: "gen2d: the listening city",
          blurb: "A plotter that listens to the room and draws the city it imagines. A clap forks a road.",
          items: [{ label: "Read me", readme: "gen2d" }],
        },
        {
          id: "etchatron",
          title: "Etchatron",
          blurb: "A motorised Etch A Sketch, made for Prof. Thomas Fischer. Motors turn the knobs.",
          items: [{ label: "Read me", readme: "etchatron" }],
        },
        { id: "plotterpi", title: "plotterpi", private: true, blurb: "Watch a room, draw where people went." },
        { id: "genarm", title: "genarm", private: true, blurb: "A robot arm that draws its landscape." },
        { id: "pointillism-portrait", title: "Pointillism portrait", private: true, blurb: "Turns a photo into a dot painting job for the arm." },
        { id: "grover", title: "Grover", private: true, blurb: "An outdoor, large scale drawing robot." },
        {
          id: "marlin-polargraph",
          title: "Polargraph firmware",
          blurb: "Firmware for a vertical plotter that hangs from two strings.",
          items: [{ label: "Read me", readme: "Marlin-polargraph" }],
        },
      ],
    },
    {
      id: "creatures",
      title: "Creatures that sense",
      colour: "#c2410c",
      blurb: "Small machines that notice people (by radar, light, touch or WiFi) and answer back with movement and sound.",
      projects: [
        {
          id: "tuft",
          title: "Tuft",
          blurb: "Servo grass. Clumps of motorised blades that sway together, passing a wind between them.",
          items: [
            { label: "Site", page: "https://sui001.github.io/tuft/" },
            { label: "Read me", readme: "tuft" },
          ],
        },
        {
          id: "room-theremin",
          title: "Room theremin",
          blurb: "Play music by walking around a room. A radar tracks up to three people, each one a voice.",
          items: [{ label: "Read me", readme: "room-theremin" }],
        },
        {
          id: "radar-pong",
          title: "Radar Pong",
          blurb: "Pong played by walking. Every person in the room is a paddle.",
          items: [{ label: "Read me", readme: "radar-pong" }],
        },
        {
          id: "ruckus",
          title: "Ruckus",
          blurb: "Hobby servos' own buzzing and whining, tuned by ear and played as instruments.",
          items: [{ label: "Read me", readme: "ruckus" }],
        },
        {
          id: "ludic-roomba",
          title: "Ludic Roomba",
          blurb: "A robot vacuum given playtime. It stops cleaning and starts exploring. Runs in your browser.",
          items: [
            { label: "Play it", page: "https://sui001.github.io/Ludicrous-roombah/" },
            { label: "Read me", readme: "Ludicrous-roombah" },
          ],
        },
        {
          id: "wifi-sensing",
          title: "WiFi sensing kit",
          blurb: "Three cheap boards learn what you are doing from WiFi signals alone.",
          items: [{ label: "Read me", readme: "wifi-sensing-kit" }],
        },
        {
          id: "heartbeat",
          title: "Heartbeat exchange",
          blurb: "Two wearable devices. You feel the other person's heartbeat, they feel yours.",
          items: [{ label: "Read me", readme: "heartbeat-exchange" }],
        },
        {
          id: "stage-tracker",
          title: "Stage tracker",
          blurb: "A single light on an LED strip follows a performer across a stage.",
          items: [{ label: "Read me", readme: "Stage-Tracker" }],
        },
        {
          id: "organism",
          title: "Organism",
          blurb: "Early sense and respond sketches: blinking in the dark, chatting by infrared.",
          items: [{ label: "Read me", readme: "organism" }],
        },
        { id: "chaos", title: "Chaos", private: true, blurb: "A swarm of boards that vote with each other over radio." },
        { id: "plant-buzzer", title: "Plant buzzer", private: true, blurb: "Touch the leaf and the plant plays a note." },
        {
          id: "lakibeam",
          title: "LIDAR room scanner",
          blurb: "Live room scanning with a spinning laser sensor, viewed in the browser.",
          items: [{ label: "Read me", readme: "lakibeam-viewer" }],
        },
      ],
    },
    {
      id: "ideas",
      title: "New ideas",
      colour: "#7e22ce",
      blurb: "Creatures still on paper.",
      projects: [
        { id: "remanence", title: "Remanence", private: true, blurb: "A touch frame that writes into old 1970s magnetic core memory. The first core now reads and writes on the bench.",
          locked: [{ label: "Build plan", url: "https://claude.ai/artifact/QxLyGvj1oC7uSpJTseoKdk" }] },
        { id: "haustorium", title: "Haustorium", private: true, blurb: "Idea stage, notes only." },
        { id: "fanbase", title: "Fan Base", private: true, blurb: "A big, ugly wall of salvaged computer fans. Idea stage, notes only." },
        { id: "constellation", title: "Constellation", private: true, blurb: "A ceiling of lights where one bright line slowly draws itself across a turning night sky. Working simulation, no hardware yet." },
      ],
    },
    {
      id: "making",
      title: "Workshop and making",
      colour: "#b91c1c",
      blurb: "The tools behind the creatures: a kiln controller, 3D printers, ceramics, and parts printed from scratch.",
      projects: [
        {
          id: "kiln",
          title: "Kiln controller",
          blurb: "A new brain for an old three-phase kiln.",
          items: [{ label: "Read me", readme: "kiln-control" }],
        },
        {
          id: "ceramics-102",
          title: "Ceramics 102 zine",
          blurb: "A re-introduction to ceramics, as a zine.",
          items: [{ label: "Zine", page: "https://sui001.github.io/ceramics-102/" }],
        },
        {
          id: "extruder",
          title: "Ceramic extruder controller",
          blurb: "Controller for a clay extruder.",
          items: [{ label: "Read me", readme: "switching-ceramic-extruder-controller" }],
        },
        {
          id: "ender",
          title: "Ender 5 Plus firmware",
          blurb: "Modified firmware for the big 3D printer.",
          items: [{ label: "Read me", readme: "Ender-5-Plus-Firmware" }],
        },
        { id: "gen3d", title: "Groundskeeper printer", private: true, blurb: "A 3D printer driven by the garden, and the build log of every part." },
        { id: "s31zero", title: "ESP32 breakout board", private: true, blurb: "A circuit board designed by script, every pin labelled." },
        { id: "handguard", title: "Motorbike hand guards", private: true, blurb: "Printable hand guards rebuilt from the originals." },
      ],
    },
    {
      id: "earlier",
      title: "Earlier and teaching",
      colour: "#0e7490",
      blurb: "Projects from before the PhD, and things made for classes.",
      projects: [
        {
          id: "art-art-art",
          title: "Art! Art! Art!",
          blurb: "Turning the radio chatter between machines into pictures and sound.",
          items: [
            { label: "Read me", readme: "Art-Art-Art" },
            { label: "Sound page", page: "https://sui001.github.io/Art-Art-Art/sound/" },
          ],
        },
        {
          id: "contrib",
          title: "Agentic Coding Studio skills",
          blurb: "Shared Claude Code skills from the COMP4020/8020 class.",
          items: [{ label: "Read me", readme: "contrib" }],
        },
        {
          id: "mission-planner",
          title: "Mission Planner files",
          blurb: "Drone autopilot helpers.",
          items: [{ label: "Read me", readme: "mission_planner" }],
        },
      ],
    },
  ],
};

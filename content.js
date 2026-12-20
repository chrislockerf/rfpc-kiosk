/* ============================================================================
   RFPC KIOSK — EDITABLE CONTENT
   ----------------------------------------------------------------------------
   ALL words shown on the kiosk live in this file. Nothing editable is left in
   the HTML. Edit the text between the "quotes". Keep the quotes, colons,
   commas and [ ] { } brackets exactly as they are — they're the scaffolding.

   Punctuation you can copy/paste:
     curly quotes  “ ”  ’      em dash —      middle dot ·
     arrow →       times ×     ellipsis …     diamond ◆

   HOW IT'S ORGANIZED
     games[]  → one block per machine, in floor order. Inside each machine,
                pages[] is that machine's screens IN THE ORDER THEY PLAY.
                Everything one page shows sits in that page's single { } block:

                  key        → which layout to use. Built-ins: intro ·
                               gameoverview · rundown · multiball · strategy ·
                               hold. Any other key is a themed box page.
                  pageTitle  → the big text on the RIGHT of the header
                  eyebrow    → the small line under it
                  proTip     → this page's italic footer tip
                  kicker     → the small label above each box's title
                  boxes[]    → the cards on the page (each expands full-stage)

                To reorder pages, move a whole { } block. To delete a page,
                delete its block. To add one, copy a block and change the key.

     labels{} → the handful of shared labels used by the floor screen and the
                between-game breather pages.
     breathers (per machine) / breatherPool → the between-machine pages.
   ============================================================================ */

window.RFPC_CONTENT = {

  /* ==========================================================================
     SHARED LABELS — the floor screen and breather pages
     ========================================================================== */
  labels: {
    floor:    { eyebrow: "The Lockedown", title: "On The Floor", nowUpPrefix: "Now Up · ", nowUpChip: "Now Up", venue: "The Lockedown" },
    houseTip: { eyebrow: "House Rules", title: "House Tip", pageTitle: "Play Better Tonight", kicker: "House Tip" },
    lingo:    { eyebrow: "Speak The Language", title: "Pinball Lingo", pageTitle: "The Words On The Floor", kicker: "Pinball Lingo" },
    overheard:{ eyebrow: "Real Talk", title: "Overheard", pageTitle: "The Lockedown", byline: "— overheard at The Lockedown",
                proTip: "You’re not mad at the machine. You’re mad at yourself." },
    holdFallback: "Now playing at The Lockedown.",
  },

  /* ==========================================================================
     WELCOME — plays first, before Star Wars (AbleSign: ?start=welcome).
     Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
     ========================================================================== */
  welcome: {
    "pages": [
      {
        "pageTitle": "Welcome",
        "eyebrow": "River Forest Pinball Club",
        "proTip": "No matter how well you plan, sometimes the ball just drains.",
        "key": "splash",
        "title": "Welcome To The Lockedown",
        "taglines": [
          "Eight machines. One basement. Zero mercy.",
          "Your outlanes called. They miss you.",
          "Leave your ego at the door. The machines will take it anyway.",
          "Free play. No excuses."
        ]
      },
      {
        "pageTitle": "House Rules",
        "eyebrow": "Read Before You Flip",
        "proTip": "Questions or stuck balls  — find Chris.",
        "key": "rules",
        "intro": "Play hard, play nice. Six rules keep the basement running.",
        "bullets": [
          "Drinks never touch the glass. Ever.",
          "Nudge, don't shove. Tilts are your problem.",
          "Stuck ball? Grab Chris — don't lift the glass or open the coin door.",
          "One game at a time. Let others rotate in.",
          "Kids welcome, with a grown-up close by.",
          "Trash talk encouraged. Sore losing is not."
        ]
      },
      {
        "pageTitle": "The Lineup",
        "eyebrow": "Tonight On The Floor",
        "proTip": "Every table gets its own deep dive next — leaderboard, rules, modes and strategy.",
        "key": "lineup",
        "rows": [
          {
            "game": "star-wars",
            "name": "Star Wars",
            "line": "Eight heroes battle the Empire. Pick a mission and go."
          },
          {
            "game": "godzilla",
            "name": "Godzilla",
            "line": "Smash cities, fight monsters, save the world from the Xiliens."
          },
          {
            "game": "james-bond",
            "name": "James Bond 007",
            "line": "Play through six iconic Sean Connery 007 films."
          },
          {
            "game": "deadpool",
            "name": "Deadpool",
            "line": "Ninjas, villains and chimichangas. Fourth wall optional."
          },
          {
            "game": "foo-fighters",
            "name": "Foo Fighters",
            "line": "Defend cities from the Overlord, save the world.  Jam to some tunes along the way."
          },
          {
            "game": "jurassic-park",
            "name": "Jurassic Park",
            "line": "Help stranded workers escape Nebula Island.  Feed the T-Rex. Try not to become lunch."
          },
          {
            "game": "john-wick",
            "name": "John Wick",
            "line": "Play through the enemies of all 4 films.  Every shot has consequences. Pick your contract."
          },
          {
            "game": "monster-bash",
            "name": "Monster Bash",
            "line": "Get the band together to rock Transylvania. The monsters do the rest."
          },
          {
            "game": "darts",
            "name": "Spyder Darts",
            "line": "Pick your game carefully. Loser buys the next round."
          }
        ]
      },
      {
        "pageTitle": "Get On The Board",
        "eyebrow": "Stern Insider",
        "proTip": "Only the Stern tables connect to the online leaderboards — Monster Bash keeps its own high scores.",
        "key": "board",
        "qrUrl": "https://insider.sternpinball.com/",
        "qrCaption": "Scan to join Stern Insider — it's free",
        "bullets": [
          "Scan the code and create a free Stern Insider account.",
          "Start a game, then scan the QR code on the machine's screen with the Insider app.",
          "Every game logs to your profile and the house leaderboards.",
          "Earn achievements unique to each machine.",
          "Beat a high score and your name shows up on this TV."
        ]
      },
      {
        "pageTitle": "Pinball Lingo",
        "eyebrow": "Speak The Language",
        "proTip": "Say SDTM out loud and you’ve officially lost a ball to it.",
        "key": "lingo",
        "intro": "Eight words you’ll hear around the basement tonight.",
        "rows": [
          {
            "term": "Drain",
            "def": "Losing the ball down an outlane or between the flippers. Usually paired with a swear word from your mouth."
          },
          {
            "term": "SDTM",
            "def": "Straight Down The Middle. The worst kind of drain.  Unsaveable. Nothing you could do."
          },
          {
            "term": "Outlane",
            "def": "The far-left and far-right lanes by the flippers. Ball goes in, ball goes away."
          },
          {
            "term": "Cradle",
            "def": "Trapping the ball on a raised flipper to stop, breathe and aim."
          },
          {
            "term": "Multiball",
            "def": "Two or more balls in play at once. Chaos, and a lot of points, especially if you know how to score on the mode."
          },
          {
            "term": "Jackpot",
            "def": "The big-value shot lit during a multiball or mode. Go get it."
          },
          {
            "term": "Tilt",
            "def": "Shove the machine too hard and it kills your ball — and your bonus.  The tilt bobs are not in these machines, so a tilt is quite the accomplishment!"
          },
          {
            "term": "Wizard Mode",
            "def": "The end-game mode you earn by finishing everything else."
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     THE EIGHT MACHINES — in floor order.
     ========================================================================== */
  games: [

    /* ======================================================================
       STAR WARS: FALL OF THE EMPIRE
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "star-wars",
      title: "Star Wars",
      maker: "Stern · 2025",
      proTip: "Join the Rebellion and take down Darth Vader, the Emperor and the evil Empire.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2025",
          proTip: "John Borg’s return to Star Wars — his very first pinball design was Data East’s 1992 Star Wars.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "John Borg" },
            { role: "Code / Rules", names: "Raymond Davidson, Andrew Wilkening" },
            { role: "Engineering / Mechanics", names: "John Rotharmel, Robert Blakeman" },
            { role: "Sound", names: "Jerry Thompson, Bob Baffy" },
            { role: "Release", names: "Stern · 2025 · Premium" },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Play a character’s mission for 2× jackpots in multiball, finish it for 3×, finish their Bonus Mission for 4×.",
          key: "gameoverview",
          intro: "Star Wars: Fall of the Empire marks designer John Borg’s return to the Star Wars license more than 30 years after his very first pinball machine, Data East’s 1992 Star Wars. Built on Stern’s new SPIKE 3 platform, it retells the Original Trilogy and digs into corners of the story earlier Star Wars machines passed over, as Luke and a ragtag band of rebels set out to bring down the Empire.",
          bullets: [
            "Spell FORCE to light up to three Rebel Missions for eight characters.",
            "Played missions boost that character’s multiball jackpots.",
            "Start Falcon Features at the center ramp; Jabba Events at the Sarlacc Pit.",
            "Return lanes qualify Vader modes at the left scoop.",
            "Rip the spinners to spell JEDI for the FORCE magnet ball save.",
            "Complete five mini-wizards on the road to the final Jedi Master wizard mode.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2025",
          proTip: "Start a Rebel Mission, Falcon Feature or Jabba Event first — they will carry into any multiball. Only Hoth and Lightspeed stack with each other.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Four sets of modes run side by side: Rebel Missions, Falcon Features, Jabba Events and Vader modes.",
            rows: [
              { label: "Rebel Missions", target: "FORCE Targets", desc: "Spell FORCE to light the eight character shots to start a Rebel Mission." },
              {
                label: "Falcon Features",
                target: "Center Ramp",
                desc: "Shoot it when the Falcon’s engines are lit to enable and activate Falcon Features.",
              },
              { label: "Jabba Events", target: "Sarlacc Pit", desc: "Drop Salacious Crumb twice, then spin the Pit to start a Jabba Event." },
              {
                label: "Vader Modes",
                target: "Left Scoop",
                desc: "Return lanes qualify; shoot Vader VUK to start.  Vader modes do not stack with any other modes.",
              },
              {
                label: "Rebel Combos",
                target: "Name Inserts",
                desc: "Two combos at one character starts its Super Mode.  Complete the mode for big points.  They can be played multiple times.",
              },
              {
                label: "Hyperspace Loops",
                target: "Right Ramp",
                desc: "TIE fighter shots to the right ramp start the mode.  Then pound the center ramp for jackpots.",
              },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            layout: "columns",
            lead: "Jump to Hyperspace in the Falcon, take down the AT-ATs, then both Death Stars.",
            rows: [
              {
                label: "Battle of Hoth",
                target: "Luke VUK",
                desc: "The Droids target lights locks; shoot Luke VUK to start; spell AT-AT for the super jackpot.",
              },
              { label: "Death Star", target: "Death Star Ramp", desc: "Hit the Death Star to open the lock, then lock three balls." },
              { label: "Death Star II", target: "Death Star Ramp", desc: "Destroy the first Death Star to move on to the second." },
              {
                label: "Lightspeed",
                target: "Center Ramp",
                desc: "The first Falcon Feature — don’t miss its timed start.  Build the jackpot value by hitting lit shots BEFORE shooting the center ramp to begin multiball.",
              },
            ],
          },
          skills: {
            kicker: "At The Plunge:",
            title: "Skill Shots",
            layout: "columns3",
            lead: "Plunge and hit any flashing shot to gain an advantage. Make it within three switches for a 2× Super Skill Shot.  Expires after 6 switch hits.",
            rows: [
              { label: "Right Orbit", target: "Relight", desc: "Relights every skill shot to collect again." },
              { label: "Either Bumper", target: "Ion Cannons", desc: "Three hits toward the next shot multiplier." },
              { label: "Left Orbit", target: "JEDI", desc: "Adds two JEDI letters." },
              { label: "Luke VUK", target: "FORCE", desc: "Spots three FORCE letters." },
              { label: "Droids Target", target: "Hoth Lock", desc: "Spots one Battle of Hoth lock — won’t start it." },
              { label: "Death Star", target: "Death Star Lock", desc: "Spots one Death Star lock — won’t start it." },
              { label: "Center Ramp", target: "Falcon", desc: "Two shots of progress toward the next Falcon Feature." },
              { label: "Sarlacc Pit / Drop", target: "Jabba", desc: "Two shots of progress toward the next Jabba Event." },
              { label: "Right Ramp", target: "TIE Fighters", desc: "Adds three TIE fighters." },
              { label: "Stormtrooper", target: "Hurry-Up", desc: "Starts the Stormtrooper hurry-up." },
            ],
          },
          button: {
            kicker: "Use the Force",
            title: "Action Button",
            lead: "Small button, big saves.",
            rows: [
              {
                label: "JEDI Ball Save",
                target: "Outlanes",
                desc: "Spell JEDI, then press the YELLOW button to fire the magnet to toss a draining ball back into play.  May the Force be with you.",
              },
              {
                label: "Lock In Jabba",
                target: "Sarlacc Pit",
                desc: "Press the ORANGE button while the ball spins in the Sarlacc Pit to select the Jabba Event you want to activate.",
              },
              { label: "Add-A-Ball", target: "Sarlacc Pit", desc: "Ten Sarlacc Pit spins during multiball light the button GREEN to add a ball." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Modes",
            layout: "columns",
            name: "Become a Jedi Master",
            body: "Five mini-wizards stand in the way — Not a Jedi Yet, Ewok Encounter, Sarlacc Escape, Never Tell Me The Odds and Dark Side Multiball — before the final showdown, Jedi Master.",
            chip: "",
            rows: [
              { label: "Not a Jedi Yet", target: "Play missions for 4 characters" },
              { label: "Ewok Encounter", target: "Play missions for all 8 characters" },
              { label: "Sarlacc Escape", target: "Play all 3 Jabba Events" },
              { label: "Never Tell Me The Odds", target: "Play 3 Falcon Features" },
              { label: "Dark Side Multiball", target: "10 Dark Side shots" },
              { label: "Jedi Master", target: "The final wizard mode" },
            ],
            note: "Bonus Missions you finish cut the characters needed for Not a Jedi Yet and Ewok Encounter by one each.",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Up to 5 extra balls a game — after that each one pays 25M.",
            rows: [
              { name: "Missions", body: "Finish 2, then 6 Rebel Missions." },
              { name: "Jabba", body: "Finish your first Jabba Event." },
              { name: "Dark Side", body: "Make 5 Dark Side Scoring shots." },
              { name: "TIE Fighters", body: "10, 30 and 60 at the right ramp." },
              { name: "Collect It", body: "Luke VUK or right ramp — the slingshots swap which is lit." },
            ],
          },
        },
        {
          pageTitle: "Rebel Missions",
          eyebrow: "Spell FORCE To Light Them",
          proTip: "Four blue shots finish a mission — white shots don’t count, but they pump up the value.",
          key: "missions",
          kicker: "The Rebels",
          boxes: [
            {
              name: "Yoda",
              target: "Spinners",
              detail: "Spinners add 10k to the shot value per spin. Missions: Meeting Yoda, Jedi Training, Seeing the Future. Bonus: The Final Lesson — a long spinner mode with ball-save checkpoints.",
              img: "assets/sw-yoda-mission.jpg",
            },
            {
              name: "Luke",
              target: "Luke VUK",
              detail: "The Luke VUK is always a possible blue shot, and it and the right ramp score 2×. Missions: Discovering the Force, Escaping the Death Star, Leaving Dagobah. Bonus: Dark Side Cave — spell FORCE inside the cave to face Vader.",
              img: "assets/sw-luke.jpg",
            },
            {
              name: "Droids",
              target: "Slings & Bumpers",
              detail: "Slingshots and bumpers move which shot is lit for 2×. Missions: Rebel Ship, Welcome to Tatooine, Ewok Deity. Bonus: Find R2-D2 — lock in roving shots with the Droids target.",
              img: "assets/sw-droids.jpg",
            },
            {
              name: "Lando",
              target: "Starts At 2×",
              detail: "Every blue shot starts at 2×, but too many sling or bumper hits drop it to 1×. Missions: Lando Calrissian, The Sellout, Lando’s Redemption. Bonus: Rescue Luke — a combo chase across the ramps.",
              img: "assets/sw-lando.jpg",
            },
          ],
        },
        {
          pageTitle: "More Rebel Missions",
          eyebrow: "Green · Yellow · Orange · Bonus",
          proTip: "Finish a mission, then shoot that character again with nothing running to start their Bonus Mission.",
          key: "missions2",
          kicker: "The Rebels",
          boxes: [
            {
              name: "Han",
              target: "Hurry-Ups",
              detail: "Every shot is a hurry-up that starts high and counts down. Missions: Han vs Greedo, Where’s Luke, Frozen in Carbonite. Bonus: Han & Leia — alternate left and right shots, then finish at the center ramp.",
              img: "assets/sw-han.jpg",
            },
            {
              name: "Chewie",
              target: "Sarlacc Spins",
              detail: "Sarlacc Pit spins add 50k per spin, and the center ramp scores 2×. Missions: Dejarik, Find C-3PO, Fix C-3PO. Bonus: Reunion — trade Pit shots and center ramps.",
              img: "assets/sw-chewie.jpg",
            },
            {
              name: "Leia",
              target: "Right Ramp 2×",
              detail: "The Luke VUK and center ramp build value; the right ramp scores 2×. Missions: Jailbreak, Trash Compactor, Rescuing Han. Bonus: Speeder Bikes — hurry-ups that roll into a 2-ball multiball.",
              img: "assets/sw-leia.jpg",
            },
            {
              name: "Obi-Wan",
              target: "VUK & Right Orbit",
              detail: "The Luke VUK and right orbit score 2× whenever they’re lit blue. Missions: Ben Meets Luke, The Message, Duel with Darth Vader. Bonus: Revealing the Truth — a marathon 28-shot mode.",
              img: "assets/sw-obiwan.jpg",
            },
          ],
        },
        {
          pageTitle: "Super Modes",
          eyebrow: "Two Combos At One Character",
          proTip: "Super Modes are untimed and stack with everything — even multiball.",
          key: "superModes",
          intro: "Combo into a flashing yellow character name twice to start that character’s Super Mode. Each one you finish pays 10M, plus 2.5M for every Super Mode already completed.",
          bullets: [
            "Yoda — Super Spinners: 100 spinner spins.",
            "Luke — Super FORCE: 5 FORCE target hits, left to right.",
            "Droids — Super Droids: 5 Droids target hits.",
            "Lando — Super Slings: 10 slingshot hits.",
            "Han — Super Lanes: 10 lit inlanes, never the same one twice in a row.",
            "Chewie — Super Sarlacc: 40 Sarlacc Pit spins.",
            "Leia — Super Ramps: 10 ramp shots.",
            "Obi-Wan — Super Pops: 10 bumper hits.",
          ],
        },
        {
          pageTitle: "Falcon Features",
          eyebrow: "Center Ramp · Engines Lit",
          proTip: "Right ramp into the center ramp as a combo gives two Falcon advances at once.",
          key: "falcon",
          kicker: "The Millennium Falcon",
          boxes: [
            {
              name: "Lightspeed Escape",
              target: "Center Ramp",
              detail: "Build the jackpot, then make the timed center ramp to start Lightspeed Multiball. Drain or run out of time and — like Alderaan — it’s gone.",
              img: "assets/sw-falcon.jpg",
            },
            {
              name: "That’s No Moon",
              target: "Sets Of Three",
              detail: "Search for Alderaan through sets of three lit shots. The center shot of each set scores 2×, and leftover time pays a bonus.",
            },
            {
              name: "Dogfight",
              target: "Center ↔ Right Ramp",
              detail: "Alternate the center and right ramps to shoot down TIE fighters. Combos into the right ramp score 2×.",
            },
            {
              name: "Never Tell Me The Odds",
              target: "Mini-Wizard",
              detail: "The fourth Falcon Feature — a multiball run through the asteroid field. Hit white shots, dodge the red asteroids.",
            },
            {
              name: "Welcome to Cloud City",
              target: "Both Orbits",
              detail: "Loop the left and right orbits for multiplied values, then cash both in at the center ramp.",
            },
          ],
        },
        {
          pageTitle: "Jabba Events",
          eyebrow: "Into The Sarlacc Pit",
          proTip: "Press the action button while the ball spins in the Pit to lock in the Jabba Event you want.",
          key: "jabba",
          kicker: "Jabba’s Palace",
          boxes: [
            {
              name: "Luke’s Gift",
              target: "Sarlacc Pit",
              detail: "Guide the droids into Jabba’s palace. Each shot resets a 30-second timer, and the final shot is always the Sarlacc Pit.",
              img: "assets/sw-jabba.jpg",
            },
            {
              name: "Jabba’s Palace",
              target: "Drop Target",
              detail: "Make lit shots to relight Salacious Crumb for bigger awards. Three drop target hits light the Pit for 5×.",
              img: "assets/sw-crumb.jpg",
            },
            {
              name: "Rancor Battle",
              target: "Shot Sequence",
              detail: "Untimed: Luke VUK, right orbit, right ramp, center ramp twice, Luke VUK, then the Pit. Quick combos multiply up to 3×.",
            },
            {
              name: "Sarlacc Escape",
              target: "Mini-Wizard",
              detail: "Play all three Jabba Events to unlock the fourth — a multiball where every Pit spin scores the jackpot.",
            },
          ],
        },
        {
          pageTitle: "Vader Modes",
          eyebrow: "The Dark Side",
          proTip: "The shot that starts a Vader mode adds +1× every time you return to it — slow down and farm it.",
          key: "vader",
          kicker: "Lord Vader",
          boxes: [
            {
              name: "Qualify",
              target: "Return Lanes",
              detail: "The return lanes alternate between lighting Dark Side Mystery and qualifying a Vader mode at the left scoop. Start it when nothing else is running.",
            },
            {
              name: "Pick Your Scene",
              target: "Left Scoop",
              detail: "After the scoop, the lit shot you hit picks the scene. Each Vader mode can only be played once per game.",
            },
            {
              name: "The Eight Scenes",
              target: "Start Shots",
              detail: "Tarkin (bumpers) · Lord Vader Arrives (left scoop) · Emperor’s Guidance (orbits) · Family Reunion (Luke VUK) · Death Star II Plans (Death Star) · Bounty Hunters (Sarlacc Pit) · Lack of Faith (Stormtrooper) · Emperor’s Orders (return lanes).",
            },
            {
              name: "Finish At Vader",
              target: "Vader Scoop",
              detail: "Every Vader mode ends with a shot to the Vader scoop, and each one you finish adds 500k to the next mode’s shot value.",
              img: "assets/sw-vader.jpg",
            },
            {
              name: "Dark Side Scoring",
              target: "Purple Shot",
              detail: "Finish any Vader mode and a roving purple shot pays 5% of your Vader points for the rest of the ball. Five of them light extra ball.",
            },
            {
              name: "Dark Side Multiball",
              target: "Ten Purple Shots",
              detail: "Ten Dark Side shots light a 3-ball mini-wizard. The Death Star scores 2× and relights every shot.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "The Road To Jedi Master",
          proTip: "Each Bonus Mission you finish cuts the characters needed for Not a Jedi Yet and Ewok Encounter by one.",
          key: "wizards",
          kicker: "The End Game",
          boxes: [
            {
              name: "Not a Jedi Yet",
              target: "4 Characters",
              detail: "Play a mission for four different characters. Duel Vader in Cloud City — shots go white, blue, then red, and once a red shot is made it’s gone.",
            },
            {
              name: "Ewok Encounter",
              target: "All 8 Characters",
              detail: "Play a mission for all eight characters. A four-phase battle on Endor, peaking with a six-ball Battle Multiball.",
            },
            {
              name: "Sarlacc Escape",
              target: "3 Jabba Events",
              detail: "A switch-frenzy multiball. Every Pit spin scores the jackpot, and four jackpots light the super at the left scoop.",
            },
            {
              name: "Never Tell Me The Odds",
              target: "3 Falcon Features",
              detail: "A 3-ball asteroid field where scoring multiplies by balls in play. Hit white shots, avoid the red, then escape up the center ramp.",
            },
            {
              name: "Dark Side Multiball",
              target: "10 Dark Side Shots",
              detail: "A 3-ball multiball where every shot scores the Dark Side award. Finish with a hurry-up at the left scoop.",
            },
            {
              name: "Jedi Master",
              target: "The Final Wizard",
              detail: "The end of the road — the final wizard mode waiting beyond the mini-wizards.",
            },
          ],
        },
        {
          pageTitle: "Other Scoring",
          eyebrow: "Points Are Points",
          proTip: "Light an Ion Cannon multiplier on your best shot — it stays 2× for the rest of the ball.",
          key: "other",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Ion Cannons",
              target: "Pop Bumpers",
              detail: "Bumper hits charge the cannons. The next pulsing shot you make locks in at 2× for the rest of the ball.",
            },
            {
              name: "Rebel Combos",
              target: "Name Inserts",
              detail: "Combo into a flashing yellow character name. Two combos at one character starts its untimed Super Mode.",
            },
            {
              name: "Hyperspace Loops",
              target: "Right Ramp",
              detail: "Collect TIE fighters at the right ramp. 5, 15 and 45 start Hyperspace Loops; 10, 30 and 60 light extra ball.",
            },
            {
              name: "Stormtrooper Hurry-Up",
              target: "Stormtrooper Target",
              detail: "Two Stormtroopers start a 10M hurry-up at the far-right target. Each one you finish adds +1× to bonus.",
              img: "assets/sw-stormtrooper.jpg",
            },
            {
              name: "Dark Side Mystery",
              target: "Left Scoop",
              detail: "The return lanes light Mystery. Two Mystery awards unlock Mynock Multiball on the Premium — pound the lowered center ramp.",
            },
            {
              name: "JEDI Ball Save",
              target: "Spinners",
              detail: "Rip the spinners to spell JEDI. On the Premium, the action button fires the magnet under the flippers to toss a draining ball back.",
              img: "assets/sw-yoda.jpg",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2025",
          proTip: "Play Rebel Missions before multiball — Force Boost makes those characters’ jackpots pay 2×, 3× or 4×.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Battle of Hoth",
              target: "Droids Target → Luke VUK",
              detail: "Hit the Droids target in front of the AT-AT to light locks at the Luke VUK. Lock three to start.",
              objective: "Spell AT-AT, then take the walker down at the Luke shot.",
              jackpots: "Score a jackpot anywhere, then the Droids target for a letter jackpot worth everything before it. Spell AT-AT and the Luke VUK pays the super.",
              tip: "Stack it with Lightspeed — the only two multiballs that run together.",
              img: "assets/sw-atat.jpg",
            },
            {
              name: "Death Star",
              target: "Death Star Ramp",
              detail: "Shoot the ramp to open the lock, then again to lock a ball. Three locks start it.",
              objective: "Score fifteen jackpots, then open the Death Star for a 20M super.",
              jackpots: "Every shot is lit; a shot goes dark until you hit a different one. Jackpots during the super phase raise it to 2×, then 3×.",
              tip: "Super jackpot progress carries over between Death Star attempts.",
              img: "assets/sw-deathstar.jpg",
            },
            {
              name: "Death Star II",
              target: "Death Star Ramp",
              detail: "Destroy the first Death Star and the locks move on to the second.",
              objective: "Climb through 2× and 3× jackpots to light a 12× super.",
              jackpots: "The super lands at the center ramp — two balls through it in quick succession.",
              tip: "Jackpot shots don’t relight here — spread your shots.",
              img: "assets/sw-deathstar.jpg",
            },
            {
              name: "Lightspeed",
              target: "Center Ramp",
              detail: "The first Falcon Feature. Build value, then make the timed center ramp to launch it.",
              objective: "Hit three lit shots to light a looping super jackpot.",
              jackpots: "The super is 5× the jackpot — repeat the center jump ramp before time runs out.",
              tip: "Stack it with Battle of Hoth for double the chaos.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Spell JEDI early — the Premium’s magnet save is the best friend you’ll have on this table.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            { name: "Missions First", detail: "Every character mission you play boosts its jackpots in every multiball for the rest of the game." },
            { name: "Respect Lightspeed", detail: "Lightspeed Escape is one chance — drain or time out and that multiball is gone." },
            { name: "Add-A-Ball", detail: "In any multiball, 10 spins in the Sarlacc Pit light the action button to add a ball." },
            {
              name: "Spell JEDI",
              detail: "Rip the spinners to spell JEDI. When the ball rolls into an outlane, press the action button and the magnet throws it back.",
            },
            { name: "Farm The Start Shot", detail: "In Vader modes the starting shot adds +1× each time — patience pays." },
            { name: "Ion Cannons Early", detail: "Lock 2× multipliers on your favorite shots before the big modes." },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Five mini-wizards stand between you and Jedi Master.",
          key: "hold",
          line: "The Empire’s on the ropes. Go finish it.",
        },
      ],
      breathers: [
        {
          type: "House Tip",
          title: "Dead Bounce",
          text: "Keep both flippers DOWN and let the ball bounce off a still flipper back into play. Resist the urge to flip!",
          footer: "Sometimes the best thing to do is nothing.",
        },
      ],
    },

    /* ======================================================================
       GODZILLA
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "godzilla",
      title: "Godzilla",
      maker: "Stern · 2021",
      proTip: "Godzilla is generally considered the #1 pinball machine of all time. Lucky you.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2021",
          proTip: "Four cities, four objectives, then on to Planet X and King of the Monsters.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "Keith Elwin" },
            { role: "Code / Rules", names: "Rick Naegele, Keith Elwin" },
            { role: "Engineering", names: "Harrison Drake" },
            { role: "Artwork", names: "Zombie Yeti" },
            { role: "CG Art", names: "Chuck Ernst" },
            { role: "Sound", names: "Jerry Thompson" },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Start all four objectives — RAID (a Tier 2 battle), POWER, BRIDGE, TANKS — to light Planet X.",
          key: "gameoverview",
          intro: "Godzilla is the fourth Stern pinball machine designed by Keith Elwin and the first machine to implement Stern Insider Connected, released in September 2021. The table depicts events from 10 classic Godzilla films in an original story depicting Godzilla fighting against the Xilien invasion of Earth, while tearing up a few cities for good measure.",
          bullets: [
            "Rampage through Tokyo, New York, London and Paris.",
            "Each city has four objectives: RAID, POWER, BRIDGE and TANKS.",
            "Win the city’s Kaiju Battle to conquer it and earn a permanent perk.",
            "Start a Tier 2 battle, Tesla Strike, Bridge Attack and Tank Attack — in any cities — to light Planet X.",
            "Pick an Ally at the scoop: Rodan, Mothra or Anguirus.",
            "Charge the Heat Ray on the center spinner to collect every lit shot.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2021",
          proTip: "Knock the building to 0% and shoot it for Godzilla Multiball. Its Super Jackpot qualifies Monster Zero.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "City Objectives",
            lead: "Every city has the same four objectives. Starting one counts toward Planet X — for RAID, it has to be a Tier 2 battle.",
            rows: [
              { label: "RAID · Kaiju Battle", target: "The Scoop", desc: "Two shots to a ramp light the first battle; later ones need both ramps." },
              {
                label: "POWER · Tesla Strike",
                target: "Powerline Targets",
                desc: "Complete the targets twice, then hit the flashing one five times.",
              },
              { label: "BRIDGE · Bridge Attack", target: "Captive Ball", desc: "50 switches light it; four attacks drop the bridge." },
              {
                label: "TANKS · Tank Attack",
                target: "The Scoop",
                desc: "Destroy 10 roving TANK shots, then the scoop. It overrides the Kaiju Battle pick.",
              },
              { label: "City Select", target: "The Scoop", desc: "Win a Kaiju Battle and the right scoop lights City Select." },
              { label: "Destruction Jackpot", target: "The Building", desc: "Shoot the building, then the upper loop, in single-ball play." },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Three core multiballs, plus Bridge and Tank Attack.",
            rows: [
              { label: "Godzilla Multiball", target: "The Building", desc: "Destroy the building, then shoot it to start." },
              {
                label: "Mechagodzilla Multiball",
                target: "Right Spinner",
                desc: "Spin the right spinner 20 times, hit the 3 Neo Barrier targets, then the jump ramp.",
              },
              { label: "Saucer Attack Multiball", target: "Saucer Bumper", desc: "Destroy 6 saucers at the far-right bumper." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "The plunger is player-controlled — aim your skill shot.",
            rows: [
              { label: "Skill Shot", target: "Left Spinner Lane", desc: "Plunge into the lane for 5M and 8 seconds of ball save." },
              { label: "Secret Skill", target: "Upper Loop", desc: "Plunge to the upper flipper and reflex the loop for 4M." },
              { label: "Super Secret", target: "Spinner → Scoop", desc: "Left spinner lane straight into the scoop: 10M, +2 Power-Ups and an Ally." },
              { label: "Bumper Skill", target: "Short Plunge", desc: "Short plunge to the bumper: 250K–750K and a short ball save." },
              { label: "Inlane Secret", target: "Left Inlane", desc: "Reach the left inlane off the plunge for 5M+." },
            ],
          },
          button: {
            kicker: "Charge it on the spinner",
            title: "Heat Ray",
            lead: "Spin the center spinner 60 times to charge it, then hold the action button to collect every lit shot.",
            rows: [
              { label: "Heat Ray", target: "Center Spinner", desc: "60 spins for the first, 120 for the next." },
              { label: "Super Spinner", target: "Center Spinner", desc: "After a Heat Ray, the next rip scores 2× (+1× per city conquered)." },
              {
                label: "Allies",
                target: "The Scoop",
                desc: "Pick with the right flipper. Rodan: 60s of 2×. Mothra: left outlane save. Anguirus: add-a-ball in any multiball.",
              },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "King of the Monsters",
            body: "Play Planet X plus Monster Zero or Terror of Mechagodzilla, then pick it at Power-Up 8 or 11 and shoot the building. Beat Ghidorah and Monster Island Madness awaits.",
            chip: "◆ Planet X · Power-Up 8",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Godzilla awards extra balls instantly — no shot to collect.",
            rows: [
              { name: "Two Cities", body: "Win 2 Kaiju Battles." },
              { name: "Saucers", body: "Destroy 3 at the UFO bumper." },
              { name: "Jets", body: "Destroy 10 in Jet Fighter Attack." },
              { name: "Rampage", body: "12 shots in your first Monster Rampage." },
              { name: "City Combos", body: "Collect 5." },
            ],
          },
        },
        {
          pageTitle: "Cities",
          eyebrow: "Conquer Each One",
          proTip: "Win a city’s Kaiju Battle to conquer it — each city leaves a perk for the rest of the game.",
          key: "cities",
          kicker: "City Select",
          boxes: [
            {
              name: "Tokyo",
              target: "+1% Annihilation",
              detail: "Conquer Tokyo for a bigger Annihilation Bonus all game.",
              img: "assets/gz-tokyo.jpg",
            },
            {
              name: "New York",
              target: "+2M Saucer Attack",
              detail: "Conquer New York and every Saucer Attack pays 2M more.",
              img: "assets/gz-newyork.jpg",
            },
            {
              name: "London",
              target: "+4M Destruction JP",
              detail: "Conquer London to add 4M to every Destruction Jackpot.",
              img: "assets/gz-london.jpg",
            },
            { name: "Paris", target: "+500K Loops", detail: "Conquer Paris and every loop pays 500K more.", img: "assets/gz-paris.jpg" },
            {
              name: "Change Cities",
              target: "The Scoop",
              detail: "Win a Kaiju Battle and the right scoop lights City Select. Conquests stack: 2 cities earn an extra ball, 4 add +15M to the DJ.",
              img: "assets/gz-cityselect.jpg",
            },
            {
              name: "Annihilation & Carnage",
              target: "Repeat Shots",
              detail: "Replay a finished objective’s shot for Annihilation; it all adds up to Carnage when you leave.",
            },
          ],
        },
        {
          pageTitle: "Kaiju Battles",
          eyebrow: "RAID · Lit At The Scoop",
          proTip: "Halfway through any battle lights an Ally at the scoop.",
          key: "kaiju",
          kicker: "60 Seconds Each",
          boxes: [
            {
              name: "Ebirah",
              target: "All 3 Spinners",
              detail: "15 spins on each side spinner and 40 on the center, then the pop bumper for 25M.",
              img: "assets/gz-ebirah.jpg",
            },
            {
              name: "Titanosaurus",
              target: "5 Targets In Order",
              detail: "Powerline targets left to right, the Maser Cannon, then the captive ball — 4M, 7M, 10M, 15M, then 20M.",
              img: "assets/gz-titanosaurus.jpg",
            },
            { name: "Gigan", target: "Ramps", detail: "Eight ramp shots. Opposite-ramp combos score double.", img: "assets/gz-gigan.jpg" },
            {
              name: "Megalon",
              target: "Roving Purple Shot",
              detail: "Hit the purple shot 7 times. Miss it and he hides — a ramp brings him back. Up to 5×, +10M on the final blow.",
              img: "assets/gz-megalon.jpg",
            },
            {
              name: "Tier 2 · Ghidorah Battles",
              target: "Change Cities First",
              detail: "Two 75-second fights: five shots three times each (1×, 2×, 4×), or 40 switches light five 7.5M shots. Fight or Flee at the scoop.",
            },
            {
              name: "Tier 2 · vs Megalon & Gigan",
              target: "3-Ball Multiball",
              detail: "Godzilla and Jet Jaguar: paired jackpots from 3M, then the right spinner for supers.",
            },
          ],
        },
        {
          pageTitle: "Objectives & Power-Ups",
          eyebrow: "POWER · BRIDGE · TANKS",
          proTip: "Power-Ups 4–7 need a Godzilla or Mechagodzilla Super; 8 and up need both.",
          key: "objectivesPowerUps",
          kicker: "Every City",
          boxes: [
            {
              name: "Tesla Strike",
              target: "Center Spinner",
              detail: "Untimed. Spin the center spinner to build the Tesla value (2M+), then collect it at a blue shot. Five collections win.",
              img: "assets/gz-tesla.jpg",
            },
            {
              name: "Bridge Attack Multiball",
              target: "Right Ramp",
              detail: "2-ball. Ramp shots build the jackpot; three light doubles, and two doubles start a 15-second super round at 6× that adds balls.",
              img: "assets/gz-bridge.jpg",
            },
            {
              name: "Tank Attack Multiball",
              target: "The Scoop",
              detail: "2-ball. Tanks roll in every 8 seconds and speed up — shoot them first. Each one that gets through costs 1× of the multiplier.",
            },
            {
              name: "Godzilla Power-Ups",
              target: "The Scoop",
              detail: "Earn arrows from battles, multiballs and cities, then cash them at the scoop. #9 adds +2× to the DJ and lights every Ally.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "Earned, Not Given",
          proTip: "A Godzilla Super qualifies Monster Zero and a Mechagodzilla Super qualifies Terror. Pick one at Power-Up 4 or 8.",
          key: "miniwizards",
          kicker: "The Big Rounds",
          boxes: [
            {
              name: "Monster Zero",
              target: "The Building",
              detail: "Score the Godzilla MB Super, pick it at Power-Up 4 or 8. Lock 3 balls with green arrows, then Victory Multiball — ten jackpots light the Super.",
            },
            {
              name: "Terror of Mechagodzilla",
              target: "The Building",
              detail: "Score the Mechagodzilla MB Super, same Power-Up pick. Four phases on 30, 45, 50, then 100 flips.",
            },
            {
              name: "Planet X Multiball",
              target: "City Select",
              detail: "Start a Tier 2 battle, Tesla Strike, Bridge and Tank Attack, then choose Planet X at the scoop. Four waves, then a 175M+ hurry-up.",
            },
            {
              name: "King of the Monsters",
              target: "The Building",
              detail: "Beat all four Tier 1 Kaiju in 60s (+5s per city) to build a bounty, then a 4-ball round against Ghidorah — up to 4× for balls kept.",
            },
            {
              name: "Monster Island Madness",
              target: "6-Ball Multiball",
              detail: "Win Planet X’s Victory Challenge and beat Ghidorah. 75 seconds, then the game ends.",
            },
          ],
        },
        {
          pageTitle: "Other Scoring",
          eyebrow: "Points Between The Battles",
          proTip: "On the last ball, the right outlane lights Oxygen Destroyer — a one-time save.",
          key: "otherScoring",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Destruction Jackpot",
              target: "The Building",
              detail: "Lit by objectives, saucers, loops, tail whips and trains. Collect it at the building, then the upper loop, in single-ball play.",
            },
            {
              name: "Monster Rampage",
              target: "Left Spinner",
              detail: "Spell RAMPAGE. One lit shot moves every 15 seconds; 12 shots earn an extra ball.",
            },
            {
              name: "Jet Fighter Attack",
              target: "Inlanes",
              detail: "Six inlane missiles start it. Shoot the roving red arrows to down jets. 5 jets light an Ally, 10 an extra ball.",
            },
            { name: "Imposter Battle", target: "Magna-Grab", detail: "Each battle pays more — the 4th is worth 250M." },
            {
              name: "Saucer Attack",
              target: "Saucer Bumper",
              detail: "Destroy saucers: 3 for an extra ball, 6 for Saucer Attack Multiball.",
              img: "assets/gz-saucer.jpg",
            },
            {
              name: "Oxygen Destroyer",
              target: "Right Outlane",
              detail: "Last ball only: shoot the new ball through the building in 12 seconds to save it.",
              img: "assets/gz-oxygen.jpg",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2021",
          proTip: "Take Rodan’s 2× before Godzilla Multiball for doubled jackpots.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Godzilla Multiball",
              target: "The Building",
              detail: "Shoot the ramps and building to destroy it, then shoot the building again.",
              objective: "3-ball. Each jackpot shot climbs from blue 1× up to red 5×. Three green standups, then the right spinner, add a ball.",
              jackpots: "Six jackpots light the Super at the building, worth the jackpot total.",
              tip: "The reverse building Wallop shot adds +1× to the Super once per multiball.",
              img: "assets/gz-building.jpg",
            },
            {
              name: "Mechagodzilla Multiball",
              target: "Right Spinner",
              detail: "Spin the right spinner 20 times, hit the 3 Neo Barrier targets, then the jump ramp.",
              objective: "Jackpots alternate between the ramps and building and the target bank. The 3rd and 4th pay 2×, the 5th and 6th 3×.",
              jackpots: "The Super builds on spinners for 20 seconds, then cash it.",
              tip: "Cash the Super at the tail whip lane for 3× and +3 Power-Ups.",
              img: "assets/gz-mecha.jpg",
            },
            {
              name: "Saucer Attack Multiball",
              target: "Saucer Bumper",
              detail: "Destroy 6 saucers at the far-right bumper.",
              objective: "Clear the white shots so the Maser Cannon locks on, then hit the bumper.",
              jackpots: "Jackpots start at 2.5M. The bumper pays 10×, and every saucer jackpot adds a ball.",
              tip: "Once per game — save it for a long ball.",
              img: "assets/gz-saucer.jpg",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Score both multiball Supers — Power-Ups can then light the mini-wizards.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Start, Don’t Finish",
              detail: "Starting a Tier 2 battle, Tesla Strike, Bridge and Tank Attack lights Planet X — no need to finish them.",
            },
            { name: "Battle, Then Multiball", detail: "Tier 1 Kaiju Battles stack with multiballs — start the battle first." },
            { name: "Rodan First", detail: "Take Rodan’s 60 seconds of 2× right before Godzilla Multiball." },
            { name: "Heat Ray", detail: "60 center-spinner spins light it. Hold the action button to collect every lit shot." },
            { name: "Win First Try", detail: "A Kaiju Battle’s time bonus drops to a tenth on a second attempt." },
            {
              name: "Pick Mothra",
              detail: "With an Ally lit, press the right flipper to cycle to Mothra. She lights a left outlane save.",
              img: "assets/gz-mothra.jpg",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "King of the Monsters needs Planet X, Monster Zero or Terror, and Power-Up 8 or 11.",
          key: "hold",
          line: "The city’s yours to save. Go be King of the Monsters.",
        },
      ],
      breathers: [
        {
          type: "Lingo",
          title: "SDTM",
          text: "Straight Down The Middle. Drains between the flippers, unsaveable. Sad.",
          footer: "Nothing you could have done. Probably.",
        },
      ],
    },

    /* ======================================================================
       JAMES BOND 007
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "james-bond",
      title: "James Bond 007",
      maker: "Stern · 2022",
      proTip: "The Action Button activates Smart Missiles, 007 Scoring and Swipe-a-Ball — it’s the machine’s #1 scoring tool if used properly.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2022",
          proTip: "Six Sean Connery films with four modes each: Villain, Henchman, SPECTRE Weapon and Q Branch.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "George Gomez" },
            { role: "Engineering / Mechanics", names: "Elliot Eismin, Harrison Drake, John Rotharmel, Robert Blakeman, Tom Kopera" },
            { role: "Software", names: "Lonnie D. Ropp, Mike Vinikour" },
            { role: "Artwork", names: "Kevin O’Connor" },
            { role: "Sound", names: "Jerry Thompson, Ken Hale" },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Smart Missiles collect a lit shot for you, and the game picks the hardest one.",
          key: "gameoverview",
          intro: "Designed by George Gomez in his first pinball machine since Deadpool, James Bond 007 takes players on an international espionage journey. Across six assignments, James Bond gets help from the gadgets of the Q Branch as he takes on a wide variety of Villains and Henchmen.",
          bullets: [
            "Experience six classic Sean Connery 007 films.",
            "Battle the Villain, Henchmen and SPECTRE Weapon from each film.",
            "Activate the Bond Women from each film to provide stacking multipliers.",
            "Visit Q during each film to obtain his special toys and weapons.",
            "Try to stack BirdOne and Jetpack multiball during Villain and Henchmen modes.",
            "Control the Action button as there are several uses: Blue (Smart Missile), Pink (007 Scoring) and Green (Swipe-a-Ball).",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2022",
          proTip: "Each film has four modes — Villains, Henchmen, SPECTRE Weapon, Q Branch. Play each mode to complete the film and add to your end of ball bonus — all four is worth 25M.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Villains, henchmen, Q-Branch and SPECTRE weapons. Complete the MI6 top lanes to raise Bonus X, up to 5×.",
            rows: [
              { label: "Villains", target: "Right Ramp", desc: "Battle each film’s villain." },
              { label: "Henchmen", target: "Side Ramp", desc: "Take out the muscle." },
              { label: "SPECTRE Weapon", target: "Goldfinger Target", desc: "Spell SPECTRE behind the rocket, then start the countdown." },
              { label: "Q Branch", target: "DB5 Eject", desc: "Once lit, access Q’s gadgets." },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Stack Bird One and Jetpack Multiballs with Villain and Henchmen battles.",
            rows: [
              { label: "Bird One", target: "The Rocket", desc: "Lock three balls in the Rocket; jackpots light green, super jackpot at the Rocket." },
              { label: "Jetpack Multiball", target: "Left Ramp", desc: "Qualify at the left Scuba eject, then the left ramp to start." },
              {
                label: "Bond, James Bond Multiball",
                target: "Left Eject or Right Ramp",
                desc: "Qualify by battling one Villain, one Henchmen and playing both Bird One and Jetpack Multiballs.",
              },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "Five skill shots — each one you make raises the next one’s value.",
            rows: [
              {
                label: "Target Skills",
                target: "Full Plunge",
                desc: "Hold the left flipper, plunge hard, then hit the called target: 2.5M+ and a Smart Missile.",
              },
              { label: "Licensed To Kill", target: "Left Eject", desc: "Plunge into the left eject for the same value and missile." },
              { label: "Commander Bond", target: "Left Ramp", desc: "Medium plunge to the left ramp: 1.25M+." },
              { label: "Classified / MI6", target: "Flashing Lane", desc: "Plunge into the flashing lane for points and +1× bonus." },
              {
                label: "MXV Super Skill",
                target: "Orbit → Loop → Side Ramp",
                desc: "Full plunge, then right orbit, upper loop and side ramp for two Smart Missiles.",
              },
            ],
          },
          button: {
            kicker: "The #1 scoring tool",
            title: "Action Button",
            lead: "Charge it, then spend it on the biggest shot on the field.",
            rows: [
              {
                label: "Smart Missiles",
                target: "Fires Lit Shot",
                desc: "Collect the hardest lit shot instantly. Hold up to 4; you start with 1. Off while a super is lit.",
              },
              { label: "007 Scoring", target: "Up To 7×", desc: "Each collected Bond Woman adds +1× playfield and 10 seconds." },
              { label: "Swipe-a-Ball", target: "Premium", desc: "Pull a locked Bird One ball into play, once per multiball." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "OHMSS → MI6 Multiball",
            body: "Complete all six of one mode type for a mini-wizard. Play all four mini-wizards for On Her Majesty’s Secret Service — six film stages on a flip count, then MI6 Multiball.",
            chip: "◆ Four mini-wizards",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Every mode counts toward the 3-6-12-18 extra balls, Q Branch and SPECTRE included.",
            rows: [
              { name: "Upper Loop", body: "5 shots light it (fewer in a long game)." },
              { name: "Mode Count", body: "At 3, 6, 12 and 18 modes played." },
              { name: "Bond… James Bond", body: "Finish it." },
              { name: "Mystery", body: "A rare award." },
              { name: "Collect It", body: "The left eject." },
            ],
          },
        },
        {
          pageTitle: "The Movies",
          eyebrow: "Play Them In Any Order",
          proTip: "Bumpers or the Goldfinger target change which Villain or Henchman is lit. Pick a film you can finish.",
          key: "movies",
          kicker: "The Six Films",
          imgShape: "poster",
          boxes: [
            {
              name: "Dr. No",
              target: "1962",
              detail: "Bond investigates a missing agent in Jamaica and uncovers Dr. No, a reclusive scientist sabotaging American rocket launches from a hidden island base. Bond infiltrates the base, survives Dr. No’s traps, and destroys his nuclear reactor before it melts down.",
              img: "assets/bond-movie-drno.jpg",
            },
            {
              name: "From Russia With Love",
              target: "1963",
              detail: "SPECTRE lures Bond into a trap using a Soviet decoding machine and a clerk posing as a defector. Bond survives a train journey stalked by an assassin and a poisoned-blade attack, ultimately exposing and escaping SPECTRE’s elaborate plot.",
              img: "assets/bond-movie-fromrussia.jpg",
            },
            {
              name: "Goldfinger",
              target: "1964",
              detail: "Bond investigates gold smuggler Auric Goldfinger and uncovers a scheme to irradiate the U.S. gold reserve at Fort Knox, boosting the value of his own hoard. With help from pilot Pussy Galore, Bond foils the plan and stops Goldfinger’s bodyguard Oddjob.",
              img: "assets/bond-movie-goldfinger.jpg",
            },
            {
              name: "Thunderball",
              target: "1965",
              detail: "SPECTRE agent Largo hijacks two NATO atomic bombs and holds the world ransom. Bond traces the warheads to Largo’s yacht in the Bahamas, romancing his mistress Domino along the way, and leads a climactic underwater battle to recover the bombs.",
              img: "assets/bond-movie-thunderball.jpg",
            },
            {
              name: "You Only Live Twice",
              target: "1967",
              detail: "Faking his own death, Bond goes undercover in Japan to find who is hijacking American and Soviet spacecraft and pushing the two superpowers toward war. He traces the plot to SPECTRE chief Blofeld’s hollowed-out volcano base and destroys it from within.",
              img: "assets/bond-movie-yolt.jpg",
            },
            {
              name: "Diamonds Are Forever",
              target: "1971",
              detail: "Posing as a smuggler, Bond infiltrates a diamond-trafficking pipeline running through Amsterdam and Las Vegas, tracing it to a returning Blofeld, who is stockpiling diamonds to build a satellite laser weapon. Bond breaks up the scheme aboard an offshore oil rig.",
              img: "assets/bond-movie-diamonds.jpg",
            },
          ],
        },
        {
          pageTitle: "The Villains",
          eyebrow: "One Of The Four Mode Types",
          proTip: "Defeating a Villain gives you an extra Smart Missile and adds to your end of ball bonus.",
          key: "villains",
          kicker: "Beat The Boss",
          chipByFilm: true,
          boxes: [
            {
              name: "Dr. No",
              target: "Dr. No",
              detail: "Trouble in Jamaica — build value at the bumpers or right orbit, then cash out at the Dragon Tank. 10 successful shots to win in 75 seconds.",
              img: "assets/bond-new-drno.jpg",
            },
            {
              name: "Rosa Klebb",
              target: "From Russia With Love",
              detail: "SPECTRE Island — clear all nine major shots, then finish with the left eject and DB5 eject. 70 seconds.",
              img: "assets/bond-new-klebb.jpg",
            },
            {
              name: "Auric Goldfinger",
              target: "Goldfinger",
              detail: "The Incredible Laser Ray — shoot the Goldfinger target to relight shots; 7 total shots lights the DB5 eject to escape. 60 seconds.",
              img: "assets/bond-new-goldfinger.jpg",
            },
            {
              name: "Emilio Largo",
              target: "Thunderball",
              detail: "Disco Volante Demolition — shoot the left eject, side ramp, or right ramp; ramp shots light a 2× left eject. 10 shots in 70 seconds.",
              img: "assets/bond-new-largo.jpg",
            },
            {
              name: "Blofeld",
              target: "You Only Live Twice",
              detail: "Feeding Frenzy — nine shots to the Bird 1 rocket or drop targets in 40 seconds. Bird One can’t progress while it runs.",
              img: "assets/bond-new-blofeld.jpg",
            },
            {
              name: "Mr. Henderson",
              target: "Diamonds Are Forever",
              detail: "Diamonds of Destruction — calibrate the satellite with the left eject, center loop and right ramp. 9 shots in 70 seconds.",
              img: "assets/bond-new-henderson.jpg",
            },
          ],
        },
        {
          pageTitle: "The Henchmen",
          eyebrow: "Fast, Repeatable Progress",
          proTip: "Henchmen start at the side ramp, and Villains at the right ramp.",
          key: "henchmen",
          kicker: "Take Out The Muscle",
          chipByFilm: true,
          boxes: [
            {
              name: "Professor Dent",
              target: "Dr. No",
              detail: "Sinister Summit — lock in the moving yellow shot with the Dragon Tank; 10 yellow shots in 40 seconds.",
              img: "assets/bond-new-dent.jpg",
            },
            {
              name: "Red Grant",
              target: "From Russia With Love",
              detail: "Encounter on the Orient Express — shoot the right orbit to light combos across the right side; 10 red shots in 70 seconds.",
              img: "assets/bond-new-grant.jpg",
            },
            {
              name: "Oddjob",
              target: "Goldfinger",
              detail: "He Blew a Fuse — hit the left ramp, side ramp, right orbit, and right ramp, then the rocket lane for 9M. 60 seconds.",
              img: "assets/bond-new-oddjob.jpg",
            },
            {
              name: "Fiona Volpe",
              target: "Thunderball",
              detail: "Femme Fatale — chase her down: left ramp, right ramp, left ramp, right orbit, side ramp, left ramp, DB5 eject. 70 seconds.",
              img: "assets/bond-new-volpe.jpg",
            },
            {
              name: "Mr. Osato",
              target: "You Only Live Twice",
              detail: "Arrange Usual Reception Please — flee Osato’s clutches — six shots to the left or DB5 eject in 70 seconds.",
              img: "assets/bond-new-osato.jpg",
            },
            {
              name: "Mr. Wint & Mr. Kidd",
              target: "Diamonds Are Forever",
              detail: "Shoot the left ramp then center lane, repeated three times, in 70 seconds.",
              img: "assets/bond-new-wintkidd.jpg",
            },
          ],
        },
        {
          pageTitle: "SPECTRE Weapons",
          eyebrow: "Spell SPECTRE Behind The Rocket",
          proTip: "Each SPECTRE countdown you beat leaves a perk for the rest of the game. Countdowns can’t run during multiball.",
          key: "spectre",
          kicker: "Beat The Countdown",
          chipByFilm: true,
          boxes: [
            {
              name: "Troublesome Tarantulas",
              target: "Dr. No",
              detail: "10M hurry-up. Perk: +17 seconds on mode timers.",
              img: "assets/bond-new-w-tarantula.png",
            },
            {
              name: "Deadly Dagger",
              target: "From Russia With Love",
              detail: "10M hurry-up. Perk: +7 seconds on ball savers.",
              img: "assets/bond-new-w-dagger.png",
            },
            {
              name: "Death By Derby",
              target: "Goldfinger",
              detail: "10M hurry-up. Perk: upgraded High Stakes awards.",
              img: "assets/bond-new-w-derby.png",
            },
            {
              name: "Swimming With Sharks",
              target: "Thunderball",
              detail: "Four hurry-ups, rising 10M each. Perk: two Smart Missiles now, plus 2 every ball.",
              img: "assets/bond-new-w-sharks.png",
            },
            {
              name: "Outer Space Hijack",
              target: "You Only Live Twice",
              detail: "Six rocket shots. Perk: an add-a-ball.",
              img: "assets/bond-new-w-hijack.png",
            },
            {
              name: "Bath-O-Sub Bash",
              target: "Diamonds Are Forever",
              detail: "Four hurry-ups. Perk: super modes last the whole ball.",
              img: "assets/bond-new-w-bathosub.png",
            },
          ],
        },
        {
          pageTitle: "The Bond Girls",
          eyebrow: "Collect Them At The Upper Loop",
          proTip: "Pussy Galore — enough said. Each Bond Woman you collect adds +1× to 007 Scoring, up to 7×.",
          key: "bondGirls",
          kicker: "Collect The Allies",
          chipByFilm: true,
          boxes: [
            {
              name: "Honey Ryder",
              target: "Dr. No",
              detail: "Qualified by 25 bumper hits.",
              img: "assets/bond-girl-honey.jpg",
              vid: "assets/bond-girl-honey.mp4",
            },
            {
              name: "Tatiana Romanova",
              target: "From Russia With Love",
              detail: "Qualified by 3 right orbit shots.",
              img: "assets/bond-girl-tatiana.jpg",
              vid: "assets/bond-girl-tatiana.mp4",
            },
            {
              name: "Pussy Galore",
              target: "Goldfinger",
              detail: "Qualified by 4 DB5 ejects.",
              img: "assets/bond-girl-galore.jpg",
              vid: "assets/bond-girl-galore.mp4",
            },
            {
              name: "Domino Derval",
              target: "Thunderball",
              detail: "Qualified by 4 left ejects.",
              img: "assets/bond-girl-domino.jpg",
              vid: "assets/bond-girl-domino.mp4",
            },
            {
              name: "Kissy Suzuki",
              target: "You Only Live Twice",
              detail: "Qualified by 10 rocket hits — strong shots register more.",
              img: "assets/bond-girl-kissy.jpg",
              vid: "assets/bond-girl-kissy.mp4",
            },
            {
              name: "Tiffany Case",
              target: "Diamonds Are Forever",
              detail: "Qualified by 200 spinner spins.",
              img: "assets/bond-girl-tiffany.jpg",
              vid: "assets/bond-girl-tiffany.mp4",
            },
          ],
        },
        {
          pageTitle: "Q-Branch Toys",
          eyebrow: "Light Them, Then Cash In",
          proTip: "Hit the bumpers, spinner and rocket enough to light Q Branch at the DB5. Only the 2-ball modes block other modes.",
          key: "qbranch",
          kicker: "Spend The Gadgets",
          chipByFilm: true,
          boxes: [
            {
              name: "Radioactive Reconnaissance",
              target: "Dr. No",
              detail: "Bumper hits qualify it — 40 seconds of 3M shots — one random shot hides 35M.",
            },
            {
              name: "Attaché Case",
              target: "From Russia With Love",
              detail: "Six right-orbit shots qualify it; the case’s five components pay 2M–6M, then start 2-ball Hunted by Helicopter.",
            },
            {
              name: "DB5",
              target: "Goldfinger",
              detail: "Three DB5 eject shots qualify it; six shots reveal the car’s amenities and start 2-ball DB5 Multiball (3M jackpots).",
              img: "assets/bond-photo-db5.jpg",
            },
            {
              name: "Power Pack",
              target: "Thunderball",
              detail: "Three left-eject shots qualify it; six shots with the underwater jetpack lead into 2-ball Power Pack Multiball (3M jackpots).",
              img: "assets/bond-photo-powerpack.jpg",
            },
            {
              name: "Little Nellie",
              target: "You Only Live Twice",
              detail: "20 rocket hits qualify it; five right-ramp shots start 2-ball Little Nellie Multiball (3M jackpots).",
            },
            {
              name: "Q’s Ring",
              target: "Diamonds Are Forever",
              detail: "400 spinner spins qualify it — nine flashing blue shots at 1M, 2M for the last.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2022",
          proTip: "Start a Villain or Henchman mode, then stack Bird One or Jetpack on top. Feeding Frenzy blocks Bird One.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Bird One",
              target: "Rocket Dropdowns, Center Lock",
              detail: "Complete rocket drop down targets to light lock, then lock three balls in the rocket at the center loop.",
              objective: "Lock three balls in the rocket for the game's signature multiball assault.",
              jackpots: "Jackpots start at 1M (+25k per SPECTRE hit); blast the rocket for a Super worth up to 300M.",
              tip: "Hit the two upper-flipper shots right away — three double jackpots earn the multiball extension.",
              img: "assets/bond-photo-rocket.jpg",
            },
            {
              name: "Jetpack",
              target: "Left Eject → Left Ramp",
              detail: "The left eject lights the left ramp to start Jetpack Multiball.",
              objective: "The hurry-up starts at 3M (+1M each time); shoot the center lane to lock it in as the jackpot.",
              jackpots: "Five jackpots, then the left ramp for a double. On the Premium the jetpack carries the ball — shoot the Dragon Tank under it for the Super (10M, +5M).",
              tip: "Best used when stacked with a Villain or Henchman mode - not very useful on its own.",
              img: "assets/bond-photo-dragontank.jpg",
            },
            {
              name: "Bond, James Bond",
              target: "Left Eject or Right Ramp",
              detail: "Activated by battling a Villain, a Henchman, and playing Bird One and Jetpack Multiballs. Once per game.",
              objective: "2-ball with 70 seconds of unlimited ball save: shoot 10 lit shots.",
              jackpots: "2.5M (5M at the side loop). The side ramp Super is worth up to 100M plus an extra ball.",
              tip: "Each shot earns a different Bond introduction voice over from one of the films.",
              img: "assets/bond-photo-bond.jpg",
            },
          ],
        },
        {
          pageTitle: "Mini-Wizards",
          eyebrow: "Complete Six Of One Mode Type",
          proTip: "Start OHMSS from the side ramp — it doubles your flips to 100.",
          key: "miniWizards",
          kicker: "The End Game",
          boxes: [
            { name: "Chaos at Crab Key", target: "Dr. No", detail: "3-ball multiball — with the flippers reversed." },
            { name: "Ahoy, Mr. Bond", target: "From Russia With Love", detail: "Single-ball: make eight red shots." },
            { name: "Goldfinger’s Jackpot", target: "Goldfinger", detail: "A 90-second single-ball bomb defusal." },
            {
              name: "Duel on the Disco Volante",
              target: "Thunderball",
              detail: "Single-ball that escalates into multiball as you lock balls in the ejects.",
            },
            {
              name: "On Her Majesty’s Secret Service",
              target: "Final Wizard",
              detail: "Beat all four, then the right or side ramp. 50 flips (100 from the side ramp), +10 per mode completed. Six film stages, then 3-ball MI6 Multiball; 007 Scoring and Smart Missiles are off.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Collect Bond Women and activate 007 Scoring with the Pink Action Button. Best used during a Villain or Henchmen mode, better yet stacked with a multiball.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Undercover Skill Shot",
              detail: "Hold the left flipper, full plunge, then hit the right ramp within 5 switches for 2.5M and a Smart Missile.",
            },
            { name: "Play A Whole Film", detail: "Play all four modes from one film and that film’s Bond Woman stays lit across balls." },
            {
              name: "Stack Bird One",
              detail: "Start Bird One during a Villain or Henchman mode to double up on scoring.",
              img: "assets/bond-photo-rocket.jpg",
            },
            { name: "Save Jetpack", detail: "Jetpack is weak alone — always stack it with a Villain or Henchman mode." },
            { name: "MXV Skill Shot", detail: "Full plunge, then right orbit, upper loop and side ramp for 2 Smart Missiles." },
            { name: "Dragon Tank Save", detail: "5 hits on the Dragon Tank target light an outlane ball save." },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Finish all six film stages for MI6 Multiball. Yeah, right.",
          key: "hold",
          line: "The most famous secret agent ever. Six iconic films. Push Start.",
        },
      ],
      breathers: [
        {
          type: "Overheard",
          title: "",
          text: "“That ramp feeds it straight down the middle. That’s bullshit.”",
          footer: "You’re not mad at the machine. You’re mad at yourself.",
        },
      ],
    },

    /* ======================================================================
       DEADPOOL
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "deadpool",
      title: "Deadpool",
      maker: "Stern · 2018",
      proTip: "Spell BOOM, then press the action button. It spots the highest-value shot (not the scoop).",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2018",
          proTip: "Battles at the scoop, Quests through the chimichanga truck, Mr. Sinister at the end.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "George Gomez" },
            { role: "Code / Rules", names: "Tanio Klyce" },
            { role: "Artwork", names: "Zombie Yeti" },
            { role: "Release", names: "Stern · 2018" },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Battles start at the scoop and Quests at the right orbit. Ninja Multiball stacks with both.",
          key: "gameoverview",
          intro: "Deadpool, based on the Marvel character of the same name, is a George Gomez design released in 2018. The game uses a video game-inspired aesthetic to convey Deadpool’s mischievous nature as he fights against various villains and travels back in time to obtain valuable artifacts, though Mr. Sinister is plotting something even Deadpool might not expect.  Features hilarious callouts and an amazing custom soundtrack of original, Deadpool themed songs.",
          bullets: [
            "Complete DEAD to light a Battle at the scoop: Juggernaut, Mystique, Sabretooth.",
            "Win all three Battles for Sauron Multiball and the Level 2 rematches.",
            "Right orbit and orange chimichanga shots light Quests: T-Rex and Megalodon.",
            "Team-Ups bring X-Men into a Battle: Dazzler, Colossus, Wolverine, Domino.",
            "Spell BOOM and hold the button to spot the best shot on the field.",
            "Mr. Sinister waits at the end: M. Rex, Clone Multiball, the Final Battle.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2018",
          proTip: "Three main multiballs: Ninja, Disco and Mechsuit. Win all three Battles for Sauron.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Start Battles at the scoop and hit the flashing shots, then finish the villain at the scoop. Bring in Team-Ups to make it easier.",
            rows: [
              { label: "Battles", target: "The Scoop", desc: "Complete DEAD, then pick Juggernaut, Mystique or Sabretooth." },
              { label: "Quests", target: "Right Orbit → Scoop", desc: "Advance the truck, collect the orange chimichangas, then the scoop." },
              { label: "Team-Ups", target: "Two Shots Each", desc: "Qualify an X-Man while no mode runs; they join your next Battle." },
              { label: "Lil’ Deadpool", target: "OOF Drops", desc: "Drop the OOF targets, then hit the standup twice (+1 per mode played)." },
              { label: "Playfield X", target: "SNIKT → Right Ramp", desc: "Ricochet off SNIKT onto the ramp for up to 5×." },
              { label: "Katanarama Time", target: "Both Ramps", desc: "Three diamonds on each ramp: 30 seconds of big shots." },
            ],
            img: "assets/dp-villains.jpg",
            vid: "assets/dp-villains.mp4",
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Four multiballs, one merc with a mouth.",
            rows: [
              { label: "Ninja Multiball", target: "Right Ramp", desc: "Complete POOL to light lock; lock three balls." },
              { label: "Disco Multiball", target: "Left Spinner", desc: "60 spins on the left spinner." },
              { label: "Mechsuit Multiball", target: "Weapons → Scoop", desc: "Cash out 45 weapons, then the scoop with no other mode running." },
              { label: "Sauron Multiball", target: "Win 3 Battles", desc: "Beat Juggernaut, Mystique and Sabretooth." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "Plunge for the BAM! lane, or hold the left flipper for the big ones.",
            rows: [
              { label: "Lane Skill", target: "Flashing BAM! Lane", desc: "Plunge into the lit lane for 2.5M (+250K per skill shot)." },
              { label: "Super Skill", target: "Right Ramp", desc: "Hold left flipper, shoot the ramp for 5M (+500K per skill shot)." },
              {
                label: "MXV Skill",
                target: "Orbit → Right Ramp",
                desc: "Right orbit to right ramp for 12.5M (+750K per skill shot) plus Ninjapocalypse.",
              },
              { label: "Super Secret", target: "SNIKT → Right Ramp", desc: "15M (+1M per skill shot) and a timed +1 Playfield X." },
            ],
          },
          button: {
            kicker: "Spell BOOM",
            title: "The BOOM Button",
            lead: "Spell BOOM in the return lanes. The button spots the highest-value shot on the field (not the scoop).",
            rows: [
              { label: "Boom", target: "Highest Shot", desc: "Instantly collect the top lit shot." },
              { label: "Super Boom", target: "Everything", desc: "Bank four BOOMs to collect every lit shot." },
            ],
            img: "assets/dp-boom.jpg",
            vid: "assets/dp-boom.mp4",
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "The Final Battle",
            body: "Beat Megakrakolodonus Rex and Clone Multiball, and play Mechsuit Multiball. Then hit all four Team-Up shots in 45 seconds and survive a 70-second multiball against Mr. Sinister.",
            chip: "◆ M. Rex · Clones · Mechsuit",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Light it three ways, then shoot the scoop to collect it.",
            rows: [
              { name: "25 Weapons", body: "Shoot white shots, then cash them out at the scoop. 25 weapons lights Extra Ball." },
              { name: "50 Ninja Stars", body: "Bumpers light blue shots — each one collects a Ninja Star. 50 stars lights Extra Ball." },
              { name: "Mystery", body: "Spell DEADPOOL to light Mystery at the scoop. Extra Ball is a rare award." },
              { name: "Collect It", body: "A lit Extra Ball is collected at the scoop." },
            ],
            img: "assets/dp-extraball.jpg",
            vid: "assets/dp-extraball.mp4",
          },
        },
        {
          pageTitle: "The Battles",
          eyebrow: "Complete DEAD First",
          proTip: "Drain mid-Battle and your progress is saved (Deadpool’s health refills). Draining with the Final Shot lit still wins — tilting doesn’t.",
          key: "battles",
          kicker: "Finish Them At The Scoop",
          boxes: [
            {
              name: "Juggernaut",
              target: "DEAD/POOL Targets",
              detail: "Hit any four targets to taunt him and light every shot for 20 seconds. Keep making lit shots — Deadpool loses health when you stop.",
              img: "assets/dp-jugg.jpg",
              vid: "assets/dp-jugg.mp4",
            },
            {
              name: "Mystique",
              target: "Spinner → Ramps",
              detail: "Center spinner, then both ramps. Hit the Team-Up shot when she shape-shifts.",
              img: "assets/dp-mystique.jpg",
              vid: "assets/dp-mystique.mp4",
            },
            {
              name: "Sabretooth",
              target: "Orbits & Spinner",
              detail: "Orbits or center spinner. Orbit shots feed the pops for extra damage.",
              img: "assets/dp-sabre.jpg",
              vid: "assets/dp-sabre.mp4",
            },
            {
              name: "Sauron Multiball",
              target: "Win All Three",
              detail: "Beat all three villains to unlock Sauron Multiball.",
              img: "assets/dp-sauron.jpg",
              vid: "assets/dp-sauron.mp4",
            },
            {
              name: "Level 2 Battles",
              target: "The Scoop",
              detail: "Harder rematches — damage Sauron with the green shots before you can hit the villain. Win all three for Clone Multiball.",
            },
          ],
        },
        {
          pageTitle: "The Quests",
          eyebrow: "Through The Chimichanga Truck",
          proTip: "Win both Quests and play Sauron Multiball to face Megakrakolodonus Rex.",
          key: "quests",
          kicker: "Time-Travel Missions",
          boxes: [
            {
              name: "Light A Quest",
              target: "Right Orbit → Scoop",
              detail: "Right orbit advances the truck. Collect 3 orange chimichangas (+1 per Quest), then the scoop.",
              img: "assets/dp-lightquest.jpg",
              vid: "assets/dp-lightquest.mp4",
            },
            {
              name: "T-Rex Quest",
              target: "Lil’ Deadpool Target",
              detail: "Green shots drop the OOF targets. Then bomb the Lil’ Deadpool target 5 times.",
              img: "assets/dp-trex.jpg",
              vid: "assets/dp-trex.mp4",
            },
            {
              name: "Megalodon Quest",
              target: "Roving Red Shot",
              detail: "Hit the roving red shot 5 times. Finish at the scoop for the Mode Jackpot.",
              img: "assets/dp-megalodon.jpg",
              vid: "assets/dp-megalodon.mp4",
            },
          ],
        },
        {
          pageTitle: "Team-Ups",
          eyebrow: "Qualify Between Battles",
          proTip: "Each Team-Up qualifies with two shots while no mode is running.",
          key: "teamups",
          kicker: "Bring In An X-Man",
          boxes: [
            { name: "Dazzler", target: "Left Orbit", detail: "More health and more time for the Battle." },
            { name: "Colossus", target: "U-Turn", detail: "Doubles Battle points." },
            { name: "Wolverine", target: "Center Spinner", detail: "Doubles the damage you deal." },
            { name: "Domino", target: "Right Orbit", detail: "Boosts the villain’s feature: targets, spinner or bumpers." },
          ],
        },
        {
          pageTitle: "Lil’ Deadpool",
          eyebrow: "Behind The OOF Drops",
          proTip: "Start Lil’ Deadpool while a Battle is running.",
          key: "lildeadpool",
          kicker: "Three Modes In Order",
          boxes: [
            {
              name: "Lil’ Deadpool Multiball",
              target: "OOF Drops",
              detail: "Drop the OOF targets, then hit the standup twice (+1 per mode). The 500K hurry-up locks in as the jackpot when you hit the drops; lock a ball for 500K-per-spin spinner supers.",
              img: "assets/dp-lil.jpg",
              vid: "assets/dp-lil.mp4",
            },
            {
              name: "Lil’ Deadpool Frenzy",
              target: "Every Switch",
              detail: "Every switch scores 100K for 60 seconds; Lil’ Deadpool hits build it up to 250K.",
              img: "assets/dp-lil-frenzy.jpg",
              vid: "assets/dp-lil-frenzy.mp4",
            },
            {
              name: "Lil’ Deadpool Bounce",
              target: "Roving Targets",
              detail: "Chase the roving targets — three hits light the Lil’ Deadpool target for a jackpot and +1 Playfield X for the ball.",
              img: "assets/dp-lil-bounce.jpg",
              vid: "assets/dp-lil-bounce.mp4",
            },
          ],
        },
        {
          pageTitle: "Mr. Sinister Modes",
          eyebrow: "The End Game",
          proTip: "The Final Battle needs all three: M. Rex, Clone Multiball and Mechsuit.",
          key: "sinister",
          kicker: "Sinister’s Plan",
          boxes: [
            {
              name: "Megakrakolodonus Rex",
              target: "The Scoop",
              detail: "Win both Quests and play Sauron Multiball. Blue shots reveal the weak spot, then 10 seconds to hit the Lil’ Deadpool target — 15 hits win.",
              img: "assets/dp-megak.jpg",
              vid: "assets/dp-megak.mp4",
            },
            {
              name: "Clone Multiball",
              target: "The Scoop",
              detail: "Win all three Level 2 Battles. Four blue shots start a hidden 10M hurry-up; each must be relit by a different blue shot.",
              img: "assets/dp-clone.jpg",
              vid: "assets/dp-clone.mp4",
            },
            {
              name: "The Final Battle",
              target: "Team-Up Shots",
              detail: "Hit all four Team-Up shots in 45 seconds, then a 70-second multiball — the Final Shot scores big in the last 15 seconds. Win it for Special.",
              img: "assets/dp-final.jpg",
              vid: "assets/dp-final.mp4",
            },
          ],
        },
        {
          pageTitle: "Other Scoring",
          eyebrow: "Points Between The Fights",
          proTip: "Every 100 weapons adds +1 Playfield X for the rest of the game.",
          key: "otherScoring",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Katanarama Time",
              target: "Both Ramps",
              detail: "Three diamonds on each ramp start 30 seconds of 1M+ orbits and ramps.",
              img: "assets/dp-katana.jpg",
              vid: "assets/dp-katana.mp4",
            },
            {
              name: "Colossal Jackpot",
              target: "U-Turn",
              detail: "Two shots through the U-turn light it. Strong U-turn hits double it, and Playfield X multiplies it.",
              img: "assets/dp-colossal.jpg",
              vid: "assets/dp-colossal.mp4",
            },
            {
              name: "Berserker Rage",
              target: "Center Loop",
              detail: "Four loops light it: 45 seconds of growing spinner value. Bumpers add to it, and the BOOM button gives a Berserker Boom.",
              img: "assets/dp-berserker.jpg",
              vid: "assets/dp-berserker.mp4",
            },
            {
              name: "Weapons & Ninja Stars",
              target: "White Shots → Scoop",
              detail: "25 weapons or 50 Ninja Stars light an extra ball.",
              img: "assets/dp-weapons.jpg",
              vid: "assets/dp-weapons.mp4",
            },
            {
              name: "DEADPOOL & Mystery",
              target: "Standups → Scoop",
              detail: "DEAD lights a Battle, POOL lights a lock, DEADPOOL lights Mystery.",
              img: "assets/dp-mystery.jpg",
              vid: "assets/dp-mystery.mp4",
            },
            {
              name: "Bonus X",
              target: "Top BAM! Lanes",
              detail: "Each time you complete the four top BAM! lanes, the end-of-ball bonus multiplier goes up.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2018",
          proTip: "Bumpers light blue shots, and each one you make is a Ninja Star. Your star count sets the Ninja Multiball jackpots.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Ninja Multiball",
              target: "Right Ramp",
              detail: "Complete POOL to light the lock, then lock three balls at the right ramp.",
              objective: "Every major shot is a jackpot.",
              jackpots: "Ninja Stars set the value. The Super at the right ramp is the jackpot total.",
              tip: "Bump the pops and grab Ninjapocalypse first. It stacks with Battles and Quests.",
              img: "assets/dp-ninja.jpg",
              vid: "assets/dp-ninja.mp4",
            },
            {
              name: "Disco Multiball",
              target: "Left Spinner",
              detail: "60 spins on the left spinner.",
              objective: "Switch hits build the jackpots.",
              jackpots: "A random shot in each wave starts the Super Jackpot round.",
              tip: "On the Premium, Disco Loops replaces it at 60, 180 and 300 spins — loop the left orbit for a 5M+ hurry-up.",
              img: "assets/dp-disco-dance.jpg",
              vid: "assets/dp-disco.mp4",
            },
            {
              name: "Mechsuit Multiball",
              target: "Weapons → Scoop",
              detail: "Cash out 45 weapons: white shots, then the scoop. Start it with no other mode running.",
              objective: "4-ball. Jackpots start at 5M.",
              jackpots: "Five jackpots light the Super at the scoop. Jackpots can’t repeat on the same shot back to back; the Super relights at 150, 250 and 350 weapons.",
              tip: "More white shots before the scoop cash more weapons.",
              img: "assets/dp-mech.jpg",
              vid: "assets/dp-mech.mp4",
            },
            {
              name: "Sauron Multiball",
              target: "Win 3 Battles",
              detail: "Beat Juggernaut, Mystique and Sabretooth.",
              objective: "3-ball. Ramps and the U-turn feed the jackpots and Super.",
              jackpots: "Required, with both Quests, for Megakrakolodonus Rex.",
              tip: "Play it before chasing the Level 2 rematches.",
              img: "assets/dp-sauron.jpg",
              vid: "assets/dp-sauron.mp4",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Complete BOOM 4 times without using it to light Super Boom, which collects every lit shot.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            { name: "Stack Ninja", detail: "Ninja Multiball stacks with Battles and Quests — lock up before you start one." },
            {
              name: "Mechsuit",
              detail: "Cash out 45 weapons at the scoop, then start it with nothing else running.",
              img: "assets/dp-mech.jpg",
              vid: "assets/dp-mech.mp4",
            },
            { name: "Playfield X", detail: "Ricochet the SNIKT target to the right ramp for up to 5×." },
            {
              name: "Ninjapocalypse",
              detail: "Right orbit → right ramp grabs 10 Ninja Stars before Ninja Multiball.",
              img: "assets/dp-ninjapoc.jpg",
              vid: "assets/dp-ninjapoc.mp4",
            },
            {
              name: "Team-Up Early",
              detail: "Wolverine (center spinner) doubles damage and Colossus (U-turn) doubles points. Qualify them between Battles.",
            },
            {
              name: "Regeneration",
              detail: "Three DEADPOOL completions light the left outlane save.",
              img: "assets/dp-regen.jpg",
              vid: "assets/dp-regen.mp4",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Beat M. Rex, the clones and the Mechsuit, then face Mr. Sinister.",
          key: "hold",
          line: "Maximum effort. Go break the fourth wall.",
        },
      ],
      breathers: [
        {
          type: "House Tip",
          title: "Cradle",
          text: "Trap the ball against a raised flipper. Reset, breathe, aim your next shot — then release.",
          footer: "Patience is a flipper skill.",
        },
      ],
    },

    /* ======================================================================
       FOO FIGHTERS
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "foo-fighters",
      title: "Foo Fighters",
      maker: "Stern · 2023",
      proTip: "Mod the van before you start a city — the mods apply to the next van mode.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2023",
          proTip: "Tour the country in the van; save each city from the Overlord.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "Jack Danger" },
            { role: "Code / Rules", names: "Tanio Klyce, Raymond Davidson" },
            { role: "Artwork", names: "Zombie Yeti" },
            { role: "Sound", names: "Bob Baffy" },
            { role: "Release", names: "Stern · 2023" },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Finish a city on the first try — Austin pays more for every one-try city.",
          key: "gameoverview",
          intro: "Jack Danger’s first full-fledged pinball machine. Foo Fighters is based on a fictional Saturday morning cartoon series where the band is a group of heroes with a giant robot, fighting against a being known only as the Overlord that aims to reformat the world and erase all music from existence. Players take control of the Fighters’ stylish van, mod it out, and save the cities that the Overlord has conquered while defeating his army of spider-bots.",
          bullets: [
            "Spell V-A-N on the white arrows, then the left ramp picks a city.",
            "Mod the van at the paddle target: Engine, Speakers and Bomb.",
            "Three cities unlock Austin or D.C. (your pick); six unlock the other.",
            "Charge the UFO button at the captive ball to collect the best shot.",
            "Collect six FooBot parts for FooBot Multiball.",
            "Cities, all three Overlord multiballs and FooBot light the Final Battle.",
          ],
        },
        {
          pageTitle: "The Band",
          eyebrow: "Who You’re Playing With",
          proTip: "Each band member has a shot — and a FooBot part that doubles it.",
          key: "band",
          kicker: "Foo Fighters",
          boxes: [
            {
              name: "Dave Grohl",
              target: "Vocals · Guitar",
              detail: "• Bio: Founder and frontman — the ex-Nirvana drummer who put the band together in 1994. • Combo: Right ramp, left ramp, right orbit. • FooBot Part: The Head — earned by starting Area 51 Multiball. It doubles the right ramp for the ball; an Area 51 super upgrades it to keep 2× all game.",
              img: "assets/foo-bandv-dave.jpg",
              vid: "assets/foo-band-dave.mp4",
            },
            {
              name: "Nate Mendel",
              target: "Bass",
              detail: "• Bio: On bass since day one — the low-end backbone of every record. • Combo: Side loop three times. • FooBot Part: The Left Arm — earned with an Overlord super or by starting Monkey Wrench. It doubles the side loop for the ball; two supers in All My Life, or one in Monkey Wrench or The Pretender, keep 2× all game.",
              img: "assets/foo-bandv-nate.jpg",
              vid: "assets/foo-band-nate.mp4",
            },
            {
              name: "Pat Smear",
              target: "Guitar",
              detail: "• Bio: Founding guitarist and punk veteran — the wall of rhythm guitar. • Combo: Left ramp, spinner, side ramp. • FooBot Part: The Left Leg — earned by finishing a city in one visit. It doubles the left ramp for the ball; score 50M+ in a single city to keep 2× all game.",
              img: "assets/foo-bandv-pat.jpg",
              vid: "assets/foo-band-pat.mp4",
            },
            {
              name: "Chris Shiflett",
              target: "Lead Guitar",
              detail: "• Bio: Lead guitar since 1999 — the solos and the sharp riffs. • Combo: Right orbit, left ramp, right orbit. • FooBot Part: The Right Arm — earned by starting Bot Frenzy. It doubles the right orbit for the ball; score 25M+ in the frenzy to keep 2× all game.",
              img: "assets/foo-bandv-chris.jpg",
              vid: "assets/foo-band-chris.mp4",
            },
            {
              name: "Rami Jaffee",
              target: "Keys",
              detail: "• Bio: Keyboards and organ — the texture under the anthems. • Combo: Left crossover, side loop, MOD-ulator target. • FooBot Part: The Right Leg — earned by starting Supersonic Radio. It doubles the left crossover for the ball; collect the radio jackpot to keep 2× all game.",
              img: "assets/foo-bandv-rami.jpg",
              vid: "assets/foo-band-rami.mp4",
            },
            {
              name: "Taylor Hawkins",
              target: "Drums",
              detail: "• Bio: The powerhouse drummer and Grohl’s foil from 1997 — forever a Foo Fighter. • Combo: Side ramp, spinner, side ramp. • FooBot Part: The Torso — earned by starting Combotron Multiball. It doubles the side ramp for the ball; score 25M+ in it to keep 2× all game.",
              img: "assets/foo-bandv-taylor.jpg",
              vid: "assets/foo-band-taylor.mp4",
            },
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2023",
          proTip: "Seven multiballs: three Overlord, Area 51, Combotron, FooBot and Toy Time.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Tour the country in the van, save each city from the Overlord, and mod the van so the next city is easier.",
            rows: [
              { label: "Van Mode", target: "Left Ramp", desc: "Spell V-A-N with white shots, then pick a city." },
              {
                label: "Mod the Van",
                target: "Paddle Target",
                desc: "Clear the drops, then the paddle levels a mod. Hit it with drops up to raise Bonus X.",
              },
              { label: "Charge the Button", target: "UFO Captive Ball", desc: "Bank hits so the button collects the best shot." },
              { label: "Rock-O-Meter", target: "Right Orbit", desc: "Three lit passes start 40 seconds of 2× playfield; requalify for 3×." },
              {
                label: "Bot Awards",
                target: "4 Bot Targets",
                desc: "Ball save, MOD-ulator Frenzy, then Bot Frenzy. 10 and 30 bots light extra ball.",
              },
              { label: "Combotron", target: "Combo Shots", desc: "Chain combos and cash them at the Overlord." },
            ],
            img: "assets/foo-van.jpg",
            vid: "assets/foo-van.mp4",
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Three Overlord multiballs, then Area 51 and Combotron.",
            rows: [
              { label: "Overlord Multiballs", target: "The Overlord", desc: "All My Life, Monkey Wrench, The Pretender — in order." },
              { label: "Area 51 Multiball", target: "Area 51 Upper Playfield", desc: "Targets, spinner, loop, then the secret files target." },
              { label: "Combotron Multiball", target: "Side Ramp", desc: "Cash six combos at the Overlord, then the side ramp." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "Five skill shots at every plunge — each adds 5 seconds of ball save.",
            rows: [
              { label: "Rock-O-Meter", target: "Soft Plunge", desc: "100k × the lit insert — aim for the top one to light a whole insert." },
              { label: "Mod-ulator", target: "Drop Targets", desc: "Short plunge into the drops: 250k plus the lit mod’s level." },
              {
                label: "Combo Hi-Five",
                target: "Left Crossover",
                desc: "Crossover to the side ramp or loop, up to six in a row — 2M plus 3s of ball save each.",
              },
              { label: "Secret Skills", target: "Two Hidden", desc: "Left outlane: 5M and Overdrive. Left inlane: 2.5M and a ball save." },
              { label: "Radio", target: "Radio Target", desc: "Flip, then hit a radio target: 1M, the dial advances and a mystery award scores." },
            ],
            img: "assets/foo-skillshot.jpg",
            vid: "assets/foo-skillshot.mp4",
          },
          button: {
            kicker: "Charge it first",
            title: "UFO Button",
            lead: "Hit the UFO captive ball to charge the button, then press it to collect the highest-value shot on the field. It won’t charge in multiball unless you come off a left crossover combo.",
            rows: [
              { label: "Yellow", target: "8 Hits", desc: "One use." },
              { label: "Green · Red", target: "+4 Hits Each", desc: "Two uses, then three." },
            ],
            img: "assets/foo-ufo.jpg",
            vid: "assets/foo-ufo.mp4",
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "The Final Battle",
            body: "Save every city including Austin and D.C., play all three Overlord multiballs, and play FooBot Multiball. Then the left ramp starts the Final Battle.",
            chip: "◆ Cities · Overlord · FooBot",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Every extra ball lights at the Bot Award target.",
            rows: [
              { name: "Two Cities", body: "Complete 2 van modes." },
              { name: "Bots", body: "Destroy 10, then 30 spider-bots." },
              { name: "Radio", body: "A rare mystery award." },
              { name: "Collect It", body: "The Bot Award target." },
            ],
            img: "assets/foo-extraball.jpg",
            vid: "assets/foo-extraball.mp4",
          },
        },
        {
          pageTitle: "Van Modes (Cities)",
          eyebrow: "Save Each City",
          proTip: "Up to 14 shots on a 50-second timer (+3s a shot) — every city ends at the Overlord.",
          key: "vanmodes",
          kicker: "Spell V-A-N",
          chipByCity: true,
          boxes: [
            {
              name: "Los Angeles",
              target: "The Ramps",
              detail: "Learn to Fly: combo the ramps for multiplied awards. The side ramp scores double, and any ramp counts double in a combo.",
              img: "assets/foo-la.jpg",
              vid: "assets/foo-la.mp4",
            },
            {
              name: "Chicago",
              target: "Hurry-Up",
              detail: "Something From Nothing: a 3.5M hurry-up spreads to nearby shots if you’re slow. Clear every arrow to boost it.",
              img: "assets/foo-chicago.jpg",
              vid: "assets/foo-chicago.mp4",
            },
            {
              name: "New York",
              target: "Spinner",
              detail: "Breakout: rip the spinner to build the value; a roving shot pays 3× and moves every 10 spins.",
              img: "assets/foo-newyork.jpg",
              vid: "assets/foo-newyork.mp4",
            },
            {
              name: "New Orleans",
              target: "Side Loop & Ramp",
              detail: "I’ll Stick Around: every shot starts lit; hit one and only it stays lit. The side loop and side ramp count double.",
              img: "assets/foo-neworleans.jpg",
              vid: "assets/foo-neworleans.mp4",
            },
            {
              name: "Seattle",
              target: "Side Loop 2×",
              detail: "This Is A Call: two lit shots sweep across and back. The side loop pays 3× and counts double.",
              img: "assets/foo-seattle.jpg",
              vid: "assets/foo-seattle.mp4",
            },
            {
              name: "Roswell",
              target: "Orange Shot",
              detail: "Run: the band (orange) runs from the Overlord (green). Orange pays triple and counts double; get caught and lose progress.",
              img: "assets/foo-roswell.jpg",
              vid: "assets/foo-roswell.mp4",
            },
          ],
        },
        {
          pageTitle: "Mod The Van",
          eyebrow: "Upgrade Before A City",
          proTip: "Mods apply to the next van mode you start.",
          key: "modulator",
          kicker: "The MOD-ulator",
          boxes: [
            {
              name: "How To Mod",
              target: "Drops → Paddle",
              detail: "Hit a drop to lock in the blinking mod. Clear all three, then hit the paddle within about 10 seconds.",
              img: "assets/foo-modvan.jpg",
              vid: "assets/foo-modvan.mp4",
            },
            { name: "Engine", target: "More Time", detail: "+20 seconds on the next van mode, plus 10 more per level." },
            {
              name: "Speakers",
              target: "More Points",
              detail: "+500k on every shot in the next van mode, plus 250k per level.",
              img: "assets/foo-mod-speakers.jpg",
            },
            {
              name: "Bomb",
              target: "Fewer Shots",
              detail: "The next city needs 2 fewer shots, plus 1 more per level — and pays a bomb bonus on the final shot.",
            },
            { name: "MOD-ulator Frenzy", target: "Paddle Target", detail: "The second Bot Award. Mods cycle fast and every paddle hit levels one." },
            {
              name: "Mod Levels",
              target: "Insert Colors",
              detail: "Seven levels: yellow, lime, green, cyan, blue, purple, red. Mods also raise D.C.’s jackpots.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "Clear The Objectives",
          proTip: "Three cities light Austin or D.C.; six cities light the other one.",
          key: "wizards",
          kicker: "The Big Finishes",
          boxes: [
            {
              name: "Austin",
              target: "3 or 6 Cities",
              detail: "Times Like These: red shots score jackpots that grow with every one-try city. The super sits on a blue shot that moves when you hit the Overlord; a 5× super adds a ball.",
              img: "assets/foo-austin.jpg",
              vid: "assets/foo-austin.mp4",
            },
            {
              name: "D.C.",
              target: "3 or 6 Cities",
              detail: "Holding Poison: band shots score jackpots and the drops light a super at each. Right-side supers add a ball, left-side supers pay 2×; all six start victory laps.",
              img: "assets/foo-dc.jpg",
              vid: "assets/foo-dc.mp4",
            },
            {
              name: "FooBot Multiball",
              target: "Left Ramp",
              detail: "Collect all six parts for a 2-ball multiball. Jackpots run 3M–10M; the super multiplies all six together.",
              img: "assets/foo-foobotmb.jpg",
              vid: "assets/foo-foobotmb.mp4",
            },
            {
              name: "Toy Time Multiball",
              target: "Band Combos",
              detail: "Make all six band combos and finish all six cities in one game. Lock a shot at each band member; every jackpot adds a ball.",
              img: "assets/foo-toytime.jpg",
              vid: "assets/foo-toytime.mp4",
            },
            {
              name: "The Final Battle",
              target: "Left Ramp",
              detail: "Rescue Pat and Dave at the ramps, free the rest of the band, shred the Overlord’s health, then a 3-ball finale. Also playable alone: hold both flippers in attract for Final Battle Challenge.",
              img: "assets/foo-finalbattle.jpg",
              vid: "assets/foo-finalbattle.mp4",
            },
          ],
        },
        {
          pageTitle: "Side Modes",
          eyebrow: "Between The Cities",
          proTip: "Start Bot Frenzy for the FooBot’s right arm — 25M in the frenzy upgrades it.",
          key: "sideModes",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Bot Frenzy",
              target: "Left Ramp",
              detail: "Third Bot Award. 40 seconds: targets multiply the spinner up to 8×.",
              img: "assets/foo-botfrenzy.jpg",
              vid: "assets/foo-botfrenzy.mp4",
            },
            {
              name: "Supersonic Radio",
              target: "Radio Targets",
              detail: "Max the dial with mystery awards. 50 seconds of gray shots that turn pink; make them all for a 5M+ radio jackpot.",
              img: "assets/foo-side-radio.jpg",
            },
            {
              name: "Super Lightning",
              target: "Lightning Target",
              detail: "Ten target hits start 30 seconds of ramps at 10× the lightning value; hits add time.",
            },
            { name: "Ray Gun Targets", target: "Inlanes", detail: "One target gives 2× to the next shot; hit the other quickly for 4×." },
            {
              name: "Super Spinner",
              target: "Inlanes",
              detail: "Roll both inlanes three times: the spinner scores 5×.",
              img: "assets/foo-side-spinner.jpg",
            },
            {
              name: "Overdrive Save",
              target: "Ball Save",
              detail: "Premium: a post rises at the left outlane — hold the left flipper, then any shot pays 2M+. Radio targets relight it.",
              img: "assets/foo-overdrive.jpg",
              vid: "assets/foo-overdrive.mp4",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2023",
          proTip: "Area 51 can be built and started during any Overlord multiball.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Overlord Multiballs",
              target: "The Overlord",
              detail: "Hit the Overlord and its targets, lock a ball, then bash the captive ball 3, 5, then 7 times.",
              objective: "All My Life (2-ball), Monkey Wrench (3-ball), The Pretender (4-ball), in order.",
              jackpots: "The Overlord back target collects the Super.",
              tip: "Both Overlord targets allow a re-lock for 20 seconds of 2× jackpots.",
              img: "assets/foo-overlord.jpg",
              vid: "assets/foo-overlord.mp4",
            },
            {
              name: "Area 51 Multiball",
              target: "Upper Playfield",
              detail: "The right ramp feeds Area 51: targets, spinner, loop, then the secret files target.",
              objective: "Score jackpots, then the Super. Starting it earns the FooBot head.",
              jackpots: "Complete the upper playfield again; the secret files target collects the Super.",
              tip: "After it ends, the secret files target pays fresh jackpots for 30 seconds.",
              img: "assets/foo-area51.jpg",
              vid: "assets/foo-area51.mp4",
            },
            {
              name: "Combotron Multiball",
              target: "Side Ramp",
              detail: "Cash six combos at the Overlord, then shoot the side ramp.",
              objective: "Your best three combos set the starting jackpot.",
              jackpots: "Red jackpots light the Overlord for the Combotron Jackpot.",
              tip: "Build big combos first — direct hits to the Overlord’s back targets cash them at 5×.",
              img: "assets/foo-combotron.jpg",
              vid: "assets/foo-combotron.mp4",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Climb the Rock-O-Meter on the right orbit to 2×, then 3× playfield.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            { name: "Mod The Van", detail: "Level the mods before you start a city.", img: "assets/foo-van2.jpg", vid: "assets/foo-van2.mp4" },
            { name: "One-Try Cities", detail: "Finish each city in one visit to raise Austin’s jackpots." },
            { name: "Climb The Meter", detail: "Three lit passes start 40 seconds of 2×; requalify for 3× — start it before a mode." },
            {
              name: "Save The Button",
              detail: "Charge the UFO button at the captive ball. It spots shots in van modes, but not the Final Battle’s last shots.",
            },
            { name: "Stack Area 51", detail: "Build Area 51 during an Overlord multiball.", img: "assets/foo-strat-area51.jpg" },
            {
              name: "Secret Skill Shot",
              detail: "Soft-plunge into the left outlane for 5M and a lit Overdrive save.",
              img: "assets/foo-skillshot.jpg",
              vid: "assets/foo-skillshot.mp4",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "All eight cities, the three Overlord multiballs and FooBot Multiball light the Final Battle.",
          key: "hold",
          line: "Gas up the van. The tour’s yours.",
        },
      ],
      breathers: [
        {
          type: "Lingo",
          title: "Drain",
          text: "Losing the ball down an outlane or the center. The end of your turn.",
          footer: "Happens to the best of us.",
        },
      ],
    },

    /* ======================================================================
       JURASSIC PARK
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "jurassic-park",
      title: "Jurassic Park",
      maker: "Stern · 2019",
      proTip: "Clear a paddock without missing a Rescue for a Perfect Paddock, which doubles the bounty.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2019",
          proTip: "Nedry’s virus loosed the dinosaurs — rescue the staff and escape the island.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "Keith Elwin" },
            { role: "Code / Rules", names: "Rick Naegele, Keith Elwin" },
            { role: "Engineering", names: "Harrison Drake" },
            { role: "Artwork", names: "Jonathan Bergeron" },
            { role: "CG Art", names: "Chuck Ernst" },
            { role: "Sound", names: "Jerry Thompson" },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Feed T-Rex is the first T-Rex Event by default.",
          key: "gameoverview",
          intro: "Jurassic Park is the second Stern Pinball machine designed by Keith Elwin. Directly after the events of the film, Nedry’s computer virus has continued to plunge the park into chaos - meaning the dinosaurs are loose and the employees are in danger. The player has to rescue as many staff as they can and capture the dinosaurs, all while trying to survive the horrors of the abandoned park and eventually staging an escape.",
          bullets: [
            "Spell M-A-P, then the left ramp enters the next paddock.",
            "Rescue staff at the red shots, set the trap, then capture the dinosaur.",
            "Every capture earns a perk for the rest of the game.",
            "Spell T-REX at the truck for T-Rex Events at the left ramp.",
            "Your first capture lights the Control Room for three timed modes.",
            "Play the three mini-wizards to unlock Escape Nublar.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2019",
          proTip: "Spell CHAOS in order, then hit the target between the bumpers for Chaos Multiball.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Nedry’s virus loosed the dinosaurs. Rescue the staff, capture the dinosaurs, and stage your escape from the island.",
            rows: [
              { label: "Enter Paddock", target: "Left Ramp", desc: "Spell M-A-P with white shots — one for the first paddock, three after." },
              { label: "Choose Path", target: "The Truck", desc: "Truck hits switch between the left and right paths." },
              { label: "Capture Dino", target: "Flashing Trap Shot", desc: "Rescue staff, set the trap, then hit the yellow/green shot." },
              { label: "Control Room", target: "Left Target", desc: "Pick one of three timed modes with the flippers." },
              {
                label: "T-Rex Events",
                target: "Truck → Left Ramp",
                desc: "Spell T-REX at the truck, then the left ramp. Later events need a full truck turn per letter.",
              },
              { label: "Pteranodon Attack", target: "Right Ramp", desc: "Four right ramp shots start a switch frenzy." },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Four ways to lose control of the island.",
            rows: [
              { label: "Chaos Multiball", target: "Spell CHAOS", desc: "Letters in order, then the target between the bumpers." },
              { label: "Raptor Tri-Ball", target: "Raptor Pen", desc: "Complete the pen targets twice, then break the fence." },
              { label: "Feed T-Rex", target: "Left Ramp", desc: "A hurry-up that turns into a 2-ball multiball." },
              { label: "King of the Island", target: "Left Ramp", desc: "Capture the Spinosaurus to light it." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "The skill shot is a ramp combo — chain it for multipliers. Each shot adds 3 seconds of ball save; all four light Escape.",
            rows: [
              { label: "Combo Skill", target: "Left Ramp", desc: "Full plunge, then the left ramp for 2M." },
              { label: "Super → Ultra", target: "Right → Side → Orbit", desc: "Each next shot pays 2×, 4×, then 6×." },
              { label: "Secret Skills", target: "Soft Plunge", desc: "C lane 6M, O lane 8M, pops standup 10M — or 20M off the right flipper." },
            ],
          },
          button: {
            kicker: "Pick your award",
            title: "Smart Missile",
            lead: "Enough rescues light it at the left inlane. Pick an award with the action button, then hit the pops standup.",
            rows: [
              { label: "Select", target: "Action Button", desc: "Three seconds to cycle to the award you want." },
              { label: "Fire", target: "Pops Standup", desc: "Make the shot to collect it plus 10M." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "Escape Nublar",
            body: "Play the three mini-wizards — Visitor’s Center, Museum Mayhem and Secure Control Room — then the left ramp starts Escape Nublar. The game ends after it unless When Dinosaurs Ruled the Earth is lit.",
            chip: "◆ Three mini-wizards",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Rescues and DNA combos light the extra ball at the right ramp.",
            rows: [
              { name: "Rescues", body: "6 total." },
              { name: "DNA Combos", body: "6 combos." },
              { name: "T-Rex", body: "Capture it for an instant extra ball." },
              { name: "Fossil Set 2", body: "Velociraptor, Gallimimus and Spinosaurus." },
              { name: "Smart Missile", body: "Pick Extra Ball, then hit the target between the bumpers." },
            ],
          },
        },
        {
          pageTitle: "Paddocks",
          eyebrow: "Spell M-A-P · Left Ramp",
          proTip: "Shoot the truck to switch paths before you enter the next paddock — it can skip a Super Predator.",
          key: "paddocks",
          kicker: "Pick A Path",
          boxes: [
            {
              name: "Level 1",
              target: "Gallimimus · Brachiosaurus",
              detail: "One rescue sets the trap. Perks: 2× bounties or +200K rescue streaks.",
            },
            {
              name: "Level 2",
              target: "Triceratops · Ankylosaurus",
              detail: "Triceratops makes loop awards easier; Ankylosaurus makes inlanes easier.",
            },
            {
              name: "Level 3",
              target: "Stegosaurus · Compy",
              detail: "More rescues and faster dinosaurs. Perks: +15K per pop Amber or +250K combos.",
            },
            {
              name: "Level 4",
              target: "Pteranodon · Raptor",
              detail: "Pteranodon flies to any rescue. Raptors hunt in pairs — two captures. Each doubles a multiball’s jackpots.",
            },
            { name: "Rescues", target: "Red Shots", detail: "The green arrow is the dino. Reach the red staff shots before it does." },
            { name: "Visitor’s Center", target: "Spell M-A-P", detail: "Leave a Level 4 paddock, then spell M-A-P again." },
          ],
        },
        {
          pageTitle: "Super Predators",
          eyebrow: "Between The Levels",
          proTip: "Capturing the Spinosaurus lights King of the Island Multiball.",
          key: "predators",
          kicker: "The Big Ones",
          boxes: [
            { name: "Spitter", target: "Level 1.5", detail: "Capture it for +2× on Super Spinner and +1 Bonus X." },
            {
              name: "T-Rex",
              target: "Level 2.5",
              detail: "The halfway paddock on every path: 8 staff, 7.5M plus an extra ball, +8 seconds on every timer and +1 Bonus X.",
            },
            {
              name: "Spinosaurus",
              target: "Level 3.5",
              detail: "Capture it to light King of the Island at the left ramp. Set the traps left, then right. +1 Bonus X.",
            },
          ],
        },
        {
          pageTitle: "T-Rex Events",
          eyebrow: "Spell T-REX At The Truck",
          proTip: "Feed T-Rex comes first by default; the rest cycle Chase → Encounter → Rampage.",
          key: "trex",
          kicker: "Start At The Left Ramp",
          boxes: [
            {
              name: "Feed T-Rex",
              target: "First By Default",
              detail: "A 20-second hurry-up — orange arrows raise it to 6.75M — then shoot the T-Rex for a 2-ball multiball.",
            },
            {
              name: "T-Rex Chase",
              target: "Dodge The Shots",
              detail: "Outrun the T-Rex as the lit shots and truck shift. Dodges within 3 seconds of a shift score double.",
            },
            { name: "T-Rex Encounter", target: "Trapped Workers", detail: "Free three trapped workers to finish the mode." },
            {
              name: "T-Rex Rampage",
              target: "Left Ramp",
              detail: "Lower the T-Rex, then cash out at the left ramp. Tower first for 3×, helipad for 2× — they stack to 6×.",
            },
            { name: "Museum Mayhem", target: "Play All Four", detail: "Spell T-REX once more: chase two raptors, then a 3-ball victory multiball." },
          ],
        },
        {
          pageTitle: "Control Room",
          eyebrow: "Nedry’s Mess",
          proTip: "Your first capture lights the Control Room.",
          key: "controlRoom",
          kicker: "Three Timed Modes",
          boxes: [
            { name: "How To Light It", target: "Left Target", detail: "First capture, spell CHAOS twice, a Raptor jackpot, or 15 tower shots." },
            {
              name: "Virus Attack",
              target: "Any Lit Shot",
              detail: "Lit shots pay 3M, 4M, then 5M and light the Control Room for 10M plus the shots you made. Three times.",
            },
            { name: "Restore Power", target: "Spinner First", detail: "The spinner lights seven shots. Each one pays more than the last." },
            { name: "System Boot", target: "Two-Shot Combos", detail: "Left ramp, helipad or spinner, then a harder follow-up. Three sets." },
            { name: "Secure Control Room", target: "Play All Three", detail: "Mini-wizard: a hurry-up at every major shot in order." },
            {
              name: "Invalid Frenzy",
              target: "Secret",
              detail: "A hidden 4-ball multiball after all three modes — or pick ??INVALID?? on the Smart Missile. Why would Nedry do this?",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "One Shot At Each",
          proTip: "You get one attempt at each mini-wizard — make it count.",
          key: "wizards",
          kicker: "The End Game",
          boxes: [
            { name: "Visitor’s Center", target: "Finish The Map", detail: "Lock two raptors in cold storage in a 2-ball multiball." },
            { name: "Museum Mayhem", target: "All T-Rex Events", detail: "Hunt two raptors, escape in the truck, then a 3-ball victory multiball." },
            { name: "Secure Control Room", target: "All Control Room Modes", detail: "Collect a hurry-up from every major shot in a fixed order." },
            {
              name: "Escape Nublar",
              target: "Left Ramp",
              detail: "Play all three, then drive back through the paddocks. Three trucks; the game ends unless When Dinosaurs Ruled the Earth is lit. Also playable alone as Escape Nublar Challenge — hold both flippers in attract.",
            },
            { name: "When Dinosaurs Ruled the Earth", target: "Win All Four", detail: "A 60-second 6-ball multiball with unlimited ball save." },
          ],
        },
        {
          pageTitle: "Other Features",
          eyebrow: "Points Are Points",
          proTip: "Every ramp shot raises the spinner value. Rip it afterward, because it resets once it pays.",
          key: "other",
          kicker: "Everything Else",
          boxes: [
            { name: "Smart Missile", target: "Left Inlane", detail: "Pick an award with the button, then hit the pops standup." },
            { name: "Amber Bonus", target: "Pop Bumpers", detail: "Builds from the pops all game; collect it at the pops standup." },
            {
              name: "Supply Drop & 2×",
              target: "Flashing Standups",
              detail: "Light the flashing standups, then the big standup. Lights 2× scoring for 45 seconds.",
            },
            { name: "Pteranodon Attack", target: "Right Ramp", detail: "Four ramp shots. Switches build an award collected at the right ramp." },
            { name: "Spinner", target: "Four Ramps", detail: "Each ramp raises the spinner value — up to 225K a spin." },
            { name: "Fossils", target: "Finish Modes", detail: "11 fossils in four sets pay 20M, 35M, 100M and 250M — all 11 pay 500M." },
          ],
        },
        {
          pageTitle: "Combos & Saves",
          eyebrow: "Shots Worth Chaining",
          proTip: "Six DNA combos light an extra ball at the right ramp.",
          key: "combosSaves",
          kicker: "Keep It Flowing",
          boxes: [
            {
              name: "DNA Combos",
              target: "11 Dinosaurs",
              detail: "Each dino has its own shot sequence — Triceratops is just the left ramp to the Amber target. Six light an extra ball; all 11 earn a wildcard Fossil.",
            },
            {
              name: "6-Way Combo",
              target: "Six Major Shots",
              detail: "Spinner, upper loop and all four ramps in any order. Builds to 40×, worth about 18M–57M, and awards a Fossil.",
            },
            {
              name: "Escape",
              target: "Left Outlane",
              detail: "The pops rollover lights the Escape standup for 20 seconds; hit it to light the left outlane save.",
            },
            { name: "Nedry", target: "Right Outlane", detail: "Hit the 2× standup 3, 15 or 30 times to light the right outlane save." },
            {
              name: "Super Supply Drop",
              target: "Every 10 Loops",
              detail: "First at 3 loops, then every 10. Four Amber Frenzies, then Goat Mania, an extra ball and more.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2019",
          proTip: "Supply Drops add a ball during any multiball except Chaos.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Chaos Multiball",
              target: "Spell CHAOS",
              detail: "Collect C-H-A-O-S in order, then hit the target between the bumpers. Later ones need CHAOS spelled twice.",
              objective: "Jackpots light on one half of the playfield; hit the truck to switch sides.",
              jackpots: "Supers at the amber target, then the CHAOS letters.",
              tip: "Pop bumper hits add balls in Chaos — 10 for the first, 10 more for each after.",
            },
            {
              name: "Raptor Tri-Ball",
              target: "Raptor Pen",
              detail: "Complete the Raptor Pen targets twice (the dead-end lane counts as all of them) to light Raptor Capture, then shoot the pen until the fence breaks.",
              objective: "Four phases. Ramp jackpots, then CHAOS jackpots, then six balls.",
              jackpots: "Supers at the right ramp and upper loop, times the balls in play.",
              tip: "Clear the pen targets and dead-end lane for 15 seconds of 2× jackpots.",
            },
            {
              name: "King of the Island",
              target: "Left Ramp",
              detail: "Capture the Spinosaurus.",
              objective: "3-ball. Switch hits light the major shots for a jackpot.",
              jackpots: "Each jackpot climbs a multiplier, up to 5×.",
              tip: "Must be played before you move to the next paddock.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Skill shot ladder: after a full plunge, hit left ramp, right ramp, side ramp, then right orbit. Each one adds 3 seconds of ball save.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            { name: "Chaos Gets Harder", detail: "After the first, each Chaos Multiball needs CHAOS spelled twice." },
            { name: "Perfect Paddocks", detail: "Rescue every staff member for a bigger bounty." },
            { name: "Tranquilize", detail: "Side ramp shots light the Super Tranquilizer, which stuns a paddock dino." },
            { name: "Pick Your Path", detail: "Truck hits switch paths — choose the perks you want." },
            { name: "Supply Drop 2×", detail: "Light 2× scoring before a big mode or multiball." },
            { name: "One Shot Each", detail: "Mini-wizards play once — be ready before you start them." },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Play all three mini-wizards for Escape Nublar. Complete all four for When Dinosaurs Ruled the Earth.",
          key: "hold",
          line: "Life finds a way. Go survive the island.",
        },
      ],
      breathers: [
        {
          type: "Overheard",
          title: "",
          text: "“One more ball. I mean it this time. This is the last one.”",
          footer: "Narrator: it was not the last one.",
        },
      ],
    },

    /* ======================================================================
       JOHN WICK
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "john-wick",
      title: "John Wick",
      maker: "Stern · 2024",
      proTip: "Spawn enemies before you start a job — lit shots multiply by the blue circles stacked in front of them.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2024",
          proTip: "Out of retirement — work for seven factions, survive five adversaries, and reach the Special Assignment.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "Elliot Eismin" },
            { role: "Code / Rules", names: "Mike Vinikour, Joshua Henderson, Tim Sexton" },
            { role: "Engineering", names: "Robert Blakeman" },
            { role: "Artwork", names: "Randy Martinez" },
            { role: "Sound", names: "Jerry Thompson" },
            { role: "Release", names: "Stern · 2024 · Code 1.02" },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Defeat 10 enemies in single-ball play to light an Adversary Battle at the left eject.",
          key: "gameoverview",
          intro: "Following the death of his beloved pet dog Daisy at the hands of a Russian crime family, John Wick comes out of retirement from his old life as a cold-blooded assassin with the sole goal of taking revenge on those who wronged him. Worse comes to worse when former associates and fellow assassins aim to take John down. With the help of Winston, owner of the New York Continental, and other allies, John must defeat the members of the High Table. John Wick is the first pinball machine designed by former mechanical engineer Elliot Eismin and takes influence from all four mainline films in the series.",
          bullets: [
            "Light jobs at the weapons crate, then start them at the right VUK.",
            "Seven factions — cash a job out at the left eject for its perk.",
            "Blue-circle enemies multiply the shots behind them.",
            "Defeat ten enemies to light an Adversary Battle.",
            "Six multiballs: four Car Chases, Excommunicado, Deconsecrated.",
            "Four wizard modes, ending with the game-ending Special Assignment.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2024",
          proTip: "Six multiballs: four Car Chases, plus Excommunicado and Deconsecrated.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Out of retirement, out for blood. Take jobs for seven factions, survive five adversaries, and fight your way to the Special Assignment.",
            rows: [
              { label: "Take A Job", target: "Weapons Crate", desc: "Light three blue lights, then start the job at the right VUK." },
              { label: "Cash Out", target: "Left Eject", desc: "Finish a job’s shots; the eject pays 20% plus the faction perk." },
              {
                label: "Adversary Battle",
                target: "Left Eject",
                desc: "Defeat ten enemies to light a 200-second fight; left standups change which one.",
              },
              { label: "Enemies", target: "Blue Circles", desc: "Each one adds +1× to the shot behind it, up to 4×." },
              { label: "Allies", target: "Gold Coin Targets", desc: "Light allies, then a ramp qualifies one for the next job." },
              { label: "Bonus X", target: "Spell BABA", desc: "Spell BABA at the inlanes to raise the bonus multiplier, up to 5×." },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Six multiballs — four Car Chases plus Excommunicado and Deconsecrated.",
            rows: [
              { label: "Car Chase Multiball", target: "Left Orbit", desc: "Bash the car to light it; car hits change which of four chases is lit." },
              { label: "Excommunicado Multiball", target: "Red Circle", desc: "Max out the dance floor, then shoot the Red Circle." },
              { label: "Deconsecrated Multiball", target: "Center Ramp", desc: "Spell WINSTON at the captive ball, then lock three balls." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "Four ways to start a ball right.",
            rows: [
              { label: "Baba Yaga", target: "Right VUK", desc: "Plunge clean with no switches — 1.5M and starts the lit job." },
              { label: "VIP Skill", target: "Red Circle Backdoor", desc: "Plunge into the club; starts Excommunicado if it’s lit." },
              { label: "MXV Skill", target: "Orbit → Ramp → Eject", desc: "Full-plunge combo for 10M and ten bonus enemies." },
              { label: "Car Skill", target: "Behind The Car", desc: "Premium only — advances the next Car Chase." },
            ],
          },
          button: {
            kicker: "Hold the button",
            title: "Action Button",
            lead: "Saved for the moments that matter.",
            rows: [
              { label: "Lights Out", target: "YAGA Lit", desc: "30 seconds of doubled scoring." },
              { label: "Add-A-Ball", target: "Tarasov Perk", desc: "Hold it in any multiball." },
              { label: "The Duel", target: "Crosshair", desc: "Time the press dead center for up to 25M." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "Special Assignment",
            body: "Red Circle Reckoning lights early. Play all of one category — every job, battle or multiball — for The Staircase, then The Duel, then the game-ending Special Assignment.",
            chip: "◆ Jobs · Battles · Multiballs",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Lit extra balls are collected at the left eject.",
            rows: [
              { name: "Ten Enemies", body: "In single-ball or multiball." },
              { name: "Three Jobs", body: "Start three." },
              { name: "Be Seeing You", body: "Your first one, awarded instantly." },
              { name: "Gold Coins", body: "Collect 10." },
              { name: "Red Circle Reckoning", body: "Finish it, awarded instantly." },
            ],
          },
        },
        {
          pageTitle: "Factions / Jobs",
          eyebrow: "Left Side Factions",
          proTip: "Shoot a faction’s shot before starting the job at the VUK to pick who you work for.",
          key: "jobs",
          kicker: "Take The Contract",
          boxes: [
            {
              name: "The Bowery – Night Watch",
              target: "Left Eject",
              detail: "All seven shots lit purple; a roving white shot scores 2×. Clear them all for a second round. Perk: +5 seconds on every ball saver.",
              faction: "The Bowery",
              job: "Night Watch",
            },
            {
              name: "New York Continental – Assassination",
              target: "Left Orbit",
              detail: "Green shots light the captive ball for kill shots — five to cash out. Perk: marker ball save at both outlanes.",
              faction: "New York Continental",
              job: "Assassination",
            },
            {
              name: "Osaka Continental – Security Detail",
              target: "Left Ramp",
              detail: "Chase one blinking red shot across the playfield, seven times. Perk: multiball extend, once per ball.",
              faction: "Osaka Continental",
              job: "Security Detail",
            },
            {
              name: "High Table – VIP Award",
              target: "Red Circle",
              detail: "Hit the blinking 5M hurry-up shot six times; the solid shot resets it. Perk: bonus starts every ball at 2×.",
              faction: "High Table",
              job: "VIP Award",
            },
          ],
        },
        {
          pageTitle: "More Factions / Jobs",
          eyebrow: "Right Side Factions",
          proTip: "Play three jobs to light extra ball — and all seven to light a wizard mode.",
          key: "jobs2",
          kicker: "Take The Contract",
          boxes: [
            {
              name: "Ruska Roma – Heist",
              target: "Center Ramp",
              detail: "Standups light yellow shots; six major shots light the cash-out, and blood marker rebounds collect at 2×. Perk: motion sensors during Lights Out.",
              faction: "Ruska Roma",
              job: "Heist",
            },
            {
              name: "Marquis de Gramont – Gather Intel",
              target: "Right Orbit",
              detail: "Six left/right ramp shots light the cash-out and build a center ramp jackpot. Perk: +20 seconds of Lights Out.",
              faction: "Marquis de Gramont",
              job: "Gather Intel",
            },
            {
              name: "Tarasov Family – Task A Crew",
              target: "Right Ramp",
              detail: "Build the left orbit spinner value, then rip it four times. Perk: add-a-ball with the action button.",
              faction: "Tarasov Family",
              job: "Task A Crew",
            },
          ],
        },
        {
          pageTitle: "Adversaries",
          eyebrow: "Defeat Ten Enemies To Light",
          proTip: "Make half the shots and hit the blood marker to cash the escape jackpot — or keep fighting for up to 4×.",
          key: "adversaries",
          kicker: "One-On-One",
          boxes: [
            {
              name: "Viggo",
              target: "Car & Captive Ball",
              detail: "Shoot the car or captive ball to light gold bonus shots. Twelve lit shots earn Be Seeing You.",
              img: "assets/jw-viggo.jpg",
            },
            {
              name: "Kirill",
              target: "Red Circle",
              detail: "Clear the alternating red shots, then the Red Circle pays their total. Skip the Red Circle for a whole wave to add 1M. Twelve shots earn Be Seeing You.",
              img: "assets/jw-kirill.jpg",
            },
            {
              name: "Cassian",
              target: "Switch Frenzy",
              detail: "Everything scores and builds the jackpot; one roving purple shot collects it. Six jackpots earn Be Seeing You.",
              img: "assets/jw-cassian.jpg",
            },
            {
              name: "Ares",
              target: "Roving Red Shot",
              detail: "Find Ares — one red shot hops around, and bumpers or slings briefly reveal it. Eight red shots earn Be Seeing You.",
              img: "assets/jw-ares.jpg",
            },
            {
              name: "Zero",
              target: "Combos",
              detail: "Chain light-blue shots, then collect at the car, captive ball, or the left eject for 2×. Four combos earn Be Seeing You.",
              img: "assets/jw-zero.jpg",
            },
          ],
        },
        {
          pageTitle: "Car Chase Multiballs",
          eyebrow: "Bash The Car To Light",
          proTip: "Bagarre a L’Étoile is the highest-scoring Car Chase on average — hit the car to cycle to it.",
          key: "carchase",
          kicker: "The Car",
          boxes: [
            {
              name: "Helipad Showdown",
              target: "Chase 1",
              detail: "Red shots build the car jackpot up to 4×. Nine jackpots light a 5× super at the car.",
            },
            {
              name: "Taxicab Chase",
              target: "Chase 2",
              detail: "A 15-second hurry-up at the car locks in the value. Four jackpots light a 5× super at the left orbit.",
            },
            {
              name: "Motorcycle Pursuit",
              target: "Chase 3",
              detail: "Pursuit shots on one side, then the car to switch sides. Four jackpots light the super at the Continental.",
            },
            {
              name: "Bagarre a L’Étoile",
              target: "Chase 4",
              detail: "Ramps light the car, orbits raise the multiplier. Four jackpots set up four 5× supers at the car.",
            },
          ],
        },
        {
          pageTitle: "Allies & Other Scoring",
          eyebrow: "Stack The Odds",
          proTip: "Lights Out stays lit across balls if you don’t use it — save it for a big job or multiball.",
          key: "other",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Akira",
              target: "Left Ramp",
              detail: "Ally · Rotates enemies one shot to the right — hold the left flipper to rotate them left.",
            },
            {
              name: "Charon",
              target: "Center Ramp",
              detail: "Ally · For four seconds, defeated enemies instantly respawn for another multiplied shot.",
            },
            { name: "Katia", target: "Right Ramp", detail: "Ally · Moves enemies off unlit shots and onto the shots that score right now." },
            {
              name: "Lights Out",
              target: "Spell YAGA",
              detail: "Cycle the inlanes to spell YAGA, then the action button kills the lights for 30 seconds of 2× scoring.",
            },
            {
              name: "Gold Coins",
              target: "Coin Targets",
              detail: "Bounces light random coin shots. Each coin adds 1M to bonus, and ten light extra ball.",
            },
            {
              name: "Marker Ball Save",
              target: "Left Standups",
              detail: "Five hits light an outlane ball save; the flippers move which lane is lit.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "Played In Order",
          proTip: "Red Circle Reckoning lights after just one job, one battle and one of each multiball type.",
          key: "wizards",
          kicker: "The End Game",
          boxes: [
            {
              name: "Red Circle Reckoning",
              target: "Mini-Wizard",
              detail: "A 60-second, 4-ball run — 10M per shot, 30M at the Red Circle. The final shot adds 1M per second left, plus an extra ball.",
            },
            {
              name: "The Staircase",
              target: "Center Ramp",
              detail: "Three levels of enemies, then fight back up as a 2-ball multiball. Collect the white arrows to multiply each level’s bonus — up to 60M, 100M, then 280M.",
            },
            {
              name: "The Duel",
              target: "Action Button",
              detail: "Keep both balls alive for 2×, lock both, then time the button to the crosshair for up to 25M. Three rounds, then a 50M finish.",
            },
            {
              name: "Special Assignment",
              target: "Final Mode",
              detail: "60 flips to clear every shot and find Iosef — each kill adds 6 flips, each drain costs 5. Beat Iosef and the game ends.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2024",
          proTip: "The Security Detail and Task a Crew perks extend or add a ball to any multiball.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Car Chase Multiball",
              target: "Left Orbit",
              detail: "Two car hits light the first one on the Premium (3 balls). Hit the car again to change which chase is lit.",
              objective: "Four chases to play — each one adds a ball to the next.",
              jackpots: "The car jackpot starts at 2M and grows with every car hit; supers land at the car or left orbit.",
              tip: "Hit the car in single-ball play to build the jackpot before you start.",
            },
            {
              name: "Excommunicado Multiball",
              target: "Red Circle",
              detail: "Work the Red Circle bumper and targets to max out the dance floor, then shoot the Red Circle.",
              objective: "Survive a 15-second build phase, then a 2-ball multiball.",
              jackpots: "Gold shots pan out from the center; all six light the Red Circle super.",
              tip: "Premium: short-plunge into the Red Circle during the build to lock balls and raise the super.",
            },
            {
              name: "Deconsecrated Multiball",
              target: "Center Ramp",
              detail: "Spell WINSTON at the captive ball to light the locks, then lock three balls.",
              objective: "Score seven green jackpots to light the captive ball.",
              jackpots: "The captive ball then pays repeated super jackpots for 15 seconds.",
              tip: "Defeat enemies during the mode — they feed every jackpot.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Bank gold coins — they light allies, add 1M each to bonus, and ten light extra ball.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            { name: "Spawn First", detail: "Every ball spawns at least 5 enemies, then one per 50 switches — Red Circle hits count as 4." },
            { name: "Pick Your Faction", detail: "Shoot a faction’s shot before starting the job to choose the perk you want." },
            { name: "Beat The Clock", detail: "Jobs run 60s, +3s a shot. Crate targets, then the right VUK, add 30s once per job." },
            { name: "Use Your Allies", detail: "Katia moves enemies onto lit shots — perfect before a big job." },
            { name: "Save Lights Out", detail: "It carries across balls — fire it during a job or multiball." },
            { name: "Marker Save", detail: "5 hits on the left standups light an outlane ball save. Press the flippers to move it." },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Clear every job, battle or multiball to reach the wizard modes.",
          key: "hold",
          line: "You’re back. Go earn your place at the High Table.",
        },
      ],
      breathers: [
        {
          type: "House Tip",
          title: "Nudge, Don’t Tilt",
          text: "Bump the machine to steer the ball off a drain. Overdo it and TILT kills your ball and your bonus.",
          footer: "Finesse, not force.",
        },
      ],
    },

    /* ======================================================================
       MONSTER BASH
       Synced from the "RFPC Kiosk Content" doc. Edit there, then sync.
       ====================================================================== */
    {
      game: "monster-bash",
      title: "Monster Bash",
      maker: "Chicago Gaming · SE",
      proTip: "Completing a mode earns its instrument; just starting all six lights Monster Bash.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Chicago Gaming · Special Edition",
          proTip: "Round up six monsters and their instruments for the scariest band since KISS.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "George Gomez" },
            { role: "Software", names: "Lyman Sheats" },
            { role: "Music", names: "Vince Pontarelli" },
            { role: "Artwork", names: "Kevin O’Connor" },
            { role: "Original Release", names: "Williams · 1998" },
            { role: "Remake", names: "Chicago Gaming Co." },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Start a mode, then a multiball — the mode timer stops while the balls fly.",
          key: "gameoverview",
          intro: "Monster Bash brings together Universal’s classic movie monsters — Dracula, Frankenstein, Wolfman, the Mummy, the Bride of Frankenstein, and Creature from the Black Lagoon — who’ve formed a band and are looking to make it big. Help this rag-tag monster band pull off the concert of a lifetime.  It’s a monster-mash sitcom — campy, silly, and dripping with early Bally/Williams charm and wit.",
          bullets: [
            "Six monsters, six modes — complete a mode to win that monster’s instrument.",
            "Start all six modes, finished or not, for Monster Bash Multiball.",
            "Collect all six instruments for Monsters of Rock.",
            "Mode timers stop during multiball — stack them.",
            "Phantom Flip flips for you; Monster Bombs spot monster progress.",
            "Every scoop shot is a random award.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Chicago Gaming · SE",
          proTip: "Six monster modes, three multiballs, and the Monsters of Rock encore.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Monster Modes",
            lead: "Round up six classic monsters and their instruments to put together the scariest band since KISS.",
            rows: [
              { label: "Creature Feature", target: "Black Lagoon", desc: "Both loops, both ramps and the Mosh Pit before the hurry-up dies." },
              { label: "Full Moon Fever", target: "The Loops", desc: "Four loop shots start it; collect four loop hurry-ups." },
              { label: "Ball & Chain", target: "Both Ramps", desc: "Each ramp three times to start, three more to win." },
              { label: "Drac Attack", target: "Drac Standups → Scoop", desc: "Spell D-R-A-C-U-L-A, then hit Dracula 5 times." },
              { label: "Frankenstein", target: "Frank → Center Ramp", desc: "Hit Frank 7 times, then the ramp starts his multiball." },
              { label: "Mummy Mayhem", target: "Jets → Scoop", desc: "60 jet hits light it; score 7.5M in 45 seconds." },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Three multiballs before the encore.",
            rows: [
              { label: "Frankenstein Multiball", target: "Frank → Center Ramp", desc: "3-ball. Supers at Frank win his keyboard." },
              {
                label: "Mosh Pit Multiball",
                target: "Center Lane → Scoop",
                desc: "Six Mosh Pit shots — single ball, no mode running — then the scoop.",
              },
              { label: "Monster Bash", target: "The Scoop", desc: "Start all six monster modes for a 4-ball multiball." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "The skill shot lives in the rollover lanes.",
            rows: [
              {
                label: "Skill Shot",
                target: "D-I-G Lanes",
                desc: "Land the lit lane for 100K (+50K each) plus a Monster Bomb. Lane change moves it.",
              },
            ],
          },
          button: {
            kicker: "No button here",
            title: "Phantom Flip",
            lead: "There’s no action button. Hit the three Phantom Flip targets and the game flips for you from the inlane.",
            rows: [
              { label: "Phantom Flip", target: "Three Targets", desc: "Seven hits light two stackable Phantom Flips." },
              { label: "Monster Bombs", target: "Skill Shot · Mosh Pit", desc: "Each bomb spots a shot toward its monster." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "Monsters of Rock",
            body: "Complete all six modes to collect every instrument, then shoot the scoop. A 4-ball multiball; starting it pays 5M per instrument plus 25M per full set — 55M minimum, +50M if you never started Monster Bash. Monster shots pay 4M.",
            chip: "◆ Collect all 6 instruments",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "The monster extra ball comes back after every Monster Bash.",
            rows: [
              { name: "Monsters", body: "Collect enough monsters (usually 3)." },
              { name: "Mosh Pit", body: "12 shots." },
              { name: "Scoop", body: "A random award." },
              { name: "Collect It", body: "The scoop." },
            ],
          },
        },
        {
          pageTitle: "The Monsters",
          eyebrow: "Win The Instruments",
          proTip: "Hit the two red Drac and Attack standups to spell D-R-A-C-U-L-A and light Drac Attack. D-R-A starts spotted.",
          key: "monsters",
          kicker: "One Mode Each",
          boxes: [
            {
              name: "Frankenstein",
              target: "Frank → Center Ramp",
              detail: "Hit Frank 7 times to raise him, then the center ramp. Six supers at Frank win his keyboard. Miss it and Last Chance gives you 15 seconds of single-ball Frank.",
              img: "assets/mb-frankenstein.jpg",
            },
            {
              name: "Dracula",
              target: "Drac Standups → Scoop",
              detail: "Spell D-R-A-C-U-L-A on the standups, then hit Dracula 5 times. Hits while he moves score 2× (2.5M), and each hit resets the 30-second timer. D-R-A starts spotted; spell it again first for a garlic clove.",
              img: "assets/mb-dracula.jpg",
            },
            {
              name: "Wolfman",
              target: "The Loops",
              detail: "Four loops start Full Moon Fever. Collect four loop hurry-ups — 1M, 2M, 3M, 4M — for his drums. Shots must come down the opposite orbit.",
              img: "assets/mb-wolfman.jpg",
            },
            {
              name: "The Bride",
              target: "Both Ramps",
              detail: "Each ramp three times to start, three more in 30 seconds (1M each) to win her microphone. The Mosh Pit resets the timer; after the win, ramps pay 1.5M until time runs out.",
              img: "assets/mb-bride.jpg",
            },
            {
              name: "The Creature",
              target: "Black Lagoon",
              detail: "Four Black Lagoon shots start it. Hit both loops, both ramps and the Mosh Pit — 20 seconds each, climbing 1M to 5M. The Lagoon spots a shot. Wins his saxophone.",
              img: "assets/mb-creature.jpg",
            },
            {
              name: "The Mummy",
              target: "Jets → Scoop",
              detail: "60 jet hits light it. Score 7.5M in 45 seconds; jets score triple. Bonus of 250K per second left; each repeat needs 10 more jets and 500K more.",
              img: "assets/mb-mummy.jpg",
            },
          ],
        },
        {
          pageTitle: "Bonus Toys",
          eyebrow: "Points Between The Monsters",
          proTip: "Each instrument lights every major shot for an Instrument Bonus.",
          key: "bonusToys",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Monster Bombs",
              target: "Skill Shot · Mosh Pit",
              detail: "One per monster — garlic, silver bullet, spear gun and more. Each spots a shot; with several modes running, it goes to the one closest to done.",
              img: "assets/mb-bombs.jpg",
            },
            { name: "Instrument Bonus", target: "All Major Shots", detail: "Win an instrument and every major shot lights for 900K or more." },
            { name: "Scoop Awards", target: "The Scoop", detail: "Random awards: points, light extra ball, start or advance a monster." },
            {
              name: "Tomb Treasure",
              target: "Mosh Pit Standup",
              detail: "Each hit — and each D-I-G completion — adds +1× bonus multiplier (up to 250×). Pays 10× the pop value but doesn’t count toward Mummy.",
            },
            {
              name: "Extra Balls",
              target: "Mosh Pit · Scoop",
              detail: "The 12th and 30th Mosh Pit, starting 3 monster modes, or a scoop award. Four instruments light a Special on alternating outlanes.",
            },
            {
              name: "Lyman’s Lament",
              target: "44th Scoop",
              detail: "The 44th scoop award in single-ball play. Voiced by Lyman Sheats: +25× bonus and 2,500 per switch for the rest of the ball.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Chicago Gaming · SE",
          proTip: "Start a monster mode first — its timer freezes for the whole multiball.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Frankenstein Multiball",
              target: "Frank → Center Ramp",
              detail: "Hit Frank 7 times to raise him, then shoot the center ramp.",
              objective: "3-ball. Major shots score jackpots.",
              jackpots: "Frank scores the supers (+250K each completion); six supers win his keyboard.",
              tip: "Two or three jackpots first light double and triple supers.",
            },
            {
              name: "Mosh Pit Multiball",
              target: "Center Lane → Scoop",
              detail: "Six Mosh Pit shots (single ball, no mode running) — center lane, around the back, down the left orbit — then the scoop.",
              objective: "2-ball; the center lane adds up to two more.",
              jackpots: "Ten shots to Frank for the Super, then his five red standups for a 3× Super.",
              tip: "Use the Mosh Pit lane to add balls early — and shoot it from the right flipper.",
            },
            {
              name: "Monster Bash",
              target: "The Scoop",
              detail: "Start all six monster modes — finished or not. A mode counts the moment it starts.",
              objective: "4-ball. Every monster shot is worth 2M.",
              jackpots: "The center lane pays a Bash Jackpot: 2M plus 500K per monster shot since the last one, up to 7.5M.",
              tip: "A long Monster Bash can be the biggest score in the game. Finish your sixth instrument during it and Monsters of Rock starts right away.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Sixty jet-bumper hits light Mummy Mayhem at the scoop.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            { name: "Timers Stop", detail: "Start a mode, then a multiball — the mode clock freezes while you finish it." },
            { name: "Complete, Don’t Just Start", detail: "Only a finished mode earns the instrument for Monsters of Rock." },
            { name: "Rock Before You Bash", detail: "Start Monsters of Rock before you’ve started Monster Bash for a 50M bonus." },
            {
              name: "Phantom Flip",
              detail: "7 hits on the three Phantom Flip targets earn 2 Phantom Flips at the inlanes, and the game takes the shot for you.",
            },
            { name: "Bank The Bombs", detail: "Monster Bombs spot shots toward their monster." },
            { name: "Frank Last", detail: "Start Frankenstein with at least two other modes running — his multiball freezes their timers." },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Collect all six instruments to start Monsters of Rock.",
          key: "hold",
          line: "The band’s assembled. Go start the encore.",
        },
      ],
      breathers: [
        {
          type: "Lingo",
          title: "Slap Save",
          text: "A two-flipper panic swat at a draining ball. Sometimes it even works.",
          footer: "Two flippers, zero plan.",
        },
      ],
    },

  ],

  /* ==========================================================================
     BREATHER POOL — spare House Tips / Lingo / Overheard pages that are not on
     the floor yet. Each machine's own breathers live in its `breathers` list
     (they play after that machine's last page). Synced from the doc's
     "Spare Breathers" section. Edit there, then sync.
     ========================================================================== */
  breatherPool: [
    {
      "type": "House Tip",
      "title": "Drop Catch",
      "text": "The instant the ball lands on a raised flipper, drop it to kill the bounce — then re-cradle.",
      "footer": "The instant the ball lands on a raised flipper, drop it to kill the bounce — then re-cradle."
    },
    {
      "type": "House Tip",
      "title": "Post Pass",
      "text": "Tap the flipper to slide a cradled ball across to the other flipper, so you get the shot you wanted.",
      "footer": "Tap the flipper to slide a cradled ball across to the other flipper, so you get the shot you wanted."
    },
    {
      "type": "Lingo",
      "title": "Dead Bounce",
      "text": "Letting the ball bounce off a still flipper instead of risking a flip.",
      "footer": "Letting the ball bounce off a still flipper instead of risking a flip."
    },
    {
      "type": "Lingo",
      "title": "Multiball",
      "text": "Two or more balls in play at once. Chaos, and a lot of points.",
      "footer": "Two or more balls in play at once. Chaos, and a lot of points."
    },
    {
      "type": "Lingo",
      "title": "Wizard Mode",
      "text": "The end-game mode you unlock after finishing all other tasks in the game.",
      "footer": "The end-game mode you unlock after finishing all other tasks in the game."
    },
    {
      "type": "Lingo",
      "title": "Nudge / Tilt",
      "text": "Bumping the machine to steer the ball — vs. over-bumping and getting punished by a tilt.",
      "footer": "Bumping the machine to steer the ball — vs. over-bumping and getting punished by a tilt."
    },
    {
      "type": "Lingo",
      "title": "Cradle",
      "text": "Holding the ball still against a raised flipper to reset and aim.",
      "footer": "Breathe. Aim. Then flip."
    },
    {
      "type": "Overheard",
      "title": "",
      "text": "“I had it. I totally had it. Did you see that?”",
      "footer": "You’re not mad at the machine. You’re mad at yourself."
    }
  ],
};

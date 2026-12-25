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
          "The outlanes called. They miss you.",
          "Leave your ego at the door. The machines will take it anyway.",
          "Free play. No excuses."
        ]
      },
      {
        "pageTitle": "House Rules and Tips",
        "eyebrow": "Read Before You Flip",
        "proTip": "Questions or stuck balls  — find Chris.",
        "key": "rules",
        "intro": "Play hard, play nice. A few rules and tips that keep the basement running:",
        "bullets": [
          "Lets not spill a drink on a machine, that would be bad.",
          "The tilt bobs are gone so nudge away - if you tilt a machine, congratulations!",
          "Stuck ball? Grab Chris - don’t try to pull the glass yourself.",
          "One game at a time. Let others rotate in.",
          "Several games have co-op modes - try to beat the machine as a team.",
          "Trash talk is encouraged.",
          "Have fun!!"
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
            "line": "Eight heroes battle the Empire across the original Trilogy movie scenes.  Use the Force to save your ball."
          },
          {
            "game": "godzilla",
            "name": "Godzilla",
            "line": "You are Godzilla.  Smash cities, fight monsters, save the world from the Xiliens."
          },
          {
            "game": "james-bond",
            "name": "James Bond 007",
            "line": "Play through six iconic Sean Connery 007 films.  Battle the villains, their henchmen and use Q’s toys."
          },
          {
            "game": "deadpool",
            "name": "Deadpool",
            "line": "Ninjas, villains and chimichangas. Lots of snark and a great custom soundtrack."
          },
          {
            "game": "foo-fighters",
            "name": "Foo Fighters",
            "line": "Jump in the Foo’s original tour van to defend cities from the Overlord and save the world.  Jam to some tunes along the way."
          },
          {
            "game": "jurassic-park",
            "name": "Jurassic Park",
            "line": "Help stranded workers escape Nebula Island.  Feed the T-Rex. Try not to become lunch."
          },
          {
            "game": "john-wick",
            "name": "John Wick",
            "line": "Play through the enemies of all 4 John Wick films.  Complete jobs to earn game-long power ups."
          },
          {
            "game": "monster-bash",
            "name": "Monster Bash",
            "line": "Get the band together to rock Transylvania."
          },
          {
            "game": "darts",
            "name": "Spyder Darts",
            "line": "Pick your favorite game. Loser buys the next round."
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
        "proTip": "It’s ok to yell at the machines.",
        "key": "lingo",
        "intro": "Words you’ll hear around the basement tonight.",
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
            "def": "The far-left and far-right lanes by the flippers. Ball goes in, ball goes away.  Sad."
          },
          {
            "term": "Cradle",
            "def": "Trapping the ball on a raised flipper to stop, breathe and aim."
          },
          {
            "term": "Dead Flip",
            "def": "Settling the ball by doing nothing.  Sometimes the best flip is no flip at all."
          },
          {
            "term": "Multiball",
            "def": "Two or more balls in play at once. Chaos, and a lot of points, especially if you know how to stack modes on each game."
          },
          {
            "term": "Super Jackpot",
            "def": "The big-value shot lit during a multiball or mode. Go get it."
          },
          {
            "term": "Wizard Modes",
            "def": "Special modes you earn by winning battles in each game."
          },
          {
            "term": "Tilt",
            "def": "Shove the machine too hard and it kills your ball — and your bonus.  The tilt bobs are not in these machines, so a tilt is quite the accomplishment!"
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
          proTip: "Designer John Borg’s first-ever pinball machine was a Star Wars game, back in 1992 for Data East. This is his return.",
          key: "intro",
          credits: [
            { role: "Game Design", names: "John Borg" },
            { role: "Code / Rules", names: "Raymond Davidson, Andrew Wilkening" },
            { role: "Engineering / Mechanics", names: "John Rotharmel, Robert Blakeman" },
            { role: "Sound", names: "Jerry Thompson, Bob Baffy" },
            { role: "Release", names: "Stern · 2025 · Premium" },
            {
              role: "Unique Feature",
              names: "This is first game released using Stern’s Spike 3 platform, featuring a larger screen and more powerful processing power.",
            },
          ],
        },
        {
          pageTitle: "Game Overview",
          eyebrow: "TL;DR: The Quick Read",
          proTip: "Play a character’s Rebel mission before a multiball and that character’s jackpots pay 2 to 4 times as much during it.",
          key: "gameoverview",
          intro: "Star Wars: Fall of the Empire (Stern, 2025) retells the original movie trilogy. You play as Luke and his band of rebels, working your way through missions to bring down the Empire.",
          bullets: [
            "Hit the five FORCE targets to light Rebel missions for eight heroes, like Luke, Han, Leia and Yoda.  Each hero has 4 Rebel missions to play.",
            "Every mission you play makes that hero’s jackpots worth more in multiball modes.",
            "Shoot the center ramp when the Falcon’s engines glow to start Millennium Falcon adventures.",
            "Knock down the little drop target and shoot into the Sarlacc Pit to start a Jabba the Hutt event.  Hitting the Sarlacc Pit during multi-ball will turn the Action Button Green with can add a ball to the active multiball.",
            "Roll through the lanes beside the flippers to light Darth Vader scenes at the left scoop.",
            "Spin the spinners to spell J-E-D-I and activate the Force, turning the Action Button Yellow.  Press the button during a drain to save your ball.  Super cool.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2025",
          proTip: "Start a mission, Falcon adventure or Jabba event and then stack multiball.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Star Wars has four kinds of modes (timed or goal-based challenges). One of each kind can be stacked to run at the same time.",
            rows: [
              {
                label: "Rebel Missions",
                target: "FORCE Targets",
                desc: "Hit the FORCE targets to light the eight hero shots, then shoot a lit one to start one of that hero’s missions.  Each hero has 4 missions.",
              },
              {
                label: "Falcon Features",
                target: "Center Ramp",
                desc: "When the Falcon’s engines are lit, shoot the center ramp to move toward the next Falcon adventure.",
              },
              {
                label: "Jabba Events",
                target: "Sarlacc Pit",
                desc: "Hit the small drop target in front of the Sarlacc Pit twice, then shoot into the Pit to start a Jabba event.",
              },
              {
                label: "Vader Modes",
                target: "Left Scoop",
                desc: "The lanes beside the flippers light a Vader scene at the left scoop. These modes can’t be stacked with other modes.",
              },
              {
                label: "Rebel Combos",
                target: "Name Inserts",
                desc: "Make a quick two-shot combo into a hero’s flashing name twice to start that hero’s Super Mode.",
              },
              {
                label: "Hyperspace Loops",
                target: "Right Ramp",
                desc: "Shooting the right ramp collects TIE fighters. Enough of them start Hyperspace Loops on the center ramp.  Pound the center ramp, just like on the 1992 Data East machine.",
              },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            layout: "columns",
            lead: "Multiball means two or more balls in play at once. These are Star Wars’ four main ones.",
            rows: [
              {
                label: "Battle of Hoth",
                target: "Luke VUK",
                desc: "Hit the Droids target in front of the AT-AT to light locks, then shoot the Luke ball lock three times.",
              },
              {
                label: "Death Star",
                target: "Death Star Ramp",
                desc: "Shoot the Death Star ramp to open the lock, then lock three balls to start the first Death Star battle (Star Wars Episode 4).",
              },
              {
                label: "Death Star II",
                target: "Death Star Ramp",
                desc: "Beat the first Death Star and the next locks go toward the battling the second one (Return of the Jedi).",
              },
              {
                label: "Lightspeed",
                target: "Center Ramp",
                desc: "The first Falcon adventure. Hit lit shots to build the super jackpot value, then shoot the center ramp before time runs out to score it.",
              },
            ],
          },
          skills: {
            kicker: "At The Plunge:",
            title: "Skill Shots",
            layout: "columns3",
            lead: "Launch the ball and hit any flashing yellow shot before six switch hits for a skill shot bonus. Hit it fast (before 3 switch hits) for double the bonus.  Any target on the playfield except the slings is considered a switch hit.",
            rows: [
              { label: "Right Orbit", target: "Relight", desc: "Relights every skill shot so you can try again." },
              { label: "Either Bumper", target: "Ion Cannons", desc: "Counts 3 shots toward the next Ion Cannon shot multiplier." },
              { label: "Left Orbit", target: "JEDI", desc: "Adds two letters to J-E-D-I.  Advancing earning the Force save button." },
              { label: "Luke VUK", target: "FORCE", desc: "Adds three FORCE letters towards starting Rebel missions." },
              { label: "Droids Target", target: "Hoth Lock", desc: "Counts as one lock toward Battle of Hoth." },
              { label: "Death Star", target: "Death Star Lock", desc: "Counts as one lock toward Death Star Multiball." },
              { label: "Center Ramp", target: "Falcon", desc: "Moves you two shots closer to the next Falcon adventure." },
              { label: "Sarlacc Pit / Drop", target: "Jabba", desc: "Moves you two steps closer to the next Jabba event." },
              { label: "Right Ramp", target: "TIE Fighters", desc: "Adds three TIE fighters shots towards starting Hyperspace Loops." },
              {
                label: "Stormtrooper",
                target: "Hurry-Up",
                desc: "Starts the Stormtrooper hurry-up - a bonus that counts down until you hit the Stormtrooper stand up to earn it.",
              },
            ],
          },
          button: {
            kicker: "Use the Force",
            title: "Action Button",
            lead: "The action button is on the front of the machine. It glows a different color for each job.",
            rows: [
              {
                label: "JEDI Ball Save",
                target: "Outlanes or SDTM",
                desc: "Spell J-E-D-I with the spinners. When the ball rolls into an outlane (the lanes on the far sides), press the yellow button and a magnet throws it back into play.",
              },
              {
                label: "Lock In Jabba",
                target: "Sarlacc Pit",
                desc: "While the ball spins around in the Sarlacc Pit, press the orange button to choose the Jabba event you want.",
              },
              {
                label: "Add-A-Ball",
                target: "Sarlacc Pit",
                desc: "In multiball, ten spins in the Sarlacc Pit turn the button green. Press it to add another ball.  The spin requirement increases by 10 each time you use the add-a-ball.",
              },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Modes",
            layout: "columns",
            name: "Become a Jedi Master",
            body: "The final mode. First come five big bonus rounds called mini-wizards, each earned by finishing a group of goals: Not a Jedi Yet, Ewok Encounter, Sarlacc Escape, Never Tell Me The Odds and Dark Side Multiball.",
            chip: "",
            rows: [
              { label: "Not a Jedi Yet", target: "Play Rebel missions for 4 characters" },
              { label: "Ewok Encounter", target: "Play Rebel missions for all 8 characters" },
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
            proTip: "You can earn as many extra balls as you can light. There’s no limit per game on this machine.",
            rows: [
              { name: "Missions", body: "Finish 2 Rebel missions, then 6 for another extra ball." },
              { name: "Jabba", body: "Finish your first Jabba event." },
              { name: "Dark Side", body: "Hit 5 Dark Side shots (the purple shot after a Vader scene)." },
              { name: "TIE Fighters", body: "Collect 10, 30 and 60 at the right ramp." },
              { name: "Collect It", body: "Shoot the Luke VUK or the right ramp, whichever is lit." },
            ],
          },
        },
        {
          pageTitle: "How Rebel Missions Work",
          eyebrow: "Play It · Win It · Win The Bonus",
          proTip: "Just starting a hero’s mission doubles that hero’s jackpots in most multiballs, for the rest of the game.",
          key: "howRebelMissionsWork",
          kicker: "Mission Basics",
          boxes: [
            {
              name: "Start A Mission",
              target: "FORCE Targets",
              detail: "• Light it: Hit the five FORCE targets to light the hero shots. • Start it: Shoot a lit hero. • Win it: Hit four blue shots, then the Luke VUK. Most missions give you 60 seconds.",
            },
            {
              name: "Four Per Hero",
              target: "Green · Yellow · Orange · Bonus",
              detail: "• What gets harder: You always need four blue shots, but each color lights fewer at a time and pays more. • Green (easiest): Starts with four lit. • Yellow (harder): Two lit at a time. • Orange (hardest): Only one lit at a time. • Switch: The Stormtrooper target and pop bumpers change the color. • Bonus: The fourth mission, which you have to earn by winning any of the first three missions.",
            },
            {
              name: "Play A Mission",
              target: "2× Jackpots",
              detail: "• Reward: That hero’s jackpots pay double in most multiballs, win or lose. • Progress: Play four heroes for Not a Jedi Yet and all eight for Ewok Encounter.",
            },
            {
              name: "Win A Mission",
              target: "3× Jackpots",
              detail: "• Reward: That hero’s jackpots pay triple. • Unlocks: That hero’s Bonus Mission. Shoot the hero again with nothing else running. • Extra ball: Win 2 missions, then 6. • Play on: That hero’s next regular mission starts at double value.",
            },
            {
              name: "Win The Bonus",
              target: "4× Jackpots",
              detail: "• Reward: That hero’s jackpots pay four times as much. • Shortcut: You need one fewer hero for Not a Jedi Yet and Ewok Encounter.",
            },
          ],
        },
        {
          pageTitle: "Rebel Missions",
          eyebrow: "Spell FORCE To Light Them",
          proTip: "In a mission, hit four blue-lit shots to win. White-lit shots don’t count toward the win, but they raise the points.  All missions are completed by a final shot to the Luke VUK.",
          key: "missions",
          kicker: "The Rebels",
          boxes: [
            {
              name: "Yoda",
              target: "Spinners",
              detail: "• Start it: Hit the FORCE targets, then shoot Yoda’s lit shot. • Special rule: Every spinner spin raises his mission’s shot value. • Win it: Hit four blue shots, then the Luke VUK. • Missions: Meeting Yoda (green), Jedi Training (yellow), Seeing the Future (orange). • Bonus: Win, then shoot Yoda again for The Final Lesson.",
              img: "assets/sw-yoda-mission.jpg",
            },
            {
              name: "Luke",
              target: "Luke VUK",
              detail: "• Start it: Light it with the FORCE targets and shoot the Luke VUK. • Special rule: The Luke VUK and right ramp score double. • Win it: Four blue shots, then the Luke VUK. • Missions: Discovering the Force (green), Escaping the Death Star (yellow), Leaving Dagobah (orange). • Bonus: Dark Side Cave, a showdown with Vader.",
              img: "assets/sw-luke.jpg",
            },
            {
              name: "Droids",
              target: "Slings & Bumpers",
              detail: "• Start it: Light it with FORCE and shoot the Droids target. • Special rule: Bumpers and slingshots move which shot scores double. • Missions: Rebel Ship (green), Welcome to Tatooine (yellow), Ewok Deity (orange). • Bonus: Find R2-D2. Hit the Droids target to freeze a moving shot, then hit it.",
              img: "assets/sw-droids.jpg",
            },
            {
              name: "Lando",
              target: "Starts At 2×",
              detail: "• Start it: Light it with FORCE and shoot Lando’s shot. • Special rule: Every shot starts at double, but too many bumper hits knock it back down. • Missions: Lando Calrissian (green), The Sellout (yellow), Lando’s Redemption (orange). • Bonus: Rescue Luke, a chain of quick ramp combos.",
              img: "assets/sw-lando.jpg",
            },
          ],
        },
        {
          pageTitle: "More Rebel Missions",
          eyebrow: "Green · Yellow · Orange · Bonus",
          proTip: "Win a hero’s mission, then shoot that hero’s shot again with nothing else running to start their Bonus Mission.",
          key: "missions2",
          kicker: "The Rebels",
          boxes: [
            {
              name: "Han",
              target: "Hurry-Ups",
              detail: "• Special rule: Every shot is a hurry-up. It starts high and counts down until you hit it. • Win it: Four blue shots, then the Luke VUK. • Missions: Han Vs Greedo (green), Where’s Luke (yellow), Frozen in Carbonite (orange). • Bonus: Han & Leia. Alternate left-side and right-side shots, then finish at the center ramp.",
              img: "assets/sw-han.jpg",
            },
            {
              name: "Chewie",
              target: "Sarlacc Spins",
              detail: "• Special rule: Every Sarlacc Pit spin raises the shot value, and the center ramp scores double. • Missions: Dejarik (green), Find C-3PO (yellow), Fix C-3PO (orange). • Bonus: Reunion. Trade shots between the Pit and the center ramp.",
              img: "assets/sw-chewie.jpg",
            },
            {
              name: "Leia",
              target: "Right Ramp 2×",
              detail: "• Special rule: The right ramp scores double. • Missions: Jailbreak (green), Trash Compactor (yellow), Rescuing Han (orange). • Bonus: Speeder Bikes. Countdown shots that turn into a 2-ball multiball.",
              img: "assets/sw-leia.jpg",
            },
            {
              name: "Obi-Wan",
              target: "VUK & Right Orbit",
              detail: "• Special rule: The Luke VUK and right orbit (the loop around the right side) score double when lit blue. • Missions: Ben Meets Luke (green), The Message (yellow), Duel with Darth Vader (orange). • Bonus: Revealing the Truth, a long 28-shot mode with save points along the way.",
              img: "assets/sw-obiwan.jpg",
            },
          ],
        },
        {
          pageTitle: "Super Modes",
          eyebrow: "Two Combos To The Same Hero",
          proTip: "Super Modes have no timer and run alongside everything else, even multiball.",
          key: "superModes",
          intro: "A combo is two shots in a row, fast. Combo into a hero’s flashing yellow name twice on the same ball to start that hero’s Super Mode, then finish the goal below for at least 10 million points.",
          bullets: [
            "Yoda: spin the spinners 100 times.",
            "Luke: hit the FORCE targets 5 times, from left to right.",
            "Droids: hit the Droids target 5 times.",
            "Lando: hit the slingshots (the rubber walls above the flippers) 10 times.",
            "Han: roll through lit inlanes 10 times, switching sides each time.",
            "Chewie: 40 spins in the Sarlacc Pit.",
            "Leia: 10 ramp shots.",
            "Obi-Wan: 10 pop bumper hits.",
          ],
        },
        {
          pageTitle: "Falcon Features",
          eyebrow: "Shoot the Center Ramp · Engines Lit",
          proTip: "Shoot the right ramp, then the center ramp right away, and the Falcon moves forward two steps instead of one.",
          key: "falcon",
          kicker: "The Millennium Falcon",
          boxes: [
            {
              name: "Lightspeed Escape",
              target: "Center Ramp",
              detail: "• What: The first Falcon adventure, leading to Lightspeed Multiball. • Build: Hit lit yellow shots to raise the jackpot. • Start it: Shoot the center ramp before the timer runs out. • Careful: Drain or run out of time and this multiball is gone for the game.",
              img: "assets/sw-falcon.jpg",
            },
            {
              name: "That’s No Moon",
              target: "Sets Of Three",
              detail: "• Goal: Three shots light at a time. Hit them to search for Alderaan. • Tip: The middle shot of each set scores double, and time left over pays a bonus.",
            },
            {
              name: "Dogfight",
              target: "Center ↔ Right Ramp",
              detail: "• Goal: Shoot the center ramp, then the right ramp, back and forth, to shoot down TIE fighters. • Tip: A right ramp right after the center ramp scores double.",
            },
            {
              name: "Never Tell Me The Odds",
              target: "Mini-Wizard",
              detail: "• What: The fourth Falcon adventure, a multiball bonus round through an asteroid field. • Goal: Hit white shots and avoid the red asteroids.",
            },
            {
              name: "Welcome to Cloud City",
              target: "Both Orbits",
              detail: "• Goal: Loop the left and right orbits (the lanes that circle around the top) to build their values. • Finish: Cash both in at the center ramp.",
            },
          ],
        },
        {
          pageTitle: "Jabba Events",
          eyebrow: "Into The Sarlacc Pit",
          proTip: "While the ball spins in the Sarlacc Pit, press the action button to pick which Jabba event starts.",
          key: "jabba",
          kicker: "Jabba’s Palace",
          boxes: [
            {
              name: "Luke’s Gift",
              target: "Sarlacc Pit",
              detail: "• Goal: Follow the flashing shots to sneak the droids into Jabba’s palace. • Timer: Each shot resets a 30-second clock. • Finish: The last shot is always the Sarlacc Pit.",
              img: "assets/sw-jabba.jpg",
            },
            {
              name: "Jabba’s Palace",
              target: "Drop Target",
              detail: "• Goal: Make lit shots to relight the small drop target (Salacious Crumb), then hit it. • Finish: After three hits, the Sarlacc Pit pays 5 times the value.",
              img: "assets/sw-crumb.jpg",
            },
            {
              name: "Rancor Battle",
              target: "Shot Sequence",
              detail: "• Goal: Make the shots in order: Luke VUK, right orbit, right ramp, center ramp twice, Luke VUK, then the Pit. • No timer. • Tip: Making them quickly multiplies the points, up to 3 times.",
            },
            {
              name: "Sarlacc Escape",
              target: "Mini-Wizard",
              detail: "• What: A multiball bonus round. • Unlock it: Play all three other Jabba events. • Goal: Every spin in the Sarlacc Pit scores the jackpot.",
            },
          ],
        },
        {
          pageTitle: "Vader Modes",
          eyebrow: "The Dark Side",
          proTip: "In a Vader scene, the shot that started it pays more each time you go back to it. Patience pays.",
          key: "vader",
          kicker: "Lord Vader",
          boxes: [
            {
              name: "Qualify",
              target: "Return Lanes",
              detail: "• How: Roll through the lanes beside the flippers to light a Vader scene at the left scoop. • When: It only starts when no other mode is running.",
            },
            {
              name: "Pick Your Scene",
              target: "Left Scoop",
              detail: "• How: After the left scoop, several shots light. The one you hit chooses the scene. • Note: Each scene can only be played once per game.",
            },
            {
              name: "Finish At Vader",
              target: "Vader Scoop",
              detail: "• Goal: Every Vader scene ends with a shot to the Vader scoop. • Bonus: Each scene you finish makes the next one worth more.",
              img: "assets/sw-vader.jpg",
            },
            {
              name: "Dark Side Scoring",
              target: "Purple Shot",
              detail: "• What: After you finish any Vader scene, a purple shot moves around the playfield for the rest of that ball. • Payoff: Each hit pays a share of your Vader points. • Bonus: 5 hits light an extra ball.",
            },
            {
              name: "Dark Side Multiball",
              target: "Ten Purple Shots",
              detail: "• Unlock it: Hit 10 purple Dark Side shots. • What: A 3-ball bonus round. The Death Star ramp scores double and relights every shot.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "The Road To Jedi Master",
          proTip: "Each hero Bonus Mission you finish means one fewer hero needed for Not a Jedi Yet and Ewok Encounter.",
          key: "wizards",
          kicker: "The End Game",
          boxes: [
            {
              name: "Not a Jedi Yet",
              target: "4 Characters",
              detail: "• Unlock it: Play a mission for four different heroes. • What: Luke duels Vader in Cloud City. • Goal: Hit lit shots; hitting the same one again raises it from white to blue to red. Once a red shot is made, it’s gone.",
            },
            {
              name: "Ewok Encounter",
              target: "All 8 Characters",
              detail: "• Unlock it: Play a mission for all eight heroes. • What: The battle on Endor in four stages, building to a six-ball multiball.",
            },
            {
              name: "Sarlacc Escape",
              target: "3 Jabba Events",
              detail: "• Unlock it: Play all three Jabba events. • Goal: A multiball where every Sarlacc Pit spin scores the jackpot. Four jackpots light the big finish at the left scoop.",
            },
            {
              name: "Never Tell Me The Odds",
              target: "3 Falcon Features",
              detail: "• Unlock it: Play the first three Falcon adventures. • Goal: A 3-ball asteroid field. The more balls in play, the more every shot pays. Hit white, avoid red, then escape up the center ramp.",
            },
            {
              name: "Dark Side Multiball",
              target: "10 Dark Side Shots",
              detail: "• Unlock it: Hit 10 purple Dark Side shots. • Goal: A 3-ball multiball where every shot pays the Dark Side award. Finish at the left scoop.",
            },
            {
              name: "Jedi Master",
              target: "The Final Wizard",
              detail: "• What: The final wizard mode, the end of the game’s story. • Unlock it: Get through the mini-wizard modes first.",
            },
          ],
        },
        {
          pageTitle: "Other Scoring",
          eyebrow: "Points Are Points",
          proTip: "Put a 2× shot multiplier on the shot you hit best. It stays doubled for the rest of the ball.",
          key: "other",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Ion Cannons",
              target: "Pop Bumpers",
              detail: "• Charge: Hit the pop bumpers (the round mushroom-shaped bumpers). • Use: Pulsing icons appear on the main shots. The next one you hit pays double for the rest of the ball.",
            },
            {
              name: "Rebel Combos",
              target: "Name Inserts",
              detail: "• How: Shoot any shot, then quickly hit a hero’s flashing yellow name. • Payoff: Do it twice for one hero to start their Super Mode.",
            },
            {
              name: "Hyperspace Loops",
              target: "Right Ramp",
              detail: "• Collect: Each right ramp shot is a TIE fighter. • Start it: 5, 15 and 45 fighters start Hyperspace Loops. Shoot the center ramp to build a jackpot, then cash it at the right ramp. • Bonus: 10, 30 and 60 light an extra ball.",
            },
            {
              name: "Stormtrooper Hurry-Up",
              target: "Stormtrooper Target",
              detail: "• Start it: Hit the Stormtrooper target on the far right twice. • Goal: It starts at 10 million and counts down. Hit the target again to collect. • Bonus: Each one adds to your end-of-ball bonus multiplier.",
              img: "assets/sw-stormtrooper.jpg",
            },
            {
              name: "Dark Side Mystery",
              target: "Left Scoop",
              detail: "• How: The lanes beside the flippers light a mystery prize at the left scoop. • Bonus: Two mystery prizes unlock Mynock Multiball on the Premium: pound the lowered center ramp.",
            },
            {
              name: "JEDI Ball Save",
              target: "Spinners",
              detail: "• Charge: Spin the spinners to spell J-E-D-I. • Use: On the Premium, when the ball rolls into an outlane, press the action button. A magnet under the flippers tosses it back into play!  Or maybe it really was the Force?",
              img: "assets/sw-yoda.jpg",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2025",
          proTip: "Play hero missions before multiball. Those heroes’ jackpots then pay 2 to 4 times as much.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Battle of Hoth",
              target: "Droids Target → Luke VUK",
              detail: "Hit the Droids target in front of the AT-AT to light locks, then shoot the Luke VUK. Three locks start it.",
              objective: "Spell A-T-A-T to bring down the walker.",
              jackpots: "Hit any lit shot for a jackpot, then the Droids target for a letter. Spell A-T-A-T and the Luke VUK pays the Super Jackpot.",
              tip: "It’s one of only two multiballs that can run together, with Lightspeed.",
              img: "assets/sw-atat.jpg",
            },
            {
              name: "Death Star",
              target: "Death Star Ramp",
              detail: "Shoot the Death Star ramp to open the lock, then again to lock a ball. Three locks start it.",
              objective: "Score 15 jackpots, then open the Death Star for a 20 million Super Jackpot.",
              jackpots: "Every shot is lit. A shot goes dark after you hit it, until you hit a different one.",
              tip: "Your progress toward the Super carries over if you don’t finish.",
              img: "assets/sw-deathstar.jpg",
            },
            {
              name: "Death Star II",
              target: "Death Star Ramp",
              detail: "Beat the first Death Star and the next locks count toward the second one.",
              objective: "Climb through double and triple jackpots to light a huge Super Jackpot.",
              jackpots: "The Super is at the center ramp. Send two balls up it, one right after the other.",
              tip: "Shots don’t relight here, so spread your shots around.",
              img: "assets/sw-deathstar.jpg",
            },
            {
              name: "Lightspeed",
              target: "Center Ramp",
              detail: "The first Falcon adventure. Build its value, then make the center ramp before time runs out.",
              objective: "Hit three lit shots to light a Super Jackpot on the center ramp.",
              jackpots: "The Super is worth 5 times a jackpot. Keep shooting the center ramp until time runs out.",
              tip: "Start Battle of Hoth too. They’re the only two multiballs that run together.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Spell J-E-D-I early. On the Premium, its magnet save is your best friend on this machine.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Missions First",
              detail: "• Why: Every hero mission you play makes that hero’s jackpots worth more in every multiball, for the rest of the game. • So: Play missions before you start multiballs.",
            },
            {
              name: "Respect Lightspeed",
              detail: "• The rule: Lightspeed Escape is one chance. • Careful: If you drain or run out of time before the center ramp, that multiball is gone for the game.",
            },
            {
              name: "Add-A-Ball",
              detail: "• How: During any multiball, spin the ball around the Sarlacc Pit 10 times. • Then: The action button lights. Press it to add a ball.",
            },
            {
              name: "Spell JEDI",
              detail: "• Charge: Spin the spinners to spell J-E-D-I. • Use: When the ball rolls into an outlane, press the action button and the magnet throws it back.",
            },
            {
              name: "Farm The Start Shot",
              detail: "• The rule: In a Vader scene, the shot that started it pays more every time you return to it. • So: Don’t rush. Go back to that shot.",
            },
            {
              name: "Ion Cannons Early",
              detail: "• How: Hit the pop bumpers to charge the Ion Cannons, then put the 2× multiplier on your favorite shot. • When: Before the big modes start.",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Five big bonus rounds (mini-wizards) stand between you and the final mode, Jedi Master.",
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
          proTip: "Your goal: conquer four cities, travel to Planet X and become King of the Monsters.",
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
          proTip: "Planet X lights once you’ve STARTED all four city jobs. You don’t have to finish them.",
          key: "gameoverview",
          intro: "Designed by Keith Elwin and released in 2021, Godzilla puts you in the monster’s shoes: smash four cities, fight other monsters and stop an alien invasion.",
          bullets: [
            "You play as Godzilla, smashing your way through Tokyo, New York, London and Paris.",
            "Each city has four jobs to start: a monster fight, the power lines, the bridge and the tanks.",
            "Win a city’s monster fight (a Kaiju Battle) to conquer it and keep a bonus for the rest of the game.",
            "Start all four jobs, in any cities, and the scoop lights a trip to Planet X, the aliens’ home world.",
            "Earn helpers called Allies: Rodan doubles your points, Mothra saves a drained ball, Anguirus adds a ball.",
            "Spin the center spinner to charge the Heat Ray, then hold the action button to blast every lit shot.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2021",
          proTip: "Smash the building with ramp and building shots, then shoot it again to start Godzilla Multiball (3 balls at once).",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "City Objectives",
            lead: "Every city has the same four jobs. Starting each one counts toward Planet X. For the monster fight, it has to be a harder Tier 2 battle.",
            rows: [
              {
                label: "RAID · Kaiju Battle",
                target: "The Scoop",
                desc: "A timed monster fight. Shoot a ramp twice to light it, then the scoop (the hole on the right) to start it.",
              },
              {
                label: "POWER · Tesla Strike",
                target: "Powerline Targets",
                desc: "Hit the three power-line targets twice, then the blinking one five times, to start Tesla Strike.",
              },
              {
                label: "BRIDGE · Bridge Attack",
                target: "Captive Ball",
                desc: "Hit 50 switches anywhere to light the captive ball. Four hits there drop the bridge for Bridge Attack.",
              },
              { label: "TANKS · Tank Attack", target: "The Scoop", desc: "Shoot 10 shots marked TANK, then the scoop, to start Tank Attack." },
              { label: "City Select", target: "The Scoop", desc: "After any monster fight, the scoop lets you move on to a new city." },
              {
                label: "Destruction Jackpot",
                target: "The Building",
                desc: "A big bonus. When lit, shoot the building, then shoot the upper loop when the ball drops to the top flipper.",
              },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Multiball means two or more balls in play at once. These are Godzilla’s three big ones.",
            rows: [
              {
                label: "Godzilla Multiball",
                target: "The Building",
                desc: "Knock down the building with ramp and building shots, then shoot the building again.",
              },
              {
                label: "Mechagodzilla Multiball",
                target: "Right Spinner",
                desc: "Spin the right spinner 20 times, hit the 3 blue targets, then shoot the jump ramp.",
              },
              {
                label: "Saucer Attack Multiball",
                target: "Saucer Bumper",
                desc: "Destroy 6 flying saucers by hitting the far-right bumper when it’s lit.",
              },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "A skill shot is a bonus for where your launch lands. On Godzilla you control how hard the ball is launched.",
            rows: [
              {
                label: "Skill Shot",
                target: "Left Spinner Lane",
                desc: "Launch into the left spinner lane for 5 million points and 8 seconds of ball save.",
              },
              {
                label: "Secret Skill",
                target: "Upper Loop",
                desc: "Launch softly to the upper flipper, then flip straight into the upper loop for 4 million.",
              },
              {
                label: "Super Secret",
                target: "Spinner → Scoop",
                desc: "Land the left spinner lane, then shoot straight into the scoop: 10 million, 2 Power-Ups and an Ally.",
              },
              {
                label: "Bumper Skill",
                target: "Short Plunge",
                desc: "A short launch that reaches the bumper scores a little and gives a short ball save.",
              },
              { label: "Inlane Secret", target: "Left Inlane", desc: "A launch that rolls into the left inlane scores 5 million or more." },
            ],
          },
          button: {
            kicker: "Godzilla’s breath attack",
            title: "Heat Ray",
            lead: "Spin the center spinner 60 times to charge it. Then hold the action button (on the front of the machine) to collect every lit shot at once.",
            rows: [
              { label: "Heat Ray", target: "Center Spinner", desc: "The first charge takes 60 spins; the next one takes 120." },
              {
                label: "Super Spinner",
                target: "Center Spinner",
                desc: "Right after a Heat Ray, your next spin of the center spinner pays double or more.",
              },
              {
                label: "Allies",
                target: "The Scoop",
                desc: "When the scoop lights an Ally, tap the right flipper to pick one. Rodan: double points for 60 seconds. Mothra: saves one drained ball. Anguirus: adds a ball in multiball.",
              },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "King of the Monsters",
            body: "The final boss fight. Reach Planet X and play one of the big bonus rounds (Monster Zero or Terror of Mechagodzilla). Then choose it at the 8th or 11th Power-Up and shoot the building.",
            chip: "◆ Planet X · Power-Up 8",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "On Godzilla an extra ball is given right away. You don’t need to shoot anything to collect it.",
            rows: [
              { name: "Two Cities", body: "Win 2 monster fights (Kaiju Battles)." },
              { name: "Saucers", body: "Destroy 3 flying saucers at the far-right bumper." },
              { name: "Jets", body: "Shoot down 10 jets in Jet Fighter Attack." },
              { name: "Rampage", body: "Make 12 shots in your first Monster Rampage." },
              { name: "City Combos", body: "Hit 5 City Combos (set shot sequences in each city)." },
            ],
          },
        },
        {
          pageTitle: "Cities",
          eyebrow: "Conquer Each One",
          proTip: "Win a city’s monster fight to conquer it. Each city you conquer gives a bonus that lasts all game.",
          key: "cities",
          kicker: "City Select",
          boxes: [
            {
              name: "Tokyo",
              target: "+1% Annihilation",
              detail: "• How: Win the Kaiju Battle while you’re in Tokyo. • Reward: For the rest of the game, re-shooting a city job you’ve finished (the Annihilation Bonus) pays a little more.",
              img: "assets/gz-tokyo.jpg",
            },
            {
              name: "New York",
              target: "+2M Saucer Attack",
              detail: "• How: Win the Kaiju Battle in New York. • Reward: Every Saucer Attack at the far-right bumper pays 2 million more.",
              img: "assets/gz-newyork.jpg",
            },
            {
              name: "London",
              target: "+4M Destruction JP",
              detail: "• How: Win the Kaiju Battle in London. • Reward: Every Destruction Jackpot pays 4 million more.",
              img: "assets/gz-london.jpg",
            },
            {
              name: "Paris",
              target: "+500K Loops",
              detail: "• How: Win the Kaiju Battle in Paris. • Reward: Every upper-loop shot pays 500,000 more.",
              img: "assets/gz-paris.jpg",
            },
            {
              name: "Change Cities",
              target: "The Scoop",
              detail: "• When: After any Kaiju Battle, the scoop on the right lights City Select. • Why move: A new city means four new jobs to start. • Bonus: Conquer 2 cities for an extra ball, all 4 for a much bigger Destruction Jackpot.",
              img: "assets/gz-cityselect.jpg",
            },
          ],
        },
        {
          pageTitle: "Kaiju Battles",
          eyebrow: "RAID · Lit At The Scoop",
          proTip: "Get halfway through any monster fight and the scoop lights an Ally, a helper you can pick.",
          key: "kaiju",
          kicker: "60 Seconds Each",
          boxes: [
            {
              name: "Ebirah",
              target: "All 3 Spinners",
              detail: "• Goal: Spin all three spinners: 15 spins on each side one and 40 on the center one. • Finish: Shoot the pop bumper for 25 million.",
              img: "assets/gz-ebirah.jpg",
            },
            {
              name: "Titanosaurus",
              target: "5 Targets In Order",
              detail: "• Goal: Hit five targets in order as they light: the three power-line targets, the Maser Cannon target, then the captive ball. • Payoff: Each hit is worth more than the last.",
              img: "assets/gz-titanosaurus.jpg",
            },
            {
              name: "Gigan",
              target: "Ramps",
              detail: "• Goal: Make 8 ramp shots. • Tip: Left ramp then right ramp (or the reverse) in a row counts double.",
              img: "assets/gz-gigan.jpg",
            },
            {
              name: "Megalon",
              target: "Roving Purple Shot",
              detail: "• Goal: Hit the flashing purple shot 7 times. • Watch out: Miss it and Megalon hides. Shoot either ramp to bring him back.",
              img: "assets/gz-megalon.jpg",
            },
            {
              name: "Tier 2 · Ghidorah Battles",
              target: "Change Cities First",
              detail: "• What: Harder 75-second fights against King Ghidorah. • Unlock: Move to a new city and get halfway through its first battle. • Choice: Midway you can Fight on for more points or Flee and cash out at the scoop.",
            },
            {
              name: "Tier 2 · vs Megalon & Gigan",
              target: "3-Ball Multiball",
              detail: "• What: A harder fight played as a 3-ball multiball. • Goal: Two shots light at a time. Hit them for jackpots, then the right spinner for a bigger one.",
            },
          ],
        },
        {
          pageTitle: "Objectives & Power-Ups",
          eyebrow: "POWER · BRIDGE · TANKS",
          proTip: "Power-Ups are rewards you cash in at the scoop. The higher ones open up after you score a Super Jackpot in a multiball.",
          key: "objectivesPowerUps",
          kicker: "Every City",
          boxes: [
            {
              name: "Tesla Strike",
              target: "Center Spinner",
              detail: "• Start: Complete the power-line targets (see The Rundown). • Goal: Spin the center spinner to build a value, then collect it at a blue-lit shot. • Win: Collect it five times. There’s no timer.",
              img: "assets/gz-tesla.jpg",
            },
            {
              name: "Bridge Attack Multiball",
              target: "Right Ramp",
              detail: "• What: A 2-ball multiball. • Goal: Ramp shots score jackpots. • Big finish: After a few jackpots, a short round starts where right-ramp shots pay 6 times as much and add balls.",
              img: "assets/gz-bridge.jpg",
            },
            {
              name: "Tank Attack Multiball",
              target: "The Scoop",
              detail: "• What: A 2-ball multiball. • Goal: Tanks roll toward Godzilla every few seconds. Shoot the lit TANK shots before they get through. • Payoff: Destroy enough tanks to light a Super Jackpot.",
            },
            {
              name: "Godzilla Power-Ups",
              target: "The Scoop",
              detail: "• Earn: Almost everything you do adds arrows to the Power-Up meter. • Cash in: When the scoop glows green, shoot it and pick a reward with the flippers. • Later ones: Open the bonus rounds and King of the Monsters.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "Earned, Not Given",
          proTip: "Mini-wizard modes are big bonus rounds you unlock by finishing goals. Each one leads toward the final boss.",
          key: "miniwizards",
          kicker: "Big Bonus Rounds",
          boxes: [
            {
              name: "Monster Zero",
              target: "The Building",
              detail: "• What: One of Godzilla’s big bonus rounds. • Unlock it: Score the Super Jackpot (the biggest single shot) in Godzilla Multiball. • Start it: When the scoop offers a Power-Up, choose Monster Zero. It shows up as the 4th or 8th Power-Up. • Part 1: Shoot green-arrow shots to open a lock at the building, then shoot the ball in. Do it up to 3 times. • Part 2: The locked balls all come out at once. Hit 10 jackpots to light the Super Jackpot.",
            },
            {
              name: "Terror of Mechagodzilla",
              target: "The Building",
              detail: "• What: A bonus round against Mechagodzilla played on a set number of flips instead of a timer. • Unlock it: Score the Super Jackpot in Mechagodzilla Multiball. • Start it: Choose it at the 4th or 8th Power-Up, then shoot the building. • Play: Four stages: targets, spinners, ramps, then everything at once.",
            },
            {
              name: "Planet X Multiball",
              target: "City Select",
              detail: "• What: The trip to the aliens’ home world, a multiball with four waves of shots. • Unlock it: Start all four city jobs: a Tier 2 battle, Tesla Strike, Bridge Attack and Tank Attack. • Start it: Choose Planet X at the scoop. • Finish: One last scoop shot worth 175 million or more.",
            },
            {
              name: "King of the Monsters",
              target: "The Building",
              detail: "• What: The final boss. • Part 1: Fight all four first-round monsters at once, on a timer, to build up a prize. • Part 2: A 4-ball multiball against King Ghidorah. The more balls you keep alive, the bigger the prize, up to 4 times.",
            },
            {
              name: "Monster Island Madness",
              target: "6-Ball Multiball",
              detail: "• What: A secret mode for the very best players: 6 balls for 75 seconds. • Unlock it: Win Planet X’s Victory Challenge, then beat King Ghidorah. • Then: Your game ends.",
            },
          ],
        },
        {
          pageTitle: "Other Scoring",
          eyebrow: "Points Between The Battles",
          proTip: "On your last ball only, the right outlane lights Oxygen Destroyer: one chance to save a drained ball.",
          key: "otherScoring",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Destruction Jackpot",
              target: "The Building",
              detail: "• What: A big bonus that relights many ways: city jobs, saucers, loops and more. • Collect it: When lit, shoot the building. A magnet catches the ball and drops it to the upper flipper. Then shoot the upper loop.",
            },
            {
              name: "Monster Rampage",
              target: "Left Spinner",
              detail: "• Start: Spell R-A-M-P-A-G-E by shooting the left spinner when it’s lit. • Goal: One shot is lit at a time and it moves every 15 seconds. Keep hitting it. • Bonus: 12 shots earns an extra ball.",
            },
            {
              name: "Jet Fighter Attack",
              target: "Inlanes",
              detail: "• Start: Roll through the lit inlanes (the lanes that lead down to the flippers) six times. • Goal: Shoot the moving red arrows to shoot down jets. • Bonus: 5 jets light an Ally, 10 earn an extra ball.",
            },
            {
              name: "Saucer Attack",
              target: "Saucer Bumper",
              detail: "• How: Hit the far-right bumper when it’s lit to destroy a saucer. • Bonus: 3 saucers earn an extra ball. 6 start Saucer Attack Multiball.",
              img: "assets/gz-saucer.jpg",
            },
            {
              name: "Oxygen Destroyer",
              target: "Right Outlane",
              detail: "• When: Last ball only. If the ball drains down the right outlane, a new ball is served. • Save it: Shoot that ball all the way through the building within 12 seconds. • Once per game.",
              img: "assets/gz-oxygen.jpg",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2021",
          proTip: "Rodan doubles your points for 60 seconds. Pick him right before Godzilla Multiball to double the jackpots.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Godzilla Multiball",
              target: "The Building",
              detail: "Knock down the building with ramp and building shots, then shoot the building again.",
              objective: "3 balls. Every lit shot is a jackpot, and each shot pays more every time you hit it.",
              jackpots: "After 6 jackpots, the building lights the Super Jackpot, worth all your jackpots added together.",
              tip: "Hit three green targets, then the right spinner, to add another ball.",
              img: "assets/gz-building.jpg",
            },
            {
              name: "Mechagodzilla Multiball",
              target: "Right Spinner",
              detail: "Spin the right spinner 20 times, hit the 3 blue targets, then shoot the jump ramp.",
              objective: "Jackpots switch back and forth between the ramps or building and the blue target bank. Each pair pays more.",
              jackpots: "After 6 jackpots, spin the spinners for 20 seconds to build the Super Jackpot, then collect it.",
              tip: "Collect the Super at the far-right lane (the tail whip) for triple value.",
              img: "assets/gz-mecha.jpg",
            },
            {
              name: "Saucer Attack Multiball",
              target: "Saucer Bumper",
              detail: "Destroy 6 saucers at the far-right bumper.",
              objective: "Hit the white-lit shots, then the Maser Cannon target to lock on, then the bumper.",
              jackpots: "Every saucer you destroy pays a big jackpot and adds a ball.",
              tip: "You only get this once per game, so make it count.",
              img: "assets/gz-saucer.jpg",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Score the Super Jackpot in both Godzilla and Mechagodzilla Multiball. That opens the bonus rounds.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Start, Don’t Finish",
              detail: "• The rule: Planet X only needs you to START the four city jobs. • So: Start each one and move on. You don’t have to finish them.",
            },
            {
              name: "Battle, Then Multiball",
              detail: "• The rule: A monster fight can’t start during multiball, but one that’s already running carries into it. • So: Start the Kaiju Battle first, then the multiball. The extra balls make the fight easier.",
            },
            {
              name: "Rodan First",
              detail: "• What: Rodan is an Ally who doubles your points for 60 seconds. • When: Pick him right before you start Godzilla Multiball, so every jackpot counts double.",
            },
            {
              name: "Heat Ray",
              detail: "• Charge: Spin the center spinner 60 times. • Use: Wait until lots of shots are lit, then hold the action button to collect them all at once.",
            },
            {
              name: "Win First Try",
              detail: "• Why: Winning a Kaiju Battle on your first try pays a big time bonus. • Careful: On a second try that bonus is only a tenth as big.",
            },
            {
              name: "Pick Mothra",
              detail: "• How: When an Ally is lit at the scoop, tap the right flipper until Mothra shows. • Why: She saves your ball once if it drains down the left outlane.",
              img: "assets/gz-mothra.jpg",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "King of the Monsters needs three things: Planet X, one bonus round (Monster Zero or Terror) and the 8th or 11th Power-Up.",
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
      proTip: "Learn the action button (on the front of the machine). Blue fires a Smart Missile, pink turns on 007 Scoring, green steals a ball.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2022",
          proTip: "Six Sean Connery films, each with four modes to play: a Villain, a Henchman, a SPECTRE Weapon and a Q Branch gadget.",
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
          proTip: "A Smart Missile collects a lit shot for you. The game always picks the hardest one.",
          key: "gameoverview",
          intro: "Designed by George Gomez (Stern, 2022), James Bond 007 sends you on six missions from the Sean Connery films. In each one you take on a villain and his henchmen, with help from Q’s gadgets.",
          bullets: [
            "There are six films. Each has four modes (timed challenges) to play: a Villain, a Henchman, a SPECTRE Weapon and a Q Branch gadget.",
            "Play all four modes from a film to finish it. You can play the films in any order.",
            "Collect each film’s Bond Woman at the upper loop. Each one makes 007 Scoring worth more.",
            "Lock three balls in the rocket in the middle to start Bird One, the main multiball (several balls at once).",
            "Start a Villain or Henchman mode first, then a multiball, so both score at once.",
            "The action button changes color: blue fires a Smart Missile, pink starts 007 Scoring, green steals a locked ball.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2022",
          proTip: "Each film has four modes. Play all four to finish the film and add 25 million to your end-of-ball bonus.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Each film has four kinds of modes. Rolling through all the MI6 lanes at the top raises your end-of-ball bonus multiplier, up to 5 times.",
            rows: [
              { label: "Villains", target: "Right Ramp", desc: "Shoot the right ramp to start a timed battle with the film’s main villain." },
              { label: "Henchmen", target: "Side Ramp", desc: "Shoot the side ramp to start a timed battle with one of the villain’s henchmen." },
              {
                label: "SPECTRE Weapon",
                target: "Goldfinger Target",
                desc: "Hit the targets behind the rocket to spell SPECTRE, then race a countdown to stop the weapon.",
              },
              {
                label: "Q Branch",
                target: "DB5 Eject",
                desc: "Build it up with bumpers, spinner and rocket hits, then shoot the hole under the car (the DB5) to use Q’s gadget.",
              },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Multiball means several balls at once. Start a Villain or Henchman battle first, then a multiball on top.",
            rows: [
              {
                label: "Bird One",
                target: "The Rocket",
                desc: "Knock down the rocket’s targets to open the lock, then lock three balls in the rocket.",
              },
              {
                label: "Jetpack Multiball",
                target: "Left Ramp",
                desc: "Shoot the left hole (the left eject) to light it, then the left ramp to start.",
              },
              {
                label: "Bond, James Bond Multiball",
                target: "Left Eject or Right Ramp",
                desc: "Unlocks after you battle one Villain and one Henchman and play both Bird One and Jetpack.",
              },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "A skill shot is a bonus for your first shot after launching. Each one you make is worth more next time.",
            rows: [
              {
                label: "Target Skills",
                target: "Full Plunge",
                desc: "Hold the left flipper, launch hard, then hit the target the game names: 2.5 million and a Smart Missile.",
              },
              { label: "Licensed To Kill", target: "Left Eject", desc: "Launch the ball into the left hole for the same prize." },
              { label: "Commander Bond", target: "Left Ramp", desc: "A medium launch that reaches the left ramp: 1.25 million or more." },
              {
                label: "Classified / MI6",
                target: "Flashing Lane",
                desc: "Launch into the flashing top lane for points and a higher bonus multiplier.",
              },
              {
                label: "MXV Super Skill",
                target: "Orbit → Loop → Side Ramp",
                desc: "Launch hard, then shoot the right orbit, upper loop and side ramp in a row for two Smart Missiles.",
              },
            ],
          },
          button: {
            kicker: "Your secret weapon",
            title: "Action Button",
            lead: "The action button is on the front of the machine. Its color tells you what it will do.",
            rows: [
              {
                label: "Smart Missiles",
                target: "Fires Lit Shot",
                desc: "Blue: collects the hardest lit shot for you. You start with one and can hold up to four.",
              },
              {
                label: "007 Scoring",
                target: "Up To 7×",
                desc: "Pink: turns on 007 Scoring. Every Bond Woman you’ve collected multiplies your points, up to 7 times.",
              },
              { label: "Swipe-a-Ball", target: "Premium", desc: "Green (Premium only): pulls a locked ball into play, once per multiball." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "OHMSS → MI6 Multiball",
            body: "Finish all six of one kind of mode (say, all six Villains) to unlock a bonus round called a mini-wizard. Play all four of those to reach On Her Majesty’s Secret Service, then MI6 Multiball, the final mode.",
            chip: "◆ Four mini-wizards",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Every mode you play counts toward the extra balls at 3, 6, 12 and 18 modes, gadgets and weapons included.",
            rows: [
              { name: "Upper Loop", body: "Shoot the upper loop 5 times." },
              { name: "Mode Count", body: "Play 3, 6, 12 and 18 modes." },
              { name: "Bond… James Bond", body: "Finish Bond, James Bond Multiball." },
              { name: "Mystery", body: "Sometimes a mystery prize." },
              { name: "Collect It", body: "Once it’s lit, shoot the left hole (the left eject)." },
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
              detail: "• The story: Bond finds a scientist sabotaging American rocket launches from a hidden island off Jamaica. • In the game: Bumper and right-orbit shots are key here.",
              img: "assets/bond-movie-drno.jpg",
            },
            {
              name: "From Russia With Love",
              target: "1963",
              detail: "• The story: SPECTRE lures Bond into a trap with a Soviet code machine and a deadly assassin on the Orient Express. • In the game: The right orbit and its combos matter most.",
              img: "assets/bond-movie-fromrussia.jpg",
            },
            {
              name: "Goldfinger",
              target: "1964",
              detail: "• The story: Gold smuggler Auric Goldfinger plots to poison the gold at Fort Knox. Pussy Galore helps Bond stop him. • In the game: The Goldfinger target is your friend.",
              img: "assets/bond-movie-goldfinger.jpg",
            },
            {
              name: "Thunderball",
              target: "1965",
              detail: "• The story: SPECTRE agent Largo steals two atomic bombs. Bond tracks them to the Bahamas for an underwater battle. • In the game: Lots of left and right ramp shots.",
              img: "assets/bond-movie-thunderball.jpg",
            },
            {
              name: "You Only Live Twice",
              target: "1967",
              detail: "• The story: Bond fakes his death and goes to Japan, finding SPECTRE chief Blofeld inside a hollow volcano. • In the game: Hit the rocket in the middle.",
              img: "assets/bond-movie-yolt.jpg",
            },
            {
              name: "Diamonds Are Forever",
              target: "1971",
              detail: "• The story: Bond follows a diamond-smuggling trail to Blofeld, who is building a laser weapon in space. • In the game: Spinner and left-hole shots.",
              img: "assets/bond-movie-diamonds.jpg",
            },
          ],
        },
        {
          pageTitle: "The Villains",
          eyebrow: "One Of The Four Mode Types",
          proTip: "Beat a Villain and you earn an extra Smart Missile plus more end-of-ball bonus.",
          key: "villains",
          kicker: "Beat The Boss",
          chipByFilm: true,
          boxes: [
            {
              name: "Dr. No",
              target: "Dr. No",
              detail: "• Start: Shoot the right ramp. • Goal: Build points at the bumpers or right orbit, then cash them in at the Dragon Tank target. • To win: 10 good shots in 75 seconds.",
              img: "assets/bond-new-drno.jpg",
            },
            {
              name: "Rosa Klebb",
              target: "From Russia With Love",
              detail: "• Start: Shoot the right ramp. • Goal: Hit all nine main shots, then the left hole and the DB5 hole. • Time: 70 seconds.",
              img: "assets/bond-new-klebb.jpg",
            },
            {
              name: "Auric Goldfinger",
              target: "Goldfinger",
              detail: "• Start: Shoot the right ramp. • Goal: Hit the Goldfinger target to relight shots. After 7 shots, shoot the DB5 hole to escape. • Time: 60 seconds.",
              img: "assets/bond-new-goldfinger.jpg",
            },
            {
              name: "Emilio Largo",
              target: "Thunderball",
              detail: "• Start: Shoot the right ramp. • Goal: Shoot the left hole, side ramp or right ramp. Ramp shots make the next left-hole shot worth double. • To win: 10 shots in 70 seconds.",
              img: "assets/bond-new-largo.jpg",
            },
            {
              name: "Blofeld",
              target: "You Only Live Twice",
              detail: "• Start: Shoot the right ramp. • Goal: Nine shots to the rocket or its drop targets in 40 seconds. • Note: Bird One can’t move forward while this runs.",
              img: "assets/bond-new-blofeld.jpg",
            },
            {
              name: "Mr. Henderson",
              target: "Diamonds Are Forever",
              detail: "• Start: Shoot the right ramp. • Goal: Aim the satellite with shots to the left hole, center loop and right ramp. • To win: 9 shots in 70 seconds.",
              img: "assets/bond-new-henderson.jpg",
            },
          ],
        },
        {
          pageTitle: "The Henchmen",
          eyebrow: "Start At The Side Ramp",
          proTip: "Henchmen start at the side ramp. Villains start at the right ramp.",
          key: "henchmen",
          kicker: "Take Out The Muscle",
          chipByFilm: true,
          boxes: [
            {
              name: "Professor Dent",
              target: "Dr. No",
              detail: "• Start: Shoot the side ramp. • Goal: A yellow shot moves around. Hit the Dragon Tank target to freeze it, then hit it. • To win: 10 yellow shots in 40 seconds.",
              img: "assets/bond-new-dent.jpg",
            },
            {
              name: "Red Grant",
              target: "From Russia With Love",
              detail: "• Start: Shoot the side ramp. • Goal: Shoot the right orbit to light combo shots across the right side. • To win: 10 red shots in 70 seconds.",
              img: "assets/bond-new-grant.jpg",
            },
            {
              name: "Oddjob",
              target: "Goldfinger",
              detail: "• Start: Shoot the side ramp. • Goal: Hit the left ramp, side ramp, right orbit and right ramp, then the rocket lane for 9 million. • Time: 60 seconds.",
              img: "assets/bond-new-oddjob.jpg",
            },
            {
              name: "Fiona Volpe",
              target: "Thunderball",
              detail: "• Start: Shoot the side ramp. • Goal: Chase her down with shots in order: left ramp, right ramp, left ramp, right orbit, side ramp, left ramp, DB5 hole. • Time: 70 seconds.",
              img: "assets/bond-new-volpe.jpg",
            },
            {
              name: "Mr. Osato",
              target: "You Only Live Twice",
              detail: "• Start: Shoot the side ramp. • Goal: Escape Osato with six shots to the left hole or the DB5 hole. • Time: 70 seconds.",
              img: "assets/bond-new-osato.jpg",
            },
            {
              name: "Mr. Wint & Mr. Kidd",
              target: "Diamonds Are Forever",
              detail: "• Start: Shoot the side ramp. • Goal: Left ramp, then the center lane. Do it three times. • Time: 70 seconds.",
              img: "assets/bond-new-wintkidd.jpg",
            },
          ],
        },
        {
          pageTitle: "SPECTRE Weapons",
          eyebrow: "Spell SPECTRE Behind The Rocket",
          proTip: "Beat a SPECTRE countdown and you keep a bonus for the rest of the game. Countdowns can’t run during multiball.",
          key: "spectre",
          kicker: "Beat The Countdown",
          chipByFilm: true,
          boxes: [
            {
              name: "Troublesome Tarantulas",
              target: "Dr. No",
              detail: "• Goal: A 10 million countdown. Hit the lit shot before it runs out. • Your reward: Every mode timer gets 17 more seconds for the rest of the game.",
              img: "assets/bond-new-w-tarantula.png",
            },
            {
              name: "Deadly Dagger",
              target: "From Russia With Love",
              detail: "• Goal: A 10 million countdown. • Your reward: Ball saves (free do-overs after a drain) last 7 seconds longer.",
              img: "assets/bond-new-w-dagger.png",
            },
            {
              name: "Death By Derby",
              target: "Goldfinger",
              detail: "• Goal: A 10 million countdown. • Your reward: Better prizes from the High Stakes awards.",
              img: "assets/bond-new-w-derby.png",
            },
            {
              name: "Swimming With Sharks",
              target: "Thunderball",
              detail: "• Goal: Four countdowns in a row, each worth 10 million more. • Your reward: Two Smart Missiles now, and two more every ball.",
              img: "assets/bond-new-w-sharks.png",
            },
            {
              name: "Outer Space Hijack",
              target: "You Only Live Twice",
              detail: "• Goal: Six shots to the rocket. • Your reward: An extra ball added to a later multiball.",
              img: "assets/bond-new-w-hijack.png",
            },
            {
              name: "Bath-O-Sub Bash",
              target: "Diamonds Are Forever",
              detail: "• Goal: Four countdowns in a row. • Your reward: Super modes last the whole ball.",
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
              detail: "• Light her: Hit the pop bumpers 25 times. • Collect her: Shoot the upper loop. • Reward: 007 Scoring gets one step stronger.",
              img: "assets/bond-girl-honey.jpg",
              vid: "assets/bond-girl-honey.mp4",
            },
            {
              name: "Tatiana Romanova",
              target: "From Russia With Love",
              detail: "• Light her: Make 3 right orbit shots. • Collect her: Shoot the upper loop. • Reward: 007 Scoring gets one step stronger.",
              img: "assets/bond-girl-tatiana.jpg",
              vid: "assets/bond-girl-tatiana.mp4",
            },
            {
              name: "Pussy Galore",
              target: "Goldfinger",
              detail: "• Light her: Make 4 shots into the DB5 hole. • Collect her: Shoot the upper loop. • Reward: 007 Scoring gets one step stronger.",
              img: "assets/bond-girl-galore.jpg",
              vid: "assets/bond-girl-galore.mp4",
            },
            {
              name: "Domino Derval",
              target: "Thunderball",
              detail: "• Light her: Make 4 shots into the left hole. • Collect her: Shoot the upper loop. • Reward: 007 Scoring gets one step stronger.",
              img: "assets/bond-girl-domino.jpg",
              vid: "assets/bond-girl-domino.mp4",
            },
            {
              name: "Kissy Suzuki",
              target: "You Only Live Twice",
              detail: "• Light her: Hit the rocket 10 times. Hard shots count for more. • Collect her: Shoot the upper loop.",
              img: "assets/bond-girl-kissy.jpg",
              vid: "assets/bond-girl-kissy.mp4",
            },
            {
              name: "Tiffany Case",
              target: "Diamonds Are Forever",
              detail: "• Light her: Spin the spinner 200 times. • Collect her: Shoot the upper loop.",
              img: "assets/bond-girl-tiffany.jpg",
              vid: "assets/bond-girl-tiffany.mp4",
            },
          ],
        },
        {
          pageTitle: "Q-Branch Toys",
          eyebrow: "Light Them, Then Cash In",
          proTip: "Hit the bumpers, spinner and rocket enough to light Q’s gadget at the DB5 hole. Only the 2-ball gadget modes block other modes.",
          key: "qbranch",
          kicker: "Spend The Gadgets",
          chipByFilm: true,
          boxes: [
            {
              name: "Radioactive Reconnaissance",
              target: "Dr. No",
              detail: "• Light it: Pop bumper hits. • Play: 40 seconds where every shot pays 3 million. One random shot hides 35 million.",
            },
            {
              name: "Attaché Case",
              target: "From Russia With Love",
              detail: "• Light it: Six right orbit shots. • Play: Open the case’s five gadgets for 2 to 6 million each, then a 2-ball multiball starts.",
            },
            {
              name: "DB5",
              target: "Goldfinger",
              detail: "• Light it: Three shots into the DB5 hole. • Play: Six shots show off the car, then a 2-ball multiball with 3 million jackpots.",
              img: "assets/bond-photo-db5.jpg",
            },
            {
              name: "Power Pack",
              target: "Thunderball",
              detail: "• Light it: Three shots into the left hole. • Play: Six shots with the underwater jetpack, then a 2-ball multiball.",
              img: "assets/bond-photo-powerpack.jpg",
            },
            {
              name: "Little Nellie",
              target: "You Only Live Twice",
              detail: "• Light it: Hit the rocket 20 times. • Play: Five right ramp shots start a 2-ball multiball with the mini helicopter.",
            },
            {
              name: "Q’s Ring",
              target: "Diamonds Are Forever",
              detail: "• Light it: Spin the spinner 400 times. • Play: Nine flashing blue shots for 1 million each, and 2 million for the last.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2022",
          proTip: "Start a Villain or Henchman mode, then a multiball on top, so both score at once. Blofeld’s mode blocks Bird One.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Bird One",
              target: "Rocket Dropdowns, Center Lock",
              detail: "Knock down the drop targets on the rocket to open the lock, then lock three balls in the rocket from the center loop.",
              objective: "The game’s main multiball: three balls attacking the rocket.",
              jackpots: "Lit shots are jackpots worth 1 million and up. Then blast the rocket for a Super Jackpot worth up to 300 million.",
              tip: "Hit the two upper-flipper shots right away. Three double jackpots make the multiball last longer.",
              img: "assets/bond-photo-rocket.jpg",
            },
            {
              name: "Jetpack",
              target: "Left Eject → Left Ramp",
              detail: "Shoot the left hole to light it, then shoot the left ramp to start.",
              objective: "A value counts down from 3 million. Shoot the center lane to lock it in as your jackpot.",
              jackpots: "Five jackpots, then the left ramp for a double. On the Premium, the jetpack carries the ball up. Shoot the Dragon Tank under it for the Super.",
              tip: "Weak on its own. Start a Villain or Henchman mode first.",
              img: "assets/bond-photo-dragontank.jpg",
            },
            {
              name: "Bond, James Bond",
              target: "Left Eject or Right Ramp",
              detail: "Unlocks after you battle a Villain and a Henchman and play Bird One and Jetpack. Once per game.",
              objective: "2 balls with 70 seconds of free ball saves. Make 10 lit shots.",
              jackpots: "Jackpots are 2.5 million. The side ramp Super Jackpot is worth up to 100 million plus an extra ball.",
              tip: "Every shot plays a different actor saying the famous line.",
              img: "assets/bond-photo-bond.jpg",
            },
          ],
        },
        {
          pageTitle: "Mini-Wizards",
          eyebrow: "Complete Six Of One Mode Type",
          proTip: "Start On Her Majesty’s Secret Service from the side ramp instead of the right ramp and you get 100 flips instead of 50.",
          key: "miniWizards",
          kicker: "Big Bonus Rounds",
          boxes: [
            {
              name: "Chaos at Crab Key",
              target: "Dr. No",
              detail: "• Unlock it: Play all six of one mode type (say, all six Villains). • Play: A 3-ball multiball where the flippers are reversed. The left button works the right flipper.",
            },
            {
              name: "Ahoy, Mr. Bond",
              target: "From Russia With Love",
              detail: "• Unlock it: Finish all six of another mode type. • Play: One ball. Make eight red-lit shots.",
            },
            {
              name: "Goldfinger’s Jackpot",
              target: "Goldfinger",
              detail: "• Unlock it: Finish all six of another mode type. • Play: Defuse a bomb with one ball in 90 seconds.",
            },
            {
              name: "Duel on the Disco Volante",
              target: "Thunderball",
              detail: "• Unlock it: Finish all six of the last mode type. • Play: Starts with one ball. Lock balls in the holes to turn it into a multiball.",
            },
            {
              name: "On Her Majesty’s Secret Service",
              target: "Final Wizard",
              detail: "• Unlock it: Beat all four bonus rounds above. • Start it: Shoot the right ramp (50 flips) or the side ramp (100 flips). • Play: Six film stages on a set number of flips, then MI6 Multiball, the final mode.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Collect Bond Women, then press the pink action button for 007 Scoring. It’s best during a Villain or Henchman mode, even better with a multiball too.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Undercover Skill Shot",
              detail: "• How: Hold the left flipper and launch the ball hard. • Then: Hit the right ramp within 5 switches for 2.5 million and a Smart Missile.",
            },
            {
              name: "Play A Whole Film",
              detail: "• Why: Play all four modes from one film and that film’s Bond Woman stays lit, even after you lose the ball.",
            },
            {
              name: "Stack Bird One",
              detail: "• How: Start a Villain or Henchman mode first. • Then: Start Bird One on top, so the battle and the multiball both score.",
              img: "assets/bond-photo-rocket.jpg",
            },
            {
              name: "Save Jetpack",
              detail: "• Why: Jetpack Multiball doesn’t score much on its own. • So: Always start a Villain or Henchman mode before it.",
            },
            {
              name: "MXV Skill Shot",
              detail: "• How: Launch the ball hard. • Then: Shoot the right orbit, the upper loop and the side ramp in a row for 2 Smart Missiles.",
            },
            {
              name: "Dragon Tank Save",
              detail: "• How: Hit the Dragon Tank target 5 times. • Reward: One of the outlanes lights to save your ball if it drains there.",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "To reach the final mode, MI6 Multiball, you have to finish all six film stages. Yeah, right.",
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
      proTip: "Spell BOOM, then press the action button on the front of the machine. It collects the best lit shot for you (except the scoop).",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2018",
          proTip: "Fight villains at the scoop, time-travel through the chimichanga truck, then face Mr. Sinister at the end.",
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
          proTip: "Battles start at the scoop and Quests at the right orbit. Ninja Multiball can run at the same time as either one.",
          key: "gameoverview",
          intro: "Deadpool (Stern, 2018, designed by George Gomez) is styled like an old video game. Deadpool fights villains, travels back in time for treasure, and stumbles into Mr. Sinister’s evil plan. Expect plenty of jokes and an original soundtrack.",
          bullets: [
            "Hit the D-E-A-D targets, then the scoop (the hole that grabs the ball), to start a Battle against a villain.",
            "Beat all three villains (Juggernaut, Mystique and Sabretooth) to start Sauron Multiball (several balls at once).",
            "Shoot the right orbit (the lane around the right side) to drive the chimichanga truck toward a Quest.",
            "Team-Ups bring an X-Men hero into your next Battle to help you win it.",
            "Spell B-O-O-M in the lanes beside the flippers, then press the action button to collect the best shot.",
            "Mr. Sinister waits at the end. Beat his three challenges to reach the Final Battle.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2018",
          proTip: "Deadpool has three main multiballs: Ninja, Disco and Mechsuit. Win all three Battles for a fourth, Sauron.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Battles are fights against villains. Start one at the scoop, hit the flashing shots to wear the villain down, then finish them at the scoop.",
            rows: [
              {
                label: "Battles",
                target: "The Scoop",
                desc: "Hit all four D-E-A-D targets, then the scoop. Pick Juggernaut, Mystique or Sabretooth.",
              },
              {
                label: "Quests",
                target: "Right Orbit → Scoop",
                desc: "Shoot the right orbit to drive the truck, hit the orange chimichanga shots, then the scoop.",
              },
              {
                label: "Team-Ups",
                target: "Two Shots Each",
                desc: "With nothing else running, make a hero’s two shots. They’ll join your next Battle.",
              },
              {
                label: "Lil’ Deadpool",
                target: "OOF Drops",
                desc: "Knock down the three O-O-F drop targets, then hit the Lil’ Deadpool target behind them twice.",
              },
              {
                label: "Playfield X",
                target: "SNIKT → Right Ramp",
                desc: "Bounce the ball off the SNIKT target and into the right ramp to multiply all your points, up to 5 times.",
              },
              { label: "Katanarama Time", target: "Both Ramps", desc: "Light three diamonds on each ramp for 30 seconds of big-value shots." },
            ],
            img: "assets/dp-villains.jpg",
            vid: "assets/dp-villains.mp4",
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Multiball means several balls at once. Deadpool has four.",
            rows: [
              {
                label: "Ninja Multiball",
                target: "Right Ramp",
                desc: "Hit the P-O-O-L targets to light the lock, then lock three balls at the right ramp.",
              },
              { label: "Disco Multiball", target: "Left Spinner", desc: "Spin the left spinner 60 times." },
              {
                label: "Mechsuit Multiball",
                target: "Weapons → Scoop",
                desc: "Shoot white-lit shots to collect 45 weapons, then shoot the scoop with nothing else running.",
              },
              { label: "Sauron Multiball", target: "Win 3 Battles", desc: "Beat Juggernaut, Mystique and Sabretooth." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "A skill shot is a bonus for your first shot after launching. Hold the left flipper while you launch for the bigger ones.",
            rows: [
              { label: "Lane Skill", target: "Flashing BAM! Lane", desc: "Launch into the lit top lane for 2.5 million." },
              { label: "Super Skill", target: "Right Ramp", desc: "Hold the left flipper, launch, then shoot the right ramp for 5 million." },
              {
                label: "MXV Skill",
                target: "Orbit → Right Ramp",
                desc: "Right orbit, then the right ramp, for 12.5 million and Ninjapocalypse (free Ninja Stars).",
              },
              {
                label: "Super Secret",
                target: "SNIKT → Right Ramp",
                desc: "SNIKT target into the right ramp for 15 million and a short-time points multiplier.",
              },
            ],
          },
          button: {
            kicker: "Spell BOOM",
            title: "The BOOM Button",
            lead: "Spell B-O-O-M in the lanes beside the flippers. Then the action button collects the best lit shot on the field, except the scoop.",
            rows: [
              { label: "Boom", target: "Highest Shot", desc: "Press it to collect the best lit shot right away." },
              {
                label: "Super Boom",
                target: "Everything",
                desc: "Save up four BOOMs without using them, then press it to collect every lit shot at once.",
              },
            ],
            img: "assets/dp-boom.jpg",
            vid: "assets/dp-boom.mp4",
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "The Final Battle",
            body: "The last fight, against Mr. Sinister. First beat Megakrakolodonus Rex and Clone Multiball, and play Mechsuit Multiball. Then hit all four Team-Up shots in 45 seconds and survive a 70-second multiball.",
            chip: "◆ M. Rex · Clones · Mechsuit",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Light the extra ball one of three ways, then shoot the scoop to collect it.",
            rows: [
              { name: "25 Weapons", body: "Shoot white-lit shots to grab weapons, then cash them in at the scoop. 25 lights an extra ball." },
              {
                name: "50 Ninja Stars",
                body: "The pop bumpers light blue shots, and each blue shot you make is a Ninja Star. 50 lights an extra ball.",
              },
              { name: "Mystery", body: "Spell D-E-A-D-P-O-O-L to light a mystery prize at the scoop. Sometimes it’s an extra ball." },
              { name: "Collect It", body: "Shoot the scoop." },
            ],
            img: "assets/dp-extraball.jpg",
            vid: "assets/dp-extraball.mp4",
          },
        },
        {
          pageTitle: "The Battles",
          eyebrow: "Complete DEAD First",
          proTip: "Lose the ball mid-Battle and your progress is saved. If the final shot is lit when the ball drains, you still win.",
          key: "battles",
          kicker: "Finish Them At The Scoop",
          boxes: [
            {
              name: "Juggernaut",
              target: "DEAD/POOL Targets",
              detail: "• Start: Shoot the scoop and pick him. • Goal: Hit any four of the targets to taunt him and light every shot for 20 seconds, then keep hitting lit shots. • Careful: Deadpool loses health when you stop hitting shots. • Finish: The scoop.",
              img: "assets/dp-jugg.jpg",
              vid: "assets/dp-jugg.mp4",
            },
            {
              name: "Mystique",
              target: "Spinner → Ramps",
              detail: "• Start: Shoot the scoop and pick her. • Goal: Spin the center spinner, then shoot both ramps. • Watch: When she changes shape, hit the Team-Up shot. • Finish: The scoop.",
              img: "assets/dp-mystique.jpg",
              vid: "assets/dp-mystique.mp4",
            },
            {
              name: "Sabretooth",
              target: "Orbits & Spinner",
              detail: "• Start: Shoot the scoop and pick him. • Goal: Shoot the orbits or the center spinner. • Tip: Orbit shots feed into the pop bumpers for extra damage. • Finish: The scoop.",
              img: "assets/dp-sabre.jpg",
              vid: "assets/dp-sabre.mp4",
            },
            {
              name: "Sauron Multiball",
              target: "Win All Three",
              detail: "• Unlock it: Beat all three villains. • What: A 3-ball multiball. Ramps and the U-turn score the jackpots.",
              img: "assets/dp-sauron.jpg",
              vid: "assets/dp-sauron.mp4",
            },
            {
              name: "Level 2 Battles",
              target: "The Scoop",
              detail: "• What: Harder rematches with all three villains. • Goal: Hit the green shots to fight off Sauron before you can damage the villain. • Bonus: Win all three to unlock Clone Multiball.",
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
              detail: "• How: Each right orbit shot drives the chimichanga truck. • Then: Hit 3 orange chimichanga shots, then the scoop to start the Quest.",
              img: "assets/dp-lightquest.jpg",
              vid: "assets/dp-lightquest.mp4",
            },
            {
              name: "T-Rex Quest",
              target: "Lil’ Deadpool Target",
              detail: "• Goal: Hit green shots to knock down the O-O-F targets. • Then: Hit the Lil’ Deadpool target behind them 5 times.",
              img: "assets/dp-trex.jpg",
              vid: "assets/dp-trex.mp4",
            },
            {
              name: "Megalodon Quest",
              target: "Roving Red Shot",
              detail: "• Goal: Hit the moving red shot 5 times. • Finish: Shoot the scoop for the big jackpot.",
              img: "assets/dp-megalodon.jpg",
              vid: "assets/dp-megalodon.mp4",
            },
          ],
        },
        {
          pageTitle: "Team-Ups",
          eyebrow: "Qualify Between Battles",
          proTip: "With no mode running, make a hero’s two shots to bring them into your next Battle.",
          key: "teamups",
          kicker: "Bring In An X-Man",
          boxes: [
            {
              name: "Dazzler",
              target: "Left Orbit",
              detail: "• Light her: Two left orbit shots. • Help: Gives Deadpool more health and more time in the Battle.",
            },
            {
              name: "Colossus",
              target: "U-Turn",
              detail: "• Light him: Two shots through the U-turn. • Help: Doubles the points you score in the Battle.",
            },
            {
              name: "Wolverine",
              target: "Center Spinner",
              detail: "• Light him: Two center spinner shots. • Help: Doubles the damage you do to the villain.",
            },
            {
              name: "Domino",
              target: "Right Orbit",
              detail: "• Light her: Two right orbit shots. • Help: Boosts the villain’s weak spot: targets, spinner or bumpers.",
            },
          ],
        },
        {
          pageTitle: "Lil’ Deadpool",
          eyebrow: "Behind The OOF Drops",
          proTip: "Start Lil’ Deadpool while a Battle is running so both score at once.",
          key: "lildeadpool",
          kicker: "Three Modes In Order",
          boxes: [
            {
              name: "Lil’ Deadpool Multiball",
              target: "OOF Drops",
              detail: "• Start: Knock down the three O-O-F drop targets, then hit the Lil’ Deadpool target twice. • Play: A multiball. Hitting the drop targets locks in a jackpot value. • Bonus: Lock a ball to make spinner spins pay big.",
              img: "assets/dp-lil.jpg",
              vid: "assets/dp-lil.mp4",
            },
            {
              name: "Lil’ Deadpool Frenzy",
              target: "Every Switch",
              detail: "• Start: Play Lil’ Deadpool a second time. • Play: For 60 seconds, every switch the ball touches scores 100,000. Hitting Lil’ Deadpool raises it.",
              img: "assets/dp-lil-frenzy.jpg",
              vid: "assets/dp-lil-frenzy.mp4",
            },
            {
              name: "Lil’ Deadpool Bounce",
              target: "Roving Targets",
              detail: "• Start: Play Lil’ Deadpool a third time. • Play: Chase the moving lit targets. Three hits light the Lil’ Deadpool target for a jackpot and a points multiplier for the rest of the ball.",
              img: "assets/dp-lil-bounce.jpg",
              vid: "assets/dp-lil-bounce.mp4",
            },
          ],
        },
        {
          pageTitle: "Mr. Sinister Modes",
          eyebrow: "The End Game",
          proTip: "The Final Battle needs all three: Megakrakolodonus Rex, Clone Multiball and Mechsuit Multiball.",
          key: "sinister",
          kicker: "Sinister’s Plan",
          boxes: [
            {
              name: "Megakrakolodonus Rex",
              target: "The Scoop",
              detail: "• Unlock it: Win both Quests and play Sauron Multiball. • Goal: Blue shots reveal the monster’s weak spot. Then hit the Lil’ Deadpool target within 10 seconds. • Win: 15 hits.",
              img: "assets/dp-megak.jpg",
              vid: "assets/dp-megak.mp4",
            },
            {
              name: "Clone Multiball",
              target: "The Scoop",
              detail: "• Unlock it: Win all three Level 2 Battles. • Goal: Four blue shots each start a hidden 10 million countdown. Hit a different blue shot to relight each one.",
              img: "assets/dp-clone.jpg",
              vid: "assets/dp-clone.mp4",
            },
            {
              name: "The Final Battle",
              target: "Team-Up Shots",
              detail: "• Unlock it: Beat the two modes above and play Mechsuit Multiball. • Part 1: Hit all four Team-Up shots in 45 seconds. • Part 2: A 70-second multiball against Mr. Sinister. The Final Shot pays big in the last 15 seconds.",
              img: "assets/dp-final.jpg",
              vid: "assets/dp-final.mp4",
            },
          ],
        },
        {
          pageTitle: "Other Scoring",
          eyebrow: "Points Between The Fights",
          proTip: "Every 100 weapons you collect multiplies all your points by one more, for the rest of the game.",
          key: "otherScoring",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Katanarama Time",
              target: "Both Ramps",
              detail: "• Start: Light three diamonds on each ramp. • Play: For 30 seconds, orbits and ramps pay 1 million or more each.",
              img: "assets/dp-katana.jpg",
              vid: "assets/dp-katana.mp4",
            },
            {
              name: "Colossal Jackpot",
              target: "U-Turn",
              detail: "• Light it: Two shots through the U-turn. • Collect: Shoot the U-turn again. Hard shots double it.",
              img: "assets/dp-colossal.jpg",
              vid: "assets/dp-colossal.mp4",
            },
            {
              name: "Berserker Rage",
              target: "Center Loop",
              detail: "• Start: Shoot the center loop four times. • Play: For 45 seconds, spinner spins keep growing in value. Bumpers add to it.",
              img: "assets/dp-berserker.jpg",
              vid: "assets/dp-berserker.mp4",
            },
            {
              name: "Weapons & Ninja Stars",
              target: "White Shots → Scoop",
              detail: "• Weapons: Shoot white-lit shots, then cash them in at the scoop. • Ninja Stars: Make the blue shots the bumpers light. • Bonus: 25 weapons or 50 stars light an extra ball.",
              img: "assets/dp-weapons.jpg",
              vid: "assets/dp-weapons.mp4",
            },
            {
              name: "DEADPOOL & Mystery",
              target: "Standups → Scoop",
              detail: "• D-E-A-D targets: Light a Battle. • P-O-O-L targets: Light a ball lock. • All eight letters: Light a mystery prize at the scoop.",
              img: "assets/dp-mystery.jpg",
              vid: "assets/dp-mystery.mp4",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2018",
          proTip: "Each blue shot the bumpers light is a Ninja Star. The more stars you have, the more Ninja Multiball’s jackpots pay.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Ninja Multiball",
              target: "Right Ramp",
              detail: "Hit the P-O-O-L targets to light the lock, then lock three balls at the right ramp.",
              objective: "Every main shot is a jackpot.",
              jackpots: "Your Ninja Stars set the jackpot value. The Super Jackpot at the right ramp pays all your jackpots added together.",
              tip: "It can run at the same time as a Battle or Quest. Collect Ninja Stars first.",
              img: "assets/dp-ninja.jpg",
              vid: "assets/dp-ninja.mp4",
            },
            {
              name: "Disco Multiball",
              target: "Left Spinner",
              detail: "Spin the left spinner 60 times.",
              objective: "Every switch the balls touch builds the jackpots.",
              jackpots: "One random shot in each wave starts the Super Jackpot round.",
              tip: "On the Premium, Disco Loops can replace it. Loop the left orbit for a 5 million countdown prize.",
              img: "assets/dp-disco-dance.jpg",
              vid: "assets/dp-disco.mp4",
            },
            {
              name: "Mechsuit Multiball",
              target: "Weapons → Scoop",
              detail: "Shoot white-lit shots to collect 45 weapons, cash them in at the scoop, then start it with nothing else running.",
              objective: "4 balls. Jackpots start at 5 million.",
              jackpots: "Five jackpots light the Super Jackpot at the scoop. You can’t hit the same shot twice in a row for a jackpot.",
              tip: "More white shots before the scoop means more weapons.",
              img: "assets/dp-mech.jpg",
              vid: "assets/dp-mech.mp4",
            },
            {
              name: "Sauron Multiball",
              target: "Win 3 Battles",
              detail: "Beat Juggernaut, Mystique and Sabretooth.",
              objective: "3 balls. Ramps and the U-turn build the jackpots and the Super.",
              jackpots: "Playing it, plus winning both Quests, unlocks Megakrakolodonus Rex.",
              tip: "Play it before the Level 2 rematches.",
              img: "assets/dp-sauron.jpg",
              vid: "assets/dp-sauron.mp4",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Earn BOOM four times without using it to light Super Boom, which collects every lit shot at once.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Stack Ninja",
              detail: "• Why: Ninja Multiball can run alongside a Battle or Quest, and the extra balls make them easier. • So: Lock your balls, then start the Battle or Quest before you start the multiball.",
            },
            {
              name: "Mechsuit",
              detail: "• How: Collect 45 weapons with white-lit shots and cash them in at the scoop. • Then: Start Mechsuit with nothing else running.",
              img: "assets/dp-mech.jpg",
              vid: "assets/dp-mech.mp4",
            },
            {
              name: "Playfield X",
              detail: "• How: Bounce the ball off the SNIKT target straight into the right ramp. • Reward: Every point you score is multiplied, up to 5 times.",
            },
            {
              name: "Ninjapocalypse",
              detail: "• How: Shoot the right orbit, then the right ramp. • Reward: 10 Ninja Stars at once, which makes Ninja Multiball pay more.",
              img: "assets/dp-ninjapoc.jpg",
              vid: "assets/dp-ninjapoc.mp4",
            },
            {
              name: "Team-Up Early",
              detail: "• Why: Wolverine (center spinner) doubles your damage and Colossus (U-turn) doubles your points. • So: Light them between Battles.",
            },
            {
              name: "Regeneration",
              detail: "• How: Spell D-E-A-D-P-O-O-L three times. • Reward: The left outlane lights to save your ball if it drains there.",
              img: "assets/dp-regen.jpg",
              vid: "assets/dp-regen.mp4",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Beat Megakrakolodonus Rex, the clones and the Mechsuit, then face Mr. Sinister.",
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
      proTip: "Upgrade (mod) the van before you start a city. The upgrades help in the next city you play.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2023",
          proTip: "Drive the band’s van from city to city and save each one from the evil Overlord.",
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
          proTip: "Try to save each city in one visit. Every one-visit city makes Austin pay more later.",
          key: "gameoverview",
          intro: "Foo Fighters (Stern, 2023) is designer Jack Danger’s first full pinball machine. It’s styled like a Saturday morning cartoon: the band are superheroes with a giant robot, out to stop the Overlord from erasing all music. You drive their van, upgrade it, and free each city from his army of spider-bots.",
          bullets: [
            "Spell V-A-N by hitting white-lit shots, then shoot the left ramp to choose a city to save.",
            "Each city is a timed mode (a challenge) with its own shots. Beat it before time runs out.",
            "Upgrade the van at the paddle-shaped target: a bigger engine, louder speakers or a bomb.",
            "Save three cities to unlock Austin or Washington D.C. (your pick). Six unlock the other.",
            "Hit the UFO captive ball (a ball trapped in a little lane) to charge the action button. It collects the best shot.",
            "Earn six robot parts to build the FooBot and start FooBot Multiball (several balls at once).",
          ],
        },
        {
          pageTitle: "The Band",
          eyebrow: "Who You’re Playing With",
          proTip: "Each band member has a combo (shots in a row) and a FooBot robot part that doubles one shot.",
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
          proTip: "Foo Fighters has seven multiballs: three Overlord ones, Area 51, Combotron, FooBot and Toy Time.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Tour the country in the van, save each city from the Overlord, and upgrade the van so the next city is easier.",
            rows: [
              { label: "Van Mode", target: "Left Ramp", desc: "Spell V-A-N with white-lit shots, then shoot the left ramp and pick a city." },
              {
                label: "Mod the Van",
                target: "Paddle Target",
                desc: "Knock down the three drop targets, then hit the paddle target to upgrade the van. Upgrades help the next city.",
              },
              {
                label: "Charge the Button",
                target: "UFO Captive Ball",
                desc: "Hit the UFO captive ball to charge the action button, which collects the best lit shot.",
              },
              {
                label: "Rock-O-Meter",
                target: "Right Orbit",
                desc: "Three lit right orbit shots double all your points for 40 seconds. Do it again for triple.",
              },
              {
                label: "Bot Awards",
                target: "4 Bot Targets",
                desc: "Hit the four bot targets to earn prizes: a ball save, a frenzy of upgrades, then Bot Frenzy.",
              },
              { label: "Combotron", target: "Combo Shots", desc: "Chain combos (fast shots in a row), then cash them in by hitting the Overlord." },
            ],
            img: "assets/foo-van.jpg",
            vid: "assets/foo-van.mp4",
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Multiball means several balls at once. These are the big ones.",
            rows: [
              {
                label: "Overlord Multiballs",
                target: "The Overlord",
                desc: "Three multiballs played in order: All My Life, Monkey Wrench and The Pretender.",
              },
              {
                label: "Area 51 Multiball",
                target: "Area 51 Upper Playfield",
                desc: "The right ramp feeds a small upper playfield. Hit its targets, spinner and loop, then the secret files target.",
              },
              { label: "Combotron Multiball", target: "Side Ramp", desc: "Cash in six combos at the Overlord, then shoot the side ramp." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "A skill shot is a bonus for your launch. Every one you make also adds 5 seconds of ball save.",
            rows: [
              {
                label: "Rock-O-Meter",
                target: "Soft Plunge",
                desc: "A soft launch scores points times the lit light on the meter. Aim for the top one.",
              },
              { label: "Mod-ulator", target: "Drop Targets", desc: "A short launch into the drop targets scores points and raises the lit upgrade." },
              {
                label: "Combo Hi-Five",
                target: "Left Crossover",
                desc: "From the left crossover lane, shoot the side ramp or loop. Up to six in a row: 2 million each plus ball save.",
              },
              {
                label: "Secret Skills",
                target: "Two Hidden",
                desc: "Two hidden ones. Left outlane: 5 million and a lit Overdrive save. Left inlane: 2.5 million and a ball save.",
              },
              {
                label: "Radio",
                target: "Radio Target",
                desc: "Flip, then hit a radio target: 1 million, the radio dial moves, and you get a mystery prize.",
              },
            ],
            img: "assets/foo-skillshot.jpg",
            vid: "assets/foo-skillshot.mp4",
          },
          button: {
            kicker: "Charge it first",
            title: "UFO Button",
            lead: "Hit the UFO captive ball to charge the action button, then press it to collect the best lit shot on the field.",
            rows: [
              { label: "Yellow", target: "8 Hits", desc: "8 hits charge it for one use." },
              { label: "Green · Red", target: "+4 Hits Each", desc: "4 more hits charge a second use, then a third." },
            ],
            img: "assets/foo-ufo.jpg",
            vid: "assets/foo-ufo.mp4",
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "The Final Battle",
            body: "The final showdown with the Overlord. Save every city, including Austin and D.C., play all three Overlord multiballs and FooBot Multiball. Then shoot the left ramp to start the Final Battle.",
            chip: "◆ Cities · Overlord · FooBot",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Every extra ball lights at the Bot Award target (the bot targets on the left).",
            rows: [
              { name: "Two Cities", body: "Save 2 cities." },
              { name: "Bots", body: "Destroy 10 spider-bots, then 30." },
              { name: "Radio", body: "Sometimes a mystery prize from the radio." },
              { name: "Collect It", body: "Shoot the Bot Award target." },
            ],
            img: "assets/foo-extraball.jpg",
            vid: "assets/foo-extraball.mp4",
          },
        },
        {
          pageTitle: "Van Modes (Cities)",
          eyebrow: "Save Each City",
          proTip: "Each city has a 50-second timer (every shot adds 3 seconds). Make up to 14 shots, then finish by hitting the Overlord.",
          key: "vanmodes",
          kicker: "Spell V-A-N",
          chipByCity: true,
          boxes: [
            {
              name: "Los Angeles",
              target: "The Ramps",
              detail: "• Song: Learn to Fly. • Goal: Shoot the ramps. Back-to-back ramp shots (combos) are worth more. • Tip: The side ramp counts double.",
              img: "assets/foo-la.jpg",
              vid: "assets/foo-la.mp4",
            },
            {
              name: "Chicago",
              target: "Hurry-Up",
              detail: "• Song: Something From Nothing. • Goal: A 3.5 million prize counts down at one shot. If you’re slow, it spreads to the shots next to it. • Tip: Clear every arrow to raise the prize.",
              img: "assets/foo-chicago.jpg",
              vid: "assets/foo-chicago.mp4",
            },
            {
              name: "New York",
              target: "Spinner",
              detail: "• Song: Breakout. • Goal: Rip the spinner to build the value. • Tip: One moving shot pays triple. It moves every 10 spins.",
              img: "assets/foo-newyork.jpg",
              vid: "assets/foo-newyork.mp4",
            },
            {
              name: "New Orleans",
              target: "Side Loop & Ramp",
              detail: "• Song: I’ll Stick Around. • Goal: Every shot starts lit. Hit one and only that shot stays lit, so keep hitting it. • Tip: The side loop and side ramp count double.",
              img: "assets/foo-neworleans.jpg",
              vid: "assets/foo-neworleans.mp4",
            },
            {
              name: "Seattle",
              target: "Side Loop 2×",
              detail: "• Song: This Is A Call. • Goal: Two lit shots sweep across the playfield and back. Hit them as they pass. • Tip: The side loop pays triple.",
              img: "assets/foo-seattle.jpg",
              vid: "assets/foo-seattle.mp4",
            },
            {
              name: "Roswell",
              target: "Orange Shot",
              detail: "• Song: Run. • Goal: The band (orange shot) runs from the Overlord (green shot). Hit orange. • Careful: If green catches orange, you lose progress.",
              img: "assets/foo-roswell.jpg",
              vid: "assets/foo-roswell.mp4",
            },
          ],
        },
        {
          pageTitle: "Mod The Van",
          eyebrow: "Upgrade Before A City",
          proTip: "Upgrades only help the next city you start, so upgrade first.",
          key: "modulator",
          kicker: "The MOD-ulator",
          boxes: [
            {
              name: "How To Mod",
              target: "Drops → Paddle",
              detail: "• Step 1: Each drop target you hit locks in the blinking upgrade. • Step 2: Clear all three drops. • Step 3: Hit the paddle target within about 10 seconds.",
              img: "assets/foo-modvan.jpg",
              vid: "assets/foo-modvan.mp4",
            },
            {
              name: "Engine",
              target: "More Time",
              detail: "• Upgrade: More time. • Effect: The next city gets 20 more seconds, plus 10 more for each level.",
            },
            {
              name: "Speakers",
              target: "More Points",
              detail: "• Upgrade: More points. • Effect: Every shot in the next city pays more, and more with each level.",
              img: "assets/foo-mod-speakers.jpg",
            },
            {
              name: "Bomb",
              target: "Fewer Shots",
              detail: "• Upgrade: Fewer shots. • Effect: The next city needs 2 fewer shots (more at higher levels), and the last shot pays a bomb bonus.",
            },
            {
              name: "MOD-ulator Frenzy",
              target: "Paddle Target",
              detail: "• What: The second Bot Award prize. • Play: The upgrades cycle fast, and every paddle hit upgrades one.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "Clear The Objectives",
          proTip: "Save three cities to unlock Austin or D.C. Save six to unlock the other one.",
          key: "wizards",
          kicker: "Big Bonus Rounds",
          boxes: [
            {
              name: "Austin",
              target: "3 or 6 Cities",
              detail: "• Unlock it: Save 3 (or 6) cities. • Song: Times Like These. • Goal: Red shots are jackpots. They’re bigger for every city you saved in one visit. • Super: A blue shot moves when you hit the Overlord. Hit it for the Super Jackpot.",
              img: "assets/foo-austin.jpg",
              vid: "assets/foo-austin.mp4",
            },
            {
              name: "D.C.",
              target: "3 or 6 Cities",
              detail: "• Unlock it: Save 3 (or 6) cities. • Song: Holding Poison. • Goal: Band-member shots are jackpots, and the drop targets light a Super at each one. • Finish: Get all six Supers for a victory lap.",
              img: "assets/foo-dc.jpg",
              vid: "assets/foo-dc.mp4",
            },
            {
              name: "FooBot Multiball",
              target: "Left Ramp",
              detail: "• Unlock it: Collect all six FooBot robot parts. • Start: Shoot the left ramp. • Play: 2 balls, jackpots from 3 to 10 million. The Super multiplies all six together.",
              img: "assets/foo-foobotmb.jpg",
              vid: "assets/foo-foobotmb.mp4",
            },
            {
              name: "Toy Time Multiball",
              target: "Band Combos",
              detail: "• Unlock it: Make all six band combos and save all six cities in one game. • Play: Lock a shot at each band member. Every jackpot adds a ball.",
              img: "assets/foo-toytime.jpg",
              vid: "assets/foo-toytime.mp4",
            },
            {
              name: "The Final Battle",
              target: "Left Ramp",
              detail: "• Unlock it: All eight cities, the three Overlord multiballs and FooBot Multiball. • Play: Rescue the band at the ramps, wear down the Overlord’s health, then a 3-ball finale.",
              img: "assets/foo-finalbattle.jpg",
              vid: "assets/foo-finalbattle.mp4",
            },
          ],
        },
        {
          pageTitle: "Side Modes",
          eyebrow: "Between The Cities",
          proTip: "Starting Bot Frenzy earns the FooBot’s right arm. Score 25 million in it to keep that arm’s bonus all game.",
          key: "sideModes",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Bot Frenzy",
              target: "Left Ramp",
              detail: "• Start: The third Bot Award prize. • Play: 40 seconds. Hitting targets multiplies the spinner, up to 8 times.",
              img: "assets/foo-botfrenzy.jpg",
              vid: "assets/foo-botfrenzy.mp4",
            },
            {
              name: "Supersonic Radio",
              target: "Radio Targets",
              detail: "• Start: Turn the radio dial all the way with mystery prizes. • Play: 50 seconds. Gray shots turn pink when you hit them. Hit them all for a 5 million radio jackpot.",
              img: "assets/foo-side-radio.jpg",
            },
            {
              name: "Super Lightning",
              target: "Lightning Target",
              detail: "• Start: Hit the lightning target 10 times. • Play: For 30 seconds, ramps pay 10 times the lightning value. More hits add time.",
            },
            {
              name: "Super Spinner",
              target: "Inlanes",
              detail: "• Start: Roll through both inlanes (the lanes that feed the flippers) three times. • Play: The spinner pays 5 times as much.",
              img: "assets/foo-side-spinner.jpg",
            },
            {
              name: "Overdrive Save",
              target: "Ball Save",
              detail: "• What: On the Premium, a post can pop up at the left outlane to save your ball. • Bonus: Hold the left flipper and any shot pays 2 million or more. • Relight it: Hit the radio targets.",
              img: "assets/foo-overdrive.jpg",
              vid: "assets/foo-overdrive.mp4",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2023",
          proTip: "You can build and start Area 51 Multiball during any Overlord multiball for even more balls.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Overlord Multiballs",
              target: "The Overlord",
              detail: "Hit the Overlord and its targets, lock a ball, then bash the captive ball 3, 5, then 7 times.",
              objective: "Three in order: All My Life (2 balls), Monkey Wrench (3 balls), then The Pretender (4 balls).",
              jackpots: "Hit the target on the back of the Overlord to collect the Super Jackpot.",
              tip: "Hit the Overlord’s targets to relock a ball for 20 seconds of double jackpots.",
              img: "assets/foo-overlord.jpg",
              vid: "assets/foo-overlord.mp4",
            },
            {
              name: "Area 51 Multiball",
              target: "Upper Playfield",
              detail: "The right ramp feeds Area 51, a small upper playfield. Hit its targets, spinner and loop, then the secret files target.",
              objective: "Score jackpots, then the Super. Starting it earns the FooBot’s head.",
              jackpots: "Clear the upper playfield again, then hit the secret files target for the Super.",
              tip: "After it ends, the secret files target keeps paying jackpots for 30 seconds.",
              img: "assets/foo-area51.jpg",
              vid: "assets/foo-area51.mp4",
            },
            {
              name: "Combotron Multiball",
              target: "Side Ramp",
              detail: "Cash in six combos at the Overlord, then shoot the side ramp.",
              objective: "Your best three combos set the starting jackpot.",
              jackpots: "Hit the red jackpots to light the Overlord for the Combotron Jackpot.",
              tip: "Build big combos first. Hitting the Overlord’s back targets directly pays 5 times.",
              img: "assets/foo-combotron.jpg",
              vid: "assets/foo-combotron.mp4",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Climb the Rock-O-Meter on the right orbit for double, then triple, points.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Mod The Van",
              detail: "• Why: Upgrades make the next city easier, with more time, more points or fewer shots. • So: Upgrade at the paddle target before you start a city.",
              img: "assets/foo-van2.jpg",
              vid: "assets/foo-van2.mp4",
            },
            {
              name: "One-Try Cities",
              detail: "• Why: Every city you save in one visit makes Austin’s jackpots bigger. • So: Upgrade first so you don’t run out of time.",
            },
            {
              name: "Climb The Meter",
              detail: "• How: Three lit right orbit shots double your points for 40 seconds. Do it again for triple. • When: Just before you start a mode.",
            },
            {
              name: "Save The Button",
              detail: "• How: Charge the action button at the UFO captive ball. • Use it: It collects shots in city modes, but not the Final Battle’s last shots.",
            },
            {
              name: "Stack Area 51",
              detail: "• Why: Area 51 can start during an Overlord multiball. • So: Build it up while the Overlord multiball is running, then start it for even more balls.",
              img: "assets/foo-strat-area51.jpg",
            },
            {
              name: "Secret Skill Shot",
              detail: "• How: Launch softly so the ball rolls into the left outlane. • Reward: 5 million and a lit Overdrive save.",
              img: "assets/foo-skillshot.jpg",
              vid: "assets/foo-skillshot.mp4",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "All eight cities, the three Overlord multiballs and FooBot Multiball unlock the Final Battle.",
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
      proTip: "Rescue every staff member in a paddock before you capture its dinosaur. That’s a Perfect Paddock, and it doubles the reward.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2019",
          proTip: "Nedry’s computer virus has set the dinosaurs loose. Rescue the park staff and escape the island.",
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
          proTip: "Your first T-Rex event is always Feed T-Rex, a countdown prize that turns into a 2-ball multiball.",
          key: "gameoverview",
          intro: "Jurassic Park (Stern, 2019) is Keith Elwin’s second Stern machine. It picks up right after the movie: the power is out, the dinosaurs are loose and the staff are in danger. Rescue as many people as you can, capture the dinosaurs, and find your way off the island.",
          bullets: [
            "Spell M-A-P by hitting white-lit shots, then shoot the left ramp to enter a dinosaur paddock (pen).",
            "In each paddock, rescue staff at the red-lit shots, set a trap, then capture the dinosaur.",
            "Every dinosaur you capture gives you a bonus that lasts the rest of the game.",
            "Hit the truck in the middle to spell T-R-E-X, then shoot the left ramp for a T-Rex event.",
            "Your first capture opens the Control Room: three timed modes (challenges) to fix the park.",
            "Finish the three big bonus rounds (mini-wizards) to unlock Escape Nublar, the final mode.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2019",
          proTip: "Spell C-H-A-O-S in order, then hit the target between the pop bumpers to start Chaos Multiball (several balls at once).",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Nedry’s virus set the dinosaurs loose. Rescue the staff, capture the dinosaurs and escape the island.",
            rows: [
              {
                label: "Enter Paddock",
                target: "Left Ramp",
                desc: "Spell M-A-P with white-lit shots (one shot the first time, three after that), then shoot the left ramp.",
              },
              {
                label: "Choose Path",
                target: "The Truck",
                desc: "Hitting the truck switches between the left and right paths, which changes which dinosaurs you’ll face.",
              },
              {
                label: "Capture Dino",
                target: "Flashing Trap Shot",
                desc: "Rescue staff at the red shots to set the trap, then hit the flashing yellow or green shot to capture.",
              },
              {
                label: "Control Room",
                target: "Left Target",
                desc: "Hit the left target when it’s lit and pick one of three timed modes with the flippers.",
              },
              {
                label: "T-Rex Events",
                target: "Truck → Left Ramp",
                desc: "Hit the truck to spell T-R-E-X, then shoot the left ramp to start a T-Rex event.",
              },
              { label: "Pteranodon Attack", target: "Right Ramp", desc: "Four right ramp shots start a short frenzy where every switch scores." },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Multiball means several balls at once. These are the four main ones.",
            rows: [
              {
                label: "Chaos Multiball",
                target: "Spell CHAOS",
                desc: "Collect the letters C-H-A-O-S in order, then hit the target between the pop bumpers.",
              },
              {
                label: "Raptor Tri-Ball",
                target: "Raptor Pen",
                desc: "Complete the raptor pen targets twice, then keep shooting the pen until the fence breaks.",
              },
              { label: "Feed T-Rex", target: "Left Ramp", desc: "A countdown prize that turns into a 2-ball multiball." },
              { label: "King of the Island", target: "Left Ramp", desc: "Capture the Spinosaurus to light it at the left ramp." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "The skill shot is a chain of ramp shots right after you launch. Each one adds 3 seconds of ball save.",
            rows: [
              { label: "Combo Skill", target: "Left Ramp", desc: "Launch hard, then shoot the left ramp for 2 million." },
              {
                label: "Super → Ultra",
                target: "Right → Side → Orbit",
                desc: "Keep going: right ramp, side ramp, then right orbit. Each pays 2, 4, then 6 times as much.",
              },
              {
                label: "Secret Skills",
                target: "Soft Plunge",
                desc: "Hidden ones: a soft launch into the top lanes or the bumper target pays 6 to 20 million.",
              },
            ],
          },
          button: {
            kicker: "Pick your prize",
            title: "Smart Missile",
            lead: "Rescue enough staff to light a Smart Missile at the left inlane. Then choose a prize with the action button (on the front of the machine) and hit the target by the pop bumpers.",
            rows: [
              { label: "Select", target: "Action Button", desc: "You have three seconds to press the button and cycle to the prize you want." },
              { label: "Fire", target: "Pops Standup", desc: "Hit the target by the pop bumpers to collect it, plus 10 million." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "Escape Nublar",
            body: "The final escape. Play the three big bonus rounds (Visitor’s Center, Museum Mayhem and Secure Control Room), then shoot the left ramp to start Escape Nublar. The game ends after it, unless you’ve unlocked one last secret mode.",
            chip: "◆ Three mini-wizards",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Rescues and DNA combos light the extra ball at the right ramp.",
            rows: [
              { name: "Rescues", body: "Rescue 6 staff members." },
              { name: "DNA Combos", body: "Make 6 DNA combos (set shot patterns for each dinosaur)." },
              { name: "T-Rex", body: "Capture the T-Rex for an extra ball right away." },
              { name: "Fossil Set 2", body: "Collect the Velociraptor, Gallimimus and Spinosaurus fossils." },
              { name: "Smart Missile", body: "Choose Extra Ball, then hit the target between the bumpers." },
            ],
          },
        },
        {
          pageTitle: "Paddocks",
          eyebrow: "Spell M-A-P · Left Ramp",
          proTip: "Hit the truck to switch paths before you enter the next paddock. Picking the right path can skip a dangerous Super Predator.",
          key: "paddocks",
          kicker: "Pick A Path",
          boxes: [
            {
              name: "Level 1",
              target: "Gallimimus · Brachiosaurus",
              detail: "• Dinosaurs: Gallimimus or Brachiosaurus. • To capture: One rescue sets the trap. • Reward: Double rescue rewards, or bonus points for rescues in a row.",
            },
            {
              name: "Level 2",
              target: "Triceratops · Ankylosaurus",
              detail: "• Dinosaurs: Triceratops or Ankylosaurus. • Reward: Triceratops makes the loop prizes easier. Ankylosaurus makes the inlanes easier.",
            },
            {
              name: "Level 3",
              target: "Stegosaurus · Compy",
              detail: "• Dinosaurs: Stegosaurus or Compy. • Harder: More staff to rescue and faster dinosaurs. • Reward: More points from the bumpers or from combos.",
            },
            {
              name: "Level 4",
              target: "Pteranodon · Raptor",
              detail: "• Dinosaurs: Pteranodon or Raptors. • Watch out: The Pteranodon flies to any rescue. Raptors hunt in pairs, so you need two captures. • Reward: Bigger multiball jackpots.",
            },
            {
              name: "Rescues",
              target: "Red Shots",
              detail: "• How: The green arrow is the dinosaur. The red-lit shots are staff. • Goal: Hit the red shots before the dinosaur reaches them.",
            },
            {
              name: "Visitor’s Center",
              target: "Spell M-A-P",
              detail: "• Unlock it: Finish a Level 4 paddock, then spell M-A-P again. • What: A big bonus round (see Wizard Modes).",
            },
          ],
        },
        {
          pageTitle: "Super Predators",
          eyebrow: "Between The Levels",
          proTip: "Capture the Spinosaurus to light King of the Island Multiball.",
          key: "predators",
          kicker: "The Big Ones",
          boxes: [
            {
              name: "Spitter",
              target: "Level 1.5",
              detail: "• Where: Between Level 1 and Level 2. • Reward: The spinner pays more and your end-of-ball bonus multiplier goes up.",
            },
            {
              name: "T-Rex",
              target: "Level 2.5",
              detail: "• Where: The halfway paddock on every path. • To capture: Rescue 8 staff. • Reward: 7.5 million, an extra ball, and 8 more seconds on every timer.",
            },
            {
              name: "Spinosaurus",
              target: "Level 3.5",
              detail: "• Where: Between Level 3 and Level 4. • To capture: Set the traps on the left, then the right. • Reward: Lights King of the Island Multiball at the left ramp.",
            },
          ],
        },
        {
          pageTitle: "T-Rex Events",
          eyebrow: "Spell T-REX At The Truck",
          proTip: "Feed T-Rex is always first. After that the events cycle: Chase, Encounter, then Rampage.",
          key: "trex",
          kicker: "Start At The Left Ramp",
          boxes: [
            {
              name: "Feed T-Rex",
              target: "First By Default",
              detail: "• Play: A 20-second countdown prize. Orange arrows make it bigger. • Then: Shoot the T-Rex to start a 2-ball multiball.",
            },
            {
              name: "T-Rex Chase",
              target: "Dodge The Shots",
              detail: "• Play: Outrun the T-Rex as the lit shots and the truck move. • Tip: Hit a shot within 3 seconds of a move for double points.",
            },
            { name: "T-Rex Encounter", target: "Trapped Workers", detail: "• Play: Free three trapped workers to finish the mode." },
            {
              name: "T-Rex Rampage",
              target: "Left Ramp",
              detail: "• Play: Knock down the T-Rex, then cash in at the left ramp. • Tip: Hitting the tower and helipad first multiplies the payout, up to 6 times.",
            },
            {
              name: "Museum Mayhem",
              target: "Play All Four",
              detail: "• Unlock it: Play all four T-Rex events, then spell T-R-E-X once more. • Play: Chase two raptors, then a 3-ball victory multiball.",
            },
          ],
        },
        {
          pageTitle: "Control Room",
          eyebrow: "Nedry’s Mess",
          proTip: "Your first dinosaur capture lights the Control Room at the left target.",
          key: "controlRoom",
          kicker: "Three Timed Modes",
          boxes: [
            {
              name: "How To Light It",
              target: "Left Target",
              detail: "• Ways: Your first capture, spelling C-H-A-O-S twice, a raptor jackpot, or 15 tower shots. • Start: Hit the left target, then pick a mode with the flippers.",
            },
            {
              name: "Virus Attack",
              target: "Any Lit Shot",
              detail: "• Play: Lit shots pay 3, 4, then 5 million, then the Control Room pays 10 million plus extra. • Goal: Do it three times.",
            },
            {
              name: "Restore Power",
              target: "Spinner First",
              detail: "• Play: Shoot the spinner to light seven shots. • Payoff: Each one pays more than the last.",
            },
            {
              name: "System Boot",
              target: "Two-Shot Combos",
              detail: "• Play: Two-shot combos. Hit the left ramp, helipad or spinner, then a harder follow-up shot. • Goal: Three sets.",
            },
            {
              name: "Secure Control Room",
              target: "Play All Three",
              detail: "• Unlock it: Play all three Control Room modes. • Play: A big bonus round. A countdown prize lights at every main shot, one at a time, in order.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "One Shot At Each",
          proTip: "You get one try at each big bonus round (mini-wizard), so be ready before you start one.",
          key: "wizards",
          kicker: "Big Bonus Rounds",
          boxes: [
            {
              name: "Visitor’s Center",
              target: "Finish The Map",
              detail: "• Unlock it: Finish the paddock map. • Play: A 2-ball multiball. Trap two raptors in cold storage.",
            },
            {
              name: "Museum Mayhem",
              target: "All T-Rex Events",
              detail: "• Unlock it: Play all the T-Rex events. • Play: Hunt two raptors, escape in the truck, then a 3-ball victory multiball.",
            },
            {
              name: "Secure Control Room",
              target: "All Control Room Modes",
              detail: "• Unlock it: Play all three Control Room modes. • Play: Collect a countdown prize at every main shot, in a set order.",
            },
            {
              name: "Escape Nublar",
              target: "Left Ramp",
              detail: "• Unlock it: Play all three bonus rounds above. • Start: Shoot the left ramp. • Play: Drive back through the paddocks. You get three trucks. When they’re gone, the game ends.",
            },
            {
              name: "When Dinosaurs Ruled the Earth",
              target: "Win All Four",
              detail: "• Unlock it: Complete all four modes above. • Play: 6 balls for 60 seconds, and every drained ball comes back.",
            },
          ],
        },
        {
          pageTitle: "Other Features",
          eyebrow: "Points Are Points",
          proTip: "Every ramp shot makes the spinner worth more. Spin it after, because its value resets once it pays.",
          key: "other",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Smart Missile",
              target: "Left Inlane",
              detail: "• Light it: Rescue enough staff. It lights at the left inlane. • Use it: Pick a prize with the action button, then hit the target by the pop bumpers.",
            },
            {
              name: "Amber Bonus",
              target: "Pop Bumpers",
              detail: "• Build it: Pop bumper hits add to it all game. • Collect it: Hit the target by the pop bumpers.",
            },
            {
              name: "Supply Drop & 2×",
              target: "Flashing Standups",
              detail: "• Light it: Hit the flashing targets, then the big target. • Reward: Double scoring for 45 seconds.",
            },
            {
              name: "Pteranodon Attack",
              target: "Right Ramp",
              detail: "• Start: Four right ramp shots. • Play: Every switch the ball touches builds a prize. Collect it at the right ramp.",
            },
            {
              name: "Spinner",
              target: "Four Ramps",
              detail: "• Build it: Each ramp shot makes the spinner worth more, up to 225,000 per spin. • Use it: Rip the spinner after you’ve built it.",
            },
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
              detail: "• What: Each dinosaur has its own two- or three-shot pattern. • Example: Triceratops is the left ramp, then the amber target. • Reward: Six light an extra ball.",
            },
            {
              name: "Escape",
              target: "Left Outlane",
              detail: "• How: Roll over the switch by the pop bumpers to light the Escape target for 20 seconds. • Reward: Hit it to light the left outlane ball save.",
            },
            {
              name: "Nedry",
              target: "Right Outlane",
              detail: "• How: Hit the 2× target 3, 15 or 30 times. • Reward: The right outlane lights to save your ball.",
            },
            {
              name: "Super Supply Drop",
              target: "Every 10 Loops",
              detail: "• How: The first comes at 3 loop shots, then every 10 loops. • Reward: Big prizes, including an extra ball.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2019",
          proTip: "A Supply Drop adds a ball during any multiball except Chaos.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Chaos Multiball",
              target: "Spell CHAOS",
              detail: "Collect C-H-A-O-S in order, then hit the target between the pop bumpers. Later ones need C-H-A-O-S spelled twice.",
              objective: "Jackpots light on one half of the playfield. Hit the truck to switch sides.",
              jackpots: "Super Jackpots at the amber target, then at the C-H-A-O-S shots.",
              tip: "Pop bumper hits add balls during Chaos.",
            },
            {
              name: "Raptor Tri-Ball",
              target: "Raptor Pen",
              detail: "Complete the raptor pen targets twice to light the capture, then shoot the pen until the fence breaks.",
              objective: "Four stages: ramp jackpots, then C-H-A-O-S jackpots, then six balls.",
              jackpots: "Super Jackpots at the right ramp and upper loop, multiplied by the balls in play.",
              tip: "Clear the pen targets for 15 seconds of double jackpots.",
            },
            {
              name: "King of the Island",
              target: "Left Ramp",
              detail: "Capture the Spinosaurus.",
              objective: "3 balls. Switch hits light the main shots for jackpots.",
              jackpots: "Each jackpot raises a multiplier, up to 5 times.",
              tip: "You have to play it before you move on to the next paddock.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Skill shot ladder: after a hard launch, hit the left ramp, right ramp, side ramp, then right orbit. Each one adds 3 seconds of ball save.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Chaos Gets Harder",
              detail: "• The rule: After the first Chaos Multiball, you have to spell C-H-A-O-S twice to start the next. • So: Start the first one early.",
            },
            {
              name: "Perfect Paddocks",
              detail: "• How: Rescue every staff member in a paddock before you capture the dinosaur. • Reward: The capture pays double.",
            },
            {
              name: "Tranquilize",
              detail: "• How: Side ramp shots light the Super Tranquilizer. • Use it: It stuns the paddock’s dinosaur, giving you more time for rescues.",
            },
            {
              name: "Pick Your Path",
              detail: "• How: Hit the truck to switch between the left and right paths. • Why: Each path has different dinosaurs and different rewards.",
            },
            {
              name: "Supply Drop 2×",
              detail: "• How: Hit the flashing targets, then the big target, for double scoring. • When: Right before a big mode or multiball.",
            },
            {
              name: "One Shot Each",
              detail: "• The rule: Each big bonus round (mini-wizard) can only be played once. • So: Be ready before you start one.",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Play all three big bonus rounds for Escape Nublar. Complete all four for the secret final mode.",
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
      proTip: "Before you start a job, let enemies (blue lights in front of the shots) build up. Each one multiplies the shot behind it.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Stern · 2024",
          proTip: "John Wick is out of retirement. Take jobs for seven groups, beat five rivals, and reach the final Special Assignment.",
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
          proTip: "Defeat 10 enemies with one ball in play to light an Adversary Battle (a one-on-one fight) at the left hole.",
          key: "gameoverview",
          intro: "John Wick (Stern, 2024) is Elliot Eismin’s first pinball design and draws on all four films. After a crime family kills his dog, retired hitman John Wick goes back to work. Old friends and enemies come after him, and he takes them on with help from Winston and the Continental hotel.",
          bullets: [
            "Hit the weapons crate to light a job (a timed mission), then shoot the right hole (the VUK) to start it.",
            "Jobs come from seven groups called factions. Finish one at the left hole to earn that faction’s bonus.",
            "Enemies are the blue lights in front of each shot. Each one multiplies that shot’s points.",
            "Defeat ten enemies to light an Adversary Battle, a one-on-one fight with a rival from the films.",
            "There are six multiballs (several balls at once): four car chases, plus Excommunicado and Deconsecrated.",
            "Four big end-game modes, ending with Special Assignment, which also ends the game.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Stern · 2024",
          proTip: "John Wick has six multiballs: four Car Chases, plus Excommunicado and Deconsecrated.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Modes & Battles",
            lead: "Take jobs for seven factions, beat five rivals, and fight your way to the Special Assignment.",
            rows: [
              {
                label: "Take A Job",
                target: "Weapons Crate",
                desc: "Hit the weapons crate until its three blue lights are on, then shoot the right hole (VUK) to start the job.",
              },
              {
                label: "Cash Out",
                target: "Left Eject",
                desc: "Make the job’s shots, then shoot the left hole to finish it and earn the faction’s bonus.",
              },
              {
                label: "Adversary Battle",
                target: "Left Eject",
                desc: "Defeat ten enemies to light a fight at the left hole. The targets on the left change which rival you face.",
              },
              { label: "Enemies", target: "Blue Circles", desc: "Each blue light in front of a shot multiplies its points, up to 4 times." },
              {
                label: "Allies",
                target: "Gold Coin Targets",
                desc: "Hit the gold coin targets to light helpers, then shoot a ramp to bring one into your next job.",
              },
              {
                label: "Bonus X",
                target: "Spell BABA",
                desc: "Spell B-A-B-A in the lanes beside the flippers to raise your end-of-ball bonus multiplier, up to 5 times.",
              },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Multiball means several balls at once. John Wick has six.",
            rows: [
              {
                label: "Car Chase Multiball",
                target: "Left Orbit",
                desc: "Hit the car to light it at the left orbit. Each car hit changes which of the four chases you’ll get.",
              },
              {
                label: "Excommunicado Multiball",
                target: "Red Circle",
                desc: "Hit the Red Circle bumper and its targets until the dance floor is full, then shoot the Red Circle.",
              },
              {
                label: "Deconsecrated Multiball",
                target: "Center Ramp",
                desc: "Hit the captive ball to spell W-I-N-S-T-O-N and light the locks, then lock three balls at the center ramp.",
              },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "A skill shot is a bonus for your launch. Four ways to start a ball right.",
            rows: [
              {
                label: "Baba Yaga",
                target: "Right VUK",
                desc: "Launch so the ball drops straight into the right hole without touching anything: 1.5 million and the job starts.",
              },
              {
                label: "VIP Skill",
                target: "Red Circle Backdoor",
                desc: "Launch into the Red Circle club’s back door. It starts Excommunicado if that’s lit.",
              },
              {
                label: "MXV Skill",
                target: "Orbit → Ramp → Eject",
                desc: "Launch hard, then right orbit, right ramp, left hole: 10 million and ten bonus enemies.",
              },
              { label: "Car Skill", target: "Behind The Car", desc: "Premium only: launch behind the car to move toward the next car chase." },
            ],
          },
          button: {
            kicker: "Hold the button",
            title: "Action Button",
            lead: "The action button is on the front of the machine. Save it for the moments that matter.",
            rows: [
              {
                label: "Lights Out",
                target: "YAGA Lit",
                desc: "Spell Y-A-G-A in the lanes beside the flippers, then press it: the lights go out and everything scores double for 30 seconds.",
              },
              { label: "Add-A-Ball", target: "Tarasov Perk", desc: "Earned from the Tarasov job: hold it during any multiball to add a ball." },
              { label: "The Duel", target: "Crosshair", desc: "In The Duel, press it when the crosshair is dead center for up to 25 million." },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "Special Assignment",
            body: "The big end-game modes. Red Circle Reckoning comes first and lights early. Play every job, every rival fight or every multiball for The Staircase, then The Duel, then Special Assignment, which ends the game.",
            chip: "◆ Jobs · Battles · Multiballs",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Once an extra ball is lit, shoot the left hole to collect it.",
            rows: [
              { name: "Ten Enemies", body: "Defeat 10 enemies, with one ball or in multiball." },
              { name: "Three Jobs", body: "Start three jobs." },
              { name: "Be Seeing You", body: "Win your first rival fight. It’s awarded right away." },
              { name: "Gold Coins", body: "Collect 10 gold coins." },
              { name: "Red Circle Reckoning", body: "Finish it. It’s awarded right away." },
            ],
          },
        },
        {
          pageTitle: "Factions / Jobs",
          eyebrow: "Left Side Factions",
          proTip: "Before starting a job at the right hole, shoot a faction’s shot to choose who you work for.",
          key: "jobs",
          kicker: "Take The Contract",
          boxes: [
            {
              name: "The Bowery – Night Watch",
              target: "Left Eject",
              detail: "• Choose it: Shoot the left hole. • Goal: All seven shots light purple. Hit them all. A moving white shot pays double. • Bonus earned: 5 more seconds on every ball save.",
              faction: "The Bowery",
              job: "Night Watch",
            },
            {
              name: "New York Continental – Assassination",
              target: "Left Orbit",
              detail: "• Choose it: Shoot the left orbit. • Goal: Green shots light the captive ball. Hit it for a kill shot, five times. • Bonus earned: Ball saves at both outlanes.",
              faction: "New York Continental",
              job: "Assassination",
            },
            {
              name: "Osaka Continental – Security Detail",
              target: "Left Ramp",
              detail: "• Choose it: Shoot the left ramp. • Goal: Chase one blinking red shot around the playfield and hit it seven times. • Bonus earned: Multiballs last longer, once per ball.",
              faction: "Osaka Continental",
              job: "Security Detail",
            },
            {
              name: "High Table – VIP Award",
              target: "Red Circle",
              detail: "• Choose it: Shoot the Red Circle. • Goal: Hit the blinking 5 million countdown shot six times. The solid shot resets it. • Bonus earned: Your end-of-ball bonus starts at double every ball.",
              faction: "High Table",
              job: "VIP Award",
            },
          ],
        },
        {
          pageTitle: "More Factions / Jobs",
          eyebrow: "Right Side Factions",
          proTip: "Play three jobs to light an extra ball. Play all seven to light an end-game mode.",
          key: "jobs2",
          kicker: "Take The Contract",
          boxes: [
            {
              name: "Ruska Roma – Heist",
              target: "Center Ramp",
              detail: "• Choose it: Shoot the center ramp. • Goal: The small targets light yellow shots. Six of them light the finish. • Bonus earned: Extra help during Lights Out.",
              faction: "Ruska Roma",
              job: "Heist",
            },
            {
              name: "Marquis de Gramont – Gather Intel",
              target: "Right Orbit",
              detail: "• Choose it: Shoot the right orbit. • Goal: Six left or right ramp shots build a jackpot at the center ramp. • Bonus earned: Lights Out lasts 20 seconds longer.",
              faction: "Marquis de Gramont",
              job: "Gather Intel",
            },
            {
              name: "Tarasov Family – Task A Crew",
              target: "Right Ramp",
              detail: "• Choose it: Shoot the right ramp. • Goal: Build up the left orbit spinner’s value, then rip it four times. • Bonus earned: Add a ball to any multiball with the action button.",
              faction: "Tarasov Family",
              job: "Task A Crew",
            },
          ],
        },
        {
          pageTitle: "Adversaries",
          eyebrow: "Defeat Ten Enemies To Light",
          proTip: "Make half the shots and hit the blood marker target to escape with a jackpot, or keep fighting to multiply it up to 4 times.",
          key: "adversaries",
          kicker: "One-On-One",
          boxes: [
            {
              name: "Viggo",
              target: "Car & Captive Ball",
              detail: "• Goal: Hit the car or captive ball to light gold bonus shots, then hit them. • Win: 12 lit shots earns Be Seeing You (25 million and, the first time, an extra ball).",
              img: "assets/jw-viggo.jpg",
            },
            {
              name: "Kirill",
              target: "Red Circle",
              detail: "• Goal: Clear the red shots, which switch sides. Then the Red Circle pays their total. • Win: 12 shots.",
              img: "assets/jw-kirill.jpg",
            },
            {
              name: "Cassian",
              target: "Switch Frenzy",
              detail: "• Goal: Every switch builds the jackpot. One moving purple shot collects it. • Win: 6 jackpots.",
              img: "assets/jw-cassian.jpg",
            },
            {
              name: "Ares",
              target: "Roving Red Shot",
              detail: "• Goal: Find Ares. One red shot hops around. Bumpers and slingshots reveal it for a moment. • Win: 8 red shots.",
              img: "assets/jw-ares.jpg",
            },
            {
              name: "Zero",
              target: "Combos",
              detail: "• Goal: Chain light-blue shots in a row, then collect them at the car, captive ball or left hole (double there). • Win: 4 combos.",
              img: "assets/jw-zero.jpg",
            },
          ],
        },
        {
          pageTitle: "Car Chase Multiballs",
          eyebrow: "Bash The Car To Light",
          proTip: "The fourth chase, Bagarre a L’Étoile, scores the most on average. Hit the car to switch to it before you start.",
          key: "carchase",
          kicker: "The Car",
          boxes: [
            {
              name: "Helipad Showdown",
              target: "Chase 1",
              detail: "• Goal: Red shots power up the car jackpot, up to 4 times. Hit the car to collect it. • Big finish: 9 jackpots light a Super Jackpot at the car.",
            },
            {
              name: "Taxicab Chase",
              target: "Chase 2",
              detail: "• Goal: Hit the car within 15 seconds to lock in the jackpot value. Then hit the lit shots and the car for jackpots. • Big finish: 4 jackpots light a Super at the left orbit.",
            },
            {
              name: "Motorcycle Pursuit",
              target: "Chase 3",
              detail: "• Goal: Hit shots on one side, then the car to switch sides. • Big finish: 4 jackpots light the Super at the Continental.",
            },
            {
              name: "Bagarre a L’Étoile",
              target: "Chase 4",
              detail: "• Goal: Ramps light the car for jackpots, and orbits raise the multiplier. • Big finish: 4 jackpots set up four big Super Jackpots at the car.",
            },
          ],
        },
        {
          pageTitle: "Allies & Other Scoring",
          eyebrow: "Stack The Odds",
          proTip: "Lights Out stays lit until you use it, even after you lose the ball. Save it for a big job or multiball.",
          key: "other",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Akira",
              target: "Left Ramp",
              detail: "• Who: A helper (ally). Light her with the gold coin targets, then the left ramp. • Help: Moves all the enemies one shot to the right. Hold the left flipper to move them left.",
            },
            {
              name: "Katia",
              target: "Right Ramp",
              detail: "• Who: A helper. Light her with the gold coin targets, then the right ramp. • Help: Moves enemies onto the shots that are scoring right now.",
            },
            {
              name: "Lights Out",
              target: "Spell YAGA",
              detail: "• Light it: Spell Y-A-G-A in the lanes beside the flippers. • Use it: Press the action button. The lights go out and everything scores double for 30 seconds.",
            },
            {
              name: "Gold Coins",
              target: "Coin Targets",
              detail: "• How: Hitting the gold coin targets lights a random shot for a coin. • Reward: Each coin adds 1 million to your bonus, and ten light an extra ball.",
            },
            {
              name: "Marker Ball Save",
              target: "Left Standups",
              detail: "• How: Hit the targets on the left 5 times. • Reward: One outlane lights to save a drained ball. Tap the flippers to choose which side.",
            },
          ],
        },
        {
          pageTitle: "Wizard Modes",
          eyebrow: "Played In Order",
          proTip: "Red Circle Reckoning lights after just one job, one rival fight and one of each kind of multiball.",
          key: "wizards",
          kicker: "Big End-Game Modes",
          boxes: [
            {
              name: "Red Circle Reckoning",
              target: "Mini-Wizard",
              detail: "• Unlock it: Play one job, one rival fight and one of each kind of multiball. • Play: 4 balls for 60 seconds. Every shot pays 10 million, and the Red Circle 30 million. • Bonus: An extra ball when you finish.",
            },
            {
              name: "The Staircase",
              target: "Center Ramp",
              detail: "• Unlock it: Play every job, every rival fight or every multiball. • Play: Clear three floors of enemies, then fight back up the stairs with 2 balls.",
            },
            {
              name: "The Duel",
              target: "Action Button",
              detail: "• Unlock it: Finish the next set of goals. • Play: Keep both balls alive for double points, lock both, then press the action button when the crosshair is centered. Three rounds.",
            },
            {
              name: "Special Assignment",
              target: "Final Mode",
              detail: "• What: The final mode. • Play: You get 60 flips to clear every shot and find Iosef. Each enemy you defeat adds 6 flips. Each drain takes away 5. • Then: Beat Iosef and the game ends.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Stern · 2024",
          proTip: "Bonuses from the Security Detail and Task a Crew jobs can make any multiball last longer or add a ball.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Car Chase Multiball",
              target: "Left Orbit",
              detail: "Hit the car to light it at the left orbit. More car hits change which of the four chases is lit.",
              objective: "Four different chases to play. Each one you play adds a ball to the next.",
              jackpots: "The car jackpot starts at 2 million and grows with every car hit. Supers land at the car or left orbit.",
              tip: "Hit the car with one ball in play to build the jackpot before you start.",
            },
            {
              name: "Excommunicado Multiball",
              target: "Red Circle",
              detail: "Hit the Red Circle bumper and targets until the dance floor is full, then shoot the Red Circle.",
              objective: "First 15 seconds with one ball to build the jackpot, then a 2-ball multiball.",
              jackpots: "Hit the gold-lit shots. All six light the Super Jackpot at the Red Circle.",
              tip: "Premium: launch softly into the Red Circle during the first 15 seconds to lock balls and raise the Super.",
            },
            {
              name: "Deconsecrated Multiball",
              target: "Center Ramp",
              detail: "Hit the captive ball to spell W-I-N-S-T-O-N and light the locks, then lock three balls at the center ramp.",
              objective: "Score seven green jackpots to light the captive ball.",
              jackpots: "Then the captive ball pays Super Jackpots over and over for 15 seconds.",
              tip: "Defeat enemies during it. They make every jackpot bigger.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Collect gold coins. They light helpers, add 1 million each to your bonus, and ten light an extra ball.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Spawn First",
              detail: "• How enemies appear: Every ball starts with 5, and one more appears every 50 switch hits. Red Circle hits count as 4. • So: Build up enemies before you start a job.",
            },
            {
              name: "Pick Your Faction",
              detail: "• How: Before starting the job at the right hole, shoot the shot of the faction you want. • Why: Each faction gives a different bonus when you finish its job.",
            },
            {
              name: "Beat The Clock",
              detail: "• The rule: Jobs last 60 seconds, and every shot adds 3. • Bonus time: Hit the crate targets, then the right hole, for 30 more seconds, once per job.",
            },
            { name: "Use Your Allies", detail: "• How: Katia moves enemies onto the shots that are lit. • When: Right before a big job." },
            {
              name: "Save Lights Out",
              detail: "• The rule: Lights Out stays lit until you use it, even across balls. • So: Use it during a job or multiball for double points.",
            },
            {
              name: "Marker Save",
              detail: "• How: Hit the targets on the left 5 times. • Reward: An outlane ball save. Tap the flippers to choose which side.",
            },
          ],
        },
        {
          pageTitle: "Now Playing",
          eyebrow: "The Lockedown",
          proTip: "Play every job, every rival fight or every multiball to reach the end-game modes.",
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
      proTip: "Finishing a monster’s mode wins its instrument. Just starting all six modes, finished or not, lights Monster Bash Multiball.",
      pages: [
        {
          pageTitle: "Get To Know The Line-Up",
          eyebrow: "Chicago Gaming · Special Edition",
          proTip: "Round up six classic movie monsters and their instruments to form the scariest band since KISS.",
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
          proTip: "Start a monster’s mode, then start a multiball. The mode’s timer stops while the extra balls are in play.",
          key: "gameoverview",
          intro: "Monster Bash (originally Williams, 1998; this is Chicago Gaming’s remake) brings together Universal’s classic monsters: Dracula, Frankenstein, the Wolfman, the Mummy, the Bride of Frankenstein and the Creature from the Black Lagoon. They’ve formed a band, and you help them put on the concert of a lifetime.",
          bullets: [
            "Each of the six monsters has its own mode (a timed challenge). Finish it to win that monster’s instrument.",
            "Start all six modes, even if you don’t finish them, for Monster Bash, a 4-ball multiball (several balls at once).",
            "Collect all six instruments for Monsters of Rock, the final mode.",
            "Mode timers stop during multiball, so start a mode first, then a multiball.",
            "Hit the Phantom Flip targets and the machine will flip for you once.",
            "Every shot into the scoop (the hole that grabs the ball) gives a random prize.",
          ],
        },
        {
          pageTitle: "The Rundown",
          eyebrow: "Chicago Gaming · SE",
          proTip: "There are six monster modes, three multiballs, and Monsters of Rock as the grand finale.",
          key: "rundown",
          modes: {
            kicker: "On The Playfield",
            title: "Monster Modes",
            lead: "Six monsters, six modes. Finish each one to win that monster’s instrument for the band.",
            rows: [
              {
                label: "Creature Feature",
                target: "Black Lagoon",
                desc: "Shoot the Black Lagoon lane, then hit both loops, both ramps and the center lane before the timer runs out.",
              },
              {
                label: "Full Moon Fever",
                target: "The Loops",
                desc: "Four loop shots start it. Then hit four more loop shots for four countdown prizes.",
              },
              { label: "Ball & Chain", target: "Both Ramps", desc: "Shoot each ramp three times to start it, then three more times each to win." },
              {
                label: "Drac Attack",
                target: "Drac Standups → Scoop",
                desc: "Hit the red standup targets to spell D-R-A-C-U-L-A, shoot the scoop, then hit Dracula 5 times.",
              },
              {
                label: "Frankenstein",
                target: "Frank → Center Ramp",
                desc: "Hit Frankenstein 7 times to raise him, then shoot the center ramp to start his multiball.",
              },
              {
                label: "Mummy Mayhem",
                target: "Jets → Scoop",
                desc: "Hit the pop bumpers 60 times to light it at the scoop, then score 7.5 million in 45 seconds.",
              },
            ],
          },
          keyMultiballs: {
            kicker: "Balls Everywhere",
            title: "Key Multiballs",
            lead: "Multiball means several balls at once. Monster Bash has three.",
            rows: [
              {
                label: "Frankenstein Multiball",
                target: "Frank → Center Ramp",
                desc: "3 balls. Hit Frankenstein for Super Jackpots. Six win his keyboard.",
              },
              {
                label: "Mosh Pit Multiball",
                target: "Center Lane → Scoop",
                desc: "Shoot the center lane (the Mosh Pit) six times with no mode running, then shoot the scoop.",
              },
              { label: "Monster Bash", target: "The Scoop", desc: "Start all six monster modes for a 4-ball multiball." },
            ],
          },
          skills: {
            kicker: "At The Plunge",
            title: "Skill Shots",
            layout: "table",
            lead: "A skill shot is a bonus for where your launch lands.",
            rows: [
              {
                label: "Skill Shot",
                target: "D-I-G Lanes",
                desc: "Land the ball in the lit D-I-G lane at the top for points and a Monster Bomb. The flippers move which lane is lit.",
              },
            ],
          },
          button: {
            kicker: "No button here",
            title: "Phantom Flip",
            lead: "This machine has no action button. Instead, hit the three Phantom Flip targets and the game takes a shot for you from the inlane.",
            rows: [
              { label: "Phantom Flip", target: "Three Targets", desc: "Seven hits on the three Phantom Flip targets earn two Phantom Flips." },
              {
                label: "Monster Bombs",
                target: "Skill Shot · Mosh Pit",
                desc: "Each Monster Bomb gives you one free shot toward its monster’s mode.",
              },
            ],
          },
          wizard: {
            kicker: "The End Game",
            title: "Wizard Mode",
            name: "Monsters of Rock",
            body: "The grand finale. Finish all six monster modes to win every instrument, then shoot the scoop. It’s a 4-ball multiball that pays at least 55 million just for starting, and 50 million more if you never started Monster Bash.",
            chip: "◆ Collect all 6 instruments",
          },
          tableTips: {
            kicker: "Earn Another Ball",
            title: "Extra Balls",
            layout: "bullets",
            proTip: "Every time you play Monster Bash, the monster extra ball becomes available again.",
            rows: [
              { name: "Monsters", body: "Collect enough monsters (usually 3)." },
              { name: "Mosh Pit", body: "Make 12 shots into the center lane (the Mosh Pit)." },
              { name: "Scoop", body: "Sometimes a random prize from the scoop." },
              { name: "Collect It", body: "Shoot the scoop." },
            ],
          },
        },
        {
          pageTitle: "The Monsters",
          eyebrow: "Win The Instruments",
          proTip: "Hit the two red Drac and Attack targets to spell D-R-A-C-U-L-A and light Drac Attack. D-R-A is already lit to start.",
          key: "monsters",
          kicker: "One Mode Each",
          boxes: [
            {
              name: "Frankenstein",
              target: "Frank → Center Ramp",
              detail: "• Start: Hit Frankenstein 7 times to raise him, then shoot the center ramp. • Play: A 3-ball multiball. • Win his keyboard: Six Super Jackpots at Frank. • Second chance: Miss it and you get 15 seconds of one-ball Frank.",
              img: "assets/mb-frankenstein.jpg",
            },
            {
              name: "Dracula",
              target: "Drac Standups → Scoop",
              detail: "• Start: Spell D-R-A-C-U-L-A on the red targets, then shoot the scoop. • Goal: Hit Dracula 5 times. Each hit resets the 30-second timer. • Tip: Hitting him while he’s moving scores double.",
              img: "assets/mb-dracula.jpg",
            },
            {
              name: "Wolfman",
              target: "The Loops",
              detail: "• Start: Four loop shots. • Goal: Four more loop shots collect countdown prizes worth 1, 2, 3 and 4 million. • Win: All four wins his drums. The ball has to go all the way around.",
              img: "assets/mb-wolfman.jpg",
            },
            {
              name: "The Bride",
              target: "Both Ramps",
              detail: "• Start: Shoot each ramp three times. • Goal: Three more shots to each ramp within 30 seconds. The center lane resets the timer. • Win: Her microphone, and ramps keep paying until time runs out.",
              img: "assets/mb-bride.jpg",
            },
            {
              name: "The Creature",
              target: "Black Lagoon",
              detail: "• Start: Four shots into the Black Lagoon lane. • Goal: Hit both loops, both ramps and the center lane. You have 20 seconds for each one. • Tip: The Black Lagoon counts as a shot. • Win: His saxophone.",
              img: "assets/mb-creature.jpg",
            },
            {
              name: "The Mummy",
              target: "Jets → Scoop",
              detail: "• Start: Hit the pop bumpers 60 times, then shoot the scoop. • Goal: Score 7.5 million in 45 seconds. Pop bumpers score triple. • Win: His bass, plus a bonus for time left.",
              img: "assets/mb-mummy.jpg",
            },
          ],
        },
        {
          pageTitle: "Bonus Toys",
          eyebrow: "Points Between The Monsters",
          proTip: "Each instrument you win lights every main shot for a bonus.",
          key: "bonusToys",
          kicker: "Everything Else",
          boxes: [
            {
              name: "Monster Bombs",
              target: "Skill Shot · Mosh Pit",
              detail: "• What: One for each monster: garlic, silver bullet, spear gun and more. • Earn them: From skill shots and the center lane. • Use: Each one gives a free shot toward its monster’s mode.",
              img: "assets/mb-bombs.jpg",
            },
            {
              name: "Instrument Bonus",
              target: "All Major Shots",
              detail: "• When: Right after you win an instrument. • Payoff: Every main shot lights for 900,000 or more.",
            },
            {
              name: "Scoop Awards",
              target: "The Scoop",
              detail: "• How: Every shot into the scoop gives a random prize. • Prizes: Points, a lit extra ball, or a head start on a monster’s mode.",
            },
            {
              name: "Extra Balls",
              target: "Mosh Pit · Scoop",
              detail: "• Ways: The 12th and 30th shot into the center lane, starting 3 monster modes, or a scoop prize. • Collect: Shoot the scoop.",
            },
          ],
        },
        {
          pageTitle: "Multiball Overview",
          eyebrow: "Chicago Gaming · SE",
          proTip: "Start a monster mode first. Its timer stops for the whole multiball.",
          key: "multiball",
          kicker: "Balls Everywhere",
          labels: { start: "How to Start", objective: "Objective", jackpots: "Jackpots", tips: "Scoring Tips" },
          boxes: [
            {
              name: "Frankenstein Multiball",
              target: "Frank → Center Ramp",
              detail: "Hit Frankenstein 7 times to raise him, then shoot the center ramp.",
              objective: "3 balls. The main shots score jackpots.",
              jackpots: "Hitting Frank scores the Super Jackpots. Six win his keyboard.",
              tip: "Make two or three jackpots before hitting Frank for a double or triple Super.",
            },
            {
              name: "Mosh Pit Multiball",
              target: "Center Lane → Scoop",
              detail: "Shoot the center lane (the Mosh Pit) six times with one ball and no mode running, then shoot the scoop.",
              objective: "2 balls. More center lane shots add up to two more.",
              jackpots: "Ten shots to Frank pay the Super. Then his five red targets pay a triple Super.",
              tip: "Add balls early with the center lane. It’s easier from the right flipper.",
            },
            {
              name: "Monster Bash",
              target: "The Scoop",
              detail: "Start all six monster modes, finished or not. A mode counts the moment it starts.",
              objective: "4 balls. Every monster’s shot pays 2 million.",
              jackpots: "The center lane pays a Bash Jackpot, up to 7.5 million.",
              tip: "This can be the biggest score of the game. Win your last instrument during it and Monsters of Rock starts right away.",
            },
          ],
        },
        {
          pageTitle: "Strategy & Tips",
          eyebrow: "Play It Smart",
          proTip: "Sixty pop bumper hits light Mummy Mayhem at the scoop.",
          key: "strategy",
          kicker: "House Advice",
          boxes: [
            {
              name: "Timers Stop",
              detail: "• The rule: Mode timers stop during multiball. • So: Start a monster mode, then a multiball, and finish the mode while the timer is frozen.",
            },
            {
              name: "Complete, Don’t Just Start",
              detail: "• The rule: Only a finished mode wins the instrument you need for Monsters of Rock. • So: Starting is enough for Monster Bash, but finish modes for the finale.",
            },
            {
              name: "Rock Before You Bash",
              detail: "• The bonus: Start Monsters of Rock before you’ve ever started Monster Bash and you get 50 million extra. • Hard, but worth it.",
            },
            {
              name: "Phantom Flip",
              detail: "• How: Hit the three Phantom Flip targets 7 times. • Reward: Two Phantom Flips at the inlanes. The game takes the shot for you.",
            },
            {
              name: "Bank The Bombs",
              detail: "• What: Monster Bombs give a free shot toward their monster. • Tip: They go to whichever running mode is closest to done.",
            },
            {
              name: "Frank Last",
              detail: "• How: Start Frankenstein’s multiball while at least two other modes are running. • Why: The multiball freezes their timers so you can finish them.",
            },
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
    }
  ],
};

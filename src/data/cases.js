// Case studies in the newer layout (same structure as Tencent, Homi and Story Bricks):
// title, intro and facts, a hero, then numbered sections with the label on the left.
// Text is copied from the Framer pages. Images are files in public/framer/images.
//
// Block types:
//   { p: "text" }                       body paragraph (grey)
//   { lead: "text" }                    larger white statement
//   { h: "Subheading" }                 white subheading
//   { label: "Option A" }               small grey caps label
//   { list: ["a", "b"] }                bullet list
//   { img: "file.png", cap?: "caption" }
//   { imgs: ["a.png", "b.png"], cols?: 2, caps?: [...] }
//   { video: "file.mp4" }               plays muted in a loop when on screen
//   { yt: "videoId", start?: 15 }       YouTube player
//   { cards: [{ img?, title, text }], cols?: 3 }

export const cases = {
  moomoo: {
    title: "Moomoo",
    intro: "During my internship at Moomoo’s User Experience Design Center, I contributed to Moomoo NX, a desktop trading platform within Moomoo’s ecosystem of 28M+ investors. My work spanned interface and icon design, reusable components, and data-visualization standards, helping translate dense real-time data and regulatory requirements into a scalable design system.",
    meta: [["Project type", "Internship"], ["Year", "2023"], ["Skill", "Figma | Design system"], ["Role", "UI/UX designer"]],
    hero: { video: "RSwgULlK71ln7yCii5iLxRNLbM.mp4" },
    sections: [
      { id: "context", label: "Context", blocks: [
        { p: "Moomoo is an investment and trading platform that empowers global investors with pro-grade, easy-to-use tools, data, and insights." },
      ] },
      { id: "redesign", label: "New design for desktop", blocks: [
        { p: "When I joined Moomoo as a UI/UX design intern, the team was developing Moomoo NX (Next Generation), a complete redesign of its existing trading platform. The goal was to create a fresh visual identity and rethink how traders navigate complex market data through clearer visualization and more intuitive workflows." },
        { imgs: ["pmqPuqPekfJ04qWA8Xuf2Yy3XY.png", "29HeVwCnABDXkadaoa86NPwrs8.png"], caps: ["Moomoo — Previous version", "Moomoo NX — Redesign"] },
      ] },
      { id: "highlights", label: "Moomoo NX", blocks: [
        { p: "Highlights I designed for Moomoo NX" },
        { img: "KOVlgOHNIQsVQQk9mbMslVxxKM.png" },
      ] },
      { id: "large-screen", label: "Design for large screen", blocks: [
        { p: "Different from mobile app, one of the most engaging parts of my internship was defining how the UI scales and adapts to custom window sizes on large screens." },
        { img: "MMEsmyH7GTkVqKcbbHegyDHRJ1M.png" },
        { img: "guNrTJvFnitEyNN5yMjwrrfHIcs.png" },
        { img: "2qDHvWrEBtr6AftqVXfFKXVmSA.png" },
      ] },
      { id: "icons", label: "Icon design", blocks: [
        { p: "To bring a fresh look to Moomoo NX’s navigation, I also explored a range of icon styles alongside the interface design, refining their visual treatment to improve clarity and cohesion." },
        { img: "3Z4Skbhf2DFxC9DoZnzX7jWUcLI.png" },
      ] },
      { id: "domain", label: "Designing for a specialized domain", blocks: [
        { p: "As product designer, especially in the area of stock trading software that requires deep expertise, I initially knew very little about stock and options trading." },
        { p: "However, when designing market analysis and trading orders, I was faced with the problem of information presentation trade-off." },
        { p: "For example, when the screen size is at its minimum and cannot accommodate all the main information, what information should be presented first?" },
        { img: "xnizkEgDrIrBB4CtAmUrJ9AQgI.png" },
      ] },
    ],
    next: "pocketpal",
  },

  poetree: {
    title: "Poetree",
    intro: "Poetree is an interactive system that allows plants to express their internal states through printed poetry. Each plant generates a physical diary entry that reflects its current condition, personality, and emotional state.",
    meta: [["Project type", "Technology & art"], ["Year", "2025"], ["Technologies", "ESP32 | LLM"], ["Role", "Designer | Engineer"]],
    hero: { img: "8zwdpnI0ft4zgVxnMldUT3Oeb0.jpeg" },
    sections: [
      { id: "concept", label: "Concept", blocks: [
        { p: "Plants constantly sense and respond to their environment, yet their experiences remain largely invisible to us." },
        { p: "POETREE explores a different approach to human–plant interaction: instead of dashboards or charts, it uses AI as an interpretive layer, transforming raw sensor data into poetic language that humans intuitively understand." },
        { imgs: ["1BjIQFiQOwqTiywZsNIfGNzMxBk.jpg", "uibrf0iis93epTcElElM8nIqWPM.jpg"] },
      ] },
      { id: "system", label: "System", blocks: [
        { p: "Each POETREE unit consists of:" },
        { list: ["A live plant", "A soil moisture sensor", "An ESP32 microcontroller", "A thermal printer", "A plant-specific AI prompt defining personality and voice"] },
      ] },
      { id: "personality", label: "Plant personality", blocks: [
        { cards: [
          { title: "Orchid", text: "Personality: Resilient, composed, quietly defiant\nVoice: Chinese modern poetry\nEmotional mapping: Dryness evokes restraint and endurance, while overwatering produces tension and frustration" },
          { title: "Monstera", text: "Personality: Bold, adventurous, playful, slightly chaotic\nVoice: English free verse\nEmotional mapping: Reacts dramatically to extremes, and embraces excess with humor" },
          { title: "Umbrella Tree", text: "Personality: Gentle, reflective guardian\nVoice: Calm, philosophical English poetry\nEmotional mapping: Seeks balance and stability, responding softly" },
        ] },
        { img: "TBCvDmqP7n5E2rf4QURvvS4IdI.png", w: "half" },
      ] },
      { id: "demo", label: "Demo", blocks: [
        { yt: "snmvlwztDQY", start: 15 },
        { img: "3UVCBakecaKLguSXSO7oIxm3zuU.gif" },
      ] },
    ],
    next: "listen-to-nature",
  },

  "listen-to-nature": {
    title: "Listen to Nature",
    intro: "Listen to Nature is an audio-reactive visualization project that captures and interprets the soundscapes of three distinct mountains, transforming natural audio into evolving, generative visuals in TouchDesigner to reveal patterns, rhythms, and atmospheres that are otherwise invisible to the ear.",
    meta: [["Project type", "Interactive art"], ["Year", "2023"], ["Technologies", "TouchDesigner"], ["Role", "Designer"]],
    hero: { yt: "5qY0ikCp3hY" },
    sections: [],
    next: "random-fluctuation",
  },

  "ar-simonsays": {
    title: "AR Simon Says",
    intro: "Simon Says is a classic memory game based on observing and repeating sequences. In this project, I explored how augmented reality can transform a familiar game into a spatial and musical experience.",
    meta: [["Project type", "AR game"], ["Year", "2025"], ["Technologies", "Unity | ArUco marker | C# | Image tracking"], ["Role", "XR designer & developer"]],
    hero: { yt: "f2w_qvz83kw" },
    sections: [
      { id: "surface", label: "AR surface detection", blocks: [
        { p: "The system scans the environment to detect horizontal surfaces. Semi-transparent planes visualize where the game can be placed." },
        { img: "AinQk79pE6tyZtoabPwLqIxJzo.jpg" },
      ] },
      { id: "gameplay", label: "Pattern memory gameplay", blocks: [
        { p: "The game flashes a sequence of colored pads." },
        { label: "Players must" },
        { list: ["Observe the pattern", "Repeat the sequence by tapping pads"] },
        { label: "Each round" },
        { list: ["Adds one additional step", "Increases difficulty"] },
        { p: "This creates a progressive challenge loop." },
        { img: "jVlSG4DyZC5HDTe8XlDC3O5wo.gif" },
      ] },
      { id: "song", label: "Song mode", blocks: [
        { h: "AR image tracking" },
        { p: "This is the most interesting feature." },
        { p: "When the camera detects a printed Twinkle Twinkle Little Star marker, the game switches modes. Each pad corresponds to a note in the melody. This transforms the game into a playable musical interface. Removing the marker returns the game to normal gameplay." },
        { video: "2ocYo7VA60SKvxJxKaJNvWnWE4.mp4" },
      ] },
    ],
    next: "random-fluctuation",
  },

  "ar-effects": {
    title: "Instagram AR Effects",
    intro: "I designed many AR effects, implemented in Blender and Meta Spark Studio, viewed and used by 170k+ users on Instagram.",
    meta: [["Project type", "AR entertainment"], ["Year", "2023"], ["Technologies", "Spark Studio | Blender"], ["Role", "Designer"]],
    hero: { img: "1x9k85Wzjwmxb9Hnf9nGqbMbN0g.png" },
    sections: [
      { id: "effects", label: "Effects", blocks: [
        { imgs: ["EJPA6gYmBJsalArwrGOWzq1jmY.png", "sRIbjz1MCSffPvL6KtFVOnk6MGg.png", "z9VDIAoTg8hnX9L98CRpsM7N2k.png", "1Hs4oMycuigmbjjjPaRNfcOp4.png", "KkmYziUMcj0eR6HZIFVWHWPVpCo.png", "wfhSGFMtZVzWkhY0vccjbLdPGk.png"], cols: 3 },
      ] },
      { id: "next-steps", label: "Looking ahead", blocks: [
        { p: "Although Meta Spark Studio has been discontinued and my AR effects can’t be tested for now, I’m excited to continue exploring the creative possibilities of entertainment technology and pushing the boundaries of digital interaction and storytelling." },
        { lead: "Do what’s fun!" },
      ] },
    ],
    next: "random-fluctuation",
  },

  "milk-plastic": {
    title: "Milkplastic",
    intro: "Milk-derived bioplastics as an eco-friendly material for designing innovative pet toys. Harnessing casein, the primary protein in milk, we transform what would otherwise be waste into safe, durable, and biodegradable toys that cater to a pet's natural instinct.",
    meta: [["Project type", "Bio-material"], ["Year", "2024"], ["Team member", "Chenchen Li"], ["Role", "Designer"]],
    hero: { img: "gg858hl7NYEJErHwhJzPmPVyNU.png" },
    sections: [
      { id: "background", label: "Background", blocks: [
        { lead: "116M tons of milk are wasted every year, accounting for about 8.5% of total milk production." },
        { p: "In terms of impact per unit, milk waste has a larger environmental footprint than many plant-based food products." },
      ] },
      { id: "bioplastic", label: "Bio plastic", blocks: [
        { p: "Bioplastics are sustainable materials derived from renewable biological sources like plants or waste products." },
        { p: "Milk plastic is a sustainable and biodegradable material made from milk's natural protein, casein." },
      ] },
      { id: "insights", label: "Insights", blocks: [
        { p: "When milk micelles come into contact with acid, it results in coagulation which enables the formation of milk plastic." },
        { cards: [
          { title: "Naturally antibacterial properties", text: "Casein, inherently exhibits antimicrobial activity. It can inhibit the growth of certain bacteria on the product surface" },
          { title: "Biodegradability with controlled durability", text: "Milk plastic can be engineered to balance durability, making it ideal for product that need to withstand moderate wear" },
          { title: "High protein content mimics edible appeal", text: "Milk plastic retains trace protein characteristics, dogs are naturally attracted to protein-based materials due to carnivorous instincts" },
          { title: "Conclusion", text: "Milk plastic’s customizable, antimicrobial, biodegradable, and protein-based properties stands out as an innovative choice for dog toys" },
        ], cols: 2 },
      ] },
      { id: "toy", label: "Pet toy design", blocks: [
        { h: "Characteristics of milk plastic" },
        { list: ["Non-toxic", "Biodegradable", "Sturdy enough to withstand constant biting"] },
        { h: "Dog toys can be made out of milk plastic" },
        { p: "Each toy addresses specific needs—dental health, physical exercise, and mental stimulation while supporting sustainability." },
        { cards: [
          { img: "0sDhWnIMBegOahzADqe0JjkzTY.png", title: "Puzzle toy" },
          { img: "jNtAdVwTFHC0aBvZ9nhFqj8bOQ.png", title: "Chew toy" },
          { img: "oAsyA0pgy7yRcJF380SPg9s1rRU.png", title: "Tug toy" },
        ], contain: true },
      ] },
      { id: "experiment", label: "Experiment", blocks: [
        { cards: [
          { img: "QB2ihe0k3YJmrgrDx3zMSEYJOmc.png", title: "1 Heat the milk", text: "Heat milk in a saucepan until the milk is steaming" },
          { img: "X8VfL9c9SX986BpRLEtyZkjMflw.png", title: "2 Add vinegar", text: "The milk will curdle, forming lumps (curds) and liquid" },
          { img: "locFK8NPx8clsKdxfRSTLTnu8PQ.png", title: "3 Strain the mixture", text: "Pour the mixture through a strainer to separate the curds" },
          { img: "MlTZrms2oHTmaNmIm12qARNCSQY.png", title: "4 Mold the plastic and dry", text: "Knead the curds together into a dough-like consistency" },
        ], cols: 2 },
        { h: "Challenge" },
        { p: "The loose structure of the protein makes it challenging to mold milk plastic into a durable, rigid form, as it tends to crack easily when dry." },
        { img: "0WnGENMQ3cIUUFxBIyhUzsqCmg.png", w: "half" },
      ] },
      { id: "solution", label: "Solution", blocks: [
        { p: "Instead of shaping the milk plastic while it's moist, we decided to dry it and grind it into powder and then mix the milk plastic powder with gelatin to create a durable object." },
        { imgs: ["TfVsCDLXxj3QZWwQKFVnESKEc.png", "fSHaIUewVmM1DaJYYSPB4Z60c.jpg", "cZd91Aj3UnNH8JJCVptMEXwYEoM.jpg", "lRPuXorsIs61Zs2Wvj6N2mknepU.png"], cols: 2 },
      ] },
      { id: "final", label: "Final product", blocks: [
        { img: "I7A6BlBkYtVyLj2AMM6H6fJY.png" },
        { img: "XFpMLAAPzChHe6XWUw9S8zYdoMI.png" },
        { img: "zyOSNkPL8J2Gm1VCqNugFjgAx8.png" },
        { img: "HkbW928az0aIYPX3kjGARo2M4b8.png" },
      ] },
    ],
    next: "homi",
  },

  echoverse: {
    title: "Echoverse",
    intro: "Immersive VR-based rhythm and exploration game designed to support children with Developmental Coordination Disorder (DCD). The game combines the mechanics of sound exploration and musical rhythm challenges to improve motor coordination, balance, and listening.",
    meta: [["Project type", "VR game"], ["Year", "2024"], ["Skill", "Meta Quest VR headset | Unity | 3D environment"], ["Role", "Technical art"]],
    hero: { img: "cJSTqcgtR7wcpgZ6WKnO82VJRQ.png" },
    sections: [
      { id: "dcd", label: "What is DCD", blocks: [
        { p: "Developmental co-ordination disorder (DCD) is estimated to affect about 5-6% of school-aged children." },
        { cards: [
          { title: "Impact on daily activities", text: "The difficulties interfere with activities of daily living, school performance, or work" },
          { title: "Motor skill impairment", text: "Difficulty with fine motor skills and gross motor skills (e.g., running, jumping, throwing)" },
          { title: "Persistence of difficulties", text: "The challenges often extend into adolescence and adulthood" },
        ] },
      ] },
      { id: "treatment", label: "Treatment methods", blocks: [
        { cards: [
          { img: "O84fq5VMbMTAgRU9OljKBY4z4.jpg", title: "Occupational Therapy (OT)", text: "Emphasizes identify specific difficulties by breaking complex activities into smaller steps" },
          { img: "ms3cnDWFDXvnGWowOPqEgVZIhw.webp", title: "Physical Therapy", text: "Focuses on improving fundamental motor skills and addressing sensory or physical perception issues" },
          { img: "uWKGFMZ3PtmUx9If4HHOIQSqxc.jpg", title: "Task-Adaptive Approach", text: "Emphasizes building confidence by focusing on child’s strengths and adapting tasks to suit needs" },
        ] },
        { lead: "Treatments for DCD address challenges in motor control, highlighting the vital role of movement in daily life and development." },
      ] },
      { id: "vr", label: "VR intervention", blocks: [
        { h: "VR intervention to improve motor control" },
        { cards: [
          { img: "IijW81QtnVHA8Iyp77KceoLgjXU.png", title: "Body function-oriented", text: "Improving specific body functions underlying motor deficits, such as balance exercises on a wobble board" },
          { img: "R5UEuGsXTmavWTeohEfjkJ3LfU.png", title: "Activity-oriented", text: "Improving specific body functions underlying motor deficits, such as balance exercises on a wobble board" },
          { img: "jYZ42HDn0L0XstahLo6zXsURZaY.png", title: "Participation-oriented", text: "Enhance participation in everyday activities, using role-play to help children participate in activities" },
        ], contain: true },
        { h: "How VR improves motor abilities" },
        { cards: [
          { img: "4LoBG7kh7z4N42IeaiCaOH6Jv4.png", title: "Action planning", text: "Provides interactive tasks that train children to strategize and plan movements" },
          { img: "RhsMJDwMtEk8ppQDyFS7j0oM0BE.png", title: "Motor imagery", text: "Mentally rehearse movements, improving ability to predict real-life actions" },
          { img: "gg1pQtk38hnEBpX7bu1SqRYTdio.png", title: "Multisensory", text: "Engages visual, auditory and kinesthetic senses, aiding in sensory processing" },
          { img: "Jl6CID6PcVb713WNtAhXmV24Fs.png", title: "Anticipatory control", text: "Mentally rehearse movements, improving ability to predict real-life actions" },
        ], cols: 4, contain: true },
      ] },
      { id: "persona", label: "Persona", blocks: [
        { cards: [
          { img: "sMzdNzpqy1PzYjkf3KuDbmLinIo.png", title: "Jack, 12", text: "Struggles with balance, coordination, and basic activities (e.g., bike riding, running).\nAvoids physical activities, leading to reduced social interaction and fitness." },
          { img: "QDdXgxNsKoLvoXuNNVNJhYKx0.png", title: "Jenny, 12", text: "Born prematurely; delayed milestones like walking and riding a bike.\nLow self-esteem due to teasing and poor performance in activities." },
        ], cols: 2, contain: true },
      ] },
      { id: "ideation", label: "Ideation", blocks: [
        { cards: [
          { img: "Qhtv3PyFbfYGvCcr27Lv2ze3V0.png", title: "Nature calming influence", text: "Children thrive in environments where they can participate at their own pace, without the pressure of competition" },
          { img: "lyO8llGf1lfvMNPmK0kgBqsDk.png", title: "Motor skill challenges", text: "Improving specific body functions underlying motor deficits, such as balance exercises on a wobble board" },
          { img: "2pktOs3IC1rV6OU4IeyROA5SgOA.png", title: "Rhythmic movement", text: "Rhythmic activities, such as following beats, were noted for their ability to improve motor coordination and build confidence" },
        ], contain: true },
        { lead: "Children with DCD often feel overwhelmed by traditional exercises but enjoy playful activities. Instructors highlighted the therapeutic benefits of nature for relaxation and motor coordination." },
      ] },
      { id: "flow", label: "Game flow", blocks: [
        { img: "jKtu3sDBntOvIR182HcEhT8x0.png" },
        { cards: [
          { title: "Nature exploration tasks", text: "Users are given a checklist with nature-related objectives, such as discovering specific animals and plants" },
          { title: "Rhythmic game", text: "As users explore, they may encounter obstacles or events that trigger rhythmic mini-games" },
          { title: "Exploration & guided path", text: "Roam the environment freely to complete tasks at their own pace, or follow a designated route to find objectives" },
        ] },
        { img: "IXp1RfmyEj6LMcOditZ9ncFcHM.png" },
      ] },
      { id: "art", label: "Game art", blocks: [
        { img: "i8to195NG09d0o4eyPSZp9iqo.png" },
      ] },
      { id: "final", label: "Final game", blocks: [
        { imgs: ["2k9QbbPCh8op9vHILswOlUEOI.png", "jsGAgdqnz1CbUedt4BZKsMnMQA.png", "AACxPdNyhVwXbUtQ2BoSsWUu5Xw.png", "1P2Mi8V89SXNH9C5zlaeCgtaX0.png", "p0Rf55EPYx2xr8RHaSM4Iy8Dmc.png", "R3HMr0FhIvq6va6nedoXu8vve48.png", "nmVvOHLIyp2ZwCXyspi833xPFsY.png", "fskGPB2HQZ8IT6qtiXYlkwo8Wg.png", "kqbqaBhnNNspTeBpgWp0dpoYw3A.png", "BBkMEb7qBhcHqRWpJmbAiHFpY.png", "i2PFhshPUzpL4KrVlomxn7HU.png", "q1jKKbdLOjEY9JmFp2kTmM3T4.png"], cols: 4 },
        { yt: "U8b9iElR9gQ" },
      ] },
    ],
    next: "milk-plastic",
  },

  "random-fluctuation": {
    title: "Random Fluctuation",
    intro: "Interactive web-based visualization of Brownian motion.",
    meta: [["Project type", "Interactive art"], ["Year", "2023"], ["Technologies", "HTML | p5.js"], ["Role", "Designer & engineer"]],
    hero: { img: "3SiZOgnevz61EXa4CFedPlgpKKc.gif" },
    link: { label: "Visit the website ↗", href: "https://aaalistarx1.github.io/RandomFluctuation/" },
    sections: [
      { id: "brownian", label: "Brownian motion", blocks: [
        { p: "Brownian motion is the random motion of particles suspended in a fluid (a liquid or a gas) resulting from their collision with the fast-moving atoms or molecules in the gas or liquid. This transport phenomenon is named after the botanist Robert Brown." },
        { lead: "Just like the randomness in our life philosophy." },
      ] },
      { id: "time", label: "Time based change", blocks: [
        { p: "The background changes with the current time of the day." },
        { imgs: ["DhMfLXKa7TJnZc0ZN39U6woIc.png", "M5raAjDgEMMXE8ayq662AKj8.png", "uBOuEj1Q4GGjLbcYQsbiE4J88.png", "DF3NUX7UTtVV9oUIiwoAnkavlmE.png", "XzHVBmPm2ZJnSnLo3CxGDgbzOQ.png", "wuFwRoFWYlmIVD7MsiSkjtvYgvU.png", "MiLOkMykRf9Hk1f72IT6WQlqAQM.png"], cols: 2 },
      ] },
    ],
    next: "poetree",
  },
};

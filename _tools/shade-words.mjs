// The words of the four shade pages. After a change, run: node _tools/shade-pages.mjs
// {icy-cool}, {silver-ash}… inside an answer become a link to that shade.
// House rules: the time is always 1 to 5 minutes, no claims about damage, hair loss or growth, and no Amazon ratings.

export const UPDATED = "2026-12-20"; // the day these words last changed

export const FORMULA = "Argan oil, biotin and pro-vitamin B5. No parabens, no salt";

const TINT = "If you see a tint, it usually softens with your next wash.";
const AGAIN = (tone) => `Whenever the ${tone} comes back, after your usual shampoo. If your hair starts to look cooler than you like, skip it for a few washes.`;

export const PAGES = {
  "blonde-pearl": {
    title: "Purple Mask for Brassy Blonde Hair | Blonde Pearl, Blondz Only",
    description: "Blonde Pearl is a purple toning mask that takes the yellow out of highlighted or bleached blonde hair. 1 to 5 minutes on damp hair, then rinse.",
    kicker: "Blonde Pearl, purple toning mask",
    h1: ["Takes the yellow out of", "blonde hair"],
    lede: "For highlighted or bleached hair that has gone yellow or brassy. In 1 to 5 minutes, Blonde Pearl leaves a soft, warm ivory-pearl blonde.",
    facts: [
      ["Made for", "Highlighted or bleached blonde hair that turns yellow or brassy"],
      ["Takes out", "Yellow and brassy tones"],
      ["Pigment", "Purple"],
      ["Leaves", "A soft, warm ivory-pearl blonde"],
      ["Time", "1 to 5 minutes on damp hair, after shampoo"],
    ],
    bottle: "Rubio Marfil",
    wheel: { turn: 0, on: [0, 6], top: "Yellow", bottom: "Purple" },
    whyTitle: "Why purple takes out yellow",
    why: [
      "Bleach lifts your natural color and leaves the warm part behind. While the salon toner holds, you don't see it. As it washes out, the yellow comes back.",
      "Purple and yellow sit opposite each other on the color wheel, so they cancel out. Blonde Pearl leaves purple pigment on the hair and the yellow stops showing. It deposits tone and does not lighten, so your blonde stays at the same level.",
    ],
    steps: [
      "Blonde Pearl squeezed into a gloved palm, next to long hair with brassy tones",
      "Gloved hands working Blonde Pearl through long hair",
      "Soft ivory-pearl blonde waves seen from the back, after Blonde Pearl (illustrative)",
    ],
    tip: "Start with 1 to 2 minutes. The longer you leave it on, the more intense the tone, so add time on your next wash if you want more.",
    faq: [
      ["Is Blonde Pearl right for my hair?", "Yes, if your hair is highlighted or bleached, it looks yellow or brassy, and you like a warm blonde. For platinum or gray hair, choose {icy-cool}. If what you see is orange, choose {silver-ash}."],
      ["Will it lighten my hair?", "No. It deposits tone and does not lighten. Your blonde can look brighter because the yellow is gone, but the level is the same."],
      ["How often should I use it?", AGAIN("yellow")],
      ["Can it turn my hair purple?", `The pigment is strong, and very light or porous hair can pick up a tint if the mask stays on too long. Start with 1 to 2 minutes. ${TINT}`],
      ["Is it a mask or a purple shampoo?", "It is a mask. Wash with your usual shampoo first, then work the mask through damp hair, wait and rinse."],
      ["Is Blonde Pearl the same as Rubio Marfil?", "Yes. Rubio Marfil is the Spanish name printed on the bottle. Amazon lists it as Blonde Pearl."],
    ],
  },

  "icy-cool": {
    title: "Purple Mask for Yellowed Gray Hair | Icy Cool, Blondz Only",
    description: "Icy Cool Blonde is an intensive purple mask that takes the yellow out of gray, white and platinum hair. 1 to 5 minutes on damp hair, then rinse.",
    kicker: "Icy Cool Blonde, intensive purple mask",
    h1: ["Takes the yellow out of", "gray and platinum hair"],
    lede: "For gray, white, platinum and very light blonde hair that has turned yellow. In 1 to 5 minutes, Icy Cool Blonde leaves a clean silver or a bright, icy platinum.",
    facts: [
      ["Made for", "Gray, white, platinum and very light blonde hair (levels 9 to 10) that has turned yellow"],
      ["Takes out", "Yellow tones"],
      ["Pigment", "Intensive purple"],
      ["Leaves", "Clean silver on gray hair, icy platinum on very light blonde"],
      ["Time", "1 to 5 minutes on damp hair, after shampoo"],
    ],
    bottle: "Canas Plata, Silver Gray",
    wheel: { turn: 0, on: [0, 6], top: "Yellow", bottom: "Purple" },
    whyTitle: "Why purple takes the yellow out of gray hair",
    why: [
      "Gray and white hair has little or no pigment of its own, so any yellow shows. Sun, heat styling and minerals in the water can all leave some behind. Platinum has the same problem once its toner washes out.",
      "Purple and yellow sit opposite each other on the color wheel, so they cancel out. Icy Cool Blonde is our intensive purple mask: gray looks silver again, and platinum looks icy.",
    ],
    steps: [
      "Icy Cool Blonde squeezed into a gloved palm",
      "A gloved hand working Icy Cool Blonde through light blonde hair",
      "Bright platinum bob seen from the back, after Icy Cool Blonde (illustrative)",
    ],
    tip: "Gray, white and platinum hair takes pigment fast. Start with 1 to 2 minutes and add time on your next wash if you want a stronger result.",
    faq: [
      ["Does it work on gray hair that has turned yellow?", "Yes, it is made for that. It also works on white hair, platinum and very light blonde, levels 9 to 10."],
      ["Will it turn my gray hair purple?", `It can if it stays on too long. Gray, white and platinum hair takes pigment fast, so start with 1 to 2 minutes. ${TINT}`],
      ["Does it cover gray hair?", "No. It takes the yellow out so your gray looks silver. It does not dye gray hair or hide it."],
      ["What is the difference between Icy Cool Blonde and Blonde Pearl?", "Both are purple masks. Icy Cool Blonde is the intensive one, for gray, platinum and very light blonde hair, and the result is cold. {blonde-pearl} is for highlighted or bleached hair, and the result is a warmer ivory blonde."],
      ["How often should I use it?", AGAIN("yellow")],
      ["Is Icy Cool Blonde the same as Canas Plata?", "Yes. Canas Plata is the Spanish name printed on the bottle, next to Silver Gray. Amazon lists it as Icy Cool Blonde."],
    ],
  },

  "silver-ash": {
    title: "Blue-Violet Mask for Orange Highlights | Silver Ash, Blondz Only",
    description: "Silver Ash Blonde is a blue-violet mask that takes the orange out of highlights and balayage and leaves a cool ash blonde. 1 to 5 minutes, then rinse.",
    kicker: "Silver Ash Blonde, blue-violet toning mask",
    h1: ["Takes the orange out of", "highlights and balayage"],
    lede: "For highlights and balayage that have turned orange or brassy. In 1 to 5 minutes, Silver Ash Blonde leaves a cool silver-ash blonde.",
    facts: [
      ["Made for", "Highlights and balayage that turn orange or brassy"],
      ["Takes out", "Orange and brassy tones"],
      ["Pigment", "Blue-violet"],
      ["Leaves", "A cool silver-ash blonde"],
      ["Time", "1 to 5 minutes on damp hair, after shampoo"],
    ],
    bottle: "Rubio Cenizo",
    wheel: { turn: -45, on: [1, 2, 7, 8], top: "Orange", bottom: "Blue-violet" },
    whyTitle: "Why blue-violet takes out orange",
    why: [
      "Dark hair turns orange on its way to blonde when it is lightened. That is why highlights and balayage look orange again as the salon toner washes out.",
      "Blue and violet sit opposite orange and yellow on the color wheel, so they cancel out. Silver Ash Blonde leaves that pigment on the lightened parts, and what you see is a cool ash blonde. It deposits tone and does not lighten.",
    ],
    steps: [
      "Silver Ash Blonde squeezed onto highlighted hair with orange tones",
      "A gloved hand working Silver Ash Blonde through the lengths",
      "Cool silver-ash waves seen from the back, after Silver Ash Blonde (illustrative)",
    ],
    tip: "Start with 1 to 2 minutes. The longer you leave it on, the cooler the tone, so add time on your next wash if you want more.",
    faq: [
      ["Do I need a blue or a purple mask for orange hair?", "For orange, look for blue. Purple is for yellow. Silver Ash Blonde is blue-violet, so it takes out the orange and the yellow-orange you get in highlights and balayage."],
      ["Does it work on dark hair?", "It shows on the parts that have been lightened: highlights, balayage or bleached ends. It does not lighten, so dark hair that was never lightened will look about the same."],
      ["Will it make my hair look gray?", "It leaves a cool silver-ash blonde, and the longer it stays on, the cooler it gets. Start with 1 to 2 minutes. If you like a warm blonde, {blonde-pearl} will suit you better."],
      ["How often should I use it?", AGAIN("orange")],
      ["What is the difference between Silver Ash Blonde and Icy Cool Blonde?", "Silver Ash Blonde is blue-violet and takes the orange out of highlights and balayage. {icy-cool} is an intensive purple mask that takes the yellow out of gray, platinum and very light blonde hair."],
      ["Is Silver Ash Blonde the same as Rubio Cenizo?", "Yes. Rubio Cenizo is the Spanish name printed on the bottle. Amazon lists it as Silver Ash Blonde."],
    ],
  },

  "irish-copper": {
    title: "Color-Depositing Mask for Faded Copper Hair | Irish Copper",
    description: "Irish Copper is a color-depositing mask that puts copper back in red, copper and auburn hair that has faded. 1 to 5 minutes on damp hair, then rinse.",
    kicker: "Irish Copper, color-depositing mask",
    h1: ["Puts the color back in", "faded copper hair"],
    lede: "For copper, red, auburn and mahogany hair that has lost its color in the wash. In 1 to 5 minutes, Irish Copper leaves a rich, vivid copper.",
    facts: [
      ["Made for", "Copper, red, auburn and mahogany hair that has faded"],
      ["Adds", "Copper pigment, tone on tone"],
      ["Leaves", "A rich, vivid copper"],
      ["Time", "1 to 5 minutes on damp hair, after shampoo"],
      ["Not for", "Blonde hair. It is not a toner"],
    ],
    bottle: "Cobre Dorado, Irish Golden Copper",
    wheel: null,
    whyTitle: "Why copper fades and how to bring it back",
    why: [
      "Copper is one of the fastest colors to wash out. A little leaves with every shampoo, until the color looks dull.",
      "Irish Copper puts copper pigment back on the hair in the shower, tone on tone. Use it between salon visits, whenever your color starts to fade.",
    ],
    steps: [
      "Irish Copper squeezed into a gloved palm, next to damp copper hair",
      "Irish Copper worked through damp hair with gloves",
      "Vivid copper waves seen from the back, after Irish Copper (illustrative)",
    ],
    tip: "Start with 1 to 2 minutes. The longer you leave it on, the deeper the copper, so add time on your next wash if you want more.",
    faq: [
      ["Does it work on brown hair?", "It shows most on copper, red and auburn hair, and on light brown hair with copper reflections. On very dark hair the change is subtle: more shine than color."],
      ["Can I use it on blonde hair?", "It is not made for blonde hair. It deposits copper pigment, so blonde hair would turn copper. For blonde or gray hair, choose {blonde-pearl}, {icy-cool} or {silver-ash}."],
      ["How do I keep my copper hair from fading?", "Every wash takes out some of the pigment, so put it back when the color looks dull. After shampooing, work Irish Copper through damp hair, leave it on for 1 to 5 minutes and rinse."],
      ["Is it permanent?", "No. It deposits color on the hair and fades with washing, so you use it again when you need it."],
      ["Do I need gloves?", "Yes, wear them. The pigment is strong and can stay on your hands."],
      ["Is Irish Copper the same as Cobre Dorado?", "Yes. Cobre Dorado is the Spanish name printed on the bottle, next to Irish Golden Copper. Amazon lists it as Irish Copper."],
    ],
  },
};

// "Which shade is yours?": choose it if, pigment, result
export const COMPARE = {
  "blonde-pearl": ["Your highlighted or bleached hair looks yellow", "Purple", "Warm ivory-pearl blonde"],
  "icy-cool": ["Your hair is gray, white or platinum and looks yellow", "Intensive purple", "Clean silver, icy platinum"],
  "silver-ash": ["Your highlights or balayage look orange", "Blue-violet", "Cool silver-ash blonde"],
  "irish-copper": ["Your copper, red or auburn hair has faded", "Copper", "Rich, vivid copper"],
};

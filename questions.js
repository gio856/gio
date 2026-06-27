const QuestionBank = {
  math: {
    easy: {
      generate() {
        const templates = [
          () => {
            const a = rand(1, 20);
            const b = rand(1, 20);
            return {
              question: `What is ${a} + ${b}?`,
              answer: a + b,
              context: "",
              explanation: `${a} + ${b} = ${a + b}`,
            };
          },
          () => {
            const a = rand(5, 25);
            const b = rand(1, a);
            return {
              question: `What is ${a} - ${b}?`,
              answer: a - b,
              context: "",
              explanation: `${a} - ${b} = ${a - b}`,
            };
          },
          () => {
            const a = rand(2, 10);
            const b = rand(2, 10);
            return {
              question: `What is ${a} x ${b}?`,
              answer: a * b,
              context: "",
              explanation: `${a} x ${b} = ${a * b}`,
            };
          },
          () => {
            const items = pick(["apples", "books", "marbles", "stickers", "pencils", "cookies"]);
            const a = rand(3, 15);
            const b = rand(1, 10);
            return {
              question: `How many ${items} in total?`,
              answer: a + b,
              context: `You have ${a} ${items} and your friend gives you ${b} more.`,
              explanation: `${a} + ${b} = ${a + b} ${items}`,
            };
          },
          () => {
            const items = pick(["candies", "toys", "cards", "coins", "stars"]);
            const total = rand(8, 20);
            const gave = rand(1, total - 1);
            return {
              question: `How many ${items} do you have left?`,
              answer: total - gave,
              context: `You start with ${total} ${items} and give away ${gave}.`,
              explanation: `${total} - ${gave} = ${total - gave} ${items}`,
            };
          },
          () => {
            const groups = rand(2, 5);
            const perGroup = rand(2, 6);
            const item = pick(["students", "flowers", "fish", "birds", "kittens"]);
            return {
              question: `How many ${item} are there in total?`,
              answer: groups * perGroup,
              context: `There are ${groups} groups with ${perGroup} ${item} in each group.`,
              explanation: `${groups} groups x ${perGroup} = ${groups * perGroup} ${item}`,
            };
          },
        ];
        const t = pick(templates);
        const raw = t();
        return makeMathMC(raw);
      },
    },
    medium: {
      generate() {
        const templates = [
          () => {
            const a = rand(12, 99);
            const b = rand(12, 99);
            return {
              question: `What is ${a} + ${b}?`,
              answer: a + b,
              context: "",
              explanation: `${a} + ${b} = ${a + b}`,
            };
          },
          () => {
            const a = rand(50, 200);
            const b = rand(10, a);
            return {
              question: `What is ${a} - ${b}?`,
              answer: a - b,
              context: "",
              explanation: `${a} - ${b} = ${a - b}`,
            };
          },
          () => {
            const a = rand(6, 15);
            const b = rand(6, 15);
            return {
              question: `What is ${a} x ${b}?`,
              answer: a * b,
              context: "",
              explanation: `${a} x ${b} = ${a * b}`,
            };
          },
          () => {
            const dividend = rand(2, 12);
            const divisor = rand(2, 9);
            const product = dividend * divisor;
            return {
              question: `What is ${product} \u00f7 ${divisor}?`,
              answer: dividend,
              context: "",
              explanation: `${product} \u00f7 ${divisor} = ${dividend}`,
            };
          },
          () => {
            const price = rand(5, 25);
            const qty = rand(2, 6);
            const item = pick(["notebooks", "pens", "drinks", "snacks"]);
            return {
              question: `How much do you spend in total?`,
              answer: price * qty,
              context: `Each ${item.slice(0, -1)} costs $${price}. You buy ${qty} ${item}.`,
              explanation: `$${price} x ${qty} = $${price * qty}`,
            };
          },
          () => {
            const total = rand(50, 100);
            const spent = rand(10, total - 5);
            return {
              question: `How much change do you get?`,
              answer: total - spent,
              context: `You have $${total} and spend $${spent} at the store.`,
              explanation: `$${total} - $${spent} = $${total - spent}`,
            };
          },
          () => {
            const perHour = rand(3, 12);
            const hours = rand(2, 8);
            const thing = pick(["pages", "laps", "problems", "drawings"]);
            return {
              question: `How many ${thing} in total?`,
              answer: perHour * hours,
              context: `You complete ${perHour} ${thing} every hour for ${hours} hours.`,
              explanation: `${perHour} x ${hours} = ${perHour * hours} ${thing}`,
            };
          },
        ];
        const t = pick(templates);
        return makeMathMC(t());
      },
    },
    hard: {
      generate() {
        const templates = [
          () => {
            const a = rand(100, 999);
            const b = rand(100, 999);
            return {
              question: `What is ${a} + ${b}?`,
              answer: a + b,
              context: "",
              explanation: `${a} + ${b} = ${a + b}`,
            };
          },
          () => {
            const a = rand(15, 30);
            const b = rand(15, 30);
            return {
              question: `What is ${a} x ${b}?`,
              answer: a * b,
              context: "",
              explanation: `${a} x ${b} = ${a * b}`,
            };
          },
          () => {
            const base = rand(2, 12);
            return {
              question: `What is ${base}\u00b2 (${base} squared)?`,
              answer: base * base,
              context: "",
              explanation: `${base}\u00b2 = ${base} x ${base} = ${base * base}`,
            };
          },
          () => {
            const rate = rand(5, 20);
            const hours = rand(3, 10);
            const bonus = rand(10, 50);
            return {
              question: `What is the total pay?`,
              answer: rate * hours + bonus,
              context: `A worker earns $${rate}/hour for ${hours} hours, plus a $${bonus} bonus.`,
              explanation: `($${rate} x ${hours}) + $${bonus} = $${rate * hours} + $${bonus} = $${rate * hours + bonus}`,
            };
          },
          () => {
            const l = rand(5, 20);
            const w = rand(3, 15);
            return {
              question: `What is the area of the rectangle?`,
              answer: l * w,
              context: `A rectangle has a length of ${l} cm and a width of ${w} cm.`,
              explanation: `Area = length x width = ${l} x ${w} = ${l * w} cm\u00b2`,
            };
          },
          () => {
            const pct = pick([10, 20, 25, 50]);
            const total = rand(4, 20) * (100 / pct);
            const ans = (total * pct) / 100;
            return {
              question: `What is ${pct}% of ${total}?`,
              answer: ans,
              context: "",
              explanation: `${pct}% of ${total} = ${total} x ${pct / 100} = ${ans}`,
            };
          },
          () => {
            const speed = rand(30, 80);
            const time = rand(2, 6);
            return {
              question: `How far did the car travel?`,
              answer: speed * time,
              context: `A car drives at ${speed} km/h for ${time} hours.`,
              explanation: `Distance = speed x time = ${speed} x ${time} = ${speed * time} km`,
            };
          },
          () => {
            const a = rand(2, 8);
            const b = rand(2, 8);
            const c = rand(2, 8);
            return {
              question: `What is ${a} x ${b} + ${c} x ${a}?`,
              answer: a * b + c * a,
              context: "",
              explanation: `(${a} x ${b}) + (${c} x ${a}) = ${a * b} + ${c * a} = ${a * b + c * a}`,
            };
          },
        ];
        const t = pick(templates);
        return makeMathMC(t());
      },
    },
  },

  science: {
    easy: [
      {
        passage: "Water can exist in three states: solid, liquid, and gas. When water freezes, it turns into ice, which is a solid. When ice melts, it becomes liquid water. When water boils, it turns into steam, which is a gas called water vapor. The process of water changing from a liquid to a gas is called evaporation. These changes happen because of temperature.",
        question: "What happens to water when it freezes?",
        answers: ["It becomes a gas", "It turns into ice", "It evaporates", "It stays liquid"],
        correct: 1,
        explanation: "When water freezes (gets very cold), it turns into ice, which is a solid state of water.",
      },
      {
        passage: "Plants need sunlight, water, and carbon dioxide to make their own food through a process called photosynthesis. During photosynthesis, plants use energy from sunlight to convert carbon dioxide and water into glucose (sugar) and oxygen. The oxygen is released into the air, which is what we breathe. Leaves are the main part of the plant where photosynthesis takes place.",
        question: "What do plants produce during photosynthesis?",
        answers: ["Carbon dioxide and water", "Glucose and oxygen", "Only oxygen", "Sunlight and sugar"],
        correct: 1,
        explanation: "During photosynthesis, plants produce glucose (sugar) for energy and oxygen, which they release into the air.",
      },
      {
        passage: "The Earth has different layers. The outermost layer is called the crust. Below the crust is the mantle, which is made of hot rock. At the center of the Earth is the core, which has two parts: the outer core (liquid metal) and the inner core (solid metal). The inner core is extremely hot, reaching temperatures over 5,000 degrees Celsius!",
        question: "What is the outermost layer of the Earth called?",
        answers: ["The mantle", "The core", "The crust", "The atmosphere"],
        correct: 2,
        explanation: "The crust is the outermost layer of the Earth - it is the thin layer we live on.",
      },
      {
        passage: "Animals can be grouped based on what they eat. Herbivores eat only plants. Carnivores eat only other animals. Omnivores eat both plants and animals. Humans are omnivores because we can eat fruits, vegetables, and meat. A rabbit is a herbivore because it eats grass and vegetables. A lion is a carnivore because it hunts and eats other animals.",
        question: "What type of eater is a rabbit?",
        answers: ["Carnivore", "Omnivore", "Herbivore", "Decomposer"],
        correct: 2,
        explanation: "A rabbit is a herbivore because it eats only plants like grass and vegetables.",
      },
      {
        passage: "The solar system has eight planets that orbit the Sun. The four planets closest to the Sun are Mercury, Venus, Earth, and Mars. They are called rocky planets or terrestrial planets because they have solid surfaces. The four outer planets are Jupiter, Saturn, Uranus, and Neptune. They are called gas giants because they are mostly made of gas and are much larger than the inner planets.",
        question: "Which type of planet is Earth?",
        answers: ["Gas giant", "Ice giant", "Rocky planet", "Dwarf planet"],
        correct: 2,
        explanation: "Earth is a rocky (terrestrial) planet because it has a solid surface and is one of the four inner planets.",
      },
      {
        passage: "Sound travels in waves through the air. When an object vibrates, it pushes the air molecules around it, creating sound waves. These waves travel to our ears, and our brain interprets them as sound. Sound travels faster through solids and liquids than through air. That's why you can hear things more clearly when you put your ear to the ground or listen underwater.",
        question: "How is sound created?",
        answers: ["By light waves", "By vibrating objects", "By wind blowing", "By temperature changes"],
        correct: 1,
        explanation: "Sound is created when objects vibrate, pushing air molecules to create sound waves that travel to our ears.",
      },
    ],
    medium: [
      {
        passage: "The water cycle describes how water moves around the Earth. First, the sun heats water in oceans, lakes, and rivers, causing it to evaporate into water vapor. The water vapor rises and cools, forming clouds through a process called condensation. When the clouds hold too much water, it falls back to Earth as precipitation (rain, snow, sleet, or hail). The water then flows into rivers and oceans, and the cycle starts again. Some water also soaks into the ground, becoming groundwater.",
        question: "What causes water to evaporate in the water cycle?",
        answers: ["Wind pushes it up", "The moon pulls it", "The sun heats it", "Plants absorb it"],
        correct: 2,
        explanation: "The sun heats water in oceans, lakes, and rivers, causing it to evaporate and rise as water vapor.",
      },
      {
        passage: "Ecosystems are communities of living organisms interacting with their environment. A food chain shows how energy flows from one organism to another. Producers (like plants) make their own food using sunlight. Primary consumers (herbivores) eat producers. Secondary consumers (carnivores) eat primary consumers. Decomposers break down dead organisms and return nutrients to the soil, completing the cycle. If one link in the food chain is removed, it can affect the entire ecosystem.",
        question: "What role do decomposers play in an ecosystem?",
        answers: ["They eat live animals", "They make food from sunlight", "They break down dead organisms", "They hunt herbivores"],
        correct: 2,
        explanation: "Decomposers break down dead organisms and return nutrients to the soil, completing the nutrient cycle in ecosystems.",
      },
      {
        passage: "Magnets have two poles: a north pole and a south pole. Opposite poles attract each other (north attracts south), while like poles repel each other (north repels north). The Earth itself acts like a giant magnet, with a magnetic north pole and a magnetic south pole. This is why compass needles point north - the north pole of the compass needle is attracted to Earth's magnetic south pole (which is near the geographic North Pole). Magnets are used in many everyday devices, from speakers to electric motors.",
        question: "Why does a compass needle point north?",
        answers: ["Wind pushes it north", "It is attracted to Earth's magnetic field", "It follows the Sun", "Gravity pulls it northward"],
        correct: 1,
        explanation: "A compass needle points north because its north pole is attracted to Earth's magnetic south pole near the geographic North Pole.",
      },
      {
        passage: "Cells are the basic building blocks of all living things. There are two main types: plant cells and animal cells. Both have a cell membrane, cytoplasm, and a nucleus that contains DNA. However, plant cells also have a rigid cell wall for support, chloroplasts for photosynthesis, and usually a large central vacuole for storing water. Animal cells don't have cell walls or chloroplasts, but they often have many small vacuoles and can have irregular shapes.",
        question: "What do plant cells have that animal cells do not?",
        answers: ["A nucleus", "Cytoplasm", "A cell membrane", "A cell wall"],
        correct: 3,
        explanation: "Plant cells have a rigid cell wall (plus chloroplasts and a large central vacuole) that animal cells lack.",
      },
      {
        passage: "Chemical reactions happen when substances interact to form new substances. In a chemical reaction, the atoms of the starting materials (reactants) are rearranged to form new materials (products). Signs of a chemical reaction include a color change, gas production (bubbles), temperature change, or the formation of a precipitate (solid). For example, when you mix baking soda and vinegar, bubbles form because carbon dioxide gas is produced. The total mass of products always equals the total mass of reactants, which is the law of conservation of mass.",
        question: "According to the law of conservation of mass, what happens during a chemical reaction?",
        answers: ["Mass is created", "Mass is destroyed", "Total mass stays the same", "Mass doubles"],
        correct: 2,
        explanation: "The law of conservation of mass states that the total mass of products equals the total mass of reactants - mass is neither created nor destroyed.",
      },
      {
        passage: "Electricity flows through circuits. A complete circuit needs a power source (like a battery), a conductor (like a wire), and a load (like a light bulb). If there is a break anywhere in the circuit, electricity cannot flow and the device won't work. There are two types of circuits: series circuits (components connected in a single path) and parallel circuits (components connected in separate branches). In a series circuit, if one bulb burns out, all bulbs go dark. In a parallel circuit, other bulbs keep working even if one burns out.",
        question: "What happens in a series circuit when one bulb burns out?",
        answers: ["Only that bulb goes dark", "All bulbs go dark", "The other bulbs get brighter", "Nothing changes"],
        correct: 1,
        explanation: "In a series circuit, components are in a single path, so if one bulb burns out it breaks the circuit and all bulbs go dark.",
      },
    ],
    hard: [
      {
        passage: "DNA (deoxyribonucleic acid) is a molecule that carries genetic instructions for the development, functioning, and reproduction of all known living organisms. DNA is structured as a double helix, resembling a twisted ladder. The 'rungs' of the ladder are made of pairs of four chemical bases: adenine (A) always pairs with thymine (T), and cytosine (C) always pairs with guanine (G). The sequence of these base pairs determines the genetic code. During cell division, DNA replicates itself so that each new cell receives an exact copy of the genetic information.",
        question: "In DNA, which base always pairs with adenine (A)?",
        answers: ["Cytosine (C)", "Guanine (G)", "Thymine (T)", "Uracil (U)"],
        correct: 2,
        explanation: "In DNA base pairing, adenine (A) always pairs with thymine (T), and cytosine (C) always pairs with guanine (G).",
      },
      {
        passage: "Newton's three laws of motion describe how objects move. The first law (inertia) states that an object at rest stays at rest, and an object in motion stays in motion at the same speed and direction, unless acted upon by an unbalanced force. The second law states that force equals mass times acceleration (F = ma), meaning a heavier object needs more force to accelerate. The third law states that for every action, there is an equal and opposite reaction. For example, when a rocket expels gas downward, the reaction force pushes the rocket upward.",
        question: "According to Newton's second law, what is the relationship between force, mass, and acceleration?",
        answers: ["F = m + a", "F = m / a", "F = m x a", "F = a / m"],
        correct: 2,
        explanation: "Newton's second law states F = ma (Force = mass x acceleration). A greater mass requires more force for the same acceleration.",
      },
      {
        passage: "The periodic table organizes all known chemical elements by their atomic number (the number of protons in the nucleus). Elements in the same column (group) share similar chemical properties because they have the same number of electrons in their outer shell. For example, Group 1 elements (lithium, sodium, potassium) are all highly reactive metals. Noble gases (Group 18) have full outer electron shells, making them very stable and unreactive. The periodic table was first organized by Dmitri Mendeleev in 1869, who even predicted the existence of undiscovered elements.",
        question: "Why do elements in the same group share similar properties?",
        answers: ["Same number of protons", "Same atomic mass", "Same number of outer electrons", "Same number of neutrons"],
        correct: 2,
        explanation: "Elements in the same group have the same number of electrons in their outer shell, which determines their chemical behavior.",
      },
      {
        passage: "Plate tectonics is the theory that Earth's outer shell is divided into large plates that float on the semi-liquid mantle below. These tectonic plates move slowly, at about 2-10 centimeters per year. When plates collide (convergent boundary), mountains or deep ocean trenches can form. When plates pull apart (divergent boundary), new crust forms as magma rises to fill the gap, as seen at mid-ocean ridges. When plates slide past each other (transform boundary), earthquakes can occur, as along the San Andreas Fault in California. Continental drift and plate tectonics explain why fossils of the same species are found on different continents.",
        question: "What happens at a divergent plate boundary?",
        answers: ["Mountains form from collision", "Earthquakes from sliding plates", "New crust forms as magma rises", "Plates push under one another"],
        correct: 2,
        explanation: "At divergent boundaries, plates pull apart and new crust forms as magma rises to fill the gap, creating features like mid-ocean ridges.",
      },
      {
        passage: "The theory of evolution by natural selection, proposed by Charles Darwin, explains how species change over time. In any population, individuals have variations in their traits. Some traits give individuals a better chance of surviving and reproducing in their environment. These individuals are 'naturally selected' - they are more likely to pass their advantageous traits to offspring. Over many generations, these beneficial traits become more common in the population. This process can eventually lead to the development of new species. Evidence for evolution comes from fossils, DNA comparisons, and the observation of structural similarities between different species.",
        question: "What is 'natural selection' in the theory of evolution?",
        answers: ["Humans choosing which animals to breed", "Random changes in DNA", "Individuals with advantageous traits surviving and reproducing more", "Species choosing their own traits"],
        correct: 2,
        explanation: "Natural selection is the process where individuals with traits better suited to their environment are more likely to survive and reproduce, passing those traits to their offspring.",
      },
      {
        passage: "Photovoltaic (solar) cells convert sunlight directly into electricity using the photovoltaic effect. When photons from sunlight strike a solar cell made of semiconductor material (usually silicon), they knock electrons loose from their atoms. The cell is designed with two layers of silicon: one with extra electrons (n-type) and one with missing electrons (p-type). The boundary between these layers creates an electric field. When freed electrons flow across this field, they generate an electric current. A single solar cell produces about 0.5 volts; many cells are connected together in solar panels to produce useful amounts of electricity.",
        question: "How do solar cells generate electricity?",
        answers: ["By heating water to produce steam", "By photons knocking electrons loose in silicon", "By chemical reactions with sunlight", "By converting heat into current"],
        correct: 1,
        explanation: "Solar cells work when photons from sunlight knock electrons loose from silicon atoms, and the electric field in the cell causes these freed electrons to flow as electric current.",
      },
    ],
  },
};

/* Helpers */
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeMathMC(raw) {
  const correct = raw.answer;
  const distractors = new Set();
  while (distractors.size < 3) {
    let d;
    const strategy = Math.random();
    if (strategy < 0.33) {
      d = correct + rand(-5, 5);
    } else if (strategy < 0.66) {
      d = correct + rand(-10, 10);
    } else {
      d = Math.round(correct * (0.7 + Math.random() * 0.6));
    }
    if (d !== correct && d > 0 && !distractors.has(d)) {
      distractors.add(d);
    }
  }
  const answers = shuffle([correct, ...distractors]);
  return {
    question: raw.question,
    context: raw.context || "",
    answers: answers.map(String),
    correct: answers.indexOf(correct),
    explanation: raw.explanation,
  };
}

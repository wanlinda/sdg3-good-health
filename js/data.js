// Complete 1:1 SDG 3 Content Data (Pages 1–25 + Quiz & Spin the Wheel)

const ORDER = [
    's1', 's2', 'menu', 'targets', 'obj',
    't3_1', 't3_2', 't3_3', 't3_4', 't3_5', 't3_6', 't3_7', 't3_8', 't3_9',
    't3_a', 't3_b', 't3_b1', 't3_b2', 't3_b3', 't3_c', 't3_d', 't3_d2',
    'achieve', 'conclusion', 'quizgame', 'quiz', 'wheel'
];

const NAR = {
    s1: "SDG 3: Good Health and Well-Being. A closer look at the goal, its targets, and the work needed to improve health for all.",
    s2: "Introduction of SDG 3: Good Health and Well-Being. Sustainable Development Goal 3 focuses on ensuring healthy lives and promoting well-being for everyone at all ages.",
    menu: "Main Menu. Choose Objectives, 13 Targets, How Can We Achieve SDG 3, Conclusion, or Quiz and Game.",
    targets: "What are the 13 Targets of SDG 3: Good Health and Well-Being? Select any target to explore.",
    obj: "Objective of SDG 3: Ensure healthy lives and promote well-being for all at all ages.",
    t3_1: "Target 3.1: Reduce Mortality. Make pregnancy and childbirth safer and reduce global maternal mortality to fewer than 70 deaths per 100,000 live births by 2030.",
    t3_2: "Target 3.2: End Preventable Deaths Under 5 Years of Age. Reduce neonatal mortality to 12 or fewer and under-5 mortality to 25 or fewer per 1,000 live births.",
    t3_3: "Target 3.3: Ending Epidemics and Combating Infectious Diseases including HIV, TB, malaria, hepatitis and water-borne diseases.",
    t3_4: "Target 3.4: Reduce Mortality from Non-Communicable Diseases and Promote Mental Health.",
    t3_5: "Target 3.5: Prevention and Treatment of Substance Abuse.",
    t3_6: "Target 3.6: Reduce Road Injuries and Deaths through safer roads and responsible driving.",
    t3_7: "Target 3.7: Universal Access to Sexual and Reproductive Care, Family Planning and Education.",
    t3_8: "Target 3.8: Achieve Universal Health Coverage, including examples from Malaysia such as Klinik Kesihatan and MySejahtera.",
    t3_9: "Target 3.9: Reduce Illnesses and Deaths from Hazardous Chemicals and Air, Water and Soil Pollution.",
    t3_a: "Target 3.a: Strengthen the Implementation of the WHO Framework Convention on Tobacco Control.",
    t3_b: "Target 3.b: Support Research, Development and Universal Access to Affordable Vaccines and Medicines.",
    t3_b1: "Support Medical Research to develop new treatments, create vaccines and save lives.",
    t3_b2: "Access to Vaccines: Everyone deserves access to safe and effective vaccines.",
    t3_b3: "Affordable Medicines improve health, reduce financial burden and create healthy communities.",
    t3_c: "Target 3.c: Increase Health Financing and Support Health Workforce in Developing Countries.",
    t3_d: "Target 3.d: Improve Early Warning Systems for Global Health Risks. Be ready, stay safe!",
    t3_d2: "What We Can Do for Health Emergency Preparedness: Prepare, monitor outbreaks and respond quickly.",
    achieve: "How Can We Achieve SDG 3? Explore seven key steps from healthcare access to road safety.",
    conclusion: "Conclusion: Good health is a basic right for everyone. Together we can create a safer, happier and healthier world for all.",
    quizgame: "Quiz and Game. Scan the QR code or click Multiple Choice Quiz or Spin the Wheel.",
    quiz: "Multiple Choice Quiz on SDG 3. Answer ten questions and see your score.",
    wheel: "Spin the Wheel Game! Spin to land on an SDG 3 target and answer the challenge.",
    exit: "Thank you for completing the SDG 3: Good Health and Well-Being courseware."
};

// Page 4 exact 5-3-5 staggered coordinates & colors
const P4_BUTTONS = [
    // Row 1 (5)
    { id: 't3_1', label: 'TARGET 1', x: 48, y: 184, bg: '#4cc4e6' },
    { id: 't3_2', label: 'TARGET 2', x: 296, y: 184, bg: '#f26b5b' },
    { id: 't3_3', label: 'TARGET 3', x: 528, y: 184, bg: '#aba3ba' },
    { id: 't3_4', label: 'TARGET 4', x: 770, y: 184, bg: '#4dc487' },
    { id: 't3_5', label: 'TARGET 5', x: 1030, y: 184, bg: '#8364db' },
    // Row 2 (3)
    { id: 't3_6', label: 'TARGET 6', x: 252, y: 368, bg: '#6c7175' },
    { id: 't3_7', label: 'TARGET 7', x: 552, y: 368, bg: '#3457b2' },
    { id: 't3_8', label: 'TARGET 8', x: 852, y: 368, bg: '#7b553f' },
    // Row 3 (5 staggered wave just like PDF)
    { id: 't3_9', label: 'TARGET 9', x: 48, y: 504, bg: '#f5ca42' },
    { id: 't3_a', label: 'TARGET 3.A', x: 282, y: 582, bg: '#bd72d9' },
    { id: 't3_b', label: 'TARGET 3.B', x: 536, y: 568, bg: '#eb8b3e' },
    { id: 't3_c', label: 'TARGET 3.C', x: 794, y: 556, bg: '#f26493' },
    { id: 't3_d', label: 'TARGET 3.D', x: 1044, y: 514, bg: '#f7e859' }
];

const QUIZ = [
    ['What is the main focus of Sustainable Development Goal 3 (SDG 3)?', ['Producing cheaper goods', 'Ensuring healthy lives and promoting well-being for everyone at all ages', 'Replacing clinics with apps', 'Banning all vehicles'], 1, 'SDG 3 focuses on ensuring healthy lives and promoting well-being for everyone at all ages.'],
    ['According to Target 3.1, what is the 2030 goal for the global maternal mortality ratio?', ['Below 70 deaths per 100,000 live births', 'Below 200 deaths per 100,000 live births', 'Below 12 deaths per 1,000 live births', 'Below 25 deaths per 1,000 live births'], 0, 'Target 3.1 aims to reduce global maternal mortality to fewer than 70 deaths per 100,000 live births.'],
    ['Under Target 3.2, what are the 2030 targets per 1,000 live births?', ['5 or fewer neonatal; 10 or fewer under-5', '12 or fewer neonatal; 25 or fewer under-5', '30 or fewer neonatal; 70 or fewer under-5', '50 or fewer neonatal; 100 or fewer under-5'], 1, 'Target 3.2 aims for 12 or fewer neonatal deaths and 25 or fewer under-5 deaths per 1,000 live births.'],
    ['Which diseases are highlighted under Target 3.3?', ['Heart disease and diabetes', 'HIV, TB, malaria, hepatitis and water-borne diseases', 'Stress and depression', 'Asthma only'], 1, 'Target 3.3 focuses on ending epidemics of HIV, TB, malaria, hepatitis and water-borne diseases.'],
    ['Under Target 3.4, which is an example of a Non-Communicable Disease (NCD)?', ['Malaria', 'Dengue', 'Diabetes', 'Tuberculosis'], 2, 'Heart disease, cancer, diabetes and chronic respiratory diseases are NCDs.'],
    ['What is the aim of Target 3.5?', ['Preventing drug abuse and reducing harmful alcohol consumption', 'Enforcing highway tolls', 'Advertising medicines', 'Reducing air pollution only'], 0, 'Target 3.5 focuses on preventing drug abuse, reducing harmful alcohol consumption and treating addiction.'],
    ['Which personal action supports Target 3.6 (Reduce Road Injuries and Deaths)?', ['Using a phone while driving', 'Speeding at night', 'Wearing helmets and seat belts and obeying speed limits', 'Ignoring road rules'], 2, 'Helmets, seat belts, avoiding phones and obeying traffic rules save lives.'],
    ['Which of these is listed as an example of Universal Healthcare in Malaysia (Target 3.8)?', ['Klinik Kesihatan and MySejahtera', 'Private fitness clubs', 'Tobacco shops', 'Highway rest stops'], 0, 'Government Hospitals, Klinik Kesihatan, National Immunisation Programme, Government Pharmacies and MySejahtera support UHC in Malaysia.'],
    ['Under Target 3.9, water pollution is directly linked to which health concern?', ['Diarrhoea', 'Myopia', 'Sunburn', 'Hearing loss'], 0, 'Air pollution triggers asthma, water pollution causes diarrhoea, and chemical poisoning causes skin irritation.'],
    ['Under Target 3.d, how do countries prepare for disease outbreaks?', ['By stopping vaccine research', 'By stockpiling medicines, training healthcare workers and monitoring new virus cases', 'By closing public clinics', 'By ignoring early symptoms'], 1, 'Preparedness includes stockpiling supplies, training health workers and monitoring outbreaks.']
];

const WHEEL_SLICES = [
    { label: 'Target 3.1', color: '#4cc4e6', q: 'Regular check-ups and skilled birth assistance help prevent pregnancy complications.', opts: ['True', 'False'], ans: 0, fb: 'Target 3.1 makes pregnancy and childbirth safer for all women.' },
    { label: 'Target 3.2', color: '#f26b5b', q: 'Which action helps end preventable under-5 deaths?', opts: ['Providing vaccinations & proper nutrition', 'Skipping clinics', 'Unclean water'], ans: 0, fb: 'Target 3.2 emphasizes vaccinations, nutrition and child healthcare.' },
    { label: 'Target 3.3', color: '#aba3ba', q: 'Mosquito control and community education help prevent malaria and dengue.', opts: ['True', 'False'], ans: 0, fb: 'Target 3.3 combats infectious diseases including malaria, HIV, TB and hepatitis.' },
    { label: 'Target 3.4', color: '#4dc487', q: 'Which is a Mental Health concern addressed in Target 3.4?', opts: ['Depression & anxiety', 'Vehicle failure', 'Water pollution'], ans: 0, fb: 'Target 3.4 promotes mental health alongside NCD prevention.' },
    { label: 'Target 3.6', color: '#f5ca42', q: 'Which is a main cause of road accidents?', opts: ['Phone distraction & speeding', 'Wearing seat belts', 'Obeying speed limits'], ans: 0, fb: 'Target 3.6 tackles speeding, phone distraction, no helmets and drunk driving.' },
    { label: 'Target 3.8', color: '#8364db', q: 'MySejahtera and Government Pharmacies are examples of Universal Healthcare in Malaysia.', opts: ['True', 'False'], ans: 0, fb: 'Target 3.8 ensures affordable healthcare without financial difficulty.' },
    { label: 'Target 3.9', color: '#eb8b3e', q: 'Which health concern is linked to air pollution?', opts: ['Asthma', 'Toothache', 'Sprained ankle'], ans: 0, fb: 'Target 3.9 prevents harmful chemicals in air, water and soil.' },
    { label: 'Target 3.d', color: '#f26493', q: 'What does health emergency preparedness mean?', opts: ['Prevent, prepare and respond to health threats', 'Ignore disease outbreaks', 'Stop medical research'], ans: 0, fb: 'Target 3.d strengthens early warning systems and rapid response.' }
];

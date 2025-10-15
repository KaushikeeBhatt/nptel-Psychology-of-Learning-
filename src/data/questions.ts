export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  week: number;
}

export const questionsData: Question[] = [
  {
    id: 1,
    week: 0,
    question: "What is Psychology?",
    options: [
      "A Science subject",
      "Is objective perception",
      "An art of living",
      "A thought process",
      "A study of cognitive processes & behavior"
    ],
    correctAnswer: 4
  },
  {
    id: 2,
    week: 0,
    question: "A broad field of study that explores a variety of questions about thoughts, feelings and actions is -------?",
    options: [
      "Society",
      "Globalization",
      "Psychology",
      "Social Science",
      "Human Development"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    week: 0,
    question: "A systematic assessment that provides information on political views, consumer buying habits and many other topics is called--------------?",
    options: [
      "Standardized test",
      "Projects",
      "Experiments",
      "Survey",
      "Psychological tests"
    ],
    correctAnswer: 3
  },
  {
    id: 4,
    week: 0,
    question: "The word Psyche means -------------?",
    options: [
      "Body or physique",
      "Mind or soul",
      "Science & spirituality",
      "Mental health",
      "Neuropsychology"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    week: 0,
    question: "Who established psychology laboratory in Germany?",
    options: [
      "B.F. Skinner",
      "J. Thorndike",
      "Sigmund Freud",
      "David Kolb",
      "Wilhelm Wundt"
    ],
    correctAnswer: 4
  },
  {
    id: 6,
    week: 0,
    question: "To help people to function effectively and fulfill their own unique potential\" is the aim of--------------?",
    options: [
      "Humanistic psychology",
      "Social Psychiatry",
      "Philosophy",
      "Development studies",
      "Sustainable development"
    ],
    correctAnswer: 0
  },
  {
    id: 7,
    week: 0,
    question: "Behaviorists use a learning process to change abnormal behavior is called------------?",
    options: [
      "Rationalism",
      "Experiential intervention",
      "Gestalt mechanism",
      "Hypotheses verification",
      "Conditioning"
    ],
    correctAnswer: 4
  },
  {
    id: 8,
    week: 0,
    question: "The study of changes in behavior during life time is called ----------.",
    options: [
      "Behaviorism",
      "Individual difference",
      "Developmental Psychology",
      "Maturational theory",
      "Genetics or Heredity"
    ],
    correctAnswer: 2
  },
  {
    id: 9,
    week: 0,
    question: "The study of differences and similarities in the behavior of animals of different species is called ------------------------.",
    options: [
      "Sociology",
      "Social work",
      "Rehabilitation studies",
      "Comparative Psychology",
      "Cultural Psychology"
    ],
    correctAnswer: 3
  },
  {
    id: 10,
    week: 1,
    question: "Which of the following is true regarding learning in psychology?",
    options: [
      "The psychology of learning focuses on how people learn and how they interact with the environments in which they have not learnt",
      "Learning does not involve any changes in the organism",
      "Learning is a relatively temporary change in behavior",
      "none of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 11,
    week: 1,
    question: "In order to say that learning has occurred, a/an ___ must occur during the lifetime of the organism.",
    options: [
      "hidden change in behavior",
      "small change in personality",
      "visible change in emotions",
      "observable change in behavior"
    ],
    correctAnswer: 3
  },
  {
    id: 12,
    week: 1,
    question: "Learning changes the ___ through the process of continuous interactions between the learner and the external environment.",
    options: [
      "physical structure of the brain",
      "chemical structure of neurons",
      "physical structure of the heart",
      "chemical structure of the spinal cord"
    ],
    correctAnswer: 0
  },
  {
    id: 13,
    week: 1,
    question: "Watson, one of the first psychologists to study learning and behavior is known for the ____.",
    options: [
      "Little Albert experiment",
      "Little John experiment",
      "Little Robert experiment",
      "Little Johnny experiment"
    ],
    correctAnswer: 0
  },
  {
    id: 14,
    week: 1,
    question: "Which of the following is not explored and described by the psychology of learning?",
    options: [
      "principles of motivation",
      "principles of forgetting",
      "principles of genetic disorders",
      "principles of memory",
      "principles of retention"
    ],
    correctAnswer: 2
  },
  {
    id: 15,
    week: 1,
    question: "The state of ___ may be valuable at the start of a learning experience.",
    options: [
      "conscious incompetence",
      "unconscious incompetence",
      "conscious over-competence",
      "unconscious over-competence"
    ],
    correctAnswer: 0
  },
  {
    id: 16,
    week: 1,
    question: "___ is the decrease in the response that an organism gives to a stimulus to which it is exposed in numerous trials or occasions.",
    options: [
      "Habituation",
      "Sensitization",
      "Forgetting",
      "Meaningful learning"
    ],
    correctAnswer: 0
  },
  {
    id: 17,
    week: 1,
    question: "Cooperative learning is shaped by three crucial elements. Which of the following is one of them?",
    options: [
      "formation of heterogeneous groups",
      "positive interdependence",
      "individual responsibility",
      "all of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 18,
    week: 1,
    question: "Which of the following psychologists is an important contributor to the concept of observational learning?",
    options: [
      "Watson",
      "Dewey",
      "Bruner",
      "Bandura"
    ],
    correctAnswer: 3
  },
  {
    id: 19,
    week: 1,
    question: "Which of the following is not considered a pioneer of the behaviorism school of thought in psychology?",
    options: [
      "Watson",
      "Skinner",
      "Freud",
      "Pavlov"
    ],
    correctAnswer: 2
  },
  {
    id: 20,
    week: 2,
    question: "___ is known as the father of modern psychology.",
    options: [
      "Sigmund Freud",
      "Wilhelm Wundt",
      "John Watson",
      "Lev Vygotsky"
    ],
    correctAnswer: 1
  },
  {
    id: 21,
    week: 2,
    question: "Cognitivists objected to behaviorists because they felt that behaviorists ignored the important role of ___.",
    options: [
      "genetics",
      "emotions",
      "thinking",
      "stimulus reaction"
    ],
    correctAnswer: 2
  },
  {
    id: 22,
    week: 2,
    question: "___ is viewed as the mainstream for all research on learning designs.",
    options: [
      "Psychoanalysis",
      "Positive psychology",
      "Cognitivism",
      "Evolutionary psychology"
    ],
    correctAnswer: 2
  },
  {
    id: 23,
    week: 2,
    question: "___ is a perspective in psychology focusing on the belief that human consciousness cannot be broken down into its elements and is based on the concept of a 'whole'.",
    options: [
      "Cognitivism",
      "Behaviorism",
      "Gestalt psychology",
      "Positive psychology"
    ],
    correctAnswer: 2
  },
  {
    id: 24,
    week: 2,
    question: "Theory of multiple intelligences is given by ___.",
    options: [
      "Howard Gardner",
      "Edward C. Tolman",
      "German Gestalt",
      "Robert J. Sternberg"
    ],
    correctAnswer: 0
  },
  {
    id: 25,
    week: 2,
    question: "The general intelligence factor, also known as g, is what intelligence tests typically measure and refers only to ___ intelligence.",
    options: [
      "academic",
      "practical",
      "linguistic",
      "kinesthetic"
    ],
    correctAnswer: 0
  },
  {
    id: 26,
    week: 2,
    question: "Cognitive evaluation for planning, attention, simultaneous, and successive processing of individuals can be done through CAS based on PASS theory. CAS here stands for ___.",
    options: [
      "Cognitive Achievement System",
      "Cognitive Ability System",
      "Cognitive Appraisal System",
      "Cognitive Assessment System"
    ],
    correctAnswer: 3
  },
  {
    id: 27,
    week: 2,
    question: "BBL is a new science that shapes the learning process and is an approach that is based on the structure and function of the human brain. BBL stands for ___.",
    options: [
      "Biological based learning",
      "Brain based learning",
      "Biological battery learning",
      "Brain biology learning"
    ],
    correctAnswer: 1
  },
  {
    id: 28,
    week: 2,
    question: "Gagne's Conditions of Learning is also known as ___ Events of Instruction.",
    options: [
      "nine",
      "five",
      "ten",
      "seven"
    ],
    correctAnswer: 0
  },
  {
    id: 29,
    week: 2,
    question: "Which of the following is not a type of constructivism?",
    options: [
      "biological",
      "cognitive",
      "social",
      "radical"
    ],
    correctAnswer: 0
  },
  {
    id: 30,
    week: 3,
    question: "Which of the following is not one of the three major processes involved in memory?",
    options: [
      "encoding",
      "retrieval",
      "storage",
      "imagination"
    ],
    correctAnswer: 3
  },
  {
    id: 31,
    week: 3,
    question: "___ refers to changing information into a usable form.",
    options: [
      "Storage",
      "Recall",
      "Encoding",
      "Recollection",
      "Forgetting"
    ],
    correctAnswer: 2
  },
  {
    id: 32,
    week: 3,
    question: "___ refers to a range of mental processes relating to the acquisition, storage, manipulation and retrieval of information.",
    options: [
      "Cognition",
      "Construction",
      "Encoding",
      "Thinking"
    ],
    correctAnswer: 0
  },
  {
    id: 33,
    week: 3,
    question: "Which of the following is a challenge faced by people with social cognition deficits?",
    options: [
      "talking too much to people",
      "responding to well to people",
      "difficulty in reading facial expressions",
      "difficulty in getting good academic scores"
    ],
    correctAnswer: 2
  },
  {
    id: 34,
    week: 3,
    question: "Which of the following is not true about the assumptions underlying the Information Processing View of Learning?",
    options: [
      "Information processing is analogous to computer processing",
      "The human information processing system is interactive",
      "There is no limit on how much information can be processed at each stage",
      "Information is processed in steps"
    ],
    correctAnswer: 2
  },
  {
    id: 35,
    week: 3,
    question: "___ prevents the quick disappearance of information from short term memory",
    options: [
      "Rehearsal",
      "Encoding",
      "Retrieval",
      "None of the given"
    ],
    correctAnswer: 0
  },
  {
    id: 36,
    week: 3,
    question: "The Multicomponent Model of Working Memory is largely attributed to the work by ___",
    options: [
      "Atkinson & Shiffrin",
      "Baddeley",
      "Piaget",
      "Craik & Lockhart"
    ],
    correctAnswer: 1
  },
  {
    id: 37,
    week: 3,
    question: "___ memory refers to the events that can be reported from a person's life.",
    options: [
      "Episodic",
      "Semantic",
      "Procedural",
      "None of the given"
    ],
    correctAnswer: 0
  },
  {
    id: 38,
    week: 3,
    question: "The memory capacity depends on which of the following?",
    options: [
      "complexity of the synapses",
      "spatial and temporal correlations between memories",
      "specific way memories are retrieved",
      "all of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 39,
    week: 3,
    question: "Which of the following is not one of the three measurable dimensions of cognitive load?",
    options: [
      "mental effort",
      "mental load",
      "physical effort",
      "performance"
    ],
    correctAnswer: 2
  },
  {
    id: 40,
    week: 4,
    question: "The three main types of thinking in psychology include the following except ___.",
    options: [
      "symbolic",
      "creative",
      "divergent",
      "convergent"
    ],
    correctAnswer: 3
  },
  {
    id: 41,
    week: 4,
    question: "Young children engaging in imaginative play often engage in ___ thinking.",
    options: [
      "creative",
      "divergent",
      "symbolic",
      "convergent"
    ],
    correctAnswer: 2
  },
  {
    id: 42,
    week: 4,
    question: "Which of the following is a way in which we think?",
    options: [
      "in verbal symbols",
      "in mathematical symbols",
      "in gestures and movements",
      "all of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 43,
    week: 4,
    question: "People experience the ___ experience when they find the solution to a problem suddenly that had been in their mind for hours or days, late.",
    options: [
      "''oh no''",
      "''wow''",
      "\"aha\"",
      "none of the given"
    ],
    correctAnswer: 2
  },
  {
    id: 44,
    week: 4,
    question: "___ knowledge refers to knowledge of terminology and specific details.",
    options: [
      "factual",
      "conceptual",
      "procedural",
      "metacognitive"
    ],
    correctAnswer: 0
  },
  {
    id: 45,
    week: 4,
    question: "Which of the following is not true about metacognition?",
    options: [
      "allows people to be dependent on others for their learning",
      "often referred to as \"thinking about thinking\"",
      "is crucial for efficient independent learning because it fosters self-reflection",
      "is a regulatory system that helps a person understand and control his or her own cognitive performance"
    ],
    correctAnswer: 0
  },
  {
    id: 46,
    week: 4,
    question: "Which of the following is not an effective way to develop reflective thinking?",
    options: [
      "asking questions",
      "self-questioning",
      "negotiated learning",
      "avoiding reflective discussions"
    ],
    correctAnswer: 3
  },
  {
    id: 47,
    week: 4,
    question: "Which of the following is not true about creative thinking?",
    options: [
      "It is the ability to consider something in a new way",
      "It is not a skill anybody can develop",
      "It is the process of nurturing our imagination",
      "It is all about developing innovative solutions to problems.",
      "It requires a compilation of analytical, problem-solving, organizational and communication skills"
    ],
    correctAnswer: 1
  },
  {
    id: 48,
    week: 4,
    question: "The ___ stage of the creative thinking process refers to the ''eureka'' moment.",
    options: [
      "insight",
      "incubation",
      "evaluation",
      "preparation",
      "elaboration"
    ],
    correctAnswer: 0
  },
  {
    id: 49,
    week: 4,
    question: "In a concept map, two nodes connected with a labeled arrow are called a ___.",
    options: [
      "preposition",
      "nodal link",
      "schema",
      "proposition"
    ],
    correctAnswer: 3
  },
  {
    id: 50,
    week: 5,
    question: "Which of the following is not a causal factor for extrinsic motivation?",
    options: [
      "rewards",
      "social pressure",
      "curiosity",
      "financial gain",
      "punishment"
    ],
    correctAnswer: 2
  },
  {
    id: 51,
    week: 5,
    question: "___ refers to realizing the value of developing a skill/behavior.",
    options: [
      "Amotivation",
      "Identified regulation",
      "Introjected regulation",
      "Motivational learning"
    ],
    correctAnswer: 1
  },
  {
    id: 52,
    week: 5,
    question: "Drive theory is a psychological concept that attempts to explain why and how people behave in the ways they do. It is given by ___.",
    options: [
      "Murray",
      "Hull",
      "Atkinson",
      "Zajonc"
    ],
    correctAnswer: 1
  },
  {
    id: 53,
    week: 5,
    question: "___ theory that suggests that people are motivated to take action in order to receive a reward and is based on the idea of operant conditioning.",
    options: [
      "Incentive",
      "Arousal",
      "Goal setting",
      "None of the given"
    ],
    correctAnswer: 0
  },
  {
    id: 54,
    week: 5,
    question: "The Yerkes Dodson law gives ___ relationship between arousal and performance.",
    options: [
      "inverted U shaped",
      "linear",
      "no",
      "parabolic"
    ],
    correctAnswer: 0
  },
  {
    id: 55,
    week: 5,
    question: "The expectancy theory is based on the assumption that ___.",
    options: [
      "our behavior is based on making a conscious choice from a set of possible alternative behaviors",
      "individuals are motivated to seek out stimulation when they have low levels of arousal, but will become bored and unmotivated when they become too highly aroused",
      "biological needs produce unpleasant states of arousal which people seek to reduce",
      "none of the given"
    ],
    correctAnswer: 0
  },
  {
    id: 56,
    week: 5,
    question: "Valence, or the perceived value of reward, would have ___ value if one wants to avoid that reward.",
    options: [
      "one",
      "zero",
      "positive",
      "negative"
    ],
    correctAnswer: 3
  },
  {
    id: 57,
    week: 5,
    question: "Which of the following is not true about Maslow's need hierarchy?",
    options: [
      "Needs lower down in the hierarchy must be satisfied before individuals can attend to higher needs",
      "Safety needs lie at the bottom of the pyramid",
      "Deficiency needs are concerned with basic survival",
      "Growth needs are more psychological needs",
      "Motivation is seen as being not just concerned with tension reduction and survival but also with human growth and development"
    ],
    correctAnswer: 1
  },
  {
    id: 58,
    week: 5,
    question: "Self-Determination Theory differentiates between ___ and ___ motivation types.",
    options: [
      "autonomous and controlled",
      "autonomous and intrinsic",
      "controlled and extrinsic",
      "introjected and extrinsic",
      "introjected and intrinsic"
    ],
    correctAnswer: 0
  },
  {
    id: 59,
    week: 5,
    question: "In achievement motivation, the motive to avoid failure often consists of ___.",
    options: [
      "worries about the consequences of failing",
      "self-criticism",
      "accelerated heart rate",
      "all of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 60,
    week: 6,
    question: "Daniel Goleman's work in emotional intelligence (EI) has outlined ___ main areas of this intelligence.",
    options: [
      "three",
      "four",
      "five",
      "six"
    ],
    correctAnswer: 2
  },
  {
    id: 61,
    week: 6,
    question: "Which of the following statements is not true?",
    options: [
      "Experts even suggested that emotional intelligence/ EQ, is more important than IQ/academic intelligence",
      "An individual with high EI is not only aware of what emotions they are feeling but can put words to their feelings",
      "Studies show that EI does not impact aspects of one's life like academic performance",
      "Peter Salovey and John Mayer were the first to develop a psychological theory of emotional intelligence."
    ],
    correctAnswer: 2
  },
  {
    id: 62,
    week: 6,
    question: "___ refers to how tuned to the emotions of others a person is.",
    options: [
      "Empathy",
      "Motivation",
      "Emotional literacy",
      "Self regulation"
    ],
    correctAnswer: 0
  },
  {
    id: 63,
    week: 6,
    question: "The following are advantages of developing emotional intelligence, except------",
    options: [
      "Being able to accept criticism and responsibility",
      "Knowing why we do the things we do",
      "Being able to say no when we need to",
      "Being able to hide our feelings from others"
    ],
    correctAnswer: 3
  },
  {
    id: 64,
    week: 6,
    question: "The Pyramid of Emotional Intelligence is also known as the ___ layer model.",
    options: [
      "nine",
      "five",
      "seven",
      "eleven"
    ],
    correctAnswer: 0
  },
  {
    id: 65,
    week: 6,
    question: "EI can be developed at any stage of life through self-effort & training.",
    options: [
      "True",
      "False"
    ],
    correctAnswer: 0
  },
  {
    id: 66,
    week: 6,
    question: "When someone engages in___, they can regulate their emotions to ensure that others feel more comfortable.",
    options: [
      "emotional exhaustion",
      "emotional literacy",
      "empathy",
      "emotional labor"
    ],
    correctAnswer: 3
  },
  {
    id: 67,
    week: 6,
    question: "The management of emotions is ___.",
    options: [
      "a private act",
      "influenced by cultural and social norms",
      "done by actively shaping and directing feelings",
      "all of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 68,
    week: 6,
    question: "___ is seen when workers change their outward emotional expressions but do not attempt to feel the emotions that they are displaying.",
    options: [
      "deep acting",
      "emotional contagion",
      "surface acting",
      "emotional literacy"
    ],
    correctAnswer: 2
  },
  {
    id: 69,
    week: 6,
    question: "The concept of emotional contagion can be linked to biological basis of ___.",
    options: [
      "emotional neurons",
      "mirror neurons",
      "contagious neurons",
      "None of the given"
    ],
    correctAnswer: 1
  },
  {
    id: 70,
    week: 7,
    question: "___ defined learning as 'a change in human disposition or capacity that persists over a period of time and is not simply ascribable to processes of growth.",
    options: [
      "Bloom",
      "Dewey",
      "Gagne",
      "Kolb"
    ],
    correctAnswer: 2
  },
  {
    id: 71,
    week: 7,
    question: "The principles of contiguity (how close in time two events must be for a bond to be formed) and reinforcement (any means of increasing the likelihood that an event will be repeated) are central to explaining the learning process in the ___ orientation to learning.",
    options: [
      "Cognitive",
      "Humanistic",
      "Social and social-constructivist",
      "Behaviorist"
    ],
    correctAnswer: 3
  },
  {
    id: 72,
    week: 7,
    question: "Which of the following is not true about humanistic orientations to learning?",
    options: [
      "It has a quality of personal involvement",
      "It is self-initiated",
      "It is pervasive",
      "The locus of evaluation resides definitely outside the learner"
    ],
    correctAnswer: 3
  },
  {
    id: 73,
    week: 7,
    question: "The concept of situated learning is studied under which school of thought of learning theories?",
    options: [
      "behaviorist",
      "cognitive",
      "humanistic",
      "social"
    ],
    correctAnswer: 3
  },
  {
    id: 74,
    week: 7,
    question: "Which of the following is not one of the individual variable factors affecting learning?",
    options: [
      "ergonomics",
      "interest",
      "endurance",
      "ego",
      "perception"
    ],
    correctAnswer: 0
  },
  {
    id: 75,
    week: 7,
    question: "___ learners prefer maps, graphs, diagrams and charts to learn.",
    options: [
      "Visual",
      "Solitary",
      "Kinesthetic",
      "Auditory"
    ],
    correctAnswer: 0
  },
  {
    id: 76,
    week: 7,
    question: "___ learners search for connections, causes, patterns, and results in their learning.",
    options: [
      "linguistic",
      "kinesthetic",
      "visual",
      "logical"
    ],
    correctAnswer: 3
  },
  {
    id: 77,
    week: 7,
    question: "Effective instruction is ___.",
    options: [
      "interactive, generative and dynamic",
      "designed to accommodate student learning needs and styles",
      "guided by general pedagogical approaches",
      "eclectic",
      "all of the given"
    ],
    correctAnswer: 4
  },
  {
    id: 78,
    week: 7,
    question: "___ role of the trainer consists of transmitting information about a subject to the audience.",
    options: [
      "expert",
      "instructor",
      "facilitator",
      "co-learner"
    ],
    correctAnswer: 0
  },
  {
    id: 79,
    week: 7,
    question: "Which of the following is not a component of the ADDIE model?",
    options: [
      "analysis",
      "integration",
      "development",
      "evaluation"
    ],
    correctAnswer: 1
  },
  {
    id: 80,
    week: 8,
    question: "The word 'pedagogy' has been derived from the Greek word \"pedagogue\" which stands for___.",
    options: [
      "the science of learning",
      "the art of observing",
      "the art of teaching children",
      "none of the given"
    ],
    correctAnswer: 2
  },
  {
    id: 81,
    week: 8,
    question: "Which of the following statements is not true about pedagogy?",
    options: [
      "It assists both students and teachers in gaining an in-depth understanding of fundamental material.",
      "It is about suppressing responses from learners",
      "It enhances the student-teacher relationship",
      "It enables teachers to influence student learning with an intention to capture the attention of students"
    ],
    correctAnswer: 1
  },
  {
    id: 82,
    week: 8,
    question: "Which of the following is not a pedagogical approach in teaching?",
    options: [
      "reflective",
      "collective",
      "collaborative",
      "integrative"
    ],
    correctAnswer: 1
  },
  {
    id: 83,
    week: 8,
    question: "___ is a form of active learning that starts by posing questions, problems or scenarios rather than simply presenting established facts or portraying a smooth path to knowledge.",
    options: [
      "constructivist learning",
      "passive learning",
      "inquiry-based learning",
      "metalearning"
    ],
    correctAnswer: 2
  },
  {
    id: 84,
    week: 8,
    question: "Which of the following is a primary role of the instructor in experiential learning?",
    options: [
      "posing problems",
      "providing solutions",
      "blurring boundaries",
      "none of the given"
    ],
    correctAnswer: 0
  },
  {
    id: 85,
    week: 8,
    question: "The ''what is important?\" stage of the experiential learning process refers to the ___ stage",
    options: [
      "processing",
      "generalizing",
      "application",
      "reflecting"
    ],
    correctAnswer: 0
  },
  {
    id: 86,
    week: 8,
    question: "The ___ learning style as given by Kolb suggests that these individuals prefer to look at things from multiple perspectives and prefer to watch rather than do.",
    options: [
      "Assimilating",
      "Accommodating",
      "Converging",
      "Diverging"
    ],
    correctAnswer: 3
  },
  {
    id: 87,
    week: 8,
    question: "The following factors influence preferred learning styles except___",
    options: [
      "career choice",
      "personality",
      "educational specialization",
      "genes"
    ],
    correctAnswer: 3
  },
  {
    id: 88,
    week: 8,
    question: "Integrative learning often involves three steps. Which of the following is not one of them?",
    options: [
      "collaboration",
      "integrative enquiry",
      "application and transfer",
      "reflection"
    ],
    correctAnswer: 0
  },
  {
    id: 89,
    week: 8,
    question: "In transformative learning, ___ includes a student's habit of the mind, as well as a personal point of view.",
    options: [
      "intentional content",
      "frame of reference",
      "frame of context",
      "none of the given"
    ],
    correctAnswer: 1
  },
  {
    id: 90,
    week: 9,
    question: "E-learning implies ___ learning",
    options: [
      "mentor assisted",
      "teacher enhanced",
      "computer enhanced",
      "electricity enhanced"
    ],
    correctAnswer: 2
  },
  {
    id: 91,
    week: 9,
    question: "___ type of e-learning is highly interactive, which includes graphics, video, audio and games too.",
    options: [
      "text driven",
      "simulation",
      "interactive",
      "none of the given"
    ],
    correctAnswer: 1
  },
  {
    id: 92,
    week: 9,
    question: "Which of the following is not true about e-learning?",
    options: [
      "one can have access to the content any number of times",
      "it helps in developing new policies",
      "it saves time for the students, they don't need to travel to the institution",
      "it is targeted to cater to the needs of students specifically"
    ],
    correctAnswer: 3
  },
  {
    id: 93,
    week: 9,
    question: "As learning depends on the learner's prior experience, and no two learners will have the same experiences, new information will be dealt with in different ways by different learners. This statement means that learning is ___.",
    options: [
      "goal-oriented",
      "dependent on self-awareness",
      "social",
      "idiosyncratic"
    ],
    correctAnswer: 3
  },
  {
    id: 94,
    week: 9,
    question: "Which of the following is a way of facilitating the social dimension to learning?",
    options: [
      "e-mails",
      "online discussions",
      "virtual communities",
      "all of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 95,
    week: 9,
    question: "We can say that when we're good at something after practice, it's usually because ___",
    options: [
      "our brain has become automated",
      "our brain has released better chemicals",
      "our brain has made stronger connections with this information",
      "our brain has prioritized this information over others"
    ],
    correctAnswer: 2
  },
  {
    id: 96,
    week: 9,
    question: "Learners may multitask when engaging in an online course, which could be resulting in ___.",
    options: [
      "hyperfocus",
      "better retrieval",
      "shorter attention spans",
      "None of the given"
    ],
    correctAnswer: 2
  },
  {
    id: 97,
    week: 9,
    question: "The cognitive load theory suggests that when we overload our___, we are unable to acquire and process new information.",
    options: [
      "sensory memory",
      "encoding",
      "retrieval",
      "working memory"
    ],
    correctAnswer: 3
  },
  {
    id: 98,
    week: 9,
    question: "There are five critical aspects of psychology which are needed to guarantee the implementation of successful eLearning. Which of the following is not one of them?",
    options: [
      "evolution",
      "self-discipline",
      "stress",
      "emotion"
    ],
    correctAnswer: 0
  },
  {
    id: 99,
    week: 9,
    question: "___ is a learning tool, because the explicit navigation of the topic and association types might enable meaningful learning and it helps to reduce the cognitive loads caused by Elearning content and constant attention.",
    options: [
      "topic map",
      "schema",
      "prototype",
      "instructional map"
    ],
    correctAnswer: 0
  },
  {
    id: 100,
    week: 10,
    question: "The Readiness Model for New Normal in Education designed by many educational institutions caters to the following components except ___.",
    options: [
      "parent readiness",
      "learner readiness",
      "society readiness",
      "teacher readiness"
    ],
    correctAnswer: 2
  },
  {
    id: 101,
    week: 10,
    question: "In 2018, Global Education and Skills Forum noted that the 'future' teacher would need some skills to thrive in the 21st century. Which of the following is not one of them?",
    options: [
      "Being a facilitator",
      "Internal focus",
      "Strong social skills",
      "Data analysis"
    ],
    correctAnswer: 1
  },
  {
    id: 102,
    week: 10,
    question: "Which of the following impacts student learning?",
    options: [
      "Their perception about their intelligence and ability",
      "Prior knowledge",
      "Their context",
      "All of the given"
    ],
    correctAnswer: 3
  },
  {
    id: 103,
    week: 10,
    question: "Which of the following statements is not true?",
    options: [
      "Techniques linked to self-control contribute to more effective learning if taught and applied correctly",
      "Student creativity can be encouraged.",
      "Clear, explanatory and timely feedback to students is important for learning",
      "Students tend to enjoy learning and have better outcomes when their motivation is more extrinsic than intrinsic"
    ],
    correctAnswer: 3
  },
  {
    id: 104,
    week: 10,
    question: "Both formative and summative assessment are important and useful, provided they are applied and interpreted appropriately.",
    options: [
      "True",
      "False"
    ],
    correctAnswer: 0
  },
  {
    id: 105,
    week: 10,
    question: "Individual differences are the unique ways each human being differs from another. It can be handled through using different techniques. Which of the following is not one of them?",
    options: [
      "observation",
      "sociograms",
      "rating scales",
      "ignorance"
    ],
    correctAnswer: 3
  },
  {
    id: 106,
    week: 10,
    question: "Clapping is an example of ___ reward.",
    options: [
      "tangible",
      "financial",
      "social",
      "none of the given"
    ],
    correctAnswer: 2
  },
  {
    id: 107,
    week: 10,
    question: "___ is the process of judging the value or worth of an individual's achievements or characteristics.",
    options: [
      "Goal-setting",
      "Classroom conduct",
      "Formation",
      "Evaluation"
    ],
    correctAnswer: 3
  },
  {
    id: 108,
    week: 10,
    question: "___ refers to the frequent, interactive assessment of student progress to identify learning needs and shape teaching.",
    options: [
      "Formative assessment",
      "Summative assessment",
      "Collective assessment",
      "None of the given"
    ],
    correctAnswer: 0
  },
  {
    id: 109,
    week: 10,
    question: "''That is an intelligent response, well done'' is an example of a ___ level feedback.",
    options: [
      "Task-level",
      "Process-level",
      "Facilitator-level",
      "Personal-level"
    ],
    correctAnswer: 3
  },
  {
    id: 110,
    week: 11,
    question: "___ refers to a complex set of mental abilities underlying social stimulus perception, processing, interpretation, and response.",
    options: [
      "social schema",
      "emotional cognition",
      "social cognition",
      "emotional schema"
    ],
    correctAnswer: 2
  },
  {
    id: 111,
    week: 11,
    question: "Piaget's conception of ___ views information inconsistent with an individual's cognitive structures as an initiator for assimilation and accommodation processes.",
    options: [
      "assimilation and accommodation schema",
      "cognitive determinism",
      "reciprocal dynamism",
      "cognitive conflict"
    ],
    correctAnswer: 3
  },
  {
    id: 112,
    week: 11,
    question: "During the earliest stages of development, children see the world from their own perspective and struggle to think about how other people may view the world. This highlights that initially, children are ___.",
    options: [
      "egocentric",
      "idiosyncratic",
      "egoistic",
      "egomaniac"
    ],
    correctAnswer: 0
  },
  {
    id: 113,
    week: 11,
    question: "Which of the following is false regarding social cognition?",
    options: [
      "It develops in childhood and adolescence",
      "When looking at a social situation, any two people may have wildly different interpretations.",
      "It includes complex abilities like theory of mind",
      "There are no cultural differences in social cognition"
    ],
    correctAnswer: 3
  },
  {
    id: 114,
    week: 11,
    question: "Social processes influence how information is selected, organized, integrated, and retrieved. This highlights the ___ hypothesis.",
    options: [
      "social cue",
      "cognitive influence",
      "schema influence",
      "social mediation"
    ],
    correctAnswer: 1
  },
  {
    id: 115,
    week: 11,
    question: "The social cognitive theory is developed by ___.",
    options: [
      "Watson",
      "Piaget",
      "Bandura",
      "Freud"
    ],
    correctAnswer: 2
  },
  {
    id: 116,
    week: 11,
    question: "___ refers to the internal or external responses to a person's behavior that affect the likelihood of continuing or discontinuing the behavior.",
    options: [
      "modeling",
      "schemas",
      "awards",
      "reinforcements"
    ],
    correctAnswer: 3
  },
  {
    id: 117,
    week: 11,
    question: "Observational learning occurs through the sequence of ___ number of processes. One of those is attentional processes.",
    options: [
      "four",
      "five",
      "six",
      "seven"
    ],
    correctAnswer: 0
  },
  {
    id: 118,
    week: 11,
    question: "The ___ model of observational learning involves an actual individual demonstrating or acting out a behavior.",
    options: [
      "live",
      "symbolic",
      "verbal instructional",
      "contextual"
    ],
    correctAnswer: 0
  },
  {
    id: 119,
    week: 11,
    question: "___ suggests that our behavior, personal factors, and environmental factors all influence each other.",
    options: [
      "environmental dynamism",
      "reciprocal determinism",
      "collective determinism",
      "reciprocal dynamism"
    ],
    correctAnswer: 1
  }
];

export const getQuestionsByWeek = (week: number): Question[] => {
  return questionsData.filter(q => q.week === week);
};

export const getQuestionsByWeeks = (weeks: number[]): Question[] => {
  return questionsData.filter(q => weeks.includes(q.week));
};

export const getTotalWeeks = (): number => {
  return 12;
};

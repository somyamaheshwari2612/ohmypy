export const CHALLENGES = [

  // =========================================
  // PRINT SAGA
  // =========================================

  {
    id: "print_001",

    type: "blank-canvas",

    title: "Your First Spell",

    difficulty: "beginner",

    estimatedTime: "1 min",

    xpReward: 10,

    isVerified: true,

    learningConcept: "print_function",

    villainTheme: "The Silent Terminal",

    tags: ["print", "beginner", "basics"],

    objective:
      "Pyara wants to test whether your terminal is alive 👀\n\nWrite code that prints exactly:\nHello World",

    startingCode:
      "# Wake up the terminal ✨\n",

    expectedOutput:
      "Hello World\n",

    hints: [
      "Python uses the print() function to display text.",
      "Text should go inside quotation marks."
    ],

    commonMistakes: [
      "missing_quotes",
      "missing_parentheses",
      "capitalization_mismatch"
    ],

    successMessage:
      "The terminal has spoken 😭✨"
  },

  {
    id: "print_002",

    type: "fix-the-bug",

    title: "The Missing Quotes Disaster",

    difficulty: "beginner",

    estimatedTime: "2 min",

    xpReward: 15,

    isVerified: true,

    learningConcept: "strings",

    villainTheme: "Quote Goblin",

    tags: ["strings", "syntax", "print"],

    objective:
      "Fix the code so it correctly prints:\nPython is fun",

    startingCode:
      "print(Python is fun)",

    expectedOutput:
      "Python is fun\n",

    hints: [
      "Python gets confused if text has no quotes.",
      "Strings need quotation marks."
    ],

    commonMistakes: [
      "missing_quotes",
      "editing_print_function"
    ],

    successMessage:
      "The Quote Goblin has been defeated ✨"
  },

  {
    id: "print_003",

    type: "predict-output",

    title: "Double Trouble",

    difficulty: "beginner",

    estimatedTime: "2 min",

    xpReward: 15,

    isVerified: true,

    learningConcept: "multiple_prints",

    villainTheme: "Terminal Echo",

    tags: ["print", "output", "basics"],

    objective:
      "What will this code print?",

    startingCode:
      "print('Hello')\nprint('World')",

    options: [
      "HelloWorld",
      "Hello\nWorld",
      "World\nHello",
      "Error"
    ],

    correctOption:
      "Hello\nWorld",

    explanation:
      "Each print() statement starts on a new line, so 'Hello' and 'World' appear separately.",

    expectedOutput:
      "Hello\nWorld\n",

    hints: [
      "Each print() creates a new line.",
      "Read the code from top to bottom."
    ],

    commonMistakes: [
      "assuming_same_line_output"
    ],

    successMessage:
      "You successfully predicted the terminal chaos 😭"
  },

  // =========================================
  // VARIABLE CHAOS
  // =========================================

  {
    id: "variables_001",

    type: "blank-canvas",

    title: "The Name Vault",

    difficulty: "beginner",

    estimatedTime: "3 min",

    xpReward: 20,

    isVerified: true,

    learningConcept: "variables",

    villainTheme: "Memory Keeper",

    tags: ["variables", "strings", "beginner"],

    objective:
      "Create a variable called name and store your name inside it.\n\nThen print the variable.",

    startingCode:
      "# Store your name here 👀\n",

    expectedOutput:
      "Somya\n",

    hints: [
      "Variables store information.",
      "Use = to assign a value."
    ],

    commonMistakes: [
      "missing_quotes",
      "using_print_without_variable"
    ],

    successMessage:
      "The Memory Keeper now knows your identity ✨"
  },

  {
    id: "variables_002",

    type: "predict-output",

    title: "The Value Switch",

    difficulty: "beginner",

    estimatedTime: "2 min",

    xpReward: 20,

    isVerified: true,

    learningConcept: "variable_reassignment",

    villainTheme: "Identity Crisis",

    tags: ["variables", "math", "logic"],

    objective:
      "What will this code print?",

    startingCode:
      "score = 5\nscore = score + 10\nprint(score)",

    options: [
      "5",
      "10",
      "15",
      "Error"
    ],

    correctOption:
      "15",

    explanation:
      "Python takes the old value of score (5), adds 10, and stores the result back into score.",

    expectedOutput:
      "15\n",

    hints: [
      "Variables can change their value.",
      "Read the reassignment carefully."
    ],

    commonMistakes: [
      "assuming_variable_stays_same"
    ],

    successMessage:
      "Variable reassignment no longer scares you 😭"
  },

  // =========================================
  // IF ELSE DRAMA
  // =========================================

  {
    id: "ifelse_001",

    type: "fix-the-bug",

    title: "The Colon Goblin",

    difficulty: "beginner",

    estimatedTime: "2 min",

    xpReward: 25,

    isVerified: true,

    learningConcept: "if_statement",

    villainTheme: "Colon Goblin",

    tags: ["if", "syntax", "conditions"],

    objective:
      "Fix the code so it correctly prints:\nAccess Granted",

    startingCode:
      "age = 20\nif age > 18\n    print('Access Granted')",

    expectedOutput:
      "Access Granted\n",

    hints: [
      "Python blocks usually end with a special symbol.",
      "Look carefully at the if statement."
    ],

    commonMistakes: [
      "missing_colon",
      "wrong_indentation"
    ],

    successMessage:
      "The Colon Goblin has retreated for now 😭"
  },

  {
    id: "ifelse_002",

    type: "predict-output",

    title: "The Truth Detector",

    difficulty: "beginner",

    estimatedTime: "2 min",

    xpReward: 20,

    isVerified: true,

    learningConcept: "comparisons",

    villainTheme: "Boolean Oracle",

    tags: ["if", "comparison", "logic"],

    objective:
      "What will this code print?",

    startingCode:
      "coins = 10\nif coins > 5:\n    print('Rich')",

    options: [
      "Rich",
      "10",
      "coins",
      "Error"
    ],

    correctOption:
      "Rich",

    explanation:
      "Since 10 is greater than 5, the condition becomes true and Python runs the print statement.",

    expectedOutput:
      "Rich\n",

    hints: [
      "Check whether the condition is true or false.",
      "If the condition is true, the indented code runs."
    ],

    commonMistakes: [
      "comparison_confusion"
    ],

    successMessage:
      "The Boolean Oracle approves your logic ✨"
  },

  // =========================================
  // LOOP KINGDOM
  // =========================================

  {
    id: "loops_001",

    type: "blank-canvas",

    title: "Rocket Countdown",

    difficulty: "beginner",

    estimatedTime: "4 min",

    xpReward: 35,

    isVerified: true,

    learningConcept: "for_loops",

    villainTheme: "Loop Kingdom",

    tags: ["loops", "range", "printing"],

    objective:
      "Pyara is preparing a rocket launch 🚀\n\nWrite a loop that prints:\n1\n2\n3\n4\n5",

    startingCode:
      "# Launch sequence begins here 🚀\n",

    expectedOutput:
      "1\n2\n3\n4\n5\n",

    hints: [
      "Use a for loop.",
      "range(1, 6) might help 👀"
    ],

    commonMistakes: [
      "wrong_loop_range",
      "missing_colon",
      "wrong_indentation"
    ],

    successMessage:
      "Rocket successfully launched 😭🚀"
  },

  {
    id: "loops_002",

    type: "fix-the-bug",

    title: "The Infinite Sadness",

    difficulty: "intermediate",

    estimatedTime: "5 min",

    xpReward: 45,

    isVerified: true,

    learningConcept: "while_loops",

    villainTheme: "Infinite Loop Dragon",

    tags: ["loops", "while", "logic"],

    objective:
      "Fix the code so it prints numbers from 1 to 3 and then stops.",

    startingCode:
      "count = 1\nwhile count <= 3:\n    print(count)",

    expectedOutput:
      "1\n2\n3\n",

    hints: [
      "Something inside the loop needs to change.",
      "The loop condition never becomes false right now."
    ],

    commonMistakes: [
      "forgetting_increment",
      "infinite_loop"
    ],

    successMessage:
      "The Infinite Loop Dragon has finally calmed down 😭"
  },

  // =========================================
  // FIBONACCI + FACTORIAL
  // =========================================

  {
    id: "math_001",

    type: "blank-canvas",

    title: "The Rabbit Pattern",

    difficulty: "intermediate",

    estimatedTime: "6 min",

    xpReward: 60,

    isVerified: true,

    learningConcept: "fibonacci_sequence",

    villainTheme: "Pattern Sorcery",

    tags: ["loops", "patterns", "math"],

    objective:
      "The Fibonacci sequence is a pattern where each new number is created by adding the previous two numbers together.\n\nExample:\n1, 1, 2, 3, 5, 8...\n\nWrite code that prints the first 5 Fibonacci numbers.",

    startingCode:
      "# Build the Fibonacci magic ✨\n",

    expectedOutput:
      "1\n1\n2\n3\n5\n",

    hints: [
      "You need to remember the previous TWO numbers.",
      "A loop will help repeat the pattern."
    ],

    commonMistakes: [
      "resetting_variables_inside_loop",
      "wrong_loop_range",
      "printing_before_updating"
    ],

    successMessage:
      "The Rabbit Pattern has been mastered 🐇✨"
  },

  {
    id: "math_002",

    type: "blank-canvas",

    title: "Factorial Forge",

    difficulty: "intermediate",

    estimatedTime: "5 min",

    xpReward: 55,

    isVerified: true,

    learningConcept: "factorial",

    villainTheme: "Multiplication Machine",

    tags: ["math", "loops", "factorial"],

    objective:
      "A factorial means multiplying a number by all the numbers before it.\n\nExample:\n5! = 5 × 4 × 3 × 2 × 1 = 120\n\nWrite code that prints the factorial of 5.",

    startingCode:
      "# Build your factorial logic here ⚙️\n",

    expectedOutput:
      "120\n",

    hints: [
      "You will need multiplication.",
      "A loop can repeatedly multiply values together."
    ],

    commonMistakes: [
      "starting_from_zero",
      "using_addition_instead_of_multiplication",
      "wrong_loop_range"
    ],

    successMessage:
      "The Multiplication Machine is now under your control 😭⚙️"
  }

];
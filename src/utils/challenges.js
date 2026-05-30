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

    title: "Name Tag",

    difficulty: "beginner",

    estimatedTime: "3 min",

    xpReward: 20,

    isVerified: true,

    learningConcept: "variables",

    villainTheme: "Memory Keeper",

    tags: ["variables", "strings", "beginner"],

    objective: "Create a variable called name and store the name 'Pyaara' inside it. Then print the variable.",

    startingCode:
      "# Store Pyaara here 👀\n",

    expectedOutput:
      "Pyaara\n",

    hints: [
      "Variables store information.",
      "Use = to assign a value."
    ],

    commonMistakes: [
      "missing_quotes",
      "using_print_without_variable"
    ],

    successMessage:
      "Pyaara Khush hua 😼 ✨"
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
  },
  // =========================================
  // COLLECTIONS UNIVERSE (LISTS)
  // =========================================

  {
    id: "lists_001",
    type: "predict-output",
    title: "The Zero Index Trap",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 20,
    isVerified: true,
    learningConcept: "list_indexing",
    villainTheme: "The Index Goblin",
    tags: ["lists", "indexing", "beginner"],
    objective: "What will this code print?",
    startingCode: "potions = ['health', 'mana', 'stamina']\nprint(potions[1])",
    options: [
      "health",
      "mana",
      "stamina",
      "Error"
    ],
    correctOption: "mana",
    explanation: "Python starts counting from 0! So index 0 is 'health', and index 1 is 'mana'. The Index Goblin tricks everyone with this 😭",
    expectedOutput: "mana\n",
    hints: [
      "Computers don't start counting at 1.",
      "0 is the first item, 1 is the second item."
    ],
    commonMistakes: [
      "assuming_one_based_indexing"
    ],
    successMessage: "You dodged the Zero Index Trap like a pro ✨"
  },

  {
    id: "lists_002",
    type: "blank-canvas",
    title: "Expanding the Potion Bag",
    difficulty: "beginner",
    estimatedTime: "3 min",
    xpReward: 25,
    isVerified: true,
    learningConcept: "list_append",
    villainTheme: "Inventory Manager",
    tags: ["lists", "methods", "append"],
    objective: "You have a list of items. Use the .append() method to add 'potion' to the end of the bag, then print the bag.",
    startingCode: "bag = ['sword', 'shield']\n# Add 'potion' here\n\n# Print the bag\n",
    expectedOutput: "['sword', 'shield', 'potion']\n",
    hints: [
      "Use the magic word .append() attached to your list.",
      "Don't forget to print the variable 'bag' at the end!"
    ],
    commonMistakes: [
      "using_plus_operator_wrong",
      "forgetting_to_print",
      "capitalization_mismatch"
    ],
    successMessage: "Inventory updated! You are ready for battle ⚔️"
  },

  {
    id: "lists_003",
    type: "fix-the-bug",
    title: "The Roll Call Chaos",
    difficulty: "intermediate",
    estimatedTime: "4 min",
    xpReward: 35,
    isVerified: true,
    learningConcept: "for_loops_with_lists",
    villainTheme: "Classroom Chaos",
    tags: ["lists", "loops", "iteration"],
    objective: "Fix the loop syntax so it correctly prints every ninja in the list one by one.",
    startingCode: "ninjas = ['Naruto', 'Sasuke', 'Sakura']\nfor ninja ninjas:\n    print(ninja)",
    expectedOutput: "Naruto\nSasuke\nSakura\n",
    hints: [
      "A 'for' loop needs the magic word 'in'.",
      "Read it like plain English: for every ninja IN the list of ninjas."
    ],
    commonMistakes: [
      "missing_in_keyword",
      "missing_colon",
      "wrong_indentation"
    ],
    successMessage: "The squad is finally assembled 🌸✨"
  },

  // =========================================
  // FUNCTION SORCERY
  // =========================================

  {
    id: "funcs_001",
    type: "blank-canvas",
    title: "Your First Spell Recipe",
    difficulty: "intermediate",
    estimatedTime: "5 min",
    xpReward: 40,
    isVerified: true,
    learningConcept: "defining_functions",
    villainTheme: "Spellbook Syntax",
    tags: ["functions", "def", "intermediate"],
    objective: "Create a function (spell) called 'greet' that prints exactly: 'Hello, traveler!'\n\nThen, don't forget to actually call (use) the function at the bottom!",
    startingCode: "# Define your spell here using 'def'\n\n\n# Call your spell below\n",
    expectedOutput: "Hello, traveler!\n",
    hints: [
      "Use the 'def' keyword to start making a function.",
      "Don't forget the parentheses () and colon :",
      "Just defining it doesn't run it. You have to type greet() at the bottom to cast it."
    ],
    commonMistakes: [
      "forgetting_to_call_function",
      "missing_colon",
      "wrong_indentation"
    ],
    successMessage: "You are officially a Python Sorcerer 🧙‍♂️✨"
  },

  {
    id: "funcs_002",
    type: "fix-the-bug",
    title: "The Missing Portal Key",
    difficulty: "intermediate",
    estimatedTime: "4 min",
    xpReward: 45,
    isVerified: true,
    learningConcept: "function_parameters",
    villainTheme: "Portal Master",
    tags: ["functions", "parameters", "arguments"],
    objective: "This function is supposed to say hello to whoever is passed into it. But the Portal Master locked it! Fix the code so it prints: Hello Coder",
    startingCode: "def say_hello():\n    print('Hello ' + name)\n\nsay_hello('Coder')",
    expectedOutput: "Hello Coder\n",
    hints: [
      "The function 'say_hello' is being handed the string 'Coder', but it has no parameter (variable) in its parentheses to catch it!",
      "Put 'name' inside the parentheses of the def statement."
    ],
    commonMistakes: [
      "missing_parameter",
      "changing_function_call_instead",
      "typo_in_variable_name"
    ],
    successMessage: "The Portal Master bows to your logic 😼🚪"
  }

];
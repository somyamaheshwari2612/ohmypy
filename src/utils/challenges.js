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
  },

  {
    id: "funcs_003",
    type: "blank-canvas",
    title: "The Return Spell",
    difficulty: "intermediate",
    estimatedTime: "4 min",
    xpReward: 40,
    isVerified: true,
    learningConcept: "return_statement",
    villainTheme: "The Void of None",
    tags: ["functions", "return", "math"],
    objective: "Create a function called 'double' that takes a parameter 'x' and returns double its value (x * 2).\n\nThen call double(5) and print the result so it prints: 10",
    startingCode: "# Write your function with return here\n\n\n# Call it and print the result\n",
    expectedOutput: "10\n",
    hints: [
      "Use 'return x * 2' inside your function.",
      "print(double(5)) will print the returned answer."
    ],
    commonMistakes: [
      "using_print_inside_instead_of_return",
      "forgetting_to_call_and_print"
    ],
    successMessage: "The Void of None has been defeated! Return power mastered 💎✨"
  },

  {
    id: "strings_004",
    type: "fix-the-bug",
    title: "The Upper Case Shout",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 20,
    isVerified: true,
    learningConcept: "string_methods",
    villainTheme: "Whisper Demon",
    tags: ["strings", "methods", "upper"],
    objective: "Make Python shout 'OHMYPY' in all uppercase letters using the .upper() string method.\n\nFix the code so it prints: OHMYPY",
    startingCode: "app = 'ohmypy'\n# Fix the method call below\nprint(app.upper)",
    expectedOutput: "OHMYPY\n",
    hints: [
      "In Python, methods are actions that need parentheses: .upper()",
      "Add () after upper!"
    ],
    commonMistakes: [
      "forgetting_parentheses_on_method",
      "spelling_upper_wrong"
    ],
    successMessage: "Your voice echoed through the realm: OHMYPY! 📣✨"
  },

  {
    id: "lists_004",
    type: "blank-canvas",
    title: "Counting The Clan",
    difficulty: "beginner",
    estimatedTime: "3 min",
    xpReward: 25,
    isVerified: true,
    learningConcept: "len_function",
    villainTheme: "The Endless Scroll",
    tags: ["lists", "len", "basics"],
    objective: "Use Python's built-in len() function to measure the length of the 'heroes' list and print the count: 4",
    startingCode: "heroes = ['Goku', 'Luffy', 'Naruto', 'Zoro']\n# Print the total number of heroes using len()\n",
    expectedOutput: "4\n",
    hints: [
      "len(heroes) calculates the number of items in the list.",
      "Wrap it inside print() like: print(len(heroes))"
    ],
    commonMistakes: [
      "counting_manually_without_len",
      "missing_print"
    ],
    successMessage: "The Census Bureau approves! 4 legends detected 📜⚔️"
  },

  {
    id: "logic_003",
    type: "predict-output",
    title: "The Truth Gate",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 20,
    isVerified: true,
    learningConcept: "booleans_and_comparison",
    villainTheme: "Gatekeeper of Truth",
    tags: ["booleans", "comparison", "predict"],
    objective: "Predict what will be printed to the terminal when this comparison runs.",
    startingCode: "level = 10\nis_boss = level >= 10\nprint(is_boss)",
    options: ["True", "False", "None", "Error"],
    correctOption: "True",
    explanation: "Because level is 10, the statement 10 >= 10 evaluates to True!",
    successMessage: "The Gatekeeper opens the gate for the worthy! ⛩️✨"
  },

  {
    id: "math_003",
    type: "blank-canvas",
    title: "The Remainder Riddle",
    difficulty: "intermediate",
    estimatedTime: "3 min",
    xpReward: 30,
    isVerified: true,
    learningConcept: "modulo_operator",
    villainTheme: "The Odd Goblin",
    tags: ["math", "modulo", "operators"],
    objective: "In Python, the modulo operator % gives you the remainder of division.\n\nCalculate and print 17 % 5 to find what is left over (should print 2).",
    startingCode: "# Use the % operator to print 17 % 5\n",
    expectedOutput: "2\n",
    hints: [
      "5 goes into 17 three times (15), leaving a remainder of 2.",
      "Write: print(17 % 5)"
    ],
    commonMistakes: [
      "using_division_slash_instead",
      "hardcoding_number_2"
    ],
    successMessage: "The riddle is unraveled! Modulo arithmetic conquered 🧩✨"
  },

  {
    id: "funcs_004",
    type: "blank-canvas",
    title: "The Square Crafter",
    difficulty: "intermediate",
    estimatedTime: "4 min",
    xpReward: 35,
    isVerified: true,
    learningConcept: "math_functions",
    villainTheme: "Geometric Sorcery",
    tags: ["functions", "math", "powers"],
    objective: "Define a function 'square(n)' that returns n multiplied by itself (n * n or n ** 2).\n\nThen call square(6) and print the result so it displays: 36",
    startingCode: "# Define square(n) below\n\n\n# Call square(6) and print it\n",
    expectedOutput: "36\n",
    hints: [
      "def square(n): return n * n",
      "print(square(6)) will output 36."
    ],
    commonMistakes: [
      "forgetting_return",
      "calling_wrong_number"
    ],
    successMessage: "Geometric mastery achieved! 📐✨"
  },

  {
    id: "dict_001",
    type: "blank-canvas",
    title: "The Treasure Vault",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 25,
    isVerified: true,
    learningConcept: "dictionaries",
    villainTheme: "The Vault Keeper",
    tags: ["dictionaries", "keys", "data-structures"],
    objective: "In Python, dictionaries store key-value pairs.\n\nAccess the 'gold' key from the 'vault' dictionary and print its value (500).",
    startingCode: "vault = {'gems': 50, 'gold': 500, 'potions': 3}\n# Print the amount of gold inside the vault\n",
    expectedOutput: "500\n",
    hints: [
      "Access dictionary values using bracket notation: vault['gold']",
      "Pass that directly to print()"
    ],
    commonMistakes: [
      "missing_quotes_in_key",
      "printing_whole_dictionary"
    ],
    successMessage: "The Vault Keeper grants you 500 gold! 💰🗝️"
  },

  {
    id: "loops_004",
    type: "blank-canvas",
    title: "Rocket Countdown",
    difficulty: "intermediate",
    estimatedTime: "3 min",
    xpReward: 30,
    isVerified: true,
    learningConcept: "while_loops",
    villainTheme: "Launch Controller",
    tags: ["loops", "countdown", "basics"],
    objective: "Write code that prints:\n3\n2\n1\nBlastoff!\n\nEach on a new line.",
    startingCode: "# Print the countdown 3, 2, 1, Blastoff!\n",
    expectedOutput: "3\n2\n1\nBlastoff!\n",
    hints: [
      "You can use a loop like 'for count in [3, 2, 1]: print(count)' followed by print('Blastoff!')",
      "Make sure Blastoff! has an exclamation point."
    ],
    commonMistakes: [
      "misspelling_blastoff",
      "counting_wrong_order"
    ],
    successMessage: "Ignition confirmed! Rocket ascending into orbit 🚀✨"
  },

  {
    id: "strings_005",
    type: "blank-canvas",
    title: "The Blade of Slicing",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 20,
    isVerified: true,
    learningConcept: "string_slicing",
    villainTheme: "The Word Slicer",
    tags: ["strings", "slicing", "indexes"],
    objective: "Python strings can be sliced using [start:stop].\n\nSlice the first 4 characters of 'sword' ('Excalibur') and print it so it prints: Exca",
    startingCode: "sword = 'Excalibur'\n# Slice first 4 letters and print\n",
    expectedOutput: "Exca\n",
    hints: [
      "Use sword[0:4] to get characters from index 0 up to 4.",
      "print(sword[0:4])"
    ],
    commonMistakes: [
      "using_wrong_stop_index",
      "off_by_one"
    ],
    successMessage: "Clean slice! The legendary blade gleams 🗡️✨"
  },

  {
    id: "lists_005",
    type: "blank-canvas",
    title: "Party Recruitment",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 25,
    isVerified: true,
    learningConcept: "list_methods_append",
    villainTheme: "Guild Recruiter",
    tags: ["lists", "append", "methods"],
    objective: "Add 'Mage' to the party list using the .append() method, then print the entire party list.\n\nShould print: ['Warrior', 'Rogue', 'Mage']",
    startingCode: "party = ['Warrior', 'Rogue']\n# Append 'Mage' and print party\n",
    expectedOutput: "['Warrior', 'Rogue', 'Mage']\n",
    hints: [
      "party.append('Mage')",
      "print(party)"
    ],
    commonMistakes: [
      "reassigning_party_to_append",
      "missing_print"
    ],
    successMessage: "Party roster updated! Magic power joined your squad 🧙‍♂️⚡"
  },

  {
    id: "math_004",
    type: "blank-canvas",
    title: "Power of Python",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 20,
    isVerified: true,
    learningConcept: "exponentiation",
    villainTheme: "The Binary Titan",
    tags: ["math", "powers", "operators"],
    objective: "In Python, the ** operator raises a number to a power.\n\nCalculate and print 2 to the 8th power (2 ** 8), which outputs: 256",
    startingCode: "# Calculate and print 2 ** 8\n",
    expectedOutput: "256\n",
    hints: [
      "Use 2 ** 8 inside print().",
      "print(2 ** 8)"
    ],
    commonMistakes: [
      "using_caret_symbol_instead",
      "typing_2_times_8"
    ],
    successMessage: "Pure binary computational power unlocked: 256 ⚡🤖"
  },

  {
    id: "logic_004",
    type: "fix-the-bug",
    title: "The Bouncer's Logic",
    difficulty: "beginner",
    estimatedTime: "2 min",
    xpReward: 20,
    isVerified: true,
    learningConcept: "if_else_indentation",
    villainTheme: "Club Bouncer",
    tags: ["logic", "if-else", "indentation"],
    objective: "The bouncer's Python code has indentation errors!\n\nFix the indentation so that when age = 20, it prints:\nWelcome to the club!",
    startingCode: "age = 20\nif age >= 18:\nprint('Welcome to the club!')\nelse:\nprint('Entry denied!')",
    expectedOutput: "Welcome to the club!\n",
    hints: [
      "The lines inside 'if' and 'else' must be indented with 4 spaces (or a tab).",
      "Add indentation before both print statements."
    ],
    commonMistakes: [
      "leaving_prints_unindented",
      "changing_age"
    ],
    successMessage: "The bouncer opens the velvet rope! VIP access granted 🎟️✨"
  }

];
export const ARC_1_AWAKENING = {
  arcId: "arc_1",
  arcTitle: "ARC 1 — The Awakening",
  arcGoal: "Remove fear, teach basic syntax, tiny wins.",
  modules: [
    {
      moduleId: "mod_speaking_01",
      moduleTitle: "Speaking To Python",
      topics: [
        {
          id: "topic_print_01",
          title: "1. The Print Command",
          whatIsThis: "Think of print() as Python's mouth. If you want Python to say something out loud to the screen, you have to put it inside the print parentheses.",
          whyPythonCares: "Python is a computer. It processes math and logic silently in its brain. If you do not use the print() command, it will figure out the answer but keep it a secret forever! You have to tell it to speak.",
          basicExample: {
            code: "print(\"Hello World!\")",
            explanation: "Python opens its mouth and says Hello World! out loud to the screen."
          },
          villainArc: {
            name: "The Silent Treatment",
            description: "If you type a math problem like 5 + 5 and hit run without using print(), the screen stays completely blank. Python did the math, but you forgot to ask it to tell you the answer!"
          },
          mentalShortcut: "print() is a megaphone. Whatever you put inside the parentheses gets shouted to the screen.",
          realWorldUse: "Every time your phone screen shows a notification or a game shows your final score, a print-like command is working behind the scenes.",
          miniPractices: [
            {
              id: "prac_print_1",
              title: "Make Python Speak",
              objective: "Make Python say exactly: Hello!",
              type: "code",
              startingCode: "# Type your print statement below\n",
              expectedOutput: "Hello!",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_strings_01",
          title: "2. Strings & Quotes",
          whatIsThis: "Strings are just human text like words, letters, or emojis. But to tell Python that you are typing human text, you MUST wrap your words in quotation marks like \"this\".",
          whyPythonCares: "Python reads code like a strict dictionary. If you type the word Hello without quotes, Python panics and searches its dictionary for a secret coding command named Hello. Quotes tell Python: Relax, this is just human text, don't overthink it.",
          basicExample: {
            code: "print(\"I love coding\")",
            explanation: "Because of the quotes, Python knows 'I love coding' is just a string of text to display, not a complex command to execute."
          },
          villainArc: {
            name: "The Missing Quote Monster (SyntaxError)",
            description: "Beginners often forget the quotes. If you type print(Dog), the monster crashes your code because Python thinks Dog is a highly classified variable, not the furry animal!"
          },
          mentalShortcut: "Quotes are a protective bubble. They protect your human words from Python's strict code scanner.",
          realWorldUse: "Your name, your passwords, and your Instagram captions are all saved as Strings inside databases.",
          miniPractices: [
            {
              id: "prac_strings_1",
              title: "The Protective Bubble",
              objective: "Print the word Python, but make sure to wrap it in quotes so it becomes a string!",
              type: "code",
              startingCode: "# Print the string below\n",
              expectedOutput: "Python",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_concat_01",
          title: "3. Concatenation (Gluing Words)",
          whatIsThis: "Concatenation is a fancy computer science word for gluing strings together. You use the + sign to stick two pieces of text into one big sentence.",
          whyPythonCares: "Python doesn't know English. If you add the strings \"Bat\" and \"man\" together, it doesn't know they are superheroes. It just uses the + sign like sticky tape to smush the characters together into \"Batman\".",
          basicExample: {
            code: "print(\"Spider\" + \"Man\")",
            explanation: "We use the + sign to glue the two strings together. Python will print out: SpiderMan."
          },
          villainArc: {
            name: "The Space Invader",
            description: "If you glue \"Hello\" and \"World\" together, you get \"HelloWorld\" with no space! The + sign is ruthless. You have to manually add a blank space inside your quotes if you want one."
          },
          mentalShortcut: "When dealing with strings, the + sign is just a roll of Super Glue.",
          realWorldUse: "When an app says \"Welcome, Suha!\", the developers used concatenation to glue the string \"Welcome, \" with the string \"Suha!\".",
          miniPractices: [
            {
              id: "prac_concat_1",
              title: "The Super Glue",
              objective: "Glue the strings \"Iron\" and \"Man\" together and print the result.",
              type: "code",
              startingCode: "# Glue the strings and print them!\n",
              expectedOutput: "IronMan",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_greeting_gen",
        title: "Mini Project: Tiny Greeting Generator",
        objective: "Combine your knowledge of print(), strings, and concatenation to create a custom greeting message. Don't forget to glue a space between the words!",
        type: "code",
        startingCode: "part1 = \"Namaste\"\npart2 = \"Coder\"\n\n# Glue part1 and part2 together with a space \" \" in the middle, then print the result!\n",
        expectedOutput: "Namaste Coder",
        xpReward: 50,
        successMessage: "You just built your first dynamic text generator! The Awakening is complete. 🌟"
      }
    },
    {
      moduleId: "mod_variables_01",
      moduleTitle: "Variables & Memory",
      topics: [
        {
          id: "topic_variables_01",
          title: "1. The Memory Vault",
          whatIsThis: "Variables are like labeled cardboard boxes. You write a name on the outside of the box, and you put information inside the box. Whenever you need that information again, you just ask Python for the box by its label.",
          whyPythonCares: "Without variables, Python has the memory of a goldfish. If it calculates a complex math problem, it immediately forgets the answer unless you force it to save that answer in a variable box for later.",
          basicExample: {
            code: "player = \"Pyaara\"\nprint(player)",
            explanation: "We take a box, label it player, and put the text 'Pyaara' inside. Then we ask Python to open the player box and print what is inside."
          },
          villainArc: {
            name: "The Undefined One (NameError)",
            description: "This happens when you ask Python to print a box that does not exist yet, or if you spell the label wrong. Python gets confused because it is searching its warehouse for a box it cannot find!"
          },
          mentalShortcut: "Think of the equals sign as an arrow pointing left. Put the stuff on the right INTO the box on the left.",
          realWorldUse: "Variables store your high score in a game, your username on Instagram, or the items currently sitting in your Amazon shopping cart.",
          miniPractices: [
            {
              id: "prac_var_1",
              title: "Create Your First Box",
              objective: "Create a variable named age and set it to the number 99. Then print it.",
              type: "code",
              startingCode: "# Create your age variable below\n",
              expectedOutput: "99",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_reassign_01",
          title: "2. Changing Your Mind (Reassignment)",
          whatIsThis: "The beautiful thing about variables is that they can vary! You can take whatever is currently inside the box, throw it away, and put something completely new inside the exact same box.",
          whyPythonCares: "Python reads your code from top to bottom. If you tell it that your favorite color is blue on line one, and then tell it your favorite color is red on line two, Python will completely forget about blue. The newest instruction always wins.",
          basicExample: {
            code: "color = \"Blue\"\ncolor = \"Red\"\nprint(color)",
            explanation: "Python creates a color box and puts 'Blue' inside. But immediately after, we dump out 'Blue' and put 'Red' in the box. When we print, it only says Red."
          },
          villainArc: {
            name: "The Identity Thief",
            description: "Be careful! If you accidentally reuse a variable name you already created, you will overwrite and destroy your old data without Python even warning you."
          },
          mentalShortcut: "Variables are not permanent tattoos. They are just chalkboards that can be erased and rewritten at any time.",
          realWorldUse: "In a video game, your health variable constantly updates from 100 down to 0 as you take damage. It is the exact same variable box, just holding a new number.",
          miniPractices: [
            {
              id: "prac_reassign_1",
              title: "The Mood Swing",
              objective: "The mood variable is set to 'Sad'. Reassign it to 'Happy' on the next line, and then print it!",
              type: "code",
              startingCode: "mood = \"Sad\"\n# Reassign mood to \"Happy\" below, then print it!\n",
              expectedOutput: "Happy",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_math_01",
          title: "3. Numbers & Basic Math",
          whatIsThis: "Python is basically a giant calculator. It has two main types of numbers: Integers, which are perfect whole numbers like 5 or -3, and Floats, which are numbers with a decimal point like 3.14. You can use standard symbols like + to add, - to subtract, * to multiply, and / to divide.",
          whyPythonCares: "Computers store whole numbers and decimal numbers completely differently in their memory chips. Fun fact: Whenever you divide using the slash, the answer automatically becomes a Float decimal, even if it divides perfectly!",
          basicExample: {
            code: "apples = 10\nprice = 1.5\ntotal = apples * price\nprint(total)",
            explanation: "Apples is an Integer whole number. Price is a Float decimal. We multiply them together and store the answer in a new box called total."
          },
          villainArc: {
            name: "The Zero Division Demon (ZeroDivisionError)",
            description: "If you ever try to divide a number by zero, this demon crashes your program instantly. It is mathematically impossible, and it makes Python's brain hurt!"
          },
          mentalShortcut: "Integer equals a whole pizza. Float equals slices of a pizza like 0.5.",
          realWorldUse: "Integers are used for counting things you cannot split, like the number of followers you have. Floats are used for precision, like your bank account balance.",
          miniPractices: [
            {
              id: "prac_math_1",
              title: "Math Class",
              objective: "Create a variable called power, set it to 50 * 2, and then print power.",
              type: "code",
              startingCode: "# Do the math and print the result below\n",
              expectedOutput: "100",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_score_tracker",
        title: "Mini Project: Gaming Score Tracker",
        objective: "Combine variables, reassignment, and math! You start with 10 points. Add 40 points to your score by reassigning it, then print the final score.",
        type: "code",
        startingCode: "score = 10\n\n# Add 40 to the score by reassigning it, then print the score!\n",
        expectedOutput: "50",
        xpReward: 50,
        successMessage: "Level up! You successfully manipulated memory and math just like a real game engine. 🌟"
      }
    },
    {
      moduleId: "mod_inputs_01",
      moduleTitle: "Listening & Shapeshifting",
      topics: [
        {
          id: "topic_input_01",
          title: "1. The Input Command",
          whatIsThis: "If the print command is Python's mouth, the input command is Python's ears. It pauses your entire program and waits for the human sitting at the keyboard to type something and press Enter.",
          whyPythonCares: "Without input, your code is stuck doing the exact same thing every single time you run it. Inputs make your code interactive and alive! You usually want to catch whatever the human types by storing it instantly in a variable box.",
          basicExample: {
            code: "name = input(\"What is your name? \")\nprint(\"Hello \" + name)",
            explanation: "Python asks 'What is your name?' and waits. If the user types Suha, Python stores Suha in the name box. Then it glues 'Hello ' and 'Suha' together and prints it."
          },
          villainArc: {
            name: "The Infinite Pause",
            description: "Sometimes beginners write input() with empty parentheses. The screen just goes black and waits forever. The human has no idea they are supposed to type something because Python never asked a question!"
          },
          mentalShortcut: "Always put a helpful question inside the input parentheses so the user knows what you want from them.",
          realWorldUse: "Every single time a website asks you to type in your email address or password to log in, an input-style command is listening to your keyboard.",
          miniPractices: [
            {
              id: "prac_input_1",
              title: "The Interview",
              objective: "Ask the user for their favorite color using input, and store it in a variable called color. (Note: In the playground, a box will pop up asking you to type!)",
              type: "code",
              startingCode: "# Ask for the user's favorite color below\n",
              expectedOutput: "DYNAMIC", 
              requiredSyntax: ["color", "input("], 
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_conversion_01",
          title: "2. Type Conversion (The Shapeshifter)",
          whatIsThis: "Sometimes data is wearing a disguise. A number might be trapped inside quotes, making it a string like \"5\". Type Conversion is a magic spell you cast to force data to change its shape. The int() spell strips quotes off and makes it a whole number. The str() spell wraps quotes around something to make it text.",
          whyPythonCares: "If you ask Python to add \"5\" + 5, it panics! It does not know if you want the string sticky-tape answer \"55\" or the math answer 10. You have to explicitly use your Shapeshifter spells to tell Python which one you want.",
          basicExample: {
            code: "fake_number = \"20\"\nreal_number = int(fake_number)\nprint(real_number + 5)",
            explanation: "We have 20 trapped in quotes. We cast the int() spell to rip off the quotes and save it in a new box. Now we can safely do math and print 25."
          },
          villainArc: {
            name: "The String Trap (TypeError)",
            description: "Here is a massive secret: The input command ALWAYS returns a string! Even if the user types the number 10, Python catches it wearing quotes as \"10\". If you try to do math with an input without converting it first, the String Trap will crash your code!"
          },
          mentalShortcut: "str() puts quotes ON. int() rips quotes OFF.",
          realWorldUse: "When you type your age into a website, the computer receives it as text. The app must use int() to turn it into a real number before checking if you are old enough to create an account.",
          miniPractices: [
            {
              id: "prac_convert_1",
              title: "The Disguise",
              objective: "The score variable is trapped as a string! Convert it to an integer, add 10 to it, and print the result.",
              type: "code",
              startingCode: "score = \"90\"\n# Convert score, add 10, and print it!\n",
              expectedOutput: "100",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_time_traveler",
        title: "Mini Project: The Time Traveler",
        objective: "We caught the user's age, but it is stuck as a string! Convert their age to a real number, add 10 to it, and convert it BACK to a string so you can glue it to the sentence 'In ten years you will be '",
        type: "code",
        startingCode: "age_text = \"15\"\n\n# 1. Convert age_text to an integer\n# 2. Add 10 to it\n# 3. Convert the answer back to a string\n# 4. Glue it to 'In ten years you will be ' and print it!\n",
        expectedOutput: "In ten years you will be 25",
        xpReward: 50,
        successMessage: "You are a master shapeshifter! You successfully navigated the String Trap and manipulated time. 🌟"
      }
    }
  ]
};

export const ARC_2_DECISION_DRAMA = {
  arcId: "arc_2",
  arcTitle: "ARC 2 — Decision Drama",
  arcGoal: "Teach comparisons, logic, and conditions.",
  modules: [
    {
      moduleId: "mod_truth_lies_01",
      moduleTitle: "Truth, Lies, & Logic",
      topics: [
        {
          id: "topic_booleans_01",
          title: "1. The Truth (Booleans)",
          whatIsThis: "Booleans are the simplest data type in Python. They only have two possible values: True or False. Think of them as a light switch. The light is either ON (True) or OFF (False). There is no maybe. Note: You must always capitalize the T and F!",
          whyPythonCares: "When Python makes a decision, it cannot handle nuance. It needs a definitive yes or no answer. Booleans are the ultimate deciders for every logical choice your code will ever make.",
          basicExample: {
            code: "is_raining = True\nprint(is_raining)",
            explanation: "We created a variable named is_raining and flipped its switch to True. When we print it, Python simply outputs True."
          },
          villainArc: {
            name: "The Lowercase Liar (NameError)",
            description: "If you type true instead of True, Python panics! It thinks you are looking for a variable named 'true' that doesn't exist and crashes. Always respect the capital letters for True and False."
          },
          mentalShortcut: "Boolean = A Light Switch. True is ON. False is OFF.",
          realWorldUse: "Dark mode settings on your phone use a boolean: is_dark_mode = True. Video games check your health: is_alive = False.",
          miniPractices: [
            {
              id: "prac_bool_1",
              title: "Flip The Switch",
              objective: "Create a variable called is_learning and set it to True. Then print it.",
              type: "code",
              startingCode: "# Create your boolean and print it below!\n",
              expectedOutput: "True",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_comparisons_01",
          title: "2. The Interrogator (Comparisons)",
          whatIsThis: "Comparisons are how you ask Python mathematical questions. You use symbols like > (greater than), < (less than), and == (is exactly equal to). Python will look at your question and always answer you with a Boolean (True or False).",
          whyPythonCares: "Python cannot assume things. If you have 10 dollars and a coffee costs 5 dollars, Python won't just magically know you can afford it. You have to explicitly ask it: print(10 > 5). Python will then answer: True!",
          basicExample: {
            code: "age = 15\nprint(age >= 18)",
            explanation: "We ask Python a direct question: Is 15 greater than or equal to 18? Python evaluates this logic and immediately prints False."
          },
          villainArc: {
            name: "The Evil Twin (Syntax vs Logic)",
            description: "Beginners often use a single equals sign (=) to ask a question. But a single equals sign is a command that means 'put this in the box'. You MUST use a double equals sign (==) to ask 'are these exactly the same?'."
          },
          mentalShortcut: "One equals (=) is a command: You ARE 5. Two equals (==) is a question: Are you 5?",
          realWorldUse: "Checking if a player beat the high score in a game looks exactly like this: new_score > high_score.",
          miniPractices: [
            {
              id: "prac_comp_1",
              title: "Ask A Question",
              objective: "Ask Python if 100 is greater than 10 by printing the comparison.",
              type: "code",
              startingCode: "# Print the result of 100 > 10\n",
              expectedOutput: "True",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_if_01",
          title: "3. The Bouncer (If Statements)",
          whatIsThis: "If statements are the bouncers of your code. They look at a Boolean (True or False) and decide if a block of code is allowed to run. If the answer is True, the door opens and the code runs. If the answer is False, the code is skipped entirely.",
          whyPythonCares: "Without if statements, your code would do the exact same thing every single time. An if statement allows your program to react differently depending on the situation, like a real application.",
          basicExample: {
            code: "money = 20\nif money >= 10:\n    print(\"Buy a coffee!\")",
            explanation: "Python asks if 20 is greater than or equal to 10. The answer is True, so Python steps inside the indented block and prints the message."
          },
          villainArc: {
            name: "The Indentation Demon",
            description: "Python is obsessed with neatness. If you forget the colon (:) at the end of the if line, or if you forget to press Tab to indent on the next line, the Demon throws a massive fit. Python uses those blank spaces to know which code belongs inside the door!"
          },
          mentalShortcut: "The colon (:) translates to the word THEN. If money is greater than 10 [THEN] print buy a coffee.",
          realWorldUse: "Passwords! If entered_password == correct_password: log the user in.",
          miniPractices: [
            {
              id: "prac_if_1",
              title: "The VIP List",
              objective: "Create a variable called score = 100. Write an if statement that prints 'Winner!' if the score is exactly equal to 100.",
              type: "code",
              startingCode: "score = 100\n# Write your if statement below\n",
              expectedOutput: "Winner!",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_ticket_checker",
        title: "Mini Project: Movie Ticket Checker",
        objective: "You are writing the code for a movie theater ticketing machine for an R-rated movie. You have a variable called age. Write an if statement that checks if the age is greater than or equal to 17. If it is, print exactly: Ticket printed!",
        type: "code",
        startingCode: "age = 18\n\n# Write your if statement below. Don't forget the colon and indentation!\n",
        expectedOutput: "Ticket printed!",
        xpReward: 50,
        successMessage: "Access granted! You are officially writing logic and making decisions with code. The bouncer respects you. 🍿"
      }
    },
    {
      moduleId: "mod_forking_paths_01",
      moduleTitle: "The Forking Paths",
      topics: [
        {
          id: "topic_else_01",
          title: "1. The Backup Plan (Else)",
          whatIsThis: "The else statement is your ultimate backup plan. If the bouncer at the door (your if statement) says False and does not let the code inside, the else statement immediately catches it and gives it an alternative path.",
          whyPythonCares: "If an if statement fails and you do not have an else statement, Python just shrugs and does absolutely nothing. In the real world, you usually want to tell the user what went wrong, rather than just giving them a blank screen.",
          basicExample: {
            code: "money = 5\nif money >= 10:\n    print(\"Buy a coffee!\")\nelse:\n    print(\"Go home and drink water.\")",
            explanation: "Python checks if money is greater than or equal to 10. Since 5 is less than 10, the answer is False. Python completely skips the first print statement and instantly runs the backup plan inside the else block."
          },
          villainArc: {
            name: "The Orphaned Else (SyntaxError)",
            description: "An else statement cannot exist on its own. It is completely dependent on an if statement. If you try to write an else without a matching if right above it, Python throws an error because it has no idea what condition it is supposed to be the backup for!"
          },
          mentalShortcut: "Translate if into IF THIS HAPPENS. Translate else into OTHERWISE DO THIS.",
          realWorldUse: "Login screens use this constantly. If the password is correct, log them in. Else, show a big red Wrong Password message on the screen.",
          miniPractices: [
            {
              id: "prac_else_1",
              title: "The Backup Plan",
              objective: "Create a variable called score set to 40. Write an if statement checking if score is greater than 50 to print Pass. Write an else statement to print Fail.",
              type: "code",
              startingCode: "score = 40\n# Write your if and else statements below!\n",
              expectedOutput: "Fail",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_elif_01",
          title: "2. Multiple Choices (Elif)",
          whatIsThis: "Elif is Python's secret abbreviation for Else If. It allows you to ask a second, third, or fourth question if the first if statement was False. You can chain as many elif statements together as you want!",
          whyPythonCares: "The real world rarely has only two options. A traffic light is not just Green or Red; it also has Yellow. Elif lets Python handle complex situations with multiple specific paths.",
          basicExample: {
            code: "light = \"yellow\"\nif light == \"green\":\n    print(\"Go!\")\nelif light == \"yellow\":\n    print(\"Slow down!\")\nelse:\n    print(\"Stop!\")",
            explanation: "Python checks the if statement. It is False. Instead of giving up, it checks the elif statement. Since light is indeed yellow, that is True! It prints Slow down and completely ignores the else."
          },
          villainArc: {
            name: "The Skipped Step",
            description: "Python is lazy in a smart way. When reading an if / elif / else chain from top to bottom, as soon as Python finds ONE condition that is True, it runs that code and instantly skips the rest of the chain. It will never run two blocks in the same chain!"
          },
          mentalShortcut: "Think of elif as the phrase OR MAYBE. If hungry, eat. Or maybe (elif) thirsty, drink. Otherwise (else), sleep.",
          realWorldUse: "Grading systems in school software. If score is 90, grade is A. Elif score is 80, grade is B. Elif score is 70, grade is C.",
          miniPractices: [
            {
              id: "prac_elif_1",
              title: "The Middle Ground",
              objective: "Write an elif chain. If age is 18, print Adult. Elif age is 13, print Teenager. Set the age variable to 13 to test it!",
              type: "code",
              startingCode: "age = 13\n# Write your if and elif below!\n",
              expectedOutput: "Teenager",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_nested_01",
          title: "3. Inception (Nested Conditions)",
          whatIsThis: "Nesting is just putting an if statement inside of another if statement. You are basically telling Python to open a locked door, only to find another locked door immediately inside.",
          whyPythonCares: "Sometimes a decision requires a two-step verification process. A club bouncer might say: Are you on the VIP list? Yes? Okay, step inside. Now, do you have a jacket? Yes? Proceed to the lounge.",
          basicExample: {
            code: "is_vip = True\nhas_jacket = False\n\nif is_vip == True:\n    print(\"Welcome to the club.\")\n    if has_jacket == True:\n        print(\"Here is your table.\")\n    else:\n        print(\"Please buy a jacket.\")",
            explanation: "Because is_vip is True, we get into the first block. Then Python checks the nested if. Since has_jacket is False, it falls into the nested else and asks them to buy a jacket."
          },
          villainArc: {
            name: "The Double Indentation Demon",
            description: "This demon loves nested conditions. When you put an if statement inside another if statement, you MUST press Tab twice! The inner code needs to be indented further than the outer code, or Python completely loses track of which door it is walking through."
          },
          mentalShortcut: "It is like opening Russian Nesting Dolls. You have to get past the outer shell before you can even look at the inner shell.",
          realWorldUse: "Online shopping checkouts. If the cart has items in it, then check if the user is logged in. If they are logged in, process the payment.",
          miniPractices: [
            {
              id: "prac_nested_1",
              title: "Two Step Verification",
              objective: "Write an if checking if day == 'Saturday'. Inside that, write another if checking if weather == 'Rain' to print 'Watch movies'.",
              type: "code",
              startingCode: "day = \"Saturday\"\nweather = \"Rain\"\n# Write your nested if statements below!\n",
              expectedOutput: "Watch movies",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_mood_detector",
        title: "Mini Project: The Mood Detector",
        objective: "Build an AI mood detector! Look at the mood variable. If it is 'happy', print exactly: Keep smiling! Elif it is 'sad', print exactly: Here is a virtual hug! Else, print exactly: Mood not recognized.",
        type: "code",
        startingCode: "mood = \"sad\"\n\n# Write your if / elif / else chain below!\n",
        expectedOutput: "Here is a virtual hug!",
        xpReward: 50,
        successMessage: "Virtual hug accepted! You successfully built a multi-path logic engine. You are now a master of the Forking Paths. 🫂"
      }
    }
  ]
};

export const ARC_3_LOOP_KINGDOM = {
  arcId: "arc_3",
  arcTitle: "ARC 3 — Loop Kingdom",
  arcGoal: "Remove loop fear, embrace automation, and master counting.",
  modules: [
    {
      moduleId: "mod_repetition_magic_01",
      moduleTitle: "Repetition Magic",
      topics: [
        {
          id: "topic_for_loops_01",
          title: "1. The Magic Copier (For Loops)",
          whatIsThis: "A for loop is a magic copy machine. Instead of typing the print command ten times, you write it once, put it inside a for loop, and tell Python to repeat it. It is the ultimate tool for automating boring, repetitive tasks.",
          whyPythonCares: "Computers are incredibly fast, but they are not mind readers. Python needs a structured way to know exactly which lines of code it is supposed to repeat, and exactly how many times it should repeat them.",
          basicExample: {
            code: "backpack = ['laptop', 'apple', 'keys']\nfor item in backpack:\n    print(item)",
            explanation: "Python opens the backpack list. It pulls out the first item, labels it 'item', and prints it. Then it loops back to the top, pulls out the second item, and repeats the process until the backpack is completely empty."
          },
          villainArc: {
            name: "The Indentation Demon Returns",
            description: "Just like with if statements, Python relies entirely on blank spaces to know which code is inside the loop. If you forget to indent (press Tab) under the for loop, the demon crashes your code because Python thinks the loop is empty!"
          },
          mentalShortcut: "Translate it to plain English: FOR every ITEM inside this BOX, do the following action.",
          realWorldUse: "When you send a group text, your phone uses a for loop behind the scenes: For every contact in the group, send this message.",
          miniPractices: [
            {
              id: "prac_for_1",
              title: "The Roll Call",
              objective: "We have a list of names. Use a for loop to print each name one by one.",
              type: "code",
              startingCode: "names = ['Suha', 'Pyaara', 'Oreo']\n# Write your for loop below to print each name\n",
              expectedOutput: "Suha\nPyaara\nOreo",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_range_01",
          title: "2. The Number Generator (Range)",
          whatIsThis: "What if you don't have a list of items, but you just want to repeat something exactly 5 times? The range() command is like a magical ticket dispenser. It generates a sequence of numbers out of thin air for your loop to use.",
          whyPythonCares: "Python loves counting, but it starts counting from Zero, not One! If you ask Python for range(5), it will give you 5 numbers, but those numbers are 0, 1, 2, 3, and 4. It stops right before it hits the number 5.",
          basicExample: {
            code: "for number in range(3):\n    print(\"Hello!\")",
            explanation: "The range(3) command spits out three tickets: 0, 1, and 2. The loop runs three times, printing Hello! each time. We didn't even print the numbers, we just used them to control how many times the loop ran."
          },
          villainArc: {
            name: "The Off-By-One Ogre",
            description: "This ogre tricks beginners into thinking range(5) will print the number 5. It never does! The number you put inside the range command is the Stop Sign. Python hits the brakes right BEFORE it prints that number."
          },
          mentalShortcut: "range(5) means: Do this 5 times, but start counting at 0.",
          realWorldUse: "Loading bars on your computer use a range loop to update the progress from 1 percent all the way to 100 percent.",
          miniPractices: [
            {
              id: "prac_range_1",
              title: "High Five",
              objective: "Use a for loop and range(5) to print the numbers 0, 1, 2, 3, and 4.",
              type: "code",
              startingCode: "# Write your for loop using range(5) below\n",
              expectedOutput: "0\n1\n2\n3\n4",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_custom_range_01",
          title: "3. Custom Counting (Start, Stop, Step)",
          whatIsThis: "The range() ticket dispenser has secret upgrades! Instead of just giving it one number (the stop sign), you can give it three numbers: Start, Stop, and Step. This lets you count backwards, skip numbers, or count by twos.",
          whyPythonCares: "Sometimes you need to count down from 10 to 1, or maybe you only want even numbers. By giving Python the Start, Stop, and Step instructions, you have total control over the exact sequence of numbers it generates.",
          basicExample: {
            code: "for i in range(2, 10, 2):\n    print(i)",
            explanation: "Start at 2. Stop before 10. Step by 2. Python will print 2, 4, 6, and 8. It hits the brakes before 10!"
          },
          villainArc: {
            name: "The Backwards Blunder",
            description: "If you want to count backwards, you have to remember two things. First, the Start number must be bigger than the Stop number. Second, your Step MUST be a negative number, like -1, or Python won't know it is supposed to go in reverse!"
          },
          mentalShortcut: "range(Start, Stop, Step). Where do I begin? Where is the wall? How big are my jumps?",
          realWorldUse: "When you sort items on a website by 'Highest Price First', the code uses a backwards stepping loop to show you the biggest numbers at the top.",
          miniPractices: [
            {
              id: "prac_custom_1",
              title: "The Evens",
              objective: "Use a for loop and range(2, 7, 2) to print the even numbers between 2 and 6.",
              type: "code",
              startingCode: "# Write your custom range loop below\n",
              expectedOutput: "2\n4\n6",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_rocket_countdown",
        title: "Mini Project: Rocket Countdown",
        objective: "NASA needs your help! Write a for loop using range() that counts backwards from 5 down to 1. After the loop is completely finished, print 'Liftoff!'. Hint: Remember your Start, Stop, and Step numbers!",
        type: "code",
        startingCode: "print(\"Ready...\")\n\n# 1. Write a for loop counting backwards from 5 to 1\n# 2. Print the number inside the loop\n# 3. Print 'Liftoff!' OUTSIDE the loop at the very bottom\n",
        expectedOutput: "Ready...\n5\n4\n3\n2\n1\nLiftoff!",
        xpReward: 50,
        successMessage: "Houston, we have liftoff! You successfully tamed the magic copier and counted backwards. The Loop Kingdom welcomes you! 🚀"
      }
    },
    {
      moduleId: "mod_infinite_chaos_01",
      moduleTitle: "Infinite Chaos",
      topics: [
        {
          id: "topic_while_loops_01",
          title: "1. The Waiting Game (While Loops)",
          whatIsThis: "A while loop is different from a for loop. A for loop runs a specific number of times, but a while loop runs AS LONG AS a certain condition remains True. It is like telling a dog: Keep barking while the mailman is on the porch.",
          whyPythonCares: "Sometimes we have no idea how many times a loop needs to run. If we are waiting for a user to guess a secret number, they might guess it on the first try, or it might take them fifty tries. Python uses a while loop to just keep waiting and repeating until the job is done.",
          basicExample: {
            code: "energy = 3\nwhile energy > 0:\n    print(\"Running!\")\n    energy = energy - 1",
            explanation: "Python checks if energy is greater than 0. It is, so it prints Running! Then, we subtract 1 from energy. The loop restarts and checks the energy again. Once energy hits 0, the loop stops."
          },
          villainArc: {
            name: "The Infinite Loop Dragon",
            description: "If you forget to change the variable inside the loop (like forgetting to subtract the energy), the condition will NEVER become False. The loop will run forever, your computer's fans will sound like a jet engine, and your browser will crash!"
          },
          mentalShortcut: "Translate while into AS LONG AS. As long as this statement is True, keep spinning.",
          realWorldUse: "Every single video game uses a massive while loop! The code literally says: while game_is_running == True: keep drawing the graphics on the screen.",
          miniPractices: [
            {
              id: "prac_while_1",
              title: "The Countdown",
              objective: "We have a timer set to 3. Write a while loop that prints the timer, and then subtracts 1 from the timer until it hits 0.",
              type: "code",
              startingCode: "timer = 3\n# Write your while loop below. Don't forget to subtract 1 inside the loop!\n",
              expectedOutput: "3\n2\n1",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_loop_conditions_01",
          title: "2. The Escape Hatch (Conditions)",
          whatIsThis: "Every while loop needs an escape hatch. The escape hatch is the condition at the very top of the loop. You have to make sure that the code inside your loop is actively working towards triggering that escape hatch.",
          whyPythonCares: "Python is obedient to a fault. If you tell it to repeat something, it will do it blindly. It is entirely your responsibility as the programmer to write the logic that eventually flips the True switch to False.",
          basicExample: {
            code: "keep_playing = True\nwhile keep_playing == True:\n    print(\"Game Over!\")\n    keep_playing = False",
            explanation: "The loop starts because keep_playing is True. It prints Game Over. But on the very next line, we flip keep_playing to False. When the loop tries to restart, the bouncer sees the False and kicks it out. It only ran once!"
          },
          villainArc: {
            name: "The Forgetful Updater",
            description: "This happens when beginners write the escape logic, but forget to indent it! If the escape hatch code is not indented, it is not inside the loop. Python will never reach it, and the Infinite Loop Dragon strikes again."
          },
          mentalShortcut: "A while loop is just an IF statement that repeats itself over and over until it becomes False.",
          realWorldUse: "When you download a file, the browser runs a loop: while download_percent < 100: keep showing the loading animation.",
          miniPractices: [
            {
              id: "prac_escape_1",
              title: "Pull the Lever",
              objective: "The alarm is ringing! Inside the loop, print 'Beep!', and then immediately change the is_ringing variable to False to stop the loop.",
              type: "code",
              startingCode: "is_ringing = True\nwhile is_ringing == True:\n    # Print 'Beep!' and then flip the variable to False\n",
              expectedOutput: "Beep!",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_password_retry",
        title: "Mini Project: The Vault Guard",
        objective: "You are programming the security system for a bank vault. The user gets 3 attempts to guess the password. Write a while loop that runs as long as attempts is greater than 0. Inside the loop, print 'Access Denied', and then subtract 1 from the attempts variable.",
        type: "code",
        startingCode: "attempts = 3\n\n# Write your while loop here to secure the vault!\n",
        expectedOutput: "Access Denied\nAccess Denied\nAccess Denied",
        xpReward: 50,
        successMessage: "Vault secured! You successfully built a system that repeats based on logic, and you safely avoided the Infinite Loop Dragon. You have conquered the Loop Kingdom! 🐉"
      }
    },
    {
      moduleId: "mod_pattern_sorcery_01",
      moduleTitle: "Pattern Sorcery",
      topics: [
        {
          id: "topic_nested_loops_01",
          title: "1. The Loop Inception (Nested Loops)",
          whatIsThis: "A nested loop is simply a loop inside of another loop. Think of it like a clock: the minute hand is the inner loop that has to spin 60 times just to make the hour hand (the outer loop) move one single time.",
          whyPythonCares: "If you want to build a grid, a chessboard, or check every pixel on a screen, one loop is not enough. You need an outer loop to go down the rows, and an inner loop to go across the columns. Nested loops let Python explore two dimensions instead of just one.",
          basicExample: {
            code: "for row in range(2):\n    for col in range(3):\n        print(\"Row \" + str(row) + \" Col \" + str(col))",
            explanation: "The outer loop starts at Row 0. The inner loop then spins entirely through 0, 1, and 2. Then the outer loop moves to Row 1, and the inner loop spins entirely through 0, 1, and 2 all over again!"
          },
          villainArc: {
            name: "The Mind Bender",
            description: "Nested loops are famous for melting beginners' brains. The most common mistake is mixing up your variables, like using the row variable when you meant to use the col variable. Always give your loop variables clear names so you don't get lost in the inception!"
          },
          mentalShortcut: "Outer loop is the Y-axis (going down). Inner loop is the X-axis (going across).",
          realWorldUse: "When Netflix displays rows of movies, it uses an outer loop for the categories (Action, Comedy) and an inner loop to display the individual movies inside that category.",
          miniPractices: [
            {
              id: "prac_nested_loop_1",
              title: "The Grid Walker",
              objective: "Write an outer loop for x in range(2) and an inner loop for y in range(2). Inside the inner loop, print the string 'Step'.",
              type: "code",
              startingCode: "# Write your nested loops below to print 'Step' 4 times!\n",
              expectedOutput: "Step\nStep\nStep\nStep",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_math_magic_01",
          title: "2. Math Magic (Fibonacci & Factorials)",
          whatIsThis: "Loops are the secret to solving famous math puzzles. A Factorial (like 5!) means multiplying a number by every number below it (5 * 4 * 3 * 2 * 1). The Fibonacci sequence is a chain where the next number is the sum of the previous two numbers (0, 1, 1, 2, 3, 5...).",
          whyPythonCares: "These puzzles train your brain to use the memory vault (variables) while inside a loop. To calculate a factorial, you have to create a total variable outside the loop, and continuously update it from inside the loop.",
          basicExample: {
            code: "total = 1\nfor number in range(1, 4):\n    total = total * number\nprint(total)",
            explanation: "We start the total at 1. The loop runs for the numbers 1, 2, and 3. Inside the loop, we multiply the running total by the new number. Finally, we print the total (which is 6) outside the loop."
          },
          villainArc: {
            name: "The Zero Trap",
            description: "When calculating a factorial, beginners often set their starting total variable to 0. But anything multiplied by 0 is 0! The loop will run perfectly, but the answer will always be 0. You must start a multiplication total at 1."
          },
          mentalShortcut: "A factorial loop is like a snowball rolling downhill. It starts small and gathers every number it hits into one giant total.",
          realWorldUse: "Data scientists and game developers use factorials and Fibonacci logic constantly to calculate probabilities, animations, and procedural generation.",
          miniPractices: [
            {
              id: "prac_factorial_1",
              title: "The Snowball",
              objective: "Calculate the factorial of 3. We have provided the total variable. Write a for loop using range(1, 4) to multiply total by the loop number. Then print the total outside the loop.",
              type: "code",
              startingCode: "total = 1\n# Write your loop below to multiply total, then print it!\n",
              expectedOutput: "6",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_pattern_printer",
        title: "Mini Project: The Pattern Printer",
        objective: "You are the Star Weaver! Use a for loop to print a right-angled triangle made of stars (*). The first line should have 1 star, the second line 2 stars, and the third line 3 stars. Hint: In Python, you can multiply a string by a number to repeat it! (e.g., '*' * 3 results in '***').",
        type: "code",
        startingCode: "# Write a for loop using range(1, 4)\n# Inside the loop, print the string '*' multiplied by your loop number!\n",
        expectedOutput: "*\n**\n***",
        xpReward: 50,
        successMessage: "You are a true Pattern Sorcerer! You manipulated loops and string math to weave shapes out of thin air. The Loop Kingdom bows to your logic. 🪄"
      }
    }
  ]
};

export const ARC_4_FUNCTION_SORCERY = {
  arcId: "arc_4",
  arcTitle: "ARC 4 — Function Sorcery",
  arcGoal: "Learn to write reusable code, pass magical ingredients, and retrieve calculated answers.",
  modules: [
    {
      moduleId: "mod_reusable_magic_01",
      moduleTitle: "Reusable Magic",
      topics: [
        {
          id: "topic_functions_01",
          title: "1. The Magic Spell (Functions)",
          whatIsThis: "A function is like a magical spell that you invent. Instead of writing the same ten lines of code over and over again, you write them once, give them a name, and then you can summon that entire block of code just by calling its name.",
          whyPythonCares: "Programmers hate repeating themselves. If you have to do the exact same task multiple times, copy-pasting code makes your file huge and hard to fix. Python uses the def keyword to define a function so you can organize and reuse your logic cleanly.",
          basicExample: {
            code: "def say_hello():\n    print(\"Hello there!\")\n\nsay_hello()",
            explanation: "We use the word def to define our spell named say_hello. The parentheses and colon are strictly required! Later on, we summon the spell by typing say_hello() at the bottom."
          },
          villainArc: {
            name: "The Silent Spell",
            description: "Beginners often write the def block beautifully, but then hit run and nothing happens! Why? Because defining a spell is just writing it down in your spellbook. You actually have to call its name at the bottom of your code to cast it."
          },
          mentalShortcut: "def means you are writing the spell in the book. Calling it with parentheses means you are actually waving the wand.",
          realWorldUse: "Every single button you click in an app triggers a function. Clicking a Like button calls a function named update_like_count().",
          miniPractices: [
            {
              id: "prac_func_1",
              title: "Write The Spell",
              objective: "Define a function named cheer that prints the word Yay!. Then, call the function below it to cast the spell.",
              type: "code",
              startingCode: "# Define your function below\n\n# Call your function here\n",
              expectedOutput: "Yay!",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_parameters_01",
          title: "2. The Magic Ingredients (Parameters)",
          whatIsThis: "Sometimes your spell needs special ingredients to work properly. Parameters are temporary variable boxes that you put inside the parentheses of your function. When you cast the spell, you hand it the ingredients it needs to do its job.",
          whyPythonCares: "A spell that just says Hello is boring. A spell that can say Hello Suha or Hello Pyaara is powerful! Parameters let you pass different pieces of data into the exact same function so it can adapt to different situations.",
          basicExample: {
            code: "def greet(name):\n    print(\"Hi \" + name)\n\ngreet(\"Suha\")",
            explanation: "We define greet and tell it to expect an ingredient called name. When we cast the spell, we hand it the string 'Suha'. The function catches it, puts it in the name box, and prints Hi Suha."
          },
          villainArc: {
            name: "The Missing Ingredient (TypeError)",
            description: "If your function expects an ingredient like 'name', but you just call greet() with empty parentheses, Python will crash instantly! It refuses to cast a spell if you do not give it the required ingredients."
          },
          mentalShortcut: "Parameters are just empty boxes waiting to catch the ingredients you throw at them.",
          realWorldUse: "A weather app uses a function like get_weather(city). You pass in 'Agra' as the ingredient, and it uses that to find your local temperature.",
          miniPractices: [
            {
              id: "prac_param_1",
              title: "Pass The Ingredient",
              objective: "We defined a function that expects a food ingredient. Call the function and pass in the string 'Pizza' inside the parentheses.",
              type: "code",
              startingCode: "def eat(food):\n    print(\"I am eating \" + food)\n\n# Call the eat function and pass it 'Pizza'!\n",
              expectedOutput: "I am eating Pizza",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_return_01",
          title: "3. The Boomerang (Return Values)",
          whatIsThis: "Printing just shows text on the screen for humans to read. But what if you want your function to do some math and hand the answer BACK to you so your code can use it later? The return keyword acts like a boomerang, throwing the final result back to wherever the spell was cast.",
          whyPythonCares: "Print is for humans. Return is for the computer. If a function calculates a shopping cart total, it needs to return that total so the checkout function can actually charge your credit card. If it just prints the total, the computer forgets it instantly.",
          basicExample: {
            code: "def double_it(number):\n    return number * 2\n\nanswer = double_it(10)\nprint(answer)",
            explanation: "The function takes 10, doubles it to 20, and RETURNS 20. We catch that returning boomerang and store it in a variable called answer, which we then print."
          },
          villainArc: {
            name: "The Black Hole",
            description: "If your function just uses print() instead of return, the answer disappears into a black hole when the function finishes running. If you try to save a print function to a variable, Python will just give you the word None."
          },
          mentalShortcut: "Print is just talking. Return is handing you an actual physical object to hold.",
          realWorldUse: "A video game's calculate_damage() function takes your weapon stats, does the math, and returns the final damage number so it can be subtracted from the enemy health bar.",
          miniPractices: [
            {
              id: "prac_return_1",
              title: "Catch The Boomerang",
              objective: "The function add_ten is ready. Call it, pass in the number 5, save the returning answer in a variable called result, and print the result.",
              type: "code",
              startingCode: "def add_ten(num):\n    return num + 10\n\n# Catch the boomerang in a variable and print it!\n",
              expectedOutput: "15",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_compliment_generator",
        title: "Mini Project: Compliment Generator",
        objective: "Write a function called compliment that takes two parameters: name and trait. The function should use the return keyword to hand back a string that glues them together, like 'Suha is smart'. Call the function with 'Suha' and 'smart', save it to a variable, and print it!",
        type: "code",
        startingCode: "def compliment(name, trait):\n    # Write your return statement here to glue them with ' is '\n\n# Call the function, save it, and print it!\n",
        expectedOutput: "Suha is smart",
        xpReward: 50,
        successMessage: "You are a true Function Sorcerer! You built a reusable engine, passed it ingredients, and caught the boomerang. You can now build massive applications! ✨"
      }
    }
  ]
};

export const ARC_5_COLLECTIONS_UNIVERSE = {
  arcId: "arc_5",
  arcTitle: "ARC 5 — Collections Universe",
  arcGoal: "Master the art of storing, organizing, and retrieving massive amounts of data.",
  modules: [
    {
      moduleId: "mod_lists_chaos_01",
      moduleTitle: "Lists & Chaos",
      topics: [
        {
          id: "topic_lists_indexing_01",
          title: "1. The Magic Backpack (Lists & Indexing)",
          whatIsThis: "A list is exactly what it sounds like. Instead of putting just one thing in a variable box, a list is like a magic backpack that can hold dozens, hundreds, or millions of items in a specific order. Every item gets a specific seat number, called an Index.",
          whyPythonCares: "Imagine writing a program for a classroom of 30 students. Making 30 separate variables would be a nightmare. A list lets you store all 30 names inside a single backpack. But beware: Python programmers always start counting seat numbers at Zero! The first item is at Index 0.",
          basicExample: {
            code: "backpack = ['laptop', 'apple', 'keys']\nprint(backpack[0])",
            explanation: "We create a list with three items wrapped in square brackets. We print the item sitting at seat number 0, which is laptop."
          },
          villainArc: {
            name: "The Out of Bounds Ghost (IndexError)",
            description: "If your list has 3 items, they are sitting at seats 0, 1, and 2. If you ask Python to print the item at seat 3, it crashes because there is no seat 3! You reached too deep into the backpack."
          },
          mentalShortcut: "Square brackets look like a box. Commas are the dividers keeping the items separated inside the box. Position 0 is always the first item.",
          realWorldUse: "Your Instagram feed is literally just a massive Python list of photos. When you scroll, the app just pulls feed[0], then feed[1].",
          miniPractices: [
            {
              id: "prac_list_1",
              title: "Pack Your Bags",
              objective: "Create a list called colors containing 'red', 'blue', and 'green'. Print only the first color by calling its index number.",
              type: "code",
              startingCode: "colors = ['red', 'blue', 'green']\n# Print the first color below using square brackets!\n",
              expectedOutput: "red",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_append_remove_01",
          title: "2. Adding & Throwing Away (Append & Remove)",
          whatIsThis: "Lists are not permanent. You can change them while your code is running. The append command stuffs a new item at the very back of your backpack. The remove command searches the backpack for a specific item and throws it out.",
          whyPythonCares: "Real world data is constantly changing. If you are building a shopping cart, users are constantly adding and removing items. Python gives you these built-in superpowers so you do not have to rebuild the entire list every time something changes.",
          basicExample: {
            code: "cart = ['apple']\ncart.append('banana')\ncart.remove('apple')\nprint(cart)",
            explanation: "We start with just an apple. We append a banana, which goes to the end of the line. Then we tell Python to find and remove the apple. The cart now only has a banana."
          },
          villainArc: {
            name: "The Missing Item Phantom (ValueError)",
            description: "If you try to remove an item that is not actually in the list, Python panics and crashes. It cannot throw away something that does not exist! Always make sure an item is in the list before trying to remove it."
          },
          mentalShortcut: "Append means go to the very back of the line. Remove means search and destroy.",
          realWorldUse: "When you click 'Add to Cart' on Amazon, their code literally runs cart.append(item) behind the scenes.",
          miniPractices: [
            {
              id: "prac_append_1",
              title: "The Grocery Run",
              objective: "The list currently has 'milk'. Use the append command to add 'bread' to the list, then print the entire list.",
              type: "code",
              startingCode: "groceries = ['milk']\n# Append bread to the list, then print groceries\n",
              expectedOutput: "['milk', 'bread']",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_list_functions_01",
          title: "3. List Superpowers (Sort, Count, Length)",
          whatIsThis: "Python provides built-in tools to manage the chaos of large lists. You can use the len command to find out how many total items are inside, the sort command to put them in alphabetical order, and the count command to see how many times a specific item appears.",
          whyPythonCares: "Without these built-in superpowers, you would have to write complex math equations just to figure out how many items a user put in their cart, or to put a high-score leaderboard in order from biggest to smallest.",
          basicExample: {
            code: "scores = [10, 50, 20]\nscores.sort()\nprint(len(scores))\nprint(scores)",
            explanation: "We sort the list so it becomes 10, 20, 50. Then we use len to print how many items are in the list (3). Finally, we print the sorted list itself."
          },
          villainArc: {
            name: "The Mixed Bag Crash (TypeError)",
            description: "If you try to use the sort command on a list that has both Strings and Integers inside it, Python crashes. It does not know how to alphabetically or numerically compare the word 'Apple' with the number 10!"
          },
          mentalShortcut: "len asks: How many total items? count asks: How many of this specific item?",
          realWorldUse: "Sorting filters on shopping websites use the sort command to show you the lowest prices first.",
          miniPractices: [
            {
              id: "prac_list_funcs_1",
              title: "The Organizer",
              objective: "Use the sort command to organize the numbers list, then print the list.",
              type: "code",
              startingCode: "numbers = [99, 1, 45]\n# Sort the numbers, then print them!\n",
              expectedOutput: "[1, 45, 99]",
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_lists_and_loops_01",
          title: "4. The Assembly Line (Loops with Lists)",
          whatIsThis: "This is where Python becomes incredibly powerful. You can combine a for loop with a list! Instead of asking for item 0, then item 1, then item 2, you just tell Python: for every item in this list, do an action.",
          whyPythonCares: "If a list has a million items, you cannot write a million print statements. Passing a list into a for loop creates an automated assembly line that touches every single item in the backpack one by one without you having to know exactly how big the backpack is.",
          basicExample: {
            code: "names = ['Suha', 'Pyaara']\nfor person in names:\n    print('Welcome ' + person)",
            explanation: "Python pulls out Suha, stores it in the person variable, and prints Welcome Suha. Then it loops back, pulls out Pyaara, and prints Welcome Pyaara. It stops automatically when the list is empty."
          },
          villainArc: {
            name: "The Modification Trap",
            description: "Never use the remove command to delete items from a list while you are currently looping through that exact same list! It messes up Python's internal counting, and it will accidentally skip items on the assembly line."
          },
          mentalShortcut: "The for loop is the conveyor belt. The list is the box of parts you are dumping onto the belt.",
          realWorldUse: "When a teacher clicks 'Email All Students', the system runs a for loop over the list of student emails and sends a message to each one.",
          miniPractices: [
            {
              id: "prac_list_loop_1",
              title: "The Roll Call",
              objective: "Use a for loop to iterate over the guests list. Print each guest's name one by one.",
              type: "code",
              startingCode: "guests = ['Alice', 'Bob', 'Charlie']\n# Write your for loop below to print each guest\n",
              expectedOutput: "Alice\nBob\nCharlie",
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_todo_app",
        title: "Mini Project: The Todo App",
        objective: "Build the core logic for a daily Todo App! Start with an empty list. Append three chores to it ('Sweep', 'Wash', 'Read'). Then use a for loop to print each chore, but use concatenation to glue the word 'TODO: ' to the front of each chore.",
        type: "code",
        startingCode: "tasks = []\n\n# 1. Append 3 tasks to the list\n# 2. Write a for loop to iterate over the tasks\n# 3. Inside the loop, print 'TODO: ' + your loop variable\n",
        expectedOutput: "TODO: Sweep\nTODO: Wash\nTODO: Read",
        xpReward: 50,
        successMessage: "Productivity unlocked! You successfully built an automated assembly line that modifies and outputs a dynamic collection of data. The Collections Universe is yours. 📋"
      }
    }
  ]
};

export const ARC_6_REAL_TINY_APPS = {
  arcId: "arc_6",
  arcTitle: "ARC 6 — Real Tiny Apps",
  arcGoal: "Experience the ultimate payoff by building actual, working mini-applications. No strict grading, just pure creation.",
  modules: [
    {
      moduleId: "mod_tiny_projects_01",
      moduleTitle: "The Builder's Sandbox",
      topics: [
        {
          id: "topic_calculator_01",
          title: "1. The Calculator",
          whatIsThis: "A calculator is the perfect combination of everything you have learned: variables to store numbers, input commands to get those numbers, type conversion to make them usable, and if/elif logic to decide whether to add, subtract, multiply, or divide.",
          whyPythonCares: "Python loves building tools. A calculator teaches Python how to route different commands based on user choices. It is the exact same logic a web server uses when deciding whether to load your profile page or your settings page.",
          basicExample: {
            code: "num1 = float(input(\"First number: \"))\nnum2 = float(input(\"Second number: \"))\nop = input(\"Add or Subtract? \")\n\nif op == \"Add\":\n    print(num1 + num2)",
            explanation: "We grab two numbers and convert them to floats so we can handle decimals safely. Then we ask for the operation. If they say Add, we do the math!"
          },
          villainArc: {
            name: "The String Math Trap",
            description: "If you forget to convert your inputs to floats or integers, Python will just glue the numbers together. If they type 5 and 5, your calculator will confidently tell them the answer is 55!"
          },
          mentalShortcut: "Inputs gather the ingredients. If statements act as the chef deciding what recipe to cook.",
          realWorldUse: "Every finance app, tip calculator, and fitness tracker uses this exact routing logic to process your numbers.",
          miniPractices: [
            {
              id: "prac_calc_build",
              title: "Calculator Engine (Open Play)",
              objective: "Approach Hint: Create two variables for numbers. Ask the user for an operator (+ or -). Use an if statement to print the result. There is no wrong answer here, just experiment!",
              type: "open-ended",
              startingCode: "# Hint 1: Get inputs and convert them to float()\n# Hint 2: Get the operator using input()\n# Hint 3: Use an if/elif chain to do the math\n",
              expectedOutput: "DYNAMIC",
              requiredSyntax: ["input(", "if", "float("],
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_quiz_app_01",
          title: "2. The Quiz App",
          whatIsThis: "A Quiz App is essentially a loop that asks questions, waits for an answer, and checks that answer against a secret key. It also requires a scoring system—a variable that starts at 0 and goes up by 1 every time they get a question right.",
          whyPythonCares: "This introduces the concept of State Management. Python has to remember the score variable across multiple steps and update it continuously without accidentally resetting it back to zero.",
          basicExample: {
            code: "score = 0\nanswer = input(\"Is Python a snake or a language? \")\nif answer == \"language\":\n    score = score + 1\n    print(\"Correct!\")",
            explanation: "We set the score to 0 outside the logic. If they get the question right, we overwrite the score box with score + 1."
          },
          villainArc: {
            name: "The Case Sensitive Scorer",
            description: "If the secret answer is 'language', but the user types 'Language' with a capital L, Python marks it wrong! You can use the .lower() superpower on their input to make it completely lowercase before checking it."
          },
          mentalShortcut: "A Quiz App is just an if statement wrapped inside a loop, with a counter keeping score.",
          realWorldUse: "Duolingo, Kahoot, and every certification test uses this exact state management loop.",
          miniPractices: [
            {
              id: "prac_quiz_build",
              title: "Trivia Master (Open Play)",
              objective: "Approach Hint: Create a score variable starting at 0. Ask a trivia question. If they get it right, add 1 to the score. Print the final score at the end!",
              type: "open-ended",
              startingCode: "score = 0\n# Hint 1: Ask a question\n# Hint 2: If answer is correct, score = score + 1\n# Hint 3: Print the final score\n",
              expectedOutput: "DYNAMIC",
              requiredSyntax: ["input(", "score", "+ 1"],
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_expense_tracker_01",
          title: "3. The Expense Tracker",
          whatIsThis: "An Expense Tracker uses a while loop to keep asking the user for their purchases until they type the word 'done'. It adds every purchase into a giant list, or adds the cost to a running total.",
          whyPythonCares: "This teaches Python how to handle continuous data entry. The program does not know if you bought 1 item today or 50 items. The while loop just stays open until you give it the stop word.",
          basicExample: {
            code: "total = 0\nwhile True:\n    cost = input(\"Enter cost (or type done): \")\n    if cost == \"done\":\n        break\n    total = total + float(cost)",
            explanation: "We use while True to create an infinite loop. But we have an escape hatch! If they type done, the break command instantly shatters the loop and stops it."
          },
          villainArc: {
            name: "The Trapped Data",
            description: "If you create your total variable INSIDE the while loop, it will reset back to 0 every single time the loop restarts! Always declare your tracking variables outside and above the loop."
          },
          mentalShortcut: "The break command is the emergency exit door to an infinite while loop.",
          realWorldUse: "Budgeting apps like Splitwise or Mint use this logic to aggregate your daily coffee purchases into a monthly total.",
          miniPractices: [
            {
              id: "prac_expense_build",
              title: "Money Manager (Open Play)",
              objective: "Approach Hint: Set a total to 0. Use a while True loop. Ask for an amount. If they type 'stop', use break. Otherwise, add it to the total.",
              type: "open-ended",
              startingCode: "total = 0\n# Hint 1: while True:\n# Hint 2: get input\n# Hint 3: if input == 'stop', break\n# Hint 4: else, total = total + float(input)\n",
              expectedOutput: "DYNAMIC",
              requiredSyntax: ["while", "input(", "break"],
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_emoji_spammer_01",
          title: "4. The Emoji Spammer",
          whatIsThis: "This is pure, chaotic fun. In Python, you can multiply strings! If you multiply an emoji by 100, Python will print that emoji 100 times in a row. Wrap that in a loop, and you have an Emoji Spammer.",
          whyPythonCares: "String multiplication is a unique feature of Python. It shows how easily code can generate massive amounts of visual output with almost zero effort.",
          basicExample: {
            code: "emoji = \"🚀\"\nfor i in range(5):\n    print(emoji * 10)",
            explanation: "The loop runs 5 times. Every time it runs, it prints 10 rocket emojis in a single row, creating a solid block of 50 rockets."
          },
          villainArc: {
            name: "The Browser Crusher",
            description: "If you multiply an emoji by 1 million, your computer will try to render 1 million emojis on the screen at once. It will freeze your browser, crash the page, and force you to restart. With great power comes great responsibility!"
          },
          mentalShortcut: "String multiplied by a Number equals an instant copy-paste machine.",
          realWorldUse: "While you should not spam emojis, string multiplication is used to build progress bars [======    ] and format text in terminal dashboards.",
          miniPractices: [
            {
              id: "prac_emoji_build",
              title: "Emoji Spammer (Open Play)",
              objective: "Approach Hint: Ask the user for their favorite emoji. Ask them how many times to repeat it. Print the emoji multiplied by that number. Do not crash the system!",
              type: "open-ended",
              startingCode: "# Hint 1: Get an emoji input\n# Hint 2: Get a number input and convert to int()\n# Hint 3: Print emoji * number\n",
              expectedOutput: "DYNAMIC",
              requiredSyntax: ["input(", "int(", "*"],
              xpReward: 10
            }
          ]
        },
        {
          id: "topic_mini_games_01",
          title: "5. Mini Games (Number Guesser)",
          whatIsThis: "A mini game combines logic, loops, and randomness. The classic Number Guesser sets a secret number, and uses a while loop to keep asking the user to guess. If they guess too high, you print 'Lower!'. If too low, you print 'Higher!'.",
          whyPythonCares: "Games are the ultimate test of state management. The program must track the secret number, track the user's current guess, and constantly compare the two using conditional logic.",
          basicExample: {
            code: "secret = 7\nguess = 0\nwhile guess != secret:\n    guess = int(input(\"Guess: \"))\n    if guess < secret:\n        print(\"Higher!\")",
            explanation: "The loop keeps running as long as the guess is NOT EQUAL (!=) to the secret. We give them hints using if statements until they finally break the loop."
          },
          villainArc: {
            name: "The Infinite Taunt",
            description: "If you do not update the guess variable inside the loop, the code will check their first guess forever. It will print 'Higher!' infinitely until the universe ends."
          },
          mentalShortcut: "While the guess is not equal to the secret, keep asking.",
          realWorldUse: "Every game loop in existence—from simple text adventures to massive 3D open-world games—runs on a massive while loop checking player inputs against the game state.",
          miniPractices: [
            {
              id: "prac_game_build",
              title: "Mind Reader (Open Play)",
              objective: "Approach Hint: Create a secret number variable. Create a while loop. Get the user's guess. Give them hints using if/elif. Let them play until they win!",
              type: "open-ended",
              startingCode: "secret_number = 42\n# Hint 1: Create a guess variable set to 0\n# Hint 2: while guess != secret_number:\n# Hint 3: update guess with input()\n# Hint 4: add if/elif for Higher or Lower hints\n",
              expectedOutput: "DYNAMIC",
              requiredSyntax: ["while", "input(", "if"],
              xpReward: 10
            }
          ]
        }
      ],
      miniQuest: {
        id: "quest_sandbox_master",
        title: "The Ultimate Payoff: Build Your Own App",
        objective: "This is your graduation! Combine anything you want. Build an adventure game, a spammer, a calculator, or a daily diary. There is no autograder here, and no expected output. You are simply a developer writing software.",
        type: "open-ended",
        startingCode: "# The canvas is blank.\n# You know how to print, store variables, ask for input, make decisions, and loop.\n# What will you build today?\n",
        expectedOutput: "DYNAMIC",
        requiredSyntax: [],
        xpReward: 100,
        successMessage: "You did it! You have transitioned from learning syntax to actually building software. The sandbox is yours. Welcome to the world of programming! 🌍💻"
      }
    }
  ]
};
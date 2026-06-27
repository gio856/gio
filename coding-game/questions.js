/* =========================================================
   CodeQuest Question Bank
   ========================================================= */

const CodingQuestions = {
  /* ------ OUTPUT PREDICTION ------ */
  output: {
    python: {
      beginner: [
        {
          code: 'x = 5\ny = 3\nprint(x + y)',
          question: "What does this code print?",
          answers: ["8", "53", "15", "xy"],
          correct: 0,
          explanation: "x is 5 and y is 3, so x + y = 8"
        },
        {
          code: 'name = "Alice"\nprint("Hello, " + name)',
          question: "What does this code print?",
          answers: ["Hello, name", "Hello, Alice", "Hello, + name", "Alice"],
          correct: 1,
          explanation: 'String concatenation joins "Hello, " and "Alice"'
        },
        {
          code: 'for i in range(3):\n    print(i)',
          question: "What numbers does this print?",
          answers: ["1 2 3", "0 1 2", "0 1 2 3", "1 2"],
          correct: 1,
          explanation: "range(3) produces 0, 1, 2 (starts at 0, stops before 3)"
        },
        {
          code: 'x = 10\nif x > 5:\n    print("big")\nelse:\n    print("small")',
          question: "What does this code print?",
          answers: ["small", "big", "10", "Error"],
          correct: 1,
          explanation: "10 > 5 is True, so it prints 'big'"
        },
        {
          code: 'fruits = ["apple", "banana", "cherry"]\nprint(len(fruits))',
          question: "What does this code print?",
          answers: ["fruits", "apple banana cherry", "3", "2"],
          correct: 2,
          explanation: "len() returns the number of items. The list has 3 items."
        },
        {
          code: 'x = "hello"\nprint(x.upper())',
          question: "What does this code print?",
          answers: ["hello", "HELLO", "Hello", "Error"],
          correct: 1,
          explanation: ".upper() converts all characters to uppercase"
        },
        {
          code: 'a = True\nb = False\nprint(a and b)',
          question: "What does this code print?",
          answers: ["True", "False", "Error", "None"],
          correct: 1,
          explanation: "True and False evaluates to False (both must be True)"
        },
        {
          code: 'nums = [1, 2, 3, 4, 5]\nprint(nums[2])',
          question: "What does this code print?",
          answers: ["2", "3", "1", "4"],
          correct: 1,
          explanation: "List indexing starts at 0, so index 2 is the third element: 3"
        },
        {
          code: 'x = 7\nprint(x % 2)',
          question: "What does this code print?",
          answers: ["3", "3.5", "1", "0"],
          correct: 2,
          explanation: "% is the modulo operator. 7 divided by 2 has remainder 1"
        },
        {
          code: 'word = "Python"\nprint(word[0])',
          question: "What does this code print?",
          answers: ["P", "Python", "y", "Error"],
          correct: 0,
          explanation: 'String indexing starts at 0, so word[0] is "P"'
        },
        {
          code: 'x = 3\nx = x * 2\nprint(x)',
          question: "What does this code print?",
          answers: ["3", "5", "6", "32"],
          correct: 2,
          explanation: "x starts as 3, then x * 2 = 6 is stored back in x"
        },
        {
          code: 'colors = ["red", "blue"]\ncolors.append("green")\nprint(len(colors))',
          question: "What does this code print?",
          answers: ["2", "3", "green", "Error"],
          correct: 1,
          explanation: 'append() adds "green" to the list, making it 3 items'
        },
      ],
      intermediate: [
        {
          code: 'x = [1, 2, 3]\ny = x\ny.append(4)\nprint(x)',
          question: "What does this code print?",
          answers: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "Error"],
          correct: 1,
          explanation: "y = x makes y a reference to the same list, so modifying y also modifies x"
        },
        {
          code: 'def greet(name="World"):\n    return f"Hello, {name}!"\nprint(greet())',
          question: "What does this code print?",
          answers: ["Hello, !", "Hello, name!", "Hello, World!", "Error"],
          correct: 2,
          explanation: 'When no argument is passed, the default value "World" is used'
        },
        {
          code: 'nums = [1, 2, 3, 4, 5]\nresult = [x ** 2 for x in nums if x % 2 == 0]\nprint(result)',
          question: "What does this code print?",
          answers: ["[1, 4, 9, 16, 25]", "[4, 16]", "[2, 4]", "[1, 9, 25]"],
          correct: 1,
          explanation: "List comprehension filters even numbers (2, 4) and squares them (4, 16)"
        },
        {
          code: 'text = "hello world"\nwords = text.split()\nprint(words[1])',
          question: "What does this code print?",
          answers: ["hello", "world", "hello world", "e"],
          correct: 1,
          explanation: 'split() divides by whitespace: ["hello", "world"]. Index 1 is "world"'
        },
        {
          code: 'x = {"a": 1, "b": 2}\nx["c"] = 3\nprint(len(x))',
          question: "What does this code print?",
          answers: ["2", "3", "6", "Error"],
          correct: 1,
          explanation: 'Adding key "c" increases the dictionary from 2 to 3 items'
        },
        {
          code: 'def add(a, b):\n    return a + b\nresult = add("3", "4")\nprint(result)',
          question: "What does this code print?",
          answers: ["7", "34", "Error", "None"],
          correct: 1,
          explanation: 'The arguments are strings, so + concatenates them: "3" + "4" = "34"'
        },
        {
          code: 'for i in range(5):\n    if i == 3:\n        break\n    print(i, end=" ")',
          question: "What does this code print?",
          answers: ["0 1 2 3", "0 1 2 ", "0 1 2 3 4", "3"],
          correct: 1,
          explanation: "The loop breaks when i == 3, so it prints 0, 1, 2 before stopping"
        },
        {
          code: 'x = "Python"\nprint(x[::-1])',
          question: "What does this code print?",
          answers: ["Python", "nohtyP", "P", "Error"],
          correct: 1,
          explanation: "[::-1] reverses a string. 'Python' reversed is 'nohtyP'"
        },
        {
          code: 'a = [1, 2, 3]\nb = [4, 5, 6]\nprint(a + b)',
          question: "What does this code print?",
          answers: ["[5, 7, 9]", "[1, 2, 3, 4, 5, 6]", "21", "Error"],
          correct: 1,
          explanation: "The + operator concatenates lists into a single list"
        },
        {
          code: 'x = 5\ndef foo():\n    x = 10\n    return x\nfoo()\nprint(x)',
          question: "What does this code print?",
          answers: ["5", "10", "None", "Error"],
          correct: 0,
          explanation: "x inside foo() is a local variable. The global x remains 5"
        },
      ],
      advanced: [
        {
          code: 'def outer():\n    x = "hello"\n    def inner():\n        nonlocal x\n        x = "world"\n    inner()\n    return x\nprint(outer())',
          question: "What does this code print?",
          answers: ["hello", "world", "None", "Error"],
          correct: 1,
          explanation: "'nonlocal' lets inner() modify x in outer's scope, changing it to 'world'"
        },
        {
          code: 'a = [1, [2, 3], 4]\nb = a.copy()\nb[1].append(5)\nprint(a[1])',
          question: "What does this code print?",
          answers: ["[2, 3]", "[2, 3, 5]", "[1, [2, 3], 4]", "Error"],
          correct: 1,
          explanation: "copy() is shallow - nested lists are still shared references"
        },
        {
          code: 'gen = (x * 2 for x in range(4))\nnext(gen)\nnext(gen)\nprint(next(gen))',
          question: "What does this code print?",
          answers: ["0", "2", "4", "6"],
          correct: 2,
          explanation: "Generator yields 0, 2, 4, 6. After two next() calls (0, 2), the third gives 4"
        },
        {
          code: 'def fib(n):\n    if n <= 1:\n        return n\n    return fib(n-1) + fib(n-2)\nprint(fib(6))',
          question: "What does this code print?",
          answers: ["6", "8", "13", "5"],
          correct: 1,
          explanation: "Fibonacci: 0,1,1,2,3,5,8. fib(6) = 8"
        },
        {
          code: 'x = {1, 2, 3}\ny = {2, 3, 4}\nprint(x & y)',
          question: "What does this code print?",
          answers: ["{2, 3}", "{1, 2, 3, 4}", "{1, 4}", "Error"],
          correct: 0,
          explanation: "& is the set intersection operator, returning elements common to both: {2, 3}"
        },
        {
          code: 'nums = [3, 1, 4, 1, 5]\nprint(sorted(nums, reverse=True)[:3])',
          question: "What does this code print?",
          answers: ["[1, 1, 3]", "[5, 4, 3]", "[3, 1, 4]", "[5, 4, 3, 1, 1]"],
          correct: 1,
          explanation: "sorted descending gives [5,4,3,1,1], then [:3] takes the first 3: [5,4,3]"
        },
        {
          code: 'from functools import reduce\nresult = reduce(lambda a, b: a * b, [1, 2, 3, 4])\nprint(result)',
          question: "What does this code print?",
          answers: ["10", "24", "4", "Error"],
          correct: 1,
          explanation: "reduce multiplies all elements: 1*2*3*4 = 24"
        },
        {
          code: 'class Dog:\n    count = 0\n    def __init__(self):\n        Dog.count += 1\na = Dog()\nb = Dog()\nc = Dog()\nprint(Dog.count)',
          question: "What does this code print?",
          answers: ["0", "1", "3", "Error"],
          correct: 2,
          explanation: "count is a class variable incremented in __init__. 3 instances = count is 3"
        },
      ],
    },
    javascript: {
      beginner: [
        {
          code: 'let x = 5;\nlet y = 3;\nconsole.log(x + y);',
          question: "What does this code log?",
          answers: ["8", "53", "xy", "undefined"],
          correct: 0,
          explanation: "x is 5 and y is 3 (both numbers), so x + y = 8"
        },
        {
          code: 'let name = "Alice";\nconsole.log("Hello, " + name);',
          question: "What does this code log?",
          answers: ["Hello, name", "Hello, Alice", "AliceHello, ", "Error"],
          correct: 1,
          explanation: 'String concatenation joins "Hello, " and "Alice"'
        },
        {
          code: 'for (let i = 0; i < 3; i++) {\n    console.log(i);\n}',
          question: "What numbers does this log?",
          answers: ["1 2 3", "0 1 2", "0 1 2 3", "1 2"],
          correct: 1,
          explanation: "Loop starts at i=0 and runs while i<3, logging 0, 1, 2"
        },
        {
          code: 'let arr = [10, 20, 30];\nconsole.log(arr.length);',
          question: "What does this code log?",
          answers: ["30", "3", "2", "undefined"],
          correct: 1,
          explanation: "The array has 3 elements, so .length is 3"
        },
        {
          code: 'let x = "5" + 3;\nconsole.log(x);',
          question: "What does this code log?",
          answers: ["8", "53", "Error", "undefined"],
          correct: 1,
          explanation: 'When you add a string and number, JS converts to string: "5" + "3" = "53"'
        },
        {
          code: 'let x = true;\nconsole.log(typeof x);',
          question: "What does this code log?",
          answers: ['"true"', '"boolean"', '"string"', '"number"'],
          correct: 1,
          explanation: 'typeof true returns "boolean"'
        },
        {
          code: 'let arr = [1, 2, 3];\narr.push(4);\nconsole.log(arr.length);',
          question: "What does this code log?",
          answers: ["3", "4", "Error", "[1,2,3,4]"],
          correct: 1,
          explanation: "push(4) adds an element, making the array length 4"
        },
        {
          code: 'let x = 10;\nif (x === 10) {\n    console.log("yes");\n} else {\n    console.log("no");\n}',
          question: "What does this code log?",
          answers: ['"no"', '"yes"', '"10"', 'Error'],
          correct: 1,
          explanation: "x is 10 and 10 === 10 is true, so it logs 'yes'"
        },
        {
          code: 'let word = "JavaScript";\nconsole.log(word[0]);',
          question: "What does this code log?",
          answers: ['"J"', '"a"', '"JavaScript"', 'undefined'],
          correct: 0,
          explanation: 'String indexing starts at 0, so word[0] is "J"'
        },
        {
          code: 'let x = 15;\nconsole.log(x % 4);',
          question: "What does this code log?",
          answers: ["3", "3.75", "4", "0"],
          correct: 0,
          explanation: "% is the remainder operator. 15 / 4 = 3 remainder 3"
        },
      ],
      intermediate: [
        {
          code: 'let a = [1, 2, 3];\nlet b = [...a, 4, 5];\nconsole.log(b);',
          question: "What does this code log?",
          answers: ["[1,2,3]", "[4,5]", "[1,2,3,4,5]", "Error"],
          correct: 2,
          explanation: "Spread operator (...) copies array elements. Then 4, 5 are added."
        },
        {
          code: 'const nums = [1, 2, 3, 4, 5];\nconst even = nums.filter(n => n % 2 === 0);\nconsole.log(even);',
          question: "What does this code log?",
          answers: ["[1,3,5]", "[2,4]", "[1,2,3,4,5]", "[]"],
          correct: 1,
          explanation: "filter keeps elements where n % 2 === 0 (even numbers): [2, 4]"
        },
        {
          code: 'const obj = {a: 1, b: 2, c: 3};\nconst keys = Object.keys(obj);\nconsole.log(keys.length);',
          question: "What does this code log?",
          answers: ["6", "3", "undefined", "Error"],
          correct: 1,
          explanation: 'Object.keys returns ["a","b","c"], which has length 3'
        },
        {
          code: 'let x = 1;\nsetTimeout(() => { x = 2; }, 0);\nconsole.log(x);',
          question: "What does this code log?",
          answers: ["1", "2", "undefined", "Error"],
          correct: 0,
          explanation: "setTimeout callback runs after current code finishes. x is still 1 when logged."
        },
        {
          code: 'const arr = [1, 2, 3];\nconst sum = arr.reduce((acc, val) => acc + val, 0);\nconsole.log(sum);',
          question: "What does this code log?",
          answers: ["123", "6", "0", "Error"],
          correct: 1,
          explanation: "reduce adds all elements: 0 + 1 + 2 + 3 = 6"
        },
        {
          code: 'const {a, b} = {a: 10, b: 20, c: 30};\nconsole.log(a + b);',
          question: "What does this code log?",
          answers: ["60", "30", "undefined", "Error"],
          correct: 1,
          explanation: "Destructuring extracts a=10, b=20. a + b = 30. c is ignored."
        },
        {
          code: 'console.log("2" == 2);\nconsole.log("2" === 2);',
          question: "What does this code log?",
          answers: ["true true", "false false", "true false", "false true"],
          correct: 2,
          explanation: '== does type coercion ("2" becomes 2), === checks type and value strictly'
        },
        {
          code: 'const arr = [1, 2, 3];\nconst mapped = arr.map(x => x * 3);\nconsole.log(mapped);',
          question: "What does this code log?",
          answers: ["[1,2,3]", "[3,6,9]", "[2,4,6]", "9"],
          correct: 1,
          explanation: "map transforms each element: 1*3=3, 2*3=6, 3*3=9"
        },
        {
          code: 'let x = "hello";\nlet y = x.split("").reverse().join("");\nconsole.log(y);',
          question: "What does this code log?",
          answers: ['"hello"', '"olleh"', '["o","l","l","e","h"]', 'Error'],
          correct: 1,
          explanation: 'split turns string to array, reverse flips it, join makes it a string: "olleh"'
        },
        {
          code: 'function foo() {\n    return\n    {\n        name: "bar"\n    }\n}\nconsole.log(foo());',
          question: "What does this code log?",
          answers: ['{ name: "bar" }', "undefined", "Error", "null"],
          correct: 1,
          explanation: "JS inserts semicolon after 'return', so it returns undefined"
        },
      ],
      advanced: [
        {
          code: 'const p = new Promise((resolve) => {\n    resolve(1);\n    resolve(2);\n});\np.then(v => console.log(v));',
          question: "What does this code log?",
          answers: ["1", "2", "1 2", "Error"],
          correct: 0,
          explanation: "A promise can only be resolved once. The first resolve(1) wins."
        },
        {
          code: 'console.log([..."hello"]);',
          question: "What does this code log?",
          answers: ['"hello"', '["hello"]', '["h","e","l","l","o"]', "Error"],
          correct: 2,
          explanation: 'Spread on a string splits it into individual characters in an array'
        },
        {
          code: 'const a = {};\nconst b = { key: "b" };\nconst c = { key: "c" };\na[b] = 123;\na[c] = 456;\nconsole.log(a[b]);',
          question: "What does this code log?",
          answers: ["123", "456", "undefined", "Error"],
          correct: 1,
          explanation: 'Objects as keys are converted to "[object Object]", so a[b] and a[c] are the same key'
        },
        {
          code: 'function* gen() {\n    yield 1;\n    yield 2;\n    yield 3;\n}\nconst g = gen();\ng.next();\nconsole.log(g.next().value);',
          question: "What does this code log?",
          answers: ["1", "2", "3", "undefined"],
          correct: 1,
          explanation: "First next() yields 1, second next() yields 2. .value extracts it."
        },
        {
          code: 'const arr = [1, 2, 3];\nconst [a, ...rest] = arr;\nconsole.log(rest);',
          question: "What does this code log?",
          answers: ["[1]", "[2,3]", "[1,2,3]", "3"],
          correct: 1,
          explanation: "Destructuring: a gets 1, rest operator collects the remaining [2, 3]"
        },
        {
          code: 'console.log(typeof null);',
          question: "What does this code log?",
          answers: ['"null"', '"undefined"', '"object"', '"boolean"'],
          correct: 2,
          explanation: 'typeof null returns "object" - a famous JS bug from the original implementation'
        },
        {
          code: 'const foo = (() => {\n    let x = 0;\n    return () => ++x;\n})();\nconsole.log(foo());\nconsole.log(foo());',
          question: "What does this code log?",
          answers: ["0 0", "1 1", "1 2", "0 1"],
          correct: 2,
          explanation: "Closure: x persists across calls. First call: ++0 = 1, second call: ++1 = 2"
        },
        {
          code: 'const m = new Map();\nm.set(NaN, "hello");\nconsole.log(m.get(NaN));',
          question: "What does this code log?",
          answers: ["undefined", '"hello"', "NaN", "Error"],
          correct: 1,
          explanation: 'Map treats NaN as equal to NaN (unlike ===), so get(NaN) returns "hello"'
        },
      ],
    },
  },

  /* ------ BUG HUNTER ------ */
  debug: {
    python: {
      beginner: [
        {
          code: 'numbers = [1, 2, 3, 4, 5]\ntotal = 0\nfor num in numbers\n    total += num\nprint(total)',
          bugLine: 2,
          question: "There's a syntax error. What's the bug?",
          answers: [
            'Missing colon after "for num in numbers"',
            '"total" should be "sum"',
            "Should use while instead of for",
            "print should be Print"
          ],
          correct: 0,
          explanation: 'In Python, for loops need a colon: "for num in numbers:"'
        },
        {
          code: 'age = input("Enter age: ")\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
          bugLine: 1,
          question: "This code crashes. What's the bug?",
          answers: [
            "Should use == instead of >=",
            "input() returns a string, need int()",
            "Missing parentheses on print",
            "else should be elif"
          ],
          correct: 1,
          explanation: 'input() returns a string. You need int(input("Enter age: ")) to compare numbers'
        },
        {
          code: 'fruits = ["apple", "banana", "cherry"]\nfor i in range(len(fruits)):\n    print(fruits[i + 1])',
          bugLine: 2,
          question: "This code crashes. What's the bug?",
          answers: [
            "Should use range(3)",
            "fruits[i + 1] goes out of bounds",
            "len() doesn't work on lists",
            "Should use while loop"
          ],
          correct: 1,
          explanation: "When i is 2 (last index), i+1 is 3 which is out of bounds for a 3-item list"
        },
        {
          code: 'def say_hello()\n    print("Hello!")\nsay_hello()',
          bugLine: 0,
          question: "This code has a syntax error. What's wrong?",
          answers: [
            "Missing colon after def say_hello()",
            'Should use return instead of print',
            "Missing parentheses on function call",
            "def should be function"
          ],
          correct: 0,
          explanation: 'Function definitions need a colon: "def say_hello():"'
        },
        {
          code: 'x = 10\ny = 0\nresult = x / y\nprint(result)',
          bugLine: 2,
          question: "This code crashes. What's the bug?",
          answers: [
            "x should be a float",
            "Division by zero error",
            "Should use // instead of /",
            "result is undefined"
          ],
          correct: 1,
          explanation: "Dividing by zero raises a ZeroDivisionError in Python"
        },
        {
          code: 'message = "Hello World"\nprint(message.len())',
          bugLine: 1,
          question: "This code crashes. What's the bug?",
          answers: [
            'Should use len(message) not message.len()',
            "Strings don't have methods",
            "Missing semicolon",
            "Should use length() instead"
          ],
          correct: 0,
          explanation: "len() is a built-in function, not a method: use len(message)"
        },
        {
          code: 'numbers = [1, 2, 3]\nnumbers.append[4]\nprint(numbers)',
          bugLine: 1,
          question: "This code crashes. What's the bug?",
          answers: [
            "append doesn't work on lists",
            "Should use add() instead",
            'append needs parentheses (), not brackets []',
            "Can't print a list"
          ],
          correct: 2,
          explanation: "append is a method call: use append(4) with parentheses, not append[4]"
        },
        {
          code: 'count = 0\nwhile count < 5:\n    print(count)',
          bugLine: 2,
          question: "This code runs forever. What's the bug?",
          answers: [
            "Should use for loop instead",
            "count is never incremented",
            "< should be <=",
            "print stops the loop"
          ],
          correct: 1,
          explanation: 'count stays 0 forever. Need "count += 1" inside the loop'
        },
      ],
      intermediate: [
        {
          code: 'def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n)\nprint(factorial(5))',
          bugLine: 3,
          question: "This causes infinite recursion. What's the bug?",
          answers: [
            "Base case should be n == 1",
            "Should be factorial(n - 1) not factorial(n)",
            "Missing return statement",
            "Should use a loop instead"
          ],
          correct: 1,
          explanation: "factorial(n) calls itself with the same n, never reaching the base case. Need factorial(n - 1)"
        },
        {
          code: 'scores = {"Alice": 85, "Bob": 92}\nfor student in scores:\n    print(f"{student}: {scores[name]}")',
          bugLine: 2,
          question: "This code crashes. What's the bug?",
          answers: [
            "Can't iterate over dictionaries",
            'Variable "name" is undefined, should be "student"',
            "f-strings don't work here",
            "Missing .items() method"
          ],
          correct: 1,
          explanation: 'The loop variable is "student" but the code uses "name" inside the f-string'
        },
        {
          code: 'def get_evens(numbers):\n    evens = []\n    for n in numbers:\n        if n % 2 == 0:\n            evens.append(n)\n\nresult = get_evens([1,2,3,4])\nprint(len(result))',
          bugLine: 5,
          question: "This crashes with TypeError. What's the bug?",
          answers: [
            "append() doesn't work in functions",
            "Function has no return statement, returns None",
            "Should use extend() instead",
            "% operator doesn't work on lists"
          ],
          correct: 1,
          explanation: "The function builds the list but never returns it. len(None) crashes."
        },
        {
          code: 'data = [3, 1, 4, 1, 5]\ndata.sort()\nresult = data.reverse()\nprint(result)',
          bugLine: 2,
          question: "This prints None. What's the bug?",
          answers: [
            "sort() and reverse() can't be used together",
            "reverse() modifies in place and returns None",
            "Should use sorted() instead",
            "data needs to be a tuple"
          ],
          correct: 1,
          explanation: "reverse() modifies the list in place and returns None. Use data after calling reverse()"
        },
        {
          code: 'class Circle:\n    def __init__(self, radius):\n        self.radius = radius\n    def area(self):\n        return 3.14 * radius ** 2\nc = Circle(5)\nprint(c.area())',
          bugLine: 4,
          question: "This crashes. What's the bug?",
          answers: [
            "3.14 is not accurate enough for pi",
            'Should be "self.radius" not "radius"',
            "** doesn't work for exponents",
            "area should take radius as parameter"
          ],
          correct: 1,
          explanation: 'Inside the method, you must use "self.radius" to access the instance attribute'
        },
      ],
      advanced: [
        {
          code: 'def process(items=[]):\n    items.append("done")\n    return items\nprint(process())\nprint(process())',
          bugLine: 0,
          question: 'Second call prints [\'done\', \'done\']. Why?',
          answers: [
            "append() adds duplicates",
            "Default mutable argument is shared across calls",
            "The function has a memory leak",
            "return creates a copy"
          ],
          correct: 1,
          explanation: "Mutable default arguments are shared. Use 'items=None' and 'items = items or []'"
        },
        {
          code: 'numbers = [1, 2, 3, 4, 5]\nfor i, num in enumerate(numbers):\n    if num % 2 == 0:\n        numbers.remove(num)\nprint(numbers)',
          bugLine: 3,
          question: "This doesn't remove all even numbers. Why?",
          answers: [
            "remove() doesn't work on numbers",
            "Modifying a list while iterating skips elements",
            "enumerate() prevents removal",
            "Should use del instead of remove"
          ],
          correct: 1,
          explanation: "Removing items while iterating shifts indices, causing elements to be skipped"
        },
        {
          code: 'import json\ndata = "{name: \\"Alice\\", age: 30}"\nparsed = json.loads(data)\nprint(parsed["name"])',
          bugLine: 1,
          question: "json.loads raises an error. What's the bug?",
          answers: [
            "json module doesn't exist",
            'JSON keys must be in double quotes: {"name": ...}',
            "Should use json.load() instead",
            "Can't access parsed data with brackets"
          ],
          correct: 1,
          explanation: 'Valid JSON requires double-quoted keys: {"name": "Alice", "age": 30}'
        },
      ],
    },
    javascript: {
      beginner: [
        {
          code: 'let numbers = [1, 2, 3, 4, 5];\nlet total = 0;\nfor (let i = 0; i <= numbers.length; i++) {\n    total += numbers[i];\n}\nconsole.log(total);',
          bugLine: 2,
          question: "This gives NaN. What's the bug?",
          answers: [
            "Should use let instead of var",
            "i <= should be i < (off-by-one error)",
            "total should start at 1",
            "+= doesn't work in JavaScript"
          ],
          correct: 1,
          explanation: "i <= numbers.length goes one past the end. numbers[5] is undefined, causing NaN"
        },
        {
          code: 'function greet(name) {\n    console.log("Hello, " + Name);\n}\ngreet("Alice");',
          bugLine: 1,
          question: "This throws ReferenceError. What's the bug?",
          answers: [
            '"Name" should be "name" (case sensitive)',
            "Should use template literals",
            "Functions can't use console.log",
            "Missing return statement"
          ],
          correct: 0,
          explanation: 'JavaScript is case-sensitive. The parameter is "name" but the code uses "Name"'
        },
        {
          code: 'let x = 5\nif (x = 10) {\n    console.log("ten");\n} else {\n    console.log("not ten");\n}',
          bugLine: 1,
          question: 'This always prints "ten". What\'s the bug?',
          answers: [
            "Should use === for comparison, = is assignment",
            "x should be const",
            "if needs double parentheses",
            "Missing semicolons"
          ],
          correct: 0,
          explanation: '"x = 10" assigns 10 to x (truthy). Use "x === 10" for comparison'
        },
        {
          code: 'const arr = [1, 2, 3];\narr.push(4);\nconsole.log(arr);',
          bugLine: -1,
          question: "Is there a bug in this code?",
          answers: [
            "const arrays can't be modified",
            "push doesn't return the array",
            "There is no bug - it works correctly",
            "Should use let instead of const"
          ],
          correct: 2,
          explanation: "const prevents reassignment, not mutation. push() modifies the array in place, which is fine."
        },
        {
          code: 'function add(a, b) {\n    return\n        a + b;\n}\nconsole.log(add(2, 3));',
          bugLine: 1,
          question: "This logs undefined. What's the bug?",
          answers: [
            "Parameters need types",
            "return and value must be on the same line",
            "Should use arrow function",
            "add is a reserved word"
          ],
          correct: 1,
          explanation: "JS auto-inserts a semicolon after 'return', so it returns undefined"
        },
        {
          code: 'let count = 0;\nwhile (count < 5) {\n    console.log(count);\n}',
          bugLine: 2,
          question: "This runs forever. What's the bug?",
          answers: [
            "Should use for loop",
            "count is never incremented",
            "< should be <=",
            "console.log blocks the loop"
          ],
          correct: 1,
          explanation: "count stays 0 forever. Need 'count++' inside the loop"
        },
      ],
      intermediate: [
        {
          code: 'const user = {name: "Alice", age: 25};\nconsole.log(user.adress);',
          bugLine: 1,
          question: "This logs undefined. What's the bug?",
          answers: [
            'Object doesn\'t have "address" property',
            '"adress" is a typo - property doesn\'t exist',
            "Should use user[\"adress\"]",
            "const objects can't be accessed"
          ],
          correct: 1,
          explanation: '"adress" is a typo. The object has no such property, so it returns undefined'
        },
        {
          code: 'const nums = [1, 2, 3, 4, 5];\nconst doubled = nums.forEach(n => n * 2);\nconsole.log(doubled);',
          bugLine: 1,
          question: "This logs undefined. What's the bug?",
          answers: [
            "Arrow functions can't multiply",
            "forEach returns undefined, should use map",
            "nums needs to be let",
            "Should use a for loop"
          ],
          correct: 1,
          explanation: "forEach always returns undefined. Use map() to get a new array of transformed values"
        },
        {
          code: 'async function getData() {\n    const response = fetch("https://api.example.com");\n    const data = response.json();\n    return data;\n}',
          bugLine: 1,
          question: "This doesn't return the data properly. What's the bug?",
          answers: [
            "fetch doesn't exist in JavaScript",
            "Missing 'await' before fetch() and response.json()",
            "Should use XMLHttpRequest",
            "return should be console.log"
          ],
          correct: 1,
          explanation: "fetch() returns a Promise. Need 'await' to get the actual response and data"
        },
        {
          code: 'for (var i = 0; i < 3; i++) {\n    setTimeout(() => console.log(i), 100);\n}',
          bugLine: 0,
          question: "This logs 3, 3, 3 instead of 0, 1, 2. Why?",
          answers: [
            "setTimeout doesn't work in loops",
            "var is function-scoped; use let for block scope",
            "Arrow functions can't access i",
            "100ms is too fast"
          ],
          correct: 1,
          explanation: "var is function-scoped, so all callbacks see the same i (3 after loop ends). Use let."
        },
      ],
      advanced: [
        {
          code: 'class EventEmitter {\n    constructor() {\n        this.events = {};\n    }\n    on(event, callback) {\n        if (!this.events[event]) this.events[event] = [];\n        this.events[event].push(callback);\n    }\n    emit(event) {\n        this.events[event].forEach(cb => cb());\n    }\n}',
          bugLine: 8,
          question: "emit() crashes if event was never registered. What's the bug?",
          answers: [
            "forEach doesn't work on arrays",
            "No check if this.events[event] exists",
            "Should use addEventListener",
            "Constructor is wrong"
          ],
          correct: 1,
          explanation: "If no listeners were registered, this.events[event] is undefined. Add a guard check."
        },
        {
          code: 'const cache = {};\nfunction memoize(fn) {\n    return function(...args) {\n        const key = args.toString();\n        if (cache[key]) return cache[key];\n        cache[key] = fn(...args);\n        return cache[key];\n    };\n}',
          bugLine: 4,
          question: "This memoize function has a subtle bug. What is it?",
          answers: [
            "toString() doesn't work on arrays",
            "cache should be inside memoize for isolation",
            'If fn returns 0 or false, cache[key] is falsy and re-runs',
            "...args doesn't spread correctly"
          ],
          correct: 2,
          explanation: 'Using "if (cache[key])" fails for falsy values like 0, false, "". Use "key in cache" instead.'
        },
      ],
    },
  },

  /* ------ CODE COMPLETION ------ */
  fill: {
    python: {
      beginner: [
        {
          code: 'def double(x):\n    _____ x * 2\n\nresult = double(5)\nprint(result)  # 10',
          blankLine: 1,
          question: "Fill in the blank to complete this function:",
          answers: ["return", "print", "yield", "pass"],
          correct: 0,
          explanation: '"return" sends the value back to the caller'
        },
        {
          code: 'numbers = [1, 2, 3, 4, 5]\ntotal = 0\nfor num _____ numbers:\n    total += num',
          blankLine: 2,
          question: "Fill in the blank to iterate over the list:",
          answers: ["of", "from", "in", "at"],
          correct: 2,
          explanation: 'Python uses "in" to iterate: "for num in numbers"'
        },
        {
          code: 'fruits = ["apple", "banana"]\nfruits._____(\"cherry\")\nprint(fruits)  # ["apple", "banana", "cherry"]',
          blankLine: 1,
          question: "Fill in the blank to add an item to the list:",
          answers: ["add", "push", "append", "insert"],
          correct: 2,
          explanation: 'append() adds an element to the end of a Python list'
        },
        {
          code: 'x = 10\n_____ x > 5:\n    print("big number")',
          blankLine: 1,
          question: "Fill in the blank to create a condition:",
          answers: ["when", "if", "while", "for"],
          correct: 1,
          explanation: '"if" is used for conditional statements in Python'
        },
        {
          code: 'text = "hello"\nresult = _____(text)\nprint(result)  # 5',
          blankLine: 1,
          question: "Fill in the blank to get the length:",
          answers: ["size", "count", "length", "len"],
          correct: 3,
          explanation: 'len() is the built-in function to get the length of a string or list in Python'
        },
        {
          code: 'numbers = [5, 2, 8, 1, 9]\nnumbers._____()\nprint(numbers)  # [1, 2, 5, 8, 9]',
          blankLine: 1,
          question: "Fill in the blank to sort the list:",
          answers: ["order", "sort", "arrange", "sorted"],
          correct: 1,
          explanation: 'sort() sorts a list in place in ascending order'
        },
        {
          code: 'word = "Python"\nfirst_char = word[_____]\nprint(first_char)  # "P"',
          blankLine: 1,
          question: "Fill in the blank to get the first character:",
          answers: ["1", "0", "-1", "first"],
          correct: 1,
          explanation: 'Python indexing starts at 0, so word[0] gives the first character'
        },
        {
          code: 'x = 7\nresult = x _____ 2\nprint(result)  # 1',
          blankLine: 1,
          question: "Fill in the operator to get the remainder:",
          answers: ["/", "//", "%", "**"],
          correct: 2,
          explanation: '% is the modulo operator that returns the remainder of division'
        },
      ],
      intermediate: [
        {
          code: 'numbers = [1, 2, 3, 4, 5, 6]\nevens = [x for x in numbers _____ x % 2 == 0]\nprint(evens)  # [2, 4, 6]',
          blankLine: 1,
          question: "Fill in the blank to filter even numbers:",
          answers: ["when", "where", "if", "while"],
          correct: 2,
          explanation: '"if" is used in list comprehensions to filter elements'
        },
        {
          code: 'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Alice", _____="Hi"))',
          blankLine: 3,
          question: "Fill in the keyword argument name:",
          answers: ["message", "text", "greeting", "hello"],
          correct: 2,
          explanation: 'The parameter is named "greeting", so you pass greeting="Hi"'
        },
        {
          code: 'data = {"name": "Alice", "age": 25}\n_____ "email" not in data:\n    data["email"] = "N/A"\nprint(data["email"])  # N/A',
          blankLine: 1,
          question: "Fill in the blank to check if key is missing:",
          answers: ["while", "for", "if", "when"],
          correct: 2,
          explanation: '"if" checks the condition. "not in" checks if a key is absent from the dict'
        },
        {
          code: 'with _____(\"data.txt\", \"r\") as f:\n    content = f.read()\nprint(content)',
          blankLine: 0,
          question: "Fill in the blank to open a file:",
          answers: ["File", "read", "open", "load"],
          correct: 2,
          explanation: 'open() is the built-in function to open files in Python'
        },
        {
          code: 'class Animal:\n    def __init__(_____, name):\n        self.name = name\n    def speak(self):\n        return f"{self.name} speaks"',
          blankLine: 1,
          question: "Fill in the blank for the first parameter:",
          answers: ["this", "self", "me", "cls"],
          correct: 1,
          explanation: '"self" refers to the instance in Python class methods'
        },
        {
          code: 'numbers = [3, 1, 4, 1, 5, 9]\nunique = _____(numbers)\nprint(len(unique))  # 5',
          blankLine: 1,
          question: "Fill in the blank to remove duplicates:",
          answers: ["list", "tuple", "set", "dict"],
          correct: 2,
          explanation: 'set() removes duplicates since sets only contain unique elements'
        },
      ],
      advanced: [
        {
          code: 'def memoize(func):\n    cache = {}\n    def wrapper(*args):\n        if args not in cache:\n            cache[args] = func(*args)\n        return cache[args]\n    return _____',
          blankLine: 6,
          question: "Fill in the blank to complete this decorator:",
          answers: ["cache", "func", "wrapper", "args"],
          correct: 2,
          explanation: 'The decorator returns the wrapper function that adds caching behavior'
        },
        {
          code: 'data = [{"name": "Alice", "age": 30},\n        {"name": "Bob", "age": 25}]\nsorted_data = sorted(data, _____=lambda x: x["age"])\nprint(sorted_data[0]["name"])  # Bob',
          blankLine: 2,
          question: "Fill in the parameter name for the sort key:",
          answers: ["sort", "by", "key", "compare"],
          correct: 2,
          explanation: '"key" is the parameter that specifies the sorting function'
        },
        {
          code: 'from contextlib import contextmanager\n\n@contextmanager\ndef timer():\n    import time\n    start = time.time()\n    _____\n    print(f"Took {time.time() - start:.2f}s")',
          blankLine: 6,
          question: "Fill in the blank for the context manager:",
          answers: ["return", "pass", "yield", "break"],
          correct: 2,
          explanation: '"yield" pauses the generator, runs the with-block code, then continues'
        },
      ],
    },
    javascript: {
      beginner: [
        {
          code: 'function add(a, b) {\n    _____ a + b;\n}\nconsole.log(add(3, 4)); // 7',
          blankLine: 1,
          question: "Fill in the blank to return a value:",
          answers: ["give", "output", "return", "send"],
          correct: 2,
          explanation: '"return" sends a value back from a function'
        },
        {
          code: 'const fruits = ["apple", "banana", "cherry"];\nfor (_____ fruit of fruits) {\n    console.log(fruit);\n}',
          blankLine: 1,
          question: "Fill in the blank to declare the loop variable:",
          answers: ["var", "let", "const", "All of these work"],
          correct: 3,
          explanation: 'let, const, or var all work to declare the loop variable in for...of'
        },
        {
          code: 'const arr = [1, 2, 3];\narr._____(4);\nconsole.log(arr); // [1, 2, 3, 4]',
          blankLine: 1,
          question: "Fill in the blank to add an item:",
          answers: ["add", "push", "append", "insert"],
          correct: 1,
          explanation: 'push() adds elements to the end of a JavaScript array'
        },
        {
          code: '_____ greeting = "Hello, World!";\nconsole.log(greeting);',
          blankLine: 0,
          question: "Fill in the blank to declare a constant:",
          answers: ["var", "let", "const", "def"],
          correct: 2,
          explanation: '"const" declares a variable that cannot be reassigned'
        },
        {
          code: 'const text = "JavaScript";\nconsole.log(text._____); // 10',
          blankLine: 1,
          question: "Fill in the blank to get the string length:",
          answers: ["len()", "size()", "length", "count"],
          correct: 2,
          explanation: '.length is a property (not method) that gives the string length in JavaScript'
        },
        {
          code: 'const x = 10;\n_____ (x > 5) {\n    console.log("big");\n}',
          blankLine: 1,
          question: "Fill in the blank for a conditional:",
          answers: ["when", "if", "check", "test"],
          correct: 1,
          explanation: '"if" is used for conditional statements in JavaScript'
        },
      ],
      intermediate: [
        {
          code: 'const nums = [1, 2, 3, 4, 5];\nconst doubled = nums._____(n => n * 2);\nconsole.log(doubled); // [2, 4, 6, 8, 10]',
          blankLine: 1,
          question: "Fill in the blank to transform each element:",
          answers: ["forEach", "filter", "map", "reduce"],
          correct: 2,
          explanation: 'map() creates a new array by applying a function to each element'
        },
        {
          code: 'const person = { name: "Alice", age: 25 };\nconst { name, _____ } = person;\nconsole.log(age); // 25',
          blankLine: 1,
          question: "Fill in the blank to destructure age:",
          answers: ["person.age", "age", "\"age\"", "age: 25"],
          correct: 1,
          explanation: 'Destructuring uses the property name directly: { name, age }'
        },
        {
          code: 'const add = (a, b) _____ a + b;\nconsole.log(add(3, 4)); // 7',
          blankLine: 0,
          question: "Fill in the blank for an arrow function:",
          answers: [":", "->", "=>", ">>"],
          correct: 2,
          explanation: '=> is the arrow function syntax in JavaScript'
        },
        {
          code: 'async function fetchData(url) {\n    const response = _____ fetch(url);\n    return response.json();\n}',
          blankLine: 1,
          question: "Fill in the blank to wait for the promise:",
          answers: ["wait", "await", "async", "then"],
          correct: 1,
          explanation: '"await" pauses execution until the promise resolves'
        },
        {
          code: 'const arr = [1, 2, 3];\nconst copy = [_____arr];\nconsole.log(copy); // [1, 2, 3]',
          blankLine: 1,
          question: "Fill in the blank to spread the array:",
          answers: ["...", "**", "@@", "<<"],
          correct: 0,
          explanation: '... (spread operator) copies all elements into the new array'
        },
      ],
      advanced: [
        {
          code: 'function debounce(fn, delay) {\n    let timer;\n    return function(...args) {\n        clearTimeout(timer);\n        timer = _____(()=> fn(...args), delay);\n    };\n}',
          blankLine: 4,
          question: "Fill in the blank for the timer function:",
          answers: ["setInterval", "setTimeout", "requestAnimationFrame", "delay"],
          correct: 1,
          explanation: 'setTimeout runs the function once after the delay, implementing debounce'
        },
        {
          code: 'class Stack {\n    #items = [];\n    push(item) { this.#items.push(item); }\n    pop() { return this.#items._____(); }\n    get size() { return this.#items.length; }\n}',
          blankLine: 3,
          question: "Fill in the blank for the stack pop operation:",
          answers: ["shift", "pop", "remove", "delete"],
          correct: 1,
          explanation: 'pop() removes and returns the last element (LIFO behavior for a stack)'
        },
        {
          code: 'const proxy = new _____(target, {\n    get(obj, prop) {\n        return prop in obj ? obj[prop] : "Not found";\n    }\n});',
          blankLine: 0,
          question: "Fill in the blank to create a proxy:",
          answers: ["Handler", "Proxy", "Reflect", "Object"],
          correct: 1,
          explanation: 'new Proxy(target, handler) creates a proxy that intercepts operations'
        },
      ],
    },
  },
};

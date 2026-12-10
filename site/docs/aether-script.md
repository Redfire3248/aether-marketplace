# Aether Script

Aether Script is Aether's own language. It reads like Python and is made for two things:

- **Programs**: a `.aes` file you run on its own with **F5**. Its lines run from top to bottom, `print()` writes to
  the Output, and `Window()` opens windows of your own.
- **Game scripts**: a `.aes` file attached to a node in a scene. It has `on` blocks (`on update(dt):`) that the
  game engine calls. See [Scripting your game](game-scripts.md).

Aether tells them apart by what is in the file: lines at the top that do something make a program; `on` blocks
with only `var`, `const` and `func` around them make a game script.

This page teaches the whole language, from the first line to windows and packages, and ends with a reference of
everything in it. Every example here runs as it is. In Aether, the command **Aether Script Guide** opens the same
guide.

## Contents

1. [Your first program](#your-first-program)
2. [Where to run it](#where-to-run-it)
3. [Values and names](#values-and-names)
4. [Text](#text)
5. [f-strings and formats](#f-strings-and-formats)
6. [Numbers and math](#numbers-and-math)
7. [Random](#random)
8. [Lists](#lists)
9. [Dictionaries](#dictionaries)
10. [Tuples and unpacking](#tuples-and-unpacking)
11. [Sets](#sets)
12. [Working with lists](#working-with-lists)
13. [Slices](#slices)
14. [If, else and match](#if-else-and-match)
15. [Loops](#loops)
16. [Funcs](#funcs)
17. [Lambdas and list building](#lambdas-and-list-building)
18. [Classes](#classes)
19. [Errors](#errors)
20. [Time](#time)
21. [Files](#files)
22. [JSON](#json)
23. [Windows](#windows)
24. [Drawing on a canvas](#drawing-on-a-canvas)
25. [Packages and your own files](#packages-and-your-own-files)
26. [Game scripts](#game-scripts)
27. [Coming from Python](#coming-from-python)
28. [When something goes wrong](#when-something-goes-wrong)
29. [Reference](#reference)

## Your first program

Make a file called `hello.aes`, write this in it, and press **F5**:

```aes
name = "Aether"
print("Hello,", name)
print("2 + 3 is", 2 + 3)
```

`print` writes its values on one line, with spaces between them. Lines that start with `#` are notes for people;
Aether skips them.

Blocks are made by indenting, as in Python: a line that ends with `:` starts a block, and the lines under it are
indented more (two or four spaces, the same all through the block).

```aes
for i in range(3):
  if i == 1:
    print("one")
  else:
    print(i)
print("done")
```

## Where to run it

| Where | How |
| --- | --- |
| **Aether** | Open a `.aes` file and press **F5** (or **Run**). `print` writes in the Output; windows open on their own |
| **A new program** | The command **New Aether Script Program...** starts from an example (Hello window, Bouncing balls, Neural network graph). It is saved in the open folder (or Documents\Aether Scripts), opened and run |
| **The `aes` command** | `aes run hello.aes` in any terminal, without Aether |
| **The Aether Script runner** | Double-click a `.aes` file. Its windows are real windows of their own |
| **VS Code** | The **Aether Script** extension |

### The aes command

`aes` runs Aether Script on any computer with [Node.js](https://nodejs.org) 18 or newer.

| Command | What it does |
| --- | --- |
| `aes run game.aes` | Runs it. A program that only prints runs in the terminal; one with windows opens them |
| `aes run game.aes --in-browser` | Its windows open inside a browser tab instead |
| `aes check game.aes` | Only looks for mistakes |
| `aes page game.aes [folder]` | Makes a web page of it (`index.html`) that runs anywhere |
| `aes version` | Which Aether Script it is |

On Windows, put `aes.js` and `aes.cmd` in a folder that is on your PATH (or run `node aes.js run game.aes`).
Mistakes show as `game.aes:12: what is wrong`, which most terminals and editors turn into a link to the line.

### The Aether Script runner

The runner is Aether Script's own window system: a small app (about 3 MB) that draws every window itself, with no
browser. With it:

- **Live reload**: save the program and its windows update where they are. A mistake in what you saved shows in
  the window, and the program keeps running until you fix it. **F5** or **Ctrl+R** starts it again.
- **F3** shows the frame rate; animation runs at your screen's own rate (60, 144 frames a second...).
- **F12** saves a picture of the window next to the program and copies it.
- **Tab** moves between the parts of a window.
- Double-click a `.aes` file to run it, or drop one on a window.

### VS Code

The **Aether Script** extension gives `.aes` files colours, underlines mistakes as you type, and adds snippets
(`func`, `class`, `for`, `window`, `canvas`). **F5** or the play button runs the program, **Shift+F5** stops it.
**Settings > Aether Script > Windows** picks where windows open.

## Values and names

A name gets a value with `=`. Names are made of letters, numbers and `_`, and start with a letter.

```aes
score = 10            # a whole number
speed = 2.5           # a number with a point
title = "Space Dash"  # text, in "double" or 'single' quotes
ready = True          # True or False (true and false work too)
nothing = None        # no value (none works too)
score += 5            # the same as score = score + 5 (also -=, *=, /=, //=, %=, **=)
print(score, speed, title, ready, nothing)
```

`const` gives a name a value that never changes. Every func sees it.

```aes
const MAX_LIVES = 3
const COLOURS = {"red": "#f44", "blue": "#48f"}
print(MAX_LIVES, COLOURS["blue"])
```

Change a value into another kind with `int`, `float`, `str` and `bool`:

```aes
print(int("42") + 1, float("2.5") * 2, str(7) + "!", bool(0))
print(int(3.9), int(-3.9), str([1, 2, 3]), str(None))
```

Type hints, as in Python, are fine. Aether skips them:

```aes
level: int = 1
def area(width: float, height: float = 2.0) -> float:
  return width * height
print(level, area(3))
```

`type(x)` says what kind of value something is, and `isinstance` asks:

```aes
print(type(3) == int, type(2.5) == float, type("hi") == str, type([1]) == list)
print(isinstance(3, int), isinstance(2.5, (int, float)))
```

### True and false

`False`, `None`, `0`, `""` (empty text), `[]` and `{}` count as false in an `if`; everything else counts as true.
`or` gives the first true value, and `and` the first false one, which is handy for defaults:

```aes
name = ""
print(name or "Player", 0 or 5, 3 and 4, not [])
```

## Text

Text is joined with `+`, repeated with `*`, and measured with `len`.

```aes
word = "hello"
print(word + " world", word * 2, len(word), word[0], word[-1])
print("ell" in word, "z" not in word)
```

Text has these methods:

| Method | What it gives |
| --- | --- |
| `t.split()` / `t.split(",")` | A list of the parts (with no argument: split at spaces) |
| `sep.join(items)` | The items glued together with `sep` between them |
| `t.replace(old, new)` | Every `old` changed to `new` |
| `t.strip()`, `t.lstrip()`, `t.rstrip()` | Without the spaces (or the letters you give) at the ends |
| `t.startswith(a)`, `t.endswith(a)` | True or False |
| `t.find(a)`, `t.rfind(a)` | Where `a` starts (from the left, or the right), or -1 when it is not there |
| `t.index(a)`, `t.rindex(a)` | Where `a` starts (an error when it is not there) |
| `t.count(a)` | How many times `a` is in it |
| `t.upper()`, `t.lower()`, `t.title()`, `t.capitalize()`, `t.swapcase()` | In other capitals |
| `t.isdigit()`, `t.isalpha()`, `t.isalnum()`, `t.isspace()`, `t.isupper()`, `t.islower()` | True or False |
| `t.zfill(n)`, `t.center(n)`, `t.ljust(n)`, `t.rjust(n)` | Padded to `n` letters |
| `t.splitlines()` | A list of the lines |
| `t.partition(sep)`, `t.rpartition(sep)` | Three parts: before, `sep`, after |
| `t.removeprefix(a)`, `t.removesuffix(a)` | Without that start or end |
| `t.format(...)` | `{}` filled in (see below) |

```aes
line = "  apples, pears ,plums  "
fruit = [f.strip() for f in line.split(",")]
print(fruit)
print(" + ".join(fruit))
print("a-b-c".split("-", 1))
print("banana".replace("a", "o"), "xxhixx".strip("x"))
print("photo.png".endswith(".png"), "Hello".startswith("He"))
print("hello".find("l"), "hello".find("z"), "banana".count("a"))
print("aether script".title(), "SHOUT".lower(), "7".zfill(3))
```

```aes
print("{} has {} coins".format("Ann", 5), "{name} is {age}".format(name="Bo", age=9))
print("one\ntwo".splitlines(), "key=value".partition("="), "photo.png".removesuffix(".png"))
print(chr(65), ord("A"), "%s scored %d (%.1f%%)" % ("Kai", 42, 99.5))
```

`chr(65)` is `"A"` and `ord("A")` is `65`. `"text %s" % value` (or `% (a, b)` for more) fills in `%s` (text), `%d`
(a whole number) and `%.2f` (a number with 2 decimals), like Python's older way.

Special letters in text: `\n` a new line, `\t` a tab, `\"` and `\'` quotes, `\\` a backslash.

## f-strings and formats

Put `f` before the quotes and `{name}` inside: the value goes in its place. After a `:` comes a format.

```aes
name = "Ada"
price = 3.14159
print(f"Hello {name}, you have {2 + 3} new messages")
print(f"{price:.2f}")      # 2 decimals: 3.14
print(f"[{name:>8}]")      # right, 8 wide: [     Ada]
print(f"[{name:<8}]")      # left, 8 wide
print(f"[{name:^8}]")      # in the middle, 8 wide
print(f"[{name:*^9}]")     # with * around it
print(f"{7:03d}")          # 007
print(f"{0.256:.1%}")      # 25.6%
print(f"{1234567:,}")      # 1,234,567
print(f"{255:x} {5:b}")    # ff 101
print(f"{{name}}")         # {{ and }} are the brackets themselves
```

The format is `[fill][align][sign][0][width][,][.decimals][type]`:

| Part | Means |
| --- | --- |
| align | `<` left, `>` right, `^` middle |
| sign | `+` shows a + on numbers above 0 |
| `0` and width | Pads numbers with zeros to that width |
| `,` | A comma between thousands |
| `.decimals` | How many numbers after the point |
| type | `f` decimals, `d` whole, `%` per cent, `e` with an exponent, `x` hex, `o` octal, `b` binary |

`format(3.14159, ".2f")` does the same as a func.

## Numbers and math

| Operator | Does | Example |
| --- | --- | --- |
| `+ - * /` | Add, take away, times, divide | `7 / 2` is `3.5` |
| `//` | Divide and round down | `7 // 2` is `3`, `-7 // 2` is `-4` |
| `%` | What is left over | `7 % 2` is `1`, `-7 % 3` is `2` |
| `**` | To the power | `2 ** 10` is `1024` |
| `& | ^ ~ << >>` | Bit operators | `5 & 3` is `1`, `1 << 4` is `16` |

```aes
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 // 2, 7 % 2, 2 ** 10, divmod(17, 5))
print(abs(-4), round(2.567, 1), round(2.5), min(3, 8), max(3, 8))
print(pi, sqrt(16), floor(2.7), ceil(2.1))
print(sin(pi / 2), cos(0), tan(0), atan2(1, 1))
print(degrees(pi), radians(180))
print(pow(2, 8), hypot(3, 4), exp(1))
print(log10(1000), log2(8), math.log(100, 10))
print(clamp(15, 0, 10), clamp(-3, 0, 10), lerp(0, 100, 0.25), sign(-5))
```

Comparisons can go in a row, as in Python: `0 <= x < 10` is `0 <= x and x < 10`. There are also `hex`, `bin` and
`oct`.

```aes
x = 5
print(0 <= x < 10, 1 < x < 3, 5 & 3, 5 | 3, 1 << 4, hex(255), bin(5))
```

`clamp(value, low, high)` keeps a value between two others; `lerp(a, b, t)` is the point `t` of the way from `a`
to `b` (0 is `a`, 1 is `b`); `sign(x)` is -1, 0 or 1. Everything is also under `math.`: `math.sqrt`, `math.pi`,
`math.e`, `math.tau`, `math.inf`, `math.log(x, base)` and the rest. (`log()` on its own writes a line, like
`print`.)

> `round(2.5)` is `3` in Aether (Python gives `2`). Angles in `sin`, `cos` and `atan2` are in radians; `degrees`
> and `radians` change between them.

## Random

```aes
print(random())          # a number from 0 to 1
print(random(10))        # from 0 to 10
print(random(5, 10))     # from 5 to 10
print(uniform(5, 10))    # the same
print(randint(1, 6))     # a whole number from 1 to 6
print(choice(["rock", "paper", "scissors"]))
cards = [1, 2, 3, 4, 5]
shuffle(cards)           # mixes the list up
print(cards)
print(sample(cards, 2))  # 2 different ones
```

A dice game:

```aes
rolls = [randint(1, 6) for i in range(5)]
print("You rolled", rolls)
if len(set(rolls)) == 1:
  print("Five of a kind!")
elif 6 in rolls:
  print("At least one six")
print("Total:", sum(rolls))
```

## Lists

A list holds values in order, in `[ ]`. The first is number 0; -1 is the last.

```aes
items = ["sword", "shield"]
items.append("potion")       # add at the end
items.insert(0, "map")       # add at a place
items.extend(["key", "gem"]) # add many
print(items, len(items), items[0], items[-1])
items.remove("shield")       # take the first "shield" out
last = items.pop()           # take the last out and give it back
first = items.pop(0)         # or the one at a place
print(last, first, items)
print(items.index("potion"), items.count("key"), "key" in items)
nums = [5, 3, 9, 1]
nums.sort()                  # sorts the list itself
print(nums)
nums.sort(reverse=True)
print(nums)
nums.reverse()
print(nums, nums.copy())
nums.clear()
print(nums)
```

`+` joins lists and `*` repeats them (text too). `+=` adds to the list itself. `del` takes an item out by its place.

```aes
row = [0] * 3
grid = [1, 2] + [3, 4]
print(row, grid, "-" * 10, [1, 2] == [1, 2])
grid += [5]
del grid[0]
print(grid, grid[-1])
print([*row, *grid])   # * puts in all the items of a list
```

A list of lists is a grid. `board[row][col]` reaches one square:

```aes
board = [[0] * 3 for r in range(3)]
board[1][2] = 5
for row in board:
  print(" ".join(str(n) for n in row))
```

> Make a grid with `[[0] * 3 for r in range(3)]`, not `[[0] * 3] * 3`: the second makes three copies of the same
> row, so changing one changes all.

## Dictionaries

A dictionary holds values under names (keys), in `{ }`.

```aes
player = {"name": "Kai", "level": 3}
player["coins"] = 10
print(player["name"], player.get("level"), player.get("gems", 0))
print("coins" in player, len(player))
print(player.keys(), player.values(), player.items())
player.update({"level": 4, "hat": "red"})
hat = player.pop("hat")
print(hat, player)
print(player.setdefault("lives", 3), player["lives"])
for key, value in player.items():
  print(key, "=", value)
```

`d.get(key, default)` gives the default (or None) instead of an error when the key is not there. `del d["key"]`
takes a key out. `d.popitem()` takes out the last one. `dict(a=1, b=2)` and `dict(pairs)` make one too.

Counting things is a job for a dictionary:

```aes
text = "the cat and the hat and the bat"
counts = {}
for word in text.split():
  counts[word] = counts.get(word, 0) + 1
for word in sorted(counts, key=lambda w: counts[w], reverse=True):
  print(word, counts[word])
```

## Tuples and unpacking

A tuple is values in `( )`, split by commas. In Aether a tuple is a list. A comma on the left of `=` takes the
values apart, one for each name; `*` in front of a name takes the rest.

```aes
point = (3, 4)
x, y = point
a, b = 1, 2
a, b = b, a                  # swap
first, *rest = [1, 2, 3, 4]
print(x, y, a, b, first, rest)

func min_max(numbers):
  return min(numbers), max(numbers)   # two values back, as a tuple

low, high = min_max([4, 8, 1])
print(low, high)
for name, age in [("Ana", 31), ("Bo", 25)]:
  print(name, age)
```

## Sets

A set holds each value once, in `{ }`. `set()` is an empty one (`{}` is an empty dictionary).

```aes
seen = {"red", "blue"}
seen.add("red")              # already there: no change
seen.add("green")
print(len(seen), "blue" in seen)
a = {1, 2, 3}
b = {2, 3, 4}
print(sorted(a.union(b)), sorted(a.intersection(b)), sorted(a.difference(b)), a == {3, 2, 1})
print(sorted(set([1, 1, 2])), sorted({n % 3 for n in range(10)}))
print(sorted(a.symmetric_difference(b)), {1}.issubset(a), a.issuperset({1, 2}), a.isdisjoint({9}))
seen.discard("pink")         # no error when it is not there
```

Sets join with methods (`union`, `intersection`, `difference`, `symmetric_difference`), not `|` and `&`. `len(set(things))`
counts the different values in a list.

## Working with lists

```aes
nums = [5, 3, 9, 1]
words = ["pear", "fig", "banana"]
print(sorted(nums), sorted(nums, reverse=True), sorted(words, key=len))
print(min(nums), max(nums), min(words, key=len), max([], default=0))
print(sum(nums), len(nums), list(reversed(nums)))
for i, word in enumerate(words):
  print(i, word)
for i, word in enumerate(words, 1):
  print(i, word)
for word, n in zip(words, [1, 2, 3]):
  print(word, n)
print(map(lambda n: n * 10, nums))
print(filter(lambda n: n > 2, nums))
print(any([n > 8 for n in nums]), all([n > 0 for n in nums]))
people = [{"name": "Ana", "age": 31}, {"name": "Bo", "age": 25}]
youngest = min(people, key=lambda p: p["age"])
print(youngest["name"], [p["name"] for p in sorted(people, key=lambda p: p["age"], reverse=True)])
```

`key=` is a func that gives what to compare; `reverse=True` turns the order around. `sorted` gives a new list;
`list.sort()` sorts the list itself. `list("abc")` and `list(range(5))` make lists from other things.

## Slices

`things[start:stop]` is a part of a list or text: from `start`, up to (not with) `stop`. Leave one out for "from
the start" or "to the end". A third number is the step.

```aes
nums = [0, 1, 2, 3, 4, 5, 6, 7]
print(nums[2:5], nums[:3], nums[5:], nums[-2:])
print(nums[::2])     # every second one: [0, 2, 4, 6]
print(nums[1::2])    # [1, 3, 5, 7]
print(nums[::-1])    # backwards
print("abcdef"[1:5:2], "racecar"[::-1])
```

## If, else and match

```aes
score = 72
if score >= 90:
  print("A")
elif score >= 70:
  print("B")
else:
  print("C")
if score > 50 and not (score > 100):
  print("passed")
label = "big" if score > 50 else "small"
print(label)
```

`else if` works the same as `elif`. Compare with `==`, `!=`, `<`, `<=`, `>`, `>=`, `in`, `not in`, `is` and `is not`;
join with `and`, `or` and `not`. `x is None` asks whether a value is None.

> Put a comparison after `not` in brackets: `not (score > 100)`.

`match` picks the first `case` that fits; `|` is "or", `_` is anything, and `if` adds a test:

```aes
for n in [1, 5, 12]:
  match n:
    case 1 | 2:
      print("small")
    case _ if n > 10:
      print("big")
    case _:
      print("middle")
```

A case can also be a list or a dictionary to compare with:

```aes
match [0, 0]:
  case [0, 0]:
    print("in the middle")
  case _:
    print("somewhere else")

command = {"kind": "coin"}
match command:
  case {"kind": "coin"}:
    print("a coin")
  case _:
    print("something else")
```

## Loops

```aes
for i in range(3):
  print("i is", i)
for n in range(10, 0, -3):   # from 10, down by 3
  print(n)
for letter in "abc":
  print(letter)
count = 0
while count < 3:
  count += 1
repeat 2:
  print("twice")
for n in range(10):
  if n == 2:
    continue                 # skip the rest, go on with the next n
  if n == 4:
    break                    # stop the loop
  print(n)
```

| Loop | Does |
| --- | --- |
| `for x in things:` | Once for each item of a list, text, dictionary (its keys), set or range |
| `for i in range(n):` | `n` times, with `i` from 0 to `n - 1`. `range(a, b)` from `a` up to `b`; `range(a, b, step)` |
| `while test:` | Again and again, while the test is true |
| `repeat n:` | `n` times (Aether's own) |
| `break` | Stops the loop |
| `continue` | Goes on with the next turn |
| `pass` | Does nothing (a block that is empty for now) |

`for a, b in things` takes each item apart: pairs from `enumerate`, `zip` and `items()`, a dictionary's keys and
values, and a list's number and item. It works for more names too: `for name, age, town in people:`.
`for i in range(...)` counts without making a list first, so a loop of a million is quick.

A guessing game:

```aes
secret = randint(1, 100)
guesses = [50, 25, 37, 43, 40]
for g in guesses:
  if g == secret:
    print(g, "is right!")
    break
  print(g, "is too", "low" if g < secret else "high")
```

## Funcs

`func` (or `def`) makes your own func. `return` gives a value back.

```aes
func greet(name, greeting="Hello"):
  return f"{greeting}, {name}!"

print(greet("Mia"))
print(greet("Mia", "Hi"))
print(greet(greeting="Hey", name="Leo"))   # name=value works for every func

func total(*numbers):
  return sum(numbers)

print(total(1, 2, 3), total(*[4, 5]))
```

- A value after `=` is the default, used when the call leaves it out.
- `*numbers` takes any number of values, as a list. `*list` in a call spreads a list out.
- A func with no `return` gives back `None`.
- A func can call itself:

```aes
func factorial(n):
  return 1 if n <= 1 else n * factorial(n - 1)
print(factorial(10))
```

Names given a value at the top of a program are the program's own: every func sees them and can change them.

```aes
lives = 3
func lose_one():
  lives -= 1
lose_one()
print(lives)
```

`global name` is allowed (as in Python), and also makes a name the program's own from inside a func.

A func can have funcs inside it. They see the names around them; `nonlocal name` lets one change a name of the
func around it.

```aes
func make_counter():
  count = 0
  func bump():
    nonlocal count
    count += 1
    return count
  return bump

counter = make_counter()
counter()
print(counter())
```

Funcs are values: you can keep them in a name or a list, and give them to other funcs (like `key=` and `every`).

## Lambdas and list building

A `lambda` is a small func in one line. `[... for ... in ...]` builds a list, `{k: v for ...}` a dictionary and
`{v for ...}` a set.

```aes
double = lambda n: n * 2
print(double(4))
squares = [n * n for n in range(6)]
evens = [n for n in range(10) if n % 2 == 0]
lengths = {w: len(w) for w in ["a", "bb", "ccc"]}
print(squares, evens, lengths)
print(" ".join(str(n) for n in squares))
```

## Classes

A class is a kind of thing. `init` (or `__init__`) runs when one is made; `self` is the one at hand.

```aes
class Pet:
  sound = "..."
  func init(self, name):
    self.name = name
  func speak(self):
    return f"{self.name} says {self.sound}"

class Dog(Pet):
  sound = "woof"

rex = Dog("Rex")
print(rex.speak(), isinstance(rex, Pet))
```

- `class Dog(Pet):` makes a Dog a kind of Pet: it has all of Pet's funcs and can change some.
- `super().init(...)` calls the `init` of the class above.
- `__str__` says how the thing looks as text, in `str()` and f-strings.
- `__eq__` says when two are equal for `==`.

```aes
class Shape:
  func init(self, name):
    self.name = name
  func area(self):
    return 0
  func __str__(self):
    return f"{self.name} ({self.area()})"

class Rect(Shape):
  func init(self, w, h):
    super().init("rect")
    self.w = w
    self.h = h
  func area(self):
    return self.w * self.h

class Point:
  func init(self, x, y):
    self.x = x
    self.y = y
  func __eq__(self, other):
    return self.x == other.x and self.y == other.y

r = Rect(3, 4)
print(f"{r}", r.area(), isinstance(r, Shape))
print(Point(1, 2) == Point(1, 2), Point(1, 2) == Point(2, 1))
shapes = [Rect(1, 2), Rect(5, 5)]
print([s.area() for s in shapes], max(shapes, key=lambda s: s.area()).w)
```

`hasattr(thing, "name")`, `getattr(thing, "name", default)` and `setattr(thing, "name", value)` reach a value by
its name as text.

> `print(thing)` shows a class's values; use `print(f"{thing}")` or `print(str(thing))` to show it with `__str__`.

## Errors

`try` runs its block; when something goes wrong, `except` runs instead. `raise` makes your own error. `finally`
runs either way.

```aes
func half(n):
  if n % 2:
    raise "odd numbers do not halve evenly"
  return n / 2

try:
  print(half(8))
  print(half(7))
except e:
  print("problem:", e)
finally:
  print("done")
```

The Python way works too: `except ValueError as e:` and `except Exception as e:` catch every error, and a bare
`except:` does too.

```aes
try:
  n = int("abc")
except ValueError as e:
  print("bad:", e)
```

`assert` checks that something is true, and stops with an error (and your message) when it is not.

```aes
func average(numbers):
  assert len(numbers) > 0, "average needs at least one number"
  return sum(numbers) / len(numbers)

print(average([2, 4]))
```

> Reading past the end of a list gives `None`, not an error: check with `if i < len(things):`.

## Time

`now()` is the time in seconds since 1970; `date()` gives today in pieces; `timer()` is a stopwatch.

```aes
d = date()
print(d["year"], d["month"], d["day"], d["weekday"], d["text"])
t = timer()
total = 0
for i in range(100000):
  total += i
print(f"that took {t.elapsed():.3f} seconds")
t.reset()
print(now() > 0, time())    # time(): seconds since the program started
```

`sleep(seconds)` waits. The windows of your program keep working while it waits.

```aes
for n in [3, 2, 1]:
  print(n)
  sleep(1)
print("Go!")
```

`every(seconds, func)` calls a func again and again, and `after(seconds, func)` once, later. Both give back
something with `stop()`. `stop()` on its own ends the program; `clear()` empties the Output.

```aes
ticks = 0
func tick():
  ticks += 1
  print("tick", ticks)
  if ticks == 3:
    clock.stop()
clock = every(0.5, tick)
func later():
  print("a second later")
after(1, later)
```

A func that calls `sleep` (or `read_file`, `write_file`, `list_files`) waits too, and so does any func that calls
it. Call such funcs on lines of their own (not inside a lambda or a `[... for ...]`).

## Files

A program can read and write files. A name on its own is a file next to the program.

```aes
write_file("notes.txt", "milk\neggs\n")
text = read_file("notes.txt")
print(text.split())
print(list_files("."))      # the files next to the program (folders end with /)
```

| Func | Does |
| --- | --- |
| `read_file(path)` | The file's text |
| `write_file(path, text)` | Writes the text (a new file, or over the old one) |
| `list_files(folder)` | The names in a folder; folders end with `/` |

## JSON

`json.text(value)` turns lists and dictionaries into JSON text; `json.parse(text)` turns it back.

```aes
save = {"name": "Kai", "items": ["map", "key"], "level": 3}
text = json.text(save)
print(text)
print(json.text(save, 2))   # spread over lines, 2 spaces in
back = json.parse(text)
print(back["items"][1])
```

Files and JSON together keep things between runs:

```aes
func load_best():
  try:
    return json.parse(read_file("best.json"))["best"]
  except:
    return 0

best = load_best()
score = randint(1, 100)
print("score", score, "best", best)
if score > best:
  write_file("best.json", json.text({"best": score}))
  print("a new best!")
```

## Windows

`Window(title, width, height)` opens a window. Put things in it, top to bottom:

```aes
win = Window("Counter", 300, 200)
win.title_text("Counter")
shown = win.label("0")
count = 0
func add():
  count += 1
  shown.text = str(count)
row = win.row()
row.button("Add one", add)
row.button("Close", win.close)
name = win.input("Your name")
func named(text):
  win.title = f"Hi {text}"
name.on_enter(named)
volume = win.slider(0, 100, 50)
loud = win.checkbox("Loud", False)
```

What a window, a `row()` (side by side) and a `column()` (top to bottom) can hold:

| Part | Made with | Has |
| --- | --- | --- |
| Label | `label(text)` | `.text` |
| Big title | `title_text(text)` | `.text` |
| Button | `button(text, func)` | `.text`, `.on_click(func)` |
| Text box | `input(hint, func)` | `.value` (or `.text`), `.on_change(func)`, `.on_enter(func)`, `.focus()` |
| Slider | `slider(min, max, value, func, step)` | `.value`, `.on_change(func)` |
| Checkbox | `checkbox(text, value, func)` | `.value` (True or False), `.on_change(func)` |
| Canvas | `canvas(width, height)` | see [Drawing on a canvas](#drawing-on-a-canvas) |
| Row, column | `row()`, `column()` | the same parts again |
| Space | `space()` | a gap |

Every part also has `.show()`, `.hide()` and `.remove()`. `clear()` takes everything out of a window or row.

The window itself:

| It has | Does |
| --- | --- |
| `title`, `set_title(text)` | The title |
| `move(x, y)`, `size(w, h)` | Where it is and how big |
| `background(colour)` | The colour behind its parts |
| `on_frame(func)` | Calls `func(dt)` every frame, for animation |
| `on_key(func)` | Calls `func(name)` when a key goes down |
| `key(name)` | True while that key is held |
| `on_close(func)`, `close()`, `focus()` | When it closes, close it, bring it to the front |

Key names are in small letters: `"a"`, `"space"`, `"enter"`, `"escape"`, `"shift"`, `"arrow_left"`,
`"arrow_right"`, `"arrow_up"`, `"arrow_down"`.

**Tab** moves the keyboard from part to part (Enter or Space presses a button, the arrows move a slider). Text
boxes have undo (Ctrl+Z), copy and paste, and double-click to select a word.

A small to-do list:

```aes
win = Window("To do", 320, 360)
win.title_text("To do")
entry = win.input("Something to do")
items = win.column()
func add(text):
  if text.strip():
    row = items.row()
    row.checkbox(text, False)
    row.button("x", row.remove)
    entry.value = ""
entry.on_enter(add)
win.button("Clear all", items.clear)
```

## Drawing on a canvas

`win.canvas(width, height)` gives a canvas to draw on. With no size, it fills the window and follows its size.

| Command | Draws |
| --- | --- |
| `g.clear(colour)` | Fills it all (no colour: makes it clear) |
| `g.rect(x, y, w, h, colour)` | A filled box |
| `g.circle(x, y, r, colour)` | A filled circle |
| `g.line(x1, y1, x2, y2, colour, width)` | A line |
| `g.text(text, x, y, colour, size)` | Words, with the top left at x, y |
| `g.fill_rect`, `g.fill_style`, `g.begin_path`, `g.arc`, `g.fill`, `g.stroke`, `g.font`, `g.fill_text`... | Every drawing command of a web canvas, in snake_case |

And what it knows:

| It has | Is |
| --- | --- |
| `g.width`, `g.height` | Its size |
| `g.mouse_x`, `g.mouse_y`, `g.mouse_down` | Where the mouse is, and whether it is pressed |
| `g.on_click(func)` | Calls `func(x, y)` on a click |
| `g.on_move(func)` | Calls `func(x, y)` when the mouse moves |
| `g.on_resize(func)` | Calls `func` when its size changes |

A ball that crosses the window:

```aes
win = Window("Ball", 400, 300)
g = win.canvas()
x = 50
func frame(dt):
  x = (x + 120 * dt) % g.width
  g.clear("#101420")
  g.circle(x, g.height / 2, 20, "#5cf")
win.on_frame(frame)
```

A small game you move with the arrows, and a paint pad:

```aes
win = Window("Dodge", 400, 300)
g = win.canvas()
px = 200
rocks = []
score = 0
func frame(dt):
  if win.key("arrow_left"):
    px -= 260 * dt
  if win.key("arrow_right"):
    px += 260 * dt
  px = clamp(px, 10, g.width - 10)
  if random() < 0.05:
    rocks.append([random(g.width), -10])
  g.clear("#0d1020")
  for r in rocks:
    r[1] += 180 * dt
    g.circle(r[0], r[1], 8, "#f85")
    if distance(r[0], r[1], px, g.height - 20) < 18:
      win.title = f"Hit! Score {score}"
      rocks.clear()
      break
  score += 1
  g.rect(px - 10, g.height - 30, 20, 20, "#5cf")
  g.text(f"Score {score}", 10, 10, "#fff", 16)
win.on_frame(frame)

func distance(x1, y1, x2, y2):
  return hypot(x2 - x1, y2 - y1)
```

```aes
win = Window("Paint", 400, 300)
g = win.canvas()
g.clear("#ffffff")
func moved(x, y):
  if g.mouse_down:
    g.circle(x, y, 4, "#2255ee")
g.on_move(moved)
```

## Packages and your own files

`Package Aether.Name` (or `import Aether.Name`) at the top brings in more:

| Package | What it gives |
| --- | --- |
| `Aether.Executable` | Makes your program into an app: `Aether.Executable.Compile()` a Windows app (.exe), `Apk()` an Android app, `Both()` both. Give them a file and options: `{"name": "My App", "icon": "icon.png", "orientation": "portrait"}` |
| `Aether.NeuralGraph` | Neural networks you can see learn: `NeuralGraph([2, 4, 1], options)`, then `net.train(data, epochs, func)`, `net.predict(inputs)` |
| `Aether.Window` | Windows (always there, no Package line needed) |

```aes
Package Aether.NeuralGraph
net = NeuralGraph([2, 3, 1], {"title": "OR"})
data = [[[0, 0], [0]], [[0, 1], [1]], [[1, 0], [1]], [[1, 1], [1]]]
func done(loss):
  print("learned, loss", round(loss, 4))
net.train(data, 500, done)
```

`import mylib` brings in `mylib.aes` from the same folder: its names are then `mylib.name`.

```aes
# mylib.aes
func shout(text):
  return text.upper() + "!"
```

```aes
# main.aes, in the same folder
import mylib
print(mylib.shout("hello"))
```

## Game scripts

A game script is attached to a node in a scene (its **class**). It has `var`s (they show in Properties), `on`
blocks the engine calls, and funcs of its own. The node's own values need no `me.`: `x`, `y`, `vx`, `vy`,
`scale`, `rotation`, `visible`, `tag`, `anim`, `flip_x`, `on_floor`...

```aes
var speed = 240
var jump = 620
var gravity = 1500

on ready:
  say("Go!")

on update(dt):
  vx = axis("left", "right") * speed
  vy += gravity * dt
  if pressed("jump") and on_floor:
    vy = -jump
  hit = move(vx * dt, vy * dt)
  if hit.bottom or hit.top:
    vy = 0

on collide(other):
  if other.tag == "coin":
    other.destroy()
    game.score += 1
    say(f"Coins: {game.score}")
```

| Part | What it is |
| --- | --- |
| `var name = value` | A value of the node, shown in Properties |
| `on ready:` | Once, when the scene starts |
| `on update(dt):` | Every frame; `dt` is the seconds since the last one |
| `on collide(other):` (or `on touch`) | Every frame it overlaps another node |
| `on event(name, data, sender):` | When a script sends an event with `emit` |
| `on draw(g, view):` | Draws over the game |

A game script has the game's own words too: `key`, `pressed`, `released`, `axis`, `say`, `log`, `emit`,
`sound`, `music`, `find`, `find_all`, `spawn`, `destroy`, `burst`, `move`, `every`, `after`, `touching`,
`distance_to`, `win`, `lose`, `restart`, `goto`, and `game` with the whole engine. Every text, math, list,
dictionary, JSON and time helper on this page works in game scripts as well; `sleep` and the files are for
programs (in a game, use `after(seconds, func)`).

The [Scripting your game](game-scripts.md) guide has all of it: the game loop, input, `move()`, the `game`
words, the starter scripts line by line, and recipes for double jumps, enemies, doors, saving and more.

### Editor tools

A file that starts with `tool Name` is an editor tool: a button in the scene editor that builds things.

```aes
tool Coin row

on run(editor):
  for i in range(10):
    editor.add({"name": f"Coin {i + 1}", "type": "sprite", "sprite": "assets/coin.apx",
                "x": 100 + i * 48, "y": 200, "scale": 3, "tag": "coin", "script": "scripts/coin.aes"})
  editor.log("Added a row of coins")
```

## Coming from Python

Most Python works as it is. The differences:

| Python | Aether Script |
| --- | --- |
| `def` | `func` (`def` works too) |
| `True`, `False`, `None` | The same, or `true`, `false`, `none` |
| `elif` | The same, or `else if` |
| `__init__` | The same, or `init` |
| `for i in range(n)` to repeat | `repeat n:` works too |
| `json.dumps`, `json.loads` | `json.text`, `json.parse` |
| `time.time()`, `time.sleep()` | `now()`, `sleep()` |
| `random.randint(...)` | `randint(...)` (no import) |
| `math.sqrt(...)` | `sqrt(...)` or `math.sqrt(...)` (no import) |
| `open(path).read()` | `read_file(path)` |
| `a | b` on sets | `a.union(b)` |
| A tuple | A list (it prints with `[ ]`) |
| `round(2.5)` is 2 | `round(2.5)` is 3 |
| Past the end of a list: an error | `None` |

### Not in Aether Script yet

- `with`, `yield` (generators), decorators (`@`), and `**kwargs`.
- `case n if ...` (a name that catches the value): use `case _ if value ...`.
- Taking apart inside a for: `for i, (a, b) in ...`. Use `for a, b in ...`, or take the pair apart on the next
  line.
- A list built with two `for`s in one `[ ]`: use two loops.
- `{x!r}` in f-strings: use `{repr(x)}`.
- `import` of Python's own modules (`os`, `sys`, `re`): the helpers on this page do their jobs.

## When something goes wrong

Aether names the line and says what to do, both when it reads your program and while it runs. Click an error in
the Output to go to its line.

| You see | What to do |
| --- | --- |
| `line 4: there is no "scroe" here` | Give it a value first, or check the spelling |
| `line 9: this is none, so it has no "name"` | The value before the dot is None: check it was given one |
| `line 3: remove: 7 is not in the list` | Check with `if 7 in items:` first |
| `line 2: int: "abc" is not a number` | Check the text before turning it into a number |
| `line 6: sleep() waits, so it can not be used inside a lambda` | Call it on a line of its own |
| `line 5: the line after ":" must be indented more` | Indent the block under `if`, `for`, `func`... |
| `line 7: a func calls itself again and again without end` | Give the func a case where it stops |
| `line 1: for needs a ':' at the end` | Add the `:`, or the line has something Aether does not know |
| `Aether Script doesn't know "@"` | That part of Python is not in Aether Script (see above) |

> `print` is the quickest way to see what a program is doing: print a value before the line that goes wrong.

## Reference

### Words of the language

| Word | Use |
| --- | --- |
| `if`, `elif`, `else if`, `else` | Choose |
| `match`, `case` | Choose by value |
| `for ... in`, `while`, `repeat` | Loops |
| `break`, `continue`, `pass` | Inside loops and blocks |
| `func`, `def`, `return`, `lambda` | Funcs |
| `class`, `self`, `super()` | Classes |
| `try`, `except`, `finally`, `raise`, `assert` | Errors |
| `and`, `or`, `not`, `in`, `is` | Tests |
| `const`, `global`, `nonlocal`, `del` | Names |
| `import`, `Package` | Other files and packages |
| `var`, `on`, `me` | Game scripts |
| `tool` | Editor tools |

### Everything at a glance

- **Text:** `split`, `join`, `replace`, `strip`, `lstrip`, `rstrip`, `startswith`, `endswith`, `find`, `index`,
  `count`, `upper`, `lower`, `title`, `capitalize`, `isdigit`, `isalpha`, `isspace`, `zfill`, `center`, `ljust`,
  `rjust`, `format`, `splitlines`, `partition`, `rpartition`, `removeprefix`, `removesuffix`, `rfind`, `rindex`,
  `isupper`, `islower`, `isalnum`, `swapcase`, f-strings with formats, `%` formats, `chr`, `ord`, `repr`.
- **Math:** `+ - * / // % **`, `& | ^ ~ << >>`, comparisons in a row, `divmod`, `hex`, `bin`, `oct`, `pi`, `abs`,
  `round`, `min`, `max`, `sqrt`, `floor`, `ceil`, `pow`, `exp`, `log10`, `log2`, `sin`, `cos`, `tan`, `asin`,
  `acos`, `atan`, `atan2`, `hypot`, `degrees`, `radians`, `clamp`, `lerp`, `sign`, and `math.` with all of them
  plus `math.log`, `math.e`, `math.tau`, `math.inf`.
- **Random:** `random`, `uniform`, `randint`, `choice`, `shuffle`, `sample`.
- **Kinds:** `int`, `float`, `str`, `bool`, `list`, `dict`, `set`, `type`, `isinstance`, `callable`, `format`.
- **Lists:** `append`, `extend`, `insert`, `remove`, `pop`, `index`, `count`, `sort`, `reverse`, `copy`, `clear`,
  slices with a step; `len`, `sum`, `sorted`, `reversed`, `enumerate`, `zip`, `map`, `filter`, `any`, `all`,
  `range`, `list`, `+`, `*`, `del`, `things[-1]`.
- **Dictionaries:** `items`, `keys`, `values`, `get`, `pop`, `popitem`, `update`, `setdefault`, `copy`, `clear`,
  `dict`, `del`.
- **Tuples:** `(a, b)`, `a, b = b, a`, `first, *rest = things`, `return a, b`.
- **Sets:** `{1, 2}`, `set()`, `add`, `remove`, `discard`, `pop`, `update`, `union`, `intersection`, `difference`,
  `symmetric_difference`, `issubset`, `issuperset`, `isdisjoint`.
- **Funcs:** default values, `name=value`, `*rest`, funcs inside funcs, `global`, `nonlocal`, type hints,
  `lambda`, `callable`, `type`, `isinstance`, `hasattr`, `getattr`, `setattr`.
- **Classes:** `init` / `__init__`, `self`, a class above in `( )`, `super()`, `__str__`, `__eq__`, values of the
  class.
- **Errors:** `try`, `except`, `except Kind as e`, `finally`, `raise`, `assert`.
- **Time:** `now`, `date`, `timer`, `time`, `sleep`, `every`, `after`, `stop`, `clear`.
- **Files:** `read_file`, `write_file`, `list_files`.
- **JSON:** `json.parse`, `json.text`.
- **Windows:** `Window`, `label`, `title_text`, `button`, `input`, `slider`, `checkbox`, `canvas`, `row`,
  `column`, `space`, `clear`, `show`, `hide`, `remove`, `title`, `move`, `size`, `background`, `on_frame`,
  `on_key`, `key`, `on_close`, `close`, `focus`.
- **Canvas:** `clear`, `rect`, `circle`, `line`, `text`, `width`, `height`, `mouse_x`, `mouse_y`, `mouse_down`,
  `on_click`, `on_move`, `on_resize`, and every web canvas command in snake_case.
- **Packages:** `Aether.Executable`, `Aether.NeuralGraph`, `Aether.Window`; `import mylib`.

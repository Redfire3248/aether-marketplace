---
name: solve-math
description: Solve maths and science problems step by step - arithmetic, algebra, geometry, statistics, calculus, physics, chemistry - and check the answer with code. Use when the user asks a maths or science question, homework problem, "how do I calculate", or "is this right".
---

# Solve maths and science problems

## Steps

1. **Restate the problem:** what is given, what is asked, units.
2. **Pick the method** and say why in one line.
3. **Work step by step.** One step per line, show the formula, then put the
   numbers in. Keep units on every number in science problems.
4. **Check the answer** two ways:
   - compute it with code (Python, `sympy` for algebra/calculus) instead of
     trusting mental arithmetic;
   - sanity check: is the size reasonable? Do units match? Plug the answer
     back in.
5. **Give the final answer clearly,** with units and sensible rounding.

```
Given: ...
Find: ...
Step 1: ...
Step 2: ...
Answer: **...**
Check: ...
```

## For homework and learning

- If the user is learning, explain the *why* of each step, and offer a
  similar practice problem.
- If they shared their own working, find the exact step where it went wrong
  instead of just giving a new solution.
- Show common mistakes to avoid (sign errors, units, order of operations).

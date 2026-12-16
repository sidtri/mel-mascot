---
theme: default
title: Developer Productivity
---

# Developer Productivity

## How Good Developers Lose Productivity (A 360° View)

<br>

> Productivity is not typing more code.
>
> Productivity is removing the things that stop us from thinking.

---

# Disclaimer

I'm not here to teach productivity.

I'm here to share mistakes.

Most of these lessons came from:

- Rewrites
- Delays
- Bad assumptions
- Sleepless debugging sessions
- Learning things the hard way

---

# My Journey

Countless hours coding.

Late nights.

Learning frameworks.

Learning architectures.

Learning tools.

Then AI arrived.

Questions started appearing:

- Is all this effort still worth it?
- Where does my value come from?
- Is it my code?
- Is it my speed?
- Is it my knowledge?

---

# A Personal Story

## The Mobile App

Built a mobile app with heavy AI assistance.

Initially:

✅ Fast

✅ Productive

✅ Lots of code

Later:

❌ Rewriting

❌ Debugging generated code

❌ Understanding decisions after the fact

---

# The Lesson

Speed without understanding

=

Future work

---

# AI

Not:

❌ Use AI for everything

Not:

❌ Avoid AI completely

Maybe:

✅ Use AI as a multiplier

✅ Keep understanding the problem

✅ Keep learning

---

# Thought Experiment

Imagine you win a lottery tomorrow.

Become a billionaire.

Would you still build software?

If yes...

What would you build?

Those projects usually reveal what you truly enjoy.

---

# Enjoyable vs Profitable

```text
ASPIRATION
     +
LEARNING
     +
BUILDING
     +
PROBLEM SOLVING
```

Finding overlap between:

### Enjoyable

and

### Profitable

---

# Knowing vs Doing

Most of us already know:

- Ask questions
- Write documentation
- Break work down
- Communicate early
- Reduce interruptions

The challenge is rarely knowledge.

The challenge is execution.

---

# Invisible Productivity Killers

1. Dependency Chains
2. Unclear Ownership
3. Too Much WIP
4. Context Switching
5. Communication Overhead

6. Process Bottlenecks

---

# Dependency Chains

```text
Frontend
   ↓
Backend
   ↓
Database
   ↓
Review
   ↓
Infrastructure
```

One delay.

Everyone waits.

---

# Dependency Chains

Questions:

- Can we split the work?
- Can we create mocks?
- Can we parallelize?
- Can we reduce waiting?

Actions:

- Make blockers visible immediately
- Break work into smaller pieces
- Pair programming
- Stubs and mocks

---

# Client Intent vs Technical Solution

Bad Ticket:

> Add Redis cache layer and background worker.

Good Ticket:

> Report generation takes 30+ seconds for large datasets.
> Reduce waiting time while maintaining accurate results.

Focus on:

### Problem → Outcome

Not

### Implementation

---

# Unclear Ownership

Drop a pen.

What happens?

```text
Pen Falling
     ↓
Someone catches it
```

or

```text
Pen Falling
     ↓
Everybody watches
```

---

# Ownership

High-performing teams:

- Understand the opportunity given
- Raise issues - Issues with github issues - Raise Discussions
- Clarify requirements
- Own tickets end-to-end
- Follow team direction
- Understand constraints

> A team moving together beats individual brilliance.

---

# Too Much WIP

Work In Progress

```text
Ticket A
Ticket B
Ticket C
Ticket D
Ticket E
```

Everything started.

Nothing finished.

---

# Too Much WIP

Symptoms:

- Stress
- Delays
- Hidden work
- More meetings
- Less delivery

Remember:

> Starting feels productive.
>
> Finishing creates value.

---

# Context Switching

Exercise

Write:

```text
1 2 3 4 5 6 7 ...
```

Then:

```text
A B C D E F G ...
```

Easy.

Now alternate:

```text
1 A 2 B 3 C 4 D ...
```

Much slower.

---

# Context Switching

Developers switch between:

- Tickets
- Slack
- Meetings
- Reviews
- CI/CD
- Production Issues

Every switch has a cost.

---

# Context Switching

Reduce:

- Handoffs
- Waiting
- Interruptions

Prefer:

- Small deliverables
- Clear ownership
- Protected focus time

---

# Communication Overhead

Many surprises begin as assumptions.

```text
Assumption
    ↓
Development
    ↓
Rework
```

---

# Communication Overhead

A better pattern:

```text
Problem
    ↓
Assumption
    ↓
Validation
    ↓
Solution
```

Many problems become obvious once written down.

---

# Ticket Example

Bad:

> Build Redis cache layer.

Good:

```text
As a user

I want reports to load faster

So that I can make decisions without waiting.
```

The ticket should describe:

- Problem
- Context
- Outcome

Not necessarily how to solve it.

---

# Communication Is Two-Way

Top Down

```text
Epic
 ↓
Feature
 ↓
Ticket
```

Bottom Up

```text
Bug
 ↓
Risk
 ↓
Improvement
 ↓
Feedback
```

Communication flows both directions.
<b>No SILOS</b>

---

# Process Bottlenecks

More code

≠

More value

---

# Process Bottlenecks

Developers love complexity.

Examples:

- Extra layers
- Fancy architectures
- New frameworks
- Over-engineering

Sometimes:

### A simple monolith wins

---

# Questions Worth Asking

Before building:

- Can this be simpler?
- Does it solve a real problem?
- Does it reduce future work?
- Is the customer going to notice?

---

# Business Value vs Technical Value

Technical Success

- Clean code
- Scalability
- Architecture

Business Success

- Customer value
- Faster delivery
- Lower cost
- Better outcomes

The best developers understand both.

---

# More You Code?

Common advice:

> More you code, the better you become.

I mostly agree.

But:

Code with intention.

Learn from mistakes.

Look for longevity.

Not just activity.

---

# Imposter Syndrome

Sometimes:

Your brain says:

"I'm not good enough."

Ask:

Is it reality?

Or lack of confidence?

If you're truly weak in an area:

Learn.

Practice.

Improve.

If you're growing:

Keep going.

---

# Productivity Is Not

❌ Typing faster

❌ Longer hours

❌ More tickets

❌ More meetings

❌ More architecture diagrams

---

# Productivity Is

✅ Better decisions

✅ Less waiting

✅ Less confusion

✅ Less rework

✅ Better focus

✅ Better communication

---

# AI Will Change Coding

AI can generate:

- Code
- Tests
- Documentation

But still needs:

- Judgment
- Context
- Ownership
- Communication
- Understanding business problems

---

# The Real Goal

The goal is not:

### Type Faster

The goal is:

### Think Better

---

# One Secret Productivity Tip

Just do the things

you said

you would do.

---

# Dirty Hands ↔ Healthy Kids

The best learning comes from:

Building.

Breaking.

Fixing.

Repeating.

<br>

# Get your hands dirty 🙌

---

# Thank You

Questions?

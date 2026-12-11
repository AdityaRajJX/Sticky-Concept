# Unit 1: Introduction to Artificial Intelligence (Sticky Concept explainer)
Source: Foundation of AI and Automation notes, Unit 1 (pages 1-4). Narrator: Sticky. Voice: Kokoro-82M am_michael (local, free).

## 01. Can Machines Think?  (59 words)

Imagine you're chatting with someone through a screen. You can't see them. Are they a person, or a machine? That one question started an entire field. It's called artificial intelligence. Welcome to Unit 1: Introduction to Artificial Intelligence. We'll cover what AI is, where it came from, how we test it, how machines solve problems, and what's inside it.

## 02. What Is AI?  (89 words)

First, the definition. AI is the study and building of machines that perform tasks that normally need human intelligence, like reasoning, learning, perceiving, understanding language, and making decisions. Textbooks, by Russell and Norvig, group the definitions into four views. Thinking like humans: cognitive modelling. Acting like humans: the Turing Test approach. Thinking rationally: the laws of thought, or logic. And acting rationally: the rational agent. That last one is the modern standard. Today, AI mostly means building rational agents: systems that do the best action to achieve their goal.

## 03. What AI Covers  (46 words)

So what does AI cover? Its scope includes machine learning, natural language processing, computer vision, robotics, expert systems, planning and search, and speech recognition. And you meet it every day, in your phone, your feed, and your maps. Healthcare diagnosis. Self-driving cars. Recommendation systems. And chatbots.

## 04. Three Types of AI  (71 words)

Now, the types of AI. This is an exam favourite. Narrow AI, also called weak AI, does one task well. Chess. A spam filter. All AI today is narrow. General AI, also called strong AI, or AGI, has human-level ability across many tasks. It does not exist yet. And Super AI would surpass humans. It is purely hypothetical. So: narrow is real, general is the dream, and super is a what-if.

## 05. The Birth of AI  (73 words)

Now, a quick history. In 1943, McCulloch and Pitts model the artificial neuron. In 1950, Alan Turing publishes Computing Machinery and Intelligence, and the Turing Test is born. Then in 1956, the Dartmouth Conference. John McCarthy coins the term, Artificial Intelligence. This is considered AI's birth. The 1950s and 60s are full of early optimism: the Logic Theorist, the General Problem Solver, and the LISP language. And in 1966, ELIZA, an early chatbot.

## 06. Winters and Comebacks  (70 words)

But optimism does not last. In the 1970s, the first AI winter. Promises exceeded results, and funding dried up. Then the 1980s bring a boom in expert systems, like MYCIN. Companies love them. But by the late 1980s and 90s, a second AI winter hits. Expert systems prove brittle and costly. Then, a comeback. In 1997, IBM Deep Blue beats chess champion Kasparov. And in 2011, IBM Watson wins Jeopardy.

## 07. The Deep Learning Era  (62 words)

Next, the modern era. In 2012, deep learning breaks through, with AlexNet, thanks to big data and GPUs. In 2016, AlphaGo beats Go champion Lee Sedol. And from 2017 onwards: transformers, then large language models, like GPT and Claude, and generative AI. See the pattern? Hype, then disappointment, a winter, then a new approach, then revival. Remember that one for the exam.

## 08. The Turing Test  (80 words)

Now the Turing Test, by Alan Turing, in 1950. A human interrogator chats by text with two hidden parties: one human, and one machine. If the interrogator cannot reliably tell which is the machine, the machine passes, and is said to show intelligent behaviour. Its strength: it gives an operational, testable definition of intelligence. Its criticism: it measures imitation of human conversation, not real understanding. It also ignores perception and physical action. The Total Turing Test adds vision and robotics.

## 09. The Chinese Room  (103 words)

But does passing mean thinking? Enter the Chinese Room, an argument by John Searle, in 1980. Imagine a person who knows no Chinese, locked in a room with a rulebook. Chinese symbols come in. The rulebook tells him which symbols to send out. To outsiders, the room answers fluently in Chinese. Yet the person understands nothing. Searle's point: running a program, shuffling symbols by rules, is syntax. It is not understanding, which is semantics. So passing the Turing Test doesn't prove a machine truly thinks. This attacks Strong AI. Quick contrast. Turing asks: does it behave intelligently? Searle asks: does it actually understand?

## 10. State Space Search  (118 words)

Time to solve problems. To solve a problem with a computer, we model it. A state is a snapshot of the situation. The initial state is where we start. The goal state, or goal test, is what counts as solved. Operators, or actions, are moves that change one state into another. And path cost is the cost of a sequence of actions. All the reachable states form the state space, usually drawn as a graph or tree. Solving means finding a path from the initial state to a goal state. Example: the 8-puzzle. A state is one arrangement of the tiles. The actions slide the blank up, down, left, or right. The goal is the tiles in order.

## 11. Problem Reduction  (79 words)

Some problems are just too big. So we use problem reduction: break a hard problem into smaller sub-problems, solve those, and combine the results. We draw it as an AND-OR graph. An OR node means solve any one of the alternatives. An AND node means solve all the sub-problems. Example: get a degree. That's finish all semesters, AND pass all exams. Miss one, and no degree. This is the idea behind the A O star algorithm in Unit 2.

## 12. Seven Parts of AI  (70 words)

What is AI made of? Seven major components. One, knowledge representation: storing facts in a usable form, like logic, rules, and semantic nets. Two, reasoning, or inference: drawing conclusions from knowledge. Three, search: exploring possibilities to find solutions. Four, learning: improving from data and experience. Five, perception: vision, speech, and sensors. Six, natural language processing: understanding and generating language. Seven, planning and action: deciding sequences of actions, as in robotics.

## 13. The Search Loop  (81 words)

Now the star of the unit: the search process. It's one general loop. Step one: put the initial state in a frontier, also called the open list. Step two: pick a node from the frontier. Step three: if it's the goal, return the path. Step four: otherwise, expand it by generating its successors. Step five: add the successors to the frontier, skipping ones already visited. Step six: repeat until the goal is found, or the frontier is empty, which means failure.

## 14. Judging a Search  (67 words)

Here's the secret. The only difference between search algorithms, like DFS, BFS, and A star, is which node they pick in step two. That is the key to Unit 2. And how do we judge them? Four ways. Completeness: does it always find a solution? Optimality: is the solution the cheapest? Time complexity: how long does it take? And space complexity: how much memory does it need?

## 15. Unit 1 in One Minute  (70 words)

Let's lock it in. AI builds machines that do tasks needing human intelligence, and today that means rational agents. There are three types: narrow, general, and super. History swings from hype to winter and back. The Turing Test checks behaviour. The Chinese Room asks about understanding. Problems become state spaces, and big ones get reduced with AND-OR graphs. And every search is the same loop. Now go ace that exam.

---
Total: 1138 words

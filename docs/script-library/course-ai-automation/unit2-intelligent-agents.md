# Unit 2: Intelligent Agents and Problem Solving (Sticky Concept explainer)
Source: Foundation of AI and Automation notes, Unit 2 (pages 5-10). Narrator: Sticky. Voice: Kokoro-82M am_michael (local, free).

## 01. Meet the Agent  (64 words)

Meet a tiny vacuum robot. It sees a patch of dirt. It rolls over, sucks it up, and moves on. Nobody pressed a button for each step. It senses, it decides, it acts. In AI, that's called an agent. Welcome to Unit 2: Intelligent Agents and Problem Solving. We'll see what agents are, their five types, how they search, and how they store knowledge.

## 02. What Is an Agent?  (79 words)

First, the definition. Write this down. An agent is anything that perceives its environment through sensors, and acts on it through actuators. A percept is what it senses at one moment. The percept sequence is the full history. The agent function maps percepts to actions. And a rational agent picks the action expected to maximise its performance measure. For our vacuum: sensors detect dirt and location, actuators are wheels and suction, and performance is the amount of floor cleaned.

## 03. Describing a Task: PEAS  (48 words)

How do we describe an agent's job? With PEAS. Performance, Environment, Actuators, Sensors. Take a self-driving taxi. Performance: safety, speed, and comfort. Environment: roads, traffic, and pedestrians. Actuators: steering, brakes, and accelerator. Sensors: camera, GPS, and lidar. Exam tip: PEAS is a classic question. Fill in all four.

## 04. Six Questions About the World  (90 words)

Next, the nature of environments. Six questions. One: fully or partially observable? Can the agent see the whole state? Chess, yes. Poker, no. Two: deterministic or stochastic? Is the next state fully predictable? Chess, yes. Driving, no. Three: episodic or sequential? Do current actions affect future ones? Image classification, no. Chess, yes. Four: static or dynamic? Does the world change while the agent thinks? Crosswords, no. Driving, yes. Five: discrete or continuous? Chess is discrete. A robot arm is continuous. Six: single or multi-agent? Sudoku is single. Football is multi-agent.

## 05. Five Types of Agents  (94 words)

Now the types of agents, from simple to advanced. One, simple reflex: it acts only on the current percept, using if-then rules. Two, model-based reflex: it keeps an internal model of the world, so it works even when it can't see everything. Three, goal-based: it chooses actions that move toward a goal, using search and planning. Four, utility-based: it picks the best way to reach the goal, using a happiness score called utility. Five, the learning agent: it improves with experience, using a learning element, a critic, a performance element, and a problem generator.

## 06. The Problem-Solving Agent  (66 words)

A problem-solving agent is a goal-based agent that follows four steps. Step one: formulate the goal. Step two: formulate the problem, meaning the states and the actions. Step three: search for a solution. Step four: execute the plan. Think of finding a route to a friend's house. Pick the destination, list the roads, search for a path, then drive it. Exam tip: goal, problem, search, execute.

## 07. Search: The Big Picture  (104 words)

Now, search algorithms. There are two families. Uninformed, or blind, search has no clue how close a state is to the goal. Brute force, BFS, and DFS belong here. Informed, or heuristic, search uses a heuristic h of n, an estimate of the cost to the goal. Hill climbing, best first, A star, and A O star belong here. Let's start with brute force: try every possible solution until one works. It always finds a solution if one exists. But it's slow, because of combinatorial explosion. Cracking a four-digit PIN means trying zero zero zero zero, all the way to nine nine nine nine.

## 08. Depth First Search  (99 words)

Depth first search, or DFS. Go as deep as possible down one branch, then backtrack. It uses a stack, last in first out, or recursion. For a tree where A leads to B and C, and B leads to D and E, the order is A, B, D, E, C. Complete? No, it can loop forever in cyclic graphs. Optimal? No, it may find a long path first. Time is order b to the m. Space is order b times m, which is very low. That's its main advantage. Use it when memory is limited, or solutions are deep.

## 09. Breadth First Search  (97 words)

Breadth first search, or BFS, explores level by level: every node at depth d before depth d plus one. It uses a queue, first in first out. On the same tree, the order is A, B, C, D, E. Complete? Yes. Optimal? Yes, when all step costs are equal, because it finds the shallowest goal. Space is the real problem, order b to the d, because it stores whole levels. Exam tip: BFS uses a queue, high memory, shortest path, and can't get stuck. DFS uses a stack, low memory, no shortest path, and can get stuck.

## 10. Heuristics and Hill Climbing  (105 words)

Now, heuristic search. A heuristic is a rule-of-thumb estimate that guides search toward promising nodes. In a route problem, it could be the straight-line distance to the goal. First, hill climbing. Start somewhere, then keep moving to the best neighbouring state. Stop when no neighbour is better. It's like climbing a hill in fog, always stepping uphill. The problems: a local maximum, a peak that's not the highest. A plateau, a flat area with no direction. And a ridge, a narrow slope that's hard to climb. Simulated annealing sometimes accepts worse moves to escape local peaks. Hill climbing is memory-efficient, but not complete or optimal.

## 11. Best First Search and A Star  (105 words)

Next, best first search, also called greedy. Always expand the node with the lowest h of n, the one that looks closest to the goal. It uses a priority queue. It's fast, but not optimal, because it ignores the cost already spent. Now, the star of the show: A star. It combines the cost so far and the estimated cost remaining. f of n equals g of n plus h of n. g of n is the actual cost from the start to n. h of n is the estimate from n to the goal. Always expand the node with the lowest f of n.

## 12. A Star, Step by Step  (83 words)

Here are the A star steps. One: put the start in OPEN. Two: pick the node with the lowest f from OPEN, and move it to CLOSED. Three: if it's the goal, stop. Four: generate its successors, compute g, h, and f, and add the new ones to OPEN. Five: repeat. A star is complete and optimal if h is admissible, meaning it never overestimates the true cost. The drawback is high memory use. Remember: A star equals greedy best-first plus uniform-cost search.

## 13. AND-OR Graphs and A O Star  (72 words)

A star works on ordinary graphs. A O star works on AND-OR graphs. OR arcs: choose one path. AND arcs: all the sub-problems must be solved, and their costs are added. It repeatedly picks the best partial solution, expands a node, then revises the costs backward up to the root. It finds the minimum-cost solution graph, not just a path. Use it for problem decomposition, like theorem proving, or planning with sub-goals.

## 14. Six Ways to Store Knowledge  (96 words)

Finally, knowledge representation: storing facts so a system can reason with them. A good representation is expressive, efficient, and easy to update. Six main techniques. One, propositional logic: true or false statements, like, it is raining. Two, first-order logic: objects, properties, relations, and quantifiers. For all x, if x is human, then x is mortal. Three, semantic networks: a graph of concepts linked by relations like is-a. Dog is-a animal. Four, frames: structured records with slots. Five, production rules: if-then rules, as in expert systems. Six, ontologies: formal definitions of concepts and relationships in a domain.

## 15. Unit 2 in One Minute  (62 words)

Let's lock it in. Agents sense and act. PEAS describes the task. Environments have six properties. There are five agent types, from simple reflex to learning. Search is blind, like BFS and DFS, or informed, like hill climbing, best first, A star, and A O star. And knowledge is stored as logic, networks, frames, rules, and ontologies. Now go ace that exam.

---
Total: 1264 words

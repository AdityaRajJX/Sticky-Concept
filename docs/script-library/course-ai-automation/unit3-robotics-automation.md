# Unit 3: Introduction to Robotics and Automation (Sticky Concept explainer)
Source: Foundation of AI and Automation notes, Unit 3 (pages 9-13). Narrator: Sticky. Voice: Kokoro-82M (local, free).

## 01. Meet the Robot  (50 words)

Imagine a helper that makes your morning tea. Not a kettle on a timer. A machine that sees the cup, decides where to pour, and moves its arm to do it. That's a robot. This is Unit 3: Introduction to Robotics and Automation. Let's build it up, piece by piece.

## 02. What Is a Robot?  (41 words)

First, the definition. Write this one down. A robot is a programmable machine that senses, decides, and acts in the physical world. Robotics is the field of designing, building, and using robots. It combines mechanical engineering, electronics, computer science, and AI.

## 03. Six Words Every Exam Asks  (123 words)

Six basic concepts. One: degrees of freedom, or DOF. That's the number of independent motions a robot has. A 6-DOF arm can reach any position and orientation in its workspace. Two: the end effector. The robot's hand, the tool at the end of the arm, like a gripper, a welder, or a suction cup. Three: the workspace, the region the robot can reach. Four: payload, the maximum weight it can carry. Five: accuracy and repeatability. Accuracy is how close it gets to a target. Repeatability is how consistently it returns to a position. And six: kinematics, the geometry of motion, which comes in two kinds, forward and inverse. Exam tip: accurate means close to the target. Repeatable means the same spot every time.

## 04. Asimov's Three Laws  (51 words)

Next, Isaac Asimov's Three Laws. They're fiction, but often cited. Law one: a robot may not harm a human. Law two: it must obey humans, unless that breaks law one. Law three: it must protect itself, unless that breaks laws one or two. Notice the order: safety, then obedience, then self-protection.

## 05. A Short History of Robots  (117 words)

Now, the timeline. 1920: Karel Čapek's play coins the word robot, from the Czech robota, meaning forced labour. 1942: Asimov uses the word robotics, along with the Three Laws. 1954 to 1961: George Devol invents Unimate, the first industrial robot, installed at General Motors in 1961. 1966 to 1972: Shakey, at SRI, the first mobile robot to reason about its actions. The 1970s and 80s: industrial robots spread in car factories, and the PUMA and SCARA arms appear. The 1990s and 2000s: Mars rovers, the Roomba in 2002, and Honda's humanoid, ASIMO. And from the 2010s onwards: collaborative robots, drones, Boston Dynamics, and AI-driven robots. Exam tip: Čapek gave us the word robot. Asimov gave us robotics.

## 06. Four Ways to Sort a Robot  (54 words)

Robots can be classified in four ways. By application: industrial, service, medical, military, or agricultural. By mobility: fixed, like an arm, or mobile, on wheels, on legs, or flying. By structure, or geometry: Cartesian, cylindrical, spherical, SCARA, or articulated. And by control: manual, semi-autonomous, or fully autonomous. Quick recap: application, mobility, structure, and control.

## 07. Robots in the Factory  (85 words)

First type: industrial robots. They do welding, painting, assembly, packaging, and pick-and-place. They come in four common configurations. Cartesian, or gantry, robots move along X, Y, and Z. Used in 3D printers and CNC machines. SCARA robots do fast horizontal assembly. Articulated robots have rotating joints like a human arm, with four to six or more degrees of freedom. They're the most versatile. And delta, or parallel, robots do very fast pick-and-place for light items. Their strengths: precision, speed, tirelessness, and safety in hazardous work.

## 08. Robots on the Move  (80 words)

Next, mobile robots. They can move around their environment. They can be wheeled, tracked, legged, or aerial, like drones. Examples include warehouse robots at Amazon, robot vacuums, delivery bots, and Mars rovers. Two terms to know. AGV stands for automated guided vehicle. It follows fixed paths, like lines or magnets. AMR stands for autonomous mobile robot. It navigates freely using maps and sensors. The key challenges are localisation and mapping, known together as SLAM, plus path planning and obstacle avoidance.

## 09. Humanoids and Smart Appliances  (73 words)

Humanoid robots are shaped like us, with a head, torso, arms, and legs, so they can work in human environments. Examples are ASIMO, Atlas, Sophia, and Tesla Optimus. Their challenges are balance when walking, dexterous hands, power, and cost. And smart appliances are home devices with sensors, connectivity, called IoT, and automation. Robot vacuums, smart refrigerators, thermostats like Nest, washing machines with auto-load sensing, and voice-controlled devices. They add convenience and energy saving.

## 10. Sense, Think, Act  (70 words)

Now let's open a robot up. It works like a loop: sense, think, act. Sensors are the senses. They measure the robot and its surroundings. Internal, or proprioceptive, sensors measure the robot itself: encoders for joint position, gyroscopes, accelerometers, and current sensors. External, or exteroceptive, sensors measure the world: cameras, ultrasonic and infrared for distance, LiDAR, touch and force, temperature, and GPS. Exam tip: proprioceptive looks inward. Exteroceptive looks outward.

## 11. Muscles and a Brain  (117 words)

Next, actuators, the muscles. They convert energy into motion. Electric motors are the most common: DC motors, servos for a precise angle, and steppers for precise steps. Hydraulic actuators give high force for heavy loads, but they're messy. Pneumatic ones use compressed air: fast and simple, but less precise. There are also artificial muscles and shape-memory alloys. Then the controller, the brain. It processes sensor data and commands the actuators. Microcontrollers like Arduino and ESP32, single-board computers like the Raspberry Pi, and PLCs, rugged controllers used in industry. It runs the control software, from simple rules to AI. A robot also needs a power supply, like batteries, a mechanical structure of links and joints, and communication modules.

## 12. Open Loop vs Closed Loop  (108 words)

How does the brain hit its target? A control system manages a machine's behaviour to reach a desired output. Open-loop control has no feedback. Think of a toaster timer. It's simple, but it can't correct errors. Closed-loop, or feedback, control measures the output, compares it with the target to find the error, and corrects. Like a thermostat, or cruise control. It's more accurate. The most common closed-loop method is the PID controller. Proportional reacts to the current error. Integral corrects accumulated past error. And derivative anticipates future error from its rate of change. Exam tip: P is the present, I is the past, and D is the future.

## 13. Automation in the Factory  (60 words)

Now, automation. In manufacturing, robots and machines do production with minimal human input: assembly lines, CNC machining, robotic welding and painting, automated inspection with vision, and warehouse automation. The benefits: higher productivity, consistent quality, safety, and lower cost at scale. The concerns: job displacement, and high initial investment. This ties into Industry 4.0: smart factories using IoT, AI, and robotics.

## 14. Smart Homes and Smart Farms  (82 words)

Smart homes have connected devices, controlled by app, by voice, or by automatic rules. Smart lighting, thermostats, security cameras, door locks, and voice assistants like Alexa and Google Home. They give comfort, energy efficiency, and security. And on the farm: autonomous tractors and harvesters, drones for crop monitoring and spraying, soil and moisture sensors with automated drip irrigation, and robotic fruit picking, milking, and weeding. Together, these make up precision agriculture: the right input, in the right place, at the right time.

## 15. Unit 3 in One Minute  (81 words)

Let's lock it in. A robot senses, decides, and acts. Know the six concepts, the Three Laws, and the timeline. Classify robots by application, mobility, structure, and control. Know the industrial configurations, the AGV and the AMR, humanoids, and smart appliances. Inside every robot: sensors, actuators, and a controller. Open loop has no feedback. Closed loop corrects the error, and PID covers present, past, and future. And automation runs factories, homes, and farms. That's Unit 3. Now go ace that exam.

---
Total: 1192 words

---
## Coverage check against the PDF (Unit 3, pages 9-13)

| PDF point | Scene |
| --- | --- |
| Robot = programmable machine that senses, decides, acts; robotics = designing, building, using; combines mech. eng., electronics, CS, AI | 02 |
| DOF (6-DOF reaches any position + orientation), end effector (gripper/welder/suction cup), workspace, payload, accuracy & repeatability, kinematics (forward/inverse) | 03 |
| Asimov's Three Laws (fiction, often cited) | 04 |
| History: 1920 Čapek/robota, 1942 Asimov, 1954-61 Devol/Unimate/GM 1961, 1966-72 Shakey/SRI, 1970s-80s car factories/PUMA/SCARA, 1990s-2000s Mars rovers/Roomba 2002/ASIMO, 2010s+ cobots/drones/Boston Dynamics/AI | 05 |
| Classification by application / mobility / structure / control (all sub-items) | 06 |
| Industrial robots: tasks, Cartesian (3D printers, CNC), SCARA, articulated (4-6+ DOF, most versatile), delta/parallel; strengths | 07 |
| Mobile robots: wheeled/tracked/legged/aerial; Amazon warehouse, vacuums, delivery bots, Mars rovers; AGV vs AMR; localisation, mapping (SLAM), path planning, obstacle avoidance | 08 |
| Humanoids (ASIMO, Atlas, Sophia, Tesla Optimus; balance, hands, power, cost); smart appliances (vacuums, fridges, Nest, auto-load washers, voice devices; convenience + energy saving) | 09 |
| Sense → Think → Act; internal/proprioceptive and external/exteroceptive sensors (all listed) | 10 |
| Actuators (DC/servo/stepper, hydraulic, pneumatic, artificial muscles, SMAs); controllers (Arduino, ESP32, Raspberry Pi, PLCs; rules to AI); power, structure, comms | 11 |
| Control systems: open loop (toaster), closed loop (thermostat, cruise control), PID (P/I/D) | 12 |
| Automation in manufacturing: examples, benefits, concerns, Industry 4.0 | 13 |
| Smart homes; agriculture (tractors/harvesters, drones, soil sensors + drip irrigation, fruit picking/milking/weeding); precision agriculture | 14 |
| Recap | 15 |

Exam tips: scene 03 (accuracy vs repeatability), 05 (Čapek "robot" vs Asimov "robotics"), 10 (proprioceptive vs exteroceptive), 12 (PID = present/past/future). Recaps: scene 06 (four ways to classify) and 15 (whole unit).
Only teaching additions beyond the notes' wording: the tea-making robot hook, "Notice the order" for the Three Laws, and the joint-angles ↔ hand-position arrows that illustrate forward/inverse kinematics.

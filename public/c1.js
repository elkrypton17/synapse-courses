// Course 1. In "check", "exam" and "order" data the correct answer / correct order is always written first; the page shuffles it.
(window.COURSES = window.COURSES || []).push({
id: 'school', short: 'Learning differences', title: 'Managing ADHD, Autism, Learning Disabilities, and Concussion in School',
blurb: 'Recognise how each condition shows up in a classroom, and know exactly what to do next.',
outcomes: ['Describe ADHD, autism, specific learning disorders and concussion in plain, accurate language', 'Match common classroom difficulties to supports that have evidence behind them', 'Write a support plan with goals you can measure', 'Act safely when a head injury happens, and guide the return to learning and sport'],
lessons: [
{ t: 'Inclusive classrooms and neurodiversity', min: 9, goal: 'Explain why support is about changing the environment as well as teaching the child.', body: `
A class of forty learners is forty different brains. Some find it hard to sit still, some to read, some to cope with noise, some to work out what a classmate meant. Most of these differences are invisible, so they are often mistaken for laziness, rudeness or lack of ability. This course gives you a more accurate way to see them.
## Three ways to think about difference
- **Medical view.** Looks for a condition within the person, diagnoses it and treats it. Useful for access to care and for things like seizures or medication.
- **Social view.** Says people are disabled mostly by barriers around them, such as fast speech, copied notes, noisy rooms and unkind attitudes.
- **Neurodiversity view.** Treats differences such as autism and ADHD as natural human variation, bringing strengths as well as real difficulties.
You do not have to choose one. Good practice uses the medical view to understand needs, and the social view to remove barriers.
## Accommodation, modification, intervention
| Type | What changes | Example |
| Accommodation | How the learner gets in or shows learning | Extra time, questions read aloud |
| Modification | What the learner is expected to learn | Fewer or simpler objectives |
| Intervention | The learner's skills, through teaching | Daily phonics group for 20 minutes |
!key An accommodation removes a barrier without lowering the standard. A modification changes the standard itself. Mixing these up can quietly limit a capable learner.
## Universal design for learning
Universal design for learning (UDL) means planning flexibility for everyone from the start. It has three principles:
1. **Engagement:** give several reasons and ways to care about the task.
2. **Representation:** present information in several forms, such as speech, print, pictures and objects.
3. **Action and expression:** let learners show knowledge in several ways, such as speaking, drawing or writing.
## Support in tiers
Many schools use a multi-tiered system of support (MTSS). Tier 1 is strong teaching for all. Tier 2 adds small-group help for some. Tier 3 is intensive and individual for a few. Learners move between tiers according to regular progress data, not labels.
## The teacher's role, and its limits
Teachers observe, record, adapt, communicate and refer. They do not diagnose. Say "I have noticed he loses his place when copying from the board" and not "I think he has dyslexia".
!tip In Ghana, the Inclusive Education Policy is overseen by the Special Education Division of the Ghana Education Service, and assessment centres carry out screening. Ask your school or district office which centre serves you.
`, terms: [['Accommodation', 'A change in how a learner accesses work or shows learning, without lowering the standard.'], ['Modification', 'A change in what a learner is expected to learn.'], ['UDL', 'Universal design for learning: planning flexible engagement, representation and expression for everyone.'], ['MTSS', 'Multi-tiered system of support, with help that increases according to progress data.']],
check: ['A student with dyslexia sits the same history exam as the class, but has the questions read aloud. What is this?', ['An accommodation', 'A modification', 'An intervention', 'A diagnosis'], 'The knowledge being tested stays the same. Only the way she reaches the questions changes.'] },

{ t: 'What ADHD is', min: 10, goal: 'Describe the three presentations of ADHD and the criteria clinicians use.', body: `
Attention-deficit/hyperactivity disorder (ADHD) is a neurodevelopmental condition: it begins in childhood as the brain develops. Its core is a persistent pattern of inattention, hyperactivity and impulsivity, or both, that gets in the way of daily life.
In a 2022 national survey, about 11.4% of US children aged 3 to 17 had ever been diagnosed (CDC). About 78% of children with current ADHD had at least one other condition, such as anxiety, a behaviour problem or a learning disorder.
## Three presentations
- **Predominantly inattentive:** loses things, drifts off, misses details, starts but does not finish. Often quiet, so often missed, especially in girls.
- **Predominantly hyperactive-impulsive:** fidgets, leaves the seat, talks a lot, blurts out, struggles to wait.
- **Combined:** meets the criteria for both.
## What clinicians look for (DSM-5-TR)
1. At least six symptoms of inattention, or six of hyperactivity-impulsivity. For people aged 17 and over, five are enough.
2. Symptoms have lasted at least six months and do not fit the person's developmental level.
3. Several symptoms were present before age 12.
4. Several symptoms appear in two or more settings, such as home and school.
5. They clearly reduce the quality of social, school or work life.
6. Another condition does not explain them better.
!key The "two or more settings" rule matters. Restlessness in only one teacher's lesson points to that setting, not necessarily to ADHD.
## Executive function: the hidden difficulty
Executive functions are the brain's management skills. ADHD commonly affects:
- **Inhibition:** stopping before acting.
- **Working memory:** holding steps in mind while doing them.
- **Time sense:** feeling how long ten minutes is, and starting early enough.
- **Emotional control:** recovering from frustration.
Many people with ADHD can focus deeply on something interesting or urgent. ADHD is better understood as difficulty *regulating* attention than as having none.
## Common myths
| Myth | What the evidence says |
| It is caused by bad parenting | ADHD is strongly heritable. Parenting shapes outcomes but does not cause it. |
| Children always grow out of it | Symptoms change, and many people still have them as adults. |
| Sugar causes it | Controlled studies have not supported this. |
| He can play games for hours, so he can concentrate | Fast, rewarding tasks supply the stimulation that routine work lacks. |
!warn Poor sleep, hearing or vision problems, anxiety, trauma, hunger and seizures can all look like inattention. That is why a full assessment is essential.
`, terms: [['Neurodevelopmental', 'Beginning during the brain\'s development, usually in childhood.'], ['Executive function', 'Management skills such as inhibition, working memory, planning and emotional control.'], ['Presentation', 'The current pattern of ADHD symptoms: inattentive, hyperactive-impulsive or combined. It can change over time.']],
check: ['Which finding is required for an ADHD diagnosis under DSM-5-TR?', ['Several symptoms in two or more settings', 'A brain scan showing reduced activity', 'Failing grades in two or more subjects', 'Hyperactivity that began in adolescence'], 'Symptoms must be seen across settings. No brain scan diagnoses ADHD, and several symptoms must be present before age 12.'] },

{ t: 'Managing ADHD in the classroom', min: 11, goal: 'Choose supports that act at the moment and place a difficulty happens.', body: `
Knowing what to do is seldom the problem for a student with ADHD. Doing it at the right moment is. So the best supports work *at the point of performance*: right there, right then.
## Two approaches with strong support
**Behavioural classroom management** encourages wanted behaviour through clear rules, praise, rewards and a daily report card. **Organisational training** teaches time management, planning and keeping materials in order. The CDC lists both as effective school strategies.
## Build a daily report card
1. Pick two or three specific, positive targets: "Starts work within two minutes".
2. Set a goal the student already meets on some days, so success comes early.
3. Give feedback in each lesson, privately and briefly.
4. Send the card home, where a small agreed reward follows.
5. Raise the goal slowly. Review weekly.
## Match the support to the difficulty
| Difficulty | Try this |
| Cannot get started | Do the first item together, then step away |
| Forgets instructions | One step at a time, written on the desk |
| Restless | Planned movement: hand out books, stand to work |
| Blurts out | A "parking lot" note for ideas, a signal to wait |
| Loses materials | One folder, checked at the same time daily |
| Poor sense of time | Visible timer, short deadlines within long tasks |
## Praise that works
Praise the exact behaviour, straight away: "You put your hand up and waited. Thank you." Aim for clearly more positive comments than corrections. Correct quietly, close by, and in few words.
!tip Taking away break time as punishment usually backfires. Movement is one of the things that helps attention.
## Treatment beyond school
Options include behaviour therapy, parent training, school support and medication. For children under six, the American Academy of Pediatrics recommends parent training in behaviour management before medicine. For older children, medication and behavioural support are often combined. Decisions belong to the family and their clinician. Teachers help by reporting what they see: focus, appetite at lunch, mood and tiredness.
!warn Never suggest to parents that medication be started, stopped or changed. Share observations and refer them to the prescriber.
`, terms: [['Point of performance', 'The exact time and place where a behaviour needs to happen, and where support works best.'], ['Daily report card', 'A short list of positive targets rated each lesson and shared with home.'], ['Behaviour-specific praise', 'Praise naming exactly what the learner did well.']],
check: ['Kofi knows the class rules but keeps calling out. What is the best first step?', ['A private signal and praise each time he waits', 'A long talk after school about respect', 'Loss of break for the rest of the week', 'Copying the class rules fifty times'], 'Support works best at the point of performance, with immediate feedback. Delayed or punitive responses teach little.'] },

{ t: 'Understanding autism', min: 10, goal: 'Describe the two core areas of autism and speak about autistic people respectfully.', body: `
Autism is a lifelong neurodevelopmental condition. The World Health Organization estimates that about 1 in 127 people were autistic in 2021, and notes that rates in many low- and middle-income countries are not known.
## Two core areas (DSM-5-TR)
**1. Differences in social communication and interaction**, across settings:
- back-and-forth conversation and sharing of interests
- eye contact, gesture, facial expression and tone
- making, keeping and understanding relationships
**2. Restricted or repetitive patterns**, at least two of:
- repeated movements, speech or use of objects
- strong need for sameness and routine
- intense, focused interests
- unusual reactions to sound, light, touch, smell, taste or pain
Signs begin early in development, though they may not be obvious until social demands grow.
## Why it is called a spectrum
A spectrum is not a line from "mild" to "severe". One learner may speak fluently and find the canteen unbearable. Another may not speak at all and read well. DSM-5-TR describes support needs in three levels, and these can differ between the two core areas and change with the situation.
## Masking
Many autistic people, often girls and women, learn to copy others and hide their differences. This is called masking or camouflaging. It can delay diagnosis and is linked with exhaustion and poorer mental health. A child who is "fine at school" and falls apart at home may be masking all day.
## What does and does not cause it
Many genetic and environmental factors seem to contribute. Extensive research shows that vaccines do not cause autism. Neither does cold parenting, an old idea that harmed many families.
## Conditions that often travel with autism
Epilepsy, ADHD, anxiety, depression, sleep difficulties and intellectual disability are all more common. Intellectual ability ranges from profound disability to very high.
## Words matter
Many autistic adults prefer "autistic person". Others prefer "person with autism". Ask, and follow the person's choice. Avoid "suffers from", "normal children" and "low functioning".
!key Difficulty goes both ways. Non-autistic people also misread autistic people, an idea known as the *double empathy problem*. Teach the whole class to communicate clearly, not only the autistic learner.
`, terms: [['Masking', 'Hiding or compensating for autistic traits in order to fit in.'], ['Sensory differences', 'Being more, or less, sensitive than usual to sound, light, touch, smell, taste, movement or pain.'], ['Double empathy problem', 'The idea that misunderstanding between autistic and non-autistic people runs in both directions.']],
check: ['What does the word "spectrum" describe best?', ['A varied profile of traits and support needs', 'A single scale running from mild to severe', 'A set of stages that children pass through', 'A range of ages at which autism may begin'], 'Each autistic person has their own mix of strengths and needs across several areas.'] },

{ t: 'Supporting autistic learners', min: 11, goal: 'Use structure, clear language and sensory planning to prevent distress.', body: `
Much of what looks like "behaviour" in autistic learners is a response to uncertainty, overload or not being understood. Reduce those three things first.
## Make the day predictable
- Show a visual timetable and cross off each part as it ends.
- Warn before changes: "In five minutes we stop. Then assembly."
- Explain surprises: use a "change" card on the timetable.
- Give clear beginnings and endings: how much work, and what comes after.
## Say what you mean
- Use the learner's name first, then the instruction.
- Be literal. Say "Put the book in your bag", not "Can you sort yourself out?"
- Allow at least several seconds of silence for processing before repeating.
- Do not demand eye contact. Many learners listen better without it.
## Plan for the senses
| Trigger | Adjustment |
| Noise in the hall | Headphones, or arriving five minutes early |
| Flickering or harsh light | Seat by a window, lights partly off |
| Itchy uniform | Soft layer underneath, label removed |
| Crowded corridor | Leave class two minutes before the bell |
| Strong smells | Seat away from the kitchen or toilets |
## Communication supports
Learners who speak little or not at all still have plenty to say. Augmentative and alternative communication (AAC) includes picture cards, signs and speech apps. AAC does not stop speech from developing. Speech and language therapists can advise.
## Meltdown is not a tantrum
A tantrum has a goal and tends to stop when it is met. A meltdown is a loss of control from overload. A shutdown is the quiet version: going silent, still or withdrawn.
During a meltdown:
1. Keep everyone safe and move the audience away.
2. Lower the demands. Say little, softly.
3. Reduce noise, light and touch. Do not grab or restrain unless there is immediate danger.
4. Give time. Recovery can take much longer than the event.
5. Later, look for the trigger and change the plan.
!tip Use strong interests as a door into learning. A child who loves buses can count, read and write about buses.
## Friendships and bullying
Autistic learners face a higher risk of being bullied. Set up structured activities with a shared interest, name a safe adult, and act early. Do not aim to make a child look less autistic. Aim for comfort, communication and belonging.
`, terms: [['AAC', 'Augmentative and alternative communication: pictures, signs, devices and other ways to communicate besides speech.'], ['Meltdown', 'An involuntary loss of control caused by overload, not a strategy to get something.'], ['Shutdown', 'A quiet withdrawal in response to overload.']],
check: ['An autistic pupil is crouched under a desk with hands over his ears during a noisy event. What helps most right now?', ['Reducing noise and saying very little', 'Asking him to explain how he is feeling', 'Holding his arm and leading him outside', 'Telling him he will miss break if he stays'], 'He is overloaded. Fewer demands, less noise and more time help. Questions, touch and threats add to the load.'] },

{ t: 'Specific learning disabilities', min: 11, goal: 'Tell dyslexia, dysgraphia and dyscalculia apart and pick a matching support.', body: `
A specific learning disorder is a lasting difficulty learning academic skills despite good teaching and enough opportunity. It is *specific*: it affects some skills, not overall ability. Estimates vary with the definition, and DSM-5-TR gives about 5 to 15% of school-age children.
## Three main areas
| Area | Often called | What you may notice |
| Reading | Dyslexia | Slow, effortful reading, guessing words, weak spelling |
| Writing | Dysgraphia | Poor spelling, disorganised text, painful or illegible handwriting |
| Mathematics | Dyscalculia | Weak number sense, still counting on fingers, muddled steps |
## What clinicians look for
- Difficulties have lasted at least six months *despite* targeted help.
- Skills are well below what is expected for age.
- Difficulties began in the school years, even if they became obvious later.
- They are not better explained by intellectual disability, poor sight or hearing, lack of schooling, or limited knowledge of the language of teaching.
!key That last point matters in multilingual classrooms. A child learning in a second or third language may read slowly because of language exposure, not a disorder. Check skills in the strongest language too.
## Dyslexia up close
The most common root is weak **phonological awareness**, the ability to hear and work with the sounds in words. It is not caused by poor eyesight, and seeing letters backwards is not its main feature. Many young children reverse letters.
What helps is **structured literacy**: explicit, systematic teaching of sounds and letters, in small steps with much review. Coloured overlays do not have good evidence as a treatment.
## Dyscalculia up close
Use concrete objects first, then drawings, then numbers. Teach the meaning of quantity with number lines. Allow a times-table square so that working memory is free for the problem.
## Dysgraphia up close
Separate *ideas* from *transcription*. Let the learner speak or type ideas, plan with a simple frame, and edit later. Teach handwriting in short, regular sessions.
## Accommodations that open doors
- Extra time, a reader or a scribe in exams
- Notes given in advance, not copied from the board
- Audio versions of texts
- Marking content separately from spelling
!warn Never force a learner to read aloud without warning. Offer a chance to prepare, or to pass.
Learning disabilities do not go away, but skills can grow a great deal. Early help is best, and late help still works. "Learning styles" matching, such as teaching a "visual learner" only with pictures, is not supported by research.
`, terms: [['Dyslexia', 'A specific difficulty with accurate, fluent word reading and spelling.'], ['Dyscalculia', 'A specific difficulty with number sense, number facts and calculation.'], ['Dysgraphia', 'A specific difficulty with written expression, spelling or handwriting.'], ['Phonological awareness', 'The ability to hear and work with the sounds in spoken words.']],
check: ['Which approach has the best support for a child with dyslexia?', ['Explicit, systematic teaching of sounds and letters', 'Coloured overlays used in every reading lesson', 'Pictures only, to match a visual learning style', 'Waiting a year or two to see if reading catches up'], 'Structured literacy targets the usual root, weak phonological skills. Waiting loses the time when help works best.'] },

{ t: 'Concussion: recognise and respond', min: 10, goal: 'Spot a suspected concussion, know the red flags and act in the right order.', body: `
A concussion is a brain injury caused by a blow to the head, neck or body that sends force to the brain. It changes how the brain works for a time. It can happen in football, a fall from a tree or a road crash. Most people who have one **do not lose consciousness**, and routine brain scans are usually normal.
## Signs you see, symptoms they feel
| You may see | They may say |
| Dazed or blank look | "My head hurts" or "I feel sick" |
| Slow to get up or answer | "I feel foggy or slowed down" |
| Clumsy, poor balance | "The light and noise bother me" |
| Cannot recall the event | "I cannot remember" |
| Unusual mood or crying | "I just do not feel right" |
Symptoms may appear straight away or develop over hours.
## Red flags: get emergency help now
- neck pain or tenderness
- seizure or fit
- loss of consciousness, or getting harder to wake
- repeated vomiting
- severe or increasing headache
- weakness, numbness or tingling in arms or legs
- double vision, or loss of vision
- increasing confusion, restlessness or agitation
- a visible deformity of the skull
!warn With any red flag, call emergency services. In Ghana, call 112, or 193 for an ambulance. Do not move the person if a neck injury is possible, unless they are in danger where they are.
## The four Rs at school
1. **Recognise** the signs.
2. **Remove** from play or activity immediately. If in doubt, sit them out.
3. **Refer** for medical assessment the same day.
4. **Report** to parents and record what happened, when, and what you saw.
## Rules that protect lives
- No return to play on the same day, even if the student feels fine.
- Do not leave them alone in the first hours.
- They should not ride a bicycle or drive until cleared.
- A second injury before recovery can prolong symptoms and, rarely, cause dangerous brain swelling.
!key You do not need to be sure. A *suspected* concussion is treated as one until a health professional decides.
`, terms: [['Concussion', 'A traumatic brain injury, caused by force to the head or body, that temporarily changes brain function.'], ['Red flag', 'A sign that may mean a more serious injury and needs emergency care.'], ['CRT6', 'Concussion Recognition Tool 6, a free guide for non-medical people to spot suspected concussion.']],
check: ['A player collides, looks dazed, then says she feels fine ten minutes later. What do you do?', ['Keep her out today and arrange a medical check', 'Let her return if she can recite the score', 'Let her return if she never blacked out', 'Rest her for ten more minutes, then play on'], 'Any suspected concussion means no return that day. Most concussions happen without loss of consciousness, and symptoms can be delayed.'] },

{ t: 'Return to learn and return to sport', min: 10, goal: 'Guide a student through graded steps back to class and to play.', body: `
Old advice was to rest in a dark room until every symptom had gone. Current international guidance (Amsterdam, 2022) is different. Strict rest does not help. **Relative rest** for 24 to 48 hours does: normal daily activities, light movement and less screen time, followed by a gradual return.
## Return to learn
1. **Daily activities at home** that do no more than mildly increase symptoms. Start with 5 to 15 minutes at a time.
2. **School work at home,** such as reading or homework in short blocks.
3. **Part-time school,** with breaks and a lighter load.
4. **Full-time school,** building back to a normal load and catching up on missed work.
Long absence from school can slow recovery and harm wellbeing, so return as soon as it is tolerable. Many students need only small adjustments for a short while.
## Helpful temporary adjustments
| Symptom | Adjustment |
| Headache | Breaks in a quiet space, water, shorter lessons |
| Light or noise sensitivity | Seat away from windows, skip assembly |
| Foggy or slow | Extra time, notes provided, no major tests |
| Tired | Later start, or a rest at midday |
| Low mood or worry | A named adult who checks in |
## Return to sport
1. Symptom-limited daily activity, such as walking
2. Aerobic exercise: light, then moderate
3. Individual sport-specific drills with no risk of head contact
4. Harder training without contact
5. Full-contact practice
6. Normal match play
Each step usually takes at least 24 hours. During steps 1 to 3, mild and brief worsening is acceptable: no more than 2 points on a 0 to 10 scale, for less than an hour. If it is more, stop and try again the next day.
!key Steps 4 to 6 begin only once symptoms have gone, including during and after exercise, **and** a health professional has cleared the student. Full return to learning comes before full return to sport.
## When recovery is slow
Most children and teenagers recover within about four weeks. Symptoms beyond that need specialist review. Risk of slow recovery is higher with severe early symptoms, previous concussions, or a history of migraine, anxiety or depression.
!tip Students with ADHD or learning disabilities may already struggle with attention or memory. Compare them with *their own* usual level, not with classmates.
`, terms: [['Relative rest', 'Light, symptom-limited daily activity in the first 24 to 48 hours, instead of complete rest.'], ['Return to learn', 'A graded plan for coming back to school work after concussion.'], ['Medical clearance', 'A health professional\'s confirmation that it is safe to go on to activity with a risk of contact.']],
check: ['What is recommended in the first 24 to 48 hours after a concussion?', ['Relative rest with light daily activity', 'Strict rest in a dark, silent room', 'Normal school and full sports training', 'Light contact drills to test for symptoms'], 'Relative rest followed by gradual activity is the current guidance. Strict rest is no longer advised.'] },

{ t: 'Support plans, families and teamwork', min: 10, goal: 'Write a measurable goal and run a respectful meeting with a family.', body: `
A support plan turns good intentions into action. It might be called an individual education plan (IEP) or something else. What matters is that everyone knows who does what, and how you will know it is working.
## What belongs in a plan
1. **Strengths and interests.** Always start here.
2. **Current level,** with evidence: work samples, observations, test results.
3. **Two to four priority goals.**
4. **Supports:** what, where, how often and who.
5. **Review date** and how progress is measured.
6. **The learner's own voice.**
## Write goals you can measure
Use SMART: specific, measurable, achievable, relevant, time-bound.
- Weak: "Ama will improve her reading."
- Strong: "By the end of term, Ama will read a Year 3 passage aloud at 70 correct words a minute, up from 48, in three checks running."
## Look for the function of behaviour
Behaviour tells you something. Record the **ABC**:
| Part | Question | Example |
| Antecedent | What happened just before? | Asked to read aloud |
| Behaviour | What exactly did they do? | Tore the page |
| Consequence | What happened after? | Sent out, so avoided reading |
Behaviour usually serves to gain something (attention, an item, sensory input) or escape something. In the example, sending the child out *rewards* escape. A better plan is to make reading safer and teach a way to ask for help.
## Meeting with families
- Open with something specific the child does well.
- Describe what you see, without labels.
- Ask: "What do you notice at home? What helps?"
- Agree on one or two actions each, with dates.
- Write it down in plain words and follow up.
Families may carry fear, stigma or blame, including beliefs that a condition is a punishment or a curse. Listen with respect, give accurate information, and do not argue with a parent's grief.
!warn Keep health information private. Share only with those who need it to help the child, and with permission.
!key Look after yourself too. Steady support for complex needs takes a team. Ask for help early.
`, terms: [['SMART goal', 'A goal that is specific, measurable, achievable, relevant and time-bound.'], ['ABC record', 'Notes on the antecedent, behaviour and consequence, used to find what a behaviour achieves.'], ['Function of behaviour', 'What a behaviour gains or avoids for the person.']],
check: ['A boy rips his worksheet whenever writing is set, and is sent outside each time. What is probably keeping this going?', ['He escapes the writing task', 'He enjoys damaging materials', 'He wants a different teacher', 'He has not been told the rules'], 'Being sent out removes the hard task, so the behaviour works for him. Easier entry to writing and a way to ask for help would address the cause.'] }
],
cards: [
['What are the three presentations of ADHD?', 'Predominantly inattentive, predominantly hyperactive-impulsive, and combined.', 1], ['By what age must several ADHD symptoms have been present?', 'Before age 12.', 1], ['How many inattentive symptoms does a 10-year-old need for that part of the ADHD criteria?', 'At least six of nine, for at least six months. From age 17, five are enough.', 1], ['Accommodation or modification: extra time on the same test?', 'Accommodation. The standard does not change.', 0], ['What are the three UDL principles?', 'Multiple means of engagement, of representation, and of action and expression.', 0], ['What does "point of performance" mean?', 'The time and place where the behaviour must happen, and where support works best.', 2], ['First-line treatment for a child under six with ADHD?', 'Parent training in behaviour management, before medication (American Academy of Pediatrics).', 2], ['What are the two core areas of autism?', 'Differences in social communication and interaction, and restricted or repetitive patterns, including sensory differences.', 3], ['What is masking?', 'Hiding or compensating for autistic traits in order to fit in. It can delay diagnosis and is exhausting.', 3], ['About how many people worldwide are autistic, according to WHO?', 'About 1 in 127 (2021 estimate).', 3], ['Do vaccines cause autism?', 'No. Extensive research from many countries shows they do not.', 3], ['Meltdown or tantrum: which one has a goal?', 'A tantrum. A meltdown is an involuntary response to overload.', 4], ['Does AAC stop a child from learning to speak?', 'No. It gives them a way to communicate now and does not hold back speech.', 4], ['What skill is most often weak in dyslexia?', 'Phonological awareness: hearing and working with the sounds in words.', 5], ['What sequence helps in teaching maths to a child with dyscalculia?', 'Concrete objects, then drawings, then numbers.', 5], ['Must someone lose consciousness to have a concussion?', 'No. Most people with concussion do not.', 6], ['Name four concussion red flags.', 'Any four: neck pain, seizure, loss of consciousness, repeated vomiting, worsening headache, limb weakness or tingling, double vision, increasing confusion.', 6], ['What are the four Rs after a suspected concussion at school?', 'Recognise, remove, refer, report.', 6], ['What is relative rest?', 'Light, symptom-limited daily activity with less screen time for 24 to 48 hours.', 7], ['When may contact training resume after concussion?', 'After symptoms have gone, including with exercise, and a health professional has given clearance.', 7], ['What does ABC stand for in behaviour records?', 'Antecedent, behaviour, consequence.', 8], ['What makes a goal SMART?', 'Specific, measurable, achievable, relevant, time-bound.', 8]
],
exercises: [
{ k: 'sort', t: 'Accommodation, modification or intervention?', g: ['Accommodation', 'Modification', 'Intervention'], i: [['A scribe writes down spoken answers', 0], ['Half the class objectives are removed', 1], ['Daily small-group phonics teaching', 2], ['Exam taken in a quiet room', 0], ['A simpler text at an earlier grade level', 1], ['Weekly lessons in using a planner', 2]] },
{ k: 'order', t: 'Put the return-to-sport steps in order', s: ['Symptom-limited daily activity', 'Aerobic exercise, light then moderate', 'Individual drills with no head-contact risk', 'Harder training without contact', 'Full-contact practice', 'Normal match play'] },
{ k: 'match', t: 'Match the difficulty to the best support', p: [['Cannot start a task', 'Do the first item together'], ['Overloaded by the noisy canteen', 'Arrive early or use headphones'], ['Loses place copying from the board', 'Give printed notes'], ['Still counts on fingers', 'Number line and concrete objects'], ['Headache after concussion', 'Quiet rest breaks']] },
{ k: 'case', t: 'Case: Yaw, age 9', q: 'Yaw speaks brilliantly in class discussion. His written work is two lines long, badly spelled and often torn up. His mother says he cries over homework. What might be going on, what would you record, and what would you try this week?', m: 'Yaw\'s strong speech beside weak writing suggests a specific difficulty with writing or reading. It is not proof, and a teacher should not diagnose. Record: samples of writing next to a transcript of his spoken answer, spelling patterns, how long he writes, when he tears work up (ABC notes), and reading accuracy. Check hearing, vision, and his skills in his strongest language. This week: let him dictate or record ideas, give a sentence frame, mark ideas apart from spelling, and shorten homework. Meet his mother, start with his strengths, share what you see and refer for assessment if targeted help does not shift things.' },
{ k: 'case', t: 'Rewrite the goal', q: 'Turn this into a SMART goal: "Efua will behave better and concentrate more in maths." Add the support that will help her reach it.', m: 'Example: "By 30 June, Efua will start her maths task within two minutes of the instruction in four lessons out of five, up from one in five, recorded on her daily report card." Support: the teacher does the first question with her, she has a visible timer and written steps, and each success earns specific praise and a point towards a reward agreed with home. A strong answer names an observable behaviour, a starting level, a target, a date and a way to measure.' },
{ k: 'case', t: 'Case: collision at football', q: 'Two students bang heads in a match. Kwame stands up slowly, looks blank and asks the score twice. He says he is fine and wants to play on. His coach agrees. Write what you say and do in the next hour.', m: 'Remove Kwame at once: dazed look, slow movement and repeated questions all suggest concussion. Say calmly to the coach, "Suspected concussion means no return today." Check the red flags, including neck pain, vomiting, worsening headache, weakness, seizure and drowsiness. Call emergency services if any appear. Keep someone with him. Phone his parents, advise a same-day medical check, and give them the red flags in writing. Record the time, what happened and what you saw. Check the other student too: two heads collided.' }
],
exam: [
['Which plan best reflects universal design for learning?', ['Offering text, audio and pictures to the whole class', 'Giving one struggling pupil an easier worksheet', 'Teaching each pupil only in a preferred style', 'Moving pupils with needs to a separate room'], 'UDL builds options in for everyone from the start.', 0],
['What drives movement between tiers in MTSS?', ['Regular progress data', 'A medical diagnosis', 'The parents\' income', 'The pupil\'s age'], 'Tiers respond to measured need and progress.', 0],
['Lina sets a pupil fewer and simpler learning objectives than the class. This is a', ['modification', 'accommodation', 'screening test', 'Tier 1 strategy'], 'What is to be learned has changed.', 0],
['A 16-year-old became inattentive for the first time last month. Why is ADHD unlikely?', ['Several symptoms must appear before age 12', 'ADHD occurs only in primary school pupils', 'ADHD always includes visible hyperactivity', 'ADHD must be confirmed by a blood test'], 'New inattention in adolescence points to other causes, such as mood, sleep or substance use.', 1],
['Which pupil with ADHD is most likely to be overlooked?', ['A quiet girl who daydreams and loses things', 'A boy who climbs on tables during lessons', 'A boy who shouts out answers constantly', 'A girl who runs out of the classroom'], 'The inattentive presentation disrupts no one, so it is often missed.', 1],
['ADHD is best described as difficulty with', ['regulating attention', 'overall intelligence', 'hearing instructions', 'wanting to succeed'], 'Attention can be strong for interesting tasks and weak for routine ones.', 1],
['Which daily report card target is best written?', ['Starts work within two minutes', 'Stops being disruptive', 'Has a better attitude', 'Is not lazy in class'], 'It is specific, positive and observable.', 2],
['Why does a visible timer help many pupils with ADHD?', ['It makes time something they can see', 'It adds pressure that improves memory', 'It removes the need for instructions', 'It replaces praise from the teacher'], 'Time sense is often weak. Making time external supports it.', 2],
['A parent asks whether to stop her son\'s ADHD medicine. The teacher should', ['share observations and refer her to the prescriber', 'advise a trial week without the medicine', 'suggest halving the dose on school days', 'say that medicine is rarely needed at his age'], 'Treatment decisions belong to the family and clinician.', 2],
['Which is a restricted or repetitive feature of autism?', ['Strong distress at small changes in routine', 'Difficulty with back-and-forth conversation', 'Limited use of gesture and expression', 'Trouble understanding friendships'], 'The other three belong to social communication.', 3],
['Ama copes all day at school and collapses in tears at home. This may reflect', ['masking', 'dyscalculia', 'poor discipline', 'a learning style'], 'Hiding difficulties all day is exhausting.', 3],
['Which statement about the causes of autism is correct?', ['Many genetic and environmental factors contribute', 'Childhood vaccines are a proven cause', 'Cold or distant parenting is the main cause', 'It is caused by too much screen time'], 'Vaccine and parenting claims have been firmly rejected by research.', 3],
['Which instruction is clearest for an autistic pupil?', ['"Sam, put your book in your bag."', '"Sam, can you get yourself together?"', '"Let\'s all pull our socks up now."', '"Would anyone like to tidy up?"'], 'It is literal, direct and begins with the name.', 4],
['After a meltdown, the most useful next step is to', ['identify the trigger and adjust the plan', 'have the pupil apologise to the class', 'remove a favourite activity for a week', 'avoid mentioning it to anyone at home'], 'Meltdowns come from overload, so prevention means changing the load.', 4],
['A pupil reads poorly in English, her third language. What should happen first?', ['Check her skills in her strongest language', 'Record a diagnosis of dyslexia in her file', 'Provide coloured overlays for reading', 'Move her down one school year'], 'Limited exposure to a language must be ruled out.', 5],
['Which sign points most to dyscalculia?', ['Unsure which of 7 and 9 is larger', 'Reads fluently but recalls little', 'Reverses the letters b and d at age 5', 'Dislikes working in noisy rooms'], 'Weak sense of quantity is central to dyscalculia.', 5],
['Which is a concussion red flag?', ['Repeated vomiting', 'Mild tiredness', 'Dislike of bright light', 'Feeling a little foggy'], 'Repeated vomiting needs emergency care. The others are common symptoms.', 6],
['Which statement about concussion is true?', ['A normal scan does not rule it out', 'It needs a direct blow to the head', 'It always causes loss of consciousness', 'Symptoms always appear within a minute'], 'Concussion changes function and routine scans are usually normal.', 6],
['During step 2 of return to sport, a headache rises from 1 to 5 out of 10. The student should', ['stop and try again the next day', 'push on until the session ends', 'move on to non-contact training', 'rest in a dark room for two weeks'], 'More than a 2-point rise is more than mild worsening.', 7],
['Which must come first after a concussion?', ['Full return to learning', 'Full-contact practice', 'Competitive match play', 'Non-contact team training'], 'Full return to school should come before full return to sport.', 7],
['In an ABC record, "asked to read aloud" is the', ['antecedent', 'behaviour', 'consequence', 'function'], 'It is what happened just before the behaviour.', 8],
['What is the best opening for a meeting with a worried parent?', ['Something specific the child does well', 'The child\'s lowest test scores', 'The label you suspect may apply', 'A list of rules the child has broken'], 'Starting with real strengths builds trust.', 8]
],
tips: [
['Study', 'Learn in contrasts', 'Put look-alikes side by side: accommodation and modification, meltdown and tantrum, symptom and red flag. Exams love these pairs.'], ['Study', 'Picture one real pupil', 'Attach each condition to someone you can imagine in a classroom. Stories hold facts better than lists.'], ['Classroom', 'Change one thing at a time', 'Try a single support for two weeks and note what happens. Five changes at once tell you nothing.'], ['Classroom', 'Seat for success', 'Near you, near a calm partner, away from doors and windows. Offer it as help and never as punishment.'], ['Classroom', 'Write instructions down', 'A small card on the desk helps the pupil with ADHD, the autistic pupil and the pupil with concussion alike.'], ['Families', 'Send good news first', 'One positive message home each week makes the hard conversations far easier.'], ['Exam', 'Watch for "first" and "best"', 'Several options may be reasonable. With a head injury, safety always comes first.'], ['Exam', 'Know your role', 'If an option has a teacher diagnosing or changing medicine, it is almost certainly wrong.']
],
reminders: [
['urgent', 'Head injury with a red flag is an emergency', 'Repeated vomiting, seizure, worsening headache, weakness or drowsiness: call emergency services (112 or 193 in Ghana).'], ['urgent', 'If in doubt, sit them out', 'No return to play on the day of a suspected concussion, whatever the student or coach says.'], ['', 'Teachers observe, they do not diagnose', 'Describe what you see. Leave labels to qualified professionals.'], ['', 'Check hearing and vision first', 'Simple problems with sight or hearing can imitate inattention and reading difficulty.'], ['', 'Medication decisions belong to the prescriber', 'Report what you observe and refer questions on.'], ['', 'Protect privacy', 'Do not discuss a learner\'s condition in the staff room, in class or on WhatsApp groups.'], ['', 'Behaviour communicates', 'Ask what the child gains or avoids before deciding on a consequence.']
]
});

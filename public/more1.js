// Further lessons. unit(courseId, unitTitle, lessons). Each lesson:
// [title, minutes, goal, body, 'term: meaning | term: meaning', [question, CORRECT, wrong, wrong, wrong, why], [[card front, card back], ...]]
// Always append new units and lessons at the end, so saved progress keeps matching.
window.unit = (id, title, list) => {
  const c = window.COURSES.find(c => c.id === id); c.units ||= [{ t: 'Foundations', from: 0, to: c.lessons.length }];
  c.units.push({ t: title, from: c.lessons.length, to: c.lessons.length + list.length });
  for (const [t, min, goal, body, terms, [q, a, b, d, e, why], cards] of list) {
    const i = c.lessons.length;
    c.lessons.push({ t, min, goal, body, terms: terms.split(' | ').map(x => { const k = x.indexOf(': '); return [x.slice(0, k), x.slice(k + 2)]; }), check: [q, [a, b, d, e], why] });
    c.cards.push(...cards.map(x => [...x, i])); c.exam.push([q, [a, b, d, e], why, i]);
  }
};
unit('school', 'ADHD and behaviour in depth', [
['ADHD in girls and women', 7, 'Recognise the presentations that are most often missed.', `
Boys are diagnosed with ADHD more often than girls in childhood. By adulthood the gap is much smaller. That suggests many girls are missed, not that they are unaffected.
## Why girls are overlooked
- Inattentive symptoms are quieter than running and shouting.
- Many girls work twice as hard to hide disorganisation.
- Teachers may read distraction as shyness, and talkativeness as personality.
- Anxiety or low mood is noticed first, and treated alone.
## What it can look like
| Age | Common picture |
| Primary school | Daydreaming, unfinished work, losing things, over-talking |
| Secondary school | Late nights finishing tasks, tears, friendship trouble |
| Adulthood | Overwhelm, unpaid bills, exhaustion, feeling "lazy" |
## Hormones and life stages
Some women report that symptoms worsen before menstruation, after childbirth or around menopause. Research is still limited, but it is reasonable to ask. Pregnancy and breastfeeding need a planned review of any ADHD medicine with a specialist. Do not stop or continue by default.
## In the consultation
1. Ask about childhood, not only today: school reports help.
2. Ask what effort it takes to appear organised.
3. Screen for depression, anxiety, sleep loss, anaemia and thyroid disease.
4. Ask about safety: impulsivity raises the risk of accidents, unplanned pregnancy and exploitation.
!key Good marks do not exclude ADHD. Ask what the marks cost her.
`, 'Compensation: Extra effort or strategies that hide a difficulty. | Internalising: Distress turned inwards, as worry or low mood, and not shown as disruptive behaviour.',
['A 15-year-old girl gets good marks but works until 2 a.m. nightly, loses things and has been disorganised since age 7. What is the best response?', 'Assess for ADHD as well as mood and sleep', 'Exclude ADHD because her marks are good', 'Exclude ADHD because she is not hyperactive', 'Advise her to work harder in the daytime', 'Compensation can hide long-standing inattentive ADHD. Marks alone do not rule it out.'],
[['Why is ADHD often missed in girls?', 'Symptoms are more often inattentive, and effort or anxiety can mask them.'], ['Do good school marks exclude ADHD?', 'No. Ask how much effort they take and how long symptoms have been present.']]],
['ADHD in teenagers and adults', 8, 'Adapt your assessment as the condition changes with age.', `
ADHD begins in childhood but it does not always end there. Running and climbing fade. Restlessness moves inside, and disorganisation meets a world with more demands and fewer reminders.
## How symptoms change
| Childhood | Adult version |
| Leaves the seat | Feels driven, cannot relax |
| Blurts out answers | Interrupts, quits jobs or relationships suddenly |
| Loses pencils | Misses appointments and bills |
| Avoids homework | Puts off forms and paperwork |
## Risks to ask about
- Road traffic injury, especially in young drivers and motorcyclists
- Smoking, alcohol and other drugs
- Debt and job loss
- Unplanned pregnancy
- Depression, anxiety and self-harm
## Making the diagnosis later in life
Adults need five symptoms, not six, but there must be good evidence that several were present before age 12. Seek a parent's account or old reports. Be careful: sleep loss, depression, cannabis, thyroid disease and stress can all produce poor concentration in adults with no childhood history.
## Helping a teenager
1. See them alone for part of the visit, and explain confidentiality and its limits.
2. Let them choose one goal that matters to them.
3. Agree reminders they will really use, such as a phone alarm.
4. Discuss medicine openly. Many teenagers stop because they dislike how it feels.
5. Talk about not sharing tablets. It is unsafe and usually unlawful.
6. Plan the move to adult care early.
!warn New poor concentration in an adult, with no signs in childhood, is not ADHD until other causes are excluded.
`, 'Transition: The planned move from child to adult health services. | Diversion: Giving or selling a prescribed medicine to someone else.',
['A 34-year-old man asks for ADHD tablets. His poor concentration began six months ago, after his divorce. What should you do first?', 'Look for depression, poor sleep and substance use', 'Start a trial of treatment to test the idea', 'Diagnose adult-onset ADHD today', 'Request a brain scan to confirm ADHD', 'ADHD symptoms begin before age 12. A recent onset points to another cause.'],
[['How many symptoms does an adult need for an ADHD criterion set?', 'Five, with several present before age 12.'], ['What does hyperactivity often become in adults?', 'Inner restlessness and difficulty relaxing.']]],
['When ADHD comes with something else', 8, 'Look for the second condition every time.', `
In US survey data, about 78% of children with current ADHD had at least one other condition. If you stop at ADHD you will often miss what is hurting the child most.
## Common companions
| Condition | A clue |
| Learning disorder | Struggles even when calm and focused |
| Anxiety | Worry, headaches, avoidance, needs reassurance |
| Depression | Loss of interest, tearfulness, change in sleep |
| Oppositional defiant disorder | Persistent anger and defiance with adults |
| Autism | Social and sensory differences as well |
| Tic disorder | Sudden movements or sounds |
| Sleep problems | Snoring, late nights, hard to wake |
| Epilepsy | Blank spells, jerks |
## Which comes first?
A simple order helps:
1. **Safety first:** suicidal thoughts, abuse, seizures, substance use.
2. **Then the most impairing condition,** whichever it is.
3. **Then review.** Treating one often clears the view of the other.
A child who cannot read may look inattentive in every lesson that needs reading. A child who is anxious may be too busy scanning for danger to listen.
## Diagnostic overshadowing
This means blaming every new problem on a known diagnosis. "He is tired because of his ADHD." Perhaps he has anaemia. Treat each new symptom as new.
## Tics and stimulants
Tics do not automatically rule out stimulant treatment. Many children manage well, but tics should be recorded and followed. The decision belongs to the treating specialist.
!key Ask two questions at every ADHD review: "What else is going on?" and "What has changed?"
`, 'Comorbidity: Two or more conditions present in the same person. | Diagnostic overshadowing: Wrongly blaming new symptoms on an existing diagnosis.',
['A boy with ADHD becomes pale and tired over two months. His mother says, "It is his ADHD." What have you spotted?', 'Diagnostic overshadowing', 'Behavioural masking', 'Negative reinforcement', 'A normal ADHD course', 'A new symptom deserves a new assessment, here including anaemia.'],
[['What is diagnostic overshadowing?', 'Blaming new symptoms on a known diagnosis without assessing them.'], ['Treat ADHD or depression first when both are present?', 'Deal with safety first, then the most impairing condition, then review.']]],
['ADHD medicines explained', 9, 'Explain how the main medicines work and what to monitor.', `
Medicines for ADHD do not teach skills. They can lower the noise enough for skills to be learned.
## How they work
Attention networks in the prefrontal cortex rely on **dopamine** and **noradrenaline**. Most ADHD medicines raise the signal of one or both.
| Medicine | Main action | Onset |
| Methylphenidate | Blocks reuptake of dopamine and noradrenaline | Same day |
| Amfetamines | Increase release and block reuptake | Same day |
| Atomoxetine | Blocks noradrenaline reuptake | Several weeks |
| Guanfacine, clonidine | Stimulate alpha-2A receptors | Days to weeks |
## Common effects of stimulants
Reduced appetite, trouble falling asleep, headache, stomach ache, irritability as a dose wears off, and small rises in pulse and blood pressure. Growth can slow a little, which is why height and weight are plotted.
## Uncommon but important
- Chest pain, fainting or palpitations: stop and assess urgently
- New psychosis or mania
- Severe mood change or suicidal thoughts
- With atomoxetine: jaundice, dark urine
- Priapism (rare)
## Practical counselling
1. Give it with or after breakfast, and offer a good evening meal.
2. Avoid late doses.
3. Store it locked away, and count tablets if there is concern.
4. Do not crush long-acting forms unless the product allows it.
5. Never stop guanfacine or clonidine suddenly: blood pressure can rebound.
!warn Never combine stimulants with monoamine oxidase inhibitors. Always check the full medicine list, including herbal products.
!tip Availability differs by country, and some ADHD medicines are controlled. Check your national list and rules. Doses are left out here on purpose.
`, 'Stimulant: A medicine that raises dopamine and noradrenaline signalling, such as methylphenidate. | Rebound: Return or worsening of symptoms as a medicine wears off or is stopped.',
['Which ADHD medicine should never be stopped suddenly because blood pressure may rebound?', 'Clonidine', 'Methylphenidate', 'Atomoxetine', 'Melatonin', 'Alpha-2 agonists such as clonidine and guanfacine need gradual withdrawal.'],
[['Which two neurotransmitters do most ADHD medicines act on?', 'Dopamine and noradrenaline.'], ['Atomoxetine: how soon does it work?', 'It takes several weeks, unlike stimulants, which act the same day.']]],
['Oppositional and conduct problems', 8, 'Separate ordinary defiance from a disorder, and look behind the behaviour.', `
All children say no. A disorder is considered when the pattern is persistent, goes beyond what is expected for age and culture, and causes harm.
## Two diagnoses
| | Oppositional defiant disorder | Conduct disorder |
| Core | Angry mood, arguing, vindictiveness | Violating others' rights or major rules |
| Examples | Loses temper, blames others, annoys on purpose | Fighting, cruelty, theft, fire setting, truancy |
| Duration | At least 6 months | Pattern over 12 months |
## Look behind the behaviour
- Is he frightened, hungry, tired or being hurt?
- Can he hear, read and understand what is asked?
- Does he have ADHD, autism, trauma or depression?
- Who else in the home is struggling?
Aggression that begins suddenly needs a medical and safeguarding assessment.
## What helps
1. **Parent training programmes** have the best evidence for younger children. They teach warmth, praise, clear instructions and calm, consistent consequences.
2. **Problem-solving and social skills work** for older children.
3. **Family and multisystemic approaches** for serious problems in teenagers.
4. **Treat ADHD or depression** when present.
Medicine is not a first choice for conduct problems alone.
## Physical punishment
Beating may stop a behaviour for a moment. Research links it with more aggression, poorer mental health and damaged trust, not better behaviour. Offer parents something else to do, not only criticism: a short, calm consequence, and praise for the opposite behaviour.
!key Ask "What happened to this child, and what does the behaviour achieve?" before "What is wrong with this child?"
`, 'Oppositional defiant disorder: A lasting pattern of angry mood, defiance and vindictiveness. | Conduct disorder: A lasting pattern of violating others\' rights or major social rules.',
['Which treatment has the strongest evidence for a 5-year-old with oppositional behaviour?', 'Parent training', 'An antipsychotic', 'Individual insight therapy', 'Boarding school', 'Structured parent training programmes have the best evidence in young children.'],
[['Main difference between ODD and conduct disorder?', 'ODD centres on anger and defiance. Conduct disorder violates others\' rights or major rules.'], ['First-line help for a young child with conduct problems?', 'Parent training.']]]
]);
unit('school', 'Autism and development in depth', [
['Developmental milestones and delay', 9, 'Check development quickly and know the warning signs.', `
Development follows a sequence, but the timing varies. You are looking for a child who is far behind, uneven, or **losing** skills.
## Four domains
| Age | Movement | Hands | Language | Social |
| 6 weeks | Lifts head briefly | Follows with eyes | Startles to sound | Social smile |
| 6 months | Sits with support | Reaches, transfers | Babbles | Laughs |
| 12 months | Stands, may walk | Pincer grip | One or two words | Waves bye-bye |
| 18 months | Walks well | Builds 3 blocks | About 10 words or more | Points to share |
| 2 years | Runs | Scribbles | Two-word phrases | Parallel play |
| 3 years | Pedals a tricycle | Copies a circle | Sentences | Plays with others |
## Red flags
- No social smile by 3 months
- Not sitting alone by 9 months
- Not walking by 18 months
- Strong hand preference before 12 months (possible weakness on the other side)
- No words by 16 months, no two-word phrases by 24 months
- **Any loss of skills at any age**
## Correct for prematurity
Up to age two, use corrected age: actual age minus the weeks born early.
## Global developmental delay
The term is used for children **under five** with significant delay in two or more domains. It is a description, not a cause. Ask about pregnancy, birth, jaundice, seizures, meningitis or malaria, consanguinity, nutrition and stimulation at home.
## First steps
1. Test hearing and vision.
2. Measure head size, height and weight, and plot them.
3. Look at the face, skin and spine, and test tone and reflexes.
4. Check thyroid function, iron and other tests as the picture suggests.
5. Refer, and start stimulation and therapy while waiting.
!key Early help should not wait for a final diagnosis.
`, 'Corrected age: Age adjusted for weeks of prematurity, used up to about two years. | Global developmental delay: Significant delay in two or more domains in a child under five.',
['Which finding always needs prompt referral?', 'Loss of words a child used to say', 'Walking at 14 months', 'Playing alongside others at age 2', 'Mixing two languages at age 3', 'Losing skills is a red flag at any age. The others are within normal development.'],
[['By what age should a child walk alone?', 'By 18 months. Refer if not.'], ['What does strong hand preference before 12 months suggest?', 'Possible weakness of the other side, such as cerebral palsy.']]],
['Assessing autism step by step', 8, 'Follow a sound path from first concern to feedback.', `
There is no blood test or scan for autism. The diagnosis rests on history and observation by trained people, across more than one setting.
## Step 1: take the concern seriously
Parents are often right. "He will grow out of it" delays help. Write down exactly what they have noticed.
## Step 2: history
- **Social communication:** pointing to share, response to name, pretend play, conversation
- **Patterns:** repetitive movements, routines, interests, sensory reactions
- **Development:** first words, any regression
- **Medical:** seizures, sleep, feeding, bowels, hearing
- **Family:** autism, learning difficulty, epilepsy
## Step 3: observe
Offer simple toys. Does the child show you things? Look where you point? Respond to a smile? One quiet visit is not enough to exclude autism.
## Step 4: screen and refer
Use a tool that suits the age, such as M-CHAT-R/F at 16 to 30 months. Refer to a team: paediatrics, psychology or psychiatry, and speech and language therapy. Standardised tools such as ADOS-2 and ADI-R support the decision but do not replace judgement.
## Step 5: medical check
Hearing test for all. Look for skin signs of tuberous sclerosis, unusual features and head size. Genetic tests depend on findings and availability. EEG only if seizures or regression are suspected.
## Step 6: give feedback
1. Private room, enough time, both carers if possible.
2. Begin with the child's strengths.
3. Say the word clearly, and explain it in plain terms.
4. Correct blame: not vaccines, not parenting, not a curse.
5. Give one page with next steps, and a date to meet again.
!warn Warn families against "cures" such as chelation, bleach products or severe diets. They can cause serious harm.
`, 'Joint attention: Sharing interest in something with another person, for example by pointing and looking back. | ADOS-2: A structured observation used by trained assessors to support autism diagnosis.',
['Which test should every child with suspected autism have?', 'Hearing test', 'CT scan of the head', 'Food allergy panel', 'EEG', 'Hearing loss can imitate or worsen social and language difficulty. EEG is only for suspected seizures or regression.'],
[['What is joint attention?', 'Sharing interest with someone, such as pointing at a bird and looking back at them.'], ['Is there a blood test for autism?', 'No. Diagnosis rests on history and observation by trained people.']]],
['Autistic patients in your clinic', 8, 'Make a consultation work for an autistic child or adult.', `
Waiting rooms are loud, bright and unpredictable. For an autistic patient, reaching your chair may have used all their energy.
## Before the visit
- Offer the first or last appointment.
- Send photographs or a short description of what will happen.
- Ask the family what helps and what to avoid. Note it in the record.
## During the visit
1. Use the person's name and speak to *them*, not only to the carer.
2. Say what you will do, then do it. "First I listen to your chest. Then you can go."
3. Ask one clear question at a time and wait.
4. Let them hold or see the equipment first.
5. Examine in any position that works, even on the floor.
6. Firm touch is often easier than light touch. Ask.
## Pain may look different
An autistic person may show pain as aggression, self-injury, silence, poor sleep or refusing food. **A sudden change in behaviour is a physical symptom until shown otherwise.**
| Hidden cause | Look for |
| Dental pain | Hand in mouth, refusing food |
| Ear infection | Head banging, ear pulling |
| Constipation, reflux | Arching, restlessness after food |
| Seizures | Blank spells, falls |
| Urinary infection | New wetting |
| Injury or abuse | Bruises, fear |
## Consent and capacity
Do not assume that someone who does not speak cannot understand or decide. Use pictures, writing or a device. Capacity depends on the particular decision and the particular time.
!warn Avoid sedation or antipsychotics for new distressed behaviour until pain and illness have been looked for.
`, 'Reasonable adjustment: A change that lets a disabled person use a service on equal terms. | Capacity: The ability to understand, weigh and communicate a particular decision.',
['A non-speaking autistic boy of 10 starts hitting his jaw this week. What is the best first step?', 'Examine his mouth, ears and teeth for pain', 'Prescribe an antipsychotic', 'Tell his mother to ignore the behaviour', 'Increase his school hours', 'A sudden change in behaviour suggests pain or illness, and the jaw gives a clue.'],
[['Sudden behaviour change in an autistic patient means?', 'Look for pain or illness first: teeth, ears, bowel, urine, seizures, injury.'], ['Give two ways to adapt a consultation.', 'Any two: quiet slot, preview of steps, one question at a time, show equipment, extra time.']]],
['Health problems that travel with autism', 8, 'Screen for the problems that most affect daily life.', `
Families often ask less about "autism" than about sleep, food and fits. These are treatable, and treating them can change a household.
## Sleep
Trouble falling or staying asleep is very common. Begin with a steady routine, dim light, no screens before bed and a cool, quiet room. Check for pain, reflux, snoring and restless legs. Melatonin may be considered with specialist advice when behavioural steps fail.
## Epilepsy
More common in autistic people than in others, especially with intellectual disability. Onset peaks in early childhood and again in adolescence. Ask about blank spells, falls and night-time events.
## Feeding
Selective eating may be about texture, colour, smell or sameness. Check growth, anaemia and vitamin deficiencies. Offer new foods beside accepted ones without pressure. Refer if weight falls, the range is very narrow, or there is choking.
## Bowel problems
Constipation is common and can drive distress, poor sleep and soiling. Treat it early.
## Mental health
Anxiety and depression are frequent. Autistic people have a raised risk of suicidal thoughts, including those who speak fluently and appear to cope. Ask directly and use concrete words.
## Medicine for irritability
Risperidone and aripiprazole can reduce severe irritability in some children. They do **not** treat the core features of autism. Side effects include weight gain, sleepiness, raised glucose and lipids, and movement problems. They are for specialist use, after causes have been sought, for the shortest time that helps, with regular monitoring.
!key Ask four questions at every visit: sleep, food, fits, mood.
`, 'Pica: Eating things that are not food, such as soil. | Metabolic monitoring: Checking weight, blood pressure, glucose and lipids during antipsychotic treatment.',
['What do risperidone and aripiprazole treat in autism?', 'Severe irritability', 'Core social differences', 'Language delay', 'Sensory sensitivity', 'They may lessen severe irritability but do not change the core features of autism.'],
[['Four questions to ask at every autism review?', 'Sleep, food, fits and mood.'], ['What must be monitored on antipsychotics?', 'Weight, blood pressure, glucose, lipids and abnormal movements.']]],
['Intellectual disability', 8, 'Define intellectual disability and find treatable causes.', `
Intellectual disability has three parts:
1. **Significant limits in thinking and learning,** usually an IQ of about 70 or below on a suitable test
2. **Significant limits in adaptive skills:** communication, self-care, money, safety
3. **Onset during development**
Severity is judged by **adaptive function**, not by IQ alone.
| Level | Typical support |
| Mild | Can often live and work with some help |
| Moderate | Needs help with many daily tasks |
| Severe | Needs daily support |
| Profound | Needs full support for all care |
## Causes
- **Before birth:** Down syndrome, fragile X, alcohol, infections (rubella, CMV, Zika), iodine deficiency
- **Around birth:** lack of oxygen, extreme prematurity, severe jaundice, infection
- **After birth:** meningitis, cerebral malaria, head injury, lead, severe malnutrition and neglect
- **Often unknown**
Many of these can be prevented: vaccination, iodised salt, safe delivery, treating jaundice, avoiding alcohol in pregnancy.
## Do not miss
Congenital hypothyroidism is treatable and causes lasting harm if missed. Always check thyroid function, hearing and vision.
## Health care that is often missed
People with intellectual disability die younger, often from preventable causes. Watch for constipation, epilepsy, poor swallowing, dental disease, obesity, and thyroid and heart disease in Down syndrome. Offer the same screening and family planning advice as for anyone else, in a form they can use.
## Talk to the person
Use short sentences, pictures and time. Ask them to tell you back what you said.
!warn People with intellectual disability face a high risk of abuse. Ask privately, and take changes in behaviour seriously.
`, 'Adaptive function: Everyday skills in communication, self-care, social life and safety. | Fragile X syndrome: The most common inherited cause of intellectual disability.',
['How is the severity of intellectual disability mainly judged?', 'By adaptive function', 'By school marks', 'By head size', 'By age at diagnosis', 'DSM-5-TR bases severity on adaptive function, which determines support.'],
[['Three parts of the definition of intellectual disability?', 'Limited intellectual function, limited adaptive function, and onset during development.'], ['Which treatable cause must not be missed in infants?', 'Congenital hypothyroidism.']]],
['Speech and language disorders', 7, 'Tell speech from language, and know when to refer.', `
**Speech** is making sounds. **Language** is using and understanding words. A child may have trouble with one, the other or both.
| Problem | What you hear |
| Speech sound disorder | Hard to understand, sounds swapped or missing |
| Developmental language disorder | Few words, short sentences, poor grammar or understanding |
| Stuttering | Repeated sounds, long sounds, blocks |
| Social communication disorder | Trouble with conversation, without repetitive patterns |
| Selective mutism | Speaks at home, silent at school |
## Developmental language disorder
It affects roughly 1 in 14 children, yet few people have heard of it. Such children may be labelled lazy or naughty because they do not follow what is said. It often travels with dyslexia and ADHD.
## How clear should speech be?
A rough guide to how much a stranger understands: about half at 2 years, three quarters at 3, nearly all at 4.
## Multilingual children
Learning two or three languages does **not** cause language disorder. Mixing languages is normal. Count words across *all* languages. A true disorder shows up in every language the child uses. Tell parents to speak the language they speak best.
## Always check
1. Hearing, including past ear infections
2. Mouth and palate
3. Social interest: could this be autism?
4. General development
5. Exposure: who talks and reads with the child?
## Stuttering
Many young children stutter for a time and stop. Refer if it lasts more than six months, starts after about age three and a half, worsens, causes distress, or runs in the family. Advise adults to slow their own speech, wait and listen. "Slow down and think" does not help.
!tip "Tongue-tie" is blamed for much late talking. It seldom explains a delay in language.
`, 'Developmental language disorder: Lasting difficulty with understanding or using language without another clear cause. | Selective mutism: Consistent failure to speak in certain settings while speaking normally in others.',
['A 3-year-old uses 40 words in Twi and 40 in English, mixes them, and understands both. What do you advise?', 'This is typical: keep using both languages', 'Stop one language until he is five', 'Refer for tongue-tie release', 'Diagnose a language disorder', 'Words are counted across languages, and mixing is normal in multilingual children.'],
[['Speech or language: a child who cannot follow instructions?', 'Language (understanding).'], ['Does growing up multilingual cause language disorder?', 'No. A true disorder shows in all of the child\'s languages.']]],
['Clumsiness: coordination disorder', 6, 'Recognise coordination disorder and exclude neurological disease.', `
Some children are described as clumsy for years before anyone asks why. **Developmental coordination disorder** (DCD), sometimes called dyspraxia, affects around 5 to 6% of school-age children.
## What you may see
- Late to button, tie laces or use cutlery
- Drops things, bumps into furniture
- Slow, painful or untidy handwriting
- Avoids sport, and is teased for it
- Tired after ordinary school tasks
## The definition
Motor skills are well below what is expected for age, despite chances to learn. They interfere with daily life, began early, and are not explained by a neurological condition, poor sight or intellectual disability.
## Red flags for something else
| Finding | Consider |
| **Getting worse** or losing skills | Muscle disease, tumour, metabolic disease |
| Climbs up his own legs to stand (Gowers' sign) | Muscular dystrophy |
| One side affected | Cerebral palsy, stroke |
| Headache, morning vomiting, unsteady | Brain tumour |
| Absent reflexes | Nerve disease |
A boy who walks late, falls often and has large calves needs a **creatine kinase** test for Duchenne muscular dystrophy.
## What helps
1. Task-specific practice: train the real skill in small steps.
2. Occupational therapy or physiotherapy.
3. Pencil grips, typing, extra time.
4. Easy fasteners, sloped writing board.
5. Activities with less team pressure, such as swimming or cycling.
!key DCD is stable or slowly improves. If a child is getting worse, it is not DCD.
`, 'Developmental coordination disorder: Motor skills well below expected for age, without a neurological cause. | Gowers\' sign: Using the hands to climb up the legs when rising, which suggests hip weakness.',
['A 5-year-old boy falls more each month and pushes on his thighs to stand up. The next test is', 'creatine kinase', 'a handwriting assessment', 'an IQ test', 'a hearing test', 'Progressive weakness with Gowers\' sign suggests muscular dystrophy.'],
[['What single feature rules against DCD?', 'Getting worse or losing skills.'], ['What does Gowers\' sign suggest?', 'Weakness of the hip muscles, as in Duchenne muscular dystrophy.']]],
['Tics and Tourette syndrome', 6, 'Explain tics calmly and decide who needs treatment.', `
A **tic** is a sudden, rapid, repeated movement or sound. It is often preceded by an uncomfortable urge, a little like needing to sneeze. A person can hold it back for a while, but the urge builds.
| | Simple | Complex |
| Motor | Blinking, shrugging | Touching, jumping |
| Vocal | Sniffing, throat clearing | Words, phrases |
## Diagnoses
- **Provisional tic disorder:** less than one year
- **Persistent motor or vocal tic disorder:** one type, more than one year
- **Tourette syndrome:** two or more motor tics **and** at least one vocal tic at some time, for more than one year, beginning before 18
Swearing tics (coprolalia) affect only a minority. They are not needed for the diagnosis.
## Natural course
Tics usually begin around 4 to 6 years, are worst around 10 to 12, and improve in most people by adulthood. They come and go. Stress, tiredness and excitement make them worse. Being told to stop does too.
## Not tics
Seizures (awareness may be lost), chorea (flowing movements: think rheumatic fever), drug effects, and functional tic-like movements that start suddenly in a teenager. Chorea in a child needs a throat, heart and joint assessment.
## Management
1. Explain and reassure child, family and school.
2. Ask everyone to ignore the tics.
3. Look for ADHD and OCD, which often trouble the child more than the tics.
4. If tics cause pain or distress: behavioural therapy (CBIT or habit reversal).
5. Medicine only for severe tics, under specialist care.
!warn New, flowing, restless movements in a child may be Sydenham's chorea after a streptococcal infection. Examine the heart.
`, 'Premonitory urge: The uncomfortable feeling before a tic, relieved by doing it. | CBIT: Comprehensive behavioural intervention for tics, which trains a competing response.',
['Which is required for Tourette syndrome?', 'Several motor tics and at least one vocal tic for over a year', 'Uncontrolled swearing at least once a week', 'An abnormal EEG during the movements', 'Onset after the age of 18', 'Coprolalia is uncommon and not required. Onset is before 18.'],
[['Which two conditions often accompany Tourette syndrome?', 'ADHD and OCD.'], ['When are tics usually at their worst?', 'Around 10 to 12 years, with improvement in most by adulthood.']]]
]);
unit('school', 'Brain, body and learning', [
['Inside a concussion', 7, 'Explain why the brain is vulnerable after concussion.', `
In a concussion the brain moves and twists inside the skull. Axons stretch. The structure usually survives, but the chemistry is disturbed.
## The energy crisis
1. Stretched membranes leak. Potassium flows out, and sodium and calcium flow in.
2. Glutamate is released and excites more cells.
3. Pumps work overtime to restore balance and burn a great deal of energy.
4. At the same time, blood flow may fall.
5. Demand rises while supply drops. That gap is the **energy crisis**.
This helps explain fogginess, fatigue and sensitivity to effort. It also explains why a second injury too soon can be worse.
## Why scans are normal
CT shows blood and broken bone. It does not show ion shifts or stretched axons. A normal CT excludes many emergencies. It does **not** exclude concussion.
## Symptoms in clusters
| Cluster | Examples |
| Physical | Headache, nausea, light and noise sensitivity |
| Vestibular and visual | Dizziness, blurred vision, poor balance |
| Cognitive | Fog, slow thinking, forgetfulness |
| Emotional | Irritability, sadness, worry |
| Sleep | Too much, too little, trouble falling asleep |
Finding the main cluster guides treatment: vestibular therapy for dizziness, sleep advice for insomnia.
## Second impact syndrome
A rare and debated condition in which a second blow, before recovery, is followed by rapid brain swelling. Mostly reported in young athletes. Rare or not, the action is the same: no return while symptoms remain.
## Children are not small adults
Weaker necks, larger heads for their bodies and developing brains may all play a part. Recovery often takes longer: up to about four weeks.
!key Normal scan, abnormal function: that is the usual picture of concussion.
`, 'Energy crisis: The mismatch after concussion between high energy demand and reduced supply. | Second impact syndrome: Rare, rapid brain swelling after a second injury before recovery.',
['Why is a CT usually normal in concussion?', 'The change is mainly in function, not visible structure', 'The scan is done too late to show the bleed', 'The injury affects only the neck', 'The brain heals within one hour', 'CT shows blood and fractures. Concussion disturbs ions, energy and axons.'],
[['What is the energy crisis after concussion?', 'High demand for energy while blood flow and supply are reduced.'], ['Name the five concussion symptom clusters.', 'Physical, vestibular and visual, cognitive, emotional, sleep.']]],
['When concussion symptoms persist', 7, 'Assess and treat symptoms that last beyond four weeks.', `
Most people recover within weeks. When symptoms last longer than about four weeks, the answer is seldom "more rest". It is a careful search for what is keeping them going.
## Common drivers
| Driver | Clue | Help |
| Neck injury | Pain on turning, headache from the neck | Physiotherapy |
| Vestibular problem | Dizzy with head movement | Vestibular rehabilitation |
| Vision problem | Blurring when reading | Eye assessment |
| Migraine | Throbbing, nausea, family history | Migraine care |
| Poor sleep | Late nights, naps | Sleep routine |
| Low mood, anxiety | Loss of interest, fear of activity | Talking therapy |
| Medicine overuse | Painkillers on many days a month | Planned reduction |
| Deconditioning | Weeks of inactivity | Graded exercise |
## Assessment
1. Re-take the history. Was it truly a concussion? Were there earlier ones?
2. Examine nerves, balance, eye movements and neck.
3. Screen mood and sleep.
4. Ask about school pressure, compensation and family worry without blame.
5. Scan if there are red flags or the picture is getting worse.
## Treatment
Light aerobic exercise that does not bring on more than mild symptoms speeds recovery in many people. Combine it with a plan for school and treatment of each driver. A team approach works best.
## Explain it well
Tell the patient: "Your symptoms are real. The first injury has settled, but several things are now keeping them going, and we can treat each one." Expecting recovery helps recovery. Repeated warnings about permanent damage do the opposite.
!warn Worsening headache, new weakness, seizures, drowsiness or repeated vomiting weeks later may mean a chronic subdural haematoma. Scan urgently.
`, 'Persisting symptoms: Concussion symptoms that last beyond about four weeks. | Medication-overuse headache: Headache kept going by frequent use of painkillers.',
['Six weeks after concussion a student has dizziness when she turns her head, but is otherwise improving. Best plan?', 'Refer for vestibular rehabilitation', 'Four more weeks of bed rest', 'Repeat CT every week', 'Tell her she has permanent damage', 'Dizziness with head movement suggests a treatable vestibular driver.'],
[['Concussion symptoms are called persisting after how long?', 'About four weeks.'], ['Name three treatable drivers of persisting symptoms.', 'Any three: neck, vestibular, vision, migraine, sleep, mood, painkiller overuse, deconditioning.']]],
['Moderate and severe brain injury', 9, 'Grade severity, prevent secondary injury and support return to school.', `
The first blow is over in a moment. Much of the harm that follows can be prevented.
## Grading by Glasgow Coma Scale
| GCS | Severity |
| 13 to 15 | Mild |
| 9 to 12 | Moderate |
| 3 to 8 | Severe: airway at risk |
GCS adds eye opening (4), verbal response (5) and motor response (6). Always record the three parts. The motor score tells you most.
## Primary and secondary injury
**Primary:** bruising, tearing and bleeding at impact. **Secondary:** harm over the following hours from low oxygen, low blood pressure, swelling, seizures, fever, and high or low glucose. Your job is to prevent the second.
## Bleeds to know
| Bleed | Typical story |
| Extradural | Blow to the temple, a clear spell, then rapid decline |
| Acute subdural | High-force injury, unconscious early |
| Chronic subdural | Older or alcohol-dependent, slow confusion over weeks |
| Subarachnoid | Severe headache, stiff neck |
## Signs of rising pressure
Falling GCS, vomiting, one pupil dilating, then slow pulse with high blood pressure and irregular breathing (**Cushing's response**, a late sign).
## Immediate care
1. Airway with neck protection, and oxygen
2. Keep blood pressure up. A single low reading worsens outcome
3. Head raised to 30 degrees if safe
4. Treat seizures, fever and low glucose
5. Urgent CT and early neurosurgical contact
## Afterwards
Attention, memory, speed, mood and self-control are often affected even when the person walks and talks well. Teachers may see "laziness". A written plan, shorter days, one task at a time and memory aids make return possible.
!key Two preventable killers after head injury: low oxygen and low blood pressure.
`, 'Secondary brain injury: Further damage after impact, from causes such as low oxygen or low blood pressure. | Cushing\'s response: High blood pressure, slow pulse and irregular breathing: a late sign of high intracranial pressure.',
['A man is knocked out, wakes and talks, then becomes unconscious two hours later with one large pupil. Suspect', 'extradural haematoma', 'simple concussion', 'migraine', 'chronic subdural haematoma', 'A clear spell followed by rapid decline is the classic extradural story.'],
[['GCS range for severe brain injury?', '3 to 8.'], ['Name two preventable causes of secondary brain injury.', 'Low oxygen and low blood pressure.']]],
['Epilepsy at school', 9, 'Give correct seizure first aid and plan for school.', `
A seizure is a burst of abnormal electrical activity. Epilepsy is a tendency to have unprovoked seizures. It is a brain condition. It is not contagious and it is not a spiritual punishment.
## Seizures teachers may miss
| Type | What it looks like |
| Absence | Blank stare for seconds, many times a day |
| Focal with impaired awareness | Confused, lip smacking, fumbling |
| Myoclonic | Sudden jerks, often in the morning |
| Generalised tonic-clonic | Stiffening, jerking, loss of awareness |
## First aid for a tonic-clonic seizure
1. Note the time.
2. Clear hard objects away and cushion the head.
3. **Do not** hold them down. **Do not** put anything in the mouth, including a spoon.
4. When jerking stops, roll onto the side and check breathing.
5. Stay until fully awake.
## Call for emergency help if
- it lasts **more than 5 minutes**
- another follows without recovery
- it is the first seizure
- there is injury, pregnancy, diabetes or trouble breathing
- it happened in water
A seizure over 5 minutes is treated as **status epilepticus**.
## Learning and epilepsy
Seizures, medicines, sleep loss, stigma and the cause itself can all affect learning and mood. Ask about memory, tiredness and friends. Do not ban the child from all activities. Swimming and climbing need one-to-one supervision.
## Medicines
Missing doses is a common trigger. **Valproate** carries a high risk of birth defects and developmental problems, so it must be avoided in girls and women who could become pregnant unless there is no suitable alternative and strict precautions are in place.
!warn In a child with fever and seizures, think of malaria and meningitis, and check glucose.
`, 'Status epilepticus: A seizure lasting over 5 minutes, or repeated seizures without recovery between them. | Unprovoked seizure: A seizure without an immediate cause such as fever, injury or low glucose.',
['A pupil has been jerking for six minutes. What do you do?', 'Treat it as an emergency and call for help now', 'Wait until ten minutes have passed', 'Put a spoon between the teeth', 'Hold the arms and legs firmly', 'Beyond five minutes it is treated as status epilepticus.'],
[['When does a seizure become status epilepticus?', 'After 5 minutes, or with repeated seizures without recovery between.'], ['Two things never to do during a seizure?', 'Hold the person down, or put anything in the mouth.']]],
['Sickle cell disease and learning', 8, 'Connect sickle cell disease with school difficulty and stroke prevention.', `
A pupil with sickle cell disease who falls behind may not simply be "often absent". The disease can injure the brain without any obvious stroke.
## Silent cerebral infarcts
These are small areas of damage seen on MRI in someone with no history of stroke and a normal neurological examination. They are the most common permanent brain injury in sickle cell anaemia, found in about 39% of children by age 18 (American Society of Hematology). They are linked with poorer attention, memory, planning and school performance.
## Why learning suffers
| Cause | Effect |
| Silent or overt stroke | Attention, memory, planning |
| Severe anaemia | Tiredness, slow processing |
| Pain and admissions | Missed lessons |
| Poor sleep, low oxygen at night | Daytime sleepiness |
| Hearing loss | Misses instructions |
| Stigma and low mood | Withdrawal |
## Preventing stroke
Children with HbSS or HbS-beta-zero thalassaemia should have yearly **transcranial Doppler** screening from age 2 to 16. Abnormal flow means high risk. Regular transfusion greatly lowers that risk. The Society's 2020 guideline also recommends screening with hydroxyurea for primary prevention where resources are limited.
## When to act fast
Sudden weakness, facial droop, speech trouble, seizure, severe headache or altered consciousness in a child with sickle cell disease is a **stroke until shown otherwise**. Transfer immediately. Exchange transfusion may be needed.
## School plan
1. Free access to water and toilets
2. Avoid cold, heat and exhausting exercise
3. Fever plan: 38°C or above needs same-day care
4. Catch-up work after admissions
5. Early assessment if marks fall
!key Falling marks in a child with sickle cell disease is a neurological symptom. Investigate it.
`, 'Silent cerebral infarct: Brain infarction seen on MRI without a history of stroke or focal signs. | Transcranial Doppler: Ultrasound of blood flow in the brain arteries, used to find children at high risk of stroke.',
['A 9-year-old with HbSS has falling marks and a normal examination. What is an important possibility?', 'Silent cerebral infarct', 'Laziness', 'Normal ageing', 'A learning style mismatch', 'Silent infarcts are common in sickle cell anaemia and cause learning difficulty without focal signs.'],
[['Which screening test finds children with sickle cell anaemia at high risk of stroke?', 'Transcranial Doppler, yearly from age 2 to 16.'], ['What is a silent cerebral infarct?', 'An infarct seen on MRI without a history of stroke or focal signs.']]]
]);

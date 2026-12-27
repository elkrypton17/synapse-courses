// Course 3. Correct answers / correct order are always written first; the page shuffles them.
(window.COURSES = window.COURSES || []).push({
id: 'cognition', short: 'Cognition and the brain', title: 'Introduction to Cognitive Psychology and Neuropsychology',
blurb: 'How we attend, remember, speak and decide, and what the brain reveals when something goes wrong.',
outcomes: ['Explain the main models of attention, memory, language and decision making', 'Locate key brain regions and state what each contributes', 'Interpret classic cases and experiments, including their limits', 'Describe how neuropsychologists assess and support people with brain injury'],
lessons: [
{ t: 'What cognitive psychology studies', min: 9, goal: 'Explain how scientists study a mind they cannot see.', body: `
Cognitive psychology studies how we take in, keep, change and use information. **Neuropsychology** studies how those abilities depend on the brain, often by learning from people with brain injury.
## A short history
- **1879:** Wilhelm Wundt opens a psychology laboratory in Leipzig. Early researchers relied heavily on introspection, asking people to report their own experience.
- **1885:** Hermann Ebbinghaus measures his own forgetting using nonsense syllables.
- **1910s to 1950s:** Behaviourists argue that science should study only what can be observed.
- **1950s and 60s:** The *cognitive revolution*. Miller, Chomsky, Broadbent, Neisser and others show that behaviour cannot be explained without mental processes. The computer supplies a new metaphor.
## The information-processing view
1. Input from the senses
2. Attention selects
3. Working memory holds and manipulates
4. Long-term memory stores
5. A response is chosen
It is a helpful sketch. Real brains work in parallel, and expectation shapes even the first step.
**Bottom-up processing** starts with the data: edges, sounds, colours. **Top-down processing** starts with knowledge and expectation. You can raed tihs because top-down knowledge fills the gaps.
## How to measure the invisible
| Method | What it shows | Main limit |
| Reaction time and accuracy | Speed and difficulty of mental steps | Indirect |
| EEG | Electrical activity, to the millisecond | Poor at showing where |
| fMRI | Blood-oxygen changes, to the millimetre | Slow, and correlational |
| Lesion studies | What fails when an area is damaged | Damage is rarely neat |
| TMS | What changes when an area is briefly disrupted | Reaches mainly the surface |
!key fMRI shows areas that are *active during* a task. Lesion studies and TMS come closer to showing which areas are *necessary* for it.
## Dissociation: neuropsychology's sharpest tool
If patient A has lost ability X but kept Y, that is a **single dissociation**. Perhaps X is just harder. If patient B has lost Y but kept X, we have a **double dissociation**, which is strong evidence that X and Y depend on partly separate systems.
`, terms: [['Top-down processing', 'Using knowledge and expectation to interpret input.'], ['Bottom-up processing', 'Building perception from the incoming sensory data.'], ['Double dissociation', 'Two patients with opposite patterns of loss, suggesting separate systems.'], ['fMRI', 'Functional MRI: tracks brain activity through changes in blood oxygen.']],
check: ['Patient A understands speech but cannot produce it. Patient B speaks fluently but cannot understand. Together they show a', ['double dissociation', 'single dissociation', 'top-down process', 'placebo effect'], 'Opposite patterns in two patients suggest that production and comprehension rely on partly separate systems.'] },

{ t: 'A tour of the brain', min: 12, goal: 'Locate the lobes and say what each one contributes.', brain: true, body: `
The adult brain weighs about 1.3 to 1.4 kg and holds roughly 86 billion neurons. Tap the regions above, then read on.
## The four lobes
| Lobe | Main contributions | Damage may cause |
| Frontal | Planning, control, movement, speech output | Poor judgement, weakness on the opposite side |
| Parietal | Touch, space, attention, number | Neglect, trouble with calculation |
| Temporal | Hearing, language meaning, memory, objects and faces | Poor memory, poor comprehension |
| Occipital | Vision | Loss of part of the visual field |
## Deep structures
- **Hippocampus:** forms new conscious memories, and maps space
- **Amygdala:** emotional significance, especially threat
- **Thalamus:** relay station for most senses (smell is the exception)
- **Hypothalamus:** hunger, temperature, hormones
- **Basal ganglia:** starting movement, habits, reward learning
- **Cerebellum:** timing, balance, smooth movement, and some thinking
- **Brainstem:** breathing, heartbeat, wakefulness
## How neurons talk
Within a neuron the signal is electrical: the **action potential**, which is all-or-nothing. Between neurons it is usually chemical: **neurotransmitters** cross the **synapse**. Myelin insulates axons and speeds the signal.
| Neurotransmitter | Often linked with |
| Glutamate | Main excitatory signal, learning |
| GABA | Main inhibitory signal |
| Dopamine | Movement, motivation, reward learning |
| Serotonin | Mood, sleep, appetite |
| Acetylcholine | Memory, attention, muscle action |
| Noradrenaline | Alertness, stress |
## Two hemispheres
Each hemisphere controls the *opposite* side of the body. In most people the left leads in language, and the right contributes more to spatial attention and the melody of speech. They work together through the **corpus callosum**.
!warn "Left-brained" and "right-brained" personalities are a myth. So is the claim that we use only 10% of the brain.
## Plasticity
The brain changes with experience throughout life. Synapses that are used together strengthen, a process called **long-term potentiation**. Plasticity is greatest early in life, but adults keep it too, which is why rehabilitation works.
!key One area rarely equals one function. Functions come from *networks*, and an area joins several of them.
`, terms: [['Synapse', 'The junction where one neuron signals to another.'], ['Neurotransmitter', 'A chemical messenger released at the synapse.'], ['Plasticity', 'The brain\'s ability to change with experience or after injury.'], ['Corpus callosum', 'The large bundle of fibres that joins the two hemispheres.']],
check: ['After a stroke, a man cannot move his right arm and speaks with great effort. Which area is most likely affected?', ['Left frontal lobe', 'Right frontal lobe', 'Left occipital lobe', 'Cerebellum'], 'Movement is controlled by the opposite hemisphere, and speech output usually depends on the left frontal lobe.'] },

{ t: 'Perception and its failures', min: 10, goal: 'Follow the two visual pathways and define agnosia.', body: `
Sensation is detecting energy. Perception is making sense of it. Your eyes deliver a flat, shaky image with a hole in it, and your brain hands you a steady, solid world.
## From eye to brain
Light reaches the retina, where **rods** serve dim light and **cones** serve colour and detail. Signals travel through the thalamus to the **primary visual cortex (V1)** in the occipital lobe. Everything in your *left visual field* goes to the *right* hemisphere, and the other way round.
From there, two broad streams:
- **Ventral stream ("what"),** to the temporal lobe: identifies objects and faces
- **Dorsal stream ("where" or "how"),** to the parietal lobe: guides action and location
Patient **D.F.** had damage affecting the ventral stream. She could not say which way a slot was turned, yet could post a card through it correctly. Seeing for *knowing* and seeing for *doing* can come apart.
## Rules of grouping
The Gestalt psychologists described how we organise what we see:
- **Proximity:** near things belong together
- **Similarity:** like things belong together
- **Closure:** we complete missing parts
- **Continuity:** we follow smooth lines
- **Figure and ground:** we separate object from background
## Constancy
A door looks rectangular from any angle, and paper looks white in shade. The brain corrects for angle, distance and light. Illusions happen when a normally sensible rule meets an odd picture.
## When perception breaks
| Condition | What is lost | What remains |
| Visual agnosia | Recognising objects by sight | Vision itself, and naming by touch |
| Prosopagnosia | Recognising familiar faces | Knowing people by voice or clothes |
| Akinetopsia | Seeing motion | Seeing still objects |
| Blindsight | Awareness of part of vision | Some correct "guessing" there |
Prosopagnosia is linked with the **fusiform gyrus**, a region that responds strongly to faces. Some people have it from birth.
!key Agnosia is not blindness, and not forgetting names. The person sees the object but cannot connect the sight with its meaning.
`, terms: [['Ventral stream', 'The "what" pathway to the temporal lobe, for recognising objects.'], ['Dorsal stream', 'The "where" or "how" pathway to the parietal lobe, for guiding action.'], ['Agnosia', 'Failure to recognise things despite working senses.'], ['Prosopagnosia', 'Difficulty recognising familiar faces.']],
check: ['A woman cannot name a key by looking, but names it at once when she holds it. This suggests', ['visual agnosia', 'cortical blindness', 'severe amnesia', 'Broca\'s aphasia'], 'Touch works, so she knows what a key is and can say the word. The gap is between sight and meaning.'] },

{ t: 'Attention and executive control', min: 11, goal: 'Compare types of attention and explain what the Stroop effect shows.', body: `
Attention is selection. At any moment, far more reaches your senses than you can use.
## Types of attention
| Type | Everyday example |
| Selective | Following one voice at a party |
| Sustained | Watching a monitor for an hour |
| Divided | Cooking while talking |
| Alternating | Switching between notes and a lecture |
## Early or late selection?
**Broadbent** proposed an early filter that blocks unattended messages before their meaning is processed. But people often notice their own name in a conversation they were ignoring. **Treisman** suggested that unattended messages are turned *down*, not off. **Late-selection** theories say meaning is processed before selection. **Lavie's** load theory brings these together: when a task is demanding, there is little spare capacity and distraction falls.
## What we miss
- **Inattentional blindness:** in Simons and Chabris's 1999 study, about half of viewers counting basketball passes failed to notice a person in a gorilla suit.
- **Change blindness:** we miss large changes between two views.
!warn Phone use while driving takes attention away from the road even when it is hands-free.
## The Stroop effect
Naming the ink colour of the word RED printed in blue is slow. Reading is so automatic that it interferes. Overcoming it needs **inhibition**. Try it yourself in the exercises.
## Executive functions
Three core skills, often grouped together after Miyake's work:
1. **Inhibition:** holding back
2. **Updating:** refreshing working memory
3. **Shifting:** moving between rules
Planning and reasoning build on these. They depend on networks that include the **prefrontal cortex**, which goes on maturing into the mid-twenties.
**Phineas Gage** (1848) survived an iron rod through his frontal lobe. Reports describe marked changes in personality and planning. The story is often exaggerated, and evidence suggests that he recovered a good deal later in life.
## Neglect
After right parietal damage, some people ignore the *left* side of space. They leave food on the left of the plate, or draw half a clock. Their eyes work. Attention does not go there.
!key Multitasking on two demanding tasks is mostly rapid switching, and each switch costs time and accuracy.
`, terms: [['Selective attention', 'Focusing on one input while ignoring others.'], ['Inattentional blindness', 'Failing to notice something visible because attention is elsewhere.'], ['Stroop effect', 'Slower naming of ink colour when the word names a different colour.'], ['Hemispatial neglect', 'Failure to attend to one side of space, usually the left after right-hemisphere damage.']],
check: ['A man eats only the food on the right half of his plate, although his vision is normal. Where is the damage most likely?', ['Right parietal lobe', 'Left occipital lobe', 'Left frontal lobe', 'Cerebellum'], 'This is left-sided neglect, which usually follows right parietal damage.'] },

{ t: 'Memory: how it works', min: 12, goal: 'Map the memory systems and explain how encoding affects recall.', body: `
Memory has three stages: **encoding** (getting it in), **storage** (keeping it) and **retrieval** (getting it out). "I forgot" can mean failure at any of them.
## The multi-store model
Atkinson and Shiffrin (1968) described three stores:
| Store | Capacity | Duration |
| Sensory | Large | Under a second for sight, a few seconds for sound |
| Short-term | About 7 items, or nearer 4 chunks | About 20 to 30 seconds without rehearsal |
| Long-term | No known limit | Up to a lifetime |
**Chunking** stretches short-term memory. 0-2-4-1-9-5-7 is seven items. "024, 1957" is two.
## Working memory
Baddeley and Hitch replaced a passive store with a workspace:
- **Phonological loop:** the inner voice, for words and sounds
- **Visuospatial sketchpad:** the inner eye, for images and layout
- **Central executive:** directs attention
- **Episodic buffer** (added in 2000): binds it all together and links to long-term memory
Two verbal tasks compete. A verbal and a visual task compete much less. So a clear diagram with spoken explanation works, and reading slides aloud does not.
## Long-term memory
**Explicit (declarative):** you can state it.
- *Episodic:* your first day at school
- *Semantic:* Accra is the capital of Ghana
**Implicit (non-declarative):** you show it by doing.
- *Procedural:* riding a bicycle
- *Priming and conditioning*
## The case of H.M.
In 1953 Henry Molaison had parts of both medial temporal lobes removed, including much of the hippocampus, to treat epilepsy. Afterwards he could form almost no new conscious memories. Yet his short-term memory was fine, and he improved at mirror drawing day after day while believing he had never tried it. Explicit and procedural memory depend on different systems.
**Anterograde amnesia** is failure to form new memories. **Retrograde amnesia** is loss of older ones.
## Encoding that lasts
- **Depth:** thinking about meaning beats repeating the sound (Craik and Lockhart)
- **Self-reference:** link it to your own life
- **Context:** recall is easier when cues match those at encoding
!key Memory does not replay like a recording. Each time we recall, we rebuild, and the rebuild can change it.
`, terms: [['Working memory', 'A limited workspace that holds and manipulates information.'], ['Episodic memory', 'Memory for personal events in time and place.'], ['Semantic memory', 'Memory for facts and meanings.'], ['Anterograde amnesia', 'Inability to form new lasting conscious memories after an injury.']],
check: ['H.M. improved at mirror drawing but could not recall ever practising. What does this show?', ['Procedural and explicit memory are partly separate', 'The hippocampus stores all types of memory', 'Short-term memory depends on practice alone', 'Retrograde amnesia prevents any new learning'], 'Skill learning survived hippocampal damage, while new conscious memory did not.'] },

{ t: 'Forgetting, false memories and better learning', min: 11, goal: 'Turn memory research into a study routine that works.', body: `
Forgetting is not only failure. A mind that kept everything equally would struggle to find anything.
## Why we forget
- **Encoding failure:** it never went in
- **Decay:** traces may weaken with time
- **Interference:** *proactive*, where old gets in the way of new; *retroactive*, where new gets in the way of old
- **Retrieval failure:** it is there, but the cue is missing. The tip-of-the-tongue feeling is an example
Ebbinghaus found that forgetting is steep at first and then levels off. Each well-timed review makes the curve flatter.
## Memories can be wrong
**Loftus and Palmer (1974)** showed films of car crashes. People asked how fast the cars went when they *smashed* gave higher speeds than those asked about cars that *hit*. A week later, more of the "smashed" group remembered broken glass. There was none.
- **Misinformation effect:** information received afterwards alters a memory
- **Source confusion:** remembering the fact but not where it came from
- **Confidence is not proof.** Vivid, confident memories can be mistaken
!warn This matters for witnesses and for anyone interviewing children. Use open questions: "What happened?" and not "Did he push you?"
## Study methods, ranked by evidence
Dunlosky and colleagues (2013) reviewed ten common techniques.
| Usefulness | Technique |
| High | Practice testing, spaced practice |
| Moderate | Mixing topics, explaining why, self-explanation |
| Low | Re-reading, highlighting, summarising without training |
Re-reading feels good because the text becomes *familiar*. Familiar is not the same as able to recall. This is the **fluency illusion**.
## A routine you can use today
1. Read one lesson with full attention.
2. Close it. Write down everything you remember.
3. Check, and correct in another colour.
4. Do the flashcards the same evening.
5. Return after 1 day, 3 days, a week and two weeks.
6. Mix topics in the last week before the exam.
7. **Sleep.** Memories are strengthened during sleep.
!tip The flashcards here follow this pattern. Cards you know come back later, and cards you miss come back soon.
`, terms: [['Testing effect', 'Recalling information strengthens memory more than re-reading it.'], ['Spacing effect', 'Learning lasts longer when study is spread over time.'], ['Proactive interference', 'Old learning makes new learning harder to recall.'], ['Misinformation effect', 'Later information changes memory of an event.']],
check: ['You keep typing your old password when trying to recall the new one. This is', ['proactive interference', 'retroactive interference', 'the misinformation effect', 'anterograde amnesia'], 'Old learning gets in the way of new.'] },

{ t: 'Language and the brain', min: 10, goal: 'Distinguish Broca\'s, Wernicke\'s and other aphasias.', body: `
Language lets a small set of sounds carry any idea. It has layers: sounds (**phonology**), word parts (**morphology**), sentence structure (**syntax**), meaning (**semantics**) and use in context (**pragmatics**).
## How children learn it
Skinner stressed imitation and reinforcement. Chomsky argued that children produce sentences they have never heard, so some capacity must be built in. Most researchers today see an interaction of biology, statistical learning and social contact.
Typical steps: cooing, babbling at around 6 months, first words at around 12 months, two-word phrases by about 2 years. Growing up with several languages does not cause language disorder.
## Two classic areas
- **Broca's area,** left frontal lobe. In 1861 Paul Broca described a patient known as "Tan", who could say little else but understood much.
- **Wernicke's area,** left temporal lobe, linked with comprehension.
They are joined by a bundle of fibres called the **arcuate fasciculus**. Modern imaging shows a wider network, but the classic picture remains a useful guide.
## Aphasia
Aphasia is loss of language after brain damage, most often stroke. It is not loss of intelligence.
| Type | Speech | Understanding | Repeating |
| Broca's | Slow, effortful, few small words | Fairly good | Poor |
| Wernicke's | Fluent but often meaningless | Poor | Poor |
| Conduction | Fairly fluent | Good | Very poor |
| Global | Very limited | Poor | Poor |
An example of Broca's: "Son... school... uh... bus... two." An example of Wernicke's: "I went to the thing and they were all chairing the blue one, you know."
## Not the same as aphasia
- **Dysarthria:** weak or uncoordinated speech muscles
- **Apraxia of speech:** trouble planning speech movements
## Talking with someone who has aphasia
1. Face them, and reduce background noise.
2. Use short sentences and one idea at a time.
3. Give plenty of time. Do not rush to finish their words.
4. Use gesture, writing, pictures and yes-or-no questions.
5. Speak to them as an adult, not to their companion.
!warn Sudden trouble speaking may be a stroke. Remember **FAST**: Face drooping, Arm weakness, Speech difficulty, Time to call emergency services.
`, terms: [['Aphasia', 'Loss of language ability caused by brain damage.'], ['Syntax', 'The rules for combining words into sentences.'], ['Pragmatics', 'The use of language in social context.'], ['Arcuate fasciculus', 'Fibres that link the frontal and temporal language areas.']],
check: ['After a stroke, Mrs Boateng speaks smoothly but her words make little sense, and she does not follow instructions. This is most like', ['Wernicke\'s aphasia', 'Broca\'s aphasia', 'conduction aphasia', 'dysarthria'], 'Fluent, empty speech with poor comprehension points to Wernicke\'s aphasia.'] },

{ t: 'Thinking, deciding and bias', min: 10, goal: 'Spot common biases and reduce their effect on your own judgement.', body: `
We think with **concepts**. We often sort things by comparing them with a **prototype**, the typical example: a sparrow feels more like a "bird" than a penguin does.
## Solving problems
- **Algorithm:** a method that guarantees the answer, though it may be slow
- **Heuristic:** a shortcut that is usually good enough
- **Insight:** the sudden "aha"
Obstacles include **functional fixedness**, seeing an object only in its usual role, and **mental set**, sticking to a method that worked before.
## Two modes of thought
Kahneman popularised a distinction between **System 1**, which is fast, automatic and intuitive, and **System 2**, which is slow, effortful and deliberate. They are descriptions of processing, not two places in the brain.
!tip A bat and a ball cost 1.10 together. The bat costs 1.00 more than the ball. What does the ball cost? If 0.10 jumped to mind, that was System 1. The answer is 0.05.
## Heuristics and the errors they cause
| Shortcut or bias | What happens |
| Availability | Judging by how easily examples come to mind |
| Representativeness | Judging by resemblance and ignoring base rates |
| Anchoring | Being pulled towards the first number heard |
| Confirmation bias | Seeking evidence that supports what we think |
| Framing | "90% survive" feels better than "10% die" |
| Loss aversion | Losing 50 hurts more than gaining 50 pleases |
| Hindsight bias | "I knew it all along" |
| Sunk cost | Going on because of what has been spent |
## Emotion is part of reasoning
Damasio studied people with damage to the ventromedial prefrontal cortex. Their tested intelligence was good, yet their everyday decisions were poor. He proposed that emotional signals (**somatic markers**) help guide choices. In this view emotion often *helps* reasoning, though details of the theory are debated.
## Think more clearly
1. Ask, "What would change my mind?"
2. Look for the base rate before judging the story.
3. Decide on criteria before looking at the options.
4. Ask someone who disagrees with you.
5. Sleep on a large decision.
!key Knowing about biases does not make you immune. Checklists, second opinions and good procedures help more than willpower.
`, terms: [['Heuristic', 'A mental shortcut that is quick and usually good enough.'], ['Confirmation bias', 'Seeking and favouring evidence that fits existing beliefs.'], ['Availability heuristic', 'Judging how common something is by how easily examples come to mind.'], ['Functional fixedness', 'Seeing an object only in its usual use.']],
check: ['After news of a plane crash, Yaa thinks flying is more dangerous than driving. Which shortcut is at work?', ['Availability', 'Anchoring', 'Sunk cost', 'Functional fixedness'], 'Vivid, recent examples come easily to mind, so the event seems more common than it is.'] },

{ t: 'Neuropsychology in practice', min: 12, goal: 'Describe an assessment, common causes of impairment and principles of rehabilitation.', body: `
A clinical neuropsychologist links brain, behaviour and daily life. They ask: what is this person's pattern of strengths and difficulties, what could explain it, and what will help?
## What happens in an assessment
1. **Referral question:** "Can she return to work?"
2. **History:** education, language, health, mood, view of a relative
3. **Testing** across domains, often over several hours
4. **Interpretation** against people of similar age and education
5. **Feedback and recommendations** in plain words
| Domain | Example of a test |
| General ability | Wechsler scales (WAIS, WISC) |
| Attention and speed | Digit span, Trail Making A |
| Executive function | Stroop, Trail Making B, card sorting |
| Memory | Word lists, story recall |
| Language | Naming, verbal fluency |
| Visuospatial | Copying a complex figure, clock drawing |
| Quick screen | MoCA, MMSE |
!warn A screen is not a diagnosis. Tests built in one country may mislead in another. Schooling, language and familiarity with testing all affect scores, so suitable norms matter.
## Common causes of cognitive impairment
- **Stroke:** sudden. Effects depend on the area that lost its blood supply
- **Traumatic brain injury:** often attention, speed, memory and control
- **Alzheimer's disease:** gradual. New learning usually fails first
- **Vascular dementia:** often in steps, with slowed thinking
- **Frontotemporal dementia:** early change in behaviour or language
- **Lewy body dementia:** fluctuating alertness and visual hallucinations
- **Parkinson's disease:** movement first, often slowed thinking
- **Epilepsy, infection, tumour, alcohol**
**Delirium** is different: sudden confusion that comes and goes, usually from infection, medicines or illness. It is a medical emergency. Depression can also imitate dementia, and it can be treated.
## Rehabilitation
- **Restore:** repeated, targeted practice
- **Compensate:** diaries, phone alarms, labels, routines
- **Adapt:** change the setting, such as a quiet room and one task at a time
Goals should matter to the person: making tea safely or getting back to church. **Errorless learning** helps people with severe amnesia, because errors they cannot remember may still be repeated.
## Protecting the brain
**Cognitive reserve** helps explain why people with similar damage differ. Education, mentally active work and social life are linked with better resilience. So is care for the body: blood pressure, hearing, exercise, sleep, not smoking and helmets.
!key Test scores describe performance on one day. Combine them with history, observation and real life before drawing conclusions.
`, terms: [['Neuropsychological assessment', 'Structured testing and interview to link thinking and behaviour with brain function.'], ['Delirium', 'Sudden, fluctuating confusion caused by illness or medicines. A medical emergency.'], ['Cognitive reserve', 'The capacity to cope with brain damage, linked with education and activity.'], ['Errorless learning', 'Teaching that prevents mistakes, useful in severe amnesia.']],
check: ['An 80-year-old becomes confused overnight, clear by noon and confused again at dusk, with a fever. Suspect', ['delirium', 'Alzheimer\'s disease', 'frontotemporal dementia', 'normal ageing'], 'Sudden onset, fluctuation and fever point to delirium, which needs urgent medical care.'] }
],
cards: [
['Bottom-up versus top-down processing?', 'Bottom-up builds from sensory data. Top-down uses knowledge and expectation.', 0], ['What does a double dissociation suggest?', 'That two abilities rely on partly separate brain systems.', 0], ['EEG or fMRI: which has better timing?', 'EEG (milliseconds). fMRI is better at showing where.', 0], ['Which lobe processes vision first?', 'Occipital.', 1], ['Main excitatory and main inhibitory neurotransmitters?', 'Glutamate excites. GABA inhibits.', 1], ['What joins the two hemispheres?', 'The corpus callosum.', 1], ['Which sense does not pass through the thalamus first?', 'Smell.', 1], ['What does the ventral stream do?', 'Recognises objects: the "what" pathway, to the temporal lobe.', 2], ['What is prosopagnosia?', 'Difficulty recognising familiar faces, linked with the fusiform gyrus.', 2], ['What does the Stroop effect show?', 'Reading is automatic and interferes with naming ink colour. Overcoming it needs inhibition.', 3], ['Which damage usually causes left neglect?', 'Damage to the right parietal lobe.', 3], ['Three core executive functions?', 'Inhibition, updating and shifting.', 3], ['Four parts of Baddeley\'s working memory model?', 'Phonological loop, visuospatial sketchpad, central executive, episodic buffer.', 4], ['Episodic versus semantic memory?', 'Episodic: personal events. Semantic: facts and meanings.', 4], ['What did H.M. lose and what did he keep?', 'He lost new conscious memories. He kept short-term memory and skill learning.', 4], ['Proactive versus retroactive interference?', 'Proactive: old disrupts new. Retroactive: new disrupts old.', 5], ['Two study techniques rated highly useful by Dunlosky (2013)?', 'Practice testing and spaced practice.', 5], ['What did Loftus and Palmer show?', 'The wording of a question ("smashed" or "hit") can change memory of an event.', 5], ['Broca\'s aphasia in one line?', 'Effortful, sparse speech with fairly good understanding.', 6], ['Wernicke\'s aphasia in one line?', 'Fluent but empty speech with poor understanding.', 6], ['What does FAST stand for in stroke?', 'Face, Arm, Speech, Time to call emergency services.', 6], ['What is anchoring?', 'Being pulled towards the first number or idea met.', 7], ['Algorithm versus heuristic?', 'An algorithm guarantees the answer. A heuristic is a quick shortcut that may err.', 7], ['Delirium versus dementia?', 'Delirium is sudden and fluctuates, and is urgent. Dementia is usually gradual.', 8], ['What is cognitive reserve?', 'Capacity to cope with brain damage, linked with education and active living.', 8]
],
exercises: [
{ k: 'stroop', t: 'Try the Stroop test' },
{ k: 'span', t: 'Measure your digit span' },
{ k: 'match', t: 'Match the region to its role', p: [['Hippocampus', 'Forming new conscious memories'], ['Occipital lobe', 'Processing vision'], ['Cerebellum', 'Balance and timing'], ['Broca\'s area', 'Producing speech'], ['Amygdala', 'Detecting threat']] },
{ k: 'sort', t: 'What kind of memory is it?', g: ['Episodic', 'Semantic', 'Procedural'], i: [['Your last birthday party', 0], ['Knowing that Paris is in France', 1], ['Tying your shoelaces', 2], ['What you ate this morning', 0], ['The meaning of "synapse"', 1], ['Typing without looking', 2]] },
{ k: 'order', t: 'Build the study routine', s: ['Read one lesson with full attention', 'Close it and write what you recall', 'Check and correct your notes', 'Review flashcards that evening', 'Review again after a day, then three days'] },
{ k: 'case', t: 'Case: Mr Owusu', q: 'Mr Owusu, 62, woke with weakness in his right arm and face. He understands questions but answers in single words with great effort: "Wife... hospital... car." Which side and lobe are affected? Which type of aphasia is this? Give three ways his family can help him communicate.', m: 'Left hemisphere, frontal lobe: the weakness is on the right, and speech output is affected. This looks like Broca\'s aphasia, with effortful, sparse speech and fairly good understanding. It came on suddenly with face and arm signs, so it is a stroke until shown otherwise and an emergency. The family can use short sentences and one idea at a time, allow time without finishing his words, offer yes-or-no choices, use pictures, gesture and writing, turn off the radio, and speak to him as the intelligent adult he is. A speech and language therapist should be involved.' },
{ k: 'case', t: 'Spot the biases', q: 'A manager says: "We have spent a year on this app, so we cannot stop now. My cousin loves it, which proves people want it. I always knew the critics were wrong." Name three biases and suggest one question that would improve the decision.', m: 'Sunk cost: going on because a year has been spent. Confirmation bias: taking the cousin\'s approval as proof and ignoring other evidence. Hindsight bias: "I always knew". A cousin is also a tiny, unrepresentative sample. Better questions: "If we were starting today, would we build this?" or "What evidence would convince us to stop?"' }
],
exam: [
['Which method best shows that an area is necessary for a task?', ['Studying what fails after damage to it', 'Seeing it light up during fMRI', 'Asking people how the task feels', 'Measuring the size of the skull'], 'Imaging shows involvement. Loss after damage points to necessity.', 0],
['Reading a smudged word with ease because the sentence makes it obvious is', ['top-down processing', 'bottom-up processing', 'divided attention', 'procedural memory'], 'Knowledge and context fill in missing data.', 0],
['Which technique has the best time resolution?', ['EEG', 'fMRI', 'Structural MRI', 'Lesion mapping'], 'EEG records electrical activity in milliseconds.', 0],
['Which neurotransmitter is mainly inhibitory?', ['GABA', 'Glutamate', 'Acetylcholine', 'Dopamine'], 'GABA is the brain\'s main inhibitory messenger.', 1],
['Shaky movement and poor balance suggest damage to the', ['cerebellum', 'hippocampus', 'occipital lobe', 'amygdala'], 'The cerebellum supports timing, balance and coordination.', 1],
['Which claim is a myth?', ['People use only 10% of the brain', 'Adult brains can change with practice', 'The left side controls the right hand', 'Functions rely on networks of areas'], 'Imaging shows activity throughout the brain.', 1],
['The dorsal stream mainly supports', ['guiding action in space', 'recognising faces', 'understanding words', 'storing new facts'], 'It runs to the parietal lobe: the "where" or "how" pathway.', 2],
['Seeing a dotted ring as a complete circle illustrates', ['closure', 'proximity', 'constancy', 'agnosia'], 'We fill in the missing parts.', 2],
['A man knows his wife only by her voice, though he sees her clearly. This is', ['prosopagnosia', 'blindsight', 'neglect', 'aphasia'], 'Face recognition is lost while vision remains.', 2],
['Hearing your name across a noisy room is a problem for', ['a strict early filter theory', 'the idea of selective attention', 'load theory', 'attenuation theory'], 'If meaning were fully blocked early, the name would go unnoticed.', 3],
['Missing a person in a gorilla suit while counting passes shows', ['inattentional blindness', 'change blindness', 'visual agnosia', 'the Stroop effect'], 'A visible object is missed because attention is elsewhere.', 3],
['Switching between sorting rules measures', ['shifting', 'phonological awareness', 'long-term storage', 'sensory memory'], 'Shifting is one of the three core executive functions.', 3],
['Repeating a phone number under your breath uses the', ['phonological loop', 'visuospatial sketchpad', 'episodic buffer', 'sensory store'], 'The loop holds verbal material by inner speech.', 4],
['Recalling your graduation day is which kind of memory?', ['Episodic', 'Semantic', 'Procedural', 'Sensory'], 'It is a personal event in time and place.', 4],
['A patient cannot form new memories after an operation. This is', ['anterograde amnesia', 'retrograde amnesia', 'proactive interference', 'encoding specificity'], 'Anterograde means forward from the injury.', 4],
['Which plan gives the best long-term memory?', ['Four 30-minute self-tests over two weeks', 'Two hours of re-reading the night before', 'Highlighting the chapter in three colours', 'Copying the chapter out word for word'], 'It combines retrieval practice with spacing.', 5],
['Which question is least likely to distort a child\'s memory?', ['"Tell me what happened."', '"Did the tall man push you?"', '"He was angry, wasn\'t he?"', '"What colour was his knife?"'], 'Open questions do not plant details.', 5],
['Good understanding, fluent speech, but great trouble repeating phrases suggests', ['conduction aphasia', 'Wernicke\'s aphasia', 'global aphasia', 'Broca\'s aphasia'], 'It is classically linked with damage to the connection between the areas.', 6],
['Slurred speech from weak muscles, with intact language, is', ['dysarthria', 'aphasia', 'agnosia', 'dyslexia'], 'The problem is movement, not language.', 6],
['"This surgery has a 95% survival rate" is more persuasive than "5% die". This is', ['framing', 'anchoring', 'hindsight bias', 'sunk cost'], 'The same facts lead to different choices when worded differently.', 7],
['A student reads only articles that agree with her essay. This is', ['confirmation bias', 'availability', 'loss aversion', 'mental set'], 'She favours evidence that fits her view.', 7],
['Which is usually the earliest sign of typical Alzheimer\'s disease?', ['Trouble learning new information', 'Loss of childhood memories', 'Loss of the sense of balance', 'Sudden confusion with a fever'], 'The hippocampal system is affected early.', 8],
['Using phone alarms after a brain injury is an example of', ['compensation', 'restoration', 'errorless learning', 'cognitive reserve'], 'It works around the difficulty instead of retraining the skill.', 8]
],
tips: [
['Study', 'Test before you feel ready', 'Close the lesson and write what you recall. The struggle is what builds memory.'], ['Study', 'Make every case a pair', 'Broca with Wernicke. H.M. with skill learning. Ventral with dorsal. Pairs are easier to keep than single facts.'], ['Study', 'Draw the brain from memory', 'Sketch the outline each day for a week and label it. By day seven you will not need the book.'], ['Study', 'Say it out loud', 'Explain a model to a friend in one minute. Where you stumble is what to review.'], ['Exam', 'Reverse the side', 'Weakness on the right means the left hemisphere. Neglect of the left usually means the right hemisphere.'], ['Exam', 'Name study, finding, meaning', 'For each experiment, give who, what they found and what it means. One line for each.'], ['Exam', 'Mention a limit', 'One sentence on a weakness, such as a small sample or a single case, lifts an essay answer.'], ['Health', 'Protect your sleep', 'An all-night session weakens the attention you need for the exam and the memory you were trying to build.']
],
reminders: [
['urgent', 'Sudden speech loss, face droop or arm weakness is an emergency', 'Think FAST and call for an ambulance (112 or 193 in Ghana). Minutes count.'], ['urgent', 'Sudden confusion may be delirium', 'Seek medical care the same day, especially with fever or in an older person.'], ['', 'Correlation is not cause', 'An area that is active during a task may not be needed for it.'], ['', 'One case is not everyone', 'Gage and H.M. taught us a great deal, but single cases do not prove general rules.'], ['', 'Online brain tests do not diagnose', 'The Stroop and digit span exercises here are for learning only.'], ['', 'Loss of language is not loss of intelligence', 'Speak to people with aphasia as the adults they are.'], ['', 'Scores need suitable norms', 'Consider schooling, language and culture before interpreting any test.']
]
});

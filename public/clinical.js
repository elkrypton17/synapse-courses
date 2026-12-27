// Clinical layer for physician assistantship students. Adds to the three courses; exam answers: correct one first.
// New cards and questions are appended so saved progress on earlier ones still matches.
{
const add = (id, x) => { const c = window.COURSES.find(c => c.id === id); c.clinical = x; c.cards.push(...x.cards); c.exam.push(...x.exam.map(q => [...q, 1])); c.reminders.push(...x.reminders); };
add('school', {
intro: 'The child whose teacher is worried ends up in your consulting room. Here is how to work it up.',
body: `
## The child who "cannot concentrate"
**History:** onset and age, home *and* school, birth and development, seizures (staring spells), sleep and snoring, hearing, vision, mood, trauma or bullying, medicines, family history, and how it affects daily life. Ask for a teacher's report.
**Examination:** growth, blood pressure and pulse, skin (neurocutaneous signs), ears, eyes, thyroid, neurological examination, and signs of neglect or injury.
| Consider | Clue |
| ADHD | Before age 12, in two or more settings |
| Hearing or visual loss | Turns the head, sits close, mishears |
| Absence seizures | Brief blank spells with no recall |
| Iron deficiency anaemia | Pallor, tiredness, poor diet |
| Sleep-disordered breathing | Snoring, large tonsils, morning headache |
| Anxiety, trauma, abuse | Change after an event, fearfulness |
| Thyroid disease | Weight change, tremor or slowing |
| Learning disorder | Trouble only with particular subjects |
**Investigations** follow the findings: hearing and vision checks for all, haemoglobin if pale, EEG if you suspect seizures. No blood test or scan confirms ADHD.
## Before and during ADHD medicine
Treatment is started by a clinician with ADHD expertise. Your part is a good baseline and safe follow-up.
1. **Baseline:** height, weight, pulse, blood pressure, and heart history: congenital disease, fainting on exertion, chest pain, sudden death in a young relative.
2. **ECG** is not routinely needed if the heart history and examination are normal (NICE NG87). Refer first if either is not.
3. **Follow-up:** plot height and weight on a growth chart. Check pulse and blood pressure before and after each dose change and every six months.
4. **Ask about** appetite, sleep, mood, tics, and misuse or sharing of tablets.
| Group | Examples | Watch for |
| Stimulants | Methylphenidate, amfetamines | Poor appetite, insomnia, raised pulse and blood pressure |
| Non-stimulants | Atomoxetine | Nausea, sleepiness, liver injury (rare), suicidal thoughts in the young |
| Alpha-2 agonists | Guanfacine, clonidine | Sedation, low blood pressure. Do not stop suddenly |
## Developmental surveillance and autism
Refer promptly for any **loss of language or social skills at any age**, no babbling or gesture by 12 months, no single words by 16 months, or no two-word phrases by 24 months. Always check hearing.
**M-CHAT-R/F** is a parent questionnaire for ages 16 to 30 months:
| Score | Likelihood | Action |
| 0 to 2 | Low | Repeat after the second birthday if under 24 months |
| 3 to 7 | Moderate | Do the follow-up interview. If still 2 or more, refer |
| 8 to 20 | High | Refer straight away |
!key A screen finds children who need assessment. It never makes the diagnosis. Do not "wait and see" after a positive screen.
## Head injury in the clinic
1. **ABCDE** first, and protect the neck.
2. **GCS**, pupils, limb power, blood glucose.
3. Look for basal skull fracture: blood behind the eardrum, bruised eyes, bruise behind the ear, clear fluid from nose or ear.
4. Ask about mechanism, loss of consciousness, amnesia, vomiting, seizure, **anticoagulants** and alcohol.
5. Consider non-accidental injury when the story does not fit.
**CT head within 1 hour, age 16 and over (NICE NG232), if any one of:**
- GCS 12 or less at first assessment, or below 15 two hours after injury
- suspected open or depressed fracture, or any sign of basal skull fracture
- seizure after the injury
- focal neurological deficit
- more than one episode of vomiting
!warn Children have different criteria. Use the under-16 algorithm. If you have no CT, any of these signs means stabilise and transfer now. Do not observe and hope.
**Safe discharge** needs GCS 15, no red flags, a responsible adult at home, written return advice and a follow-up plan.
`,
osce: [
{ t: 'History: a 7-year-old who will not sit still', time: 8, p: 'You are Mrs Adjei, mother of Kwabena, 7. The teacher says he disturbs the class. He has always been "on the move", since about age 4, at home and at church too. He loses his things and climbs everything. He sleeps well and does not snore. No fits, no blank spells. Normal birth. His hearing has never been checked. Your brother was the same as a child. You are afraid people think you are a bad mother, but say so only if asked how you feel.', c: ['Introduces self, confirms names and relationship, gains consent', 'Opens with a broad question and listens', 'Establishes onset, duration and age at first symptoms', 'Asks about both home and school', 'Covers inattention, hyperactivity and impulsivity', 'Asks about hearing, vision, sleep and snoring', 'Asks about blank spells or seizures', 'Takes birth, developmental and family history', 'Asks about home stress, trauma and safety', 'Explores the mother\'s ideas, concerns and expectations', 'Summarises and explains next steps without giving a firm diagnosis'] },
{ t: 'Assessment: head injury after football', time: 8, p: 'You are Selorm, 17. Two hours ago you clashed heads at football. You were "out" for a few seconds. You have a headache that is getting worse and have vomited twice. You feel sleepy. You take no medicines and drank no alcohol. You want to go home. Mention the second vomit only if asked how many times.', c: ['Checks airway, breathing, circulation and neck first', 'Asks about mechanism and time of injury', 'Asks about loss of consciousness and amnesia', 'Asks how many times he has vomited', 'Asks about worsening headache and seizure', 'Asks about anticoagulants, bleeding disorder, alcohol', 'States GCS, pupils, limb power and glucose', 'Looks for signs of basal skull fracture', 'Recognises vomiting more than once as a reason for urgent CT', 'Arranges urgent CT or transfer, and explains why he cannot go home'] }
],
cards: [['ADHD medicine: what should you check at baseline?', 'Height, weight, pulse, blood pressure, and cardiac personal and family history.', 2], ['M-CHAT-R score of 5: what next?', 'Do the follow-up interview. If the score stays at 2 or more, refer for diagnostic and early intervention assessment.', 3], ['Four signs of basal skull fracture?', 'Blood behind the eardrum, bruising around the eyes, bruising behind the ear, and clear fluid from nose or ear.', 6], ['Which developmental sign needs prompt referral at any age?', 'Loss of language or social skills.', 3], ['How do absence seizures differ from inattention?', 'They are brief, interrupt activity, cannot be broken by touch or voice, and are not remembered.', 1]],
exam: [
['A 19-year-old has GCS 15 one hour after a head injury but has vomited three times. Under NICE NG232, the best action is', ['CT head within 1 hour', 'Discharge with written advice', 'Skull X-ray and an early review', 'Observe overnight without imaging'], 'More than one vomit after head injury in someone aged 16 or over calls for CT within 1 hour.', 6],
['A 9-year-old is to start methylphenidate. His father\'s brother died suddenly at 28 and the boy faints when he runs. You should', ['refer for cardiac opinion before treatment', 'start treatment and check pulse in a month', 'start treatment and request a routine ECG', 'choose a lower starting dose of medicine'], 'Exertional fainting and a family history of early sudden death need a heart assessment first.', 2],
['A girl of 6 has 10-second blank spells many times a day, stops mid-sentence and then carries on. The most useful test is', ['EEG', 'CT head', 'M-CHAT-R', 'Thyroid function'], 'The picture suggests absence seizures, which EEG can support.', 1],
['A 20-month-old scores 10 on M-CHAT-R. What is the right step?', ['Refer now for assessment and check hearing', 'Repeat the questionnaire after 12 months', 'Tell the parents that he has autism', 'Reassure them, as boys often speak late'], 'A score of 8 or more allows direct referral. A screen does not make the diagnosis.', 3],
['A boy on ADHD treatment has crossed down two weight centiles in six months. You should first', ['review appetite, meals and treatment with the prescriber', 'stop all treatment at once and for good', 'reassure, as this has no clinical meaning', 'add an iron tablet and review after a year'], 'Appetite loss is a common stimulant effect and falling growth needs review with the treating clinician.', 2]],
reminders: [['urgent', 'Not every restless child has ADHD', 'Exclude hearing loss, seizures, anaemia, sleep problems and abuse before you accept the label.'], ['', 'Consider non-accidental injury', 'When the injury does not fit the story or the child\'s age, protect the child and follow your safeguarding procedure.']]
});
add('trauma', {
intro: 'Anxiety often arrives disguised as palpitations, chest pain or poor sleep. Find the dangerous causes first, then treat the fear.',
body: `
## Palpitations, breathlessness and fear: the workup
**Ask:** onset and duration, triggers, exertion, chest pain, fainting, weight loss, heat intolerance, caffeine, alcohol, cannabis, other drugs, medicines (such as salbutamol, decongestants, steroids), pregnancy, past trauma, mood, and suicidal thoughts.
**Examine:** pulse, blood pressure, respiratory rate, oxygen saturation, temperature, thyroid, tremor, heart and lungs.
| Do not miss | Clue | First test |
| Acute coronary syndrome | Pressure in the chest, sweating, risk factors | ECG, troponin |
| Arrhythmia | Sudden start and stop, fainting | ECG |
| Pulmonary embolism | Sharp pain, low oxygen, swollen leg | Clinical score, then D-dimer or CT |
| Asthma | Wheeze, night cough | Peak flow |
| Hyperthyroidism | Weight loss, tremor, goitre | TSH, free T4 |
| Hypoglycaemia | Sweating, diabetes treatment | Glucose now |
| Anaemia | Pallor, heavy periods | Full blood count |
| Alcohol or sedative withdrawal | Stopped 6 to 72 hours ago, tremor | Clinical, urgent |
| Phaeochromocytoma (rare) | Headache, sweating, very high pressure | Metanephrines |
!warn Panic disorder is a diagnosis you reach after a proper assessment. An ECG is quick and cheap: do one for new palpitations or chest symptoms.
## Screening tools
| Tool | Looks for | Usual cut point |
| GAD-7 | Anxiety | 10 of 21 |
| PHQ-9 | Depression | 10 of 27 |
| PC-PTSD-5 | PTSD | 4 of 5. Consider 3 for women |
| AUDIT-C | Risky drinking | 4 of 12 in men, 3 in women |
A positive screen means "assess further". Any positive answer to PHQ-9 question 9, about self-harm, needs a direct conversation **today**, whatever the total.
## Asking about suicide
Asking does not plant the idea. Move from the general to the specific: "Do you ever feel life is not worth living?", "Have you thought about ending your life?", "Do you have a plan?" Ask about past attempts, alcohol, supports and what keeps them safe.
Immediate risk: do not leave them alone, remove access to means, involve family with permission where possible, and arrange same-day mental health care.
## Medicines: what to know before you prescribe
| Group | Use | Counsel and monitor |
| SSRI (sertraline, fluoxetine) | First choice for most anxiety disorders, and PTSD | Takes weeks. Early nausea or jitteriness. Watch for suicidal thoughts, most in under-25s. Bleeding risk with NSAIDs. Ask about past mania |
| SNRI (venlafaxine) | Alternative | As above, and check blood pressure |
| Propranolol | Physical symptoms, single events | **Avoid in asthma.** Check pulse. Dangerous in overdose |
| Benzodiazepines | Short, severe crises only | Dependence, sedation, falls. Never with alcohol or opioids. Avoid in PTSD |
Stop SSRIs and SNRIs gradually. Suspect **serotonin syndrome** when agitation, sweating, tremor, clonus or fever follow a new or combined serotonergic medicine (including tramadol): stop them and treat as an emergency.
!tip No doses are given here on purpose. Use the current Ghana Standard Treatment Guidelines, your formulary and your supervising clinician.
## After sexual assault
Care is time-critical: treat injuries, offer HIV post-exposure prophylaxis **within 72 hours**, emergency contraception as early as possible and **within 5 days**, STI treatment and hepatitis B cover. Seek consent at every step, document carefully, explain legal options and arrange follow-up. For a child, follow safeguarding law.
`,
osce: [
{ t: 'History: palpitations in a 26-year-old', time: 8, p: 'You are Abena, 26, a trader. For two months you have had sudden attacks of a racing heart, tight chest, tingling fingers and fear of dying. They peak in minutes, and come even at rest. You now avoid the market in case one happens. No fainting, no weight loss, no fever. You drink four energy drinks a day, and say so only if asked about caffeine or drinks. Your aunt had a goitre. You are not suicidal. You believe you have a heart disease.', c: ['Introduces self, gains consent and sets the patient at ease', 'Describes the attacks: onset, length, frequency, triggers', 'Asks about chest pain, fainting and exertion', 'Asks about thyroid symptoms and weight', 'Asks about caffeine, alcohol, drugs and medicines', 'Asks about worry between attacks and avoidance', 'Asks about mood and suicidal thoughts directly', 'Asks about past trauma and stress sensitively', 'Explores her fear of heart disease', 'Proposes vital signs, ECG, thyroid test, glucose and blood count', 'Explains panic in plain words without dismissing her'] },
{ t: 'Communication: suspected PTSD after a road crash', time: 8, p: 'You are Mr Tetteh, 41, a driver. Ten weeks ago your minibus crashed and a passenger died. You came for "sleeping tablets". You have nightmares, cannot drive, jump at horns, feel it was your fault and drink most nights to sleep. You become quiet and look down when the crash comes up. If asked kindly and directly, you admit you sometimes wish you had died, but you have no plan. You have two children who keep you going.', c: ['Offers privacy, choice and an unhurried start', 'Asks about sleep first, then gently asks what happened', 'Does not press for details of the crash', 'Screens all four PTSD clusters', 'Establishes duration of more than one month', 'Asks about alcohol', 'Asks directly about suicidal thoughts, plan and protective factors', 'Responds to guilt with empathy and without argument', 'Explains why sedatives with alcohol are unsafe', 'Offers referral for trauma-focused therapy and discusses options', 'Agrees a safety plan and an early review'] }
],
cards: [['Which beta-blocker caution must you check before giving propranolol for anxiety?', 'Asthma. Also slow pulse, low blood pressure and overdose risk.', 6], ['GAD-7 cut point that suggests further assessment?', '10 or more, out of 21.', 1], ['PC-PTSD-5 cut point?', '4 of 5 balances errors overall. Consider 3 for women.', 4], ['Time limit for HIV post-exposure prophylaxis?', 'Start as soon as possible and within 72 hours.', 7], ['Features of serotonin syndrome?', 'Agitation, sweating, tremor, clonus and fever after serotonergic medicines.', 6], ['Four medical causes of anxiety-like symptoms?', 'Any four: thyroid disease, arrhythmia, asthma, pulmonary embolism, hypoglycaemia, anaemia, drug effects, withdrawal.', 1]],
exam: [
['A 24-year-old with asthma asks for tablets for exam nerves. Which medicine should be avoided?', ['Propranolol', 'Sertraline', 'Fluoxetine', 'Paracetamol'], 'Non-selective beta-blockers can cause severe bronchospasm.', 6],
['A 30-year-old has weight loss, tremor, heat intolerance and anxiety. The best first test is', ['TSH', 'EEG', 'CT head', 'GAD-7 alone'], 'These features suggest hyperthyroidism.', 1],
['Three days after tramadol is added to sertraline, a man is sweating, agitated and has clonus. Suspect', ['serotonin syndrome', 'a panic attack', 'acute stress disorder', 'SSRI withdrawal'], 'Two serotonergic medicines with neuromuscular signs point to serotonin toxicity, an emergency.', 6],
['A PHQ-9 total is 6, but the answer about self-harm is positive. You should', ['ask directly about suicide risk today', 'reassure, as the total is below 10', 'repeat the questionnaire next month', 'start a sedative and arrange review'], 'A positive self-harm item needs assessment whatever the total.', 7],
['A woman presents 20 hours after rape. Which is most time-critical?', ['HIV post-exposure prophylaxis', 'A GAD-7 questionnaire', 'Starting long-term therapy', 'A detailed trauma narrative'], 'It must begin as early as possible and within 72 hours. Emergency contraception is also urgent.', 7],
['A 58-year-old smoker with diabetes has chest tightness, sweating and "panic" for one hour. First step?', ['ECG now', 'Breathing exercises', 'Refer for CBT', 'Give a benzodiazepine'], 'Exclude acute coronary syndrome before accepting panic.', 2]],
reminders: [['urgent', 'A positive self-harm answer is acted on today', 'Ask directly, do not leave a person at immediate risk alone, and arrange same-day care.'], ['urgent', 'No propranolol in asthma', 'Ask about wheeze and inhalers every time.'], ['', 'Do an ECG before you say "panic"', 'New palpitations or chest symptoms deserve an ECG and vital signs.']]
});
add('cognition', {
intro: 'Link what you find at the bedside to a place in the brain, then act on what cannot wait.',
body: `
## Bedside cognitive examination
Check first that the patient is **awake, can hear, can see and shares your language**.
| Domain | Quick test | Main area |
| Attention | Months backwards, serial sevens | Widespread, frontal |
| Memory | Recall three words after five minutes | Medial temporal |
| Language | Name, repeat, follow a command, read, write | Left hemisphere |
| Visuospatial | Clock face, copy a shape | Right parietal |
| Executive | Words starting with one letter in a minute, similarities | Frontal |
| Praxis | "Show me how you brush your teeth" | Left parietal |
**MoCA** and **MMSE** are both out of 30. Common cut points (below 26 for MoCA, below 24 for MMSE) misclassify many people with little schooling. Interpret with education and language in mind. Check licence terms before using either.
## Stroke: localise and act
| Artery | Typical picture |
| Middle cerebral, left | Right face and arm weakness more than leg, aphasia |
| Middle cerebral, right | Left face and arm weakness more than leg, neglect |
| Anterior cerebral | Leg weaker than arm, loss of drive |
| Posterior cerebral | Loss of the opposite visual field |
| Vertebrobasilar | Vertigo, double vision, unsteady gait, crossed signs |
1. ABCDE, oxygen only if saturation is low.
2. **Glucose immediately.** Low glucose imitates stroke.
3. Record the time **last known well**. It decides eligibility for clot treatment.
4. Urgent CT head, and transfer to the best stroke-capable centre.
5. Nil by mouth until swallowing is checked.
6. No aspirin until CT excludes a bleed. Do not drop blood pressure quickly unless your protocol says so.
## Delirium, dementia or depression?
| | Delirium | Dementia | Depression |
| Onset | Hours to days | Months to years | Weeks to months |
| Course | Fluctuates | Slow decline | Persistent |
| Attention | Poor | Good early on | May be reduced |
| Alertness | Changed | Normal early on | Normal |
| Urgency | Emergency | Planned workup | Assess risk today |
**Confusion Assessment Method:** acute onset or fluctuation, *and* inattention, *plus* either disorganised thinking or altered consciousness.
**Causes of delirium:** infection (including malaria), low oxygen, glucose, sodium or calcium problems, medicines (especially anticholinergics, sedatives, opioids), alcohol withdrawal, retention of urine, constipation, pain, stroke, head injury.
**First tests:** vital signs, glucose, oxygen saturation, malaria test, full blood count, urea and electrolytes, calcium, liver tests, urine, ECG, chest X-ray as indicated. CT if there is head injury, anticoagulation or a focal sign. Lumbar puncture if you suspect meningitis and it is safe.
!warn Fever with confusion, neck stiffness or seizures: think meningitis, encephalitis and cerebral malaria. Do not delay treatment while waiting for a scan.
## Reversible contributors to memory loss
Look for thyroid disease, vitamin B12 deficiency, depression, medicines, alcohol, HIV, syphilis, subdural haematoma, normal pressure hydrocephalus and sleep apnoea.
Give parenteral **thiamine** to a patient at risk of Wernicke's encephalopathy (confusion, eye signs, unsteady gait). Many have only one or two of these signs. Do not delay treating low glucose, and give thiamine promptly alongside it.
!key In one line: find it fast (glucose, time, infection), then find where (localise), then find why.
`,
osce: [
{ t: 'Examination: sudden speech difficulty', time: 8, p: 'You are the wife of Mr Lamptey, 66. At 7:30 this morning he was well at breakfast. At 8:15 he could not speak properly and his right arm dropped a cup. It is now 9:00. He has high blood pressure and stopped his tablets last month. He is not on blood thinners. No fit, no head injury, no recent surgery. You are frightened, and ask if you should give him aspirin and water.', c: ['Assesses ABC first and calls for help', 'Checks blood glucose immediately', 'Establishes the time last known well as 7:30', 'Asks about anticoagulants, seizure, head injury and recent surgery', 'Tests face, arm and leg power, and speech', 'Tests comprehension, naming and repetition', 'Checks visual fields and neglect', 'Localises to the left middle cerebral territory', 'Keeps him nil by mouth and withholds aspirin until CT', 'Arranges urgent CT or transfer with a pre-alert', 'Explains calmly to his wife'] },
{ t: 'Assessment: the newly confused grandmother', time: 8, p: 'You are the daughter of Madam Yeboah, 78. Since yesterday she has been confused, worse at night, picking at the bedclothes and drowsy this morning. Before that she ran her own shop. She has a fever and passes little urine. Three days ago a chemist gave her a new "sleeping and allergy" tablet. Mention the tablet only if asked about medicines. You think she has suddenly got dementia, or that it is spiritual.', c: ['Establishes sudden onset and fluctuation', 'Establishes her usual level of function', 'Asks about fever, pain, urine, bowels and falls', 'Asks about all medicines, herbal and over the counter', 'Asks about alcohol', 'Tests attention, for example months backwards', 'Applies the Confusion Assessment Method', 'Lists vital signs, glucose, oxygen, malaria test, urine and bloods', 'Names delirium and explains that it is different from dementia', 'Stops the likely sedating medicine and treats the cause', 'Gives calm, orienting, family-centred advice and respects beliefs', 'Arranges admission or urgent referral'] }
],
cards: [['First bedside test in suspected stroke?', 'Blood glucose.', 6], ['Which artery: right face and arm weakness with aphasia?', 'Left middle cerebral artery.', 1], ['State the Confusion Assessment Method rule.', 'Acute or fluctuating onset and inattention, plus disorganised thinking or altered consciousness.', 8], ['Classic triad of Wernicke\'s encephalopathy?', 'Confusion, eye signs and ataxia. Many patients have only one or two.', 8], ['Why does "last known well" matter?', 'It decides eligibility for time-limited stroke treatment.', 6], ['Four reversible contributors to memory loss?', 'Any four: thyroid disease, B12 deficiency, depression, medicines, alcohol, HIV, syphilis, subdural haematoma, hydrocephalus.', 8]],
exam: [
['A man wakes with left arm weakness and ignores people on his left. Which artery is most likely?', ['Right middle cerebral', 'Left middle cerebral', 'Right posterior cerebral', 'Left anterior cerebral'], 'Left-sided weakness with neglect fits the right middle cerebral territory.', 1],
['A woman with diabetes has sudden slurred speech and right weakness. What do you do first after ABC?', ['Check blood glucose', 'Give aspirin by mouth', 'Request an EEG', 'Lower her blood pressure'], 'Hypoglycaemia imitates stroke and is quickly reversed.', 6],
['A man was well at 22:00 and found with aphasia at 06:00. His time last known well is', ['22:00', '06:00', 'midway, 02:00', 'impossible to use'], 'Use the last time he was seen well, not when he was found.', 6],
['Which finding best separates delirium from early Alzheimer\'s disease?', ['Fluctuating inattention over two days', 'Forgetting names over two years', 'Difficulty learning a new phone', 'Repeating the same questions'], 'Acute onset, fluctuation and poor attention define delirium.', 8],
['A man with alcohol dependence is confused, unsteady and has nystagmus. He needs urgent', ['parenteral thiamine', 'oral folic acid', 'a memory clinic visit', 'an SSRI'], 'This suggests Wernicke\'s encephalopathy, which is treatable and can become permanent.', 8],
['A farmer with 3 years of schooling scores 22 on the MoCA and lives independently. The best reading is', ['The score may reflect schooling, so assess further', 'He has dementia and should stop farming', 'He has delirium and must be admitted today', 'The test proves he has normal memory'], 'Little schooling lowers scores. Use history, function and suitable norms.', 8]],
reminders: [['urgent', 'Glucose first in any acute neurological problem', 'It takes seconds, and low glucose imitates stroke, seizure and delirium.'], ['urgent', 'Fever with confusion is an emergency', 'Think meningitis, encephalitis, cerebral malaria and sepsis.']]
});
}

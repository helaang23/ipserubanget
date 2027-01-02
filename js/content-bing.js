/* =========================================================
   IPSeru! — Mata pelajaran BAHASA INGGRIS (21 bab)
   Kelas 10–12 (text types & grammar) + persiapan TKA/UTBK
   (reading comprehension, vocabulary in context, grammar & error recognition).
   ========================================================= */
(function () {
  CONTENT.subjects.push({ id: "bing", name: "B. Inggris", icon: "🔤", color: "#2563eb", desc: "English for SMA: text types (descriptive to hortatory), functional expressions, grammar (tenses, passive, conditional, reported speech), and TKA/UTBK reading, vocabulary and grammar practice." });
  const A = (d) => CONTENT.add(Object.assign({ sub: "bing" }, d));

  /* ── KELAS 10 ─────────────────────────────────────── */
  A({
    id: "bgdesc", title: "Descriptive Text", icon: "🖼️",
    tag: "Describing a particular person, place, or thing in detail.",
    c: [
      ["Purpose", "A descriptive text describes a particular (specific) person, place, animal, or thing so that readers can imagine it clearly. Contoh topik: 'My Best Friend', 'Borobudur Temple', 'My Cat Milo'.", "Berbeda dari report text yang membahas sesuatu secara umum (cats in general)."],
      ["Generic Structure", "(1) Identification: introduces the specific thing being described. (2) Description: describes its parts, qualities, and characteristics (appearance, personality, location, history).", "Kadang ditutup dengan kesan pribadi penulis."],
      ["Language Features", "Simple present tense (It has, She is), specific participant (my cat, Lake Toba), adjectives and noun phrases (a beautiful white sandy beach), linking verbs (is, seems, looks), and attribute verbs (has, have).", "Urutan adjektiva (OSASCOMP): opinion–size–age–shape–colour–origin–material–purpose: 'a lovely small old round brown Javanese wooden table'."],
      ["Describing People", "Physical appearance (tall, slim, curly hair, oval face), personality (friendly, generous, hard-working), and habits. Use 'She has long black hair' and 'He is kind'.", "Hindari 'She has kind' (salah); yang benar 'She is kind'."],
      ["Describing Places", "Location (located in…, lies at…), features (it has…, there are…), activities visitors can do, and atmosphere. Use 'There is/There are' to show existence.", "Contoh: 'Lake Toba is located in North Sumatra. It is the largest volcanic lake in the world.'"]
    ],
    q: [
      ["The purpose of a descriptive text is to…", "Tell past events|Describe a particular person, place or thing|Explain how to make something|Persuade readers", 1, 1, "Specific description."],
      ["The part that introduces the thing being described is…", "Orientation|Identification|Description|Reorientation", 1, 1, "Identification."],
      ["The tense mostly used in descriptive text is…", "Simple past|Simple present|Past perfect|Future continuous", 1, 1, "Facts about the present."],
      ["Choose the correct adjective order.", "A wooden old big table|A big old wooden table|An old wooden big table|A wooden big old table", 1, 2, "Size–age–material."],
      ["'My sister ___ long straight hair.'", "is|has|have|are", 1, 1, "Attribute verb: has."],
      ["'Lake Toba ___ located in North Sumatra.'", "is|has|does|are", 0, 1, "Passive-like 'is located'."],
      ["Which sentence describes personality?", "She has a pointed nose.|She is very generous.|She is 160 cm tall.|She has brown eyes.", 1, 1, "Personality."],
      ["'There ___ many stalls along the beach.'", "is|are|has|was being", 1, 2, "Plural → are."],
      ["The difference between descriptive and report text is…", "Descriptive describes a specific thing, report describes things in general|Report uses past tense|Descriptive has no adjectives|They are the same", 0, 2, "Specific vs general."],
      ["'Borobudur, a magnificent Buddhist temple, …' The underlined phrase is a…", "Noun phrase (appositive)|Verb phrase|Adverb|Conjunction", 0, 3, "Noun phrase."]
    ],
    p: [["Descriptive text", "Report text", "Descriptive: a particular thing (my cat). Report: a general class (cats)."], ["Identification", "Description", "Identification introduces the subject; description gives details of its features."], ["is (linking verb)", "has (attribute verb)", "'is' + adjective (She is tall); 'has' + noun (She has long hair)."]],
    so: ["This sentence belongs to…", "Identification|Description", ["Prambanan is a Hindu temple in Yogyakarta.@0", "My best friend is Dina.@0", "Milo is my lovely Persian cat.@0", "It has thick white fur and blue eyes.@1", "The main temple is 47 metres high.@1", "She is friendly and always helps others.@1", "There are many reliefs telling the Ramayana story.@1"]],
    t: ["Descriptive text = Text that describes a particular person, place, or thing", "Identification = Part that introduces the specific subject", "Description = Part that details the subject's features", "Simple present tense = Tense for facts and habits (S + V1/s/es)", "Adjective = Word that describes a noun", "Noun phrase = Group of words with a noun as its head", "Linking verb = Verb that connects subject and complement (is, seem, look)", "Attribute verb = Verb showing possession (has, have)", "Appearance = How someone or something looks", "Personality = A person's character", "Generous = Happy to give to others", "Located = Situated in a particular place", "Magnificent = Very beautiful and impressive", "Specific participant = A particular subject, not a general class"]
  });

  A({
    id: "bgrecount", title: "Recount Text", icon: "📸",
    tag: "Retelling past experiences or events in chronological order.",
    c: [
      ["Purpose", "A recount text retells past events or experiences to inform or entertain readers. Types: personal recount (my holiday), factual recount (news-like report of an accident), and imaginative recount (imagining being someone in the past).", "Biografi singkat juga termasuk recount."],
      ["Generic Structure", "(1) Orientation: who, where, when (setting the scene). (2) Events: what happened, in chronological order. (3) Re-orientation: closing statement, personal comment (optional).", "Recount tidak punya complication; itu ciri narrative."],
      ["Language Features", "Simple past tense (went, visited), past continuous (was walking), time connectives and sequence words (first, then, after that, finally), adverbs of time and place (yesterday, at the beach), action verbs, and first person pronouns (I, we) in personal recount.", "Irregular verbs: go–went–gone, see–saw–seen, buy–bought–bought."],
      ["Regular vs Irregular Verbs", "Regular verbs add -ed (visit → visited, stop → stopped, study → studied). Irregular verbs change form (eat → ate, take → took, swim → swam, catch → caught).", "Pelafalan -ed: /t/ (watched), /d/ (played), /ɪd/ (wanted)."],
      ["Recount vs Narrative", "Recount retells real events in sequence without a conflict; narrative has a complication (problem) and resolution and is usually fictional.", "Pertanyaan TKA: 'What did the writer do first?' → cari kata sequence."]
    ],
    q: [
      ["The main purpose of a recount text is to…", "Retell past events|Describe a place|Explain a process|Persuade the reader", 0, 1, "Retell."],
      ["The tense used in recount text is mostly…", "Simple present|Simple past|Simple future|Present perfect", 1, 1, "Past events."],
      ["The part that tells who, where and when is…", "Events|Orientation|Re-orientation|Complication", 1, 1, "Orientation."],
      ["'Last Sunday, we ___ to Bromo.'", "go|went|gone|going", 1, 1, "Simple past."],
      ["The past form of 'catch' is…", "catched|caught|catch|catching", 1, 2, "Irregular."],
      ["Which word shows sequence?", "Beautiful|Afterwards|Because|Although", 1, 1, "Afterwards."],
      ["'While I ___ along the beach, I found a shell.'", "walk|was walking|walked|have walked", 1, 2, "Past continuous for an ongoing action."],
      ["A recount differs from a narrative because a recount…", "Has no complication|Uses present tense|Is always fictional|Has a moral value", 0, 2, "No conflict."],
      ["The re-orientation usually contains…", "The first event|The writer's comment or feeling|The setting|The problem", 1, 2, "Closing."],
      ["The -ed in 'wanted' is pronounced…", "/t/|/d/|/ɪd/|silent", 2, 3, "After t/d → /ɪd/."]
    ],
    p: [["Recount", "Narrative", "Recount: real events, no conflict. Narrative: story with complication and resolution."], ["Regular verb", "Irregular verb", "Regular adds -ed (visited); irregular changes form (went)."], ["Simple past", "Past continuous", "Simple past: completed action (I visited). Past continuous: action in progress (I was visiting)."]],
    so: ["Past form type:", "Regular (-ed)|Irregular", ["visit → visited@0", "study → studied@0", "stop → stopped@0", "plan → planned@0", "go → went@1", "eat → ate@1", "buy → bought@1", "swim → swam@1", "take → took@1"]],
    t: ["Recount text = Text that retells past events or experiences", "Orientation = Part that introduces who, where and when", "Events = Sequence of what happened", "Re-orientation = Closing comment in a recount", "Simple past tense = Tense for completed past actions (S + V2)", "Past continuous tense = Tense for actions in progress in the past (was/were + V-ing)", "Time connective = Word showing time order (then, after that)", "Irregular verb = Verb whose past form does not end in -ed", "Regular verb = Verb whose past form ends in -ed", "Personal recount = Recount of the writer's own experience", "Factual recount = Recount of a real event such as an accident", "Chronological = In time order", "Afterwards = Later; after that", "Experience = Something that happened to someone"]
  });

  A({
    id: "bgnarrative", title: "Narrative Text", icon: "🐉",
    tag: "Folktales, fables, and legends with conflict and resolution.",
    c: [
      ["Purpose & Types", "A narrative text entertains readers with an imaginative story that usually has a conflict and moral value. Types: fable (animal story: The Mouse Deer and the Crocodile), legend (Malin Kundang, Tangkuban Perahu), fairy tale (Cinderella), myth, and folktale.", "Legenda menjelaskan asal-usul tempat; fabel memakai tokoh hewan."],
      ["Generic Structure", "(1) Orientation: characters, time, place. (2) Complication: the problem arises and reaches a climax. (3) Resolution: the problem is solved (happy or sad ending). (4) Re-orientation/Coda: moral value (optional).", "Satu narrative bisa punya lebih dari satu complication."],
      ["Language Features", "Simple past tense, past continuous, direct and indirect speech, action verbs, time connectives (once upon a time, one day, finally), and specific characters.", "Direct speech: 'I will help you,' said the mouse deer."],
      ["Moral Value", "The moral value is the lesson learned from the story, e.g. 'Don't be arrogant', 'Respect your parents' (Malin Kundang), 'Being clever can save you' (The Mouse Deer).", "Soal TKA sering bertanya: 'What can we learn from the story?'"],
      ["Reading Strategies", "Identify the main character, the problem (complication), how it was solved (resolution), and the lesson. Watch for pronoun references (he, it, they) and inferences about characters' feelings.", "Pertanyaan 'The word \"it\" in paragraph 2 refers to…' → cari nomina sebelumnya."]
    ],
    q: [
      ["The purpose of a narrative text is to…", "Entertain readers with a story|Describe a place|Report news|Explain a process", 0, 1, "Entertain."],
      ["The part where the problem appears is the…", "Orientation|Complication|Resolution|Coda", 1, 1, "Complication."],
      ["A story with animal characters that teaches a lesson is a…", "Legend|Fable|Myth|Biography", 1, 1, "Fable."],
      ["'Malin Kundang' is an example of a…", "Fable|Legend|Fairy tale|Recount", 1, 1, "Legend from West Sumatra."],
      ["The moral value of Malin Kundang is…", "Respect your parents|Always be rich|Never travel|Be a sailor", 0, 1, "Durhaka."],
      ["'Once upon a time' usually appears in the…", "Orientation|Resolution|Coda|Complication", 0, 1, "Opening."],
      ["'I will help you,' said the deer. This is…", "Indirect speech|Direct speech|Passive voice|Conditional", 1, 2, "Quotation."],
      ["The part where the problem is solved is the…", "Complication|Resolution|Orientation|Identification", 1, 1, "Resolution."],
      ["The difference between legend and myth is that legends…", "Usually explain the origin of a place and involve humans|Are always about gods|Are true stories|Have no characters", 0, 3, "Legend vs myth."],
      ["The coda in a narrative contains…", "The moral value|The setting|The first problem|The title", 0, 2, "Coda."]
    ],
    p: [["Fable", "Legend", "Fable: animal characters with a moral. Legend: story about the origin of a place or a historical hero."], ["Complication", "Resolution", "Complication: the problem rises. Resolution: the problem is solved."], ["Direct speech", "Indirect speech", "Direct quotes exact words; indirect reports them without quotation marks."]],
    so: ["Type of story:", "Fable|Legend|Fairy tale", ["The Mouse Deer and the Crocodile@0", "The Ant and the Grasshopper@0", "The Hare and the Tortoise@0", "Malin Kundang@1", "The Legend of Lake Toba@1", "Sangkuriang@1", "Cinderella@2", "Snow White@2", "Sleeping Beauty@2"]],
    t: ["Narrative text = Imaginative story to entertain readers", "Orientation = Introduction of characters, time and place", "Complication = The problem in a story", "Climax = The peak of the conflict", "Resolution = How the problem is solved", "Coda = Moral value at the end of a story", "Fable = Story with animal characters and a moral", "Legend = Traditional story about the origin of a place or a hero", "Fairy tale = Story with magic and imaginary creatures", "Myth = Traditional story about gods or supernatural beings", "Moral value = Lesson learned from a story", "Direct speech = Exact words spoken, in quotation marks", "Arrogant = Thinking you are better than others", "Once upon a time = Common opening of a traditional story"]
  });

  A({
    id: "bgnotice", title: "Announcement, Notice & Invitation", icon: "📌",
    tag: "Short functional texts you meet every day.",
    c: [
      ["Announcement", "An announcement gives information about an event or activity to the public. Parts: title, content (what, when, where, who), and the announcer/contact. Example: 'ANNOUNCEMENT – All students of grade X must gather in the hall on Monday at 7 a.m.'", "Soal: 'Who is the announcement for?' / 'What should students bring?'"],
      ["Notice & Caution", "A notice is a short text that gives instructions or warnings: 'Keep off the grass', 'No smoking', 'Mind your head', 'Wet floor'. Caution/warning texts tell people about danger, e.g. 'Keep out of reach of children'.", "Pertanyaan umum: 'Where can you find this notice?' atau 'What does the notice mean?'"],
      ["Invitation", "An invitation asks someone to attend an event. Formal: 'We cordially invite you to…'. Informal: 'Would you like to come to my party?'. Accepting: 'I'd love to', 'Sure, I'll be there'. Declining: 'I'm sorry, I can't. I have to…'.", "RSVP = Répondez s'il vous plaît (mohon konfirmasi kehadiran)."],
      ["Greeting Cards", "Short messages to congratulate (Congratulations on your graduation!), express sympathy (Please accept my deepest condolences), or celebrate (Happy birthday, Get well soon).", "Kartu duka: condolence; kartu cepat sembuh: get well soon."],
      ["Short Message & Memo", "Short messages and memos pass information briefly, often with abbreviations: ASAP (as soon as possible), PTO (please turn over), BTW (by the way).", "Tujuan: membaca cepat informasi pokok (scanning)."]
    ],
    q: [
      ["'NO SMOKING' is an example of a…", "Notice|Invitation|Recount|Report", 0, 1, "Prohibition notice."],
      ["'Keep out of reach of children' is usually found on…", "Medicine bottles|Classroom doors|Birthday cards|Bus tickets", 0, 1, "Caution."],
      ["'Would you like to come to my birthday party?' is used to…", "Accept an invitation|Invite someone|Decline an invitation|Apologise", 1, 1, "Inviting."],
      ["A polite way to decline an invitation is…", "No way!|I'd love to, but I have to visit my grandma.|I don't care.|Whatever.", 1, 1, "Polite refusal."],
      ["RSVP on an invitation means…", "Please reply|Bring a gift|Dress code|Free entry", 0, 2, "Répondez s'il vous plaît."],
      ["'Wet floor' notice means…", "Clean the floor|Be careful, it's slippery|Don't enter|Wash your shoes", 1, 1, "Caution."],
      ["The main purpose of an announcement is to…", "Tell a story|Inform people about an event|Describe a person|Express sympathy", 1, 1, "Inform."],
      ["'Please accept my deepest condolences' is written to…", "Congratulate|Express sympathy for a loss|Invite|Apologise", 1, 2, "Condolence."],
      ["'Mind your head' is likely found…", "Near a low ceiling or door|On a food label|At a swimming pool|On a birthday card", 0, 2, "Location inference."],
      ["ASAP stands for…", "As soon as possible|Always say a prayer|As simple as possible|After school and practice", 0, 1, "Abbreviation."]
    ],
    p: [["Announcement", "Invitation", "Announcement informs the public about an event; invitation asks specific people to come."], ["Notice", "Caution", "Notice gives instructions or information; caution warns about danger."], ["Accepting", "Declining", "Accepting: 'I'd love to'. Declining: 'I'm sorry, I can't'."]],
    so: ["This expression is used for…", "Inviting|Accepting|Declining", ["Would you like to join our picnic?@0", "We cordially invite you to our wedding.@0", "How about coming to my house tonight?@0", "I'd love to.@1", "Sure, I'll be there.@1", "Thanks, that sounds great.@1", "I'm afraid I can't. I have an exam.@2", "Sorry, I have other plans.@2"]],
    t: ["Announcement = Public information about an event", "Notice = Short text giving information or instruction", "Caution = Warning about possible danger", "Invitation = Request for someone to attend an event", "RSVP = Request to reply to an invitation", "Decline = Refuse politely", "Accept = Agree to something offered", "Condolence = Expression of sympathy for someone's loss", "Greeting card = Card with a short message for a special occasion", "Prohibition = Rule that forbids something", "Venue = Place where an event happens", "Attire = Clothes for a particular event", "Memo = Short written message in an office", "Cordially = In a warm and polite way"]
  });

  A({
    id: "bgtenses", title: "Tenses (Present, Past, Future)", icon: "⏰",
    tag: "The time of action: the backbone of English grammar.",
    c: [
      ["Present Tenses", "Simple present: habits and facts (She studies every night; Water boils at 100°C). Present continuous: action now (She is studying). Present perfect: past action with present relevance (She has studied for three hours). Present perfect continuous: duration up to now (She has been studying since 7).", "Keterangan: always, every day → simple present; now → continuous; since/for, already, yet → perfect."],
      ["Past Tenses", "Simple past: finished action (I visited Bali last year). Past continuous: action in progress in the past (I was sleeping when you called). Past perfect: action before another past action (The train had left when we arrived).", "Past perfect: had + V3."],
      ["Future Tenses", "Simple future: will + V1 (I will help you) for decisions/predictions; be going to + V1 for plans and evidence (Look at the clouds! It is going to rain). Future continuous: will be + V-ing. Future perfect: will have + V3 (By 2030, I will have graduated).", "Present continuous can also express fixed arrangements: I'm meeting him tomorrow."],
      ["Subject–Verb Agreement", "Singular subjects take singular verbs: 'Everyone is…', 'Each of the students has…', 'The news is…', 'Mathematics is…'. 'Neither… nor' / 'either… or': the verb follows the nearer subject.", "Jebakan: 'The list of items are…' (salah) → 'The list of items is…'"],
      ["Signal Words", "Simple present: usually, often, every. Present perfect: since, for, just, already, yet, ever, never. Simple past: yesterday, ago, last. Past perfect: before, after, by the time. Future: tomorrow, next, soon.", "Soal TKA/UTBK: pilih bentuk kata kerja yang tepat sesuai konteks waktu."]
    ],
    q: [
      ["'She ___ to school every day.'", "go|goes|went|going", 1, 1, "Simple present, 3rd person."],
      ["'Look! The children ___ in the rain.'", "play|are playing|played|have played", 1, 1, "Now → continuous."],
      ["'I ___ in this town since 2015.'", "live|lived|have lived|am living", 2, 2, "Since → present perfect."],
      ["'When I arrived, the film ___.'", "already started|had already started|has already started|starts", 1, 2, "Before another past action."],
      ["'Look at those dark clouds! It ___ rain.'", "will|is going to|was going to|has", 1, 2, "Evidence → going to."],
      ["'By next year, she ___ her thesis.'", "will finish|will have finished|finishes|finished", 1, 3, "Future perfect."],
      ["'Each of the students ___ a laptop.'", "have|has|are having|were", 1, 2, "Each → singular."],
      ["'I ___ TV when the electricity went off.'", "watched|was watching|am watching|have watched", 1, 2, "Interrupted past action."],
      ["'Mathematics ___ my favourite subject.'", "are|is|were|be", 1, 2, "Singular noun."],
      ["'Neither the teacher nor the students ___ here.'", "is|are|was|has", 1, 3, "Nearer subject: students."]
    ],
    p: [["Simple past", "Present perfect", "Simple past: finished time (yesterday). Present perfect: unfinished time or present result (since, already)."], ["will", "be going to", "will: spontaneous decisions/predictions; going to: plans or evidence-based predictions."], ["Past continuous", "Past perfect", "Past continuous: in progress at a past moment; past perfect: completed before another past event."]],
    so: ["Signal word fits best with…", "Simple present|Present perfect|Simple past", ["usually@0", "every morning@0", "always@0", "since 2020@1", "already@1", "for three years@1", "yesterday@2", "two days ago@2", "last week@2"]],
    t: ["Simple present tense = S + V1(s/es) for habits and facts", "Present continuous tense = am/is/are + V-ing for actions happening now", "Present perfect tense = have/has + V3 for past actions related to now", "Present perfect continuous = have/has been + V-ing for duration up to now", "Simple past tense = S + V2 for completed past actions", "Past continuous tense = was/were + V-ing for actions in progress in the past", "Past perfect tense = had + V3 for actions before another past action", "Simple future tense = will + V1", "Future perfect tense = will have + V3 for actions completed by a future time", "Be going to = Form for plans and predictions with evidence", "Subject-verb agreement = Matching the verb with the subject in number", "Signal word = Time expression that shows which tense to use", "V3 = Past participle form of a verb", "Auxiliary verb = Helping verb such as be, have, do"]
  });

  /* ── KELAS 11 ─────────────────────────────────────── */
  A({
    id: "bgexpress", title: "Opinion, Suggestion & Offer", icon: "💬",
    tag: "Asking and giving opinions, suggestions, offers, and showing agreement.",
    c: [
      ["Opinion", "Asking: What do you think about…? How do you feel about…? What's your opinion on…? Giving: I think…, In my opinion…, I believe…, As far as I'm concerned…, Personally, I feel…", "Soal dialog TKA: pilih respon yang sesuai konteks."],
      ["Agreement & Disagreement", "Agreeing: I agree with you, That's true, Exactly, Absolutely, I couldn't agree more. Disagreeing: I don't think so, I'm afraid I disagree, I see your point, but…, Not necessarily.", "'I couldn't agree more' = sangat setuju (bukan tidak setuju!)."],
      ["Suggestion", "Asking: What should I do? Do you have any suggestions? Giving: You should/ought to + V1, Why don't you…?, How about/What about + V-ing?, Let's…, I suggest (that) you + V1, I recommend + V-ing.", "How about going…? (V-ing), bukan How about go."],
      ["Offer", "Offering help or things: Can I help you?, Would you like some tea?, Let me carry your bag, Shall I open the window? Accepting: Yes, please. That would be nice. Declining: No, thank you. I can manage.", "Would you like + noun / to V1."],
      ["Intention & Hope", "Intention: I'm going to…, I intend to…, I'm planning to… Hope: I hope…, I wish… (for unreal situations: I wish I were taller).", "'Hope' untuk hal yang mungkin; 'wish' untuk hal yang tidak nyata."]
    ],
    q: [
      ["'What do you think about the new canteen?' The speaker is asking for…", "Suggestion|Opinion|Offer|Permission", 1, 1, "Opinion."],
      ["'I couldn't agree more.' This means the speaker…", "Disagrees|Strongly agrees|Is confused|Refuses", 1, 2, "Strong agreement."],
      ["'How about ___ to the library?'", "go|going|went|to go", 1, 2, "How about + V-ing."],
      ["'You look tired. You ___ take a rest.'", "should|must not|would|might not", 0, 1, "Suggestion."],
      ["'Would you like some coffee?' — '___'", "Yes, please.|No, I don't like you.|I disagree.|I think so.", 0, 1, "Accepting an offer."],
      ["'I see your point, but…' is used to…", "Agree completely|Disagree politely|Offer help|Ask for permission", 1, 2, "Polite disagreement."],
      ["'Shall I close the window?' is an expression of…", "Opinion|Offer|Disagreement|Complaint", 1, 1, "Offer."],
      ["'I suggest that he ___ a doctor.'", "sees|see|saw|seeing", 1, 3, "Subjunctive: suggest that + V1."],
      ["'I wish I ___ fly.'", "can|could|will|am", 1, 3, "Unreal wish."],
      ["A: 'Our school needs more trees.' B: 'Exactly!' B…", "Disagrees|Agrees|Offers help|Asks a question", 1, 1, "Agreement."]
    ],
    p: [["Opinion", "Suggestion", "Opinion: what you think (I think…). Suggestion: what someone should do (You should…)."], ["Hope", "Wish", "Hope: possible situations (I hope you pass). Wish: unreal situations (I wish I were rich)."], ["How about + V-ing", "Why don't you + V1", "Both give suggestions; 'How about going?' vs 'Why don't you go?'"]],
    so: ["Expression function:", "Giving opinion|Giving suggestion|Offering", ["In my opinion, the movie is too long.@0", "I believe social media has pros and cons.@0", "As far as I'm concerned, it's fair.@0", "You'd better see a dentist.@1", "Why don't you join the debate club?@1", "I recommend reading this novel.@1", "Can I help you with your bags?@2", "Would you like a cup of tea?@2", "Let me carry that for you.@2"]],
    t: ["Opinion = What someone thinks about something", "Agreement = Expression showing you share an opinion", "Disagreement = Expression showing a different opinion", "Suggestion = Idea about what someone should do", "Offer = Expression of willingness to give or do something", "Intention = A plan to do something", "Hope = Wanting something possible to happen", "Wish = Wanting something unreal or unlikely", "Should = Modal for advice", "Ought to = Modal for advice or duty", "Recommend = Suggest something as good", "Polite = Having good manners", "Absolutely = Completely; strongly agree", "Personally = From my own point of view"]
  });

  A({
    id: "bganalytical", title: "Analytical Exposition", icon: "🧠",
    tag: "Arguing that something IS the case, with logical arguments.",
    c: [
      ["Purpose", "An analytical exposition persuades readers that an idea is important or true by presenting arguments. It answers 'Is it the case?' e.g. 'Smoking is dangerous', 'Reading is important'.", "Berbeda dari hortatory exposition yang menyuruh pembaca melakukan sesuatu (should)."],
      ["Generic Structure", "(1) Thesis: the writer's position. (2) Arguments: points and elaboration supporting the thesis (usually 2–4). (3) Reiteration/Conclusion: restating the thesis.", "Reiteration sering diawali 'Therefore', 'From the facts above', 'In conclusion'."],
      ["Language Features", "Simple present tense, relational processes (is, has), mental processes (believe, think), internal conjunctions (firstly, secondly, furthermore, moreover), causal conjunctions (because, therefore, consequently), and emotive words (alarming, worthwhile).", "Kata 'moreover' dan 'furthermore' = selain itu."],
      ["Main Idea & Arguments", "Each argument paragraph has a main idea (topic sentence) and elaboration (supporting details, data, examples). In TKA, 'The main idea of paragraph 2 is…' usually points to the argument's first sentence.", "Pilih jawaban yang cukup luas mencakup seluruh paragraf."],
      ["Fact vs Opinion", "Facts can be proven (According to WHO, tobacco kills 8 million people a year). Opinions express beliefs (Smoking is the worst habit). Strong arguments combine opinion with facts.", "Soal 'Which statement is a fact?'"]
    ],
    q: [
      ["Analytical exposition aims to…", "Persuade readers that something is the case|Tell a funny story|Describe a person|Give instructions", 0, 1, "Persuade with arguments."],
      ["The first part of an analytical exposition is the…", "Orientation|Thesis|Reiteration|Events", 1, 1, "Thesis."],
      ["The last part that restates the writer's position is the…", "Argument|Reiteration|Complication|Identification", 1, 1, "Reiteration."],
      ["'Firstly', 'secondly', 'moreover' are…", "Internal conjunctions|Adjectives|Prepositions|Pronouns", 0, 2, "Ordering arguments."],
      ["Which statement is a fact?", "Fast food is disgusting.|WHO reports that obesity has tripled since 1975.|Everyone should stop eating fast food.|Fast food is the worst invention.", 1, 2, "Provable."],
      ["The difference between analytical and hortatory exposition is that hortatory…", "Has recommendations telling readers what should be done|Has no thesis|Uses past tense|Is fiction", 0, 2, "Recommendation."],
      ["'Consequently' has a similar meaning to…", "However|As a result|Although|For example", 1, 2, "Result."],
      ["The tense mainly used is…", "Simple present|Simple past|Past perfect|Future perfect", 0, 1, "General truths."],
      ["The main idea of an argument paragraph is usually in the…", "Topic sentence|Last word|Title only|Reference list", 0, 2, "Topic sentence."],
      ["'Moreover, exercise improves mood.' The word 'moreover' introduces…", "A contrast|An additional point|A conclusion|An example of time", 1, 2, "Addition."]
    ],
    p: [["Analytical exposition", "Hortatory exposition", "Analytical: argues something is the case. Hortatory: argues something should be done (recommendation)."], ["Thesis", "Reiteration", "Thesis states the position at the start; reiteration restates it at the end."], ["Fact", "Opinion", "Fact can be proven; opinion expresses belief."]],
    so: ["Connector function:", "Adding|Contrasting|Result", ["Moreover@0", "Furthermore@0", "In addition@0", "However@1", "Nevertheless@1", "On the other hand@1", "Therefore@2", "Consequently@2", "As a result@2"]],
    t: ["Analytical exposition = Text persuading readers that something is the case", "Thesis = Statement of the writer's position", "Argument = Reason supporting the thesis", "Elaboration = Details supporting an argument", "Reiteration = Restatement of the thesis", "Internal conjunction = Word that orders arguments (firstly, moreover)", "Causal conjunction = Word showing cause or effect (because, therefore)", "Moreover = In addition; besides", "Consequently = As a result", "Nevertheless = In spite of that; however", "Topic sentence = Sentence that states the main idea of a paragraph", "Persuade = Make someone believe something", "Evidence = Facts that support a claim", "Emotive word = Word that expresses feelings"]
  });

  A({
    id: "bgprocedure", title: "Procedure Text", icon: "🍳",
    tag: "How to make or do something step by step.",
    c: [
      ["Purpose", "A procedure text tells readers how to make or do something through a sequence of steps: recipes, manuals, game rules, and directions (How to Make Fried Rice, How to Operate a Rice Cooker).", "TKA Bahasa Inggris menguji teks procedure untuk level A2–B1."],
      ["Generic Structure", "(1) Goal/aim: what will be made or done. (2) Materials/ingredients/tools. (3) Steps/methods: actions in order. (Sometimes: result or tips).", "Bahan-bahan biasanya berbentuk daftar."],
      ["Language Features", "Imperative sentences (Cut the onions; Don't overcook), action verbs (mix, pour, stir, boil), sequence words (first, next, then, finally), adverbials of time, manner and quantity (for 5 minutes, carefully, two spoonfuls), and simple present.", "Imperatif dimulai dengan V1 tanpa subjek."],
      ["Cooking Verbs", "Chop (memotong kecil), slice (mengiris tipis), peel (mengupas), stir (mengaduk), fry (menggoreng), boil (merebus), steam (mengukus), grate (memarut), knead (menguleni), pour (menuang), sprinkle (menaburkan).", "Soal: 'What should we do after boiling the water?'"],
      ["Reading Strategies", "Find the goal (title), list of materials, and the order of steps. Questions often ask: what is needed, which step comes before/after, why something must be done, and the meaning of a verb in context.", "Kata 'until', 'before', 'after' menunjukkan urutan."]
    ],
    q: [
      ["The purpose of a procedure text is to…", "Tell how to make or do something|Retell an event|Describe a place|Entertain with a story", 0, 1, "Steps."],
      ["Most sentences in a procedure text are…", "Imperative|Interrogative|Passive past|Conditional", 0, 1, "Commands."],
      ["'___ the onions into small pieces.'", "Chop|Chopping|Chopped|To chopping", 0, 1, "Imperative V1."],
      ["The word 'stir' means…", "To mix a liquid with a spoon|To fry quickly|To cut thinly|To boil", 0, 2, "Stir = mengaduk."],
      ["The part listing what we need is called…", "Goal|Materials/ingredients|Steps|Reiteration", 1, 1, "Materials."],
      ["'Peel the bananas.' 'Peel' means…", "Remove the skin|Boil|Mash|Freeze", 0, 1, "Kupas."],
      ["Which word shows sequence?", "Finally|Delicious|Carefully|Two spoons", 0, 1, "Sequence."],
      ["'Boil the water ___ it bubbles.'", "until|although|because of|despite", 0, 2, "Until = sampai."],
      ["'Don't open the lid while cooking.' This is a…", "Negative imperative|Question|Opinion|Passive", 0, 2, "Don't + V1."],
      ["'Steam the cake for 30 minutes.' '30 minutes' is an adverbial of…", "Time|Place|Manner|Reason", 0, 2, "Duration."]
    ],
    p: [["Chop", "Slice", "Chop: cut into small pieces. Slice: cut into thin flat pieces."], ["Boil", "Steam", "Boil: cook in hot water. Steam: cook with water vapour."], ["Goal", "Steps", "Goal: what will be made. Steps: actions in order."]],
    so: ["Cooking verb meaning:", "Cutting|Cooking with heat|Mixing/adding", ["chop@0", "slice@0", "dice@0", "fry@1", "boil@1", "steam@1", "bake@1", "stir@2", "pour@2", "sprinkle@2"]],
    t: ["Procedure text = Text that tells how to make or do something", "Goal = The aim of a procedure", "Materials = Things needed", "Steps = Sequence of actions", "Imperative sentence = Sentence giving a command", "Chop = Cut into small pieces", "Slice = Cut into thin pieces", "Peel = Remove the skin", "Stir = Mix with a spoon", "Boil = Cook in hot bubbling water", "Steam = Cook with water vapour", "Grate = Rub food into small pieces", "Knead = Press and fold dough", "Sprinkle = Scatter small drops or bits over something"]
  });

  A({
    id: "bgexplanation", title: "Explanation Text", icon: "🌧️",
    tag: "How and why natural or social phenomena happen.",
    c: [
      ["Purpose", "An explanation text explains the processes involved in the formation or workings of natural or socio-cultural phenomena: How does rain happen? Why do earthquakes occur? How does the internet work?", "Mirip teks eksplanasi dalam Bahasa Indonesia."],
      ["Generic Structure", "(1) General statement: introduces the phenomenon. (2) Sequenced explanation: series of steps explaining how/why (cause and effect). (3) Closing/concluding statement (optional).", "Sering dilengkapi diagram."],
      ["Language Features", "Simple present tense, passive voice (Water is evaporated…), action verbs, causal conjunctions (because, so, as a result, therefore), time connectives (first, then, when), and technical terms (evaporation, condensation, tectonic plates).", "Passive dipakai karena fokus pada proses."],
      ["The Water Cycle", "Evaporation (water turns into vapour because of the sun) → condensation (vapour cools and forms clouds) → precipitation (water falls as rain, snow, hail) → collection/runoff (water flows into rivers and seas).", "Transpiration: water released by plants."],
      ["Cause & Effect Words", "Cause: because, because of, due to, since, as. Effect: so, therefore, consequently, as a result, thus, hence, leads to, results in.", "'due to' + noun; 'because' + clause."]
    ],
    q: [
      ["An explanation text explains…", "How or why a phenomenon happens|How to cook food|A personal experience|A person's appearance", 0, 1, "Phenomena."],
      ["The process when water changes into vapour is…", "Condensation|Evaporation|Precipitation|Collection", 1, 1, "Evaporation."],
      ["'Clouds are formed when vapour cools.' This sentence uses…", "Passive voice|Past tense|Imperative|Future tense", 0, 2, "are formed."],
      ["Precipitation means…", "Water falling as rain, snow or hail|Water turning into gas|Plants releasing water|Water flowing into the sea", 0, 1, "Rain."],
      ["Which word shows a result?", "Because|Therefore|Since|Due to", 1, 2, "Therefore."],
      ["'The flight was delayed ___ the storm.'", "because|due to|so|therefore", 1, 2, "due to + noun."],
      ["The first part of an explanation text is…", "Sequenced explanation|General statement|Coda|Orientation", 1, 1, "General statement."],
      ["Earthquakes happen mainly because…", "Tectonic plates move and release energy|The moon is full|Clouds collide|Rivers overflow", 0, 1, "Plate tectonics."],
      ["Explanation text differs from procedure text because explanation…", "Explains processes of phenomena, not instructions|Uses imperatives|Has a list of materials|Tells a story", 0, 2, "Different purpose."],
      ["'Deforestation leads to floods.' 'leads to' means…", "Prevents|Causes|Follows|Reduces", 1, 2, "Causes."]
    ],
    p: [["Evaporation", "Condensation", "Evaporation: liquid → vapour. Condensation: vapour → liquid droplets (clouds)."], ["because", "because of / due to", "'because' + clause (because it rained); 'because of/due to' + noun (because of the rain)."], ["Explanation text", "Procedure text", "Explanation: how/why phenomena happen. Procedure: how to do or make something."]],
    so: ["Word shows…", "Cause|Effect", ["because@0", "due to@0", "since@0", "owing to@0", "therefore@1", "as a result@1", "consequently@1", "thus@1"]],
    t: ["Explanation text = Text that explains how or why phenomena happen", "General statement = Introduction of the phenomenon", "Sequenced explanation = Steps of the process", "Phenomenon = An event or fact that can be observed", "Evaporation = Process of liquid turning into vapour", "Condensation = Process of vapour turning into liquid", "Precipitation = Water falling from clouds", "Transpiration = Release of water vapour by plants", "Tectonic plate = Large piece of the earth's crust", "Due to = Because of", "Consequently = As a result", "Passive voice = Sentence where the subject receives the action", "Deforestation = Cutting down of forests", "Erosion = Wearing away of soil or rock"]
  });

  A({
    id: "bgpassive", title: "Passive Voice", icon: "🔄",
    tag: "When the action matters more than who does it.",
    c: [
      ["Form", "Passive = be + past participle (V3). The object of the active sentence becomes the subject. Active: 'People speak English worldwide.' Passive: 'English is spoken worldwide (by people).'", "'by + agent' boleh dihilangkan jika pelaku tidak penting atau tidak diketahui."],
      ["Passive in Tenses", "Simple present: is/am/are + V3. Present continuous: is/are being + V3. Present perfect: has/have been + V3. Simple past: was/were + V3. Past perfect: had been + V3. Future: will be + V3. Modal: can/must/should be + V3.", "The road is being repaired. The thief has been caught."],
      ["When to Use", "When the doer is unknown (My bike was stolen), unimportant (Rice is grown in Asia), obvious (He was arrested), or when we focus on the process (in reports, explanation, news, and scientific texts).", "Berita: 'Three people were injured in the accident.'"],
      ["Causative", "Causative have/get: someone does something for us. 'I had my hair cut' (passive causative: have + object + V3). 'I had the barber cut my hair' (active: have + agent + V1). 'I got my car repaired'.", "Causative sering diuji di UTBK."],
      ["Common Mistakes", "Intransitive verbs (happen, arrive, die) cannot be passive: 'The accident was happened' (wrong) → 'The accident happened'. Use the correct V3: written, taken, built, sold.", "Kata kerja tanpa objek tidak bisa dipasifkan."]
    ],
    q: [
      ["Passive form of 'They build a bridge' is…", "A bridge builds by them.|A bridge is built by them.|A bridge was build.|A bridge built them.", 1, 1, "is + V3."],
      ["'The letter ___ yesterday.'", "is sent|was sent|has sent|sends", 1, 1, "Past passive."],
      ["'The road ___ at the moment.'", "is repaired|is being repaired|was repaired|has repaired", 1, 2, "Present continuous passive."],
      ["'The thief ___ by the police already.'", "has been caught|has caught|is catching|caught", 0, 2, "Present perfect passive."],
      ["'This homework must ___ today.'", "finish|be finished|finished|be finishing", 1, 2, "Modal passive."],
      ["Which sentence is INCORRECT?", "The accident happened last night.|The accident was happened last night.|The car was damaged.|Two people were hurt.", 1, 3, "Intransitive verb."],
      ["'I had my hair ___ yesterday.'", "cut|cutting|to cut|cuts", 0, 3, "Causative passive (V3 = cut)."],
      ["Passive voice is often used in…", "News and scientific reports|Love letters only|Greeting cards|Invitations", 0, 1, "Focus on process."],
      ["'Rice ___ in many Asian countries.'", "grows|is grown|grown|is growing by", 1, 2, "Simple present passive."],
      ["'The new library ___ next year.'", "will build|will be built|is built|was built", 1, 2, "Future passive."]
    ],
    p: [["Active voice", "Passive voice", "Active: subject does the action. Passive: subject receives the action (be + V3)."], ["have + object + V3", "have + agent + V1", "'I had my car washed' (passive causative) vs 'I had him wash my car' (active causative)."], ["Transitive verb", "Intransitive verb", "Transitive has an object and can be passive; intransitive (happen, arrive) cannot."]],
    so: ["Passive form matches tense:", "Simple present|Simple past|Present perfect", ["is written@0", "are sold@0", "am invited@0", "was written@1", "were sold@1", "was invited@1", "has been written@2", "have been sold@2"]],
    t: ["Passive voice = Sentence where the subject receives the action", "Active voice = Sentence where the subject does the action", "Past participle = Third form of a verb (V3)", "Agent = The doer of the action in a passive sentence", "Causative = Structure showing someone causes another to do something", "Transitive verb = Verb that takes an object", "Intransitive verb = Verb that does not take an object", "Modal passive = modal + be + V3", "Present perfect passive = has/have been + V3", "Present continuous passive = is/are being + V3", "Future passive = will be + V3", "By-phrase = Phrase showing the agent", "Object = Receiver of an action in an active sentence", "Arrested = Taken by police"]
  });

  A({
    id: "bgcond", title: "Conditional Sentences", icon: "🔀",
    tag: "If… then…: real, unreal, and past unreal conditions.",
    c: [
      ["Type 0 & Type 1", "Type 0 (general truth): If + simple present, simple present (If you heat ice, it melts). Type 1 (possible future): If + simple present, will + V1 (If it rains, I will stay home).", "'Unless' = if not: Unless you study, you will fail."],
      ["Type 2 (Present Unreal)", "If + simple past, would/could + V1. Used for imaginary or unlikely situations now. 'If I had money, I would buy a laptop.' (Fact: I don't have money.) Use 'were' for all subjects: 'If I were you, I would apologise.'", "Fakta kebalikannya: positif ↔ negatif, past → present."],
      ["Type 3 (Past Unreal)", "If + past perfect, would have + V3. Imaginary situations in the past. 'If she had studied, she would have passed.' (Fact: She didn't study, so she didn't pass.)", "Fakta: past perfect → simple past."],
      ["Inversion", "Formal conditionals without 'if': 'Should you need help, call me' (Type 1). 'Were I rich, I would travel' (Type 2). 'Had I known, I would have come' (Type 3).", "Sering muncul di UTBK grammar."],
      ["Mixed & Wish", "Mixed conditional: If + past perfect, would + V1 (If I had slept earlier, I wouldn't be tired now). Wish follows similar patterns: I wish I were (present), I wish I had gone (past).", "Fact of 'I wish I had a car' → I don't have a car."]
    ],
    q: [
      ["'If it rains, we ___ the match.'", "cancel|will cancel|would cancel|would have cancelled", 1, 1, "Type 1."],
      ["'If I ___ you, I would apologise.'", "am|were|had been|be", 1, 2, "Type 2 with were."],
      ["'If she had studied, she ___.'", "will pass|would pass|would have passed|passes", 2, 2, "Type 3."],
      ["'If I had a car, I would drive you home.' Fact:", "I have a car.|I don't have a car, so I can't drive you home.|I had a car.|I will buy a car.", 1, 2, "Reverse."],
      ["'If you heat ice, it ___.'", "melts|will melted|would melt|melted", 0, 1, "Type 0."],
      ["'___ I known, I would have come.'", "Had|Have|Were|Should", 0, 3, "Inversion type 3."],
      ["'Unless you hurry, you will be late' means…", "If you hurry, you will be late.|If you don't hurry, you will be late.|You hurried and were late.|You are always late.", 1, 2, "Unless = if not."],
      ["'If he hadn't missed the bus, he wouldn't have been late.' Fact:", "He missed the bus, so he was late.|He didn't miss the bus.|He is late now.|He will miss the bus.", 0, 3, "Past facts."],
      ["'I wish I ___ taller.'", "am|were|will be|have been", 1, 2, "Unreal present."],
      ["'Should you need help, ___ me.'", "call|called|would call|calling", 0, 3, "Inversion type 1 + imperative."]
    ],
    p: [["Type 1", "Type 2", "Type 1: real possibility (If + present, will). Type 2: unreal present (If + past, would)."], ["Type 2", "Type 3", "Type 2: unreal now (If + V2, would + V1). Type 3: unreal past (If + had V3, would have V3)."], ["if not", "unless", "'Unless you study' = 'If you don't study'."]],
    so: ["Conditional type:", "Type 1|Type 2|Type 3", ["If it rains, I will stay home.@0", "If you study, you will pass.@0", "If I were a bird, I would fly.@1", "If I had money, I would buy it.@1", "Were I rich, I would travel.@1", "If she had come, she would have met him.@2", "Had I known, I would have helped.@2"]],
    t: ["Conditional sentence = Sentence with an if-clause and a main clause", "Type 0 conditional = Conditional for general truths", "Type 1 conditional = Conditional for real future possibilities", "Type 2 conditional = Conditional for unreal present situations", "Type 3 conditional = Conditional for unreal past situations", "If-clause = The condition part of a conditional", "Main clause = The result part of a conditional", "Unless = If not", "Inversion = Changing word order, e.g. Had I known", "Mixed conditional = Past condition with present result", "Wish = Expression of an unreal desire", "Fact = The real situation behind an unreal conditional", "Would = Modal used in the result clause of unreal conditionals", "Past perfect = had + V3"]
  });

  A({
    id: "bgletter", title: "Personal & Formal Letters", icon: "📨",
    tag: "Writing emails and letters: friendly or formal.",
    c: [
      ["Personal Letter", "A personal letter is written to family or friends. Parts: date, salutation (Dear Mia,), opening (How are you?), body (news, stories), closing (Hope to hear from you soon), complimentary close (Love/Best wishes), and name.", "Bahasa santai, boleh kontraksi (I'm, don't)."],
      ["Formal Letter", "A formal letter is written to institutions (job application, complaint, request). Parts: sender's address, date, recipient's address, salutation (Dear Sir/Madam), body (purpose, details), closing (I look forward to hearing from you), complimentary close (Yours faithfully/sincerely), signature and name.", "Yours faithfully jika nama penerima tak diketahui; Yours sincerely jika diketahui."],
      ["Application Letter", "Includes the source of the vacancy, position applied for, qualifications, enclosures (CV, certificates), and request for an interview. 'I am writing to apply for the position of…'", "Bahasa Indonesia: surat lamaran pekerjaan."],
      ["Email Etiquette", "Clear subject line, polite greeting, short paragraphs, proper sign-off, and check attachments. Avoid all capitals (it looks like shouting) and slang in formal emails.", "Subject: Request for Internship Information."],
      ["Reading Letters (TKA)", "Typical questions: the purpose of the letter, the relationship between writer and reader, what the writer will do next, and implied feelings.", "Purpose sering ada di paragraf pertama."]
    ],
    q: [
      ["'Yours faithfully' is used when…", "You know the recipient's name|You don't know the recipient's name|Writing to a friend|Writing a diary", 1, 2, "Dear Sir/Madam."],
      ["Which salutation is formal?", "Hi Bro,|Dear Sir or Madam,|Hey there,|What's up,", 1, 1, "Formal."],
      ["The purpose of a formal letter is usually stated in…", "The first paragraph|The signature|The envelope|The P.S.", 0, 2, "Opening."],
      ["'I look forward to hearing from you' is a…", "Closing sentence|Salutation|Address|Subject line", 0, 1, "Closing."],
      ["A personal letter is written to…", "A company manager|Family or friends|A government office|A newspaper editor", 1, 1, "Personal."],
      ["'Please find attached my CV.' The writer…", "Sends a CV with the email|Asks for a CV|Lost a CV|Refuses to send a CV", 0, 2, "Attachment."],
      ["Writing a formal email in all capitals is considered…", "Polite|Shouting/rude|Professional|Required", 1, 1, "Etiquette."],
      ["'I am writing to apply for the position of receptionist.' This is from a(n)…", "Application letter|Invitation|Personal letter|Recipe", 0, 1, "Application."],
      ["'Yours sincerely' is used when…", "The recipient's name is known|The recipient is unknown|Writing to yourself|It is a diary", 0, 2, "Dear Mr. Smith."],
      ["P.S. at the end of a letter means…", "Postscript (additional note)|Personal signature|Please send|Public service", 0, 1, "Postscript."]
    ],
    p: [["Personal letter", "Formal letter", "Personal: friendly, informal language. Formal: official, polite and structured."], ["Yours faithfully", "Yours sincerely", "Faithfully: name unknown (Dear Sir/Madam). Sincerely: name known (Dear Ms. Lee)."], ["Salutation", "Complimentary close", "Salutation opens (Dear…); complimentary close ends (Best regards)."]],
    so: ["This belongs to a…", "Personal letter|Formal letter", ["Dear Mia,@0", "How's your holiday?@0", "Love, Rara@0", "Can't wait to see you!@0", "Dear Sir or Madam,@1", "I am writing to complain about…@1", "Yours faithfully,@1", "I look forward to your reply.@1"]],
    t: ["Personal letter = Informal letter to family or friends", "Formal letter = Official letter to an institution", "Salutation = Greeting at the start of a letter", "Complimentary close = Polite ending before the signature", "Yours faithfully = Formal close when the recipient's name is unknown", "Yours sincerely = Formal close when the recipient's name is known", "Enclosure = Document sent with a letter", "Application letter = Letter applying for a job", "Postscript = Extra note added after the signature", "Subject line = Title of an email", "Attachment = File sent with an email", "Recipient = Person who receives a letter", "Vacancy = Available job position", "Etiquette = Rules of polite behaviour"]
  });

  A({
    id: "bgreported", title: "Reported Speech", icon: "🗣️",
    tag: "Telling what someone else said: backshift of tense and pronouns.",
    c: [
      ["Statements", "Direct: She said, 'I am tired.' → Reported: She said (that) she was tired. Use say (no object) or tell + object: He told me that he was busy.", "Say something; tell someone."],
      ["Tense Backshift", "Present simple → past simple; present continuous → past continuous; present perfect / past simple → past perfect; will → would; can → could; must → had to; may → might.", "Jika reporting verb present (He says…), tense tidak berubah."],
      ["Time & Place Changes", "now → then; today → that day; tomorrow → the next/following day; yesterday → the day before/the previous day; next week → the following week; here → there; this → that; ago → before.", "These changes are needed when time has passed."],
      ["Questions", "Yes/No questions: use if/whether + statement order: 'Are you ready?' → She asked if I was ready. Wh-questions: keep the wh-word + statement order: 'Where do you live?' → He asked where I lived.", "Tidak ada tanda tanya, tidak ada inversi."],
      ["Commands & Requests", "Use tell/ask/order + object + (not) to + V1: 'Close the door.' → He told me to close the door. 'Don't be late.' → She asked us not to be late.", "Request: asked; command: told/ordered."]
    ],
    q: [
      ["She said, 'I am hungry.' → She said that she ___ hungry.", "is|was|has been|will be", 1, 1, "Backshift."],
      ["He said, 'I will call you.' → He said that he ___ call me.", "will|would|can|shall", 1, 1, "will → would."],
      ["'Where do you live?' she asked. → She asked me where ___.", "do I live|I lived|did I live|I live?", 1, 2, "Statement order + backshift."],
      ["'Are you ready?' he asked. → He asked ___ I was ready.", "that|if|what|did", 1, 2, "Yes/No → if/whether."],
      ["'Don't be late,' the teacher said. → The teacher told us ___ late.", "not be|not to be|don't be|to not being", 1, 2, "Negative command."],
      ["'tomorrow' in reported speech usually changes to…", "yesterday|the next day|today|now", 1, 1, "Time shift."],
      ["He said, 'I have finished my work.' → He said that he ___ his work.", "has finished|had finished|finished|finishes", 1, 2, "Present perfect → past perfect."],
      ["'I can swim,' she said. → She said that she ___ swim.", "can|could|could have|may", 1, 1, "can → could."],
      ["Which is correct?", "She said me that she was tired.|She told me that she was tired.|She told that she was tired.|She said to me she is tired yesterday.", 1, 2, "tell + object."],
      ["'Please open the window,' he said to me. → He ___ me to open the window.", "said|asked|told that|asked that", 1, 2, "Request → asked."]
    ],
    p: [["say", "tell", "say + (that) clause, no object; tell + object (told me)."], ["Direct speech", "Reported speech", "Direct quotes exact words; reported speech retells them with backshift."], ["Yes/No question", "Wh-question", "Yes/No → asked if/whether; Wh- → asked + wh-word + statement order."]],
    so: ["Reported form:", "will → would|can → could|am/is → was", ["'I will help.' → he would help@0", "'We will come.' → they would come@0", "'I can drive.' → she could drive@1", "'You can go.' → I could go@1", "'I am busy.' → he was busy@2", "'It is late.' → it was late@2"]],
    t: ["Reported speech = Retelling what someone said without quoting", "Direct speech = Exact words in quotation marks", "Backshift = Moving a tense one step into the past", "Reporting verb = Verb such as say, tell, ask", "Indirect question = Reported question in statement order", "Whether = Word used like if in reported yes/no questions", "Command = Order to do something", "Request = Polite asking", "The following day = Reported form of tomorrow", "The day before = Reported form of yesterday", "Then = Reported form of now", "Statement order = Subject before verb", "Tell = Report with an object", "Say = Report without an object"]
  });

  /* ── KELAS 12 ─────────────────────────────────────── */
  A({
    id: "bghortatory", title: "Hortatory Exposition", icon: "📣",
    tag: "Persuading readers that something SHOULD or SHOULD NOT be done.",
    c: [
      ["Purpose", "A hortatory exposition persuades readers that something should or should not be done (e.g. 'Students Should Not Bring Smartphones to School', 'We Should Reduce Plastic Use').", "Kata kunci: should, must, need to, it is important to."],
      ["Generic Structure", "(1) Thesis: statement of the issue/position. (2) Arguments: reasons supporting the recommendation. (3) Recommendation: what should or should not be done.", "Bedanya dengan analytical: penutup berupa recommendation, bukan reiteration."],
      ["Language Features", "Simple present tense, modals (should, must, ought to, need to), mental verbs (believe, think), causal and internal conjunctions, persuasive and emotive words (urgent, crucial, devastating), and abstract nouns (policy, awareness).", "Recommendation: 'Therefore, the government should…'"],
      ["Reading Questions", "'What does the writer suggest?' → recommendation. 'Why does the writer think…?' → arguments. 'The text is mainly about…' → thesis.", "Cari kalimat 'should' di paragraf terakhir."],
      ["Writing Tips", "State a clear position, give 2–3 strong arguments with evidence, address the reader directly, and end with a practical recommendation.", "Gunakan connector: firstly, in addition, finally."]
    ],
    q: [
      ["Hortatory exposition aims to persuade readers that…", "Something should or should not be done|Something happened in the past|A thing looks beautiful|A process works", 0, 1, "Recommendation."],
      ["The last part of a hortatory exposition is…", "Reiteration|Recommendation|Resolution|Re-orientation", 1, 1, "Recommendation."],
      ["Which sentence is a recommendation?", "Plastic takes 400 years to decompose.|We should bring our own shopping bags.|Plastic was invented in 1907.|Many people use plastic.", 1, 1, "should."],
      ["Modal verbs commonly used are…", "should, must, ought to|was, were|did, does|am, is", 0, 1, "Modals."],
      ["The main difference from analytical exposition is that hortatory…", "Ends with a recommendation|Has no arguments|Uses past tense|Has no thesis", 0, 2, "Recommendation."],
      ["'Crucial' means…", "Very important|Not important|Funny|Old", 0, 2, "Crucial."],
      ["'Therefore, schools must ban junk food.' The word 'therefore' shows…", "Contrast|Conclusion/result|Example|Time", 1, 2, "Result."],
      ["Which title fits a hortatory exposition?", "My Holiday in Bali|Why We Should Plant More Trees|How to Make Tea|The Legend of Toba", 1, 1, "Should."],
      ["Arguments in hortatory exposition are used to…", "Support the recommendation|Tell a story|Describe a person|Introduce characters", 0, 1, "Support."],
      ["'Ought to' has a similar meaning to…", "Should|Can|Might|Would", 0, 2, "Advice."]
    ],
    p: [["Hortatory exposition", "Analytical exposition", "Hortatory ends with a recommendation (should); analytical ends with reiteration (it is the case)."], ["Argument", "Recommendation", "Argument gives reasons; recommendation says what should be done."], ["should", "must", "should: advice; must: strong obligation."]],
    so: ["Part of hortatory exposition:", "Thesis|Argument|Recommendation", ["Plastic waste has become a serious problem.@0", "Junk food is harmful for students.@0", "Firstly, plastic pollutes the ocean and kills marine animals.@1", "Moreover, junk food causes obesity.@1", "Therefore, we should reduce single-use plastic.@2", "Schools must stop selling junk food.@2"]],
    t: ["Hortatory exposition = Text persuading readers that something should be done", "Thesis = Statement of the issue", "Argument = Reason supporting the position", "Recommendation = Statement of what should be done", "Modal verb = Auxiliary such as should, must, ought to", "Persuasive = Able to convince", "Crucial = Extremely important", "Urgent = Needing immediate action", "Policy = Official plan of action", "Awareness = Knowledge or understanding of a situation", "Ban = Officially forbid", "Ought to = Should", "Devastating = Causing great damage", "Reduce = Make smaller"]
  });

  A({
    id: "bgdiscussion", title: "Discussion Text", icon: "⚖️",
    tag: "Presenting two sides of an issue before concluding.",
    c: [
      ["Purpose", "A discussion text presents information and opinions about an issue from more than one point of view (pros and cons) before giving a conclusion or recommendation. Example: 'Online Learning: Pros and Cons', 'Should Homework Be Banned?'", "Sering disebut 'argumentative text with two sides'."],
      ["Generic Structure", "(1) Issue: statement and preview of the topic. (2) Arguments for (supporting points). (3) Arguments against (opposing points). (4) Conclusion/recommendation.", "Sisi pro dan kontra harus seimbang."],
      ["Language Features", "Simple present tense, contrastive conjunctions (however, on the other hand, whereas, although, nevertheless), additive conjunctions (moreover, besides), modals (may, might, could), and generic participants (students, the government).", "On the other hand = di sisi lain."],
      ["Concession", "Concession acknowledges the other side: 'Although online learning is flexible, it reduces social interaction.' 'Despite its benefits, …' ('despite' + noun/V-ing).", "Although + clause; despite/in spite of + noun."],
      ["Reading Questions", "Identify the issue, which paragraph gives disadvantages, and the writer's final position. 'What is the writer's conclusion?' is in the last paragraph.", "Distraktor: jawaban yang hanya menyebut satu sisi."]
    ],
    q: [
      ["A discussion text presents…", "Two or more points of view about an issue|Only one opinion|A past story|Instructions", 0, 1, "Pros and cons."],
      ["The first part of a discussion text is the…", "Issue|Orientation|Recommendation|Coda", 0, 1, "Issue."],
      ["'On the other hand' introduces…", "An additional point|A contrasting point|A time sequence|A conclusion", 1, 1, "Contrast."],
      ["'___ it was raining, they continued the match.'", "Although|Despite|Because of|In spite", 0, 2, "Although + clause."],
      ["'Despite ___ tired, she kept studying.'", "being|she was|to be|be", 0, 3, "Despite + V-ing."],
      ["The difference between discussion and exposition is that discussion…", "Presents both sides|Only supports one side|Has no conclusion|Uses past tense", 0, 2, "Balanced."],
      ["Which title suits a discussion text?", "Advantages and Disadvantages of Social Media|My Trip to Bandung|How to Make Batik|Snow White", 0, 1, "Pros and cons."],
      ["'Whereas' is used to show…", "Contrast between two facts|Cause|Time|Purpose", 0, 2, "Contrast."],
      ["The conclusion of a discussion text usually contains…", "The writer's recommendation after weighing both sides|The first argument|The setting|A list of ingredients", 0, 2, "Conclusion."],
      ["'Nevertheless' is closest in meaning to…", "However|Therefore|Because|Moreover", 0, 2, "Contrast."]
    ],
    p: [["Discussion text", "Hortatory exposition", "Discussion presents both sides before concluding; hortatory argues one side and recommends."], ["Although", "Despite", "Although + clause; despite + noun/V-ing."], ["Arguments for", "Arguments against", "For: supporting points (pros). Against: opposing points (cons)."]],
    so: ["Online learning: this point is…", "Argument for (pro)|Argument against (con)", ["Students can study anywhere and anytime.@0", "It saves transport costs.@0", "Learning materials can be replayed.@0", "Not all students have a stable internet connection.@1", "Students may feel isolated.@1", "It is harder to stay focused at home.@1"]],
    t: ["Discussion text = Text presenting different points of view on an issue", "Issue = Topic being discussed", "Arguments for = Supporting points", "Arguments against = Opposing points", "Conclusion = Final position or recommendation", "Pros and cons = Advantages and disadvantages", "On the other hand = Expression introducing a contrast", "Whereas = While on the contrary", "Concession = Admitting a point from the other side", "Although = Despite the fact that", "Despite = Without being affected by", "Nevertheless = However", "Balanced = Giving equal attention to both sides", "Controversial = Causing disagreement"]
  });

  A({
    id: "bgnews", title: "News Item", icon: "📰",
    tag: "Reporting newsworthy events: headline, background, sources.",
    c: [
      ["Purpose", "A news item informs readers about events of the day that are considered newsworthy or important. It is found in newspapers, online news, TV and radio.", "Judul (headline) singkat dan sering menghilangkan to be."],
      ["Generic Structure", "(1) Main event/newsworthy event: summary of the event (5W+1H). (2) Elaboration/background events: what happened, causes, people involved. (3) Source: comments from witnesses, police, officials or experts.", "Paragraf pertama (lead) memuat inti berita."],
      ["Language Features", "Short, telegraphic headlines (Earthquake Hits Lombok), simple past tense in the body, passive voice (Three people were injured), action verbs, saying verbs (said, told, reported), adverbs of time and place, and direct/indirect quotations.", "Headline sering memakai present tense untuk peristiwa lampau."],
      ["5W + 1H", "What happened, Who was involved, When, Where, Why, and How. Good news answers these questions quickly in the lead.", "Pertanyaan TKA: 'Where did the accident happen?'"],
      ["Reading Headlines", "Headlines omit articles and to be: 'Students Win Robot Contest' = Some students won a robot contest. 'To + V1' indicates future: 'President to Visit Papua' = The president will visit Papua.", "Bentuk pasif singkat: 'Thief Caught' = A thief was caught."]
    ],
    q: [
      ["The purpose of a news item is to…", "Inform readers about newsworthy events|Entertain with fiction|Describe a person|Give instructions", 0, 1, "Inform."],
      ["The part containing comments from witnesses or officials is the…", "Main event|Background|Source|Coda", 2, 1, "Source."],
      ["'President to Visit Papua' means the president…", "Visited Papua|Will visit Papua|Is visiting now|Refused to visit", 1, 2, "to + V1 = future."],
      ["'Thief Caught' means…", "A thief caught someone|A thief was caught|A thief is catching|Thieves catch", 1, 2, "Passive."],
      ["5W+1H includes…", "What, Who, When, Where, Why, How|Which, Whose, Whom|Only When and Where|Why and Whether", 0, 1, "5W+1H."],
      ["'Three people were injured in the crash.' The sentence uses…", "Passive voice|Imperative|Conditional|Future tense", 0, 1, "were + V3."],
      ["Saying verbs in news include…", "said, reported, told|ran, jumped|is, am|beautiful, big", 0, 1, "Saying verbs."],
      ["The first paragraph of news that summarises the event is called the…", "Lead|Coda|Resolution|Thesis", 0, 2, "Lead."],
      ["The body of a news item mostly uses…", "Simple past tense|Simple future|Present perfect continuous|Imperatives", 0, 2, "Past events."],
      ["'Floods Hit Jakarta' is an example of a…", "Headline|Moral value|Recommendation|Salutation", 0, 1, "Headline."]
    ],
    p: [["Headline", "Lead", "Headline: short title. Lead: first paragraph summarising the main event."], ["News item", "Recount", "News item: newsworthy event with sources. Recount: personal or factual past experiences."], ["Background events", "Sources", "Background explains what happened; sources give comments from witnesses or authorities."]],
    so: ["Part of a news item:", "Main event|Background events|Sources", ["A 6.4 magnitude earthquake hit Lombok on Sunday morning.@0", "Floods swept through three districts in Bekasi yesterday.@0", "The quake damaged hundreds of houses and a mosque.@1", "Heavy rain had fallen for ten hours before the river overflowed.@1", "'We are still counting the victims,' the head of BNPB said.@2", "A witness told reporters that the water rose quickly.@2"]],
    t: ["News item = Text that informs about newsworthy daily events", "Headline = Title of a news story", "Lead = Opening paragraph summarising the news", "Main event = Summary of the newsworthy event", "Background events = Details of what happened and why", "Source = Comment from witnesses, officials or experts", "Newsworthy = Interesting or important enough to report", "Witness = Person who saw an event", "Saying verb = Verb reporting speech such as said or told", "5W+1H = What, who, when, where, why and how", "Telegraphic = Short and without small words", "Casualty = Person killed or injured", "Evacuate = Move people away from danger", "Magnitude = Size or strength of an earthquake"]
  });

  A({
    id: "bgreview", title: "Review Text", icon: "⭐",
    tag: "Critiquing films, books, songs, and products.",
    c: [
      ["Purpose", "A review text critiques a work of art, event, or product (film, book, song, restaurant, gadget) for a public audience, describing its strengths and weaknesses.", "Mirip resensi dalam Bahasa Indonesia."],
      ["Generic Structure", "(1) Orientation/Introduction: background (title, author/director, genre, year). (2) Interpretative recount/Synopsis: summary of the work. (3) Evaluation: strengths and weaknesses. (4) Evaluative summation: final judgement or recommendation.", "Jangan membocorkan akhir cerita (spoiler)."],
      ["Language Features", "Simple present tense, adjectives of appraisal (breathtaking, dull, outstanding, predictable), complex sentences, metaphors, and long noun phrases.", "Appraisal adjectives positive vs negative."],
      ["Strengths & Weaknesses", "Strengths: 'The cinematography is breathtaking.' Weaknesses: 'The plot is predictable.' A fair review supports judgements with examples.", "Kata 'however' sering memisahkan kelebihan dan kekurangan."],
      ["Reading Questions", "'What is the reviewer's opinion about the actor?' 'What is the weakness of the film?' 'Would the writer recommend the book?' (evaluative summation).", "Perhatikan kata sifat penilaian."]
    ],
    q: [
      ["A review text aims to…", "Critique a work for the public|Retell a past experience|Give instructions|Report news", 0, 1, "Critique."],
      ["The part summarising the film's story is the…", "Orientation|Interpretative recount|Evaluation|Evaluative summation", 1, 2, "Synopsis."],
      ["'The plot is predictable' shows a…", "Strength|Weakness|Setting|Recommendation", 1, 1, "Negative."],
      ["Which adjective is positive appraisal?", "Dull|Boring|Breathtaking|Clichéd", 2, 1, "Positive."],
      ["The final judgement of a review is the…", "Evaluative summation|Orientation|Complication|Thesis", 0, 2, "Summation."],
      ["A spoiler is…", "Information revealing the ending|A good actor|A movie poster|A soundtrack", 0, 1, "Reveals plot."],
      ["'Overall, this film is a must-watch.' This sentence belongs to…", "Orientation|Evaluative summation|Synopsis|Evaluation of weakness", 1, 2, "Recommendation."],
      ["Review text mostly uses…", "Simple present tense|Past perfect tense|Future perfect|Imperatives", 0, 1, "Present."],
      ["'Outstanding' means…", "Extremely good|Very bad|Outside|Average", 0, 1, "Excellent."],
      ["Information about the director and genre is in the…", "Orientation|Evaluation|Evaluative summation|Recount", 0, 1, "Background."]
    ],
    p: [["Review text", "Narrative text", "Review evaluates a work; narrative tells a story."], ["Evaluation", "Evaluative summation", "Evaluation lists strengths and weaknesses; summation gives the overall judgement."], ["Synopsis", "Spoiler", "Synopsis summarises without revealing everything; spoiler reveals the ending."]],
    so: ["Appraisal adjective:", "Positive|Negative", ["breathtaking@0", "outstanding@0", "gripping@0", "heart-warming@0", "dull@1", "predictable@1", "clichéd@1", "disappointing@1"]],
    t: ["Review text = Text that critiques a work for the public", "Orientation = Background information of the work", "Interpretative recount = Summary of the work", "Evaluation = Assessment of strengths and weaknesses", "Evaluative summation = Final judgement", "Synopsis = Brief summary of a story", "Spoiler = Information revealing important plot details", "Appraisal = Assessment of quality", "Breathtaking = Extremely impressive", "Predictable = Easy to guess", "Gripping = Very exciting", "Genre = Category of artistic work", "Cinematography = Art of camera work in film", "Must-watch = Highly recommended to see"]
  });

  /* ── PERSIAPAN TKA & UTBK ─────────────────────────── */
  A({
    id: "bgreading", title: "Reading Comprehension (TKA/UTBK)", icon: "🔍",
    tag: "Main idea, detail, inference, reference, and purpose questions.",
    c: [
      ["Question Types", "Main idea/topic (What is the text mainly about?), specific detail (According to the text…), inference (It can be inferred that…), reference (The word 'it' refers to…), vocabulary in context, purpose (The writer's purpose is…), and attitude/tone.", "TKA Bahasa Inggris: teks deskriptif, naratif, prosedur, eksposisi, level CEFR A2–B1."],
      ["Main Idea Strategy", "Read the first and last sentences of each paragraph. The correct answer covers the whole text, not just one detail. Avoid choices that are too broad or too narrow.", "Distraktor 'too specific' mengambil satu detail saja."],
      ["Detail & Scanning", "Scan for key words (names, numbers, dates) from the question, then read the sentence carefully. Answers are often paraphrased (synonyms), not copied.", "Contoh: 'built' ↔ 'constructed'."],
      ["Inference", "Inference is a logical conclusion based on clues in the text, not directly stated. Choose the answer that must be true based on the text; avoid choices that add outside information.", "Kata 'suggest', 'imply', 'infer' menandai soal inferensi."],
      ["Reference & Purpose", "Reference: look at nouns before the pronoun (it, they, this, which). Purpose: to inform (report, news), to entertain (narrative), to persuade (exposition), to instruct (procedure), to describe (descriptive).", "Tone: optimistic, critical, neutral, concerned."]
    ],
    q: [
      ["'What is the text mainly about?' asks for the…", "Main idea|Specific detail|Reference|Vocabulary", 0, 1, "Main idea."],
      ["'It can be inferred from the passage that…' is an ___ question.", "Inference|Reference|Detail|Vocabulary", 0, 1, "Inference."],
      ["The best answer for a main idea question…", "Covers the whole text|Mentions one small detail|Uses information outside the text|Is the longest choice", 0, 2, "Whole text."],
      ["'They' in a sentence usually refers to…", "A plural noun mentioned before|The writer|The reader|A verb", 0, 1, "Reference."],
      ["A text written to persuade readers is most likely a(n)…", "Exposition|Recount|Procedure|Descriptive", 0, 1, "Persuade."],
      ["Scanning is used to…", "Find specific information quickly|Understand general ideas|Read every word slowly|Translate the text", 0, 1, "Scanning."],
      ["Answers to detail questions are often…", "Paraphrased with synonyms|Exact copies of the title|Unrelated to the text|Always the first option", 0, 2, "Paraphrase."],
      ["'The writer's attitude is critical.' Tone refers to…", "The writer's feeling or attitude|The number of paragraphs|The title|The font size", 0, 2, "Tone."],
      ["A choice that adds information not in the text is usually…", "Wrong for inference questions|Always correct|The main idea|A reference", 0, 2, "Outside information."],
      ["The purpose of a procedure text is…", "To instruct|To entertain|To criticise|To report news", 0, 1, "Instruct."]
    ],
    p: [["Skimming", "Scanning", "Skimming: read quickly for general idea. Scanning: search for specific information."], ["Explicit information", "Inference", "Explicit is directly stated; inference is concluded from clues."], ["Main idea", "Supporting detail", "Main idea is the central point; details support it."]],
    so: ["Question type:", "Main idea|Detail|Inference|Reference", ["What is the topic of the passage?@0", "What is the best title for the text?@0", "When was the museum built?@1", "How many students joined the event?@1", "What can be inferred about the writer?@2", "The passage implies that…@2", "The word 'it' in paragraph 2 refers to…@3", "'This' in line 5 refers to…@3"]],
    t: ["Main idea = Central point of a text or paragraph", "Supporting detail = Information that explains the main idea", "Inference = Conclusion drawn from clues", "Reference = Word that points back to an earlier noun", "Skimming = Reading quickly for general meaning", "Scanning = Reading quickly for specific information", "Paraphrase = Restating with different words", "Tone = Writer's attitude", "Purpose = Reason a text is written", "Imply = Suggest without saying directly", "Context clue = Hint in the text about meaning", "Distractor = Wrong but tempting answer choice", "Passage = Short piece of text", "CEFR = Common European Framework of Reference for language levels"]
  });

  A({
    id: "bgvocab", title: "Vocabulary in Context", icon: "📗",
    tag: "Synonyms, antonyms, affixes, and words with many meanings.",
    c: [
      ["Context Clues", "Guess meaning from surrounding words: definition (A drought, a long period without rain…), synonym (He was furious, very angry…), antonym (Unlike his outgoing brother, Tom is reserved), and example (Legumes such as beans and peas…).", "Ganti kata dengan pilihan jawaban, cek apakah makna kalimat tetap."],
      ["Synonym & Antonym", "Common pairs: enormous = huge; rapid = fast; purchase = buy; assist = help; reluctant = unwilling; abundant ≠ scarce; ancient ≠ modern; expand ≠ shrink; reject ≠ accept.", "Soal UTBK: 'The word X is closest in meaning to…'"],
      ["Affixes", "Prefixes: un-/in-/im-/dis- (not), re- (again), pre- (before), mis- (wrongly), over- (too much). Suffixes: -ful (full of), -less (without), -able (can be), -tion/-ment (noun), -ly (adverb), -ize (verb).", "Careless = without care; reusable = can be used again."],
      ["Word Forms", "Know the family: decide (v) – decision (n) – decisive (adj) – decisively (adv). Choose the form that fits the sentence slot: after an article → noun; before a noun → adjective; modifying a verb → adverb.", "'She spoke ___ (confident/confidently)' → confidently."],
      ["Multiple Meanings & Phrasal Verbs", "Words like 'bank', 'fair', 'present' have several meanings. Phrasal verbs: look after (care for), give up (stop), turn down (refuse), carry out (conduct), put off (postpone), come across (find by chance).", "Makna ditentukan konteks."]
    ],
    q: [
      ["'The house is enormous.' 'Enormous' is closest in meaning to…", "Tiny|Huge|Old|Cheap", 1, 1, "Huge."],
      ["The antonym of 'abundant' is…", "Plenty|Scarce|Rich|Large", 1, 2, "Scarce."],
      ["'Careless' means…", "Full of care|Without care|Careful again|Caring too much", 1, 1, "-less."],
      ["'She was reluctant to speak.' 'Reluctant' means…", "Eager|Unwilling|Happy|Loud", 1, 2, "Unwilling."],
      ["'They decided to put off the meeting.' 'Put off' means…", "Cancel forever|Postpone|Start|Attend", 1, 2, "Postpone."],
      ["Choose the correct form: 'Her ___ to study abroad surprised us.'", "decide|decision|decisive|decisively", 1, 2, "Noun after possessive."],
      ["'He turned down the offer.' 'Turned down' means…", "Accepted|Refused|Lowered the volume|Wrote", 1, 2, "Refuse."],
      ["The prefix 're-' in 'rewrite' means…", "Not|Again|Before|Wrongly", 1, 1, "Again."],
      ["'Unlike his talkative sister, Bimo is reserved.' 'Reserved' means…", "Quiet and shy|Booked|Angry|Talkative", 0, 3, "Antonym clue."],
      ["'She spoke ___ in front of the class.'", "confident|confidence|confidently|confide", 2, 2, "Adverb modifies verb."]
    ],
    p: [["Prefix", "Suffix", "Prefix is added before a word (un-, re-); suffix after (-ful, -tion)."], ["-ful", "-less", "-ful: full of (helpful); -less: without (helpless)."], ["Synonym", "Antonym", "Synonym: similar meaning (rapid–fast). Antonym: opposite (ancient–modern)."]],
    so: ["Synonym or antonym of the first word?", "Synonym|Antonym", ["rapid – fast@0", "purchase – buy@0", "assist – help@0", "enormous – huge@0", "ancient – modern@1", "expand – shrink@1", "reject – accept@1", "abundant – scarce@1"]],
    t: ["Context clue = Hint in a sentence about a word's meaning", "Synonym = Word with a similar meaning", "Antonym = Word with an opposite meaning", "Prefix = Letters added to the start of a word", "Suffix = Letters added to the end of a word", "Phrasal verb = Verb plus particle with a special meaning", "Put off = Postpone", "Turn down = Refuse", "Look after = Take care of", "Carry out = Conduct or perform", "Give up = Stop trying", "Come across = Find by chance", "Reluctant = Unwilling", "Abundant = Existing in large amounts"]
  });

  A({
    id: "bggrammar", title: "Grammar & Error Recognition", icon: "🛠️",
    tag: "Spot the error: agreement, parts of speech, relative clauses, gerunds.",
    c: [
      ["Parts of Speech", "Noun (happiness), verb (happen), adjective (happy), adverb (happily), pronoun, preposition (in, on, at), conjunction (and, but, because), and article (a, an, the).", "Error recognition: cari kata yang jenisnya tidak sesuai posisi."],
      ["Relative Clauses", "who (people, subject), whom (people, object), whose (possession), which (things), that (people/things in defining clauses), where (places), when (time). 'The girl who won the contest is my cousin.' 'The house where I was born…'", "Non-defining clauses use commas and not 'that'."],
      ["Gerund & Infinitive", "Verbs + gerund: enjoy, avoid, finish, mind, suggest, keep. Verbs + to-infinitive: want, decide, hope, plan, agree, refuse. After prepositions use gerund: 'interested in learning', 'look forward to meeting'.", "'Look forward to + V-ing' (to di sini preposisi)."],
      ["Comparison", "Comparative: -er/more + than (taller than, more beautiful than). Superlative: the -est/most (the tallest, the most beautiful). Irregular: good–better–best, bad–worse–worst, far–further–furthest. Equality: as + adj + as.", "Salah: 'more taller', 'the most tallest'."],
      ["Error Recognition Strategy", "Check subject–verb agreement, tense consistency, word form, pronoun agreement, parallel structure, prepositions, and articles. Read the whole sentence before choosing.", "Bagian bergaris bawah yang salah hanya satu."]
    ],
    q: [
      ["'The man ___ car was stolen reported it to the police.'", "who|whose|which|whom", 1, 2, "Possession."],
      ["'I enjoy ___ novels in my free time.'", "read|to read|reading|reads", 2, 1, "enjoy + V-ing."],
      ["'She decided ___ abroad.'", "studying|to study|study|studied", 1, 1, "decide + to V1."],
      ["'This is the ___ book I have ever read.'", "more interesting|most interesting|interestinger|much interesting", 1, 1, "Superlative."],
      ["Find the error: 'She don't like spicy food.'", "She|don't|like|spicy", 1, 2, "doesn't."],
      ["'I look forward to ___ you soon.'", "see|seeing|saw|be seen", 1, 2, "Preposition + V-ing."],
      ["'The village ___ I grew up is near the sea.'", "which|where|who|whose", 1, 2, "Place."],
      ["Find the error: 'He is more taller than his brother.'", "is|more taller|than|his", 1, 2, "Double comparative."],
      ["'My grades this year are ___ than last year.'", "gooder|better|best|more good", 1, 1, "Irregular comparative."],
      ["Find the error: 'She likes swimming, cycling, and to run.'", "likes|swimming|cycling|to run", 3, 3, "Parallel structure: running."]
    ],
    p: [["Gerund", "To-infinitive", "Gerund (V-ing) after enjoy, avoid, finish; to-infinitive after want, decide, hope."], ["who", "whom", "who as subject (the man who called); whom as object (the man whom I called)."], ["Comparative", "Superlative", "Comparative compares two (taller than); superlative compares three or more (the tallest)."]],
    so: ["Verb is followed by…", "Gerund (V-ing)|To-infinitive", ["enjoy@0", "avoid@0", "finish@0", "mind@0", "want@1", "decide@1", "hope@1", "refuse@1"]],
    t: ["Parts of speech = Word categories such as noun and verb", "Relative clause = Clause that describes a noun using who, which, that", "Relative pronoun = Word that starts a relative clause", "Whose = Relative pronoun showing possession", "Gerund = V-ing used as a noun", "To-infinitive = to + V1", "Comparative = Form comparing two things", "Superlative = Form showing the highest degree", "Parallel structure = Using the same grammatical form in a list", "Error recognition = Finding the incorrect part of a sentence", "Subject-verb agreement = Verb matching the subject's number", "Preposition = Word showing relation such as in, on, at", "Article = a, an or the", "Adverb = Word that modifies a verb, adjective or adverb"]
  });

  const K = { 11: "bgexpress bganalytical bgprocedure bgexplanation bgpassive bgcond bgletter bgreported", 12: "bghortatory bgdiscussion bgnews bgreview bgreading bgvocab bggrammar" };
  CONTENT._kelasExtra = Object.assign(CONTENT._kelasExtra || {}, Object.fromEntries(Object.entries(K).flatMap(([k, s]) => s.split(" ").map((id) => [id, +k]))));
  ["bgreading", "bgvocab", "bggrammar"].forEach((id) => { const c = CONTENT.chapters.find((x) => x.id === id); if (c) c.grp = "Persiapan TKA & UTBK"; });
})();

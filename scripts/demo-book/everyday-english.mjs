// {answer|width|answer variant} marks a gap, * marks the correct option.
export const book = { title: 'Everyday English', edition: '1st edition', demo: true }

export const units = [
  {
    number: 1,
    title: 'Home',
    pages: [
      {
        lesson: 'Lesson 1A',
        topics: ['GRAMMAR  present simple and continuous', 'VOCABULARY  rooms and furniture'],
        exercises: [
          {
            instruction: 'Complete the sentences with the correct form of the verbs.',
            explanation:
              'Present simple opisuje stałe fakty i zwyczaje, a present continuous to, co dzieje się teraz albo przez krótki czas.',
            gaps: [
              ['We {live|110} on the third floor. (live)', 'Stały stan, więc present simple.'],
              ['Be quiet, the baby {is sleeping|140|’s sleeping}. (sleep)', '„Be quiet” wskazuje na tę chwilę.'],
              [
                'My sister {is painting|140|’s painting} her room this week. (paint)',
                '„This week” to okres przejściowy.',
              ],
              [
                'The lift {doesn’t work|140|does not work} on Sundays. (not / work)',
                'Powtarzalna sytuacja z „on Sundays”.',
              ],
            ],
          },
          {
            instruction: 'Choose the correct option.',
            choices: [
              ['There isn’t ________ milk in the fridge.', ['some', '*any', 'many'], 'W przeczeniach używamy „any”.'],
              ['The keys are ________ the kitchen table.', ['*on', 'in', 'at'], 'Na powierzchni: „on”.'],
              ['How ________ chairs do we need?', ['much', '*many', 'lot'], '„Chairs” są policzalne.'],
            ],
          },
        ],
      },
      {
        lesson: 'Lesson 1B',
        topics: ['LISTENING  a new flat', 'WRITING  a short message'],
        exercises: [
          {
            instruction: 'Listen and match the people (1–3) with the rooms (a–d).',
            audio: {
              label: '1.02',
              speech:
                'One. I spend most evenings in the kitchen, because I love cooking. Two. My favourite place is the balcony. I have my coffee there every morning. Three. I work from home, so I am always in the study.',
            },
            matches: ['Anna {d|48}', 'Ben {a|48}', 'Carla {b|48}'],
            places: ['a  the balcony', 'b  the study', 'c  the bathroom', 'd  the kitchen'],
          },
          {
            instruction: 'Write 30–50 words about your favourite room.',
            explanation: 'Napisz, co jest w pokoju (there is / there are), gdzie stoi i dlaczego lubisz tam być.',
            open: true,
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'Habits',
    pages: [
      {
        lesson: 'Lesson 2A',
        topics: ['GRAMMAR  used to', 'VOCABULARY  daily routines'],
        exercises: [
          {
            instruction: 'Complete the sentences with used to and the verbs.',
            explanation:
              'Used to opisuje dawne zwyczaje i stany, które już nie są prawdą. W pytaniach i przeczeniach: use to.',
            gaps: [
              ['I {used to play|140} the piano as a child. (play)', 'Dawny zwyczaj.'],
              [
                'She {didn’t use to like|170|did not use to like} coffee. (not / like)',
                'Po „didn’t” jest „use”, bez „d”.',
              ],
              ['They {used to have|140} a dog. (have)', 'Dawny stan.'],
              ['We {used to walk|140} to school every day. (walk)', 'Dawny zwyczaj.'],
            ],
          },
          {
            instruction: 'Choose the correct option.',
            choices: [
              [
                'I always ________ my bed in the morning.',
                ['do', '*make', 'take'],
                'Stałe połączenie: „make the bed”.',
              ],
              [
                'He ________ a shower before breakfast.',
                ['does', 'makes', '*has'],
                'Stałe połączenie: „have a shower”.',
              ],
              [
                'We ________ the washing-up together.',
                ['*do', 'make', 'have'],
                'Stałe połączenie: „do the washing-up”.',
              ],
            ],
          },
          {
            instruction: 'Write the opposites.',
            gaps: [['early – {late|110}'], ['always – {never|110}'], ['noisy – {quiet|110}']],
          },
        ],
      },
      {
        lesson: 'Lesson 2B',
        topics: ['LISTENING  morning routines', 'WRITING  my typical day'],
        exercises: [
          {
            instruction: 'Listen and match the speakers (1–3) with the habits (a–d).',
            audio: {
              label: '2.05',
              speech:
                'Speaker one. I go for a run at six, before anyone else is awake. Speaker two. I read the news on my phone while I am having breakfast. Speaker three. I never eat breakfast. I just drink a big glass of water.',
            },
            matches: ['Speaker 1 {b|48}', 'Speaker 2 {d|48}', 'Speaker 3 {a|48}'],
            places: ['a  drinks water', 'b  goes running', 'c  takes a cold shower', 'd  reads the news'],
          },
          { instruction: 'Write 40–60 words about your typical morning.', open: true },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'Journeys',
    pages: [
      {
        lesson: 'Lesson 3B',
        topics: [
          'GRAMMAR  past perfect and past continuous',
          'VOCABULARY  travel problems',
          'LISTENING  announcements',
        ],
        exercises: [
          {
            instruction: 'Complete the sentences with the correct form of the verbs.',
            explanation:
              'Past perfect (had + III forma) opisuje to, co stało się wcześniej niż inna przeszła czynność. Past continuous (was / were + -ing) to czynność, która trwała w tle.',
            gaps: [
              ['The train {had left|130} by the time we got there. (leave)', 'Pociąg odjechał, zanim dotarliśmy.'],
              ['I {was cooking|140} when the lights went out. (cook)', 'Czynność trwała w chwili, gdy zgasło światło.'],
              [
                'She {had never seen|160|’d never seen} the sea before that summer. (never / see)',
                '„Before that summer” wskazuje na wcześniejsze doświadczenie.',
              ],
              [
                'They {were waiting|140} outside when it started to rain. (wait)',
                'Czynność w tle, przerwana przez deszcz.',
              ],
              [
                'We {didn’t know|140|did not know} that the museum was closed. (not / know)',
                '„Know” to czasownik stanu, więc past simple.',
              ],
              [
                'He realised he {had forgotten|150|’d forgotten} his keys at home. (forget)',
                'Zapomniał kluczy, zanim to zauważył.',
              ],
            ],
          },
          {
            instruction: 'Choose the correct option.',
            choices: [
              [
                'The flight was cancelled ________ the fog.',
                ['because', '*because of', 'although'],
                'Przed rzeczownikiem: „because of”.',
              ],
              [
                'We stayed in a hotel ________ was run by a family.',
                ['who', 'where', '*which'],
                '„Which” zastępuje rzecz, która jest podmiotem.',
              ],
              [
                'I’m not used to ________ on the left.',
                ['drive', '*driving', 'drove'],
                'Po „be used to” stoi forma z -ing.',
              ],
            ],
          },
          {
            instruction: 'Listen and match the speakers (1–4) with the places (a–e).',
            audio: {
              label: '3.04',
              speech:
                'Speaker one. There are twenty people in front of me and only one taxi every ten minutes. Speaker two. I tried to sleep, but the train was very noisy all night. Speaker three. I hired a bike for the whole day, and it had a flat tyre. Speaker four. The sea was so rough that everyone on the ferry felt sick.',
            },
            matches: ['Speaker 1 {c|48}', 'Speaker 2 {b|48}', 'Speaker 3 {d|48}', 'Speaker 4 {e|48}'],
            places: [
              'a  at an airport gate',
              'b  on a night train',
              'c  in a taxi queue',
              'd  at a bike hire shop',
              'e  on a ferry',
            ],
          },
        ],
      },
      {
        lesson: 'Lesson 3C',
        topics: ['SPEAKING  telling a story', 'WRITING  a short anecdote'],
        exercises: [
          {
            instruction: 'Watch the video. Are the sentences true (T) or false (F)?',
            video: {
              label: '3.1',
              title: 'Maja’s story',
              speech:
                'My name is Maja. Last spring I was flying home from Lisbon, and I missed my connection in Vienna. My passport was in my jacket the whole time, so that was not the problem. A very kind woman helped me find a hotel near the airport. In the end I got home one day later than I had planned.',
            },
            statements: [
              ['Maja missed her connection in Vienna.', 'T'],
              ['She had packed her passport in the wrong bag.', 'F'],
              ['A stranger helped her find a hotel.', 'T'],
              ['She got home a day later than planned.', 'T'],
            ],
          },
          {
            instruction: 'Write 40–60 words about a journey that went wrong.',
            explanation:
              'Zacznij od tła (past continuous), potem opisz wydarzenia (past simple) i to, co stało się wcześniej (past perfect).',
            open: true,
          },
        ],
      },
    ],
  },
]

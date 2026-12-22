// The book that visitors of the demo site download and add on their own. The markup is explained in everyday-english.mjs.
export const book = { title: 'Travel English', edition: '1st edition' }

export const units = [
  {
    number: 1,
    title: 'On the road',
    pages: [
      {
        lesson: 'Lesson 1A',
        topics: ['GRAMMAR  past simple', 'VOCABULARY  at the airport'],
        exercises: [
          {
            instruction: 'Complete the sentences with the past simple of the verbs.',
            explanation:
              'Past simple opisuje zakończone wydarzenia. W przeczeniach: didn’t i podstawowa forma czasownika.',
            gaps: [
              ['We {flew|110} to Lisbon last summer. (fly)', '„Fly” jest nieregularne: fly, flew, flown.'],
              ['Our train {left|110} ten minutes late. (leave)', '„Leave” jest nieregularne: leave, left, left.'],
              ['I {didn’t take|150|did not take} an umbrella. (not / take)', 'Po „didn’t” jest „take”, a nie „took”.'],
              ['They {stayed|110} in a small hotel. (stay)', '„Stay” jest regularne: stayed.'],
            ],
          },
          {
            instruction: 'Choose the correct option.',
            choices: [
              [
                'You show your ________ at the gate.',
                ['luggage', '*boarding pass', 'runway'],
                'Boarding pass to karta pokładowa.',
              ],
              ['Our plane ________ off at six.', ['*took', 'got', 'put'], '„Take off” to startować.'],
              [
                'We arrived ________ the airport early.',
                ['to', 'in', '*at'],
                '„Arrive at” z budynkiem, „arrive in” z miastem lub krajem.',
              ],
            ],
          },
        ],
      },
      {
        lesson: 'Lesson 1B',
        topics: ['LISTENING  announcements', 'WRITING  a postcard'],
        exercises: [
          {
            instruction: 'Listen. Are the sentences true (T) or false (F)?',
            audio: {
              label: '1.03',
              speech:
                'Good morning. This is an announcement for passengers to Dublin. Your flight is delayed by forty minutes because of fog. Please wait near gate twelve. Free coffee is available at the cafe next to the gate.',
            },
            statements: [
              ['The flight goes to Dublin.', 'T'],
              ['The flight is late because of snow.', 'F'],
              ['Passengers should wait near gate twelve.', 'T'],
              ['Passengers have to pay for coffee.', 'F'],
            ],
          },
          {
            instruction: 'Watch the video. Write one word in each gap.',
            video: {
              label: '1.1',
              title: 'A weekend in Porto',
              speech:
                'My name is Ella. Last weekend I visited Porto with my brother. We walked along the river and ate fish for lunch. On Sunday it rained, so we went to a museum.',
            },
            gaps: [
              'Ella visited Porto with her {brother|120}.',
              'They ate {fish|120} for lunch.',
              'On Sunday they went to a {museum|120}.',
            ],
          },
          {
            instruction: 'Write a postcard (30–50 words) from your last trip.',
            explanation:
              'Napisz, gdzie jesteś, co już widziałeś i jaka jest pogoda. Zacznij od „Dear …” i podpisz się na końcu.',
            open: true,
          },
        ],
      },
    ],
  },
]

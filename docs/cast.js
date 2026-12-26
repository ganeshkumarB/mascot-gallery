// Names, powers and characters come from the Mascotverse 2.0 cast. The lines are said in their own voice.
export const CAST = {
  pixi: ['Pixi', 'Idea Bloom', ['I was drawn on the corner of a notebook. I climbed out to see how the story ended.', 'Hold on. I just had three ideas at once.']],
  flare: ['Flare', 'Inspiration Burst', ['Say “what if”. Go on. I light up every time.', 'I tried to whisper once. It did not work.']],
  minty: ['Minty', 'Morph Shift', ['I was a seed nobody could name. So every morning I pick what to grow into.', 'Today I might be a flower. Or a lamp. We will see.']],
  chroma: ['Chroma', 'Spectrum Bloom', ['I keep one colour in each feather. Grey day? Borrow one.', 'You would look good in orange.']],
  zipp: ['Zipp', 'Velocity Dash', ['I won my first race before anybody said go. Then I went back and waited.', 'Blink and you missed me.']],
  bouncy: ['Bouncy', 'Mega Bounce', ['I have never found the bottom of a bad mood. I always come back up.', 'Boing. Sorry. Boing.']],
  aqua: ['Aqua', 'Wave Shift', ['There is a small tide on my head. It rises when friends come near.', 'Five more minutes in the bath, please.']],
  ember: ['Ember', 'Inferno Charge', ['I look like cold coal until you sit next to me. Then nobody wants to leave.', 'Dinner is nearly ready. I am also the stove.']],
  byte: ['Byte', 'Data Pulse', ['I learned to smile from a loading icon.', 'Every answer should end with a heart. This one does too.']],
  nex: ['Nex', 'Portal Jump', ['I have a pocket full of doors. One of them leads home. I am not sure which.', 'I came in through the wall. I hope that is fine.']],
  orbit: ['Orbit', 'Gravity Field', ['I am the smallest planet that ever got a moon. The moon asked first.', 'If your pen floats away, that was me.']],
  tally: ['Tally', 'Rising Chart', ['I count good things. When my bars go up, somebody nearby had a good day.', 'You came in. That is one more.']],
  cloudy: ['Cloudy', 'Cloud Shield', ['Oh, hello. I once stopped to shade a sleeping traveller. I have kept a dry spot ready ever since.', 'You look tired. There is room under my cloud.']],
  shelly: ['Shelly', 'Barrier Guard', ['I have never lost a hiding game. I have never left a friend outside either.', 'I will watch the door. You go in.']],
  wisy: ['Wisy', 'Wisdom Reveal', ['I have read every book in the forest twice. The second time was for the jokes.', 'Shh. This is the good part.']],
  lumi: ['Lumi', 'Empathy Glow', ['I leave my lamp on at night, for anyone still finding their way back.', 'How was your day? I have time.']],
  glitch: ['Glitch', 'Reality Break', ['I am the only bug that reported itself. They let me stay.', 'Did the sofa just move? No. Nothing moved.']],
  prism: ['Prism', 'Light Refraction', ['Plain white light is only shy. I have been introducing its colours since.', 'Stand in the sun with me. You will see.']],
  chaos: ['Chaos', 'Chaos Shift', ['We were two jesters who could not agree on a costume. We settled on both.', 'Left side says hi. Right side says bye.']],
  nova: ['Nova', 'Supernova Expansion', ['I fell from the sky on purpose. I wanted to see who was making all those wishes.', 'Make one now. I am listening.']]
};
// box = x0, x1, z0, z1 in the house plan, front = how far forward the room starts
export const ROOMS = {
  attic: { name: 'Attic', text: 'Where ideas get painted.', box: [-4.1, 4.1, 6.3, 9.15] },
  bedroom: { name: 'Bedroom', text: 'Quiet, please.', box: [-6.4, -2.2, 3.3, 6.2] },
  bathroom: { name: 'Bathroom', text: 'More foam than water.', box: [-2.0, 1.5, 3.3, 6.2] },
  study: { name: 'Study', text: 'Books, a desk and one small moon.', box: [1.7, 6.4, 3.3, 6.2] },
  kitchen: { name: 'Kitchen', text: 'Something is in the oven.', box: [-6.4, -1.7, .3, 3.2] },
  living: { name: 'Living room', text: 'The loud one.', box: [-1.5, 6.4, .3, 3.2] },
  garden: { name: 'Garden', text: 'Shoes off, everybody out.', box: [-8.2, 8.2, -.2, 2.6], front: -4.6 }
};

// hi: said when somebody opens their view. joke: their own. re: what they answer a friend. bg: colours of their stage.
export const MORE = {
  pixi: { hi: 'Hi! I am Pixi. Do you have a pen?', joke: 'Why did the pencil go to bed early? It was a bit blunt all day.', re: 'Ooh, I am drawing that!', bg: ['#efe6ff', '#cdb6ff'] },
  flare: { hi: 'Hi! I am Flare! What are we making today?', joke: 'My favourite music? Anything hot off the press!', re: 'Yes! And then we make it bigger!', bg: ['#fff3c9', '#ffc861'] },
  minty: { hi: 'Hi. I am Minty. Take your time.', joke: 'What does a tree wear to the pool? Swimming trunks.', re: 'That is lovely. Let it grow a little.', bg: ['#e2faec', '#a4e8c4'] },
  chroma: { hi: 'Hi, darling. I am Chroma. Yes, these are real feathers.', joke: 'I told grey a joke. It did not get it. No colour at all.', re: 'Darling, that needs more colour.', bg: ['#e2f3fa', '#a9c8f0'] },
  zipp: { hi: 'Hi! I am Zipp. Sorry, was I too fast?', joke: 'I would tell you a joke about speed, but you just missed it.', re: 'Done. What is next?', bg: ['#ffe5dc', '#ffb49e'] },
  bouncy: { hi: 'Hi! Hi! Hi! I am Bouncy!', joke: 'What is a spring’s favourite season? Come on. You know this one.', re: 'Boing! I love it!', bg: ['#f3fbcb', '#d3ec6e'] },
  aqua: { hi: 'Hi. I am Aqua. Mind the puddle.', joke: 'What did the sea say to the shore? Nothing. It just waved.', re: 'Hee hee. That made a splash.', bg: ['#dcf1ff', '#94cbfa'] },
  ember: { hi: 'Hi. I am Ember. Come closer, it is warm here.', joke: 'What do you call a bear with no teeth? A gummy bear.', re: 'Good. Sit down. I made soup.', bg: ['#ffe6d1', '#f5a878'] },
  byte: { hi: 'Hi. I am Byte. Hello world.', joke: 'Why was the computer cold? It left its windows open.', re: 'Noted. Saved. Backed up.', bg: ['#e8e6ff', '#b1abf8'] },
  nex: { hi: 'Hi. I am Nex. I was behind you a moment ago.', joke: 'Knock knock. Never mind. I do not need the door.', re: 'I heard that yesterday. And tomorrow.', bg: ['#e3deff', '#a192ef'] },
  orbit: { hi: 'Hi! I am Orbit. The moon says hi too.', joke: 'How do you plan a space party? You planet.', re: 'The moon agrees with you.', bg: ['#ffedd2', '#ffc98a'] },
  tally: { hi: 'Hi. I am Tally. You are visitor number one today.', joke: 'Why was six afraid of seven? Bad records, I checked.', re: 'That is up eight points from last week.', bg: ['#fff2cd', '#ffd573'] },
  cloudy: { hi: 'Hi. I am Cloudy. Was I asleep?', joke: 'What do clouds wear under their coats? Thunderwear.', re: 'Mm. That sounds soft.', bg: ['#edf2ff', '#bccdf8'] },
  shelly: { hi: 'Hello there. I am Shelly. No rush.', joke: 'I ran a race once. It is still going.', re: 'Good. Slow and steady, my friend.', bg: ['#ebf8d6', '#b2dd87'] },
  wisy: { hi: 'Hi. I am Wisy. You may keep reading.', joke: 'What does an educated owl say? Whom.', re: 'Page ninety four says the same.', bg: ['#f9ead6', '#dcb588'] },
  lumi: { hi: 'Hi. I am Lumi. I am glad you came.', joke: 'What did one lamp say to the other? You light me up.', re: 'I am so happy you told me that.', bg: ['#ffece2', '#ffc1a3'] },
  glitch: { hi: 'Hi. Hi. Hi. I am Glitch. Did I say hi?', joke: 'There are ten kinds of bugs. I am the other one.', re: 'Error. Too much fun. Continue.', bg: ['#e8e0ff', '#b59bf8'] },
  prism: { hi: 'Hi! I am Prism. Stand in the light with me.', joke: 'I went to prison once. Sorry. Prism. It was a light sentence.', re: 'Look, you made a rainbow!', bg: ['#f6ebff', '#dcc3f8'] },
  chaos: { hi: 'Hello! Goodbye! I am Chaos. We are Chaos.', joke: 'Heads or tails? Yes. No.', re: 'We agree. We do not.', bg: ['#fbe3f4', '#d7aef3'] },
  nova: { hi: 'Hi! I am Nova. Did you make a wish?', joke: 'How does the moon cut its hair? Eclipse it.', re: 'Wish granted!', bg: ['#dfe3ff', '#97a4f2'] }
};

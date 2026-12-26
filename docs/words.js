// What a visitor can type, in English, Tamil and Tamil in English letters. Plain word matching: nothing is sent anywhere.
const W = {
  dance: 'dance dancing groove aadu aadunga aattam ஆடு ஆடுங்க டான்ஸ் நடனம்', laugh: 'laugh laughing lol haha hehe siri sirri sirikka சிரி சிரிங்க சிரிப்பு', happy: 'happy smile glad joy santhosham sandhosham சந்தோஷ ஹாப்பி ஸ்மைல் புன்னகை', excited: 'excited yay woohoo hooray', love: 'love heart hearts kadhal kaadhal anbu காதல் அன்பு லவ்', shy: 'shy blush vetkam வெட்க', wink: 'wink kannadi கண்ணடி', silly: 'silly funny goofy crazy', proud: 'proud pride perumai பெருமை', starry: 'wow amazing star stars awesome ஸ்டார்', curious: 'curious look paaru பாரு', confused: 'confused confuse kuzhappam குழப்ப', surprised: 'surprise surprised shock aachariyam ஆச்சரிய ஷாக்', scared: 'scared scare afraid fear bayam payam பய', bored: 'bored boring bore போர்', sleepy: 'sleepy tired yawn kottavi கொட்டாவி', sad: 'sad unhappy sogam சோக', cry: 'cry crying tears azhu alu அழு', angry: 'angry mad anger kovam kobam கோப', dizzy: 'dizzy thalai மயக்கம் தலைசுத்து', calm: 'calm relax normal stop niruthu நிறுத்து அமைதி சும்மா',
  hi: 'hi hello hey vanakkam vanakam wave வணக்கம் ஹாய் ஹலோ', joke: 'joke jokes jokku ஜோக் காமெடி', sing: 'sing song music paadu paattu பாடு பாட்டு', talk: 'talk speak story pesu pesunga kathai பேசு பேசுங்க கதை', jump: 'jump hop kudhi gudhi குதி ஜம்ப்', run: 'run race odu ஓடு ரன்', spin: 'spin turn rotate twirl suthu suththu சுத்து சுற்று', flip: 'flip backflip somersault palti பல்டி', bow: 'bow kumbidu கும்பிடு', float: 'float fly levitate para parakka பற பறக்க', big: 'big grow giant huge perusa perusu பெருசா பெரிசா', tiny: 'tiny small shrink little chinna சின்ன குட்டி', peek: 'peekaboo hide olinji oli ஒளி ஒளிஞ்சு', cookie: 'eat cookie food hungry feed saapidu sapdu sapidu saptiya சாப்பிடு சாப்பாடு பசி', bubbles: 'bubble bubbles பபிள் குமிழி', kiss: 'kiss muththam mutham முத்தம்', ball: 'ball play catch vilayadu vilaiyadu பந்து விளையாடு', sneeze: 'sneeze achoo thummu தும்மு', hiccup: 'hiccup hic vikkal விக்கல்', clap: 'clap celebrate party cheer kaithattu கைதட்டு கொண்டாடு', think: 'think idea yosi யோசி', nap: 'sleep nap goodnight thoongu thungu தூங்கு', wake: 'wake ezhundhiri enthiri எழுந்திரி எந்திரி', pat: 'pat pet good thadavu தடவு', tickle: 'tickle kichukichu கிச்சு', power: 'power magic superpower சக்தி பவர் மேஜிக்',
  five: 'highfive hifi ஹைஃபை ஹைபை', hug: 'hug cuddle kattipudi கட்டிப்பிடி கட்டிபிடி', duet: 'together serndhu சேர்ந்து', chat: 'chat', boo: 'boo'
};
const flat = s => s.toLowerCase().normalize('NFC').replace(/high[\s-]?five|hi[\s-]?five/g, ' highfive ').replace(/good\s?night/g, ' goodnight ').replace(/katti\s?p[iu]di/g, ' kattipudi ').replace(/kan(?:nu)?\s?adi/g, ' kannadi ').replace(/super\s?power/g, ' superpower ').replace(/கட்டி\s?பிடி/g, ' கட்டிப்பிடி ').replace(/கண்ணு?\s?அடி/g, ' கண்ணடி ').replace(/[.,!?'"’“”:;()]/g, ' ');
const isTamil = w => /[\u0b80-\u0bff]/.test(w), DICT = Object.entries(W).flatMap(([k, v]) => v.split(' ').map(w => [w, k])).sort((a, b) => b[0].length - a[0].length);
// -> { say } to repeat words, { ask } for a question, { do: [...] } for things to do in the order they were typed
export function read(text, names) {
  const raw = text.trim(), t = flat(raw), q = r => r.test(t);
  let m = raw.match(/^(?:please\s+)?(?:say|repeat)\s+["“']?(.+?)["”']?$/i) || raw.match(/^["“']?(.+?)["”']?\s*[-–]?\s*(?:னு|ன்னு|என்று|nu|nnu)\s*(?:சொல்லு|சொல்லுங்க|sollu|solunga|sollunga)/i);
  if (m && !/^(hi|hello|hey|a joke|something|ஹாய்|வணக்கம்)$/i.test(m[1].trim())) return { say: m[1].slice(0, 120) };
  const friend = names.find(([, n]) => new RegExp(`(^|\\s)${n.toLowerCase()}(\\s|$)`).test(t));
  if (q(/what can you do|(^|\s)help(\s|$)|enna pannuva|என்ன பண்ணுவ|என்னென்ன/)) return { ask: 'help' };
  if (q(/your name|who are you|un per|பேர் என்ன|பேரென்ன|நீ யாரு/)) return { ask: 'name' };
  if (q(/how are you|how r u|epdi iruka|eppadi iruk|எப்படி இருக்க/)) return { ask: 'how' };
  if (q(/i love you|love u|luv/)) return { ask: 'love' };
  if (q(/thank|nandri|நன்றி/)) return { ask: 'thanks' };
  if (q(/(^|\s)(bye|goodbye|poitu varen)(\s|$)|போயிட்டு வர|பை பை/)) return { ask: 'bye' };
  if (q(/(^|\s)(ugly|stupid|hate|bad|idiot)(\s|$)/)) return { ask: 'hurt' };
  const hits = []; let left = ' ' + t.replace(/\s+/g, ' ') + ' ';
  for (const [w, k] of DICT) { let i; while ((i = isTamil(w) ? left.indexOf(' ' + w) : left.indexOf(` ${w} `)) >= 0) { hits.push([i, k]); left = left.slice(0, i + 1) + '\u0001'.repeat(w.length) + left.slice(i + 1 + w.length); } }
  const list = hits.sort((a, b) => a[0] - b[0]).map(h => h[1]).filter((k, i, a) => k !== a[i - 1]).slice(0, 5);
  return { do: list, friend: friend?.[0] };
}

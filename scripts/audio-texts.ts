// Prints every Portuguese text the app says, as JSON. Used by make-audio.py.
import { phrases } from '../data/lessons';
import { SAMPLE, SLANG } from '../data/slang';
console.log(JSON.stringify([...new Set([...phrases.map(p => p.pt), ...Object.values(SLANG).flat().map(w => w[0]), SAMPLE])]));

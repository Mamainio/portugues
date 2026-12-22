export type Moment = 'go' | 'done' | 'leave';
export type Word = readonly [pt: string, he: string];

/** Short beach words from Rio, by the moment they fit. */
export const SLANG: Record<Moment, readonly Word[]> = {
  go: [['Bora!', 'יאללה!'], ['Partiu!', 'יצאנו לדרך!'], ['Já é!', 'סגור!'], ['Demorou!', 'ברור, קדימה!'], ['Vamo que vamo!', 'קדימה, בכל הכוח!'], ['Tamo junto!', 'אנחנו ביחד!']],
  done: [['Isso!', 'זהו, בדיוק ככה!'], ['Mandou bem!', 'עשית את זה מעולה!'], ['Show de bola!', 'פצצה!'], ['Boa!', 'יפה!'], ['Caraca!', 'וואו!']],
  leave: [['Tranquilo!', 'הכול רגוע!'], ['Beleza!', 'סבבה!'], ['Valeu!', 'תודה!'], ['Falou!', 'יאללה ביי!']],
};

/** The sentence in the sound check. */
export const SAMPLE = 'Oi, tudo bem? Eu quero um pão de queijo.';

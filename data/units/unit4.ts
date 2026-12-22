import type { Unit } from '@/types';

export const unit4: Unit = {
  id: 'u4', title: 'מספרים וכסף', titlePt: 'Quanto custa?', color: 'dusk',
  lessons: [
    {
      id: 'u4l1', title: 'מאפס עד עשר',
      tip: 'ל-1 ול-2 יש זכר ונקבה: um café, uma cerveja, dois cafés, duas cervejas. שאר המספרים עד 100 לא משתנים.',
      phrases: [
        { id: 'zero', pt: 'Zero', he: 'אפס' },
        { id: 'um-dois-tres', pt: 'Um, dois, três', he: 'אחת, שתיים, שלוש', note: 'dois נשמע "דוֹיס", ובריו "דוֹיש".' },
        { id: 'quatro-seis', pt: 'Quatro, cinco, seis', he: 'ארבע, חמש, שש', note: 'QUA נשמעת "קוּאַ": "קוּאַטרוּ".' },
        { id: 'sete-nove', pt: 'Sete, oito, nove', he: 'שבע, שמונה, תשע', note: 'sete נשמע "סֶצ\'י", nove נשמע "נוֹבי".' },
        { id: 'dez', pt: 'Dez', he: 'עשר', note: 'Z בסוף מילה נשמעת "ס", ובריו לעיתים "ש".' },
        { id: 'meia', pt: 'Meia', he: 'שש (כשמקריאים מספר טלפון)', note: 'קיצור של "חצי תריסר". כך לא מתבלבלים בין seis ל-três.' },
      ],
    },
    {
      id: 'u4l2', title: 'מספרים גדולים',
      tip: 'מחברים עשרות ויחידות עם e: עשרים וחמש הוא vinte e cinco, בדיוק כמו בעברית.',
      phrases: [
        { id: 'vinte', pt: 'Vinte', he: 'עשרים', note: 'נשמע "וִינצ\'י".' },
        { id: 'cinquenta', pt: 'Cinquenta', he: 'חמישים', note: 'כאן ה-U נשמעת: "סינקוּאֶנטָה".' },
        { id: 'vinte-cinco', pt: 'Vinte e cinco', he: 'עשרים וחמש' },
        { id: 'cem', pt: 'Cem', he: 'מאה', note: 'נשמע "סֵיין", כמו sem (בלי). ההקשר מבדיל.' },
        { id: 'duzentos', pt: 'Duzentos', he: 'מאתיים', note: 'עם שם עצם בנקבה: duzentas.' },
        { id: 'mil', pt: 'Mil', he: 'אלף', note: 'L בסוף מילה נשמעת כמו W: "מִיוּ".' },
      ],
    },
    {
      id: 'u4l3', title: 'לקנות בשוק',
      tip: 'המטבע הוא real, וברבים reais ("הֵיאָיס"). בשוק ובחוף מקובל לבקש הנחה בחיוך.',
      phrases: [
        { id: 'trinta-reais', pt: 'São trinta reais', he: 'זה שלושים ריאל', note: 'במחירים אומרים são ("הם") כי יש הרבה reais.' },
        { id: 'muito-caro', pt: 'Está muito caro', he: 'זה יקר מאוד', alts: ['Tá muito caro', 'É muito caro'], note: 'muito נשמע "מוּיְנטוּ", עם צליל אף שלא רואים בכתיב.' },
        { id: 'tem-desconto', pt: 'Tem desconto?', he: 'יש הנחה?', note: 'Tem = "יש". עובד לכל דבר: Tem água? Tem Wi-Fi?' },
        { id: 'por-quarenta', pt: 'Faz por quarenta?', he: 'אפשר בארבעים?', note: 'מילולית: "עושה בארבעים?" הדרך הטבעית להתמקח.' },
        { id: 'vou-levar', pt: 'Eu vou levar', he: 'אני לוקח את זה', alts: ['Vou levar'], note: 'levar = לקחת. מתאים לגבר ולאישה.' },
        { id: 'so-olhando', pt: 'Estou só olhando', he: 'אני רק מסתכל', alts: ['Só estou olhando', 'Eu estou só olhando', 'Tô só olhando'], note: 'LH נשמעת כמו "לי" רכה: "אוֹליָאנדוּ".' },
      ],
    },
    {
      id: 'u4l4', title: 'מזומן או כרטיס',
      tip: 'Pix הוא תשלום מיידי מהטלפון, וכמעט כל ברזילאי משתמש בו. לתיירים הוא לא תמיד זמין, אז כדאי כרטיס וקצת מזומן.',
      phrases: [
        { id: 'aceita-cartao', pt: 'Aceita cartão?', he: 'מקבלים כרטיס?', alts: ['Vocês aceitam cartão?', 'Aceitam cartão?'], note: 'כדאי לשאול לפני שמזמינים בקיוסק בחוף.' },
        { id: 'so-dinheiro', pt: 'Só dinheiro', he: 'רק מזומן', note: 'dinheiro הוא גם "כסף" וגם "מזומן". נשמע "ג\'יניֵירוּ".' },
        { id: 'tem-troco', pt: 'Você tem troco?', he: 'יש לך עודף?', alts: ['Tem troco?'], note: 'שטרות של 100 קשה לפרוט. כדאי להחזיק קטנים.' },
        { id: 'debito-credito', pt: 'Débito ou crédito?', he: 'חיוב או אשראי?', alts: ['Crédito ou débito?'], note: 'השאלה שתשמעו בכל תשלום בכרטיס.' },
        { id: 'caixa-eletronico', pt: 'Onde tem um caixa eletrônico?', he: 'איפה יש כספומט?', note: 'X כאן נשמעת "ש": "קָאישָה". עדיף כספומט בתוך בנק או קניון.' },
        { id: 'cartao-nao-passou', pt: 'O cartão não passou', he: 'הכרטיס לא עבר', alts: ['Meu cartão não passou', 'O meu cartão não passou'], note: 'SS נשמעת תמיד "ס".' },
      ],
    },
    {
      id: 'u4l5', title: 'שעות וימים',
      tip: 'בשעות אומרים são ("הן"), חוץ משעה אחת: é uma hora. חצי הוא meia: três e meia = שלוש וחצי.',
      phrases: [
        { id: 'que-horas-sao', pt: 'Que horas são?', he: 'מה השעה?', note: 'H לא נשמעת: "קי אוֹרַס סָאוּ".' },
        { id: 'tres-horas', pt: 'São três horas', he: 'השעה שלוש', alts: ['São três'], note: 'שלוש וחצי: São três e meia.' },
        { id: 'hoje', pt: 'Hoje', he: 'היום', note: 'נשמע "אוֹז\'י". ה-H שקטה.' },
        { id: 'amanha', pt: 'Amanhã', he: 'מחר', note: 'NH נשמעת "ני", וה-Ã בסוף דרך האף: "אָמָניָה".' },
        { id: 'que-horas-abre', pt: 'Que horas abre?', he: 'באיזו שעה זה נפתח?', alts: ['A que horas abre?', 'Abre que horas?'], note: 'נסגר: Que horas fecha?' },
        { id: 'ate-que-horas', pt: 'Até que horas fica aberto?', he: 'עד איזו שעה זה פתוח?', alts: ['Fica aberto até que horas?'], note: 'aberto = פתוח, fechado = סגור.' },
      ],
    },
  ],
};

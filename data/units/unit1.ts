import type { Unit } from '@/types';

export const unit1: Unit = {
  id: 'u1', title: 'היכרות', titlePt: 'Oi, tudo bem?', color: 'sea',
  lessons: [
    {
      id: 'u1l1', title: 'שלום ולהתראות',
      tip: 'ברוב ברזיל, וגם בריו, D לפני צליל "אִי" נשמעת כמו ג\' ו-T נשמעת כמו צ\'. לכן dia נשמע "ג\'יה" ו-noite נשמע "נויצ\'י".',
      phrases: [
        { id: 'oi', pt: 'Oi', he: 'היי', note: 'הברכה הנפוצה ביותר. מתאימה כמעט לכל מצב.' },
        { id: 'tchau', pt: 'Tchau', he: 'ביי', note: 'נשמע "צ\'או", אבל אומרים את זה רק בפרידה.' },
        { id: 'bom-dia', pt: 'Bom dia', he: 'בוקר טוב', note: 'נשמע בערך "בון ג\'יה". ה-M בסוף bom היא צליל אף: השפתיים כמעט לא נסגרות.' },
        { id: 'boa-tarde', pt: 'Boa tarde', he: 'צהריים טובים', note: 'E לא מוטעמת בסוף מילה נשמעת "אִי": "טַרְג\'י". אומרים מהצהריים ועד החשכה.' },
        { id: 'boa-noite', pt: 'Boa noite', he: 'ערב טוב / לילה טוב', note: 'גם כשמגיעים בערב וגם כשהולכים לישון. נשמע "בואה נויצ\'י".' },
        { id: 'tudo-bem', pt: 'Tudo bem?', he: 'הכול טוב?', group: 'whatsup', note: 'שאלה ותשובה באותן מילים: שואלים Tudo bem? ועונים Tudo bem.' },
      ],
    },
    {
      id: 'u1l2', title: 'תודה וסליחה',
      tip: 'גבר אומר obrigado ואישה אומרת obrigada. זה תלוי במי שמדבר, לא במי שמקבל את התודה.',
      phrases: [
        { id: 'obrigado', pt: 'Obrigado', he: 'תודה (גבר אומר)', group: 'thanks', note: 'O בסוף מילה נשמעת "אוּ": "אובריגאדוּ".' },
        { id: 'obrigada', pt: 'Obrigada', he: 'תודה (אישה אומרת)', group: 'thanks', note: 'אותה מילה עם A בסוף, כשהדוברת היא אישה.' },
        { id: 'por-favor', pt: 'Por favor', he: 'בבקשה (כשמבקשים משהו)', note: 'אפשר לשים בתחילת הבקשה או בסופה.' },
        { id: 'de-nada', pt: 'De nada', he: 'אין בעד מה', note: 'De נשמע "ג\'י": "ג\'י נאדה".' },
        { id: 'desculpa', pt: 'Desculpa', he: 'סליחה (מתנצלים)', note: 'כשטעיתם או נתקעתם במישהו.' },
        { id: 'com-licenca', pt: 'Com licença', he: 'סליחה, אפשר לעבור?', note: 'כשרוצים לעבור או להפריע לרגע. Ç נשמעת תמיד "ס".' },
      ],
    },
    {
      id: 'u1l3', title: 'איך קוראים לך',
      tip: 'R בתחילת מילה נשמעת כמו ה\' או ח\' רכה. Rio נשמע "היוּ" ולא "ריו".',
      phrases: [
        { id: 'seu-nome', pt: 'Qual é o seu nome?', he: 'מה השם שלך?', note: 'L בסוף הברה נשמעת כמו W: "קוָואוּ".' },
        { id: 'meu-nome', pt: 'Meu nome é Dani', he: 'השם שלי דני', alts: ['O meu nome é Dani'], note: 'é עם סימן = "הוא/היא". e בלי סימן = "ו".' },
        { id: 'e-voce', pt: 'E você?', he: 'ואתה? / ואת?', note: 'você מתאים לגבר ולאישה. Ê נשמעת כמו "אֵ" סגורה.' },
        { id: 'prazer', pt: 'Prazer!', he: 'נעים מאוד!', note: 'מילולית: "עונג". אומרים בלחיצת יד בהיכרות.' },
        { id: 'de-onde', pt: 'De onde você é?', he: 'מאיפה אתה? / מאיפה את?', alts: ['Você é de onde?'], note: 'שומעים הרבה גם Você é de onde? באותה משמעות.' },
        { id: 'sou-israel', pt: 'Eu sou de Israel', he: 'אני מישראל', alts: ['Sou de Israel'], note: 'אפשר להשמיט את Eu, כי sou כבר אומר "אני".' },
      ],
    },
    {
      id: 'u1l4', title: 'לא הבנתי, לאט יותר',
      tip: 'הצליל ÃO יוצא דרך האף, בערך "אָאוּ" מאונפף. não ו-pão הן המילים הכי טובות לתרגל אותו.',
      phrases: [
        { id: 'nao-entendi', pt: 'Não entendi', he: 'לא הבנתי', alts: ['Eu não entendi'], note: 'המשפט הכי שימושי בשבוע הראשון.' },
        { id: 'pode-repetir', pt: 'Pode repetir, por favor?', he: 'אפשר לחזור על זה, בבקשה?', alts: ['Por favor, pode repetir?', 'Você pode repetir, por favor?'], note: 'Pode נשמע "פּוֹג\'י".' },
        { id: 'mais-devagar', pt: 'Mais devagar, por favor', he: 'יותר לאט, בבקשה', alts: ['Por favor, mais devagar'], note: 'בריו S בסוף הברה נשמעת לעיתים "ש": "מאיש".' },
        { id: 'fala-ingles', pt: 'Você fala inglês?', he: 'אתה מדבר אנגלית? / את מדברת אנגלית?', alts: ['Fala inglês?'], note: 'השאלה נוצרת רק מהאינטונציה. סדר המילים לא משתנה.' },
        { id: 'nao-falo', pt: 'Eu não falo bem português', he: 'אני לא מדבר טוב פורטוגזית', alts: ['Não falo bem português', 'Eu não falo português bem', 'Não falo português bem'], note: 'não בא לפני הפועל. אותו משפט לגבר ולאישה.' },
        { id: 'aprendendo', pt: 'Eu estou aprendendo português', he: 'אני לומד פורטוגזית', alts: ['Estou aprendendo português', 'Eu tô aprendendo português', 'Tô aprendendo português'], note: 'בדיבור estou מתקצר ל-tô.' },
      ],
    },
    {
      id: 'u1l5', title: 'לדבר כמו מקומי',
      tip: 'בריו אומרים beleza ו-valeu כל היום, גם לאנשים שלא מכירים. במקום רשמי עדיף obrigado או obrigada.',
      phrases: [
        { id: 'e-ai', pt: 'E aí?', he: 'מה קורה?', group: 'whatsup', note: 'לחברים ובחוף. נשמע "אִי אָאִי".' },
        { id: 'beleza', pt: 'Beleza!', he: 'סבבה!', group: 'cool', note: 'מילולית "יופי". גם שאלה: Beleza? = הכול סבבה?' },
        { id: 'valeu', pt: 'Valeu!', he: 'תודה! (סלנג)', group: 'thanks', note: 'תודה חברית. מתאים לגבר ולאישה.' },
        { id: 'ate-mais', pt: 'Até mais!', he: 'נתראה!', note: 'נשמע "אַטֶה מאיס". כאן T נשארת T רגילה, כי É לא נשמעת "אִי".' },
        { id: 'tudo-otimo', pt: 'Tudo ótimo!', he: 'הכול מצוין!', note: 'תשובה טובה ל-Tudo bem? כשבאמת טוב.' },
        { id: 'muito-legal', pt: 'Muito legal!', he: 'מגניב מאוד!', group: 'cool', note: 'legal הוא גם "חוקי" וגם "מגניב". ברוב השיחות זה "מגניב".' },
      ],
    },
  ],
};

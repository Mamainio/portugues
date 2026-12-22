import type { Unit } from '@/types';

export const unit6: Unit = {
  id: 'u6', title: 'חוף ופוטוולי', titlePt: 'Posso jogar com vocês?', color: 'guava',
  lessons: [
    {
      id: 'u6l1', title: 'יום בחוף',
      tip: 'החופים בריו מחולקים לפי עמדות הצלה ממוספרות, posto. קובעים פגישה לפי המספר: No Posto 9, em Ipanema.',
      phrases: [
        { id: 'quanto-cadeira', pt: 'Quanto é a cadeira?', he: 'כמה עולה כיסא?', alts: ['Quanto custa a cadeira?'], note: 'את הכיסאות משכירים בדוכנים על החול. שואלים מחיר לפני שיושבים.' },
        { id: 'cadeira-guarda-sol', pt: 'Uma cadeira e um guarda-sol, por favor', he: 'כיסא ושמשייה, בבקשה', alts: ['Por favor, uma cadeira e um guarda-sol'], note: 'guarda-sol = "שומר משמש". L בסוף נשמעת כמו W: "סוֹאוּ".' },
        { id: 'olhar-coisas', pt: 'Pode olhar minhas coisas?', he: 'אפשר לשמור לי על הדברים?', alts: ['Você pode olhar minhas coisas?', 'Pode olhar as minhas coisas?', 'Você pode olhar as minhas coisas?'], note: 'מבקשים מהשכנים בחוף לפני שנכנסים למים. עדיף לא להביא דברי ערך.' },
        { id: 'protetor-solar', pt: 'Eu preciso de protetor solar', he: 'אני צריך קרם הגנה', alts: ['Preciso de protetor solar'], note: 'אפשר לקנות בכל בית מרקחת.' },
        { id: 'mar-perigoso', pt: 'O mar está perigoso hoje?', he: 'הים מסוכן היום?', alts: ['O mar tá perigoso hoje?', 'Hoje o mar está perigoso?', 'Hoje o mar tá perigoso?'], note: 'דגל אדום = לא נכנסים. הזרמים בריו חזקים גם כשהים נראה רגוע.' },
        { id: 'agua-gelada', pt: 'A água está gelada!', he: 'המים קפואים!', alts: ['A água tá gelada!'], note: 'gelada היא גם כינוי לבירה קרה: Uma gelada, por favor.' },
      ],
    },
    {
      id: 'u6l2', title: 'להצטרף למשחק',
      tip: 'משחקים בזוגות, dupla. חלק מהמגרשים בחוף שייכים לבתי ספר לפוטוולי, אז שואלים לפני שנכנסים.',
      phrases: [
        { id: 'posso-jogar', pt: 'Posso jogar com vocês?', he: 'אפשר לשחק איתכם?', alts: ['Eu posso jogar com vocês?'], note: 'vocês = אתם. J נשמעת כמו ז\' ב"ז\'קט": "ז\'וֹגָאר".' },
        { id: 'falta-alguem', pt: 'Falta alguém?', he: 'חסר מישהו?', alts: ['Está faltando alguém?', 'Tá faltando alguém?'], note: 'שאלה מצוינת כשרואים שלושה ליד הרשת. ÉM נשמעת "אֵיין" מאונפף.' },
        { id: 'quem-proximo', pt: 'Quem é o próximo?', he: 'מי הבא בתור?', note: 'X כאן נשמעת "ס": "פּרוֹסימוּ".' },
        { id: 'sou-iniciante', pt: 'Eu sou iniciante', he: 'אני שחקן מתחיל', alts: ['Sou iniciante'], note: 'מתאים לגבר ולאישה. TE בסוף נשמעת "צ\'י".' },
        { id: 'fazer-dupla', pt: 'Quer fazer dupla comigo?', he: 'רוצה להיות בזוג איתי?', alts: ['Você quer fazer dupla comigo?'], note: 'comigo = "איתי", במילה אחת. איתך: com você.' },
        { id: 'jogo-futevolei', pt: 'Eu jogo futevôlei em Israel', he: 'אני משחק פוטוולי בישראל', alts: ['Jogo futevôlei em Israel', 'Em Israel eu jogo futevôlei', 'Em Israel, jogo futevôlei'], note: 'futevôlei נשמע "פוּצ\'יווֹלֵיי".' },
      ],
    },
    {
      id: 'u6l3', title: 'צעקות על המגרש',
      tip: 'על המגרש מדברים במילה אחת. צועקים מוקדם וחזק, כדי ששני השותפים לא ירוצו לאותו כדור.',
      phrases: [
        { id: 'minha', pt: 'Minha!', he: 'שלי! (הכדור)', note: 'בנקבה, כי כדור הוא a bola.' },
        { id: 'sua', pt: 'Sua!', he: 'שלך! (הכדור)', note: 'משאירים את הכדור לשותף.' },
        { id: 'deixa', pt: 'Deixa!', he: 'תעזוב! (הכדור יוצא)', note: 'אותו פועל כמו ב-Posso deixar a mala? X נשמעת "ש".' },
        { id: 'foi-fora', pt: 'Foi fora', he: 'זה היה בחוץ', alts: ['A bola foi fora'], note: 'ההפך: Foi dentro, זה היה בפנים.' },
        { id: 'quanto-jogo', pt: 'Quanto está o jogo?', he: 'מה התוצאה?', alts: ['Quanto tá o jogo?'], note: 'התשובה היא שני מספרים: dez a oito = 10:8.' },
        { id: 'quem-saque', pt: 'De quem é o saque?', he: 'של מי ההגשה?', alts: ['O saque é de quem?'], note: 'saque = הגשה, וגם משיכת כסף בבנק. נשמע "סָאקי".' },
      ],
    },
    {
      id: 'u6l4', title: 'טכניקה עם מאמן',
      tip: 'הוראות על המגרש הן פועל קצר בלי נימוסים: levanta, ataca, domina. זה לא גס, ככה מדברים בספורט.',
      phrases: [
        { id: 'domina-peito', pt: 'Domina no peito', he: 'תשתלט על הכדור עם החזה', note: 'dominar = להשתלט על הכדור. peito = חזה, "פֵּייטוּ".' },
        { id: 'ataca-cabeca', pt: 'Ataca de cabeça', he: 'תתקיף עם הראש', alts: ['Ataca com a cabeça'], note: 'Ç נשמעת "ס": "קַבֶּסָה".' },
        { id: 'levanta-alto', pt: 'Levanta mais alto', he: 'תרים גבוה יותר', note: 'levantar = להרים לשותף. L לפני עיצור נשמעת כמו W: "אָאוּטוּ".' },
        { id: 'fazer-shark', pt: 'Você sabe fazer o shark?', he: 'אתה יודע לעשות שארק?', alts: ['Sabe fazer o shark?', 'Você sabe fazer shark?'], note: 'shark attack: התקפה עם כף הרגל מעל הרשת. sabe = יודע.' },
        { id: 'ensina-sacar', pt: 'Você me ensina a sacar?', he: 'תלמד אותי להגיש?', alts: ['Me ensina a sacar?', 'Pode me ensinar a sacar?', 'Você pode me ensinar a sacar?'], note: 'ensinar = ללמד, aprender = ללמוד.' },
        { id: 'de-novo', pt: 'De novo!', he: 'עוד פעם!', alts: ['Outra vez!', 'Mais uma vez!'], note: 'מילולית "מחדש". נשמע "ג\'י נוֹבוּ".' },
      ],
    },
    {
      id: 'u6l5', title: 'אחרי המשחק',
      tip: 'אחרי המשחק נותנים כיף, ואז אגרוף לאגרוף. מחמאה קטנה לשותף היא הדרך הקלה להיות מוזמנים שוב.',
      phrases: [
        { id: 'bom-jogo', pt: 'Bom jogo!', he: 'משחק טוב!', note: 'אומרים גם לפני המשחק וגם אחריו.' },
        { id: 'que-jogada', pt: 'Que jogada!', he: 'איזה מהלך!', note: 'Que + שם עצם = "איזה...!": Que dia! Que praia!' },
        { id: 'joga-muito', pt: 'Você joga muito!', he: 'אתה משחק מעולה!', alts: ['Joga muito!'], note: 'מילולית "אתה משחק הרבה", אבל זאת מחמאה גדולה.' },
        { id: 'quanto-aula', pt: 'Quanto custa a aula?', he: 'כמה עולה השיעור?', alts: ['Quanto é a aula?'], note: 'aula = שיעור. שיעור פרטי: aula particular.' },
        { id: 'mesma-hora', pt: 'Amanhã na mesma hora?', he: 'מחר באותה שעה?', alts: ['Amanhã à mesma hora?', 'Na mesma hora amanhã?'], note: 'mesma = "אותה". H שקטה: "אוֹרָה".' },
        { id: 'tomar-acai', pt: 'Vamos tomar um açaí?', he: 'הולכים על אסאי?', alts: ['Vamos tomar açaí?', 'Bora tomar um açaí?'], note: 'Vamos + פועל = "בוא נ...". על אסאי אומרים tomar, כמו על משקה.' },
      ],
    },
  ],
};

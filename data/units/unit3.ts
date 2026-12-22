import type { Unit } from '@/types';

export const unit3: Unit = {
  id: 'u3', title: 'התמצאות ותחבורה', titlePt: 'Onde fica a praia?', color: 'acai',
  lessons: [
    {
      id: 'u3l1', title: 'ימינה, שמאלה',
      tip: 'Onde fica = איפה נמצא. מוסיפים כל מקום ומקבלים שאלה: Onde fica o hotel?',
      phrases: [
        { id: 'onde-praia', pt: 'Onde fica a praia?', he: 'איפה החוף?', alts: ['Onde é a praia?'], note: 'praia נשמע "פּרָאיָה".' },
        { id: 'a-direita', pt: 'À direita', he: 'ימינה', note: 'direita נשמע "דִירֵייטָה".' },
        { id: 'a-esquerda', pt: 'À esquerda', he: 'שמאלה', note: 'QU לפני E נשמעת "ק": "אֶסקֶרדָה". בריו ה-S נשמעת "ש".' },
        { id: 'sempre-frente', pt: 'Sempre em frente', he: 'כל הזמן ישר', note: 'frente נשמע "פְרֶנצ\'י". אומרים גם Siga em frente.' },
        { id: 'e-perto', pt: 'É perto', he: 'זה קרוב', note: 'R באמצע מילה לפני עיצור נשמעת בריו כמו ח\' רכה.' },
        { id: 'e-longe', pt: 'É longe?', he: 'זה רחוק?', note: 'longe נשמע "לוֹנז\'י".' },
      ],
    },
    {
      id: 'u3l2', title: 'מטרו ואוטובוס',
      tip: 'estação היא תחנת מטרו או רכבת. תחנת אוטובוס ברחוב היא ponto.',
      phrases: [
        { id: 'estacao-metro', pt: 'Onde fica a estação de metrô?', he: 'איפה תחנת המטרו?', alts: ['Onde é a estação de metrô?', 'Onde fica a estação do metrô?'], note: 'ÇÃO נשמעת "סָאוּ" מאונפף.' },
        { id: 'uma-passagem', pt: 'Uma passagem, por favor', he: 'כרטיס נסיעה אחד, בבקשה', alts: ['Por favor, uma passagem'], note: 'passagem = כרטיס לנסיעה. כרטיס להופעה הוא ingresso.' },
        { id: 'onibus-ipanema', pt: 'Este ônibus vai para Ipanema?', he: 'האוטובוס הזה נוסע לאיפנמה?', alts: ['Esse ônibus vai para Ipanema?', 'Esse ônibus vai pra Ipanema?', 'Este ônibus vai pra Ipanema?'], note: 'ônibus = אוטובוס. ההטעמה בהתחלה: "אוֹניבּוּס".' },
        { id: 'proximo-ponto', pt: 'Qual é o próximo ponto?', he: 'מה התחנה הבאה?', note: 'X כאן נשמעת "ס": "פּרוֹסימוּ".' },
        { id: 'vou-descer', pt: 'Eu vou descer aqui', he: 'אני יורד כאן', alts: ['Vou descer aqui'], note: 'vou + פועל = עתיד פשוט. ככה מדברים ביומיום.' },
        { id: 'que-horas-onibus', pt: 'Que horas sai o ônibus?', he: 'באיזו שעה יוצא האוטובוס?', alts: ['A que horas sai o ônibus?'], note: 'H בתחילת מילה לא נשמעת: "אוֹרַס".' },
      ],
    },
    {
      id: 'u3l3', title: 'מונית ואובר',
      tip: 'Pode + פועל היא הדרך הקלה לבקש משהו בנימוס: Pode parar, Pode me levar, Pode esperar.',
      phrases: [
        { id: 'me-levar', pt: 'Pode me levar para Copacabana?', he: 'אפשר לקחת אותי לקופקבנה?', alts: ['Pode me levar pra Copacabana?', 'Você pode me levar para Copacabana?'], note: 'ההטעמה: קוֹפּקָבָּאנָה.' },
        { id: 'parar-aqui', pt: 'Pode parar aqui, por favor', he: 'אפשר לעצור כאן, בבקשה', alts: ['Por favor, pode parar aqui'], note: 'aqui נשמע "אַקִי", כמעט כמו "כאן" בספרדית.' },
        { id: 'esperando-uber', pt: 'Eu estou esperando o Uber', he: 'אני מחכה לאובר', alts: ['Estou esperando o Uber', 'Tô esperando o Uber'], note: 'Uber נשמע "אוּבֶּר".' },
        { id: 'quanto-tempo', pt: 'Quanto tempo demora?', he: 'כמה זמן זה לוקח?', alts: ['Demora quanto tempo?'], note: 'לבד, Quanto tempo! פירושו "כמה זמן לא התראינו!"' },
        { id: 'com-pressa', pt: 'Estou com pressa', he: 'אני ממהר', alts: ['Eu estou com pressa', 'Tô com pressa'], note: 'מילולית: "אני עם מהירות". מתאים לגבר ולאישה.' },
        { id: 'endereco', pt: 'O endereço é este', he: 'זאת הכתובת', alts: ['Este é o endereço', 'Esse é o endereço', 'O endereço é esse'], note: 'אומרים ומראים בטלפון. Ç נשמעת "ס".' },
      ],
    },
    {
      id: 'u3l4', title: 'שדה תעופה ותחנה מרכזית',
      tip: 'rodoviária היא תחנה מרכזית לאוטובוסים בין ערים. משם יוצאים לרוב היעדים מחוץ לריו.',
      phrases: [
        { id: 'mala-nao-chegou', pt: 'Minha mala não chegou', he: 'המזוודה שלי לא הגיעה', alts: ['A minha mala não chegou'], note: 'CH נשמעת "ש": "שֶׁגוֹ".' },
        { id: 'portao', pt: 'Onde é o portão de embarque?', he: 'איפה שער העלייה למטוס?', alts: ['Onde fica o portão de embarque?'], note: 'portão = שער. embarque נשמע "אֶמבָּרקי".' },
        { id: 'so-ida', pt: 'Uma passagem só de ida', he: 'כרטיס הלוך בלבד', note: 'só = רק. אותה מילה כמו ב-É só isso.' },
        { id: 'ida-volta', pt: 'Ida e volta', he: 'הלוך ושוב', note: 'L לפני עיצור נשמעת כמו W: "ווֹאוּטָה".' },
        { id: 'rodoviaria', pt: 'Onde fica a rodoviária?', he: 'איפה תחנת האוטובוסים המרכזית?', alts: ['Onde é a rodoviária?'], note: 'R בתחילת מילה נשמעת ה\' או ח\' רכה: "הוֹדוֹבִיאָריה".' },
        { id: 'atrasado', pt: 'O ônibus está atrasado', he: 'האוטובוס מאחר', alts: ['O ônibus tá atrasado'], note: 'S בין שתי תנועות נשמעת "ז": "אַטרַזָאדוּ".' },
      ],
    },
    {
      id: 'u3l5', title: 'הלכתי לאיבוד',
      tip: 'גם כאן יש צורה לגבר וצורה לאישה: perdido או perdida, לפי מי שמדבר.',
      phrases: [
        { id: 'perdido', pt: 'Estou perdido', he: 'הלכתי לאיבוד (גבר אומר)', group: 'lost', alts: ['Eu estou perdido', 'Tô perdido'], note: 'DI נשמעת "ג\'י": "פֶּרג\'ידוּ".' },
        { id: 'perdida', pt: 'Estou perdida', he: 'הלכתי לאיבוד (אישה אומרת)', group: 'lost', alts: ['Eu estou perdida', 'Tô perdida'] },
        { id: 'me-ajudar', pt: 'Você pode me ajudar?', he: 'אפשר לקבל עזרה?', alts: ['Pode me ajudar?'], note: 'מילולית: "אתה יכול לעזור לי?" מתאים לגבר ולאישה.' },
        { id: 'no-mapa', pt: 'Pode me mostrar no mapa?', he: 'אפשר להראות לי במפה?', alts: ['Você pode me mostrar no mapa?'], note: 'no = em + o, כלומר "ב־" עם ה\' הידיעה.' },
        { id: 'e-seguro', pt: 'É seguro andar aqui?', he: 'בטוח ללכת כאן?', alts: ['É seguro andar por aqui?'], note: 'שאלה טובה לקבלה במלון או באכסניה, במיוחד לפני ערב.' },
        { id: 'a-pe', pt: 'Dá para ir a pé?', he: 'אפשר להגיע ברגל?', alts: ['Dá pra ir a pé?'], note: 'Dá para + פועל = "אפשר ל...". ביטוי שימושי מאוד.' },
      ],
    },
  ],
};

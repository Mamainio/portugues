import type { Unit } from '@/types';

export const unit8: Unit = {
  id: 'u8', title: 'בעיות, חירום ובריאות', titlePt: 'Preciso de ajuda', color: 'dusk',
  lessons: [
    {
      id: 'u8l1', title: 'לקרוא לעזרה',
      tip: 'מספרי החירום בברזיל: 190 משטרה, 192 אמבולנס (SAMU), 193 מכבי אש והצלה. כדאי לשמור בטלפון עכשיו.',
      phrases: [
        { id: 'socorro', pt: 'Socorro!', he: 'הצילו!', note: 'RR נשמעת כמו ה\' או ח\' רכה: "סוֹקוֹהוּ".' },
        { id: 'preciso-ajuda', pt: 'Eu preciso de ajuda', he: 'אני צריך עזרה', alts: ['Preciso de ajuda'], note: 'לפני שם עצם מוסיפים de. נשמע "ג\'י אַז\'וּדָה".' },
        { id: 'chama-policia', pt: 'Chama a polícia!', he: 'תקראו למשטרה!', alts: ['Chame a polícia!', 'Chamem a polícia!'], note: 'משטרה: 190. CH נשמעת "ש": "שָׁאמָה".' },
        { id: 'chama-ambulancia', pt: 'Chama uma ambulância!', he: 'תזמינו אמבולנס!', alts: ['Chame uma ambulância!', 'Chamem uma ambulância!'], note: 'אמבולנס ציבורי: 192.' },
        { id: 'e-emergencia', pt: 'É uma emergência', he: 'זה מקרה חירום', alts: ['É emergência'], note: 'גם חדר מיון בבית חולים נקרא emergência.' },
        { id: 'alguem-ingles', pt: 'Alguém fala inglês?', he: 'מישהו מדבר אנגלית?', alts: ['Alguém aqui fala inglês?'], note: 'alguém = מישהו. ההטעמה בסוף: "אַאוּגֵיין".' },
      ],
    },
    {
      id: 'u8l2', title: 'גניבה ואובדן',
      tip: 'אם שודדים אתכם, לא מתנגדים ולא מתווכחים. נותנים, מתרחקים, ורק אז מטפלים בכרטיס, בטלפון ובמשטרה.',
      phrases: [
        { id: 'roubaram-celular', pt: 'Roubaram meu celular', he: 'גנבו לי את הטלפון', alts: ['Roubaram o meu celular'], note: 'R בתחילת מילה: "הוֹבָּארָאוּ". לתיק: Roubaram minha bolsa.' },
        { id: 'perdi-passaporte', pt: 'Perdi meu passaporte', he: 'איבדתי את הדרכון', alts: ['Eu perdi meu passaporte', 'Perdi o meu passaporte', 'Eu perdi o meu passaporte'], note: 'כדאי לשמור צילום של הדרכון בטלפון ובמייל.' },
        { id: 'onde-delegacia', pt: 'Onde fica a delegacia?', he: 'איפה תחנת המשטרה?', alts: ['Onde é a delegacia?'], note: 'יש בריו משטרת תיירים, DEAT. שואלים במלון איפה התחנה שלה.' },
        { id: 'boletim', pt: 'Preciso fazer um boletim de ocorrência', he: 'אני צריך להגיש תלונה במשטרה', alts: ['Eu preciso fazer um boletim de ocorrência'], note: 'בקיצור B.O. ("בֵּה אוֹ"). חברת הביטוח תבקש את המסמך הזה.' },
        { id: 'bloquear-cartao', pt: 'Preciso bloquear o cartão', he: 'אני צריך לחסום את הכרטיס', alts: ['Eu preciso bloquear o cartão', 'Preciso bloquear meu cartão', 'Preciso bloquear o meu cartão', 'Eu preciso bloquear meu cartão'], note: 'את הכרטיס חוסמים מול הבנק בארץ. כדאי לשמור את המספר מראש.' },
        { id: 'ligar-embaixada', pt: 'Preciso ligar para a embaixada', he: 'אני צריך להתקשר לשגרירות', alts: ['Eu preciso ligar para a embaixada', 'Preciso ligar pra embaixada'], note: 'ligar para = להתקשר ל... שגרירות ישראל נמצאת בבירה, ברזיליה.' },
      ],
    },
    {
      id: 'u8l3', title: 'בבית מרקחת',
      tip: 'Estou com ("אני עם") משמש לכל מה שמרגישים עכשיו: com dor, com febre, com fome (רעב), com sede (צמא).',
      phrases: [
        { id: 'farmacia-perto', pt: 'Tem farmácia aqui perto?', he: 'יש בית מרקחת קרוב לכאן?', alts: ['Tem uma farmácia aqui perto?', 'Tem farmácia perto daqui?', 'Aqui perto tem farmácia?'], note: 'חלק מבתי המרקחת בריו פתוחים 24 שעות.' },
        { id: 'dor-cabeca', pt: 'Estou com dor de cabeça', he: 'כואב לי הראש', alts: ['Eu estou com dor de cabeça', 'Tô com dor de cabeça'], note: 'dor de + איבר = כאב: dor de garganta, כאב גרון.' },
        { id: 'dor-barriga', pt: 'Estou com dor de barriga', he: 'כואבת לי הבטן', alts: ['Eu estou com dor de barriga', 'Tô com dor de barriga'], note: 'לפעמים מבינים מזה שלשול. RR נשמעת כמו ה\': "בַּהִיגָה".' },
        { id: 'queimadura-sol', pt: 'Tem algo para queimadura de sol?', he: 'יש משהו לכוויות שמש?', alts: ['Tem algo pra queimadura de sol?', 'Tem alguma coisa para queimadura de sol?'], note: 'Tem algo para... עובד לכל בעיה: para dor, para tosse (שיעול).' },
        { id: 'precisa-receita', pt: 'Precisa de receita?', he: 'צריך מרשם?', note: 'receita היא גם "מתכון". C לפני E נשמעת "ס".' },
        { id: 'vezes-por-dia', pt: 'Quantas vezes por dia?', he: 'כמה פעמים ביום?', note: 'vezes = פעמים. שמונה שעות בין מנה למנה: de oito em oito horas.' },
      ],
    },
    {
      id: 'u8l4', title: 'אצל הרופא',
      tip: 'במקרה חירום הולכים מיד למיון או מתקשרים ל-192. כשזה לא דחוף, מתקשרים קודם לביטוח הנסיעות, והם אומרים לאן ללכת.',
      phrases: [
        { id: 'preciso-medico', pt: 'Eu preciso de um médico', he: 'אני צריך רופא', alts: ['Preciso de um médico', 'Preciso de médico'], note: 'רופאה: uma médica. DI נשמעת "ג\'י": "מֶג\'יקוּ".' },
        { id: 'doi-aqui', pt: 'Dói aqui', he: 'כואב לי כאן', alts: ['Está doendo aqui', 'Tá doendo aqui', 'Aqui dói'], note: 'מצביעים ואומרים. הרופא ישאל: Onde dói?' },
        { id: 'com-febre', pt: 'Estou com febre', he: 'יש לי חום', alts: ['Eu estou com febre', 'Tô com febre'], note: 'חום אחרי עקיצות יתושים? הולכים להיבדק, כי יש בריו דנגי.' },
        { id: 'alergia-amendoim', pt: 'Tenho alergia a amendoim', he: 'יש לי אלרגיה לבוטנים', alts: ['Eu tenho alergia a amendoim'], note: 'מחליפים את המילה האחרונה: a leite (חלב), a penicilina.' },
        { id: 'torci-pe', pt: 'Torci o pé', he: 'נקעתי את הקרסול', alts: ['Eu torci o pé', 'Torci meu pé', 'Torci o tornozelo'], note: 'הפציעה הקלאסית מהחול. קרח: gelo.' },
        { id: 'seguro-viagem', pt: 'Tenho seguro viagem', he: 'יש לי ביטוח נסיעות', alts: ['Eu tenho seguro viagem'], note: 'seguro הוא גם "ביטוח" וגם "בטוח", כמו ב-É seguro andar aqui?' },
      ],
    },
    {
      id: 'u8l5', title: 'לסדר עניינים',
      tip: 'כשמשהו משתבש, חיוך וטון רגוע עובדים טוב יותר מכעס. מתחילים ב-Desculpa, ואז מסבירים.',
      phrases: [
        { id: 'que-aconteceu', pt: 'O que aconteceu?', he: 'מה קרה?', note: 'CE נשמעת "סֶ": "אַקוֹנטֶסֶאוּ".' },
        { id: 'conta-errada', pt: 'A conta está errada', he: 'יש טעות בחשבון', alts: ['A conta tá errada'], note: 'errada = שגויה, בנקבה כמו conta. RR: "אֶהָאדָה".' },
        { id: 'sem-bateria', pt: 'Meu celular está sem bateria', he: 'נגמרה לי הסוללה בטלפון', alts: ['O meu celular está sem bateria', 'Meu celular tá sem bateria'], note: 'sem = בלי, כמו ב-Sem gelo.' },
        { id: 'usar-telefone', pt: 'Posso usar o seu telefone?', he: 'אפשר להשתמש בטלפון שלך?', alts: ['Posso usar seu telefone?', 'Eu posso usar o seu telefone?'], note: 'עדיף לבקש במלון, בחנות או מהשוטר, ולא מעוברי אורח.' },
        { id: 'nao-quero-valeu', pt: 'Não quero, valeu', he: 'לא רוצה, תודה', alts: ['Eu não quero, valeu'], note: 'לרוכלים בחוף. קצר, חברי וברור.' },
        { id: 'tudo-bem-agora', pt: 'Está tudo bem agora', he: 'עכשיו הכול בסדר', alts: ['Tá tudo bem agora', 'Agora está tudo bem', 'Agora tá tudo bem'], note: 'agora = עכשיו. להרגיע אחרי שהבעיה נפתרה.' },
      ],
    },
  ],
};

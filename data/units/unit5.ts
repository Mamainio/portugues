import type { Unit } from '@/types';

export const unit5: Unit = {
  id: 'u5', title: 'לינה והתארגנות', titlePt: 'Tenho uma reserva', color: 'sea',
  lessons: [
    {
      id: 'u5l1', title: 'צ\'ק-אין',
      tip: 'בקבלה אולי ישאלו על CPF, המספר האישי של תושבי ברזיל. לרוב התיירים אין כזה, אז אומרים Não tenho CPF ומראים דרכון.',
      phrases: [
        { id: 'tenho-reserva', pt: 'Eu tenho uma reserva', he: 'יש לי הזמנה', alts: ['Tenho uma reserva'], note: 'tenho = "יש לי". NH נשמעת "ני": "טֶניוּ".' },
        { id: 'no-nome-de', pt: 'Está no nome de Dani', he: 'זה על השם דני', alts: ['Tá no nome de Dani', 'Está em nome de Dani'], note: 'כשמחפשים את ההזמנה במחשב. במקום Dani אומרים את השם שלכם.' },
        { id: 'meu-passaporte', pt: 'Aqui está o meu passaporte', he: 'הנה הדרכון שלי', alts: ['Aqui está meu passaporte'], note: 'Aqui está = "הנה". E בסוף נשמעת "אִי": "פַּסַפּוֹרצ\'י".' },
        { id: 'tres-noites', pt: 'Vou ficar três noites', he: 'אני נשאר שלושה לילות', alts: ['Eu vou ficar três noites', 'Vou ficar por três noites'], note: 'ficar = להישאר. אותו פועל כמו ב-Onde fica?' },
        { id: 'hora-checkin', pt: 'Que horas é o check-in?', he: 'באיזו שעה הצ\'ק-אין?', alts: ['A que horas é o check-in?'], note: 'אומרים את המילה האנגלית, במבטא ברזילאי: "שֶׁקִין".' },
        { id: 'cafe-incluido', pt: 'O café da manhã está incluído?', he: 'ארוחת הבוקר כלולה?', alts: ['O café da manhã tá incluído?'], note: 'café da manhã = "הקפה של הבוקר", כלומר ארוחת בוקר.' },
      ],
    },
    {
      id: 'u5l2', title: 'משהו חסר בחדר',
      tip: 'Tem = "יש", Não tem = "אין". עם שתי המילים האלה אפשר לבקש ולדווח כמעט על הכול: Não tem papel, Não tem luz.',
      phrases: [
        { id: 'senha-wifi', pt: 'Qual é a senha do Wi-Fi?', he: 'מה הסיסמה של ה-Wi-Fi?', alts: ['Qual a senha do Wi-Fi?'], note: 'senha = סיסמה, וגם קוד סודי של כרטיס. Wi-Fi נשמע "וַואי פַאי".' },
        { id: 'outra-toalha', pt: 'Pode me dar outra toalha?', he: 'אפשר לקבל עוד מגבת?', alts: ['Você pode me dar outra toalha?', 'Pode me dar mais uma toalha?'], note: 'LH נשמעת "לי" רכה: "טוֹאָליָה".' },
        { id: 'perdi-chave', pt: 'Perdi a chave do quarto', he: 'איבדתי את המפתח של החדר', alts: ['Eu perdi a chave do quarto'], note: 'CH נשמעת "ש": "שָׁאבי". quarto הוא חדר, וגם "רביעי".' },
        { id: 'ar-nao-funciona', pt: 'O ar não está funcionando', he: 'המזגן לא עובד', alts: ['O ar não tá funcionando', 'O ar-condicionado não está funcionando', 'O ar não funciona'], note: 'ar = "אוויר". בדיבור זה הקיצור של ar-condicionado, מזגן.' },
        { id: 'agua-quente', pt: 'Não tem água quente', he: 'אין מים חמים', note: 'quente נשמע "קֶנצ\'י". ההפך: água fria.' },
        { id: 'quarto-silencioso', pt: 'Tem um quarto mais silencioso?', he: 'יש חדר שקט יותר?', alts: ['Vocês têm um quarto mais silencioso?', 'Tem um quarto mais tranquilo?'], note: 'mais לפני תואר = "יותר": mais barato, mais perto.' },
      ],
    },
    {
      id: 'u5l3', title: 'חיים באכסניה',
      tip: 'Posso + פועל = "אפשר לי ל...?". זאת הדרך הכי פשוטה והכי מנומסת לבקש רשות.',
      phrases: [
        { id: 'deixar-mala', pt: 'Posso deixar a mala aqui?', he: 'אפשר להשאיר כאן את המזוודה?', alts: ['Posso deixar minha mala aqui?', 'Posso deixar a minha mala aqui?', 'Eu posso deixar a mala aqui?'], note: 'שימושי ביום האחרון, אחרי שמפנים את החדר. X נשמעת "ש": "דֵיישָׁאר".' },
        { id: 'armario-cadeado', pt: 'Tem armário com cadeado?', he: 'יש לוקר עם מנעול?', alts: ['Tem um armário com cadeado?'], note: 'cadeado = מנעול תלוי. כדאי להביא אחד מהבית.' },
        { id: 'usar-cozinha', pt: 'Posso usar a cozinha?', he: 'אפשר להשתמש במטבח?', alts: ['Eu posso usar a cozinha?'], note: 'S בין שתי תנועות נשמעת "ז": "אוּזָאר".' },
        { id: 'lavar-roupa', pt: 'Onde posso lavar roupa?', he: 'איפה אפשר לכבס?', alts: ['Onde eu posso lavar roupa?'], note: 'roupa = בגדים. R בתחילת מילה: "הוֹפָּה".' },
        { id: 'mais-uma-noite', pt: 'Posso ficar mais uma noite?', he: 'אפשר להישאר עוד לילה?', alts: ['Eu posso ficar mais uma noite?'], note: 'mais uma = "עוד אחת", כמו ב-Mais uma cerveja.' },
        { id: 'hora-checkout', pt: 'Que horas é o check-out?', he: 'באיזו שעה הצ\'ק-אאוט?', alts: ['A que horas é o check-out?'], note: 'שעת עזיבה נפוצה היא meio-dia, 12 בצהריים.' },
      ],
    },
    {
      id: 'u5l4', title: 'דירה ושוער',
      tip: 'בהרבה בניינים בריו יושב שוער, porteiro. אומרים לו בוקר טוב, מציגים את עצמכם, והוא פותח את הדלת.',
      phrases: [
        { id: 'sou-hospede', pt: 'Eu sou hóspede do apartamento dez', he: 'אני אורח בדירה עשר', alts: ['Sou hóspede do apartamento dez'], note: 'hóspede מתאים לגבר ולאישה. ה-H שקטה: "אוֹספֶּג\'י".' },
        { id: 'aluguei-apartamento', pt: 'Eu aluguei um apartamento aqui', he: 'שכרתי כאן דירה', alts: ['Aluguei um apartamento aqui', 'Eu aluguei um apartamento'], note: 'alugar = לשכור. עובד גם לאופניים ולכיסא בחוף.' },
        { id: 'qual-andar', pt: 'Qual é o andar?', he: 'איזו קומה?', alts: ['Qual andar?', 'Que andar é?'], note: 'קומת הקרקע היא térreo, ובמעלית מופיעה האות T.' },
        { id: 'elevador-quebrado', pt: 'O elevador está quebrado', he: 'המעלית מקולקלת', alts: ['O elevador tá quebrado'], note: 'quebrado = שבור או מקולקל. QU לפני E נשמעת "ק".' },
        { id: 'porta-nao-abre', pt: 'A porta não abre', he: 'הדלת לא נפתחת', alts: ['A porta não está abrindo', 'A porta não tá abrindo'], note: 'אותו פועל כמו ב-Que horas abre?' },
        { id: 'pode-entrar', pt: 'Pode entrar', he: 'אפשר להיכנס', alts: ['Você pode entrar'], note: 'זה מה שתשמעו מהשוער. כשאלה, Posso entrar? = אפשר להיכנס?' },
      ],
    },
    {
      id: 'u5l5', title: 'מתארגנים ליום',
      tip: 'Preciso + פועל = "אני צריך ל...". לפני שם עצם מוסיפים de: Preciso dormir, אבל Preciso de água.',
      phrases: [
        { id: 'tomar-banho', pt: 'Vou tomar banho', he: 'אני הולך להתקלח', alts: ['Eu vou tomar banho'], note: 'מילולית "לקחת מקלחת". ברזילאים מתקלחים כמה פעמים ביום, במיוחד בקיץ.' },
        { id: 'preciso-dormir', pt: 'Eu preciso dormir', he: 'אני צריך לישון', alts: ['Preciso dormir'], note: 'C לפני I נשמעת "ס": "פְּרֶסִיזוּ".' },
        { id: 'acordo-cedo', pt: 'Amanhã eu acordo cedo', he: 'מחר אני קם מוקדם', alts: ['Amanhã acordo cedo', 'Eu acordo cedo amanhã', 'Acordo cedo amanhã'], note: 'cedo = מוקדם, tarde = מאוחר.' },
        { id: 'mercado-perto', pt: 'Tem mercado aqui perto?', he: 'יש סופר קרוב לכאן?', alts: ['Tem um mercado aqui perto?', 'Tem mercado perto daqui?', 'Aqui perto tem mercado?'], note: 'mercado בדיבור הוא פשוט הסופר. aqui perto = כאן קרוב.' },
        { id: 'carregar-celular', pt: 'Posso carregar o celular aqui?', he: 'אפשר להטעין כאן את הטלפון?', alts: ['Posso carregar meu celular aqui?', 'Posso carregar o meu celular aqui?', 'Eu posso carregar o celular aqui?'], note: 'celular = טלפון נייד. מטען הוא carregador.' },
        { id: 'ja-estou-indo', pt: 'Já estou indo', he: 'אני כבר בא', group: 'coming', alts: ['Eu já estou indo', 'Já tô indo', 'Estou indo'], note: 'J נשמעת כמו ז\' ב"ז\'קט". בדיבור: Já tô indo.' },
      ],
    },
  ],
};

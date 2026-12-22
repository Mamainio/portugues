import type { Unit } from '@/types';

export const unit2: Unit = {
  id: 'u2', title: 'אוכל ושתייה', titlePt: 'A conta, por favor', color: 'guava',
  lessons: [
    {
      id: 'u2l1', title: 'משהו לשתות',
      tip: 'שם עצם זכר מקבל um ונקבה מקבלת uma: um café, uma cerveja. כדאי ללמוד כל מילה יחד עם ה-um או ה-uma שלה.',
      phrases: [
        { id: 'um-cafe', pt: 'Um café', he: 'קפה', note: 'ברירת המחדל היא קפה שחור קטן, ולפעמים כבר ממותק.' },
        { id: 'agua-sem-gas', pt: 'Uma água sem gás', he: 'מים לא מוגזים', note: 'com gás = מוגזים. מי ברז בדרך כלל לא שותים.' },
        { id: 'suco-laranja', pt: 'Um suco de laranja', he: 'מיץ תפוזים', note: 'J נשמעת כמו ז\' ב"ז\'קט".' },
        { id: 'uma-cerveja', pt: 'Uma cerveja', he: 'בירה', note: 'C לפני E או I נשמעת "ס": "סֶרוֵוז\'ה".' },
        { id: 'agua-de-coco', pt: 'Uma água de coco', he: 'מי קוקוס', note: 'מוכרים בכל קיוסק בחוף, ישר מהקוקוס.' },
        { id: 'caipirinha', pt: 'Uma caipirinha', he: 'קאיפיריניה', note: 'NH נשמעת כמו "ני" ב"מניה": "קאיפיריניה".' },
      ],
    },
    {
      id: 'u2l2', title: 'מה אוכלים',
      tip: 'במסעדות por quilo לוקחים אוכל מבופה ומשלמים לפי משקל. זו דרך טובה וזולה לטעום הכול.',
      phrases: [
        { id: 'frango', pt: 'Frango', he: 'עוף', note: 'AN לפני עיצור יוצא דרך האף: "פְרַאנְגוּ".' },
        { id: 'arroz-feijao', pt: 'Arroz e feijão', he: 'אורז ושעועית', alts: ['Arroz com feijão'], note: 'RR נשמעת תמיד כמו ה\' או ח\' רכה: "אַהוֹז".' },
        { id: 'pao-de-queijo', pt: 'Pão de queijo', he: 'לחמניית גבינה', note: 'QU לפני E או I נשמעת "ק": "קֵייז\'וּ".' },
        { id: 'peixe', pt: 'Peixe', he: 'דג', note: 'X כאן נשמעת "ש": "פֵּיישִי".' },
        { id: 'carne', pt: 'Carne', he: 'בשר', note: 'בדרך כלל הכוונה לבשר בקר.' },
        { id: 'salada', pt: 'Salada', he: 'סלט' },
      ],
    },
    {
      id: 'u2l3', title: 'להזמין',
      tip: 'Eu queria ("הייתי רוצה") מנומס יותר מ-Eu quero ("אני רוצה"). שניהם מקובלים.',
      phrases: [
        { id: 'cardapio', pt: 'O cardápio, por favor', he: 'התפריט, בבקשה', alts: ['Por favor, o cardápio'], note: 'menu מובן, אבל cardápio היא המילה הרגילה.' },
        { id: 'eu-quero', pt: 'Eu quero um café, por favor', he: 'אני רוצה קפה, בבקשה', alts: ['Quero um café, por favor', 'Por favor, eu quero um café'], note: 'quero נשמע "קֶרוּ".' },
        { id: 'eu-queria', pt: 'Eu queria um suco de laranja', he: 'הייתי רוצה מיץ תפוזים', alts: ['Queria um suco de laranja'], note: 'queria נשמע "קֶרִיָה". מתאים לגבר ולאישה.' },
        { id: 'para-mim', pt: 'Para mim, um açaí', he: 'בשבילי אסאי', alts: ['Um açaí para mim', 'Pra mim, um açaí'], note: 'בדיבור para מתקצר ל-pra. המילה açaí נשמעת "אַסָאִי".' },
        { id: 'mais-uma', pt: 'Mais uma cerveja, por favor', he: 'עוד בירה, בבקשה', alts: ['Por favor, mais uma cerveja'], note: 'Mais uma או Mais um, לפי המין של המילה.' },
        { id: 'so-isso', pt: 'É só isso', he: 'זה הכול', alts: ['Só isso'], note: 'התשובה כששואלים Mais alguma coisa? (עוד משהו?)' },
      ],
    },
    {
      id: 'u2l4', title: 'בלי קרח, עם גבינה',
      tip: 'com = עם, sem = בלי. שתי המילים נגמרות בצליל אף, אז תקשיבו לתנועה: "קוֹן" מול "סֵיין".',
      phrases: [
        { id: 'sem-gelo', pt: 'Sem gelo, por favor', he: 'בלי קרח, בבקשה', alts: ['Por favor, sem gelo'], note: 'G לפני E או I נשמעת כמו ז\' ב"ז\'קט".' },
        { id: 'sem-acucar', pt: 'Sem açúcar', he: 'בלי סוכר', note: 'שימושי במיוחד: מיצים מגיעים הרבה פעמים ממותקים.' },
        { id: 'com-queijo', pt: 'Com queijo', he: 'עם גבינה' },
        { id: 'nao-como-carne', pt: 'Eu não como carne', he: 'אני לא אוכל בשר', alts: ['Não como carne'], note: 'como = "אני אוכל/ת", וגם "איך". ההקשר מבדיל.' },
        { id: 'e-apimentado', pt: 'É apimentado?', he: 'זה חריף?', alts: ['Isso é apimentado?'], note: 'שומעים גם É picante?' },
        { id: 'delicia', pt: 'Está uma delícia!', he: 'זה טעים מאוד!', alts: ['Tá uma delícia'], note: 'בדיבור está מתקצר ל-tá.' },
      ],
    },
    {
      id: 'u2l5', title: 'לשלם ולמצוא שירותים',
      tip: 'לחשבון נוספים בדרך כלל 10% שירות. אם זה כבר מופיע בחשבון, לא צריך להוסיף טיפ.',
      phrases: [
        { id: 'a-conta', pt: 'A conta, por favor', he: 'חשבון, בבקשה', alts: ['Por favor, a conta'], note: 'אפשר גם לסמן כתיבה באוויר. מבינים.' },
        { id: 'quanto-custa', pt: 'Quanto custa?', he: 'כמה זה עולה?', group: 'price', alts: ['Quanto custa isso?'], note: 'QU לפני A נשמעת "קוּ": "קוּאַנטוּ".' },
        { id: 'pagar-cartao', pt: 'Posso pagar com cartão?', he: 'אפשר לשלם בכרטיס?', note: 'כנראה ישאלו: débito ou crédito? (חיוב או אשראי?)' },
        { id: 'quanto-deu', pt: 'Quanto deu?', he: 'כמה יצא?', group: 'price', note: 'שואלים על הסכום הכולל, אחרי שהזמנתם.' },
        { id: 'servico-incluido', pt: 'O serviço está incluído?', he: 'השירות כלול?', alts: ['O serviço tá incluído?'], note: 'הכוונה ל-10% השירות.' },
        { id: 'banheiro', pt: 'Onde fica o banheiro?', he: 'איפה השירותים?', alts: ['Onde é o banheiro?'], note: 'onde fica = איפה נמצא. עובד לכל מקום: Onde fica a praia?' },
      ],
    },
  ],
};

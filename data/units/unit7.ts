import type { Unit } from '@/types';

export const unit7: Unit = {
  id: 'u7', title: 'סמול טוק וסלנג', titlePt: 'Qual é a boa?', color: 'acai',
  lessons: [
    {
      id: 'u7l1', title: 'סלנג קריוקה',
      tip: 'Carioca הוא מי שנולד בריו, וגם שם המבטא. סימן ההיכר: S בסוף הברה נשמעת "ש", אז mais נשמע "מאיש".',
      phrases: [
        { id: 'qual-a-boa', pt: 'Qual é a boa?', he: 'מה התוכניות?', alts: ['Qual a boa?'], note: 'מילולית "מה הטוב?" שואלים חברים לפני ערב או סוף שבוע.' },
        { id: 'bora', pt: 'Bora!', he: 'יאללה!', alts: ['Vamos!', 'Vambora!'], note: 'קיצור של vamos embora. גם עם פועל: Bora jogar!' },
        { id: 'partiu-praia', pt: 'Partiu praia!', he: 'יוצאים לחוף!', note: 'Partiu + מקום = "יצאנו ל...". TIU נשמעת "צ\'יוּ".' },
        { id: 'ja-e', pt: 'Já é!', he: 'סגור!', group: 'cool', note: 'הסכמה בסגנון ריו: הצעתם משהו, ואני בפנים.' },
        { id: 'caraca', pt: 'Caraca!', he: 'וואו!', note: 'הפתעה, לטוב ולרע. עדין מספיק לכל חברה.' },
        { id: 'tamo-junto', pt: 'Tamo junto!', he: 'אנחנו ביחד!', alts: ['Estamos juntos!'], note: 'אומרים כתמיכה, כתודה וגם בפרידה מחבר.' },
      ],
    },
    {
      id: 'u7l2', title: 'לספר על עצמי',
      tip: 'ברזילאים שואלים שאלות אישיות מהר, וזה סימן לחיבה. עונים בקצרה ומחזירים: E você?',
      phrases: [
        { id: 'primeira-vez', pt: 'É minha primeira vez no Rio', he: 'זאת הפעם הראשונה שלי בריו', alts: ['É a minha primeira vez no Rio'], note: 'vez = פעם. no Rio, כי אומרים o Rio.' },
        { id: 'um-mes-aqui', pt: 'Eu vou ficar um mês aqui', he: 'אני נשאר כאן חודש', alts: ['Vou ficar um mês aqui', 'Eu vou ficar aqui um mês', 'Vou ficar aqui um mês'], note: 'חודשיים: dois meses. שבוע: uma semana.' },
        { id: 'adorando-rio', pt: 'Estou adorando o Rio', he: 'אני נהנה מאוד בריו', alts: ['Eu estou adorando o Rio', 'Tô adorando o Rio'], note: 'adorar חזק יותר מ-gostar. משפט שפותח חיוכים.' },
        { id: 'mora-perto', pt: 'Você mora aqui perto?', he: 'אתה גר כאן בסביבה?', alts: ['Mora aqui perto?', 'Você mora perto daqui?'], note: 'morar = לגור. "אני גר ב...": Eu moro em...' },
        { id: 'o-que-faz', pt: 'O que você faz?', he: 'מה אתה עושה בחיים?', alts: ['Você faz o quê?'], note: 'הכוונה לעבודה. Z בסוף נשמעת בריו לעיתים "ש".' },
        { id: 'trabalho-tecnologia', pt: 'Eu trabalho com tecnologia', he: 'אני עובד בטכנולוגיה', alts: ['Trabalho com tecnologia'], note: 'trabalho com = "אני עובד עם / בתחום". LH: "טרַבָּאליוּ".' },
      ],
    },
    {
      id: 'u7l3', title: 'לקבוע פגישה',
      tip: 'a gente ("האנשים") היא הדרך היומיומית לומר "אנחנו". הפועל נשאר ביחיד: a gente vai, a gente joga.',
      phrases: [
        { id: 'ir-comigo', pt: 'Quer ir comigo?', he: 'רוצה לבוא איתי?', alts: ['Você quer ir comigo?'], note: 'רוצה לבוא איתנו: Quer ir com a gente?' },
        { id: 'seu-whatsapp', pt: 'Qual é o seu WhatsApp?', he: 'מה הוואטסאפ שלך?', alts: ['Qual o seu WhatsApp?', 'Qual é seu WhatsApp?'], note: 'בברזיל הכול קורה בוואטסאפ. בקיצור קוראים לו zap.' },
        { id: 'onde-encontra', pt: 'Onde a gente se encontra?', he: 'איפה נפגשים?', alts: ['A gente se encontra onde?'], note: 'gente נשמע "ז\'ֶנצ\'י".' },
        { id: 'estou-chegando', pt: 'Estou chegando', he: 'אני תכף מגיע', group: 'coming', alts: ['Eu estou chegando', 'Tô chegando'], note: 'קחו בחשבון: לפעמים הכוונה היא "עוד לא יצאתי מהבית".' },
        { id: 'hoje-nao-posso', pt: 'Hoje eu não posso', he: 'היום אני לא יכול', alts: ['Hoje não posso', 'Eu não posso hoje', 'Não posso hoje'], note: 'אחרי סירוב כדאי להציע: Amanhã?' },
        { id: 'fica-proxima', pt: 'Fica para a próxima', he: 'נשאיר את זה לפעם הבאה', alts: ['Fica pra próxima'], note: 'סירוב חברי שלא סוגר את הדלת. בדיבור: Fica pra próxima.' },
      ],
    },
    {
      id: 'u7l4', title: 'להגיב כמו מקומי',
      tip: 'תגובה קצרה מראה שאתם בשיחה, גם כשלא הבנתם כל מילה. Sério? לבדו יכול להחזיק חמש דקות של סיפור.',
      phrases: [
        { id: 'serio', pt: 'Sério?', he: 'ברצינות?', alts: ['É sério?'], note: 'הטון עושה את העבודה: הפתעה, התלהבות או ספק.' },
        { id: 'com-certeza', pt: 'Com certeza!', he: 'בטוח!', group: 'cool', alts: ['Claro!'], note: 'מילולית "עם ודאות". C לפני E נשמעת "ס".' },
        { id: 'pode-ser', pt: 'Pode ser', he: 'אפשר, למה לא', note: 'הסכמה רגועה להצעה. וגם "יכול להיות", לפי ההקשר.' },
        { id: 'que-pena', pt: 'Que pena!', he: 'איזה באסה!', note: 'pena = צער. מגיבים כך לחדשות לא טובות.' },
        { id: 'nao-sei', pt: 'Não sei', he: 'אני לא יודע', alts: ['Eu não sei'], note: 'מתאים לגבר ולאישה. "אני לא יודע ל..." הוא Não sei + פועל.' },
        { id: 'tem-razao', pt: 'Você tem razão', he: 'אתה צודק', alts: ['Tem razão'], note: 'מילולית "יש לך צדק". ZÃO נשמעת "זָאוּ" מאונפף.' },
      ],
    },
    {
      id: 'u7l5', title: 'ערב ופרידה',
      tip: 'בפגישה ובפרידה נותנים בריו לרוב שתי נשיקות באוויר, אחת לכל לחי. בין גברים בדרך כלל לחיצת יד או חיבוק.',
      phrases: [
        { id: 'muito-cheio', pt: 'Está muito cheio aqui', he: 'מפוצץ כאן', alts: ['Tá muito cheio aqui', 'Aqui está muito cheio', 'Aqui tá muito cheio'], note: 'cheio = מלא. CH נשמעת "ש": "שֵׁיוּ".' },
        { id: 'adoro-musica', pt: 'Adoro essa música!', he: 'אני מת על השיר הזה!', alts: ['Eu adoro essa música!', 'Adoro esta música!'], note: 'música היא גם "מוזיקה" וגם "שיר".' },
        { id: 'quer-dancar', pt: 'Quer dançar?', he: 'רוצה לרקוד?', alts: ['Você quer dançar?'], note: 'AN יוצא דרך האף, ו-Ç נשמעת "ס": "דַנסָאר".' },
        { id: 'saude', pt: 'Saúde!', he: 'לחיים!', note: 'מילולית "בריאות". אומרים גם למי שהתעטש.' },
        { id: 'prazer-conhecer', pt: 'Foi um prazer te conhecer', he: 'היה נעים להכיר אותך', alts: ['Foi um prazer conhecer você'], note: 'te = אותך. NH נשמעת "ני": "קוֹניֶסֶר".' },
        { id: 'sentir-saudade', pt: 'Vou sentir saudade', he: 'אני אתגעגע', alts: ['Eu vou sentir saudade', 'Vou sentir saudades', 'Eu vou sentir saudades'], note: 'saudade = געגוע. אחת המילים האהובות בפורטוגזית.' },
      ],
    },
  ],
};

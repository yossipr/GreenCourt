import type { Article, Language, Topic } from './types'

export const topics: Record<Topic, { he: string; en: string }> = {
  tennis: { he: 'טניס', en: 'Tennis' },
  technology: { he: 'טכנולוגיה', en: 'Technology' },
  environment: { he: 'סביבה', en: 'Environment' },
}

export const aboutText = {
  he: 'GreenCourt הוא בית תוכן שמחבר בין טניס, חדשנות טכנולוגית וקיימות סביבתית. המטרה היא להפוך ידע מקצועי לכלים פרקטיים: איך לשפר ביצועים על המגרש, איך טכנולוגיה משנה את עולם הספורט, ואיך אפשר לבנות עתיד ירוק יותר דרך החלטות קטנות ועקביות.',
  en: 'GreenCourt is a content hub connecting tennis, technology, and environmental sustainability. The goal is to turn professional insights into practical action: improving on-court performance, understanding how technology reshapes sports, and building a greener future through consistent small decisions.',
}

export const authorProfile = {
  title: {
    he: 'על המחבר',
    en: 'About the Author',
  },
  paragraphs: {
    he: [
      'Dr. Rani Lefler פועל בצומת שבין הנדסת מערכות, ניהול פרויקטים סביבתיים, אמינות ובטיחות, קיימות וטניס. עבודת הדוקטורט שלו התמקדה בפיתוח מסגרת הנדסת-מערכות לשיפור הניהול של פרויקטים סביבתיים מורכבים. בפעילותו המקצועית הוא נשען על עקרונות הנדסת מערכות ו-RAMS - אמינות, זמינות, אחזקה ובטיחות - כדי לבחון כיצד עולם הספורט יכול להתמודד בצורה אפקטיבית יותר עם אתגרים סביבתיים ותפעוליים.',
      'מה שמייחד את כתיבתו הוא פרספקטיבה מערכתית כוללת. במקום לראות בטניס משחק או תחרות בלבד, מאמריו בוחנים את יחסי הגומלין בין ספורטאים, מאמנים, מארגני טורנירים, טכנולוגיה, תשתיות, תנאי סביבה, רגולציה וקבלת החלטות. גישה זו מאפשרת להבין אירועים נקודתיים - כמו משחק בתנאי חום קיצוני, הטמעת מערכת שיפוט אלקטרונית או יוזמת קיימות בטורניר - כחלקים ממערכת ביצועים רחבה ומקושרת.',
      'תחומי המומחיות המרכזיים שלו כוללים הנדסת מערכות, ניהול סיכוני סביבה ואקלים, אמינות ובטיחות, ספורט בר-קיימא, תפעול טניס, היערכות לעומס חום, הגנה על ספורטאים ושימוש בנתונים וטכנולוגיה לתמיכה בקבלת החלטות טובה יותר. המאמרים משלבים ניתוח הנדסי, מודעות סביבתית, מקורות מקצועיים והמלצות מעשיות לשחקנים, מאמנים, טורנירים וגופי ניהול.',
    ],
    en: [
      'Dr. Rani Lefler works at the intersection of systems engineering, environmental project management, reliability and safety, sustainability, and tennis. His doctoral work focused on developing a systems-engineering framework for improving the management of complex environmental projects. In his professional activity, he draws on systems engineering and RAMS principles - reliability, availability, maintainability and safety - to examine how sport can respond more effectively to environmental and operational challenges.',
      'What distinguishes his writing is a whole-system perspective. Rather than treating tennis only as a game or a competition, his articles examine the relationships among athletes, coaches, tournament organizers, technology, infrastructure, environmental conditions, regulation and decision-making. This approach allows individual events - such as an extreme-heat match, the introduction of electronic line calling, or a tournament sustainability initiative - to be understood as parts of a larger and interconnected performance system.',
      'His main areas of expertise include systems engineering, environmental and climate-risk management, reliability and safety, sustainable sport, tennis operations, heat-stress preparedness, athlete protection, and the use of data and technology to support better decisions. The articles combine engineering analysis, environmental awareness, professional sources and practical recommendations for players, coaches, tournaments and governing bodies.',
    ],
  },
}

export const articles: Article[] = [
  {
    id: 'article-1',
    slug: 'australian-open-2026-sun-already-won',
    title: {
      he: 'אליפות אוסטרליה הפתוחה 2026 נפתחת הלילה, אבל המנצח הגדול כבר הוכרע: השמש',
      en: 'The 2026 Australian Open Begins Tonight - but the Tournament’s Biggest Winner Has Already Been Decided: the Sun',
    },
    excerpt: {
      he: 'איגוד הטניס בישראל | פורסם | עברית',
      en: 'Israel Tennis Association | Published | Hebrew',
    },
    content: {
      he: 'המאמר נפתח ברעיון שלפני שהכדור הראשון נחבט, הכוח האמיתי שמעצב את אליפות אוסטרליה כבר נמצא על המגרש: החום הקיצוני והחשיפה לשמש. הוא מסביר שתנאי האקלים במלבורן כבר אינם רק תפאורה, אלא גורם תפעולי שמשפיע על בריאות השחקנים, על לוחות הזמנים ועל השיח הציבורי סביב הטניס המקצועני.\n\nהמאמר מתאר כיצד עולם הטניס עובר מהתרעות חום כלליות למערכות החלטה פורמליות המבוססות על עומס מדיד, כולל ספים בסגנון WBGT ונהלי עומס חום. הטענה המרכזית היא שלא די להסתכל על הטמפרטורה הרשמית בתחזית; מה שקובע הוא העומס הפיזיולוגי המלא שנוצר ממשטח קשה, שמש ישירה, קרינה, לחות ומאמץ ממושך.\n\nבהמשך המאמר קושר בין אירועים אחרונים, ביקורת ציבורית והיסטוריה של גלי חום חריגים בטורניר כדי להגיע למסקנה רחבה יותר: טניס חייב להפסיק להתייחס לחום כאל עניין צדדי. הקריאה היא ליותר שקיפות בנתוני החום לצופים, לשיבוץ חכם יותר של משחקים, להשקעה בקירור ובהצללה, ולאמירה ערכית ברורה שלפיה בריאות הספורטאים היא תנאי לקיום המשחק ולא הפרעה לשידור.',
      en: 'The article opens with the idea that before the first ball is struck, the real force shaping the Australian Open is already on court: extreme heat and solar exposure. It explains that climate conditions in Melbourne are no longer a background detail but an operational factor that changes player safety, scheduling, and the public conversation around professional tennis.\n\nIt describes how modern tennis is moving from vague heat warnings to formal decision systems based on measurable load, including WBGT-style thresholds and heat-stress protocols. The piece argues that what matters is not only the air temperature reported in a forecast, but the full physiological burden created by hard courts, direct sun, radiation, humidity, and long efforts.\n\nIt then connects recent incidents, public criticism, and the tournament\'s own history of severe hot spells to a broader conclusion: tennis must stop treating heat as a side issue. The article calls for more transparent heat data for spectators, smarter scheduling, stronger cooling and shade infrastructure, and a clearer ethical stance that athlete health is a condition for the sport itself, not an interruption to the show.',
    },
    topic: 'tennis',
    language: 'he',
    sourceUrl: 'https://ita.co.il/%d7%90%d7%9c%d7%99%d7%a4%d7%95%d7%aa-%d7%90%d7%95%d7%a1%d7%98%d7%a8%d7%9c%d7%99%d7%94-%d7%94%d7%a4%d7%aa%d7%95%d7%97%d7%94-%d7%91%d7%98%d7%a0%d7%99%d7%a1-2026-%d7%aa%d7%99%d7%a4%d7%aa%d7%97-%d7%94/',
    publishedAt: '2026-01-18',
    status: 'published',
  },
  {
    id: 'article-2',
    slug: 'novak-djokovic-already-affected-growing-problem-in-tennis',
    title: {
      he: 'גם נובאק ג׳וקוביץ׳ כבר הושפע: הבעיה ההולכת ומחריפה של הטניס המקצועני',
      en: 'Novak Djokovic Has Already Been Affected: The Growing Problem Facing Professional Tennis',
    },
    excerpt: {
      he: 'זווית / ישראל היום | פורסם | עברית',
      en: 'Zavit / Israel Hayom | Published | Hebrew',
    },
    content: {
      he: 'המאמר מציג את נובאק ג׳וקוביץ׳ כאיתות מוקדם לבעיה רחבה יותר בטניס העילית, ולא כמקרה בודד. הוא מתמקד בלחץ ההולך וגובר שנוצר משילוב של חום, עומס פיזי ולוח תחרויות עולמי תובעני יותר ויותר, וטוען שגם השחקנים העמידים ביותר בענף כבר אינם חסינים מפני הלחצים המבניים הללו.\n\nהמאמר מתייחס לבעיה כאל תופעה מערכתית: עומסים סביבתיים, עוצמת משחק, נסיעות ודרישות התאוששות מתכנסים יחד ומשפיעים על ביצועים, בריאות וניהול טורנירים. במקום להציג את הנושא כאירוע דרמטי חד־פעמי, הוא קורא אותו כהוכחה לכך שהטניס המקצועני נכנס לעידן שבו אי אפשר עוד להניח שחוסן הוא מובן מאליו, אלא צריך לנהל אותו באופן אקטיבי.',
      en: 'This article frames Novak Djokovic as an early signal of a wider problem in elite tennis rather than an isolated case. It focuses on the growing pressure created by heat, physical workload, and an increasingly demanding global calendar, arguing that even the sport\'s most durable players are not insulated from these structural stresses.\n\nThe piece treats the issue as systemic: rising environmental strain, match intensity, travel, and recovery demands are converging in ways that affect performance, health, and tournament management. Instead of presenting the problem as a dramatic one-off, it reads it as evidence that professional tennis is entering a period where resilience can no longer be assumed and must be actively managed.',
    },
    topic: 'tennis',
    language: 'he',
    sourceUrl: 'https://www.israelhayom.co.il/sport/other-sports/article/19743042',
    publishedAt: '2026-01-23',
    status: 'published',
  },
  {
    id: 'article-3',
    slug: 'digital-line-judging-revolution-climate-crisis',
    title: {
      he: 'כשאין מי שמרים יד: מהפכת שופטי הקווים הדיגיטליים בטניס והקשר שלה למשבר האקלים',
      en: 'When No One Raises a Hand: The Digital Line-Judging Revolution in Tennis and Its Connection to the Climate Crisis',
    },
    excerpt: {
      he: 'איגוד הטניס בישראל | פורסם | עברית',
      en: 'Israel Tennis Association | Published | Hebrew',
    },
    content: {
      he: 'המאמר משתמש בהיעלמותה של היד המורמת של שופט הקו המסורתי כנקודת כניסה תרבותית לשינוי טכנולוגי רחב יותר. הוא מסביר ששיפוט אלקטרוני בטניס איננו רק כלי מסייע, אלא מערכת החלפה של ממש, כזו שמשנה סמכות, אמון קהל, מבנה כוח האדם בטורנירים והשפה החזותית של המשחק.\n\nמכאן הניתוח מתרחב. המאמר משווה את הטניס לכדורגל ולענפים נוספים, סוקר כיצד הסבבים והגראנד סלאמים מאמצים שיפוט אלקטרוני בקצבים שונים, ומדגיש שהאמינות בעיני הציבור תלויה לא רק בדיוק הטכני אלא גם בפרוטוקולים, באיכות האודיו ובשקיפות נראית לעין כאשר מתרחשות תקלות.\n\nרובד נוסף במאמר מחבר בין הדיון הטכנולוגי לבין אקלים ותפעול. באירועים בינלאומיים, צמצום נסיעות נוספות וכוח אדם עשוי לשנות באופן מהותי את טביעת הרגל הסביבתית בהשוואה למערך שיפוט אנושי מלא. המסקנה היא שטניס לא צריך לחשוב רק במונחי דיוק או נוסטלגיה, אלא במונחים של יישום אמין, לגיטימיות ציבורית וההשלכות התפעוליות והאקולוגיות הרחבות של האוטומציה.',
      en: 'The article uses the disappearance of the traditional line judge\'s raised hand as a cultural entry point into a larger technological shift. It explains that electronic line calling in tennis is not just a support tool but a genuine replacement system, one that changes authority, audience trust, tournament staffing, and the visual language of the sport.\n\nFrom there, the analysis widens. It compares tennis with football and other sports, reviews how tours and Grand Slams are adopting electronic line calling at different speeds, and notes that reliability in the public eye depends not only on technical accuracy but also on protocols, audio clarity, and visible transparency when failures occur.\n\nA second layer of the article links the technology debate to climate and operations. In international events, reducing additional travel and staffing can materially change the environmental footprint relative to a fully human line-judging setup. The conclusion is that tennis should not think only in terms of accuracy or nostalgia, but in terms of trusted implementation, public legitimacy, and the broader operational and ecological consequences of automation.',
    },
    topic: 'technology',
    language: 'he',
    sourceUrl: 'https://ita.co.il/%d7%9b%d7%a9%d7%90%d7%99%d7%9f-%d7%9e%d7%99-%d7%a9%d7%99%d7%a8%d7%99%d7%9d-%d7%99%d7%93-%d7%9e%d7%94%d7%a4%d7%9b%d7%aa-%d7%a9%d7%95%d7%a4%d7%98%d7%99-%d7%94%d7%a7%d7%95%d7%95%d7%99%d7%9d-%d7%94%d7%93/',
    publishedAt: '2026-02-16',
    status: 'published',
  },
  {
    id: 'article-4',
    slug: 'roland-garros-2026-clay-red-tournament-greener',
    title: {
      he: 'רולאן־גארוס 2026: החימר נשאר אדום, אבל הטורניר מנסה להפוך לירוק יותר',
      en: 'Roland-Garros 2026: The Clay Remains Red, but the Tournament Is Trying to Become Greener',
    },
    excerpt: {
      he: 'איגוד הטניס בישראל | פורסם | עברית',
      en: 'Israel Tennis Association | Published | Hebrew',
    },
    content: {
      he: 'המאמר מציג את רולאן־גארוס 2026 כטורניר שמוגדר על ידי מתחים משלימים: זהות חימר מסורתית, היררכיה תחרותית משתנה וסדר יום סביבתי חזק יותר. הוא מצביע על היעדרותם של דמויות שליטה מוכרות, על פתיחות ההגרלות, ועל כך שהחימר האדום עדיין מכתיב ראלים ארוכים, סבלנות, חוסן פיזי וקשיחות מנטלית.\n\nבמקביל, המאמר טוען שכבר אי אפשר לקרוא את האירוע רק כתחרות ספורט. טמפרטורות גבוהות בפריז, עומס חום מצטבר והדרישות מהשחקנים, השופטים, נערי הכדורים והקהל הופכים את ניהול האקלים לחלק מתכנון הטורניר. הדגש הוא שהערכת חום משמעותית מחייבת יותר מכותרות מזג אוויר, וצריכה לכלול מדדי עומס אמיתיים כגון WBGT.\n\nהמאמר מתייחס גם לתשתיות ולקיימות כחלק מאותו סיפור. גגות נפתחים, שדרוגי מתקנים, שימוש חוזר בתשתיות קיימות, תחבורה ציבורית, אנרגיה מתחדשת, צמצום פלסטיק וניהול מזון מוצגים כדוגמאות לדרך שבה אירוע היסטורי יכול להתחדש בלי לאבד את זהותו. המסקנה היא שרולאן־גארוס מנסה להישאר נאמן לעצמו, תוך התאמה למציאות הסביבתית במקום התנגדות לה.',
      en: 'The article presents Roland-Garros 2026 as a tournament defined by complementary tensions: old clay-court identity, a changing competitive hierarchy, and a stronger sustainability agenda. It notes the absence of familiar dominant figures, the openness of both draws, and the way the red clay still dictates long rallies, patience, physical resilience, and mental toughness.\n\nAt the same time, the piece argues that the event can no longer be read only as a sporting contest. High Paris temperatures, accumulated heat load, and the demands placed on players, officials, ball crews, and spectators make climate management part of tournament design. The article emphasizes that meaningful heat assessment requires more than headline temperatures and should include real load indicators such as WBGT.\n\nIt also treats infrastructure and sustainability as part of the same story. Retractable roofs, upgraded facilities, reuse of existing venues, public transport, renewable energy, reduced plastic, and food management are presented as examples of how a historic event can modernize without abandoning its identity. The conclusion is that Roland-Garros is trying to stay recognizably itself while adapting to environmental reality rather than resisting it.',
    },
    topic: 'environment',
    language: 'he',
    sourceUrl: 'https://ita.co.il/%d7%a8%d7%95%d7%9c%d7%90%d7%9f-%d7%92%d7%90%d7%a8%d7%95%d7%a1-2026-%d7%94%d7%97%d7%99%d7%9e%d7%a8-%d7%a0%d7%a9%d7%90%d7%a8-%d7%90%d7%93%d7%95%d7%9d-%d7%90%d7%91%d7%9c-%d7%94%d7%98%d7%95%d7%a8%d7%a0/',
    publishedAt: '2026-05-25',
    status: 'published',
  },
  {
    id: 'article-5',
    slug: 'ahead-of-wimbledon-2026-climate-crisis-five-set-tradition',
    title: {
      he: 'לקראת ווימבלדון 2026: האם משבר האקלים מאיים על מסורת חמש המערכות?',
      en: 'Ahead of Wimbledon 2026: Does the Climate Crisis Threaten the Five-Set Tradition?',
    },
    excerpt: {
      he: 'איגוד הטניס בישראל | פורסם | עברית',
      en: 'Israel Tennis Association | Published | Hebrew',
    },
    content: {
      he: 'המאמר בוחן האם מסורת חמש המערכות בטניס הגברים בגראנד סלאם נעשית קשה יותר להצדקה בעולם שמתחמם. דרך ווימבלדון 2026 הוא טוען שדשא אמנם מקצר ראלים בממוצע, אך אינו מבטל את הסיכונים שנוצרים ממשחקים ארוכים, מחשיפה חוזרת לחום, מאיבוד נוזלים ומירידה באיכות קבלת ההחלטות תחת עומס מצטבר.\n\nהניתוח משווה בין פורמטים של הטוב משלוש והטוב מחמש, סוקר ממצאים על משך משחקים ועל דרישות פיזיות, ומדגיש כיצד חום משפיע על ביצועים עוד לפני שהוא הופך למצב חירום. הוא מסביר גם מדוע פרוטוקולים המבוססים על WBGT חשובים, כיצד פועלים כיום נהלי החום של ה־ATP והגראנד סלאמים, ומדוע ספים קשיחים עלולים עדיין לפספס מצוקה אמיתית של שחקנים בתנאי משחק ממשיים.\n\nהמסקנה רחוקה מלהיות חד־משמעית: המאמר אינו קורא לבטל בן־לילה את משחקי חמש המערכות, אך כן מבקש מודל גמיש יותר. זה כולל יותר משחקי ערב, תשתיות קירור חזקות יותר, הגנה טובה יותר על שחקנים ועל צופים, ואולי גם התאמות זמניות בפורמט בתנאים קיצוניים, כך שהמסורת תשרוד באמצעות הסתגלות ולא באמצעות הכחשה.',
      en: 'This article examines whether the five-set tradition in men\'s Grand Slam tennis is becoming harder to justify in a warming world. Using Wimbledon 2026 as the entry point, it argues that grass may shorten rallies on average, but it does not remove the risks created by long matches, repeated heat exposure, hydration loss, and declining decision quality under cumulative stress.\n\nThe analysis compares best-of-three and best-of-five formats, reviews evidence on match duration and physical demands, and highlights how heat affects performance before it becomes an emergency. It also explains why WBGT-based protocols matter, how current ATP and Grand Slam heat rules operate, and why rigid thresholds may still miss meaningful player distress in real match conditions.\n\nThe broader conclusion is cautious rather than absolute: the article does not call for abolishing five-set tennis overnight, but it argues strongly for a more flexible model. That includes more evening play, stronger cooling infrastructure, better protection for athletes and spectators, and possibly temporary format adjustments in extreme conditions so that tradition can survive through adaptation rather than denial.',
    },
    topic: 'environment',
    language: 'he',
    sourceUrl: 'https://ita.co.il/%d7%9c%d7%a7%d7%a8%d7%90%d7%aa-%d7%95%d7%95%d7%99%d7%9e%d7%91%d7%9c%d7%93%d7%95%d7%9f-2026-%d7%94%d7%90%d7%9d-%d7%9e%d7%a9%d7%91%d7%a8-%d7%94%d7%90%d7%a7%d7%9c%d7%99%d7%9d-%d7%9e%d7%90%d7%99%d7%99/',
    publishedAt: '2026-06-10',
    status: 'published',
  },
  {
    id: 'article-6',
    slug: 'towards-wimbledon-2026-climate-crisis-five-set-tradition',
    title: {
      he: 'בדרך לווימבלדון 2026: האם משבר האקלים מאיים על מסורת חמש המערכות?',
      en: 'Towards Wimbledon 2026: Does the Climate Crisis Threaten the Five-Set Tradition?',
    },
    excerpt: {
      he: 'לינקדאין | פורסם | אנגלית',
      en: 'LinkedIn | Published | English',
    },
    content: {
      he: 'הגרסה האנגלית הזאת מפתחת את אותו טיעון מרכזי מתוך מסגרת מקצועית ובינלאומית יותר: סיכון אקלימי כבר אינו עניין חיצוני ללוח התחרויות ולעיצוב התחרות בטניס. ווימבלדון משמש כאן כמקרה מבחן לשאלה האם הענף יכול להמשיך להגן על היוקרה של משחקי הגברים בחמש מערכות בלי היגיון בטיחותי מסתגל יותר.\n\nהמאמר מחבר יחד נתוני עומס, עומס חום, ספרות רפואית ומדיניות טורנירים כדי להראות שהשאלה איננה רק אם השחקנים קשוחים מספיק, אלא אם הממשל הספורטיבי מודרני מספיק. הדגש הוא על הסתגלות מובנית: ספים מדידים, שיבוץ גמיש, הפסקות קירור ונכונות להתאים את פורמט המשחק כאשר התנאים הופכים לחריגים.\n\nבמקום לקרוא לסוף המסורת, המאמר מבקש לשמור על הלגיטימיות התחרותית באמצעות יישור קו עם המציאות הסביבתית. המסר הוא שחוסן אקלימי בטניס צריך להיחשב חלק מהסטנדרט המקצועי, ולא חריג זמני.',
      en: 'This English-language version develops the same central argument through a professional, internationally oriented frame: climate risk is no longer external to tennis scheduling and competition design. Wimbledon is used as a case study to ask whether the sport can continue defending the prestige of five-set men\'s matches without more adaptive safety logic.\n\nThe article brings together workload data, heat stress, medical evidence, and tournament policy to show that the question is not simply whether players are tough enough, but whether governance is modern enough. Its emphasis is on structured adaptation: measurable thresholds, flexible scheduling, cooling breaks, and the willingness to adjust match formats when conditions become exceptional.\n\nRather than calling for the end of tradition, the article argues for preserving competitive legitimacy by aligning it with environmental reality. The message is that climate resilience in tennis should be treated as part of professional standards, not as a temporary exception.',
    },
    topic: 'environment',
    language: 'en',
    sourceUrl: 'https://www.linkedin.com/pulse/towards-wimbledon-2026-does-climate-crisis-threaten-rani-lefler-phd-ortqf/',
    publishedAt: '2026-06-21',
    status: 'published',
  },
  {
    id: 'article-7',
    slug: 'maccabiah-under-heat-stress-review-lessons-and-preparation',
    title: {
      he: 'המכביה תחת עומס חום: סקירה, לקחים והיערכות לעתיד',
      en: 'The Maccabiah Under Heat Stress: Review, Lessons and Preparation for the Future',
    },
    excerpt: {
      he: 'פלטפורמת פרסום תיקבע בהמשך | מאמר מתוכנן | עברית',
      en: 'Publication platform to be confirmed | Planned article | Hebrew',
    },
    content: {
      he: 'מועד הפרסום: טרם נקבע. פלטפורמת הפרסום: תיקבע בהמשך. שפת הפרסום המקורית: עברית. סטטוס: מאמר מתוכנן.',
      en: 'Publication date: To be confirmed. Publication: Publication platform to be confirmed. Original publication language: Hebrew. Status: Planned article.',
    },
    topic: 'environment',
    language: 'he',
    sourceUrl: '',
    publishedAt: '2026-12-01',
    status: 'published',
  },
  {
    id: 'article-8',
    slug: 'global-tennis-tour-extreme-heat-adaptation-cooling-workload',
    title: {
      he: 'האם סבב הטניס העולמי מוכן לחום קיצוני? הסתגלות, קירור וניהול עומסים',
      en: 'Is the Global Tennis Tour Ready for Extreme Heat? Adaptation, Cooling and Workload Management',
    },
    excerpt: {
      he: 'פלטפורמת פרסום תיקבע בהמשך | מאמר מקצועי מתוכנן | עברית',
      en: 'Publication platform to be confirmed | Planned professional article | Hebrew',
    },
    content: {
      he: 'מועד הפרסום: טרם נקבע. פלטפורמת הפרסום: תיקבע בהמשך. שפת הפרסום המקורית: עברית. סטטוס: מאמר מקצועי מתוכנן.',
      en: 'Publication date: To be confirmed. Publication: Publication platform to be confirmed. Original publication language: Hebrew. Status: Planned professional article.',
    },
    topic: 'technology',
    language: 'he',
    sourceUrl: '',
    publishedAt: '2026-12-02',
    status: 'published',
  },
]

export const languageLabel: Record<Language, { he: string; en: string }> = {
  he: { he: 'עברית', en: 'Hebrew' },
  en: { he: 'אנגלית', en: 'English' },
}

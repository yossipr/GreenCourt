import { FormEvent, useEffect, useMemo, useState } from 'react'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import './App.css'
import { aboutText, articles, authorProfile, languageLabel, topics } from './data'
import { db } from './firebase'
import type { AnalyticsSnapshot, Article, ArticleStatus, CommentItem, Language, Topic } from './types'

type Page = 'home' | 'about' | 'articles' | 'contact' | 'stats'

const ANALYTICS_KEY = 'greencourt-analytics'
const ABOUT_KEY = 'greencourt-about'
const AUTHOR_PROFILE_TEXT_KEY = 'greencourt-author-profile-text'
const NEWSLETTER_KEY = 'greencourt-newsletters'
const CONTACT_KEY = 'greencourt-contacts'
const MANAGER_SESSION_KEY = 'greencourt-manager-session'
const LEGACY_COMMENTS_KEY = 'greencourt-comments'
const LEGACY_ARTICLES_KEY = 'greencourt-articles'
const LEGACY_MANAGER_PROFILE_KEY = 'greencourt-manager-profile'
const MANAGER_CRYPTO_SECRET = 'greencourt-manager-profile-v1'
const ARTICLES_COLLECTION = 'articles'
const COMMENTS_COLLECTION = 'comments'
const USERS_COLLECTION = 'users'
const SITE_CONTENT_COLLECTION = 'siteContent'
const MANAGER_USER_ID = 'manager'
const ABOUT_CONTENT_DOC_ID = 'about'

const DEFAULT_MANAGER_PROFILE = {
  name: 'Rani Lefler',
  email: 'rani.lefler@gmail.com',
  password: '123456',
} as const

type AboutContent = {
  he: string
  en: string
}

type AuthorContent = {
  he: string
  en: string
}

type AboutStoreDocument = {
  about: AboutContent
  author: AuthorContent
  updatedAt: string
}

type ContactLead = {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

type ManagerArticleForm = {
  title: string
  excerpt: string
  content: string
  sourceUrl: string
  topic: Topic
  language: Language
  status: ArticleStatus
}

type ManagerProfile = {
  name: string
  email: string
  password: string
}

const copy = {
  he: {
    brand: 'GreenCourt',
    tagline: 'טניס. טכנולוגיה. סביבה.',
    nav: {
      home: 'בית',
      about: 'אודות',
      articles: 'מאמרים',
      contact: 'יצירת קשר',
      stats: 'סטטיסטיקה',
    },
    loginUser: 'כניסת משתמש',
    heroTitle: 'ידע מקצועי שמחבר מגרש, חדשנות ואחריות סביבתית',
    heroText:
      'GreenCourt מחבר בין שיפור ביצועים בטניס, שימוש חכם בטכנולוגיה וחשיבה סביבתית מעשית.',
    latestTitle: 'מאמרים אחרונים',
    ctaNewsletter: 'הרשמה לעדכונים',
    aboutTitle: 'אודות',
    articlesTitle: 'מרכז המאמרים',
    articleFilterTopic: 'סינון לפי נושא',
    articleFilterLang: 'סינון לפי שפה',
    articleSort: 'מיון לפי תאריך',
    portfolioIntro:
      'פורטפוליו זה מציג את מאמריו של ד"ר רני לפלר בסדר כרונולוגי, מהמוקדם למאוחר. כותרות המאמרים הותאמו לאנגלית מקצועית לצורך אחידות, ושפת הפרסום המקורית מצוינת בנפרד.',
    allTopics: 'כל הנושאים',
    allLanguages: 'כל השפות',
    newest: 'מהחדש לישן',
    oldest: 'מהישן לחדש',
    drafts: 'טיוטות פרטיות',
    readMore: 'למאמר המלא',
    source: 'מקור',
    readExternal: 'לכתבה המקורית',
    backToArticles: 'חזרה למאמרים',
    share: 'שיתוף',
    commentsTitle: 'תגובות',
    noComments: 'אין עדיין תגובות מאושרות.',
    commentName: 'שם מלא',
    commentText: 'תגובה',
    submitComment: 'שליחה לאישור',
    commentPending:
      'התגובה התקבלה ותפורסם לאחר אישור מנהל. תודה על השיתוף.',
    contactTitle: 'ניוזלטר ויצירת קשר',
    newsletterTitle: 'הרשמה לעדכונים',
    newsletterText: 'עדכונים על מאמרים חדשים בטניס, טכנולוגיה וסביבה.',
    email: 'דוא"ל',
    subscribe: 'הרשמה',
    subscribeSuccess: 'נרשמת בהצלחה לעדכונים.',
    contactFormTitle: 'טופס יצירת קשר',
    message: 'הודעה',
    send: 'שליחה',
    contactSuccess: 'ההודעה נשלחה בהצלחה.',
    moderationTitle: 'אישור תגובות',
    adminAccessTitle: 'גישה לניהול',
    passcode: 'קוד גישה',
    unlock: 'פתיחה',
    wrongPass: 'קוד גישה שגוי.',
    approve: 'אישור',
    reject: 'דחייה',
    pendingEmpty: 'אין תגובות שממתינות לאישור.',
    analyticsTitle: 'אנליטיקה',
    newsletterCount: 'הרשמות לניוזלטר',
    contactCount: 'פניות חדשות',
    managerInvalid: 'כתובת האימייל או הסיסמה שגויים.',
    managerLoggedIn: 'התחברת כמנהל. אפשר להוסיף מאמר חדש.',
    managerPanelTitle: 'הוספת מאמר כמנהל',
    managerPanelText: 'מלא את פרטי המאמר והוא יתווסף מיד לרשימת המאמרים.',
    managerArticleSaved: 'המאמר נשמר ופורסם.',
    managerDraftSaved: 'הטיוטה נשמרה.',
    managerArticleUpdated: 'המאמר עודכן בהצלחה.',
    managerArticleDeleted: 'המאמר נמחק.',
    managerPublishArticle: 'פרסום',
    managerDeleteArticle: 'מחיקת מאמר',
    managerDraftsListTitle: 'טיוטות ממתינות לפרסום',
    managerArticleStatusInput: 'סטטוס פרסום',
    managerStatusDraft: 'טיוטה',
    managerStatusPublished: 'פורסם',
    managerArticlesListTitle: 'עריכת מאמרים קיימים',
    managerEditArticle: 'עריכה',
    managerUpdateArticle: 'עדכן מאמר',
    managerCancelEdit: 'ביטול עריכה',
    managerCloseForm: 'סגירה',
    managerAddNewArticle: 'מאמר חדש',
    managerLogout: 'התנתקות',
    managerSignedInAs: 'מחובר בתור',
    deleteComment: 'מחיקה',
    managerCurrentPassword: 'סיסמה נוכחית',
    managerNewPassword: 'סיסמה חדשה',
    managerConfirmPassword: 'אימות סיסמה חדשה',
    managerChangePassword: 'שנה סיסמה',
    managerPasswordChanged: 'הסיסמה עודכנה ונשמרה.',
    managerPasswordMismatch: 'אימות הסיסמה החדשה אינו תואם.',
    managerPasswordInvalid: 'הסיסמה הנוכחית שגויה.',
    username: 'אימייל',
    password: 'סיסמה',
    login: 'כניסה',
    managerMockHint: 'פרטי מנהל לדמו: rani.lefler@gmail.com / 123456',
    articleTitleInput: 'כותרת מאמר',
    articleExcerptInput: 'תקציר קצר',
    articleContentInput: 'תוכן המאמר',
    articleSourceInput: 'קישור מקור',
    articleTopicInput: 'נושא',
    articleLanguageInput: 'שפת המאמר',
    addArticle: 'הוסף מאמר',
    managerAuthorTitle: 'עריכת פרופיל מחבר',
    managerEditAuthorButton: 'עריכת מחבר',
    managerAuthorHe: 'טקסט מחבר (עברית)',
    managerAuthorEn: 'טקסט מחבר (אנגלית)',
    managerSaveAuthor: 'שמור פרופיל מחבר',
    managerAuthorSaved: 'פרופיל המחבר עודכן.',
    statsTitle: 'סטטיסטיקת אתר',
    statsTrafficTitle: 'תעבורת אתר',
    statsContentTitle: 'תוכן ותגובות',
    statsTopPagesTitle: 'עמודים מובילים לפי צפיות',
    statsTopArticlesTitle: 'מאמרים מובילים לפי צפיות',
    statsMetricTotalPageViews: 'סה"כ צפיות דף',
    statsMetricUniqueRoutes: 'מסלולים ייחודיים',
    statsMetricArticleViews: 'צפיות מאמרים',
    statsMetricPublishedArticles: 'מאמרים שפורסמו',
    statsMetricDraftArticles: 'טיוטות',
    statsMetricTotalComments: 'תגובות סה"כ',
    statsMetricApprovedComments: 'תגובות מאושרות',
    statsMetricPendingComments: 'תגובות ממתינות',
    statsMetricRejectedComments: 'תגובות נדחו',
    statsNoData: 'אין נתונים להצגה כרגע.',
    statsManagerOnly: 'דף הסטטיסטיקה זמין למנהל בלבד.',
    footerTerms:
      'תנאים והגבלות: השימוש באתר למטרות מידע כלליות בלבד. התוכן עשוי להשתנות ולעבור עדכונים בכל עת.',
    footerDisclaimer: 'הצהרה: האתר נמצא בתהליך הקמה ושדרוג.',
    footerCopyright: 'כל הזכויות שמורות ליוסי פריינטה.',
  },
  en: {
    brand: 'GreenCourt',
    tagline: 'Tennis. Technology. Environment.',
    nav: {
      home: 'Home',
      about: 'About',
      articles: 'Articles',
      contact: 'Contact',
      stats: 'Statistics',
    },
    loginUser: 'User Login',
    heroTitle: 'Practical insight across court performance, innovation, and sustainability',
    heroText:
      'GreenCourt connects tennis performance, smart technology, and environmental action in one editorial platform.',
    latestTitle: 'Latest Articles',
    ctaNewsletter: 'Join Newsletter',
    aboutTitle: 'About',
    articlesTitle: 'Articles Hub',
    articleFilterTopic: 'Filter by topic',
    articleFilterLang: 'Filter by language',
    articleSort: 'Sort by date',
    portfolioIntro:
      'This portfolio presents Dr. Rani Lefler\'s articles in chronological order, from earliest to most recent. Article titles are rendered in professional English for consistency, while the original publication language is identified separately.',
    allTopics: 'All topics',
    allLanguages: 'All languages',
    newest: 'Newest first',
    oldest: 'Oldest first',
    drafts: 'Private Drafts',
    readMore: 'Read article',
    source: 'Source',
    readExternal: 'Read original article',
    backToArticles: 'Back to articles',
    share: 'Share',
    commentsTitle: 'Comments',
    noComments: 'No approved comments yet.',
    commentName: 'Full name',
    commentText: 'Comment',
    submitComment: 'Submit for approval',
    commentPending:
      'Your comment was received and will be published after moderator approval.',
    contactTitle: 'Newsletter and Contact',
    newsletterTitle: 'Newsletter signup',
    newsletterText: 'Get updates on new tennis, technology, and sustainability articles.',
    email: 'Email',
    subscribe: 'Subscribe',
    subscribeSuccess: 'You are subscribed successfully.',
    contactFormTitle: 'Contact form',
    message: 'Message',
    send: 'Send',
    contactSuccess: 'Your message was sent successfully.',
    moderationTitle: 'Comment approval',
    adminAccessTitle: 'Admin access',
    passcode: 'Passcode',
    unlock: 'Unlock',
    wrongPass: 'Invalid passcode.',
    approve: 'Approve',
    reject: 'Reject',
    pendingEmpty: 'No comments pending approval.',
    analyticsTitle: 'Analytics',
    newsletterCount: 'Newsletter signups',
    contactCount: 'New contact submissions',
    managerInvalid: 'Invalid email or password.',
    managerLoggedIn: 'Logged in as manager. You can add a new article now.',
    managerPanelTitle: 'Add Article As Manager',
    managerPanelText: 'Fill in the article details and it will be added immediately.',
    managerArticleSaved: 'Article saved and published.',
    managerDraftSaved: 'Draft saved.',
    managerArticleUpdated: 'Article updated successfully.',
    managerArticleDeleted: 'Article deleted.',
    managerPublishArticle: 'Publish',
    managerDeleteArticle: 'Delete article',
    managerDraftsListTitle: 'Drafts awaiting publish',
    managerArticleStatusInput: 'Publication status',
    managerStatusDraft: 'Draft',
    managerStatusPublished: 'Published',
    managerArticlesListTitle: 'Edit Existing Articles',
    managerEditArticle: 'Edit',
    managerUpdateArticle: 'Update article',
    managerCancelEdit: 'Cancel edit',
    managerCloseForm: 'Close',
    managerAddNewArticle: 'New article',
    managerLogout: 'Log out',
    managerSignedInAs: 'Signed in as',
    deleteComment: 'Delete',
    managerCurrentPassword: 'Current password',
    managerNewPassword: 'New password',
    managerConfirmPassword: 'Confirm new password',
    managerChangePassword: 'Change password',
    managerPasswordChanged: 'Password updated and saved.',
    managerPasswordMismatch: 'New password confirmation does not match.',
    managerPasswordInvalid: 'Current password is incorrect.',
    username: 'Email',
    password: 'Password',
    login: 'Log in',
    managerMockHint: 'Demo manager credentials: rani.lefler@gmail.com / 123456',
    articleTitleInput: 'Article title',
    articleExcerptInput: 'Short excerpt',
    articleContentInput: 'Article content',
    articleSourceInput: 'Source URL',
    articleTopicInput: 'Topic',
    articleLanguageInput: 'Article language',
    addArticle: 'Add article',
    managerAuthorTitle: 'Edit Author Profile',
    managerEditAuthorButton: 'Edit author',
    managerAuthorHe: 'Author text (Hebrew)',
    managerAuthorEn: 'Author text (English)',
    managerSaveAuthor: 'Save author profile',
    managerAuthorSaved: 'Author profile updated.',
    statsTitle: 'Site Statistics',
    statsTrafficTitle: 'Traffic',
    statsContentTitle: 'Content and Comments',
    statsTopPagesTitle: 'Top Pages by Views',
    statsTopArticlesTitle: 'Top Articles by Views',
    statsMetricTotalPageViews: 'Total page views',
    statsMetricUniqueRoutes: 'Unique routes',
    statsMetricArticleViews: 'Article views',
    statsMetricPublishedArticles: 'Published articles',
    statsMetricDraftArticles: 'Draft articles',
    statsMetricTotalComments: 'Total comments',
    statsMetricApprovedComments: 'Approved comments',
    statsMetricPendingComments: 'Pending comments',
    statsMetricRejectedComments: 'Rejected comments',
    statsNoData: 'No data available yet.',
    statsManagerOnly: 'Statistics page is available to manager only.',
    footerTerms:
      'Terms & Conditions: This website is for general informational use only. Content may change and be updated at any time.',
    footerDisclaimer: 'Disclaimer: This site is currently under construction.',
    footerCopyright: 'Copyright Yossi Pariente.',
  },
} as const

function parseRoute(hash: string): { page: Page; slug?: string } {
  const route = hash.replace(/^#\/?/, '').trim()
  if (route.startsWith('articles/')) {
    const slug = route.split('/')[1]
    return { page: 'articles', slug }
  }

  if (route === 'about') {
    return { page: 'about' }
  }

  if (route === 'articles') {
    return { page: 'articles' }
  }

  if (route === 'contact') {
    return { page: 'contact' }
  }

  if (route === 'stats') {
    return { page: 'stats' }
  }

  return { page: 'home' }
}

function formatDate(input: string, language: Language): string {
  return new Date(input).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  })
}

function emptyAnalytics(): AnalyticsSnapshot {
  return {
    pageViews: {},
    articleViews: {},
    newsletterSignups: 0,
    contactSubmissions: 0,
  }
}

function emptyManagerForm(language: Language): ManagerArticleForm {
  return {
    title: '',
    excerpt: '',
    content: '',
    sourceUrl: '',
    topic: 'tennis',
    language,
    status: 'draft',
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
}

function base64ToBytes(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (char) => char.charCodeAt(0))
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer
}

async function getManagerCryptoKey(): Promise<CryptoKey> {
  const encoder = new TextEncoder()
  const keyMaterial = await crypto.subtle.digest('SHA-256', encoder.encode(MANAGER_CRYPTO_SECRET))

  return crypto.subtle.importKey('raw', keyMaterial, 'AES-GCM', false, ['encrypt', 'decrypt'])
}

async function encryptManagerProfile(profile: ManagerProfile): Promise<string> {
  const encoder = new TextEncoder()
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const key = await getManagerCryptoKey()
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoder.encode(JSON.stringify(profile)),
  )

  return JSON.stringify({
    iv: bytesToBase64(iv),
    data: bytesToBase64(new Uint8Array(encrypted)),
  })
}

async function decryptManagerProfile(payload: string): Promise<ManagerProfile | null> {
  try {
    const parsed = JSON.parse(payload) as { iv: string; data: string }
    const key = await getManagerCryptoKey()
    const iv = toArrayBuffer(base64ToBytes(parsed.iv))
    const encryptedData = toArrayBuffer(base64ToBytes(parsed.data))
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      encryptedData,
    )

    return JSON.parse(new TextDecoder().decode(decrypted)) as ManagerProfile
  } catch {
    return null
  }
}

async function saveManagerProfile(profile: ManagerProfile): Promise<void> {
  const encryptedProfile = await encryptManagerProfile(profile)
  await setDoc(
    doc(db, USERS_COLLECTION, MANAGER_USER_ID),
    {
      name: profile.name,
      email: profile.email,
      secureProfile: encryptedProfile,
      updatedAt: new Date().toISOString(),
    },
    { merge: true },
  )
}

function toSlug(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') || `article-${Date.now()}`
  )
}

function getInitials(value: string): string {
  const parts = value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)

  if (parts.length === 0) {
    return 'U'
  }

  return parts.map((part) => part[0].toUpperCase()).join('')
}

function App() {
  const [language, setLanguage] = useState<Language>('he')
  const [managedArticles, setManagedArticles] = useState<Article[]>(articles)
  const [aboutContent, setAboutContent] = useState<AboutContent>(aboutText)
  const [authorContent, setAuthorContent] = useState<AuthorContent>({
    he: authorProfile.paragraphs.he.join('\n\n'),
    en: authorProfile.paragraphs.en.join('\n\n'),
  })
  const [topicFilter, setTopicFilter] = useState<Topic | 'all'>('all')
  const [languageFilter, setLanguageFilter] = useState<Language | 'all'>('all')
  const [sortMode, setSortMode] = useState<'newest' | 'oldest'>('newest')
  const [newsletterStatus, setNewsletterStatus] = useState('')
  const [contactStatus, setContactStatus] = useState('')
  const [commentStatus, setCommentStatus] = useState('')
  const [loginOpen, setLoginOpen] = useState(false)
  const [loginStatus, setLoginStatus] = useState('')
  const [managerLoggedIn, setManagerLoggedIn] = useState(false)
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null)
  const [managerStatus, setManagerStatus] = useState('')
  const [managerAccountStatus, setManagerAccountStatus] = useState('')
  const [managerAccountStatusTone, setManagerAccountStatusTone] = useState<'ok' | 'error'>('ok')
  const [managerProfile, setManagerProfile] = useState<ManagerProfile | null>(null)
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null)
  const [managerFormOpen, setManagerFormOpen] = useState(false)
  const [authorFormOpen, setAuthorFormOpen] = useState(false)
  const [authorForm, setAuthorForm] = useState<AuthorContent>({
    he: authorProfile.paragraphs.he.join('\n\n'),
    en: authorProfile.paragraphs.en.join('\n\n'),
  })
  const [managerForm, setManagerForm] = useState<ManagerArticleForm>(() => emptyManagerForm('he'))
  const [comments, setComments] = useState<CommentItem[]>([])
  const [newsletterLeads, setNewsletterLeads] = useState<string[]>([])
  const [contactLeads, setContactLeads] = useState<ContactLead[]>([])
  const [analytics, setAnalytics] = useState<AnalyticsSnapshot>(emptyAnalytics())
  const [currentRoute, setCurrentRoute] = useState(parseRoute(window.location.hash))
  const [storageHydrated, setStorageHydrated] = useState(false)
  const t = copy[language]

  useEffect(() => {
    const hydrateStorage = () => {
      const savedAnalytics = localStorage.getItem(ANALYTICS_KEY)
      if (savedAnalytics) {
        setAnalytics(JSON.parse(savedAnalytics) as AnalyticsSnapshot)
      }

      const savedAbout = localStorage.getItem(ABOUT_KEY)
      if (savedAbout) {
        setAboutContent(JSON.parse(savedAbout) as AboutContent)
      }

      const savedAuthorContent = localStorage.getItem(AUTHOR_PROFILE_TEXT_KEY)
      if (savedAuthorContent) {
        setAuthorContent(JSON.parse(savedAuthorContent) as AuthorContent)
      }

      const savedNewsletterLeads = localStorage.getItem(NEWSLETTER_KEY)
      if (savedNewsletterLeads) {
        setNewsletterLeads(JSON.parse(savedNewsletterLeads) as string[])
      }

      const savedContactLeads = localStorage.getItem(CONTACT_KEY)
      if (savedContactLeads) {
        setContactLeads(JSON.parse(savedContactLeads) as ContactLead[])
      }

      const savedManagerSession = localStorage.getItem(MANAGER_SESSION_KEY)
      if (savedManagerSession) {
        const parsedSession = JSON.parse(savedManagerSession) as {
          loggedIn: boolean
          user: string | null
        }

        if (parsedSession.loggedIn && parsedSession.user) {
          setManagerLoggedIn(true)
          setLoggedInUser(parsedSession.user)
        }
      }

      setStorageHydrated(true)
    }

    hydrateStorage()
  }, [])

  useEffect(() => {
    let isMounted = true

    const managerRef = doc(db, USERS_COLLECTION, MANAGER_USER_ID)
    const aboutContentRef = doc(db, SITE_CONTENT_COLLECTION, ABOUT_CONTENT_DOC_ID)
    const articlesRef = collection(db, ARTICLES_COLLECTION)
    const commentsRef = collection(db, COMMENTS_COLLECTION)

    const startSync = async () => {
      const managerSnapshot = await getDoc(managerRef)
      if (!managerSnapshot.exists()) {
        const savedManagerProfile = localStorage.getItem(LEGACY_MANAGER_PROFILE_KEY)
        const migratedManagerProfile = savedManagerProfile
          ? await decryptManagerProfile(savedManagerProfile)
          : null
        await saveManagerProfile(migratedManagerProfile ?? { ...DEFAULT_MANAGER_PROFILE })
      } else {
        const managerData = managerSnapshot.data() as Partial<ManagerProfile> & { secureProfile?: string }

        if (!managerData.secureProfile) {
          const fallbackProfile: ManagerProfile = {
            name: managerData.name ?? DEFAULT_MANAGER_PROFILE.name,
            email: managerData.email ?? DEFAULT_MANAGER_PROFILE.email,
            password: managerData.password ?? DEFAULT_MANAGER_PROFILE.password,
          }

          await saveManagerProfile(fallbackProfile)
          setManagerProfile(fallbackProfile)
        }
      }

      const articleSnapshot = await getDocs(query(articlesRef, limit(1)))
      if (articleSnapshot.empty) {
        const savedArticles = localStorage.getItem(LEGACY_ARTICLES_KEY)
        let migratedArticles: Article[] = articles
        if (savedArticles) {
          try {
            migratedArticles = JSON.parse(savedArticles) as Article[]
          } catch {
            migratedArticles = articles
          }
        }

        await Promise.all(migratedArticles.map(async (article) => {
          await setDoc(doc(db, ARTICLES_COLLECTION, article.id), article, { merge: true })
        }))
      }

      const commentsSnapshot = await getDocs(query(commentsRef, limit(1)))
      if (commentsSnapshot.empty) {
        const savedComments = localStorage.getItem(LEGACY_COMMENTS_KEY)
        if (savedComments) {
          try {
            const migratedComments = JSON.parse(savedComments) as CommentItem[]
            await Promise.all(migratedComments.map(async (comment) => {
              await setDoc(doc(db, COMMENTS_COLLECTION, comment.id), comment, { merge: true })
            }))
          } catch {
            // Ignore malformed local backup.
          }
        }
      }

      const aboutSnapshot = await getDoc(aboutContentRef)
      if (!aboutSnapshot.exists()) {
        const savedAbout = localStorage.getItem(ABOUT_KEY)
        const savedAuthor = localStorage.getItem(AUTHOR_PROFILE_TEXT_KEY)

        let migratedAbout: AboutContent = aboutText
        let migratedAuthor: AuthorContent = {
          he: authorProfile.paragraphs.he.join('\n\n'),
          en: authorProfile.paragraphs.en.join('\n\n'),
        }

        if (savedAbout) {
          try {
            migratedAbout = JSON.parse(savedAbout) as AboutContent
          } catch {
            migratedAbout = aboutText
          }
        }

        if (savedAuthor) {
          try {
            migratedAuthor = JSON.parse(savedAuthor) as AuthorContent
          } catch {
            migratedAuthor = {
              he: authorProfile.paragraphs.he.join('\n\n'),
              en: authorProfile.paragraphs.en.join('\n\n'),
            }
          }
        }

        await setDoc(
          aboutContentRef,
          {
            about: migratedAbout,
            author: migratedAuthor,
            updatedAt: new Date().toISOString(),
          } satisfies AboutStoreDocument,
          { merge: true },
        )
      }

      const unsubscribeArticles = onSnapshot(articlesRef, (snapshot) => {
        if (!isMounted) {
          return
        }

        const nextArticles = snapshot.docs
          .map((entry) => {
            const data = entry.data() as Partial<Article>
            return {
              ...data,
              id: data.id ?? entry.id,
            } as Article
          })
          .sort(byNewest)

        setManagedArticles(nextArticles)
      })

      const unsubscribeComments = onSnapshot(commentsRef, (snapshot) => {
        if (!isMounted) {
          return
        }

        const nextComments = snapshot.docs
          .map((entry) => {
            const data = entry.data() as Partial<CommentItem>
            return {
              ...data,
              id: data.id ?? entry.id,
            } as CommentItem
          })
          .sort((left, right) => (left.createdAt < right.createdAt ? 1 : -1))

        setComments(nextComments)
      })

      const unsubscribeManager = onSnapshot(managerRef, (snapshot) => {
        if (!isMounted || !snapshot.exists()) {
          return
        }

        const data = snapshot.data() as Partial<ManagerProfile> & { secureProfile?: string }
        if (!data.secureProfile) {
          const fallbackProfile: ManagerProfile = {
            name: data.name ?? DEFAULT_MANAGER_PROFILE.name,
            email: data.email ?? DEFAULT_MANAGER_PROFILE.email,
            password: data.password ?? DEFAULT_MANAGER_PROFILE.password,
          }

          setManagerProfile(fallbackProfile)
          void saveManagerProfile(fallbackProfile)
          return
        }

        void decryptManagerProfile(data.secureProfile).then((profile) => {
          if (!isMounted) {
            return
          }

          if (profile) {
            setManagerProfile(profile)
          } else {
            const fallbackProfile: ManagerProfile = {
              name: data.name ?? DEFAULT_MANAGER_PROFILE.name,
              email: data.email ?? DEFAULT_MANAGER_PROFILE.email,
              password: data.password ?? DEFAULT_MANAGER_PROFILE.password,
            }

            setManagerProfile(fallbackProfile)
            void saveManagerProfile(fallbackProfile)
          }
        })
      })

      const unsubscribeAbout = onSnapshot(aboutContentRef, (snapshot) => {
        if (!isMounted || !snapshot.exists()) {
          return
        }

        const data = snapshot.data() as Partial<AboutStoreDocument & AboutContent>

        const nextAbout = data.about ?? {
          he: (data as Partial<AboutContent>).he ?? aboutText.he,
          en: (data as Partial<AboutContent>).en ?? aboutText.en,
        }

        const nextAuthor = data.author ?? {
          he: authorProfile.paragraphs.he.join('\n\n'),
          en: authorProfile.paragraphs.en.join('\n\n'),
        }

        setAboutContent(nextAbout)
        setAuthorContent(nextAuthor)
      })

      return () => {
        unsubscribeArticles()
        unsubscribeComments()
        unsubscribeManager()
        unsubscribeAbout()
      }
    }

    let cleanupSync: (() => void) | undefined
    void startSync().then((cleanup) => {
      cleanupSync = cleanup
    })

    return () => {
      isMounted = false
      cleanupSync?.()
    }
  }, [])

  useEffect(() => {
    if (!storageHydrated) {
      return
    }

    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics))
  }, [analytics, storageHydrated])

  useEffect(() => {
    if (!storageHydrated) {
      return
    }

    localStorage.setItem(ABOUT_KEY, JSON.stringify(aboutContent))
  }, [aboutContent, storageHydrated])

  useEffect(() => {
    if (!storageHydrated) {
      return
    }

    localStorage.setItem(AUTHOR_PROFILE_TEXT_KEY, JSON.stringify(authorContent))
  }, [authorContent, storageHydrated])

  useEffect(() => {
    if (!storageHydrated) {
      return
    }

    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(newsletterLeads))
  }, [newsletterLeads, storageHydrated])

  useEffect(() => {
    if (!storageHydrated) {
      return
    }

    localStorage.setItem(CONTACT_KEY, JSON.stringify(contactLeads))
  }, [contactLeads, storageHydrated])

  useEffect(() => {
    if (!storageHydrated) {
      return
    }

    localStorage.setItem(
      MANAGER_SESSION_KEY,
      JSON.stringify({
        loggedIn: managerLoggedIn,
        user: loggedInUser,
      }),
    )
  }, [loggedInUser, managerLoggedIn, storageHydrated])

  const resolveManagerProfile = async (): Promise<ManagerProfile> => {
    if (managerProfile) {
      return managerProfile
    }

    const managerSnapshot = await getDoc(doc(db, USERS_COLLECTION, MANAGER_USER_ID))
    if (!managerSnapshot.exists()) {
      const fallback = { ...DEFAULT_MANAGER_PROFILE }
      await saveManagerProfile(fallback)
      setManagerProfile(fallback)
      return fallback
    }

    const managerData = managerSnapshot.data() as Partial<ManagerProfile> & { secureProfile?: string }

    if (managerData.secureProfile) {
      const decrypted = await decryptManagerProfile(managerData.secureProfile)
      if (decrypted) {
        setManagerProfile(decrypted)
        return decrypted
      }
    }

    const fallbackProfile: ManagerProfile = {
      name: managerData.name ?? DEFAULT_MANAGER_PROFILE.name,
      email: managerData.email ?? DEFAULT_MANAGER_PROFILE.email,
      password: managerData.password ?? DEFAULT_MANAGER_PROFILE.password,
    }

    await saveManagerProfile(fallbackProfile)
    setManagerProfile(fallbackProfile)
    return fallbackProfile
  }

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const emailRaw = String(formData.get('username') ?? '').trim()
    const email = emailRaw.toLowerCase()
    const password = String(formData.get('password') ?? '').trim()
    const effectiveManagerProfile = await resolveManagerProfile()

    if (email !== effectiveManagerProfile.email.toLowerCase() || password !== effectiveManagerProfile.password) {
      setManagerLoggedIn(false)
      setLoginStatus(t.managerInvalid)
      return
    }

    setManagerLoggedIn(true)
    setLoggedInUser(effectiveManagerProfile.name)
    setManagerStatus(t.managerLoggedIn)
    setManagerAccountStatus('')
    setManagerAccountStatusTone('ok')
    setLoginStatus('')
    setLoginOpen(false)
    navigateTo('/articles')
    event.currentTarget.reset()
  }

  const handleLogout = () => {
    setManagerLoggedIn(false)
    setLoggedInUser(null)
    setManagerStatus('')
    setManagerAccountStatus('')
    setManagerAccountStatusTone('ok')
    setLoginStatus('')
    setLoginOpen(false)
    setManagerFormOpen(false)
    setAuthorFormOpen(false)
    setEditingArticleId(null)
    setManagerForm(emptyManagerForm(language))
  }

  const handlePasswordChange = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!managerProfile) {
      return
    }

    const formData = new FormData(event.currentTarget)
    const currentPassword = String(formData.get('currentPassword') ?? '').trim()
    const nextPassword = String(formData.get('nextPassword') ?? '').trim()
    const confirmPassword = String(formData.get('confirmPassword') ?? '').trim()

    if (currentPassword !== managerProfile.password) {
      setManagerAccountStatusTone('error')
      setManagerAccountStatus(t.managerPasswordInvalid)
      return
    }

    if (!nextPassword || nextPassword !== confirmPassword) {
      setManagerAccountStatusTone('error')
      setManagerAccountStatus(t.managerPasswordMismatch)
      return
    }

    const nextProfile: ManagerProfile = {
      ...managerProfile,
      password: nextPassword,
    }

    await saveManagerProfile(nextProfile)
    setManagerProfile(nextProfile)
    setManagerAccountStatusTone('ok')
    setManagerAccountStatus(t.managerPasswordChanged)
    event.currentTarget.reset()
  }

  const handleManagerArticle = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = managerForm.title.trim()
    const excerpt = managerForm.excerpt.trim()
    const content = managerForm.content.trim()
    const topic = managerForm.topic
    const articleLanguage = managerForm.language
    const sourceUrl = managerForm.sourceUrl.trim()
    const status = managerForm.status

    if (!title || !excerpt || !content) {
      return
    }

    const editingArticle = editingArticleId
      ? managedArticles.find((entry) => entry.id === editingArticleId) ?? null
      : null

    const requestedSlug = toSlug(title)
    const hasCollision = managedArticles.some(
      (entry) => entry.slug === requestedSlug && entry.id !== editingArticleId,
    )
    const slug = hasCollision ? `${requestedSlug}-${Date.now()}` : requestedSlug

    const article: Article = {
      id: editingArticle?.id ?? `manager-${Date.now()}`,
      slug,
      title: { he: title, en: title },
      excerpt: { he: excerpt, en: excerpt },
      content: { he: content, en: content },
      topic,
      language: articleLanguage,
      sourceUrl: sourceUrl || editingArticle?.sourceUrl || window.location.href,
      publishedAt: editingArticle?.publishedAt ?? new Date().toISOString(),
      status,
    }

    await setDoc(doc(db, ARTICLES_COLLECTION, article.id), article, { merge: true })

    if (status === 'draft') {
      setManagerStatus(t.managerDraftSaved)
    } else {
      setManagerStatus(editingArticleId ? t.managerArticleUpdated : t.managerArticleSaved)
    }
    setManagerFormOpen(false)
    setEditingArticleId(null)
    setManagerForm(emptyManagerForm(language))
  }

  const beginEditArticle = (article: Article) => {
    setEditingArticleId(article.id)
    setManagerFormOpen(true)
    setManagerStatus('')
    setManagerForm({
      title: article.title[article.language] || article.title[language],
      excerpt: article.excerpt[article.language] || article.excerpt[language],
      content: article.content[article.language] || article.content[language],
      sourceUrl: article.sourceUrl,
      topic: article.topic,
      language: article.language,
      status: article.status,
    })
  }

  const cancelEditArticle = () => {
    setManagerFormOpen(false)
    setEditingArticleId(null)
    setManagerStatus('')
    setManagerForm(emptyManagerForm(language))
  }

  const openAddArticleForm = () => {
    setEditingArticleId(null)
    setManagerStatus('')
    setManagerForm(emptyManagerForm(language))
    setManagerFormOpen(true)
  }

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseRoute(window.location.hash))
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    const routeKey = currentRoute.slug ? `articles/${currentRoute.slug}` : currentRoute.page
    setAnalytics((prev) => ({
      ...prev,
      pageViews: {
        ...prev.pageViews,
        [routeKey]: (prev.pageViews[routeKey] ?? 0) + 1,
      },
    }))

    if (currentRoute.slug) {
      const viewedArticle = allArticles.find((article) => article.slug === currentRoute.slug)
      if (viewedArticle && viewedArticle.status === 'published') {
        setAnalytics((prev) => ({
          ...prev,
          articleViews: {
            ...prev.articleViews,
            [viewedArticle.id]: (prev.articleViews[viewedArticle.id] ?? 0) + 1,
          },
        }))
      }
    }
  }, [currentRoute.page, currentRoute.slug])

  const allArticles = useMemo(() => managedArticles, [managedArticles])
  const publishedArticles = useMemo(
    () => allArticles.filter((article) => article.status === 'published'),
    [allArticles],
  )

  const latestArticles = useMemo(
    () => [...publishedArticles].sort(byNewest).slice(0, 3),
    [publishedArticles],
  )

  const filteredArticles = useMemo(() => {
    const filtered = publishedArticles.filter((article) => {
      const topicMatch = topicFilter === 'all' || article.topic === topicFilter
      const languageMatch = languageFilter === 'all' || article.language === languageFilter
      return topicMatch && languageMatch
    })

    return filtered.sort(sortMode === 'newest' ? byNewest : byOldest)
  }, [languageFilter, publishedArticles, sortMode, topicFilter])

  const managerArticles = useMemo(() => [...publishedArticles].sort(byNewest), [publishedArticles])
  const draftArticles = useMemo(
    () => allArticles.filter((article) => article.status === 'draft').sort(byNewest),
    [allArticles],
  )

  const selectedArticle = useMemo(() => {
    if (!currentRoute.slug) {
      return null
    }

    return publishedArticles.find((article) => article.slug === currentRoute.slug) ?? null
  }, [publishedArticles, currentRoute.slug])

  const approvedComments = useMemo(() => {
    if (!selectedArticle) {
      return []
    }

    return comments
      .filter((comment) => comment.articleId === selectedArticle.id && comment.status === 'approved')
      .sort((left, right) => (left.createdAt < right.createdAt ? 1 : -1))
  }, [comments, selectedArticle])

  const pendingComments = useMemo(
    () =>
      comments
        .filter((comment) => comment.status === 'pending')
        .sort((left, right) => (left.createdAt < right.createdAt ? 1 : -1)),
    [comments],
  )

  const totalPageViews = useMemo(
    () => Object.values(analytics.pageViews).reduce((sum, count) => sum + count, 0),
    [analytics.pageViews],
  )

  const totalArticleViews = useMemo(
    () => Object.values(analytics.articleViews).reduce((sum, count) => sum + count, 0),
    [analytics.articleViews],
  )

  const topPages = useMemo(
    () =>
      Object.entries(analytics.pageViews)
        .sort((left, right) => right[1] - left[1])
        .slice(0, 5),
    [analytics.pageViews],
  )

  const topArticles = useMemo(
    () =>
      Object.entries(analytics.articleViews)
        .sort((left, right) => right[1] - left[1])
        .slice(0, 5)
        .map(([articleId, views]) => {
          const article = allArticles.find((entry) => entry.id === articleId)
          return {
            id: articleId,
            views,
            title: article?.title[language] ?? articleId,
          }
        }),
    [allArticles, analytics.articleViews, language],
  )

  const approvedCommentsCount = useMemo(
    () => comments.filter((comment) => comment.status === 'approved').length,
    [comments],
  )

  const rejectedCommentsCount = useMemo(
    () => comments.filter((comment) => comment.status === 'rejected').length,
    [comments],
  )

  const navigateTo = (path: string) => {
    window.location.hash = path
  }

  const openArticle = (article: Article) => {
    navigateTo(`/articles/${article.slug}`)
  }

  const handleCommentModeration = (
    commentId: string,
    status: CommentItem['status'],
  ) => {
    void updateDoc(doc(db, COMMENTS_COLLECTION, commentId), { status })
  }

  const handleDeleteComment = (commentId: string) => {
    void deleteDoc(doc(db, COMMENTS_COLLECTION, commentId))
  }

  const handlePublishArticle = async (articleId: string) => {
    await updateDoc(doc(db, ARTICLES_COLLECTION, articleId), {
      status: 'published',
      publishedAt: new Date().toISOString(),
    })

    setManagerStatus(t.managerArticleSaved)
  }

  const handleDeleteArticle = async (articleId: string) => {
    await deleteDoc(doc(db, ARTICLES_COLLECTION, articleId))

    const relatedComments = comments.filter((comment) => comment.articleId === articleId)
    if (relatedComments.length > 0) {
      await Promise.all(
        relatedComments.map(async (comment) => {
          await deleteDoc(doc(db, COMMENTS_COLLECTION, comment.id))
        }),
      )
    }

    setManagerStatus(t.managerArticleDeleted)
  }

  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim().toLowerCase()
    if (!email) {
      return
    }

    setNewsletterStatus(t.subscribeSuccess)
    setNewsletterLeads((prev) => [email, ...prev.filter((entry) => entry !== email)])
    setAnalytics((prev) => ({
      ...prev,
      newsletterSignups: prev.newsletterSignups + 1,
    }))
    event.currentTarget.reset()
  }

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim().toLowerCase()
    const message = String(formData.get('message') ?? '').trim()
    if (!name || !email || !message) {
      return
    }

    setContactStatus(t.contactSuccess)
    setContactLeads((prev) => [
      {
        id: `contact-${Date.now()}`,
        name,
        email,
        message,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ])
    setAnalytics((prev) => ({
      ...prev,
      contactSubmissions: prev.contactSubmissions + 1,
    }))
    event.currentTarget.reset()
  }

  const handleComment = async (event: FormEvent<HTMLFormElement>, articleId: string) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const text = String(formData.get('text') ?? '').trim()

    if (!name || !text) {
      return
    }

    const newComment: CommentItem = {
      id: `${articleId}-${Date.now()}`,
      articleId,
      name,
      text,
      createdAt: new Date().toISOString(),
      status: 'pending',
    }

    await setDoc(doc(db, COMMENTS_COLLECTION, newComment.id), newComment, { merge: true })
    setCommentStatus(t.commentPending)
    event.currentTarget.reset()
  }

  const openAuthorForm = () => {
    setAuthorForm({
      he: authorContent.he,
      en: authorContent.en,
    })
    setAuthorFormOpen(true)
  }

  const closeAuthorForm = () => {
    setAuthorFormOpen(false)
  }

  const handleAuthorProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const he = authorForm.he.trim()
    const en = authorForm.en.trim()

    if (!he || !en) {
      return
    }

    const nextAuthorContent: AuthorContent = { he, en }

    await setDoc(
      doc(db, SITE_CONTENT_COLLECTION, ABOUT_CONTENT_DOC_ID),
      {
        about: aboutContent,
        author: nextAuthorContent,
        updatedAt: new Date().toISOString(),
      } satisfies AboutStoreDocument,
      { merge: true },
    )

    setAuthorContent(nextAuthorContent)
    setManagerStatus(t.managerAuthorSaved)
    setAuthorFormOpen(false)
  }

  const shareUrl = (article: Article): string => {
    return `${window.location.origin}${window.location.pathname}#/articles/${article.slug}`
  }

  const pageTitle = `${t.brand} | ${
    currentRoute.slug
      ? selectedArticle?.title[language] ?? t.articlesTitle
      : currentRoute.page === 'home'
        ? t.nav.home
        : currentRoute.page === 'about'
          ? t.nav.about
          : currentRoute.page === 'contact'
            ? t.nav.contact
            : currentRoute.page === 'stats'
              ? t.nav.stats
            : t.nav.articles
  }`

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  return (
    <div className={`app-shell ${currentRoute.page === 'home' ? 'home-background' : ''}`}>
      <header className="topbar" role="banner">
        <div className="logo-lockup" aria-label={t.brand}>
          <div className="logo-copy">
            <p className="brand brand--wordmark">GreenCourt</p>
            <p className="tagline">{t.tagline}</p>
          </div>
        </div>

        <div className="topbar-actions">
          <nav aria-label="Primary">
            <ul className="nav-list">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('/')}
                  className={currentRoute.page === 'home' ? 'is-current' : ''}
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('/about')}
                  className={currentRoute.page === 'about' ? 'is-current' : ''}
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('/articles')}
                  className={currentRoute.page === 'articles' ? 'is-current' : ''}
                >
                  {t.nav.articles}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('/contact')}
                  className={currentRoute.page === 'contact' ? 'is-current' : ''}
                >
                  {t.nav.contact}
                </button>
              </li>
              {managerLoggedIn ? (
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('/stats')}
                    className={currentRoute.page === 'stats' ? 'is-current' : ''}
                  >
                    {t.nav.stats}
                  </button>
                </li>
              ) : null}
            </ul>
          </nav>

          <button
            type="button"
            className="login-user-button"
            onClick={() => {
              setLoginStatus('')
              setLoginOpen((open) => !open)
            }}
            aria-label={t.loginUser}
            title={t.loginUser}
            aria-expanded={loginOpen}
            aria-controls="login-panel"
            aria-pressed={managerLoggedIn}
          >
            {loggedInUser ? (
              <span className="login-user-initials">{getInitials(loggedInUser)}</span>
            ) : (
              <svg className="login-user-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 12.2a4.7 4.7 0 1 0 0-9.4 4.7 4.7 0 0 0 0 9.4Zm0 2.1c-4.1 0-7.5 2.6-7.5 5.8 0 .6.5 1.1 1.1 1.1h12.8c.6 0 1.1-.5 1.1-1.1 0-3.2-3.4-5.8-7.5-5.8Z" />
              </svg>
            )}
          </button>

          <div className="language-toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => setLanguage('he')}
              aria-pressed={language === 'he'}
              aria-label="Hebrew"
              title="Hebrew (Israel)"
              className={language === 'he' ? 'is-active' : ''}
            >
              <img className="flag-image" src="/israel-flag.svg" alt="" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              aria-label="English"
              title="English (United States)"
              className={language === 'en' ? 'is-active' : ''}
            >
              <img className="flag-image flag-image--us" src="/us-flag.svg" alt="" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {loginOpen ? (
        <section className="login-modal" role="dialog" aria-modal="true" aria-label={t.loginUser}>
          <article id="login-panel" className="login-panel">
            <div className="login-panel__header">
              <h2>{t.loginUser}</h2>
              <button
                type="button"
                className="login-panel__close"
                onClick={() => setLoginOpen(false)}
                aria-label="Close login form"
              >
                ×
              </button>
            </div>

            {managerLoggedIn && loggedInUser ? (
              <div className="login-panel__session">
                <p>
                  {t.managerSignedInAs}: <strong>{loggedInUser}</strong>
                </p>
                <form className="login-form manager-password-form" onSubmit={handlePasswordChange}>
                  <label htmlFor="manager-current-password">{t.managerCurrentPassword}</label>
                  <input
                    id="manager-current-password"
                    name="currentPassword"
                    type="password"
                    autoComplete="current-password"
                    required
                  />

                  <label htmlFor="manager-new-password">{t.managerNewPassword}</label>
                  <input
                    id="manager-new-password"
                    name="nextPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                  />

                  <label htmlFor="manager-confirm-password">{t.managerConfirmPassword}</label>
                  <input
                    id="manager-confirm-password"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                  />

                  <div className="manager-password-actions">
                    <button type="submit">{t.managerChangePassword}</button>
                    <button type="button" className="login-panel__logout" onClick={handleLogout}>
                      {t.managerLogout}
                    </button>
                  </div>
                </form>
                {managerAccountStatus ? (
                  <p className={`status ${managerAccountStatusTone === 'error' ? 'error' : 'ok'}`}>
                    {managerAccountStatus}
                  </p>
                ) : null}
              </div>
            ) : null}

            {!managerLoggedIn ? (
              <>
                <form className="login-form" onSubmit={handleLogin}>
                  <label htmlFor="login-username">{t.username}</label>
                  <input
                    id="login-username"
                    name="username"
                    type="email"
                    autoComplete="username"
                    required
                  />

                  <label htmlFor="login-password">{t.password}</label>
                  <input
                    id="login-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                  />

                  <button type="submit">{t.login}</button>
                </form>
              </>
            ) : null}

            {loginStatus ? <p className="status error">{loginStatus}</p> : null}
          </article>
        </section>
      ) : null}

      <main
        className={`page ${
          currentRoute.page === 'articles' && !currentRoute.slug
            ? 'page--articles-list'
            : currentRoute.page === 'home'
              ? 'page--home'
              : currentRoute.page === 'about'
                ? 'page--about'
              : ''
        }`}
        role="main"
      >
        {currentRoute.page === 'home' ? (
          <>
            <section className="hero">
              <div className="hero-layout">
                <div className="hero-copy">
                  <h1>{t.heroTitle}</h1>
                  <p>{t.heroText}</p>
                  <div className="cta-row">
                    <button type="button" onClick={() => navigateTo('/contact')}>
                      {t.ctaNewsletter}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="home-latest">
              <h2>{t.latestTitle}</h2>
              <div className="card-grid">
                {latestArticles.map((article) => (
                  <article key={article.id} className="article-card">
                    <p className="chip">{topics[article.topic][language]}</p>
                    <h3>{article.title[language]}</h3>
                    <p className="article-card__excerpt">{article.excerpt[language]}</p>
                    <p className="meta">
                      {formatDate(article.publishedAt, language)} |{' '}
                      {languageLabel[article.language][language]}
                    </p>
                    <button type="button" onClick={() => openArticle(article)}>
                      {t.readMore}
                    </button>
                  </article>
                ))}
              </div>
            </section>

          </>
        ) : null}

        {currentRoute.page === 'about' ? (
          <section className="content-page about-page">
            <h1>{t.aboutTitle}</h1>
            <p>{aboutContent[language]}</p>

            <section className="author-section" aria-label={authorProfile.title[language]}>
              <div className="author-section__header">
                <h2>{authorProfile.title[language]}</h2>
                {managerLoggedIn ? (
                  <button
                    type="button"
                    className="author-section__manager-edit"
                    onClick={openAuthorForm}
                    aria-label={t.managerEditAuthorButton}
                    title={t.managerEditAuthorButton}
                  >
                    ✎
                  </button>
                ) : null}
              </div>
              <img
                className="author-section__image"
                src="/author.jpeg"
                alt={authorProfile.title[language]}
              />
              {authorContent[language]
                .split(/\n\s*\n/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
                ))}
            </section>
          </section>
        ) : null}

        {managerLoggedIn && currentRoute.page === 'about' && authorFormOpen ? (
          <section className="manager-modal" role="dialog" aria-modal="true" aria-label={t.managerAuthorTitle}>
            <article className="manager-modal__panel panel">
              <div className="manager-modal__header">
                <h2>{t.managerAuthorTitle}</h2>
                <button
                  type="button"
                  className="manager-modal__close"
                  onClick={closeAuthorForm}
                  aria-label={t.managerCloseForm}
                >
                  ×
                </button>
              </div>

              <form className="stack-form" onSubmit={handleAuthorProfile}>
                <label htmlFor="author-he">{t.managerAuthorHe}</label>
                <textarea
                  id="author-he"
                  name="authorHe"
                  rows={7}
                  value={authorForm.he}
                  onChange={(event) =>
                    setAuthorForm((prev) => ({ ...prev, he: event.target.value }))
                  }
                  required
                />

                <label htmlFor="author-en">{t.managerAuthorEn}</label>
                <textarea
                  id="author-en"
                  name="authorEn"
                  rows={7}
                  value={authorForm.en}
                  onChange={(event) =>
                    setAuthorForm((prev) => ({ ...prev, en: event.target.value }))
                  }
                  required
                />

                <div className="manager-form-actions">
                  <button type="submit">{t.managerSaveAuthor}</button>
                  <button type="button" className="manager-cancel-button" onClick={closeAuthorForm}>
                    {t.managerCancelEdit}
                  </button>
                </div>
              </form>
            </article>
          </section>
        ) : null}

        {currentRoute.page === 'articles' && !currentRoute.slug ? (
          <section className="articles-list-page">
            <h1>{t.articlesTitle}</h1>
            <p>{t.portfolioIntro}</p>

            {!managerLoggedIn ? (
              <div className="filters">
              <label>
                {t.articleFilterTopic}
                <select
                  value={topicFilter}
                  onChange={(event) => setTopicFilter(event.target.value as Topic | 'all')}
                >
                  <option value="all">{t.allTopics}</option>
                  <option value="tennis">{topics.tennis[language]}</option>
                  <option value="technology">{topics.technology[language]}</option>
                  <option value="environment">{topics.environment[language]}</option>
                </select>
              </label>

              <label>
                {t.articleFilterLang}
                <select
                  value={languageFilter}
                  onChange={(event) => setLanguageFilter(event.target.value as Language | 'all')}
                >
                  <option value="all">{t.allLanguages}</option>
                  <option value="he">{languageLabel.he[language]}</option>
                  <option value="en">{languageLabel.en[language]}</option>
                </select>
              </label>

              <label>
                {t.articleSort}
                <select
                  value={sortMode}
                  onChange={(event) => setSortMode(event.target.value as 'newest' | 'oldest')}
                >
                  <option value="newest">{t.newest}</option>
                  <option value="oldest">{t.oldest}</option>
                </select>
              </label>
              </div>
            ) : null}

            {managerStatus ? <p className="status ok">{managerStatus}</p> : null}

            {managerLoggedIn ? (
              <>
                {draftArticles.length > 0 ? (
                  <section className="panel manager-drafts-panel" aria-label={t.managerDraftsListTitle}>
                    <h2>{t.managerDraftsListTitle}</h2>
                    <div className="manager-moderation-list">
                      {draftArticles.map((article) => (
                        <article key={article.id} className="comment-card manager-moderation-item">
                          <p className="meta">
                            {formatDate(article.publishedAt, language)} |{' '}
                            {languageLabel[article.language][language]}
                          </p>
                          <p className="meta">{topics[article.topic][language]}</p>
                          <p>{article.title[language]}</p>
                          <div className="row manager-moderation-actions">
                            <button type="button" onClick={() => handlePublishArticle(article.id)}>
                              {t.managerPublishArticle}
                            </button>
                            <button
                              type="button"
                              className="manager-cancel-button"
                              onClick={() => beginEditArticle(article)}
                            >
                              {t.managerEditArticle}
                            </button>
                            <button
                              type="button"
                              className="manager-cancel-button"
                              onClick={() => handleDeleteArticle(article.id)}
                            >
                              {t.managerDeleteArticle}
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                ) : null}

                <section className="panel manager-moderation-panel" aria-label={t.moderationTitle}>
                  <h2>{t.moderationTitle}</h2>
                  {pendingComments.length === 0 ? <p>{t.pendingEmpty}</p> : null}
                  <div className="manager-moderation-list">
                    {pendingComments.map((comment) => {
                      const article = allArticles.find((entry) => entry.id === comment.articleId)

                      return (
                        <article key={comment.id} className="comment-card manager-moderation-item">
                          <p className="meta">
                            {comment.name} | {formatDate(comment.createdAt, language)}
                          </p>
                          <p className="meta">
                            {article?.title[language] ?? t.articlesTitle}
                          </p>
                          <p>{comment.text}</p>
                          <div className="row manager-moderation-actions">
                            <button
                              type="button"
                              onClick={() => handleCommentModeration(comment.id, 'approved')}
                            >
                              {t.approve}
                            </button>
                            <button
                              type="button"
                              className="manager-cancel-button"
                              onClick={() => handleCommentModeration(comment.id, 'rejected')}
                            >
                              {t.reject}
                            </button>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                </section>

                <button
                  type="button"
                  className="manager-add-fab"
                  onClick={openAddArticleForm}
                  aria-label={t.managerAddNewArticle}
                  title={t.managerAddNewArticle}
                >
                  +
                </button>
              </>
            ) : null}

            <div className="articles-list__cards">
              <div className="card-grid">
                {(managerLoggedIn ? managerArticles : filteredArticles).map((article) => (
                  <article key={article.id} className="article-card">
                    {managerLoggedIn ? (
                      <div className="article-card__manager-controls">
                        <button
                          type="button"
                          className="article-card__manager-edit"
                          onClick={() => beginEditArticle(article)}
                          aria-label={t.managerEditArticle}
                          title={t.managerEditArticle}
                        >
                          ✎
                        </button>
                        <button
                          type="button"
                          className="article-card__manager-delete"
                          onClick={() => handleDeleteArticle(article.id)}
                          aria-label={t.managerDeleteArticle}
                          title={t.managerDeleteArticle}
                        >
                          🗑
                        </button>
                      </div>
                    ) : null}

                    <p className="chip">{topics[article.topic][language]}</p>
                    <h3>{article.title[language]}</h3>
                    <p className="article-card__excerpt">{article.excerpt[language]}</p>
                    <p className="meta">
                      {formatDate(article.publishedAt, language)} |{' '}
                      {languageLabel[article.language][language]}
                    </p>

                    <div className="article-card__actions">
                      <button type="button" onClick={() => openArticle(article)}>
                        {t.readMore}
                      </button>

                      {article.sourceUrl ? (
                        <a href={article.sourceUrl} target="_blank" rel="noreferrer" className="article-card__link">
                          {t.readExternal}
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>

          </section>
        ) : null}

        {currentRoute.page === 'articles' && currentRoute.slug && selectedArticle ? (
          <article className="content-page">
            <button type="button" className="linkish" onClick={() => navigateTo('/articles')}>
              {t.backToArticles}
            </button>
            <p className="chip">{topics[selectedArticle.topic][language]}</p>
            <h1>{selectedArticle.title[language]}</h1>
            <p className="meta">
              {formatDate(selectedArticle.publishedAt, language)} |{' '}
              {languageLabel[selectedArticle.language][language]}
            </p>
            <p>{selectedArticle.content[language]}</p>

            {selectedArticle.sourceUrl ? (
              <p>
                <a href={selectedArticle.sourceUrl} target="_blank" rel="noreferrer">
                  {t.source}
                </a>
              </p>
            ) : null}

            <section className="share-row" aria-label={t.share}>
              <span>{t.share}:</span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  shareUrl(selectedArticle),
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareUrl(selectedArticle))}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  shareUrl(selectedArticle),
                )}&text=${encodeURIComponent(selectedArticle.title[language])}`}
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shareUrl(selectedArticle),
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent(selectedArticle.title[language])}&body=${encodeURIComponent(
                  shareUrl(selectedArticle),
                )}`}
              >
                Email
              </a>
            </section>

            <section>
              <h2>{t.commentsTitle}</h2>
              {approvedComments.length === 0 ? <p>{t.noComments}</p> : null}
              <div className="comment-list">
                {approvedComments.map((comment) => (
                  <article key={comment.id} className="comment-card">
                    <p className="meta">
                      {comment.name} | {formatDate(comment.createdAt, language)}
                    </p>
                    <p>{comment.text}</p>
                    {managerLoggedIn ? (
                      <div className="row manager-moderation-actions">
                        <button
                          type="button"
                          className="manager-cancel-button"
                          onClick={() => handleDeleteComment(comment.id)}
                        >
                          {t.deleteComment}
                        </button>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>

              <form onSubmit={(event) => handleComment(event, selectedArticle.id)} className="stack-form">
                <label htmlFor="comment-name">{t.commentName}</label>
                <input id="comment-name" name="name" required />

                <label htmlFor="comment-text">{t.commentText}</label>
                <textarea id="comment-text" name="text" rows={4} required />

                <button type="submit">{t.submitComment}</button>
              </form>

              {commentStatus ? <p className="status ok">{commentStatus}</p> : null}
            </section>
          </article>
        ) : null}

        {currentRoute.page === 'articles' && currentRoute.slug && !selectedArticle ? (
          <section className="content-page">
            <h1>Not found</h1>
            <button type="button" onClick={() => navigateTo('/articles')}>
              {t.backToArticles}
            </button>
          </section>
        ) : null}

        {currentRoute.page === 'contact' ? (
          <section>
            <h1>{t.contactTitle}</h1>
            <div className="forms-grid">
              <article className="panel">
                <h2>{t.newsletterTitle}</h2>
                <p>{t.newsletterText}</p>
                <form onSubmit={handleNewsletter} className="stack-form">
                  <label htmlFor="newsletter-email">{t.email}</label>
                  <input id="newsletter-email" name="email" type="email" required />
                  <button type="submit">{t.subscribe}</button>
                </form>
                {newsletterStatus ? <p className="status ok">{newsletterStatus}</p> : null}
              </article>

              <article className="panel">
                <h2>{t.contactFormTitle}</h2>
                <form onSubmit={handleContact} className="stack-form">
                  <label htmlFor="contact-name">{t.commentName}</label>
                  <input id="contact-name" name="name" required />

                  <label htmlFor="contact-email">{t.email}</label>
                  <input id="contact-email" name="email" type="email" required />

                  <label htmlFor="contact-message">{t.message}</label>
                  <textarea id="contact-message" name="message" rows={5} required />

                  <button type="submit">{t.send}</button>
                </form>
                {contactStatus ? <p className="status ok">{contactStatus}</p> : null}
              </article>
            </div>
          </section>
        ) : null}

        {currentRoute.page === 'stats' ? (
          managerLoggedIn ? (
            <section className="content-page manager-stats-page">
              <h1>{t.statsTitle}</h1>

              <section className="panel">
                <h2>{t.statsTrafficTitle}</h2>
                <div className="stats-grid">
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricTotalPageViews}</p>
                    <p className="stats-value">{totalPageViews}</p>
                  </article>
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricUniqueRoutes}</p>
                    <p className="stats-value">{Object.keys(analytics.pageViews).length}</p>
                  </article>
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricArticleViews}</p>
                    <p className="stats-value">{totalArticleViews}</p>
                  </article>
                </div>
              </section>

              <section className="panel">
                <h2>{t.statsContentTitle}</h2>
                <div className="stats-grid">
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricPublishedArticles}</p>
                    <p className="stats-value">{publishedArticles.length}</p>
                  </article>
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricDraftArticles}</p>
                    <p className="stats-value">{draftArticles.length}</p>
                  </article>
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricTotalComments}</p>
                    <p className="stats-value">{comments.length}</p>
                  </article>
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricApprovedComments}</p>
                    <p className="stats-value">{approvedCommentsCount}</p>
                  </article>
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricPendingComments}</p>
                    <p className="stats-value">{pendingComments.length}</p>
                  </article>
                  <article className="stats-card">
                    <p className="meta">{t.statsMetricRejectedComments}</p>
                    <p className="stats-value">{rejectedCommentsCount}</p>
                  </article>
                </div>
              </section>

              <section className="panel">
                <h2>{t.statsTopPagesTitle}</h2>
                {topPages.length === 0 ? <p>{t.statsNoData}</p> : null}
                <div className="stats-list">
                  {topPages.map(([routeKey, views]) => (
                    <article key={routeKey} className="stats-list__item">
                      <p className="meta">{routeKey}</p>
                      <p className="stats-value">{views}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className="panel">
                <h2>{t.statsTopArticlesTitle}</h2>
                {topArticles.length === 0 ? <p>{t.statsNoData}</p> : null}
                <div className="stats-list">
                  {topArticles.map((entry) => (
                    <article key={entry.id} className="stats-list__item">
                      <p className="meta">{entry.title}</p>
                      <p className="stats-value">{entry.views}</p>
                    </article>
                  ))}
                </div>
              </section>
            </section>
          ) : (
            <section className="content-page">
              <h1>{t.statsTitle}</h1>
              <p>{t.statsManagerOnly}</p>
            </section>
          )
        ) : null}

        {managerLoggedIn && currentRoute.page === 'articles' && !currentRoute.slug && managerFormOpen ? (
          <section className="manager-modal" role="dialog" aria-modal="true" aria-label={t.managerPanelTitle}>
            <article className="manager-modal__panel panel">
              <div className="manager-modal__header">
                <h2>{editingArticleId ? t.managerUpdateArticle : t.managerPanelTitle}</h2>
                <button
                  type="button"
                  className="manager-modal__close"
                  onClick={cancelEditArticle}
                  aria-label={t.managerCloseForm}
                >
                  ×
                </button>
              </div>

              <p>{t.managerPanelText}</p>

              <form className="stack-form manager-article-form" onSubmit={handleManagerArticle}>
                <label htmlFor="manager-article-title">{t.articleTitleInput}</label>
                <input
                  id="manager-article-title"
                  name="title"
                  value={managerForm.title}
                  onChange={(event) =>
                    setManagerForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                  required
                />

                <label htmlFor="manager-article-excerpt">{t.articleExcerptInput}</label>
                <textarea
                  id="manager-article-excerpt"
                  name="excerpt"
                  rows={3}
                  value={managerForm.excerpt}
                  onChange={(event) =>
                    setManagerForm((prev) => ({ ...prev, excerpt: event.target.value }))
                  }
                  required
                />

                <label htmlFor="manager-article-content">{t.articleContentInput}</label>
                <textarea
                  id="manager-article-content"
                  name="content"
                  rows={8}
                  value={managerForm.content}
                  onChange={(event) =>
                    setManagerForm((prev) => ({ ...prev, content: event.target.value }))
                  }
                  required
                />

                <label htmlFor="manager-article-source">{t.articleSourceInput}</label>
                <input
                  id="manager-article-source"
                  name="sourceUrl"
                  type="url"
                  placeholder="https://"
                  value={managerForm.sourceUrl}
                  onChange={(event) =>
                    setManagerForm((prev) => ({ ...prev, sourceUrl: event.target.value }))
                  }
                />

                <div className="forms-grid manager-article-grid">
                  <label htmlFor="manager-article-topic">
                    {t.articleTopicInput}
                    <select
                      id="manager-article-topic"
                      name="topic"
                      value={managerForm.topic}
                      onChange={(event) =>
                        setManagerForm((prev) => ({ ...prev, topic: event.target.value as Topic }))
                      }
                    >
                      <option value="tennis">{topics.tennis[language]}</option>
                      <option value="technology">{topics.technology[language]}</option>
                      <option value="environment">{topics.environment[language]}</option>
                    </select>
                  </label>

                  <label htmlFor="manager-article-language">
                    {t.articleLanguageInput}
                    <select
                      id="manager-article-language"
                      name="language"
                      value={managerForm.language}
                      onChange={(event) =>
                        setManagerForm((prev) => ({ ...prev, language: event.target.value as Language }))
                      }
                    >
                      <option value="he">{languageLabel.he[language]}</option>
                      <option value="en">{languageLabel.en[language]}</option>
                    </select>
                  </label>

                  <label htmlFor="manager-article-status">
                    {t.managerArticleStatusInput}
                    <select
                      id="manager-article-status"
                      name="status"
                      value={managerForm.status}
                      onChange={(event) =>
                        setManagerForm((prev) => ({
                          ...prev,
                          status: event.target.value as ArticleStatus,
                        }))
                      }
                    >
                      <option value="draft">{t.managerStatusDraft}</option>
                      <option value="published">{t.managerStatusPublished}</option>
                    </select>
                  </label>
                </div>

                <div className="manager-form-actions">
                  <button type="submit">
                    {editingArticleId ? t.managerUpdateArticle : t.addArticle}
                  </button>
                  <button type="button" className="manager-cancel-button" onClick={cancelEditArticle}>
                    {t.managerCancelEdit}
                  </button>
                </div>
              </form>
            </article>
          </section>
        ) : null}

        <footer className="site-footer" role="contentinfo">
          <p>{t.footerTerms}</p>
          <p className="site-footer__disclaimer">{t.footerDisclaimer}</p>
          <p className="site-footer__copyright">{t.footerCopyright}</p>
        </footer>

      </main>
    </div>
  )
}

function byNewest(left: Article, right: Article): number {
  return left.publishedAt < right.publishedAt ? 1 : -1
}

function byOldest(left: Article, right: Article): number {
  return left.publishedAt > right.publishedAt ? 1 : -1
}

export default App

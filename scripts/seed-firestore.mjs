import { initializeApp } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';

const projectId =
  process.env.FIREBASE_PROJECT_ID ||
  process.env.GCLOUD_PROJECT ||
  'greencourt-18b53';

if (!process.env.FIRESTORE_EMULATOR_HOST) {
  process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
}

initializeApp({ projectId });
const db = getFirestore();

const now = Timestamp.now();

const sampleArticles = [
  {
    id: 'how-to-water-court',
    slug: 'how-to-water-clay-court',
    title: 'How To Water A Clay Court Correctly',
    excerpt: 'Simple routine that prevents dust and keeps bounce consistent.',
    body: [
      'Clay courts need even moisture from baseline to baseline.',
      'Water early morning and late afternoon to reduce evaporation.',
      'Focus on dry corners and high-traffic zones after play.'
    ].join('\n\n'),
    tags: ['maintenance', 'clay-court'],
    status: 'published',
    authorId: 'admin',
    createdAt: now,
    updatedAt: now,
    publishedAt: now,
    seo: {
      metaTitle: 'How To Water A Clay Court',
      metaDescription: 'Practical daily clay-court watering process.'
    }
  },
  {
    id: 'weekly-checklist',
    slug: 'weekly-court-maintenance-checklist',
    title: 'Weekly Court Maintenance Checklist',
    excerpt: 'A repeatable checklist to keep your court in top shape.',
    body: [
      'Inspect net height and center strap.',
      'Sweep lines and brush the full surface.',
      'Top up low spots and compact loose zones.'
    ].join('\n\n'),
    tags: ['checklist', 'operations'],
    status: 'draft',
    authorId: 'admin',
    createdAt: now,
    updatedAt: now,
    publishedAt: null,
    seo: {
      metaTitle: 'Weekly Tennis Court Maintenance Checklist',
      metaDescription: 'Weekly operational routine for reliable court quality.'
    }
  },
  {
    id: 'drainage-basics',
    slug: 'court-drainage-basics-after-rain',
    title: 'Court Drainage Basics After Rain',
    excerpt: 'Fast checks and actions after heavy rain.',
    body: [
      'Do not roll until standing water is gone.',
      'Remove puddles with sponge rollers, never push mud.',
      'Regrade channels if water keeps pooling in same spots.'
    ].join('\n\n'),
    tags: ['drainage', 'rain'],
    status: 'published',
    authorId: 'admin',
    createdAt: now,
    updatedAt: now,
    publishedAt: now,
    seo: {
      metaTitle: 'Clay Court Drainage Basics',
      metaDescription: 'Post-rain recovery workflow for clay courts.'
    }
  }
];

async function seed() {
  const batch = db.batch();

  for (const article of sampleArticles) {
    const ref = db.collection('articles').doc(article.id);
    batch.set(ref, article, { merge: true });
  }

  await batch.commit();

  console.log(
    `Seed complete: ${sampleArticles.length} articles written to project ${projectId} on ${process.env.FIRESTORE_EMULATOR_HOST}`
  );
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});

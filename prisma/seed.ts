import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {

  const demoPasswordHash = await bcrypt.hash('scholar-demo', 10);
  await prisma.user.upsert({
    where: { email: 'demo@scholar.dev' },
    update: {},
    create: { email: 'demo@scholar.dev', name: 'Demo User', reputation: 1, passwordHash: demoPasswordHash },
  });
  console.log('Demo login: demo@scholar.dev / scholar-demo');

  const authors = [
    { email: 'alex@scholar.dev', name: 'Alex Chen', reputation: 156 },
    { email: 'jamie@scholar.dev', name: 'Jamie W.', reputation: 89 },
    { email: 'priya@scholar.dev', name: 'Priya S.', reputation: 234 },
    { email: 'bella@scholar.dev', name: 'Bella T.', reputation: 67 },
    { email: 'ronen@scholar.dev', name: 'Ronen G.', reputation: 342 },
    { email: 'sophie@scholar.dev', name: 'Sophie L.', reputation: 45 },
    { email: 'maya@scholar.dev', name: 'Prof. Maya R.', reputation: 3840 },
    { email: 'kiran@scholar.dev', name: 'Kiran M.', reputation: 912 },
    { email: 'lena@scholar.dev', name: 'Dr. Lena K.', reputation: 5621 },
    { email: 'sam@scholar.dev', name: 'Sam T.', reputation: 1247 },
    { email: 'park@scholar.dev', name: 'Dr. Park J.', reputation: 4102 },
  ];
  const users: Record<string, { id: string }> = {};
  for (const a of authors) {
    users[a.name] = await prisma.user.upsert({
      where: { email: a.email },
      update: {},
      create: a,
    });
  }

  const questions = [
    {
      title: 'How do I solve for the general solution of a second-order linear ODE with constant coefficients?',
      body: "I'm stuck on solving equations of the form **ay'' + by' + cy = 0**. I understand the characteristic equation approach but I'm confused when the discriminant is zero.\n\n> What happens in the case of a repeated root?\n\nFor example:\n```\ny'' - 4y' + 4y = 0\n```\nMy characteristic equation gives r² - 4r + 4 = 0, so (r-2)² = 0 meaning r = 2 (repeated). The textbook says the general solution is y = (C₁ + C₂x)e²ˣ but I don't understand why we multiply by x.",
      tags: ['mathematics', 'calculus', 'differential-equations'],
      views: 234,
      author: 'Alex Chen',
      answered: true,
      votes: 42,
      answers: [
        {
          body: "When you get a **repeated root r**, the two solutions eʳˣ and xeʳˣ are linearly independent (Wronskian ≠ 0).\n\nThe intuition: **reduction of order** — assume y₂ = v(x)y₁ and substitute back. You'll always get v'' = 0 → v = C₁ + C₂x.\n\nSo for your example:\n```\ny = (C₁ + C₂x)e^(2x)\n```",
          author: 'Prof. Maya R.',
          accepted: true,
          votes: 28,
        },
        {
          body: 'You can verify linear independence using the **Wronskian**:\n\nW(e²ˣ, xe²ˣ) = e⁴ˣ ≠ 0\n\nThis confirms the two functions form a fundamental set of solutions.',
          author: 'Kiran M.',
          accepted: false,
          votes: 11,
        },
      ],
    },
    {
      title: 'Why does time dilation occur in special relativity? Intuitive explanation?',
      body: "I understand the math (Lorentz factor γ = 1/√(1-v²/c²)) but I can't build an intuition for *why* time slows down for moving objects.\n\n> Can someone explain in plain English why motion affects the passage of time?",
      tags: ['physics', 'special-relativity'],
      views: 891,
      author: 'Jamie W.',
      answered: true,
      votes: 38,
      answers: [
        {
          body: 'Think of it this way: **light always travels at c**, regardless of your frame.\n\nIn a light clock moving relative to you, the light travels a longer diagonal path. Since distance = c × time, more distance means more time.\n\n> Moving through space means moving less through time. The total 4D speed through spacetime is always c.',
          author: 'Dr. Lena K.',
          accepted: true,
          votes: 45,
        },
      ],
    },
    {
      title: 'Understanding Big-O complexity of nested loops — is it always O(n²)?',
      body: 'If I have two nested for loops over an array of size n, is the time complexity always O(n²)?\n\n```python\nfor i in range(n):\n    for j in range(i, n):\n        do_something()\n```\n\nThe inner loop doesn\'t always run n times so I thought maybe it\'s less than O(n²)?',
      tags: ['computer-science', 'algorithms', 'complexity'],
      views: 445,
      author: 'Priya S.',
      answered: true,
      votes: 19,
      answers: [
        {
          body: 'Total operations = Σᵢ(n-i) from i=0 to n-1 = **n(n+1)/2**.\n\nIn Big-O we drop constants: **O(n²/2) = O(n²)**.\n\nTighter bound than naive n² but asymptotically identical. This is the pattern in bubble sort and insertion sort.',
          author: 'Sam T.',
          accepted: true,
          votes: 22,
        },
      ],
    },
    {
      title: 'What is the mechanism of nucleophilic substitution (SN1 vs SN2)?',
      body: 'I keep confusing SN1 and SN2 mechanisms. Can someone explain:\n1. What determines which pathway is followed?\n2. Does stereochemistry differ?\n3. How does solvent affect the reaction?',
      tags: ['chemistry', 'organic-chemistry'],
      views: 178,
      author: 'Bella T.',
      answered: false,
      votes: 27,
      answers: [],
    },
    {
      title: 'How does CRISPR-Cas9 actually cut DNA? Explain the molecular mechanism.',
      body: 'I want to understand *how* the Cas9 protein actually cuts the double helix at the molecular level.\n\nWhat makes Cas9 specific to its target? What happens with a mismatch?',
      tags: ['biology', 'genetics', 'molecular-biology'],
      views: 672,
      author: 'Ronen G.',
      answered: true,
      votes: 31,
      answers: [
        {
          body: 'Step by step:\n\n1. **Guide RNA** forms a complex with Cas9 and scans DNA\n2. gRNA hybridizes via complementary base pairing\n3. A **PAM sequence** (NGG) is required for binding\n4. **HNH domain** cuts complementary strand, **RuvC** cuts the other\n5. Creates a **blunt-ended double-strand break**\n\nMismatches in the seed region abolish cutting.',
          author: 'Dr. Park J.',
          accepted: true,
          votes: 38,
        },
      ],
    },
    {
      title: "Shakespeare's use of iambic pentameter — when and why does he break it?",
      body: "I'm analyzing *Hamlet* and my professor mentioned Shakespeare deliberately breaks iambic pentameter at emotional turning points. Can someone give concrete examples and explain the literary effect?",
      tags: ['english', 'literature', 'shakespeare'],
      views: 89,
      author: 'Sophie L.',
      answered: false,
      votes: 14,
      answers: [],
    },
  ];

  for (const q of questions) {
    const question = await prisma.question.create({
      data: {
        title: q.title,
        body: q.body,
        tags: q.tags,
        views: q.views,
        answered: q.answered,
        authorId: users[q.author].id,
      },
    });

    for (let i = 0; i < q.votes; i++) {
      const voter = await prisma.user.upsert({
        where: { email: `seed-voter-${i}@scholar.dev` },
        update: {},
        create: { email: `seed-voter-${i}@scholar.dev`, name: `Reader ${i}`, reputation: 1 },
      });
      await prisma.questionVote.create({
        data: { value: 1, userId: voter.id, questionId: question.id },
      });
    }

    for (const a of q.answers) {
      const answer = await prisma.answer.create({
        data: {
          body: a.body,
          accepted: a.accepted,
          questionId: question.id,
          authorId: users[a.author].id,
        },
      });
      for (let i = 0; i < a.votes; i++) {
        const voter = await prisma.user.upsert({
          where: { email: `seed-avoter-${answer.id}-${i}@scholar.dev` },
          update: {},
          create: { email: `seed-avoter-${answer.id}-${i}@scholar.dev`, name: `Reader ${i}`, reputation: 1 },
        });
        await prisma.answerVote.create({
          data: { value: 1, userId: voter.id, answerId: answer.id },
        });
      }
    }
  }

  console.log(`Seeded ${questions.length} questions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function getOrCreateAuthor(email: string, name: string, reputation: number) {
  return prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name, reputation },
  });
}

async function main() {
  const authors = {
    'Nina P.': await getOrCreateAuthor('nina@scholar.dev', 'Nina P.', 178),
    'Tom R.': await getOrCreateAuthor('tomr@scholar.dev', 'Tom R.', 92),
    'Dev K.': await getOrCreateAuthor('devk@scholar.dev', 'Dev K.', 310),
    'Amara O.': await getOrCreateAuthor('amara@scholar.dev', 'Amara O.', 54),
    'Leo F.': await getOrCreateAuthor('leof@scholar.dev', 'Leo F.', 421),
    'Prof. Ilyas W.': await getOrCreateAuthor('ilyas@scholar.dev', 'Prof. Ilyas W.', 6210),
    'Dr. Chen H.': await getOrCreateAuthor('chenh@scholar.dev', 'Dr. Chen H.', 3355),
    'Rosa M.': await getOrCreateAuthor('rosam@scholar.dev', 'Rosa M.', 1890),
    'Prof. Kate B.': await getOrCreateAuthor('kateb@scholar.dev', 'Prof. Kate B.', 4470),
  };

  const questions = [
    {
      title: "What's the actual difference between Type I and Type II errors?",
      body: "I keep confusing these on stats exams.\n\n> Is a Type I error the same as a 'false positive'?\n\nAnd is there a memory trick for keeping them straight, or do I just need to memorize the table?",
      tags: ['statistics', 'mathematics'],
      views: 156,
      author: 'Nina P.',
      answered: true,
      votes: 22,
      answers: [
        {
          body: "Yes — **Type I = false positive** (you reject a true null hypothesis), **Type II = false negative** (you fail to reject a false null hypothesis).\n\nThe trick I use: Type I happens *too early* (you jump to a conclusion), Type II happens *too late* (you miss something that was really there).\n\n```\nH0 is actually true   H0 is actually false\nReject H0     Type I error (α)      Correct\nFail to reject Correct        Type II error (β)\n```",
          author: 'Prof. Kate B.',
          accepted: true,
          votes: 19,
        },
      ],
    },
    {
      title: 'Why did the Roman Empire split into Eastern and Western halves?',
      body: "My history teacher mentioned it was partly administrative and partly military, but I don't fully get why one empire couldn't just... stay one empire. What actually forced the split?",
      tags: ['history'],
      views: 203,
      author: 'Tom R.',
      answered: true,
      votes: 17,
      answers: [
        {
          body: "A few compounding reasons:\n\n1. **Sheer size** — by the 3rd century the empire stretched from Britain to Mesopotamia. Communication and troop movement across that distance, on foot/horseback, took *months*.\n2. **Diocletian's Tetrarchy (293 CE)** formally split administration between two co-emperors to react to threats faster on both fronts.\n3. **Economic divergence** — the East (Greek-speaking, centered on trade routes) stayed wealthy; the West increasingly struggled.\n\nBy 395 CE the split became permanent under Theodosius I. The Western half fell in 476 CE; the Eastern half survived another **thousand years** as the Byzantine Empire.",
          author: 'Prof. Ilyas W.',
          accepted: true,
          votes: 24,
        },
      ],
    },
    {
      title: 'What is cognitive dissonance and why does it feel so uncomfortable?',
      body: 'I read that cognitive dissonance is when you hold two conflicting beliefs, but I want to understand the *psychology* of why that specifically causes discomfort rather than just being neutral.',
      tags: ['psychology'],
      views: 340,
      author: 'Amara O.',
      answered: true,
      votes: 29,
      answers: [
        {
          body: "Festinger's original theory (1957) frames it as a drive state, similar to hunger — your mind treats inconsistency as a kind of *psychological threat* to your sense of being a rational, coherent person.\n\nThe discomfort is the signal pushing you to resolve it, usually by:\n- Changing one of the beliefs\n- Downplaying the importance of the conflict\n- Adding a new belief that bridges the gap (rationalizing)\n\n> Classic example: a smoker who knows smoking causes cancer often reduces dissonance by focusing on *\"my grandpa smoked and lived to 90\"* rather than quitting.",
          author: 'Dr. Chen H.',
          accepted: true,
          votes: 26,
        },
        {
          body: 'Worth adding: dissonance is *stronger* when the conflicting belief touches your identity. Being wrong about a trivia fact barely registers; being wrong about something tied to who you think you are (your politics, your competence) hits much harder.',
          author: 'Rosa M.',
          accepted: false,
          votes: 8,
        },
      ],
    },
    {
      title: "Why does inflation happen even when a government isn't printing more money?",
      body: "Everyone blames inflation on 'printing money' but I've read about supply-chain-driven inflation and demand-pull inflation that don't seem to involve the money supply directly. What's actually going on?",
      tags: ['economics'],
      views: 271,
      author: 'Dev K.',
      answered: false,
      votes: 15,
      answers: [],
    },
    {
      title: 'How does DNS actually resolve a domain name to an IP address?',
      body: "I get that DNS is like a phonebook for the internet, but what actually happens between typing `example.com` and my browser getting an IP? What are all the servers involved?",
      tags: ['computer-science', 'networking'],
      views: 412,
      author: 'Leo F.',
      answered: true,
      votes: 34,
      answers: [
        {
          body: "Roughly, in order:\n\n1. **Browser/OS cache check** — is this domain already resolved recently? If so, done.\n2. **Recursive resolver** (usually your ISP or 8.8.8.8/1.1.1.1) takes over if not cached.\n3. **Root nameserver** — tells the resolver which TLD server handles `.com`.\n4. **TLD nameserver** — tells the resolver which nameserver is authoritative for `example.com`.\n5. **Authoritative nameserver** — finally returns the actual IP address (an A or AAAA record).\n\nThe resolver caches the answer (respecting the record's TTL) so this whole chain doesn't repeat on every request.",
          author: 'Dr. Chen H.',
          accepted: true,
          votes: 31,
        },
      ],
    },
    {
      title: "What's the actual difference between mitosis and meiosis?",
      body: "I know mitosis makes 2 identical cells and meiosis makes 4 different ones, but I don't understand *why* meiosis needs two rounds of division while mitosis only needs one.",
      tags: ['biology', 'genetics'],
      views: 298,
      author: 'Nina P.',
      answered: true,
      votes: 21,
      answers: [
        {
          body: "The two rounds in meiosis exist specifically to **halve the chromosome number** while still separating homologous pairs:\n\n- **Meiosis I** separates *homologous chromosome pairs* (this is where genetic recombination/crossing-over happens — the source of genetic diversity).\n- **Meiosis II** then separates sister chromatids, similar to mitosis.\n\nMitosis only needs one division because it's just duplicating a cell — same chromosome number in, same number out (2n → 2n). Meiosis needs to go from 2n → n (diploid to haploid) for sexual reproduction to work, which structurally requires the extra step.",
          author: 'Prof. Kate B.',
          accepted: true,
          votes: 18,
        },
      ],
    },
    {
      title: 'What is the Ship of Theseus paradox actually trying to teach us?',
      body: 'I get the setup — if you replace every plank of a ship one by one, is it still the same ship — but what is this paradox actually *useful* for beyond being a fun thought experiment?',
      tags: ['philosophy'],
      views: 187,
      author: 'Amara O.',
      answered: false,
      votes: 12,
      answers: [],
    },
    {
      title: "How do we know how far away stars are if we can't measure the distance directly?",
      body: "We obviously can't run a tape measure to a star. What method do astronomers actually use, and how accurate is it for genuinely distant stars vs. nearby ones?",
      tags: ['astronomy', 'physics'],
      views: 356,
      author: 'Tom R.',
      answered: true,
      votes: 27,
      answers: [
        {
          body: "For **nearby stars** (within ~100,000 light-years), astronomers use **parallax**: measure the star's apparent position shift against distant background stars from two points in Earth's orbit (6 months apart), then use basic trigonometry — the wider the shift, the closer the star.\n\nFor stars too far for parallax to be measurable, they switch to **standard candles** — objects like Type Ia supernovae or Cepheid variable stars whose *actual* brightness is well known from their behavior, so comparing actual brightness to apparent brightness (which fades predictably with distance) gives distance.\n\n> Parallax is directly geometric and very accurate. Standard candles rely on calibration and get less certain the farther out you go.",
          author: 'Prof. Ilyas W.',
          accepted: true,
          votes: 25,
        },
      ],
    },
    {
      title: "What does it actually mean for a matrix to be 'singular'?",
      body: 'My linear algebra textbook says a singular matrix has no inverse and a determinant of 0, but what does that mean *geometrically*? I can compute it but I don\'t have intuition for it.',
      tags: ['linear-algebra', 'mathematics'],
      views: 245,
      author: 'Dev K.',
      answered: true,
      votes: 20,
      answers: [
        {
          body: "Geometrically: a matrix transforms space (stretches, rotates, shears it). A singular matrix **collapses a dimension** — it squashes 2D space onto a line, or 3D space onto a plane (or even a point).\n\nOnce a dimension is collapsed, information is destroyed — many different input points now map to the *same* output point. That's exactly why it's not invertible: there's no way to know which original point you came from, since the mapping isn't one-to-one anymore.\n\nDeterminant = 0 is the algebraic signal that this collapse happened — determinant measures how much a transformation scales area/volume, and a collapsed dimension means zero volume.",
          author: 'Dr. Chen H.',
          accepted: true,
          votes: 23,
        },
      ],
    },
    {
      title: 'Why does entropy always increase in an isolated system?',
      body: "The second law of thermodynamics says entropy always increases, but *why*? Is it a fundamental force pushing disorder, or something else entirely?",
      tags: ['thermodynamics', 'physics', 'chemistry'],
      views: 289,
      author: 'Leo F.',
      answered: true,
      votes: 25,
      answers: [
        {
          body: "It's not a force at all — it's **statistics**. Entropy increasing is just the overwhelmingly more *likely* outcome, not something being pushed.\n\nThink of a deck of cards: there's exactly 1 way to be perfectly ordered, but astronomically many ways to be shuffled. If you shuffle randomly, you'll essentially always land in a 'disordered' arrangement — not because disorder is being enforced, but because there are vastly more disordered states than ordered ones for the system to randomly land in.\n\n> A system doesn't 'want' more entropy. It's just far more likely to be found in a high-entropy state, the same way you're far more likely to draw a shuffled hand than a perfectly sorted one.",
          author: 'Prof. Kate B.',
          accepted: true,
          votes: 22,
        },
      ],
    },
  ];

  let created = 0;
  let skipped = 0;

  for (const q of questions) {
    const existing = await prisma.question.findFirst({ where: { title: q.title } });
    if (existing) {
      skipped++;
      continue;
    }

    const question = await prisma.question.create({
      data: {
        title: q.title,
        body: q.body,
        tags: q.tags,
        views: q.views,
        answered: q.answered,
        authorId: authors[q.author as keyof typeof authors].id,
      },
    });

    for (let i = 0; i < q.votes; i++) {
      const voter = await prisma.user.upsert({
        where: { email: `seed2-voter-${i}@scholar.dev` },
        update: {},
        create: { email: `seed2-voter-${i}@scholar.dev`, name: `Reader ${i}`, reputation: 1 },
      });
      await prisma.questionVote.create({ data: { value: 1, userId: voter.id, questionId: question.id } });
    }

    for (const a of q.answers) {
      const answer = await prisma.answer.create({
        data: { body: a.body, accepted: a.accepted, questionId: question.id, authorId: authors[a.author as keyof typeof authors].id },
      });
      for (let i = 0; i < a.votes; i++) {
        const voter = await prisma.user.upsert({
          where: { email: `seed2-avoter-${answer.id}-${i}@scholar.dev` },
          update: {},
          create: { email: `seed2-avoter-${answer.id}-${i}@scholar.dev`, name: `Reader ${i}`, reputation: 1 },
        });
        await prisma.answerVote.create({ data: { value: 1, userId: voter.id, answerId: answer.id } });
      }
    }

    created++;
  }

  console.log(`Added ${created} new question(s), skipped ${skipped} already present.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

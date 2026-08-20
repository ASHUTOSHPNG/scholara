import ScholarApp from "@/components/ScholarApp";
import { getQuestions } from "@/lib/questions";
import { auth } from "@/auth";

export default async function Home() {
  const [questions, session] = await Promise.all([getQuestions(), auth()]);
  const currentUser = session?.user ? { name: session.user.name } : null;
  return <ScholarApp initialQuestions={questions} currentUser={currentUser} />;
}

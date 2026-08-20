'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Modal from './Modal';
import QuestionDetailView from './QuestionDetailView';
import type { QuestionDetail } from '@/types/scholar';

export default function QuestionDetailModal({
  question,
  currentUser,
}: {
  question: QuestionDetail;
  currentUser: { name: string | null | undefined } | null;
}) {
  const router = useRouter();

  function close() {
    router.back();
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') router.back();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [router]);

  return (
    <Modal id="detailModal" open onClose={close} size="xl" icon="◈" title="Question & Answers">
      <QuestionDetailView initialQuestion={question} currentUser={currentUser} />
    </Modal>
  );
}

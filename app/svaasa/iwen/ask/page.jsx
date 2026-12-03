'use client';

import SvaasaFrame from '../../../../components/SvaasaFrame';

const prefix = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function IwenQuestionPage() {
  return <SvaasaFrame title="Ask a question — National I-WEN MSME Award 2026" file={`${prefix}/svaasa/iwen-question.html`} />;
}

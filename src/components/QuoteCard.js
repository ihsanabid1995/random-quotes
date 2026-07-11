import { Button } from '@/components/Button';
import { H3 } from '@/components/typography/H3';

export function QuoteCard({ quote, author, likeCount, onNext, onLike }) {
  return (
    <section className='bg-slate-50/50 rounded-md p-10 flex flex-col'>
      <H3 element='p'>{quote}</H3>
      <span className='text-md font-semibold text-slate-900 self-end'>
        - {author}
      </span>
      <span className='text-sm text-slate-600 mt-2'>Likes: {likeCount}</span>
      <div className='mt-6 flex flex-col gap-2'>
        <Button variant={'primary'} onClick={onNext}>Next Quote</Button>
        <Button variant={'secondary'} onClick={onLike}>Like</Button>
      </div>
    </section>
  );
}
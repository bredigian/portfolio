export function SectionTitle({
  index,
  children,
}: {
  index: string;
  children: string;
}) {
  return (
    <div className='reveal mb-12 flex items-baseline gap-4 md:mb-20'>
      <span className='font-mono text-xs text-accent'>{index}</span>
      <h2 className='text-4xl font-medium tracking-tighter md:text-6xl'>
        {children}
      </h2>
      <span className='h-px flex-1 bg-line' />
    </div>
  );
}

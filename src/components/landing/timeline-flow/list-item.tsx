import { cn } from '@/lib/utils';

interface ListItemProps {
  text: string;
  className?: string;
}

export function ListItem({ text, className }: ListItemProps) {
  return (
    <li className={cn('text-sm text-muted-foreground leading-relaxed py-1 pl-2', className)}>
      {text}
    </li>
  );
}
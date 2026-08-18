import { AlertTriangle, Inbox, RotateCw } from 'lucide-react';
import { cn } from '../utils/cn';

export function LoadingState({ rows = 3, className }: { rows?: number; className?: string }) {
  return (
    <div className={cn('grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3', className)} role="status" aria-live="polite">
      <span className="sr-only">Loading content…</span>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="animate-pulse rounded-md border border-border bg-bg-card p-6">
          <div className="mb-4 h-40 rounded bg-bg-secondary" />
          <div className="mb-2 h-4 w-3/4 rounded bg-bg-secondary" />
          <div className="h-4 w-1/2 rounded bg-bg-secondary" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-md border border-border bg-bg-card px-6 py-16 text-center">
      <Inbox className="h-10 w-10 text-text-muted" aria-hidden="true" />
      <p className="font-heading text-lg font-medium text-text-primary">{title}</p>
      <p className="max-w-md text-sm text-text-secondary">{description}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-md border border-border bg-bg-card px-6 py-16 text-center">
      <AlertTriangle className="h-10 w-10 text-accent" aria-hidden="true" />
      <p className="font-heading text-lg font-medium text-text-primary">This content is currently being updated.</p>
      <p className="max-w-md text-sm text-text-secondary">
        {message ?? 'Please try again in a moment, or contact us directly for assistance.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 inline-flex items-center gap-2 rounded-sm border border-border-strong px-4 py-2 text-sm font-heading uppercase tracking-wide text-text-primary transition-colors hover:border-accent hover:text-accent"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  );
}

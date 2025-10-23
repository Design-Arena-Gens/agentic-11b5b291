type LoadingIndicatorProps = {
  label?: string;
};

export const LoadingIndicator = ({ label = 'Thinking' }: LoadingIndicatorProps) => {
  return (
    <div className="flex items-center gap-2 text-secondary" role="status" aria-live="polite">
      <span className="inline-flex h-3 w-3 animate-ping rounded-full bg-primary" aria-hidden="true" />
      <span className="text-sm font-medium">{label}...</span>
    </div>
  );
};

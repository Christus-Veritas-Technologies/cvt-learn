type AuditProgressProps = {
  progress: number;
};

export function AuditProgress({ progress }: AuditProgressProps) {
  return (
    <div className="mb-10 space-y-3">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300 ease-in-out"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      <div className="flex justify-between text-[11px] uppercase tracking-[0.16em] text-text-dim">
        <span>Audit in progress</span>
        <span>{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
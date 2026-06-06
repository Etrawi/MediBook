export default function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-5 text-muted">
      <p className="mb-0">{message}</p>
    </div>
  );
}

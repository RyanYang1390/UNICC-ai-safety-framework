import StatusBadge from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <StatusBadge status="draft" />
      <StatusBadge status="pending-review" />
      <StatusBadge status="approved" />
      <StatusBadge status="rejected" />
      <StatusBadge status="in-testing" />
      <StatusBadge status="deployed" />
    </div>
  );
}

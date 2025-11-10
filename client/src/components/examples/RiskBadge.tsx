import RiskBadge from '../RiskBadge';

export default function RiskBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <RiskBadge riskLevel="unacceptable" />
      <RiskBadge riskLevel="high-risk" />
      <RiskBadge riskLevel="limited-risk" />
      <RiskBadge riskLevel="minimal-risk" />
    </div>
  );
}

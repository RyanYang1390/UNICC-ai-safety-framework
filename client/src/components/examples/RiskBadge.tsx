import RiskBadge from '../RiskBadge';

export default function RiskBadgeExample() {
  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-wrap gap-2">
        <RiskBadge riskTier="tier-1" />
        <RiskBadge riskTier="tier-2" />
        <RiskBadge riskTier="tier-3" />
        <RiskBadge riskTier="tier-4" />
      </div>
      <div className="flex flex-wrap gap-2">
        <RiskBadge riskTier="tier-1" showLabel={false} />
        <RiskBadge riskTier="tier-2" showLabel={false} />
        <RiskBadge riskTier="tier-3" showLabel={false} />
        <RiskBadge riskTier="tier-4" showLabel={false} />
      </div>
    </div>
  );
}

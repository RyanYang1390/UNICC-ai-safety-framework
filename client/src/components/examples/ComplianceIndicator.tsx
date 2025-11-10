import ComplianceIndicator from '../ComplianceIndicator';

export default function ComplianceIndicatorExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <ComplianceIndicator status="pass" />
      <ComplianceIndicator status="review" />
      <ComplianceIndicator status="fail" />
    </div>
  );
}

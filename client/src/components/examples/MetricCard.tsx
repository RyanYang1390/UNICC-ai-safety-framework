import MetricCard from '../MetricCard';
import { BarChart3, AlertCircle, CheckCircle, FileText } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 p-4">
      <MetricCard
        title="Total Systems"
        value={42}
        icon={BarChart3}
        description="AI systems registered"
        trend={{ value: 12, isPositive: true }}
      />
      <MetricCard
        title="Pending Review"
        value={8}
        icon={FileText}
        description="Awaiting ASRB approval"
      />
      <MetricCard
        title="High Risk Systems"
        value={15}
        icon={AlertCircle}
        description="Requiring enhanced oversight"
        trend={{ value: 5, isPositive: false }}
      />
      <MetricCard
        title="Compliance Rate"
        value="94%"
        icon={CheckCircle}
        description="Meeting ISO 42001 standards"
        trend={{ value: 3, isPositive: true }}
      />
    </div>
  );
}

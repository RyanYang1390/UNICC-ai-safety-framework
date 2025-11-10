import SystemCard from '../SystemCard';

export default function SystemCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 p-4">
      <SystemCard
        id="1"
        name="Refugee Aid Distribution AI"
        description="Machine learning system for optimizing humanitarian aid distribution in refugee camps based on demographic and needs assessment data."
        agencyName="UNHCR"
        status="pending-review"
        riskLevel="high-risk"
        owner="Maria Santos"
        updatedAt="2 hours ago"
        onView={() => console.log('View clicked')}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
      />
      <SystemCard
        id="2"
        name="Climate Impact Predictor"
        description="Predictive analytics tool for modeling climate change impacts on vulnerable regions."
        agencyName="UNEP"
        status="approved"
        riskLevel="limited-risk"
        owner="Dr. Chen Wei"
        updatedAt="1 day ago"
        onView={() => console.log('View clicked')}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
      />
      <SystemCard
        id="3"
        name="Document Translation Bot"
        description="Internal NLP system for translating administrative documents between UN official languages."
        agencyName="UNICC"
        status="deployed"
        riskLevel="minimal-risk"
        owner="Ahmed Hassan"
        updatedAt="3 days ago"
        onView={() => console.log('View clicked')}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
      />
    </div>
  );
}

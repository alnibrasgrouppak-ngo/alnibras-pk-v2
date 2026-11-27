import SectionWiseSiteMap from "@/components/SectionWiseSiteMap";
import { executionPlanData } from "@/data/executionPlanData";

export default function InternalExecutionPlanPage() {
  return (
    <div className="min-h-screen w-full bg-primary-dark swiss-grid-bg pt-6 pb-20">
      <SectionWiseSiteMap
        data={executionPlanData}
        inspectorHint="Click any node above to inspect its execution plan data"
        allTabLabel="Full Execution Plan"
        tablistLabel="Execution plan view mode"
      />
    </div>
  );
}

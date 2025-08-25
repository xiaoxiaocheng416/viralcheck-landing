import { TabsContent } from '@/components/ui/tabs';
import { AnalysisContent } from './analysis-content';
import { ResultsContent } from './results-content';
import { UploadContent } from './upload-content';

export function StepContent() {
  return (
    <>
      <TabsContent value="step1" className="mt-0">
        <UploadContent />
      </TabsContent>
      <TabsContent value="step2" className="mt-0">
        <AnalysisContent />
      </TabsContent>
      <TabsContent value="step3" className="mt-0">
        <ResultsContent />
      </TabsContent>
    </>
  );
}
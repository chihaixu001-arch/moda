import React, { useState } from 'react';
import { FashionOSLayout } from './layout/FashionOSLayout';
import { CollectionHome } from './library/collection/CollectionHome';
import { DesignStudio } from './library/design/DesignStudio';
import { TryOnStudio } from './library/try-on/TryOnStudio';
import { FashionAssistant } from './components/assistant/FashionAssistant';
import { HomePage } from './pages/HomePage';
import { PipelineDashboard } from '../../../src/components/PipelineDashboard';
import { DatasetExplorer } from '../../../src/components/DatasetExplorer';
import { ErrorBoundary } from '../../../src/components/ErrorBoundary';

import { TrendExplorer } from './library/collection/TrendExplorer';

export const OSShell: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedBrand, setSelectedBrand] = useState<any>(null);

  return (
    <FashionOSLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'home' && <HomePage onTryOn={() => setActiveTab('try-on')} />}
      {activeTab === 'try-on' && (
        <ErrorBoundary>
          <TryOnStudio />
        </ErrorBoundary>
      )}
      {activeTab === 'design' && <DesignStudio brand={selectedBrand} />}
      {activeTab === 'collection' && <CollectionHome />}
      {activeTab === 'trends' && <TrendExplorer />}
      {activeTab === 'clusters' && <CollectionHome />}
      {activeTab === 'dataset' && <DatasetExplorer />}
      {activeTab === 'pipeline' && <PipelineDashboard />}
      
      {/* Portals or additional tabs could go here */}
      
      {/* Assistant is handled via Sidebar/RightPanel in the layout, 
          but for simplicity in this turn, I'll update the Layout's right panel to use the actual Assistant component.
      */}
    </FashionOSLayout>
  );
};

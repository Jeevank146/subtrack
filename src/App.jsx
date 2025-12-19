import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { SubscriptionList } from './components/SubscriptionList';
import { AddSubscriptionModal } from './components/AddSubscriptionModal';
import { AuthLayout } from './components/AuthLayout';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <AuthLayout>
      <Layout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddClick={() => setIsModalOpen(true)}
      >
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'list' && <SubscriptionList />}
      </Layout>

      <AddSubscriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </AuthLayout>
  );
}

export default App;

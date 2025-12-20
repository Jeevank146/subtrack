import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { SubscriptionList } from './components/SubscriptionList';
import { Expenses } from './components/Expenses';
import { AddSubscriptionModal } from './components/AddSubscriptionModal';
import { AddExpenseModal } from './components/AddExpenseModal';
import { AuthLayout } from './components/AuthLayout';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  const handleAddClick = () => {
    if (activeTab === 'expenses') {
      setIsExpenseModalOpen(true);
    } else {
      setIsSubModalOpen(true);
    }
  };

  return (
    <AuthLayout>
      <Layout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddClick={handleAddClick}
      >
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'list' && <SubscriptionList />}
        {activeTab === 'expenses' && <Expenses />}
      </Layout>

      <AddSubscriptionModal
        isOpen={isSubModalOpen}
        onClose={() => setIsSubModalOpen(false)}
      />
      <AddExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
      />
    </AuthLayout>
  );
}

export default App;

'use client';

import AppLayout from '@/components/AppLayout';
import { useTransactions } from '@/hooks/useTransactions';
import FilterPills from '@/components/transactions/FilterPills';
import ActivityList from '@/components/transactions/ActivityList';
import DetailDrawer from '@/components/transactions/DetailDrawer';

export default function TransactionsPage() {
  const {
    user,
    authLoading,
    loading,
    filter,
    setFilter,
    selected,
    setSelected,
    filtered,
    groups,
  } = useTransactions();

  if (authLoading || !user) return null;

  return (
    <AppLayout>
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-[#0D1421]">Transactions</h1>
          <p className="text-gray-500 text-sm mt-1">All your transfers and top-ups</p>
        </div>

        <FilterPills filter={filter} onChange={setFilter} />

        {loading ? (
          <div className="bg-white border border-[#E8EBF0] rounded-2xl p-10 text-center text-gray-400 text-sm">
            Loading…
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-[#E8EBF0] rounded-2xl p-12 text-center">
            <p className="text-gray-400 text-sm">No activity yet.</p>
          </div>
        ) : (
          <ActivityList groups={groups} onSelectItem={setSelected} />
        )}
      </main>

      {selected && (
        <DetailDrawer item={selected} onClose={() => setSelected(null)} />
      )}
    </AppLayout>
  );
}

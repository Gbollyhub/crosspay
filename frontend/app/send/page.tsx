'use client';

import AppLayout from '@/components/AppLayout';
import { useSend } from '@/hooks/useSend';
import StepIndicator from '@/components/send/StepIndicator';
import RecipientList from '@/components/send/RecipientList';
import AddRecipientModal from '@/components/send/AddRecipientModal';
import AmountStep from '@/components/send/AmountStep';
import ConfirmStep from '@/components/send/ConfirmStep';
import SendSuccess from '@/components/send/SendSuccess';
import { Plus } from 'lucide-react';

export default function SendPage() {
  const {
    user,
    authLoading,
    step,
    setStep,
    recipients,
    selectedRecipient,
    sourceWallet,
    amount,
    setAmount,
    quote,
    quoteLoading,
    sending,
    txRef,
    showAddRecipient,
    setShowAddRecipient,
    selectRecipient,
    fetchQuote,
    handleSend,
    addRecipient,
    resetSend,
    router,
  } = useSend();

  if (authLoading || !user) return null;

  return (
    <AppLayout>
      <main className="max-w-lg mx-auto px-4 py-8">

        <StepIndicator currentStep={step} />

        {/* Step 1: Select Recipient */}
        {step === 'recipient' && (
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl font-semibold text-[#0D1421]">Who are you sending to?</h1>
              <p className="text-gray-500 text-sm mt-1">Select a saved recipient or add a new one</p>
            </div>

            <button
              onClick={() => setShowAddRecipient(true)}
              className="w-full flex items-center gap-3 border-2 border-dashed border-[#A7F3D0] rounded-2xl p-4 text-[#0067F5] hover:bg-[#EEF1F8] transition-colors"
            >
              <Plus size={18} />
              <span className="text-sm font-medium">Add new recipient</span>
            </button>

            <RecipientList recipients={recipients} onSelect={selectRecipient} />

            {showAddRecipient && (
              <AddRecipientModal
                onClose={() => setShowAddRecipient(false)}
                onSave={addRecipient}
              />
            )}
          </div>
        )}

        {/* Step 2: Amount */}
        {step === 'amount' && selectedRecipient && (
          <AmountStep
            selectedRecipient={selectedRecipient}
            sourceWallet={sourceWallet}
            amount={amount}
            onAmountChange={(val) => { setAmount(val); fetchQuote(val); }}
            quote={quote}
            quoteLoading={quoteLoading}
            onBack={() => setStep('recipient')}
            onContinue={() => setStep('confirm')}
          />
        )}

        {/* Step 3: Confirm */}
        {step === 'confirm' && selectedRecipient && quote && sourceWallet && (
          <ConfirmStep
            selectedRecipient={selectedRecipient}
            sourceWallet={sourceWallet}
            amount={amount}
            quote={quote}
            sending={sending}
            onBack={() => setStep('amount')}
            onSend={handleSend}
          />
        )}

        {/* Success */}
        {step === 'success' && (
          <SendSuccess
            recipientName={selectedRecipient?.firstName ?? ''}
            txRef={txRef}
            onSendAnother={resetSend}
            onViewTransactions={() => router.push('/transactions')}
          />
        )}
      </main>
    </AppLayout>
  );
}

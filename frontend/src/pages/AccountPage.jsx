import React, { useEffect, useState } from "react";
import "../styles/index.css";
import useAppStore from "../store/useAppStore";
import Card from "../components/Card";
import PortfolioStats from "../components/PortfolioStats";
import RecentTransactions from "../components/Transactions";

export default function AccountPage() {
  const {
    balance,
    fetchBalance,
    fetchTransactions,
    fetchInvestmentAccount,
    withdrawFunds,
    investmentAccount
  } = useAppStore();

  const [withdrawForm, setWithdrawForm] = useState({
    amount: "",
    iban: "",
    bic: ""
  });

  useEffect(() => {
    fetchBalance().catch(console.error);
    fetchTransactions().catch(console.error);
    fetchInvestmentAccount().catch(console.error);
  }, []);

  const handleWithdrawChange = (e) => {
    setWithdrawForm({
      ...withdrawForm,
      [e.target.name]: e.target.value
    });
  };

  const handleWithdrawSubmit = async (e) => {
    e.preventDefault();
    await withdrawFunds(
      parseFloat(withdrawForm.amount),
      withdrawForm.iban,
      withdrawForm.bic
    );
    setWithdrawForm({
      amount: "",
      iban: "",
      bic: ""
    });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Account Management</h1>

      <section>
        <PortfolioStats />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Withdraw Funds
          </h2>
          <form onSubmit={handleWithdrawSubmit} className="space-y-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
                Amount ($)
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={withdrawForm.amount}
                onChange={handleWithdrawChange}
                step="0.01"
                min="0.01"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              />
            </div>
            <div>
              <label htmlFor="iban" className="block text-sm font-medium text-gray-700">
                IBAN
              </label>
              <input
                type="text"
                id="iban"
                name="iban"
                value={withdrawForm.iban}
                onChange={handleWithdrawChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              />
            </div>
            <div>
              <label htmlFor="bic" className="block text-sm font-medium text-gray-700">
                BIC / SWIFT
              </label>
              <input
                type="text"
                id="bic"
                name="bic"
                value={withdrawForm.bic}
                onChange={handleWithdrawChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-900 py-2 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              disabled={!withdrawForm.amount || !withdrawForm.iban || !withdrawForm.bic}
            >
              Withdraw
            </button>
          </form>
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Investment Account Details
          </h2>
          {investmentAccount ? (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">To add funds to your investment account:</p>
                <div className="mt-2 space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Bank:</span>
                    <span>{investmentAccount.bank_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">IBAN:</span>
                    <span className="font-mono">{investmentAccount.iban}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">BIC:</span>
                    <span className="font-mono">{investmentAccount.bic}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Reference:</span>
                    <span className="font-mono">{investmentAccount.reference || "18052025"}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic">
                Please include the reference number with your transfer to ensure proper crediting to your account.
              </p>
            </div>
          ) : (
            <p className="text-gray-500">Loading account information...</p>
          )}
        </Card>
      </div>

      <section>
        <RecentTransactions count={10} />
      </section>
    </div>
  );
}

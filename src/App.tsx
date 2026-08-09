/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthModal } from './components/auth/AuthModal';
import { CustomerPortal } from './components/customer/CustomerPortal';
import { AdminPortal } from './components/admin/AdminPortal';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AutoUpdateHandler } from './components/common/AutoUpdateHandler';

function MainAppRouter() {
  const { currentUser, authLoading } = useApp();

  if (authLoading) {
    return (
      <div className="min-h-screen w-full bg-[#0b141a] flex flex-col items-center justify-center p-4">
        <div className="w-10 h-10 border-4 border-[#00E676] border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-xs text-slate-400 font-semibold animate-pulse">Memuat Sesi Pengguna...</p>
      </div>
    );
  }

  if (currentUser && currentUser.isBanned) {
    return (
      <div className="min-h-screen w-full bg-[#0b141a] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-red-950/20 border border-red-500/30 p-6 rounded-2xl text-center space-y-4">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
            <span className="text-4xl">🚫</span>
          </div>
          <h2 className="text-xl font-black text-red-400">AKUN ANDA DIBLOKIR</h2>
          <p className="text-sm text-red-200/80 leading-relaxed">
            Akses ke Entong Store telah dibatasi karena pelanggaran terhadap kebijakan layanan atau tindakan spam order secara berulang.
          </p>
          <p className="text-xs text-slate-400">
            Jika ini adalah sebuah kesalahan, hubungi Admin melalui WhatsApp.
          </p>
          <a
            href="https://www.sientong.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-sm font-bold mt-4"
          >
            Hubungi Admin
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[100dvh] max-h-[100dvh] w-full max-w-full overflow-hidden bg-[#0b141a] text-slate-100 font-sans relative">
      {!currentUser ? (
        <AuthModal />
      ) : currentUser.role === 'CUSTOMER' ? (
        <CustomerPortal />
      ) : (
        <AdminPortal />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AutoUpdateHandler />
      <AppProvider>
        <MainAppRouter />
      </AppProvider>
    </ErrorBoundary>
  );
}

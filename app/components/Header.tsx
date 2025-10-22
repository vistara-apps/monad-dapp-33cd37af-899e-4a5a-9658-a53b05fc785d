'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { ChartBarIcon, BellIcon } from '@heroicons/react/24/outline';

export default function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ChartBarIcon className="h-8 w-8 text-purple-500" />
            <div>
              <h1 className="text-xl font-bold text-white">CryptoTrend Beacon</h1>
              <p className="text-sm text-gray-400">Real-time trend detection</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <BellIcon className="h-6 w-6" />
            </button>

            {!isConnected ? (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="bg-gray-800 px-4 py-2 rounded-lg">
                  <p className="text-sm text-gray-400">Connected</p>
                  <p className="text-sm font-mono text-white">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-gray-800 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

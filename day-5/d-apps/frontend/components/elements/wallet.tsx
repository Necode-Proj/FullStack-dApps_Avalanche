interface WalletStatusProps {
  address: string | undefined;
  chainId: number;
  onDisconnect: () => void;
}

export function WalletStatus({ address, chainId, onDisconnect }: WalletStatusProps) {
  return (
    <div className="space-y-4">
      <button
        onClick={onDisconnect}
        className="w-full px-4 py-3 bg-red-900/40 border border-red-500/50 text-white rounded-md cursor-pointer hover:bg-red-800 transition-colors"
      >
        Disconnect Wallet
      </button>

      <div className="bg-black/30 border border-white/15 rounded-lg p-4 flex-col gap-3 space-y-2 text-left">
        <div className="flex justify-between items-center text-[0.9rem] text-[#e0e0e0]">
          <strong className="text-[#94a3b8] font-medium">Status:</strong>
          <span className="font-mono text-green-400">Connected</span>
        </div>
        <div className="flex justify-between items-center text-[0.9rem] text-[#e0e0e0]">
          <strong className="text-[#94a3b8] font-medium">Network ID:</strong>
          <span className="font-mono text-white">{chainId}</span>
        </div>
        <div className="flex justify-between items-center text-[0.9rem] text-[#e0e0e0]">
          <strong className="text-[#94a3b8] font-medium">Address:</strong>
          <span className="font-mono text-white text-[10px] truncate max-w-37.5" title={address}>
            {address}
          </span>
        </div>
      </div>
    </div>
  );
}
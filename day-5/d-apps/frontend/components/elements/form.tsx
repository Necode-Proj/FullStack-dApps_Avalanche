interface ContractInteractionProps {
  value: any;
  isReading: boolean;
  isWriting: boolean;
  inputValue: string;
  setInputValue: (val: string) => void;
  onRefresh: () => void;
  onUpdate: () => void;
}

export function ContractInteraction({
  value,
  isReading,
  isWriting,
  inputValue,
  setInputValue,
  onRefresh,
  onUpdate
}: ContractInteractionProps) {
  return (
    <div className="mt-6 pt-6 border-t border-white/10 space-y-4 text-left">
      <div>
        <p className="text-sm text-gray-400 mb-1">Contract Stored Value:</p>
        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold">
            {isReading ? "..." : value?.toString() || "0"}
          </span>
          <button
            onClick={onRefresh}
            className="relative text-xs text-blue-400 cursor-pointer group pb-1"
          >
            Refresh
            <span className="absolute left-0 bottom-1 w-0 h-px bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-gray-400">Update Value</p>
        <input
          type="number"
          placeholder="New value..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full p-3 rounded bg-black/50 border border-white/20 text-white focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={onUpdate}
          disabled={isWriting || !inputValue}
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 text-white font-bold rounded-md transition-all"
        >
          {isWriting ? "Confirming..." : "Update on Blockchain"}
        </button>
      </div>
    </div>
  );
}
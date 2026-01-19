interface ContainerProps {
  children: React.ReactNode;
  name: string;
  nim: string;
}

export function Container({ children, name, nim }: ContainerProps) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black p-4">
      <div className="bg-white/10 p-6 min-w-112.5 rounded-[15px] backdrop-blur-[10px] border border-white/10 text-center text-white shadow-2xl">
        <h1 className="text-4xl font-bold bg-linear-to-r from-blue-900 via-blue-500 to-blue-400 bg-clip-text text-transparent mb-2">
          Avalanche dApps
        </h1>
        
        {children}

        <p className="text-[10px] text-gray-500 mt-6 uppercase tracking-widest">
          {name} • {nim}
        </p>
      </div>
    </main>
  );
}
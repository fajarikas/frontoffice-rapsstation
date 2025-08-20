// provider/loading-provider.tsx
"use client";

import React, { createContext, useState, useContext, ReactNode } from "react";

// 1. Definisikan tipe untuk context
interface LoadingContextType {
  isSplashing: boolean;
  setIsSplashing: React.Dispatch<React.SetStateAction<boolean>>;
  // Anda bisa tambahkan state loading lain di sini jika perlu
}

// 2. Buat Context dengan nilai default
const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

// 3. Buat Provider
export function LoadingProvider({ children }: { children: ReactNode }) {
  const [isSplashing, setIsSplashing] = useState(true);
  return (
    <LoadingContext.Provider value={{ isSplashing, setIsSplashing }}>
      {children}
    </LoadingContext.Provider>
  );
}

// 4. Buat custom hook untuk kemudahan penggunaan
export function useSplashScreen() {
  const context = useContext(LoadingContext);
  if (context === undefined) {
    throw new Error("useSplashScreen must be used within a LoadingProvider");
  }
  return context;
}

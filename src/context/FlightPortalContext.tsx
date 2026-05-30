"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { FareDetails } from "@/types/fare";
import type { SearchCriteria } from "@/lib/search-params";

const STORAGE_FLIGHT = "shiv:selected";
const STORAGE_CRITERIA = "shiv:criteria";
const STORAGE_SOURCE = "shiv:api-source";

type FlightPortalState = {
  selectedFlight: FareDetails | null;
  searchCriteria: SearchCriteria | null;
  apiCallSource: string;
  setSelection: (
    flight: FareDetails,
    criteria: SearchCriteria,
    apiCallSource: string
  ) => void;
  clearSelection: () => void;
  hydrateFromStorage: () => void;
};

const FlightPortalContext = createContext<FlightPortalState | null>(null);

export function FlightPortalProvider({
  children,
  defaultApiCallSource,
}: {
  children: React.ReactNode;
  defaultApiCallSource: string;
}) {
  const [selectedFlight, setSelectedFlight] = useState<FareDetails | null>(null);
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(
    null
  );
  const [apiCallSource, setApiCallSource] = useState(defaultApiCallSource);

  const setSelection = useCallback(
    (flight: FareDetails, criteria: SearchCriteria, source: string) => {
      setSelectedFlight(flight);
      setSearchCriteria(criteria);
      setApiCallSource(source);
      try {
        sessionStorage.setItem(STORAGE_FLIGHT, JSON.stringify(flight));
        sessionStorage.setItem(STORAGE_CRITERIA, JSON.stringify(criteria));
        sessionStorage.setItem(STORAGE_SOURCE, source);
      } catch {
        /* ignore */
      }
    },
    []
  );

  const clearSelection = useCallback(() => {
    setSelectedFlight(null);
    setSearchCriteria(null);
    try {
      sessionStorage.removeItem(STORAGE_FLIGHT);
      sessionStorage.removeItem(STORAGE_CRITERIA);
      sessionStorage.removeItem(STORAGE_SOURCE);
    } catch {
      /* ignore */
    }
  }, []);

  const hydrateFromStorage = useCallback(() => {
    try {
      const f = sessionStorage.getItem(STORAGE_FLIGHT);
      const c = sessionStorage.getItem(STORAGE_CRITERIA);
      const s = sessionStorage.getItem(STORAGE_SOURCE);
      if (f) setSelectedFlight(JSON.parse(f) as FareDetails);
      if (c) setSearchCriteria(JSON.parse(c) as SearchCriteria);
      if (s) setApiCallSource(s);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({
      selectedFlight,
      searchCriteria,
      apiCallSource,
      setSelection,
      clearSelection,
      hydrateFromStorage,
    }),
    [
      selectedFlight,
      searchCriteria,
      apiCallSource,
      setSelection,
      clearSelection,
      hydrateFromStorage,
    ]
  );

  return (
    <FlightPortalContext.Provider value={value}>
      {children}
    </FlightPortalContext.Provider>
  );
}

export function useFlightPortal() {
  const ctx = useContext(FlightPortalContext);
  if (!ctx) {
    throw new Error("useFlightPortal must be used within FlightPortalProvider");
  }
  return ctx;
}


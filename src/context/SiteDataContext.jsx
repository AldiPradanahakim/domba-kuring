import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { supabaseConfig } from "../lib/supabaseConfig.js";
import {
  FALLBACK_DATA,
  FALLBACK_SETTINGS,
  fetchSiteData,
} from "../data/dataService.js";
import { CALCULATOR_ITEMS, SITE_OPEN_HOURS } from "../data/wisataData.js";
import { DEFAULT_CONTENT, getCalculatorCopy } from "../data/siteContent.js";

const SiteDataContext = createContext(null);

const buildCalculatorItems = (facilities, content) => {
  const byKey = new Map(
    facilities
      .filter((item) => item.calculatorKey && item.price != null)
      .map((item) => [item.calculatorKey, item])
  );
  const copy = getCalculatorCopy(content);
  return CALCULATOR_ITEMS.map((item) => {
    const remote = byKey.get(item.key);
    const text = copy[item.key] ?? item;
    return {
      ...item,
      label: text.label,
      unit: text.unit,
      price: remote ? remote.price : item.price,
    };
  });
};

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(FALLBACK_DATA);
  const [loading, setLoading] = useState(supabaseConfig.isConfigured);
  const [source, setSource] = useState(
    supabaseConfig.isConfigured ? "loading" : "fallback"
  );

  useEffect(() => {
    if (!supabaseConfig.isConfigured) {
      setData(FALLBACK_DATA);
      setSource("fallback");
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    setLoading(true);

    import("../lib/supabase.js")
      .then(({ supabase }) => fetchSiteData(supabase))
      .catch(() => FALLBACK_DATA)
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setSource(result === FALLBACK_DATA ? "fallback" : "supabase");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => {
    const settings = data.settings ?? FALLBACK_SETTINGS;
    const content = data.content ?? DEFAULT_CONTENT;
    const hasOpenHoursDetail = /camping/i.test(settings.openHours ?? "");
    const openHoursParts = hasOpenHoursDetail
      ? null
      : {
          main: settings.openHours || SITE_OPEN_HOURS,
          note: "",
        };

    return {
      data,
      settings,
      content,
      facilities: data.facilities ?? FALLBACK_DATA.facilities,
      stories: data.stories ?? FALLBACK_DATA.stories,
      packages: data.packages ?? FALLBACK_DATA.packages,
      calculatorItems: buildCalculatorItems(
        data.facilities ?? FALLBACK_DATA.facilities,
        content
      ),
      openHoursParts,
      loading,
      source,
      isFallback: source !== "supabase",
    };
  }, [data, loading, source]);

  return (
    <SiteDataContext.Provider value={value}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const context = useContext(SiteDataContext);
  if (!context) {
    throw new Error("useSiteData harus dipakai di dalam SiteDataProvider");
  }
  return context;
}

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./index";
import { fetchSettings } from "../slices/settings/settingsSlice";
import { assetUrl } from "../network/apiClient";

export function useSettings() {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((s) => s.settings);

  useEffect(() => {
    if (!data) dispatch(fetchSettings());
  }, [dispatch, data]);

  useEffect(() => {
    if (!data) return;
    document.title = data.siteName || "MediBook";
    if (data.faviconUrl) {
      let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = assetUrl(data.faviconUrl);
    }
    const metaDesc = document.querySelector<HTMLMetaElement>("meta[name='description']");
    if (metaDesc && data.description) metaDesc.content = data.description;
  }, [data]);

  return { settings: data, loading };
}

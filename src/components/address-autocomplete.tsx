"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { UseFormRegisterReturn, UseFormSetValue } from "react-hook-form";
import { Input } from "@/components/form-fields";
import type { LeadFormInput } from "@/lib/lead-schema";

type AddressSuggestion = {
  address: string;
  postcode: string;
  city: string;
  label: string;
};

type LookupState = {
  query: string;
  suggestions: AddressSuggestion[];
  isLoading: boolean;
  hasError: boolean;
};

type AddressAutocompleteProps = {
  label: string;
  hint: string;
  error?: string;
  value: string;
  registration: UseFormRegisterReturn<"address">;
  setValue: UseFormSetValue<LeadFormInput>;
};

export function AddressAutocomplete({
  label,
  hint,
  error,
  value,
  registration,
  setValue,
}: AddressAutocompleteProps) {
  const locale = useLocale();
  const t = useTranslations("leadForm.addressSuggestions");
  const [lookup, setLookup] = useState<LookupState>({
    query: "",
    suggestions: [],
    isLoading: false,
    hasError: false,
  });
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);
  const selectedAddress = useRef<string | null>(null);
  const query = value.trim();
  const suggestions =
    query.length >= 3 && lookup.query === query ? lookup.suggestions : [];
  const isLoading =
    query.length >= 3 && lookup.query === query && lookup.isLoading;
  const hasError =
    query.length >= 3 && lookup.query === query && lookup.hasError;

  useEffect(() => {
    if (selectedAddress.current === query) {
      selectedAddress.current = null;
      return;
    }

    if (query.length < 3) return;

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setLookup({ query, suggestions: [], isLoading: true, hasError: false });

      try {
        const params = new URLSearchParams({ q: query, locale });
        const response = await fetch(
          `/api/address-suggestions?${params.toString()}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Address search failed.");

        const result = (await response.json()) as {
          suggestions?: AddressSuggestion[];
        };
        setLookup({
          query,
          suggestions: result.suggestions ?? [],
          isLoading: false,
          hasError: false,
        });
        setActiveIndex(-1);
        setIsOpen(true);
      } catch {
        if (!controller.signal.aborted) {
          setLookup({
            query,
            suggestions: [],
            isLoading: false,
            hasError: true,
          });
          setIsOpen(true);
        }
      }
    }, 350);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [locale, value]);

  function chooseSuggestion(suggestion: AddressSuggestion) {
    selectedAddress.current = suggestion.address.trim();
    setLookup({
      query: suggestion.address.trim(),
      suggestions: [],
      isLoading: false,
      hasError: false,
    });
    setValue("address", suggestion.address, {
      shouldDirty: true,
      shouldValidate: false,
    });
    if (suggestion.postcode) {
      setValue("postcode", suggestion.postcode, {
        shouldDirty: true,
        shouldValidate: false,
      });
    }
    if (suggestion.city) {
      setValue("city", suggestion.city, {
        shouldDirty: true,
        shouldValidate: false,
      });
    }
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && suggestions.length > 0) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp" && suggestions.length > 0) {
      event.preventDefault();
      setActiveIndex((index) =>
        index <= 0 ? suggestions.length - 1 : index - 1,
      );
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      chooseSuggestion(suggestions[activeIndex]);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  const listboxId = "property-address-suggestions";

  return (
    <div className="relative">
      <Input
        {...registration}
        label={label}
        hint={hint}
        error={error}
        autoComplete="street-address"
        role="combobox"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-expanded={isOpen && suggestions.length > 0}
        aria-controls={listboxId}
        aria-activedescendant={
          activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined
        }
        onChange={(event) => {
          void registration.onChange(event);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={(event) => {
          void registration.onBlur(event);
          window.setTimeout(() => setIsOpen(false), 150);
        }}
        onKeyDown={handleKeyDown}
      />

      {isOpen && (isLoading || hasError || suggestions.length > 0) ? (
        <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-lg border border-cream-dark bg-white shadow-lg">
          {isLoading ? (
            <p role="status" className="px-4 py-3 text-sm text-ink-muted">
              {t("loading")}
            </p>
          ) : null}
          {hasError ? (
            <p role="status" className="px-4 py-3 text-sm text-ink-muted">
              {t("unavailable")}
            </p>
          ) : null}
          {!isLoading && !hasError && suggestions.length > 0 ? (
            <ul id={listboxId} role="listbox" aria-label={t("label")}>
              {suggestions.map((suggestion, index) => (
                <li key={`${suggestion.label}-${index}`}>
                  <button
                    id={`${listboxId}-${index}`}
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    tabIndex={-1}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => chooseSuggestion(suggestion)}
                    className={`min-h-11 w-full px-4 py-3 text-left text-sm text-ink hover:bg-petrol-pale ${
                      index === activeIndex ? "bg-petrol-pale" : ""
                    }`}
                  >
                    {suggestion.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="border-t border-cream-dark px-4 py-2 text-xs text-ink-muted">
            {t("attributionPrefix")} {" "}
            <a
              href="https://photon.komoot.io/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              {t("photonLink")}
            </a>
            {" · "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              {t("attributionLink")}
            </a>
          </p>
        </div>
      ) : null}
    </div>
  );
}

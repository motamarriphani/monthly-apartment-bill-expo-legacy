import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  STORAGE_KEY,
  computeBill,
  createDefaultFlats,
  createInitialFormState,
  formatDateLabel,
  normalizeSavedForm,
  parseBillingPeriod
} from "./model";

export const useBillCalculator = () => {
  const [values, setValues] = useState(() => createInitialFormState());
  const [isHydrated, setIsHydrated] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const saveTimeoutRef = useRef(null);

  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) {
          setIsHydrated(true);
          return;
        }

        const parsed = JSON.parse(raw);
        setValues(normalizeSavedForm(parsed));
      } catch (error) {
        setValues(createInitialFormState());
      } finally {
        setIsHydrated(true);
      }
    };

    loadSavedData();
  }, []);

  useEffect(() => {
    if (!isHydrated) return undefined;

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(values));
      } catch (error) {
        // Ignore persistence failures to keep calculations functional.
      }
    }, 300);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [isHydrated, values]);

  const computed = useMemo(() => computeBill(values), [values]);

  const actions = useMemo(
    () => ({
      setField: (key, value) => {
        setValues((current) => ({ ...current, [key]: value }));
      },
      setBillingPeriod: (value) => {
        setValues((current) => ({
          ...current,
          ...parseBillingPeriod(value)
        }));
      },
      updateFlatField: (id, key, value) => {
        setValues((current) => ({
          ...current,
          flats: current.flats.map((flat) =>
            flat.id === id ? { ...flat, [key]: value } : flat
          )
        }));
      },
      toggleFlatActive: (id, isActive) => {
        setValues((current) => ({
          ...current,
          flats: current.flats.map((flat) =>
            flat.id === id ? { ...flat, isActive } : flat
          )
        }));
      },
      restoreDefaultFlats: () => {
        setValues((current) => ({ ...current, flats: createDefaultFlats() }));
      },
      resetMonth: async () => {
        const reset = createInitialFormState();
        setValues(reset);
        try {
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(reset));
        } catch (error) {
          // Ignore reset persistence failures.
        }
      },
      onDueDateChange: (_, selectedDate) => {
        setShowDatePicker(false);
        if (!selectedDate) return;
        setValues((current) => ({
          ...current,
          finalPaymentDate: formatDateLabel(selectedDate)
        }));
      },
      openDatePicker: () => setShowDatePicker(true),
      closeDatePicker: () => setShowDatePicker(false)
    }),
    []
  );

  return {
    values,
    computed,
    actions,
    ui: {
      isHydrated,
      showDatePicker
    }
  };
};

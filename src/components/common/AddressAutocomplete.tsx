import { InputHTMLAttributes, useEffect, useRef } from "react";

export interface AddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

export interface PlaceResult {
  formatted_address?: string;
  address_components?: AddressComponent[];
}

interface AddressAutocompleteProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value: string;
  onValueChange: (value: string) => void;
  onPlaceSelected: (place: PlaceResult) => void;
}

interface PlacesAutocomplete {
  addListener: (event: "place_changed", handler: () => void) => void;
  getPlace: () => PlaceResult;
}

interface MapsWindow extends Window {
  google?: {
    maps?: {
      places?: {
        Autocomplete: new (input: HTMLInputElement, options: object) => PlacesAutocomplete;
      };
    };
  };
  onVsrgMapsReady?: () => void;
}

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

let mapsPromise: Promise<void> | null = null;

/** Loads Google Maps once, the first time anyone needs address suggestions. */
const loadMaps = () => {
  const w = window as MapsWindow;
  if (w.google?.maps?.places) return Promise.resolve();

  mapsPromise ??= new Promise<void>((resolve, reject) => {
    w.onVsrgMapsReady = () => resolve();
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places&loading=async&callback=onVsrgMapsReady`;
    script.async = true;
    script.onerror = () => {
      mapsPromise = null; // allow another try on the next focus
      script.remove();
      reject(new Error("Google Maps failed to load"));
    };
    document.head.appendChild(script);
  });

  return mapsPromise;
};

/**
 * Address input with Google suggestions. The Maps script is large, so it loads when the
 * field is focused. Suggestions are optional: plain typing works even if Google fails.
 */
const AddressAutocomplete = ({
  value,
  onValueChange,
  onPlaceSelected,
  onFocus,
  ...props
}: AddressAutocompleteProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const attached = useRef(false);
  const onPlaceSelectedRef = useRef(onPlaceSelected);

  useEffect(() => {
    onPlaceSelectedRef.current = onPlaceSelected;
  }, [onPlaceSelected]);

  const attach = async () => {
    if (attached.current || !GOOGLE_MAPS_API_KEY) return;

    try {
      await loadMaps();
    } catch (error) {
      console.error(error);
      return;
    }

    const places = (window as MapsWindow).google?.maps?.places;
    if (attached.current || !inputRef.current || !places) return;
    attached.current = true;

    const autocomplete = new places.Autocomplete(inputRef.current, {
      types: ["address"],
      componentRestrictions: { country: "us" },
      fields: ["address_components", "formatted_address"],
    });
    autocomplete.addListener("place_changed", () =>
      onPlaceSelectedRef.current(autocomplete.getPlace())
    );
  };

  return (
    <input
      {...props}
      ref={inputRef}
      type="text"
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
      onFocus={(event) => {
        attach();
        onFocus?.(event);
      }}
      onKeyDown={(event) => {
        // Enter picks the highlighted suggestion; it shouldn't also submit the form
        const suggestions = document.querySelector<HTMLElement>(".pac-container");
        if (event.key === "Enter" && suggestions?.offsetParent) event.preventDefault();
      }}
    />
  );
};

export default AddressAutocomplete;

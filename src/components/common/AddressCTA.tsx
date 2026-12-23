import { useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import AddressAutocomplete, { PlaceResult } from "./AddressAutocomplete";
import { ArrowRight } from "lucide-react";

interface AddressCTAProps {
  placeholder?: string;
  buttonText?: string;
}

const AddressCTA = ({
  placeholder = "Enter Your Property Address",
  buttonText = "Continue",
}: AddressCTAProps) => {
  const [address, setAddress] = useState("");
  const inputId = useId();
  const navigate = useNavigate();

  const handleAddressSelect = (place: PlaceResult) => {
    if (place.formatted_address) {
      setAddress(place.formatted_address);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (address.trim()) {
      const encodedAddress = encodeURIComponent(address.trim());
      navigate(`/contact?address=${encodedAddress}`);
    } else {
      navigate("/contact");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row bg-white rounded-xl sm:rounded-full overflow-hidden shadow-lg focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
        <label htmlFor={inputId} className="sr-only">
          Property address
        </label>
        <AddressAutocomplete
          id={inputId}
          value={address}
          onValueChange={setAddress}
          onPlaceSelected={handleAddressSelect}
          placeholder={placeholder}
          autoComplete="street-address"
          className="flex-1 min-w-0 px-6 py-4 sm:py-5 text-lg text-foreground placeholder:text-muted-foreground outline-none border-none bg-transparent min-h-[56px]"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-8 py-4 sm:py-5 text-lg font-bold bg-secondary text-secondary-foreground transition-all hover:opacity-90 min-h-[56px]"
        >
          {buttonText}
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};

export default AddressCTA;

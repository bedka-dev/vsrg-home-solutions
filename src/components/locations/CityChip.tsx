import { colors } from "./colors";
import { cityLandings, citySlug } from "./citiesData";

interface CityChipProps {
  city: string;
  backgroundColor: string;
}

/** Links to the city's section when the page has one; otherwise a plain label. */
const CityChip = ({ city, backgroundColor }: CityChipProps) => {
  const hasSection = cityLandings.some((landing) => landing.city === city);

  if (!hasSection) {
    return (
      <span
        className="inline-flex items-center min-h-[36px] px-3 rounded-full text-sm"
        style={{ backgroundColor, color: colors.foreground }}
      >
        {city}
      </span>
    );
  }

  return (
    <a
      href={`#${citySlug(city)}`}
      className="inline-flex items-center min-h-[36px] px-3 rounded-full text-sm font-semibold underline underline-offset-4 transition-transform hover:scale-105"
      style={{ backgroundColor, color: colors.foreground }}
    >
      {city}
    </a>
  );
};

export default CityChip;

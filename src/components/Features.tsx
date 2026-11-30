import { BsDiagram3, BsFuelPump } from 'react-icons/bs';
import { FaCar } from 'react-icons/fa';
import { amenityList, optionLabel } from '@/lib/labels';

interface ChipsSource {
  engine: string;
  transmission: string;
  form: string;
  amenities: unknown;
}

export function CardChips({ camper }: { camper: ChipsSource }) {
  return (
    <ul className="chips">
      <li className="chip">
        <BsFuelPump />
        {optionLabel(camper.engine)}
      </li>
      <li className="chip">
        <BsDiagram3 />
        {optionLabel(camper.transmission)}
      </li>
      <li className="chip">
        <FaCar />
        {optionLabel(camper.form)}
      </li>
    </ul>
  );
}

export default function Features({ camper }: { camper: ChipsSource }) {
  const items = Array.from(
    new Set([
      optionLabel(camper.transmission),
      ...amenityList(camper.amenities),
      optionLabel(camper.engine),
      optionLabel(camper.form),
    ]),
  ).filter(Boolean);

  return (
    <ul className="chips">
      {items.map((text) => (
        <li key={text} className="chip">
          {text}
        </li>
      ))}
    </ul>
  );
}
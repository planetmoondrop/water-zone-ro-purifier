import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center shrink-0">
      <img
        src="/Water-Drop-Purifier-Logo.png"
        alt="Water Zone RO Purifiers"
        className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
      />
    </Link>
  );
}

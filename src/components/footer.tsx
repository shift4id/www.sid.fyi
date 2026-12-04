import socials from "@/constants/socials.json";
import { Link } from "./link";

export function Footer(): React.ReactNode {
  return (
    <footer
      className="border-rule text-muted flex scroll-mt-8 flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t pt-6 pb-10"
      id="contact"
    >
      <ul
        aria-label="Contact"
        className="text-small flex flex-wrap gap-x-4 gap-y-1 pointer-coarse:gap-x-5"
      >
        {socials.map(({ id, name, label, link }) => (
          <li key={id}>
            <Link
              aria-label={`${name}: ${label}`}
              className="hover:text-accent focus-visible:text-accent focus-underline transition pointer-coarse:-mx-2.5 pointer-coarse:-my-3 pointer-coarse:inline-block pointer-coarse:px-2.5 pointer-coarse:py-3"
              href={link}
              target="_blank"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-meta">&copy; Siddharth Adusumelli</p>
    </footer>
  );
}

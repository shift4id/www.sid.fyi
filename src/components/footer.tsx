import socials from "@/data/socials.json";

export const Footer = () => (
  <footer
    class="border-rule text-muted flex scroll-mt-8 flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t pt-6 pb-10"
    id="contact"
  >
    <ul
      aria-label="contact"
      class="text-small flex flex-wrap gap-x-4 gap-y-1 pointer-coarse:gap-x-5"
    >
      {socials.map(({ name, label, link }) => (
        <li>
          <a
            aria-label={`${name}: ${label}`}
            class="link-quiet pointer-coarse:-mx-2.5 pointer-coarse:-my-3 pointer-coarse:inline-block pointer-coarse:px-2.5 pointer-coarse:py-3"
            href={link}
            rel="noopener noreferrer"
            target="_blank"
          >
            {name}
          </a>
        </li>
      ))}
    </ul>
    <p class="text-meta">&copy; siddharth adusumelli</p>
  </footer>
);

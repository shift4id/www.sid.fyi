export const BackLink = () => (
  <a
    class="group link-quiet text-small flex items-center gap-1 self-start pointer-coarse:-my-3 pointer-coarse:py-3"
    href="/"
    rel="noopener noreferrer"
  >
    <span
      aria-hidden="true"
      class="transition-transform group-hover:-translate-x-1 group-focus-visible:-translate-x-1 motion-reduce:transition-none"
    >
      &larr;
    </span>
    home
  </a>
);

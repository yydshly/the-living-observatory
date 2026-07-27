type SkipLink = {
  href: `#${string}`;
  label: string;
};

type SkipLinksProps = {
  links: readonly SkipLink[];
  label?: string;
};

export function SkipLinks({ links, label = 'Skip links' }: SkipLinksProps) {
  return (
    <nav aria-label={label} className="skip-links">
      {links.map((link) => (
        <a className="focus-ring" href={link.href} key={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}

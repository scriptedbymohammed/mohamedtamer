import Link from "next/link";

type SiteFooterProps = {
  home?: boolean;
};

export default function SiteFooter({ home = false }: SiteFooterProps) {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Mohamed Tamer</span>
      {home && <span>BUILT WITH CARE &amp; GOOD COFFEE</span>}
      <Link href={home ? "#top" : "/"}>{home ? "BACK TO TOP ↑" : "BACK HOME ↑"}</Link>
    </footer>
  );
}

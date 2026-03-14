import Link from "next/link";

export function Footer() {

  return (
    <footer
    className="flex flex-col md:flex-row items-start gap-2"
    >
      <Link
        href="/portfolio"
        >
        <a
        className="px-3 py-1 rounded-sm bg-secondary text-default cursor-pointer"
        >

        Portfólio
        </a>
      </Link>

      <div>
        <span
          className="text-sm"
        >Feito por:</span>
        <h1>Maxwell .S</h1>
      </div>
    </footer>
  )
}

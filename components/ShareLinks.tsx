import { shareUrls } from "@/lib/site";

type ShareLinksProps = {
  title: string;
  url: string;
};

export function ShareLinks({ title, url }: ShareLinksProps) {
  const urls = shareUrls(title, url);
  const shareItems = [
    {
      label: "X",
      href: urls.x
    },
    {
      label: "Facebook",
      href: urls.facebook
    },
    {
      label: "WhatsApp",
      href: urls.whatsapp
    },
    {
      label: "Copy Link",
      href: url
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      {shareItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.label === "Copy Link" ? undefined : "_blank"}
          rel={item.label === "Copy Link" ? undefined : "noreferrer"}
          className="border-[0.5px] border-ink px-3 py-2 text-center text-xs font-medium uppercase tracking-[0.12em] transition hover:bg-accent"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

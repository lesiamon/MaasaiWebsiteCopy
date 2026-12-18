import { useEffect } from "react";

interface Props {
  title: string;
  description?: string;
}

const SITE = "Maasai Cultural Heritage";

export function PageHead({ title, description }: Props) {
  useEffect(() => {
    document.title = title === SITE ? title : `${title} — ${SITE}`;

    if (description) {
      let el = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!el) {
        el = document.createElement("meta");
        el.name = "description";
        document.head.appendChild(el);
      }
      el.content = description;
    }
  }, [title, description]);

  return null;
}

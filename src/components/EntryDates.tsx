// src/components/EntryDates.tsx

import type { ContentEntryMeta } from "@/types";

const formatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  // "AAAA-MM-DD" é lido como UTC; sem isso a data pode voltar um dia.
  timeZone: "UTC",
});

function FormattedDate({ iso }: { iso: string }) {
  return <time dateTime={iso}>{formatter.format(new Date(iso))}</time>;
}

/** Período de estudo em destaque, seguido das datas de publicação e atualização. */
export function EntryDates({ entry }: { entry: ContentEntryMeta }) {
  return (
    <div className="mb-8 font-mono text-xs space-y-1">
      {entry.periodo && <p className="text-primary">{entry.periodo}</p>}
      <p className="text-muted-foreground">
        Publicado em <FormattedDate iso={entry.date} />
        {entry.updated && (
          <>
            {" · "}Atualizado em <FormattedDate iso={entry.updated} />
          </>
        )}
      </p>
    </div>
  );
}

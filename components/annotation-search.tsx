"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  Command,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
} from "@/components/ui/command"
import { getUniqueEntities, getAllRelationTypes } from "@/lib/svg-annotations"

const RELATION_LABELS: Record<string, string> = {
  activates: "Activates",
  inhibits: "Inhibits",
  phosphorylates: "Phosphorylates",
  translocates: "Translocates",
  transcribes: "Transcribes",
  binds: "Binds",
  cleaves: "Cleaves",
  releases: "Releases",
  "is-input-to": "Is input to",
  "is-output-of": "Is output of",
}

const EXAMPLE_CHIPS = [
  { label: "Ras → Raf", href: "/?entity=Ras" },
  { label: "Phosphorylation", href: "/?relation=phosphorylates" },
  { label: "p53", href: "/?entity=p53" },
  { label: "JAK-STAT", href: "/?entity=JAK" },
]

export function AnnotationSearch() {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const proteins = getUniqueEntities("protein")
  const processes = getUniqueEntities("process")
  const relationTypes = getAllRelationTypes()

  const navigate = useCallback(
    (url: string) => {
      router.push(url)
      setOpen(false)
      document.getElementById("library")?.scrollIntoView({ behavior: "smooth" })
    },
    [router],
  )

  return (
    <div className="space-y-3">
      {/* Inline cmdk search bar */}
      <Command
        className="rounded-lg border border-slate-200 bg-white shadow-sm"
        shouldFilter={true}
      >
        <CommandInput
          placeholder="Search proteins, processes, relations…"
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
        />
        {open && (
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Proteins">
              {proteins.map((p) => (
                <CommandItem
                  key={p.cssClass}
                  value={p.name}
                  onSelect={() => navigate(`/?entity=${encodeURIComponent(p.name)}`)}
                >
                  {p.name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Biological Processes">
              {processes.map((e) => (
                <CommandItem
                  key={e.cssClass}
                  value={e.name}
                  onSelect={() => navigate(`/?annotation=${encodeURIComponent(e.cssClass)}`)}
                >
                  {e.name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Relation Types">
              {relationTypes.map((rel) => (
                <CommandItem
                  key={rel}
                  value={RELATION_LABELS[rel] || rel}
                  onSelect={() => navigate(`/?relation=${rel}`)}
                >
                  {RELATION_LABELS[rel] || rel}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        )}
      </Command>

      {/* Example query chips */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-slate-500">Try:</span>
        {EXAMPLE_CHIPS.map((chip) => (
          <button
            key={chip.href}
            onClick={() => navigate(chip.href)}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 hover:border-emerald-300 transition-colors cursor-pointer"
          >
            {chip.label}
          </button>
        ))}
      </div>
    </div>
  )
}

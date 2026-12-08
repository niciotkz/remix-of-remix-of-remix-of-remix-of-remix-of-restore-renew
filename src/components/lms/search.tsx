import { useNavigate } from "@tanstack/react-router";
import { BookOpen, FileText, Hash, NotebookText } from "lucide-react";
import { useEffect, useState } from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useI18n } from "@/lib/i18n";

// Ctrl/⌘+K: jump to any lesson, glossary term or template.
export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t, lms, content } = useI18n();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const go = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder={lms.nav.searchHint} />
      <CommandList>
        <CommandEmpty>{t.glossary.empty}</CommandEmpty>
        <CommandGroup heading={lms.nav.course}>
          <CommandItem
            value={`${lms.nav.syllabus} ${content.syllabus.title}`}
            onSelect={() => go(() => void navigate({ to: "/syllabus" }))}
          >
            <NotebookText className="size-4 text-primary" />
            {lms.nav.syllabus}: {content.syllabus.title}
          </CommandItem>
          {content.allLessons.map((lesson) => (
            <CommandItem
              key={lesson.id}
              value={`${lesson.num} ${lesson.title}`}
              onSelect={() =>
                go(
                  () => void navigate({ to: "/lesson/$lessonId", params: { lessonId: lesson.id } }),
                )
              }
            >
              <BookOpen className="size-4 text-primary" />
              {t.lesson.numbered(lesson.num, lesson.title)}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={lms.nav.glossary}>
          {content.glossary.map((entry) => (
            <CommandItem
              key={`${entry.lessonId}-${entry.t}`}
              value={`${entry.t} ${entry.d}`}
              onSelect={() => go(() => void navigate({ to: "/glossary" }))}
            >
              <Hash className="size-4 text-muted-foreground" />
              <span className="font-medium">{entry.t}</span>
              <span className="truncate text-muted-foreground">— {entry.d}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={lms.nav.templates}>
          {content.templates.map((template) => (
            <CommandItem
              key={`${template.lessonId}-${template.name}`}
              value={template.name}
              onSelect={() => go(() => void navigate({ to: "/templates" }))}
            >
              <FileText className="size-4 text-muted-foreground" />
              {template.name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function useSearchDialog() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}

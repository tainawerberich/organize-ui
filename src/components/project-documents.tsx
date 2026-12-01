import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatDate } from "@/lib/format";
import {
  createDocument,
  deleteDocument,
  downloadDocument,
  getDocuments,
  uploadDocument,
} from "@/services/documents";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  LinkIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react";
import { useRef, useState } from "react";

const MAX_MB = 10;

export function ProjectDocuments({ projectId }: { projectId: number }) {
  const queryClient = useQueryClient();
  const fileInput = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const docs = useQuery({
    queryKey: ["documents", projectId],
    queryFn: () => getDocuments(projectId),
  });
  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["documents", projectId] });

  const upload = useMutation({
    mutationFn: (file: File) => uploadDocument(projectId, file),
    onSuccess: refresh,
  });
  const link = useMutation({
    mutationFn: () =>
      createDocument(projectId, { filename: name.trim(), url: url.trim() || undefined }),
    onSuccess: () => {
      setName("");
      setUrl("");
      refresh();
    },
  });
  const remove = useMutation({
    mutationFn: (id: number) => deleteDocument(projectId, id),
    onSuccess: refresh,
  });
  const download = useMutation({
    mutationFn: (d: { id: number; filename: string }) =>
      downloadDocument(projectId, d.id, d.filename),
  });

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // permite escolher o mesmo arquivo de novo
    setLocalError(null);
    if (!file) return;
    if (file.size > MAX_MB * 1024 * 1024) {
      setLocalError(`O arquivo excede o limite de ${MAX_MB} MB.`);
      return;
    }
    upload.mutate(file);
  }

  const error = upload.error ?? link.error ?? remove.error ?? download.error;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileTextIcon className="size-4" /> Documentos
        </CardTitle>
        <CardDescription>
          Notas fiscais, relatórios e outros comprovantes dos gastos (até {MAX_MB} MB por arquivo).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <input ref={fileInput} type="file" className="hidden" onChange={handleFile} />
          <Button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={upload.isPending}
          >
            <UploadIcon /> {upload.isPending ? "Enviando..." : "Enviar arquivo"}
          </Button>
        </div>

        <form
          className="flex flex-col gap-2 rounded-lg border border-dashed p-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim()) link.mutate();
          }}
        >
          <Input
            placeholder="Nome do documento"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Nome do documento"
            required
          />
          <Input
            type="url"
            placeholder="Link (opcional)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-label="Link do documento"
          />
          <Button type="submit" variant="outline" disabled={link.isPending}>
            <LinkIcon /> Registrar
          </Button>
        </form>

        {(localError || error) && (
          <p className="text-sm text-destructive">
            {localError ?? getApiErrorMessage(error, "Não foi possível concluir a operação.")}
          </p>
        )}

        {docs.isLoading && <Skeleton className="h-16 w-full" />}
        {docs.data?.length === 0 && (
          <p className="text-sm text-muted-foreground">Nenhum documento anexado.</p>
        )}

        <ul className="divide-y">
          {docs.data?.map((d) => (
            <li key={d.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FileTextIcon className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{d.filename}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(d.uploadedAt)}
                  {d.hasFile ? " · arquivo enviado" : d.url ? " · link externo" : " · só registro"}
                </p>
              </div>
              {d.hasFile && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Baixar ${d.filename}`}
                  disabled={download.isPending}
                  onClick={() => download.mutate({ id: d.id, filename: d.filename })}
                >
                  <DownloadIcon />
                </Button>
              )}
              {d.url && (
                <Button variant="ghost" size="icon" asChild aria-label={`Abrir link de ${d.filename}`}>
                  <a href={d.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLinkIcon />
                  </a>
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Excluir ${d.filename}`}
                className="text-muted-foreground hover:text-destructive"
                disabled={remove.isPending}
                onClick={() => {
                  if (window.confirm(`Excluir o documento "${d.filename}"?`)) remove.mutate(d.id);
                }}
              >
                <Trash2Icon />
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

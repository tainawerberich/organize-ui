import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatDate, initials } from "@/lib/format";
import { addMember, getMembers, removeMember } from "@/services/members";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trash2Icon, UserPlusIcon, UsersIcon } from "lucide-react";
import { useState } from "react";

const ROLE_LABEL: Record<string, string> = {
  member: "Membro",
  manager: "Gestor",
};

export function ProjectMembers({
  projectId,
  isOwner,
}: {
  projectId: number;
  isOwner: boolean;
}) {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");

  const members = useQuery({
    queryKey: ["members", projectId],
    queryFn: () => getMembers(projectId),
  });

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["members", projectId] });

  const add = useMutation({
    mutationFn: () => addMember(projectId, { email: email.trim(), role }),
    onSuccess: () => {
      setEmail("");
      refresh();
    },
  });

  const remove = useMutation({
    mutationFn: (memberId: number) => removeMember(projectId, memberId),
    onSuccess: refresh,
  });

  function handleRemove(id: number, name: string) {
    if (window.confirm(`Remover ${name} do projeto?`)) remove.mutate(id);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UsersIcon className="size-4" /> Membros
        </CardTitle>
        <CardDescription>
          Pessoas que podem ver e lançar dados neste projeto.
          {!isOwner && " Só o dono do projeto adiciona ou remove membros."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isOwner && (
          <form
            className="flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) add.mutate();
            }}
          >
            <Input
              type="email"
              placeholder="E-mail de um usuário já cadastrado"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="E-mail do novo membro"
              required
            />
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="sm:w-36" aria-label="Papel">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="member">Membro</SelectItem>
                <SelectItem value="manager">Gestor</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit" disabled={add.isPending}>
              <UserPlusIcon /> Adicionar
            </Button>
          </form>
        )}

        {add.isError && (
          <p className="text-sm text-destructive">
            {getApiErrorMessage(add.error, "Não foi possível adicionar o membro.")}
          </p>
        )}
        {remove.isError && (
          <p className="text-sm text-destructive">
            {getApiErrorMessage(remove.error, "Não foi possível remover o membro.")}
          </p>
        )}

        {members.isLoading && <Skeleton className="h-16 w-full" />}
        {members.data?.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Nenhum membro além do dono.
          </p>
        )}

        <ul className="divide-y">
          {members.data?.map((m) => (
            <li key={m.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <Avatar className="size-9">
                <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                  {initials(m.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{m.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {m.email} · desde {formatDate(m.joinedAt)}
                </p>
              </div>
              <Badge variant="secondary">{ROLE_LABEL[m.role] ?? m.role}</Badge>
              {isOwner && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remover ${m.name}`}
                  className="text-muted-foreground hover:text-destructive"
                  disabled={remove.isPending}
                  onClick={() => handleRemove(m.id, m.name)}
                >
                  <Trash2Icon />
                </Button>
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

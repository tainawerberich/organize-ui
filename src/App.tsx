import { Button } from "@/components/ui/button";
import { getUsers } from "@/services/users.service";
import { useQuery } from "@tanstack/react-query";

function App() {
  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    enabled: false,
  });

  return (
    <>
      <div className="space-y-4 p-6">
        <Button onClick={() => void refetch()} disabled={isFetching}>
          {isFetching ? "Carregando usuarios..." : "Buscar usuarios"}
        </Button>

        {error ? (
          <p className="text-sm text-red-500">
            Erro ao consultar Users no backend.
          </p>
        ) : null}

        {data ? (
          <pre className="overflow-auto rounded-md border p-4 text-sm">
            {JSON.stringify(data, null, 2)}
          </pre>
        ) : null}
      </div>
    </>
  );
}

export default App;

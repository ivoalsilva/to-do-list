"use client";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function Page({ error, reset }: ErrorProps) {
    console.error(error)
  return (
    <div className="p-8 text-center">
        <h1>Algo deu errado!</h1>
        <p>Ocorreu um problema ao carregar esta página. Tente novamente.</p>
        <button className="bg-blue-500 rounded-md p-1 m-2" onClick={reset}>Tentar novamente</button>
    </div>
  );
}

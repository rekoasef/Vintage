import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <h1 className="font-serif text-5xl">Página no encontrada</h1>
      <p className="mt-3 text-sm text-muted">La página que buscás cambió de lugar o ya no existe.</p>
      <ButtonLink href="/shop" className="mt-8">
        Seguir comprando
      </ButtonLink>
    </div>
  );
}

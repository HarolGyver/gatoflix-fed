/** Endpoint simples de health-check da aplicação (sem cache de resposta). */
export async function GET() {
  return Response.json(
    { status: "ok", service: "gatoflix-fed" },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

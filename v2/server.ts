Bun.serve({
  port: Number(Bun.env.PORT) || 3000,
  fetch: () => new Response(Bun.file(import.meta.dir + "/index.html")),
});

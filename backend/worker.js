const APP_ORIGIN = "https://edwincardozopaniagua-pixel.github.io";

function json(data, status = 200, origin = APP_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "Content-Type, Authorization",
      "cache-control": "no-store"
    }
  });
}

function allowedOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  return origin === APP_ORIGIN || origin === "http://localhost:8788" ? origin : APP_ORIGIN;
}

function authorized(request, env) {
  const expected = env.JARVIS_ACCESS_TOKEN;
  const supplied = request.headers.get("Authorization") || "";
  return Boolean(expected && supplied === `Bearer ${expected}`);
}

export default {
  async fetch(request, env) {
    const origin = allowedOrigin(request);
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        "access-control-allow-origin": origin,
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-allow-headers": "Content-Type, Authorization",
        "access-control-max-age": "86400"
      }});
    }

    if (url.pathname === "/health" && request.method === "GET") {
      return json({ ok: true, service: "Jarvis AI Studio API", phase: "backend-foundation" }, 200, origin);
    }

    if (!authorized(request, env)) {
      return json({ error: "No autorizado. Configura tu token de acceso." }, 401, origin);
    }

    if (url.pathname === "/api/videos" && request.method === "POST") {
      if (!env.FAL_KEY || !env.FAL_MODEL_ID) {
        return json({ error: "El proveedor de vídeo todavía no está configurado." }, 503, origin);
      }

      let body;
      try { body = await request.json(); }
      catch { return json({ error: "El cuerpo debe ser JSON válido." }, 400, origin); }

      const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
      if (!prompt || prompt.length > 1200) {
        return json({ error: "El texto debe tener entre 1 y 1200 caracteres." }, 400, origin);
      }

      const payload = { prompt };
      if (typeof body.duration === "number" && body.duration >= 3 && body.duration <= 15) {
        payload.duration = String(Math.round(body.duration));
      }
      if (typeof body.generate_audio === "boolean") payload.generate_audio = body.generate_audio;

      const upstream = await fetch(`https://queue.fal.run/${env.FAL_MODEL_ID}`, {
        method: "POST",
        headers: {
          "Authorization": `Key ${env.FAL_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ input: payload })
      });

      const result = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        return json({ error: "El proveedor rechazó la solicitud.", provider_status: upstream.status }, 502, origin);
      }
      return json({
        status: "queued",
        request_id: result.request_id,
        status_url: result.status_url || null,
        response_url: result.response_url || null
      }, 202, origin);
    }

    const match = url.pathname.match(/^\/api\/videos\/([a-zA-Z0-9_-]+)$/);
    if (match && request.method === "GET") {
      if (!env.FAL_KEY || !env.FAL_MODEL_ID) {
        return json({ error: "El proveedor de vídeo todavía no está configurado." }, 503, origin);
      }
      const requestId = match[1];
      const statusResponse = await fetch(
        `https://queue.fal.run/${env.FAL_MODEL_ID}/requests/${requestId}/status`,
        { headers: { "Authorization": `Key ${env.FAL_KEY}` } }
      );
      const statusData = await statusResponse.json().catch(() => ({}));
      if (!statusResponse.ok) return json({ error: "No se pudo consultar el trabajo." }, 502, origin);

      if (statusData.status !== "COMPLETED") {
        return json({ status: String(statusData.status || "IN_QUEUE") }, 200, origin);
      }

      const resultResponse = await fetch(
        `https://queue.fal.run/${env.FAL_MODEL_ID}/requests/${requestId}`,
        { headers: { "Authorization": `Key ${env.FAL_KEY}` } }
      );
      const resultData = await resultResponse.json().catch(() => ({}));
      if (!resultResponse.ok) return json({ error: "No se pudo obtener el resultado." }, 502, origin);
      return json({ status: "COMPLETED", result: resultData }, 200, origin);
    }

    return json({ error: "Ruta no encontrada." }, 404, origin);
  }
};

/* ============================================================
   POST /api/openpay/crear-liga
   Genera una liga de pago de Openpay México ("Botón de pago" por
   API: POST /v1/{MERCHANT_ID}/checkouts) para mandarla por
   WhatsApp, correo, etc. El cliente paga en la página de Openpay
   con tarjeta, efectivo en tienda o transferencia.
   https://documents.openpay.mx/docs/boton-de-pago.html

   Protegido con la variable de entorno LIGAS_PASSWORD: solo quien
   la conozca puede generar ligas (se manda en el header x-clave).
   ============================================================ */

function urlBase(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  return `${proto}://${host}`;
}

// Fecha de vencimiento en formato "AAAA-MM-DD HH:MM", hora de CDMX.
function fechaVencimiento(dias) {
  const d = new Date(Date.now() + dias * 24 * 60 * 60 * 1000);
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Mexico_City",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false,
    }).formatToParts(d).map((x) => [x.type, x.value])
  );
  const hora = p.hour === "24" ? "00" : p.hour;
  return `${p.year}-${p.month}-${p.day} ${hora}:${p.minute}`;
}

function partirNombre(nombreCompleto) {
  const partes = String(nombreCompleto || "").trim().split(/\s+/);
  const nombre = partes.shift() || "Cliente";
  const apellido = partes.join(" ") || "AI Solutions4You";
  return { nombre, apellido };
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Método no permitido" });
    return;
  }

  const clave = process.env.LIGAS_PASSWORD;
  if (!clave) {
    res.status(500).json({ error: "Falta configurar LIGAS_PASSWORD en Vercel." });
    return;
  }
  if ((req.headers["x-clave"] || "") !== clave) {
    res.status(401).json({ error: "Clave incorrecta." });
    return;
  }

  try {
    const { monto, descripcion, nombre, email, telefono, dias, enviarCorreo } = req.body || {};
    const amount = Math.round(parseFloat(monto) * 100) / 100;
    if (!amount || amount <= 0) {
      res.status(400).json({ error: "El monto no es válido." });
      return;
    }
    if (!descripcion || !String(descripcion).trim()) {
      res.status(400).json({ error: "Falta la descripción." });
      return;
    }
    if (!email || !nombre) {
      res.status(400).json({ error: "Faltan el nombre y el correo del cliente." });
      return;
    }

    const vigenciaDias = Math.min(30, Math.max(1, parseInt(dias, 10) || 3));
    const { nombre: name, apellido: last_name } = partirNombre(nombre);
    const orderId = `liga-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const peticion = {
      amount,
      currency: "MXN",
      description: String(descripcion).trim().slice(0, 250),
      order_id: orderId,
      redirect_url: `${urlBase(req)}/tienda/gracias.html`,
      expiration_date: fechaVencimiento(vigenciaDias),
      send_email: enviarCorreo ? "true" : "false",
      customer: {
        name,
        last_name,
        email: String(email).trim(),
        phone_number: String(telefono || "").replace(/\D/g, "").slice(-10) || undefined,
      },
    };

    const produccion = process.env.OPENPAY_PRODUCTION === "true";
    const base = produccion ? "https://api.openpay.mx" : "https://sandbox-api.openpay.mx";
    const url = `${base}/v1/${process.env.OPENPAY_MERCHANT_ID}/checkouts`;
    const auth = Buffer.from(`${process.env.OPENPAY_PRIVATE_KEY}:`).toString("base64");

    const respuesta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Basic ${auth}` },
      body: JSON.stringify(peticion),
    });
    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok || !datos.checkout_link) {
      console.error("Openpay no generó la liga:", respuesta.status, datos);
      res.status(502).json({
        error: datos.description || "Openpay no pudo generar la liga de pago.",
        codigo: datos.error_code,
      });
      return;
    }

    console.log(`Liga de pago creada: ${datos.id} ${orderId} $${amount}`);
    res.status(200).json({
      liga: datos.checkout_link,
      id: datos.id,
      orderId,
      monto: amount,
      vence: datos.expiration_date || peticion.expiration_date,
      sandbox: !produccion,
    });
  } catch (error) {
    console.error("Error al crear la liga de pago:", error);
    res.status(500).json({ error: "Error interno al crear la liga." });
  }
};

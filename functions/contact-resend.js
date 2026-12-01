// Contact mailer: Cloudflare Worker (deployed as mailer.krisenigma.workers.dev)
// that also works as a Pages Function (onRequestPost).
//
// Secrets / bindings:
//   RESEND_API_KEY      (secret, required)  Resend API key
//   CONTACT_TO          (var, optional)     inbox, defaults to kris@krisenigma.com
//   CONTACT_RATE_LIMIT  (optional)          Workers Rate Limiting binding (e.g. 5 requests / 60 s
//                                           per IP). Used only when present.
//
// No SDK: one fetch to the Resend REST API, so the Worker needs no bundling.

const DEFAULT_TO = 'kris@krisenigma.com';
const FROM_ADDRESS = 'noreply@krisenigma.com';
const ALLOWED_ORIGINS = [
    'https://krisenigma.com',
    'https://www.krisenigma.com',
];
// Local dev (astro dev/preview, LAN host) is allowed too.
const DEV_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1|[a-z0-9-]+\.lan)(:\d+)?$/i;

const LIMITS = { name: 80, email: 254, subject: 80, message: 5000 };
const MIN_FILL_MS = 3000;            // faster than this is a bot
const MAX_FORM_AGE_MS = 24 * 3600e3; // a stale/forged timestamp
const EMAIL_RE = /^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']{2,}$/;

// ---------- helpers ----------

function isAllowedOrigin(origin) {
    return ALLOWED_ORIGINS.includes(origin) || DEV_ORIGIN.test(origin);
}

function corsHeaders(request) {
    const origin = request.headers.get('Origin') || '';
    const allowed = isAllowedOrigin(origin);
    return {
        'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGINS[0],
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400',
        Vary: 'Origin',
    };
}

function json(request, status, body) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...corsHeaders(request) },
    });
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** Collapse whitespace and control chars (no header injection, no odd names). */
function oneLine(value, max) {
    return String(value ?? '')
        .replace(/[\u0000-\u001f\u007f]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max);
}

function cleanMessage(value) {
    return String(value ?? '')
        .replace(/\r\n?/g, '\n')
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
        .trim()
        .slice(0, LIMITS.message);
}

// ---------- validation ----------

function validatePayload(data) {
    const { urltrap, formStart } = data || {};

    // Honeypot filled: pretend it worked so bots learn nothing.
    if (urltrap && String(urltrap).trim() !== '') {
        return { ok: false, silent: true };
    }

    const started = Number(formStart);
    const age = Date.now() - started;
    if (!Number.isFinite(started) || age < MIN_FILL_MS) {
        return { ok: false, status: 400, body: { success: false, code: 'too_fast', error: 'Spam detectado (tiempo)' } };
    }
    if (age > MAX_FORM_AGE_MS) {
        return { ok: false, status: 400, body: { success: false, code: 'invalid', error: 'Formulario expirado, recarga la página' } };
    }

    const name = oneLine(data.name, LIMITS.name);
    const email = oneLine(data.email, LIMITS.email);
    const subject = oneLine(data.subject, LIMITS.subject);
    const message = cleanMessage(data.message);
    const lang = data.lang === 'en' ? 'en' : 'es';

    if (name.length < 2 || !subject || message.length < 2 || !email) {
        return { ok: false, status: 400, body: { success: false, code: 'required', error: 'Todos los campos son requeridos' } };
    }
    if (!EMAIL_RE.test(email)) {
        return { ok: false, status: 400, body: { success: false, code: 'invalid_email', error: 'Email inválido' } };
    }

    return { ok: true, values: { name, email, subject, message, lang } };
}

// ---------- email ----------

function buildHtml({ name, email, subject, message, lang }) {
    const when = new Date().toLocaleString('es-CL', { timeZone: 'America/Santiago', dateStyle: 'medium', timeStyle: 'short' });
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');
    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mensaje de contacto - KrisEnigma</title>
</head>
<body style="margin:0;padding:30px;background:#fff;font-family:Arial,sans-serif;color:#333;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:25px;">
        <tr><td style="padding-bottom:12px;">
            <span style="font-size:16px;margin-right:8px;">💬</span>
            <strong style="color:#2d3748;font-size:16px;">${safeSubject} · Mensaje de ${safeName}</strong>
        </td></tr>
        <tr><td style="padding:20px;background:#faf5ff;border-left:4px solid #7a53dd;border-radius:8px;border:1px solid #e9d5ff;">
            <p style="margin:0;color:#2d3748;font-size:15px;line-height:1.6;">${safeMessage}</p>
        </td></tr>
    </table>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:25px;background:#f8fffe;border:1px solid #e0f2f1;border-radius:8px;">
        <tr><td style="padding:20px;text-align:center;color:#4a5568;font-size:14px;">📧 Email de contacto: <strong style="color:#2d3748;">${safeEmail}</strong> · Idioma del sitio: ${lang.toUpperCase()}</td></tr>
    </table>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:40px;background:#2d3748;border-radius:8px;">
        <tr><td style="padding:20px;text-align:center;">
            <img src="https://krisenigma.com/krisenigma.png" alt="KrisEnigma" height="24" style="height:24px;width:auto;display:block;margin:0 auto 10px auto;" />
            <p style="margin:0;color:#a0aec0;font-size:13px;line-height:1.4;">Mensaje enviado desde <strong style="color:#00e1af;">krisenigma.com</strong><br>${escapeHtml(when)}</p>
        </td></tr>
    </table>
</body>
</html>`;
}

function buildText({ name, email, subject, message, lang }) {
    return `${subject} · Mensaje de ${name} <${email}> (sitio en ${lang.toUpperCase()})\n\n${message}\n\nEnviado desde krisenigma.com`;
}

async function sendEmail(env, values) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            // Display name only; quotes/brackets are already stripped by oneLine().
            from: `${values.name.replace(/["<>]/g, '')} via KrisEnigma <${FROM_ADDRESS}>`,
            to: [env.CONTACT_TO || DEFAULT_TO],
            reply_to: values.email,
            subject: `[krisenigma.com] ${values.subject}: ${values.name}`,
            html: buildHtml(values),
            text: buildText(values),
        }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.id) {
        // Resend answers 4xx/5xx with { name, message }; never forward it to the client.
        throw new Error(`Resend ${res.status}: ${body.name || ''} ${body.message || ''}`.trim());
    }
    return body.id;
}

// ---------- handler ----------

async function handle(request, env) {
    if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders(request) });
    }
    if (request.method !== 'POST') {
        return json(request, 405, { success: false, code: 'method', error: 'Method Not Allowed' });
    }
    // Browsers always send Origin on cross-site POSTs: only our own pages may use the form.
    const origin = request.headers.get('Origin');
    if (origin && !isAllowedOrigin(origin)) {
        return json(request, 403, { success: false, code: 'forbidden', error: 'Forbidden' });
    }
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) {
        return json(request, 415, { success: false, code: 'invalid', error: 'Unsupported Media Type' });
    }
    const length = Number(request.headers.get('Content-Length') || 0);
    if (length > 32 * 1024) {
        return json(request, 413, { success: false, code: 'invalid', error: 'Payload Too Large' });
    }

    try {
        if (env.CONTACT_RATE_LIMIT && typeof env.CONTACT_RATE_LIMIT.limit === 'function') {
            const key = request.headers.get('CF-Connecting-IP') || 'unknown';
            const { success } = await env.CONTACT_RATE_LIMIT.limit({ key });
            if (!success) return json(request, 429, { success: false, code: 'rate_limited', error: 'Too many requests' });
        }

        const data = await request.json().catch(() => null);
        const validation = validatePayload(data);
        if (validation.silent) {
            return json(request, 200, { success: true, message: 'Email enviado exitosamente' });
        }
        if (!validation.ok) {
            return json(request, validation.status, validation.body);
        }

        if (!env.RESEND_API_KEY) {
            console.error('mailer: RESEND_API_KEY is not set');
            return json(request, 500, { success: false, code: 'server', error: 'Configuración de email no encontrada' });
        }

        const id = await sendEmail(env, validation.values);
        console.log('mailer: email sent id=', id);
        return json(request, 200, { success: true, message: 'Email enviado exitosamente', id, timestamp: new Date().toISOString() });
    } catch (err) {
        console.error('mailer: error', err && err.message);
        return json(request, 500, { success: false, code: 'server', error: 'Error interno del servidor' });
    }
}

// Pages Function entry points
export const onRequestPost = ({ request, env }) => handle(request, env);
export const onRequestOptions = ({ request, env }) => handle(request, env);

// Worker entry point (wrangler deploy)
export default {
    fetch: (request, env) => handle(request, env),
};


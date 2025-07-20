const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // Cambia '*' por tu dominio en producción
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-client-info, apikey, Authorization',
};

const MAILJET_API_KEY = Deno.env.get('MAILJET_API_KEY');
const MAILJET_API_SECRET = Deno.env.get('MAILJET_API_SECRET');
// const MAILJET_API_KEY = '8c61aebe9db7966902bcb43c13da7bd6';
// const MAILJET_API_SECRET = '6ef136f95c7707590055447f6f495446';
Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  // Solo permitir POST
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Método no permitido' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    // console.log('📨 Iniciando envío de correo...', req);
    const { email, activationLink } = await req.json();

    if (!email || !activationLink) {
      return new Response(JSON.stringify({ error: 'Faltan campos requeridos' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    // console.log('📨 Iniciando envío de correo...');
    // console.log('📧 Destinatario:', email);
    // console.log('🔗 Enlace de activación:', activationLink);
    const res = await fetch('https://api.mailjet.com/v3.1/send', {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + btoa(`${MAILJET_API_KEY}:${MAILJET_API_SECRET}`),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Messages: [
          {
            From: {
              Email: 'contacto.splendercode@gmail.com',
              Name: 'Splender Code',
            },
            To: [
              {
                Email: email,
                Name: 'Usuario',
              },
            ],
            Subject: 'Activa tu cuenta',
            HTMLPart: `
              <h1>Bienvenido a nuestra aplicación</h1>
              <p>Haz clic en el siguiente enlace para activar tu cuenta:</p>
              <a href="${activationLink}">${activationLink}</a>
              <p>Si no solicitaste este registro, ignora este correo.</p>
            `,
            TextPart: `Activa tu cuenta visitando este enlace: ${activationLink}`,
          },
        ],
      }),
    });

    const data = await res.json();
    // console.log('✅ Mailjet respuesta:', await res.clone().json());
    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Error al enviar correo:', err);

    return new Response(
      JSON.stringify({
        error: 'Error interno al enviar el correo',
        details: (err as any)?.message ?? err,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

// Deno.serve(handler);

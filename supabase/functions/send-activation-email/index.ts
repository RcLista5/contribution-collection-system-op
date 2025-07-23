// const corsHeaders = {
//   'Access-Control-Allow-Origin': '*',
//   'Access-Control-Allow-Methods': 'POST, OPTIONS',
//   'Access-Control-Allow-Headers': 'Content-Type, x-client-info, apikey, Authorization',
// };

// const MAILJET_API_KEY = Deno.env.get('MAILJET_API_KEY');
// const MAILJET_API_SECRET = Deno.env.get('MAILJET_API_SECRET');
// const DOMAIN = Deno.env.get('DOMAIN');

// Deno.serve(async (req: Request): Promise<Response> => {
//   if (req.method === 'OPTIONS') {
//     return new Response(null, {
//       status: 204,
//       headers: corsHeaders,
//     });
//   }

//   // Solo permitir POST
//   if (req.method !== 'POST') {
//     return new Response(JSON.stringify({ error: 'Método no permitido' }), {
//       status: 405,
//       headers: { ...corsHeaders, 'Content-Type': 'application/json' },
//     });
//   }

//   try {
//     const { action_link, created_at, email, names, password } = await req.json();
//     if (!action_link || !created_at || !email || !password || !names) {
//       return new Response(JSON.stringify({ error: 'Faltan campos requeridos' }), {
//         status: 400,
//         headers: { ...corsHeaders, 'Content-Type': 'application/json' },
//       });
//     }

//     const templateHTML = `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <style>
//           body { font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 0; color: #333; }
//           .container { max-width: 600px; margin: 0 auto; padding: 20px; }
//           .content { background: #f9f9f9; padding: 25px; border-radius: 8px; margin: 20px 0; }
//           .button { display: inline-block; background: #2A9DD9; color: white !important; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 15px 0; }
//           .footer { text-align: center; font-size: 12px; color: #777; padding: 20px 0; }
//           .user-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
//           .user-table th { background: #2A9DD9; color: white; padding: 10px; text-align: left; }
//           .user-table td { padding: 10px; border-bottom: 1px solid #ddd; }
//         </style>
//       </head>
//       <body>
//         <div class="container">
//           <div style='text-align: center; padding: 20px 0;'>
//             <img src="https://s7py7.mjt.lu/img2/s7py7/09651d46-022f-4172-b15d-93d5d762114e/content" alt="Logo" style="max-width: 100px; height: auto;">
//           </div>
//             <img
//               src="https://s7py7.mjt.lu/img2/s7py7/7f4fe2f1-8b46-454b-bb56-ba6ad5381551/content"
//               alt="Portada"
//               style='width: 100%; max-height: 300px; object-fit: cover; border-radius: 8px; '
//             />
//           <div class="content">
//             <h2 style="text-align: center; color: #2A9DD9;">¡Bienvenido, {{ nombre }}!</h2>
//             <p>Gracias por registrarte en <strong>{{ app_name }}</strong>. Para completar tu registro, verifica tu correo electrónico:</p>
//             <table class="user-table">
//               <tr><th colspan="2">Tus datos de registro</th></tr>
//               <tr><td><strong>Email:</strong></td><td>{{ email }}</td></tr>
//               <tr><td><strong>Contraseña:</strong></td><td>{{ password }}</td></tr>
//               <tr><td><strong>Fecha de registro:</strong></td><td>{{ fecha_registro }}</td></tr>
//             </table>
//             <div style="text-align: center;">
//               <a href="{{ verification_url }}" class="button">Verificar mi cuenta</a>
//             </div>
//             <p>Si no solicitaste este registro, por favor ignora este mensaje.</p>
//           </div>
//           <div class="footer">
//             © 2025 RC5. Todos los derechos reservados.<br>
//             <a href="{{ domain }}" style="color: #2A9DD9;">Visítanos</a>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;
//     const compiledHTML = templateHTML
//       .replace(/{{ nombre }}/g, names)
//       .replace(/{{ app_name }}/g, 'Sistema SIRA')
//       .replace(/{{ email }}/g, email)
//       .replace(/{{ password }}/g, password)
//       .replace(/{{ fecha_registro }}/g, created_at)
//       .replace(/{{ verification_url }}/g, action_link)
//       .replace(/{{ domain }}/g, DOMAIN);
//     const res = await fetch('https://api.mailjet.com/v3.1/send', {
//       method: 'POST',
//       headers: {
//         Authorization: 'Basic ' + btoa(`${MAILJET_API_KEY}:${MAILJET_API_SECRET}`),
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         Messages: [
//           {
//             From: {
//               Email: 'contacto.splendercode@gmail.com',
//               Name: 'Splender Code',
//             },
//             To: [
//               {
//                 Email: email,
//                 Name: 'Usuario',
//               },
//             ],
//             Subject: 'Activa tu cuenta',
//             HTMLPart: compiledHTML,
//             TextPart: `Activa tu cuenta visitando este enlace: ${action_link}`,
//           },
//         ],
//       }),
//     });

//     const data = await res.json();
//     // console.log('✅ Mailjet respuesta:', await res.clone().json());
//     return new Response(JSON.stringify(data), {
//       status: res.status,
//       headers: { ...corsHeaders, 'Content-Type': 'application/json' },
//     });
//   } catch (err) {
//     console.error('Error al enviar correo:', err);

//     return new Response(
//       JSON.stringify({
//         error: 'Error interno al enviar el correo',
//         details: (err as any)?.message ?? err,
//       }),
//       {
//         status: 500,
//         headers: { ...corsHeaders, 'Content-Type': 'application/json' },
//       }
//     );
//   }
// });

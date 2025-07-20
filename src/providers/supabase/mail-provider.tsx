import { supabase } from 'src/lib/supabase';
import { supabaseServerClient } from 'src/lib/supabase-admin';

export const sendEmailActivationUser = async (email: string, password: string) => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const { data: generateLink, error: errorGenerateLink } =
    await supabaseServerClient.auth.admin.generateLink({
      type: 'signup',
      email,
      password,
      options: {
        redirectTo: 'http://localhost:8083',
      },
    });
  if (errorGenerateLink) throw errorGenerateLink;
  const { data, error } = await supabase.functions.invoke('send-activation-email', {
    headers: {
      Authorization: `Bearer ${session?.access_token}`,
    },
    body: {
      email,
      activationLink: generateLink?.properties.action_link,
    },
  });
  console.log(data, error);
  if (error) throw error;
};

import dayjs from 'dayjs';

import { supabase } from 'src/lib/supabase';
import { supabaseServerClient } from 'src/lib/supabase-admin';

export const sendEmailActivationUser = async (email: string, password: string, names: string) => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const { data: generateLink, error: errorGenerateLink } =
    await supabaseServerClient.auth.admin.generateLink({
      type: 'signup',
      email,
      password,
      options: {
        redirectTo: 'http://localhost:8083/auth/supabase/verify',
      },
    });
  if (errorGenerateLink) throw errorGenerateLink;
  console.log('generateLink', generateLink);
  const { data, error } = await supabase.functions.invoke('send-activation-email', {
    headers: {
      Authorization: `Bearer ${session?.access_token}`,
    },
    body: {
      action_link: generateLink?.properties.action_link,
      created_at: dayjs(generateLink?.user.created_at).format('YYYY-MM-DD HH:mm:ss'),
      email,
      password,
      names,
    },
  });
  console.log(data, error);
  if (error) throw error;
};
//generateLink?.properties.action_link,
//generateLink?.user.email,
//generateLink?.user.created_at,

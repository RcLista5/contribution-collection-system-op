import type { ButtonProps } from '@mui/material/Button';

import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';

import { useRouter } from 'src/routes/hooks';

import { resetData, resetSession } from 'src/slices/auth';

import { useAuthContext } from 'src/auth/hooks';
import { signOut } from 'src/auth/context/supabase';

// ----------------------------------------------------------------------

type Props = ButtonProps & {
  onClose?: () => void;
};

export function SignOutButton({ onClose, sx, ...other }: Props) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { checkUserSession } = useAuthContext();

  const handleLogout = useCallback(async () => {
    try {
      await signOut();
      await checkUserSession?.();
      // resetData();
      // resetSession();
      dispatch(resetSession());
      dispatch(resetData());
      onClose?.();
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }, [checkUserSession, onClose, router, dispatch]);

  return (
    <Button
      fullWidth
      variant="soft"
      size="large"
      color="error"
      onClick={handleLogout}
      sx={sx}
      {...other}
    >
      Cerrar sesión
    </Button>
  );
}

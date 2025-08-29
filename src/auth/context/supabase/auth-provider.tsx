'use client';

import type { AuthState } from '../../types';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useSetState } from 'minimal-shared/hooks';
import { useRef, useMemo, useEffect, useCallback } from 'react';

import { supabase } from 'src/lib/supabase';

import axios from '../../../lib/axios';
import { AuthContext } from '../auth-context';

// ----------------------------------------------------------------------

/**
 * NOTE:
 * We only build demo at basic level.
 * Customer will need to do some extra handling yourself if you want to extend the logic and other features...
 */

type Props = {
  children: React.ReactNode;
};

const AUTO_LOGOUT_MINUTES = 15;
const REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutos

export function AuthProvider({ children }: Props) {
  const router = useRouter();
  const { state, setState } = useSetState<AuthState>({ user: null, loading: true });
  const lastActivityRef = useRef<number>(Date.now());
  const timeoutIdRef = useRef<NodeJS.Timeout | null>(null);
  const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

  // const logout = async () => {
  //   await supabase.auth.signOut();
  //   setState({ user: null, loading: false });
  //   delete axios.defaults.headers.common.Authorization;
  //   localStorage.removeItem('lastActivity');
  // };
  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setState({ user: null, loading: false });
    delete axios.defaults.headers.common.Authorization;
    localStorage.removeItem('lastActivity');
    console.log('User logged out1');
    router.push(paths.auth.supabase.signIn);
  }, [setState, router]);

  const resetInactivityTimeout = useCallback(() => {
    lastActivityRef.current = Date.now();
    localStorage.setItem('lastActivity', String(lastActivityRef.current));

    if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);

    timeoutIdRef.current = setTimeout(
      () => {
        const now = Date.now();
        const last = Number(localStorage.getItem('lastActivity') || '0');
        const diff = (now - last) / 1000 / 60;

        if (diff >= AUTO_LOGOUT_MINUTES) {
          logout();
        } else {
          resetInactivityTimeout(); // reset si aún está dentro del tiempo permitido
        }
      },
      AUTO_LOGOUT_MINUTES * 60 * 1000
    );
  }, [logout]);
  // const resetInactivityTimeout = () => {
  //   lastActivityRef.current = Date.now();
  //   localStorage.setItem('lastActivity', String(lastActivityRef.current));

  //   if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);

  //   timeoutIdRef.current = setTimeout(
  //     () => {
  //       const now = Date.now();
  //       const last = Number(localStorage.getItem('lastActivity') || '0');
  //       const diff = (now - last) / 1000 / 60;

  //       if (diff >= AUTO_LOGOUT_MINUTES) {
  //         logout();
  //       } else {
  //         resetInactivityTimeout(); // reset si aún está dentro del tiempo permitido
  //       }
  //     },
  //     AUTO_LOGOUT_MINUTES * 60 * 1000
  //   );
  // };

  const checkUserSession = useCallback(async () => {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        // setState({ user: null, loading: false });
        // console.log('User logged out2');
        // router.push(paths.auth.supabase.signIn);

        // console.error(error);
        logout();
        throw error;
      }

      if (session) {
        const accessToken = session?.access_token;

        setState({ user: { ...session, ...session?.user }, loading: false });
        axios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
      } else {
        // setState({ user: null, loading: false });
        // delete axios.defaults.headers.common.Authorization;
        // console.log('User logged out3');
        logout();
        //router.push(paths.auth.supabase.signIn);
      }
    } catch (error) {
      logout();
      console.error(error);
      // setState({ user: null, loading: false });
      // console.log('User logged out4');
      // router.push(paths.auth.supabase.signIn);
    }
  }, [setState]);

  // useEffect(() => {
  //   checkUserSession();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);
  useEffect(() => {
    checkUserSession();

    const handleActivity = () => {
      resetInactivityTimeout();
    };

    const storedActivity = localStorage.getItem('lastActivity');
    if (storedActivity) {
      lastActivityRef.current = Number(storedActivity);
    } else {
      localStorage.setItem('lastActivity', String(Date.now()));
    }

    window.addEventListener('click', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('scroll', handleActivity);
    window.addEventListener('mousemove', handleActivity);

    resetInactivityTimeout();

    intervalIdRef.current = setInterval(() => {
      checkUserSession(); // refrescar token si está activo
    }, REFRESH_INTERVAL);

    return () => {
      if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
      if (intervalIdRef.current) clearInterval(intervalIdRef.current);

      window.removeEventListener('click', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('mousemove', handleActivity);
    };
  }, [checkUserSession, resetInactivityTimeout]);

  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user
        ? {
            ...state.user,
            id: state.user?.id,
            accessToken: state.user?.access_token,
            displayName: state.user?.user_metadata.display_name,
            role: state.user?.role ?? 'admin',
          }
        : null,
      checkUserSession,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
    }),
    [checkUserSession, state.user, status]
  );

  return <AuthContext value={memoizedValue}>{children}</AuthContext>;
}

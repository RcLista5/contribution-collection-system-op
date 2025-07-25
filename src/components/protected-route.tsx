import { useSelector } from 'react-redux';
import { RootState } from 'src/store';
import { useRouter } from 'next/router';
import { ReactNode, useEffect } from 'react';

interface Props {
  allowedRoles: string[];
  children: ReactNode;
}

export function ProtectedRoute({ allowedRoles, children }: Props) {
  const userData = useSelector((state: RootState) => state.auth.userData);
  const router = useRouter();

  useEffect(() => {
    if (userData && !allowedRoles.includes(userData.user_type_name)) {
      router.replace('/401');
    }
  }, [userData, allowedRoles, router]);

  if (!userData || !allowedRoles.includes(userData.user_type_name)) return null;

  return <>{children}</>;
}

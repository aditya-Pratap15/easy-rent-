import * as React from 'react';
import { getCurrentUser } from '../app/utils/localData';

const useUser = () => {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setLoading(false);
    
    const handleStorage = () => {
      setUser(getCurrentUser());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const refetchUser = React.useCallback(() => {
    setUser(getCurrentUser());
  }, []);

  return { user, data: user, loading, refetch: refetchUser };
};

export { useUser }
export default useUser;
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

// Returns the current user's role and a hasRole() helper.
//
// Usage:
//   const { role, hasRole } = useRole();
//   if (hasRole('Admin')) { ... }
//   if (hasRole('Admin', 'Staff')) { ... }  // true if role is either
export function useRole() {
    const { currentUser } = useContext(AuthContext);
    const role = currentUser?.roles ?? null;

    function hasRole(...roles) {
        return roles.includes(role);
    }

    return { role, hasRole };
}

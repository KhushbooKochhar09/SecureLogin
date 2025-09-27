export type AuthContextType = {
  token: string | null;
  isLoading: boolean;
  userEmail: string | null; 
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

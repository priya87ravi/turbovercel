import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (credentials?.email === 'priya@example.com' && credentials?.password === 'Password123!') {
          return { id: '1', name: 'Priyadarshini', email: 'priya@example.com' };
        }
        return null;
      },
    }),
  ],
  pages: { signIn: '/login' },
});

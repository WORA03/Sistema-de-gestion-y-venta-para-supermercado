import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { compare } from 'bcryptjs';
import { prisma } from './prisma';
import { loginSchema } from './validators';

export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials, request) => {
        try {
          console.log('🔐 Auth attempt - Credentials:', { email: credentials?.email });
          
          const validatedFields = loginSchema.safeParse(credentials);

          if (!validatedFields.success) {
            console.log('❌ Validation failed:', validatedFields.error);
            return null;
          }

          const { email, password } = validatedFields.data;
          console.log('✅ Validation passed for email:', email);

          const user = await prisma.user.findUnique({
            where: { email },
          });

          console.log('👤 User found:', { 
            found: !!user, 
            hasPassword: !!user?.password, 
            isActive: user?.isActive,
            email: user?.email 
          });

          if (!user || !user.password || !user.isActive) {
            return null;
          }

          const isPasswordValid = await compare(password, user.password);
          console.log('🔑 Password valid:', isPasswordValid);

          if (!isPasswordValid) {
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            name: `${user.firstName} ${user.lastName}`,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role as string,
            avatar: user.avatar || undefined,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Add user fields to JWT on initial sign in
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.avatar = user.avatar;
      }

      // Handle session updates
      if (trigger === 'update' && session) {
        token.firstName = session.firstName;
        token.lastName = session.lastName;
        token.avatar = session.avatar;
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.firstName = token.firstName as string;
        session.user.lastName = token.lastName as string;
        session.user.avatar = token.avatar as string;
      }
      return session;
    },
  },
  events: {
    async signIn({ user }) {
      // Log sign in activity
      if (user?.id) {
        await prisma.activityLog.create({
          data: {
            userId: user.id,
            action: 'SIGN_IN',
            entity: 'User',
            entityId: user.id,
          },
        });
      }
    },
  },
});

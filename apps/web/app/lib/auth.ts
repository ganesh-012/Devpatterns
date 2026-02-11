

import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@repo/db/client";
import bcrypt from "bcrypt";
import GoogleProvider from "next-auth/providers/google";
import { NextAuthOptions } from 'next-auth';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. 'Sign in with...')
      name: "Credentials",
      // The credentials is used to generate a suitable form on the sign in page.
      // You can specify whatever fields you are expecting to be submitted.
      // e.g. domain, username, password, 2FA token, etc.
      // You can pass any HTML attribute to the <input> tag through the object.
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "jsmith@gmail.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials : Record<"email" | "password", string> | undefined): Promise<{ id: string; name: string; email: string; password: string | null; createdAt: Date; }>{
        // You need to provide your own logic here that takes the credentials
        // submitted and returns either a object representing a user or value
        // that is false/null if the credentials are invalid.
        // e.g. return { id: 1, name: 'J Smith', email: 'jsmith@example.com' }
        // You can also use the `req` object to obtain additional parameters
        // (i.e., the request IP address)
        console.log({ credentials }, "credentials in route.ts file");

        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing credentials")
        }

        const ExistingUser = await prisma.user.findUnique({
          where: {
            email: credentials?.email,
          },
        });

        if (!ExistingUser) {
          throw new Error("user not found,please register");
        }

        const passwordMatch = await bcrypt.compare(
          credentials.password,
          ExistingUser.password ?? ""
        );

        // If no error and we have user data, return it
        if (!passwordMatch) {
          throw new Error("Invalid credentials")
        }
        console.log('existing user is : ', ExistingUser);
        return ExistingUser   
      },
    }),
    GoogleProvider({
      clientId : process.env.GOOGLE_CLIENT_ID as string,
      clientSecret : process.env.GOOGLE_CLIENT_SECRET as string
    }),
  ],

  pages: {
    signIn: "/auth/login",
  },

  secret: process.env.NEXTAUTH_SECRET || "secret",
  session: {
    strategy: "jwt",
  },

  callbacks: {
    async signIn({ account, profile, user }) {
      console.log("signin callback : ", { account, profile, user });
      if (account?.provider === "google") {
        const ExistingUser = await prisma.user.findUnique({
          where: {
            email: profile?.email,
          },
        });

        if (!ExistingUser) {
          await prisma.user.create({
            data: {
              email : user.email || "",
              name : user.name || ""
            },
          });
        }
      }
      return true;
    },

    async jwt({ token, user, account, profile, isNewUser }) {
      console.log("jwt callback : ", {token, user, account, profile, isNewUser})
      if(user){
        token.id = user.id
      }
      return token
    },

    async session({ session, user, token }) {
      console.log("session callback :", { session, user, token });
      if (session.user) {
          session.user.id = (token.id ?? token.sub) as string
      }
      console.log("session.user :", session.user)
      return session
    },
  },
};
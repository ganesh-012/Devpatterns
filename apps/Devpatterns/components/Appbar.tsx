"use client"

import Image from 'next/image';
import { Button } from "@repo/ui/button";
import { useRouter } from "next/navigation";
import { signIn, signOut } from "next-auth/react";

export const Appbar = ({ user } : {user : string | null | undefined}) => {
  const router = useRouter();
  return (
    <div className="flex justify-between px-50 pt-1">
      <div className="flex flex-row justify-center">
        <Image src="/8_1sasa11.jpg" alt='logo'width={50} height={40} className="rounded-full" ></Image>
        <div className="text-lg flex flex-col justify-center font-medium">Devpatterns</div>
      </div>
      <div className="flex flex-row gap-4 justify-center pt-2">
        {user ? <Button
          onClick={() => router.push('/addpattern')}
          className="text-white bg-gray-800 hover:bg-white hover:text-gray-900  focus:outline-none focus:ring-4 focus:ring-gray-300 font-normal rounded-3xl text-lg px-4 py-1 me-2 mb-2"
        >
          Create Post
        </Button> : ''} 
        <Button
          onClick={user ? signOut : signIn}
          className="hover:bg-gray-900 hover:text-white focus:outline-none focus:ring-4 focus:ring-gray-300 font-normal rounded-2xl text-lg px-4 py-1 me-2 mb-2 border"
        >
          {user ? "Sign Out" : "Sign in"}
        </Button>
      </div>
    </div>
  );
};

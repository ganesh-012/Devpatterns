

import { Appbar } from "@/components/Appbar";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth"



export default async function Layout({ children } : { children : React.ReactNode}){
    const session = await getServerSession(authOptions)

    return (
        <>
            <Appbar user={session?.user?.name}></Appbar>
            {children}
        </>
    );
}
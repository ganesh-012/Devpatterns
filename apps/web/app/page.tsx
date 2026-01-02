import { getServerSession } from "next-auth";
import { Appbar } from "@/components/Appbar";
import { Header } from "@/components/Header"
import { authOptions } from "@/app/lib/auth";
import Patterns from "@/app/patterns/page";

export default async function Home({ searchParams }: { searchParams?: { query?: string }}) {

  const session = await getServerSession(authOptions)
  const response = await searchParams;
  const query = response?.query || "";

  return (
    <>
      <Appbar user={session?.user?.name}></Appbar>
      <Header></Header>
      <Patterns query={query}></Patterns>
    </>
  );
}

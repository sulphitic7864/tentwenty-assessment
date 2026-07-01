import { redirect } from "next/navigation";
import { getSessionUser } from "@/src/lib/auth";
import Navbar from "@/src/components/ui/Navbar";
import Footer from "../../components/ui/Footer";
import TimesheetTable from "../../components/ui/TimesheetTable";

export default async function Home() {
  const session = await getSessionUser();

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="">
      <Navbar />
      <div className="max-w-6xl mx-auto min-h-screen md:p-6 p-3">
        <TimesheetTable />
        <Footer />
      </div>
    </main>
  );
}

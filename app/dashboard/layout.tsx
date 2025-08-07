import SideNav from "../ui/dashboard/sidenav";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invoices | Acme Dashboard",
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full float-none md:w-64">
        <SideNav></SideNav>
      </div>
      <div className="flex-grow p-6 md:overflow-auto md:p-12">{children}</div>
    </div>
  );
};

export default Layout;

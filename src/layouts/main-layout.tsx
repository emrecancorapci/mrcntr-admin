import { Outlet } from "react-router";
import NavMenu from "./nav-menu";

export default function MainLayout() {
  return (
    <div className="dark flex flex-col size-full bg-background items-center justify-center">
      <div className="flex bg-primary w-full items-center justify-center">
        <header className="flex w-full justify-between max-w-7xl py-1 px-4">
          <h1 className="font-bold text-xl pt-2">MRCN.TR ADMIN PANEL</h1>
          <NavMenu />
        </header>
      </div>
      <main className="size-full max-w-7xl py-8">
        <Outlet />
      </main>
    </div>
  );
}

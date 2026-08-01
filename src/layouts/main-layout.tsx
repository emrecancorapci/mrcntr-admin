import { Logout01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Navigate, Outlet } from "react-router";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/stores/auth";
import NavMenu from "./nav-menu";

export default function MainLayout() {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="dark flex flex-col size-full bg-background items-center justify-center">
      <div className="flex bg-primary w-full items-center justify-center">
        <header className="flex w-full justify-between max-w-7xl py-1 px-4">
          <h1 className="font-bold text-xl pt-2">MRCN.TR ADMIN PANEL</h1>
          <NavMenu />
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={logout}
            aria-label="Sign out"
          >
            <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
          </Button>
        </header>
      </div>
      <main className="size-full max-w-7xl py-8">
        <Outlet />
      </main>
    </div>
  );
}

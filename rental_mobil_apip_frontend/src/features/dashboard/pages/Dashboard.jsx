import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectCurrentUser, logout } from "@/features/auth";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { logger } from "@/lib/logger";

/**
 * Dashboard Page - Protected Page
 * - Hanya bisa diakses setelah login
 * - Menampilkan info user
 * - Fungsi logout
 */
export const Dashboard = () => {
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    logger.info("User logged out", { email: user?.email });
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Selamat Datang!</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Nama: {user?.name}</p>
              <p className="text-sm text-slate-600">Email: {user?.email}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Login terakhir: {new Date().toLocaleString("id-ID")}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

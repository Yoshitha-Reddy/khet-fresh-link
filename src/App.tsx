import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import FarmerDashboard from "./pages/dashboard/FarmerDashboard";
import BuyerDashboard from "./pages/dashboard/BuyerDashboard";
import DeliveryDashboard from "./pages/dashboard/DeliveryDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/farmer/*" element={<ProtectedRoute roles={["farmer", "admin"]}><FarmerDashboard /></ProtectedRoute>} />
            <Route path="/buyer/*" element={<ProtectedRoute roles={["buyer", "admin"]}><BuyerDashboard /></ProtectedRoute>} />
            <Route path="/delivery/*" element={<ProtectedRoute roles={["delivery", "admin"]}><DeliveryDashboard /></ProtectedRoute>} />
            <Route path="/admin/*" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

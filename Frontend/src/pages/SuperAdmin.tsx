import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import API from "../api";
import SuperAdminPanel from "../components/SuperAdminPanel";
import OnboardClientModal from "../components/OnboardClientModal";

interface Client {
  id: number;
  name: string;
  users?: { name: string; email: string }[];
  subscriptions?: { plan: string }[];
}

export default function SuperAdmin() {
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);
  const [isOnboardClientOpen, setIsOnboardClientOpen] = useState(false);
  const [clientOrgName, setClientOrgName] = useState("");
  const [clientOrgCode, setClientOrgCode] = useState("");
  const [clientAdminName, setClientAdminName] = useState("");
  const [clientAdminEmail, setClientAdminEmail] = useState("");
  const [isOnboardingClient, setIsOnboardingClient] = useState(false);
  const [clientGeneratedCreds, setClientGeneratedCreds] = useState<{
    email: string;
    pass: string;
  } | null>(null);

  const fetchClients = useCallback(async () => {
    try {
      const { data } = await API.get<{ organizations: Client[] }>(
        "/superadmin/clients",
      );
      setClients(data.organizations);
    } catch (error) {
      console.error("Failed to fetch clients:", error);
    }
  }, []);

  useEffect(() => {
    void fetchClients();
  }, [fetchClients]);

  const handleOnboardClient = async (e: FormEvent) => {
    e.preventDefault();
    setIsOnboardingClient(true);
    try {
      const { data } = await API.post("/auth/onboard", {
        organizationName: clientOrgName.trim(),
        organizationCode: clientOrgCode.trim(),
        adminName: clientAdminName.trim(),
        adminEmail: clientAdminEmail.trim(),
      });
      setClientGeneratedCreds({ email: data.adminEmail, pass: data.tempPassword });
      setClientOrgName("");
      setClientOrgCode("");
      setClientAdminName("");
      setClientAdminEmail("");
      void fetchClients();
    } catch (error: any) {
      const fieldErrors = error.response?.data?.errors;
      const details = fieldErrors
        ? (Object.values(fieldErrors).flat() as string[]).join("\n")
        : "";
      window.alert(
        details ||
          error.response?.data?.message ||
          "Failed to onboard client.",
      );
    } finally {
      setIsOnboardingClient(false);
    }
  };

  const handleUpgrade = async (clientId: number) => {
    try {
      await API.put(`/superadmin/clients/${clientId}/upgrade`, { plan: "PRO" });
      void fetchClients();
    } catch (error) {
      console.error("Upgrade failed:", error);
      window.alert("Failed to upgrade plan.");
    }
  };

  const handleDelete = async (clientId: number) => {
    if (!window.confirm("Delete this organization and ALL its data? This cannot be undone.")) return;
    try {
      await API.delete(`/superadmin/clients/${clientId}`);
      void fetchClients();
    } catch (error) {
      console.error("Delete failed:", error);
      window.alert("Failed to delete organization.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-10">
      <div className="max-w-6xl mx-auto flex justify-end mb-2">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-red-600 transition"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>

      <SuperAdminPanel
        clients={clients}
        setIsOnboardClientOpen={setIsOnboardClientOpen}
        setClientGeneratedCreds={setClientGeneratedCreds}
        handleUpgrade={handleUpgrade}
        handleDelete={handleDelete}
      />

      <OnboardClientModal
        isOpen={isOnboardClientOpen}
        onClose={() => {
          setIsOnboardClientOpen(false);
          setClientGeneratedCreds(null);
        }}
        clientOrgName={clientOrgName}
        setClientOrgName={setClientOrgName}
        clientOrgCode={clientOrgCode}
        setClientOrgCode={setClientOrgCode}
        clientAdminName={clientAdminName}
        setClientAdminName={setClientAdminName}
        clientAdminEmail={clientAdminEmail}
        setClientAdminEmail={setClientAdminEmail}
        isOnboardingClient={isOnboardingClient}
        clientGeneratedCreds={clientGeneratedCreds}
        onSubmit={handleOnboardClient}
      />
    </div>
  );
}
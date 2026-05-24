import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  Shield,
  Zap,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Spinner } from "@/components/ui/spinner";

const COLORS = [
  "oklch(0.55 0.2 260)",
  "oklch(0.5 0.2 260)",
  "oklch(0.45 0.2 260)",
  "oklch(0.4 0.2 260)",
];

// Mock data for charts - in production, this would come from the backend
const monthlyData = [
  {
    month: "Jan",
    documentos: 120,
    verificados: 95,
    pendentes: 20,
    rejeitados: 5,
  },
  {
    month: "Fev",
    documentos: 145,
    verificados: 130,
    pendentes: 12,
    rejeitados: 3,
  },
  {
    month: "Mar",
    documentos: 168,
    verificados: 155,
    pendentes: 10,
    rejeitados: 3,
  },
  {
    month: "Abr",
    documentos: 192,
    verificados: 175,
    pendentes: 14,
    rejeitados: 3,
  },
  {
    month: "Mai",
    documentos: 210,
    verificados: 195,
    pendentes: 12,
    rejeitados: 3,
  },
  {
    month: "Jun",
    documentos: 245,
    verificados: 225,
    pendentes: 15,
    rejeitados: 5,
  },
];

const categoryData = [
  { name: "Certificados", value: 35 },
  { name: "Licenças", value: 25 },
  { name: "Contratos", value: 20 },
  { name: "Declarações", value: 10 },
  { name: "Outros", value: 10 },
];

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } =
    trpc.documents.stats.useQuery();
  const { data: recentDocs, isLoading: docsLoading } =
    trpc.documents.recent.useQuery();
  const { data: recentActivity, isLoading: activityLoading } =
    trpc.activity.recent.useQuery({ limit: 5 });

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-8 p-8">
      {/* Header com Logo */}
      <div className="space-y-6">
        <div className="flex flex-col items-center justify-center py-8 space-y-4">
          <div className="flex items-center justify-center h-20 w-20 bg-accent rounded-lg shadow-lg">
            <span className="text-4xl font-bold text-accent-foreground font-poppins">
              CP
            </span>
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight font-poppins">
              ChainProof Angola
            </h1>
            <p className="text-sm text-accent font-semibold mt-1">
              Plataforma de Verificação de Autenticidade
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              CEO: Remilson Bernardo | Co-fundador: Hélder Fernandes | Beren
              Group
            </p>
          </div>
        </div>
        <div className="border-t border-border"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Documentos
            </CardTitle>
            <FileText className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.total || 0}</div>
            <p className="text-xs text-muted-foreground">+12 este mês</p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Documentos Verificados
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.verified || 0}</div>
            <p className="text-xs text-muted-foreground">97.0% do total</p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.pending || 0}</div>
            <p className="text-xs text-muted-foreground">
              Aguardando verificação
            </p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejeitados</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.rejected || 0}</div>
            <p className="text-xs text-muted-foreground">Não autênticos</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Line Chart - Documentos ao longo do tempo */}
        <Card className="border-border bg-card col-span-1 md:col-span-2">
          <CardHeader>
            <CardTitle>Estatísticas de Verificações</CardTitle>
            <CardDescription>
              Documentos verificados ao longo dos últimos 6 meses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.2 0.01 260)"
                />
                <XAxis dataKey="month" stroke="oklch(0.7 0.02 260)" />
                <YAxis stroke="oklch(0.7 0.02 260)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.01 260)",
                    border: "1px solid oklch(0.2 0.01 260)",
                  }}
                  labelStyle={{ color: "oklch(0.95 0.01 0)" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="verificados"
                  stroke="oklch(0.55 0.2 260)"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="pendentes"
                  stroke="oklch(0.45 0.2 260)"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart - Categorias de Documentos */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Categorias de Documentos</CardTitle>
            <CardDescription>Distribuição por tipo</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.01 260)",
                    border: "1px solid oklch(0.2 0.01 260)",
                  }}
                  labelStyle={{ color: "oklch(0.95 0.01 0)" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Bar Chart - Status dos Documentos */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Status dos Documentos</CardTitle>
            <CardDescription>Distribuição por estado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={[
                  { status: "Verificado", count: stats?.verified || 0 },
                  { status: "Pendente", count: stats?.pending || 0 },
                  { status: "Rejeitado", count: stats?.rejected || 0 },
                ]}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.2 0.01 260)"
                />
                <XAxis dataKey="status" stroke="oklch(0.7 0.02 260)" />
                <YAxis stroke="oklch(0.7 0.02 260)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.01 260)",
                    border: "1px solid oklch(0.2 0.01 260)",
                  }}
                  labelStyle={{ color: "oklch(0.95 0.01 0)" }}
                />
                <Bar dataKey="count" fill="oklch(0.55 0.2 260)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Demonstração de Funcionamento */}
      <div className="space-y-4">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-accent" />
              Demonstração de Funcionamento
            </CardTitle>
            <CardDescription>
              Visualização do processo de verificação de autenticidade
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Processo de Verificação */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">
                  Fluxo de Verificação de Documentos
                </h4>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 text-center">
                    <div className="bg-blue-500/20 rounded-lg p-3 mb-2">
                      <FileText className="h-6 w-6 text-blue-400 mx-auto" />
                    </div>
                    <p className="text-xs font-semibold">1. Upload</p>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="bg-yellow-500/20 rounded-lg p-3 mb-2">
                      <Shield className="h-6 w-6 text-yellow-400 mx-auto" />
                    </div>
                    <p className="text-xs font-semibold">2. Análise</p>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="bg-green-500/20 rounded-lg p-3 mb-2">
                      <CheckCircle className="h-6 w-6 text-green-400 mx-auto" />
                    </div>
                    <p className="text-xs font-semibold">3. Verificação</p>
                  </div>
                </div>
              </div>

              {/* Taxa de Autenticidade */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Taxa de Autenticidade</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Documentos Autênticos</span>
                    <span className="font-semibold text-green-400">97.5%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: "97.5%" }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Documentos Fraudulentos</span>
                    <span className="font-semibold text-red-400">2.5%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{ width: "2.5%" }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Tempo de Processamento */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">
                  Tempo Médio de Processamento
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-accent">2.3s</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Análise Rápida
                    </p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-accent">4.1s</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Verificação Completa
                    </p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-accent">1.8s</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Blockchain
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico de Taxa de Sucesso */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Taxa de Sucesso de Verificação</CardTitle>
            <CardDescription>Últimos 12 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart
                data={[
                  { mes: "Jan", taxa: 94 },
                  { mes: "Fev", taxa: 95 },
                  { mes: "Mar", taxa: 96 },
                  { mes: "Abr", taxa: 96.5 },
                  { mes: "Mai", taxa: 97 },
                  { mes: "Jun", taxa: 97.5 },
                ]}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.2 0.01 260)"
                />
                <XAxis dataKey="mes" stroke="oklch(0.7 0.02 260)" />
                <YAxis stroke="oklch(0.7 0.02 260)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.01 260)",
                    border: "1px solid oklch(0.2 0.01 260)",
                  }}
                  labelStyle={{ color: "oklch(0.95 0.01 0)" }}
                  formatter={value => `${value}%`}
                />
                <Area
                  type="monotone"
                  dataKey="taxa"
                  stroke="oklch(0.55 0.2 260)"
                  fill="oklch(0.55 0.2 260)"
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Documents & Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Recent Documents */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Documentos Recentes</CardTitle>
            <CardDescription>Últimos documentos submetidos</CardDescription>
          </CardHeader>
          <CardContent>
            {docsLoading ? (
              <Spinner />
            ) : (
              <div className="space-y-4">
                {recentDocs?.map(doc => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium truncate">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(doc.createdAt).toLocaleDateString("pt-PT")}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        doc.status === "verificado"
                          ? "bg-green-500/20 text-green-400"
                          : doc.status === "pendente"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
            <CardDescription>Ações recentes no sistema</CardDescription>
          </CardHeader>
          <CardContent>
            {activityLoading ? (
              <Spinner />
            ) : (
              <div className="space-y-4">
                {recentActivity?.map(activity => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 border-b border-border pb-3 last:border-0"
                  >
                    <div className="mt-1 h-2 w-2 rounded-full bg-accent shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.createdAt).toLocaleDateString(
                          "pt-PT"
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

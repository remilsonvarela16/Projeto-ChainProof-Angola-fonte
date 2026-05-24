import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useState } from "react";

const COLORS = [
  "oklch(0.55 0.2 260)",
  "oklch(0.5 0.2 260)",
  "oklch(0.45 0.2 260)",
  "oklch(0.4 0.2 260)",
];

// Mock data for reports
const verificationTrend = [
  { mes: "Janeiro", verificados: 120, rejeitados: 8, pendentes: 12 },
  { mes: "Fevereiro", verificados: 145, rejeitados: 5, pendentes: 10 },
  { mes: "Março", verificados: 168, rejeitados: 7, pendentes: 8 },
  { mes: "Abril", verificados: 192, rejeitados: 6, pendentes: 9 },
  { mes: "Maio", verificados: 210, rejeitados: 5, pendentes: 7 },
  { mes: "Junho", verificados: 245, rejeitados: 8, pendentes: 10 },
];

const documentTypeStats = [
  { tipo: "Certificados", total: 450, verificados: 435, taxa: "96.7%" },
  { tipo: "Licenças", total: 320, verificados: 310, taxa: "96.9%" },
  { tipo: "Contratos", total: 280, verificados: 265, taxa: "94.6%" },
  { tipo: "Declarações", total: 195, verificados: 185, taxa: "94.9%" },
];

const verificationSpeed = [
  { periodo: "0-1h", documentos: 45 },
  { periodo: "1-4h", documentos: 120 },
  { periodo: "4-24h", documentos: 280 },
  { periodo: ">24h", documentos: 155 },
];

export default function Relatorios() {
  const [periodo, setPeriodo] = useState("6m");

  return (
    <div className="flex-1 space-y-8 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-poppins">
            Relatórios
          </h1>
          <p className="text-muted-foreground">
            Análise e estatísticas de verificações
          </p>
        </div>
        <Select value={periodo} onValueChange={setPeriodo}>
          <SelectTrigger className="w-48 bg-card border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="1m">Último mês</SelectItem>
            <SelectItem value="3m">Últimos 3 meses</SelectItem>
            <SelectItem value="6m">Últimos 6 meses</SelectItem>
            <SelectItem value="1y">Último ano</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Total Verificado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,245</div>
            <p className="text-xs text-muted-foreground">
              +12% vs período anterior
            </p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Taxa de Sucesso
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95.8%</div>
            <p className="text-xs text-muted-foreground">
              Documentos autênticos
            </p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2h</div>
            <p className="text-xs text-muted-foreground">Por documento</p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Rejeitados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">52</div>
            <p className="text-xs text-muted-foreground">4.2% do total</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Verification Trend */}
        <Card className="border-border bg-card md:col-span-2">
          <CardHeader>
            <CardTitle>Tendência de Verificações</CardTitle>
            <CardDescription>
              Documentos verificados, rejeitados e pendentes ao longo do tempo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={verificationTrend}>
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
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="verificados"
                  stackId="1"
                  stroke="oklch(0.55 0.2 260)"
                  fill="oklch(0.55 0.2 260 / 0.3)"
                />
                <Area
                  type="monotone"
                  dataKey="pendentes"
                  stackId="1"
                  stroke="oklch(0.45 0.2 260)"
                  fill="oklch(0.45 0.2 260 / 0.3)"
                />
                <Area
                  type="monotone"
                  dataKey="rejeitados"
                  stackId="1"
                  stroke="oklch(0.4 0.2 260)"
                  fill="oklch(0.4 0.2 260 / 0.3)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Document Type Statistics */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Estatísticas por Tipo</CardTitle>
            <CardDescription>Taxa de verificação por categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {documentTypeStats.map(type => (
                <div key={type.tipo} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{type.tipo}</span>
                    <span className="text-sm text-muted-foreground">
                      {type.taxa}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full"
                      style={{ width: type.taxa }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {type.verificados} de {type.total} verificados
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Verification Speed */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Velocidade de Verificação</CardTitle>
            <CardDescription>
              Distribuição de tempo de processamento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={verificationSpeed}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.2 0.01 260)"
                />
                <XAxis dataKey="periodo" stroke="oklch(0.7 0.02 260)" />
                <YAxis stroke="oklch(0.7 0.02 260)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.01 260)",
                    border: "1px solid oklch(0.2 0.01 260)",
                  }}
                  labelStyle={{ color: "oklch(0.95 0.01 0)" }}
                />
                <Bar dataKey="documentos" fill="oklch(0.55 0.2 260)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Statistics Table */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Estatísticas Detalhadas por Tipo de Documento</CardTitle>
          <CardDescription>Análise completa de verificações</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">
                    Tipo de Documento
                  </th>
                  <th className="text-center py-3 px-4 font-semibold">Total</th>
                  <th className="text-center py-3 px-4 font-semibold">
                    Verificados
                  </th>
                  <th className="text-center py-3 px-4 font-semibold">
                    Rejeitados
                  </th>
                  <th className="text-center py-3 px-4 font-semibold">
                    Taxa de Sucesso
                  </th>
                </tr>
              </thead>
              <tbody>
                {documentTypeStats.map(type => (
                  <tr
                    key={type.tipo}
                    className="border-b border-border hover:bg-muted/50"
                  >
                    <td className="py-3 px-4">{type.tipo}</td>
                    <td className="text-center py-3 px-4">{type.total}</td>
                    <td className="text-center py-3 px-4 text-green-400">
                      {type.verificados}
                    </td>
                    <td className="text-center py-3 px-4 text-red-400">
                      {type.total - type.verificados}
                    </td>
                    <td className="text-center py-3 px-4 font-semibold">
                      {type.taxa}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit2, Trash2, Plus, Search } from "lucide-react";
import { useState } from "react";

// Mock users data
const mockUsers = [
  {
    id: 1,
    name: "João Silva",
    email: "joao@chainproof.ao",
    role: "admin",
    status: "ativo",
    createdAt: new Date("2024-01-15"),
    lastLogin: new Date("2024-05-21"),
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria@chainproof.ao",
    role: "utilizador",
    status: "ativo",
    createdAt: new Date("2024-02-10"),
    lastLogin: new Date("2024-05-20"),
  },
  {
    id: 3,
    name: "Carlos Oliveira",
    email: "carlos@chainproof.ao",
    role: "utilizador",
    status: "ativo",
    createdAt: new Date("2024-03-05"),
    lastLogin: new Date("2024-05-19"),
  },
  {
    id: 4,
    name: "Ana Costa",
    email: "ana@chainproof.ao",
    role: "admin",
    status: "ativo",
    createdAt: new Date("2024-01-20"),
    lastLogin: new Date("2024-05-21"),
  },
];

export default function Utilizadores() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<
    "todos" | "admin" | "utilizador"
  >("todos");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "todos" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleBadge = (role: string) => {
    return role === "admin" ? (
      <Badge className="bg-accent/20 text-accent hover:bg-accent/30">
        Administrador
      </Badge>
    ) : (
      <Badge className="bg-muted text-muted-foreground hover:bg-muted">
        Utilizador
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    return status === "ativo" ? (
      <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/30">
        Ativo
      </Badge>
    ) : (
      <Badge className="bg-red-500/20 text-red-400 hover:bg-red-500/30">
        Inativo
      </Badge>
    );
  };

  return (
    <div className="flex-1 space-y-8 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-poppins">
            Utilizadores
          </h1>
          <p className="text-muted-foreground">
            Gerencie utilizadores e suas permissões
          </p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Plus className="mr-2 h-4 w-4" />
              Novo Utilizador
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Adicionar Novo Utilizador</DialogTitle>
              <DialogDescription>
                Crie uma nova conta de utilizador no sistema
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Nome Completo
                </label>
                <Input
                  placeholder="Nome do utilizador"
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Função</label>
                <Select>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Selecione uma função" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="utilizador">Utilizador</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                Criar Utilizador
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">
                Pesquisar
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Nome ou email..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-border"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <label className="text-sm font-medium mb-2 block">Função</label>
              <Select
                value={roleFilter}
                onValueChange={(value: any) => setRoleFilter(value)}
              >
                <SelectTrigger className="bg-input border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="admin">Administrador</SelectItem>
                  <SelectItem value="utilizador">Utilizador</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Utilizadores do Sistema</CardTitle>
          <CardDescription>
            {filteredUsers.length} utilizador(es) encontrado(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Função</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Último Acesso</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map(user => (
                  <TableRow
                    key={user.id}
                    className="border-border hover:bg-muted/50"
                  >
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="text-sm">{user.email}</TableCell>
                    <TableCell>{getRoleBadge(user.role)}</TableCell>
                    <TableCell>{getStatusBadge(user.status)}</TableCell>
                    <TableCell className="text-sm">
                      {user.lastLogin.toLocaleDateString("pt-PT")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-accent/20"
                          title="Editar"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-red-500/20"
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Permissions Info */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Níveis de Acesso</CardTitle>
          <CardDescription>Descrição das permissões por função</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <Badge className="bg-accent/20 text-accent">
                  Administrador
                </Badge>
              </h3>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>✓ Acesso total ao sistema</li>
                <li>✓ Gerir utilizadores</li>
                <li>✓ Aprovar/Rejeitar documentos</li>
                <li>✓ Aceder a relatórios</li>
                <li>✓ Configurar sistema</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <Badge className="bg-muted text-muted-foreground">
                  Utilizador
                </Badge>
              </h3>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>✓ Submeter documentos</li>
                <li>✓ Ver próprios documentos</li>
                <li>✓ Consultar status</li>
                <li>✗ Gerir utilizadores</li>
                <li>✗ Aceder a configurações</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

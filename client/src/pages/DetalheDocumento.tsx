import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Download, Eye } from "lucide-react";
import { useState } from "react";

// Mock document data - in production, this would come from the backend
const mockDocument = {
  id: 1,
  name: "Certificado de Registro.pdf",
  status: "verificado",
  createdAt: new Date("2024-05-15"),
  verifiedAt: new Date("2024-05-15"),
  documentHash: "a3b7f...9c2d8",
  verificationHash: "d5e8a...7f1b2",
  blockchainHash: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p",
  fileSize: 2456789,
  mimeType: "application/pdf",
  description: "Certificado de Registro da Empresa XYZ em Angola",
  verifiedBy: "Admin User",
  category: "Certificados",
  verificationNotes:
    "Documento verificado com sucesso. Autenticidade confirmada.",
  metadata: {
    issuer: "Ministério da Economia, Angola",
    issueDate: "2024-01-10",
    expiryDate: "2025-01-10",
    registrationNumber: "REG-2024-001245",
    companyName: "XYZ Empresa Lda.",
    taxId: "1234567890",
  },
};

export default function DetalheDocumento() {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(type);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verificado":
        return (
          <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/30">
            Verificado
          </Badge>
        );
      case "pendente":
        return (
          <Badge className="bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30">
            Pendente
          </Badge>
        );
      case "rejeitado":
        return (
          <Badge className="bg-red-500/20 text-red-400 hover:bg-red-500/30">
            Rejeitado
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="flex-1 space-y-8 p-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight font-poppins">
              {mockDocument.name}
            </h1>
            <p className="text-muted-foreground">
              ID do Documento: DOC-{mockDocument.id}
            </p>
          </div>
          <div className="flex gap-2">
            {getStatusBadge(mockDocument.status)}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Left Column - Document Info */}
        <div className="md:col-span-2 space-y-6">
          {/* Document Details */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Informações do Documento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Data de Submissão
                  </p>
                  <p className="text-lg font-semibold">
                    {mockDocument.createdAt.toLocaleDateString("pt-PT")}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Data de Verificação
                  </p>
                  <p className="text-lg font-semibold">
                    {mockDocument.verifiedAt?.toLocaleDateString("pt-PT") ||
                      "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Categoria
                  </p>
                  <p className="text-lg font-semibold">
                    {mockDocument.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Tamanho do Ficheiro
                  </p>
                  <p className="text-lg font-semibold">
                    {(mockDocument.fileSize / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Descrição
                </p>
                <p className="text-sm">{mockDocument.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Verification Details */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Detalhes da Verificação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Verificado por
                </p>
                <p className="text-sm">{mockDocument.verifiedBy}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Notas de Verificação
                </p>
                <p className="text-sm bg-muted/50 p-3 rounded-lg">
                  {mockDocument.verificationNotes}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tabs for Hash and Metadata */}
          <Tabs defaultValue="hashes" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-muted">
              <TabsTrigger value="hashes">Hashes de Verificação</TabsTrigger>
              <TabsTrigger value="metadata">Metadados</TabsTrigger>
            </TabsList>

            {/* Hashes Tab */}
            <TabsContent value="hashes">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Hashes de Verificação
                  </CardTitle>
                  <CardDescription>
                    Identificadores únicos para verificação de autenticidade
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Hash do Documento (SHA-256)
                    </label>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 bg-muted p-3 rounded-lg text-xs break-all font-mono">
                        {mockDocument.documentHash}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0"
                        onClick={() =>
                          copyToClipboard(mockDocument.documentHash, "document")
                        }
                      >
                        <Copy
                          className={`h-4 w-4 ${copiedHash === "document" ? "text-green-500" : ""}`}
                        />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Hash de Verificação
                    </label>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 bg-muted p-3 rounded-lg text-xs break-all font-mono">
                        {mockDocument.verificationHash}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0"
                        onClick={() =>
                          copyToClipboard(
                            mockDocument.verificationHash,
                            "verification"
                          )
                        }
                      >
                        <Copy
                          className={`h-4 w-4 ${copiedHash === "verification" ? "text-green-500" : ""}`}
                        />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Hash da Blockchain
                    </label>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 bg-muted p-3 rounded-lg text-xs break-all font-mono">
                        {mockDocument.blockchainHash}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0"
                        onClick={() =>
                          copyToClipboard(
                            mockDocument.blockchainHash,
                            "blockchain"
                          )
                        }
                      >
                        <Copy
                          className={`h-4 w-4 ${copiedHash === "blockchain" ? "text-green-500" : ""}`}
                        />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Metadata Tab */}
            <TabsContent value="metadata">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Metadados do Documento
                  </CardTitle>
                  <CardDescription>
                    Informações adicionais extraídas do documento
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {Object.entries(mockDocument.metadata).map(
                      ([key, value]) => (
                        <div key={key}>
                          <p className="text-sm font-medium text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </p>
                          <p className="text-sm font-semibold">{value}</p>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Actions */}
        <div className="space-y-4">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg">Ações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                <Eye className="mr-2 h-4 w-4" />
                Visualizar Documento
              </Button>
              <Button
                variant="outline"
                className="w-full border-border hover:bg-muted"
              >
                <Download className="mr-2 h-4 w-4" />
                Descarregar
              </Button>
            </CardContent>
          </Card>

          {/* Status Summary */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg">Resumo do Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                {getStatusBadge(mockDocument.status)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Autenticidade
                </span>
                <span className="text-sm font-semibold text-green-400">
                  Confirmada
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Cadeia de Verificação
                </span>
                <span className="text-sm font-semibold text-accent">
                  Válida
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Verification Chain */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg">Cadeia de Verificação</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="h-4 w-4 rounded-full bg-green-500" />
                    </div>
                    <div className="h-8 w-0.5 bg-border" />
                  </div>
                  <div className="pb-3">
                    <p className="text-sm font-semibold">Documento Submetido</p>
                    <p className="text-xs text-muted-foreground">
                      15/05/2024 10:23
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="h-4 w-4 rounded-full bg-green-500" />
                    </div>
                    <div className="h-8 w-0.5 bg-border" />
                  </div>
                  <div className="pb-3">
                    <p className="text-sm font-semibold">Hash Gerado</p>
                    <p className="text-xs text-muted-foreground">
                      15/05/2024 10:24
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="h-4 w-4 rounded-full bg-green-500" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      Documento Verificado
                    </p>
                    <p className="text-xs text-muted-foreground">
                      15/05/2024 10:25
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

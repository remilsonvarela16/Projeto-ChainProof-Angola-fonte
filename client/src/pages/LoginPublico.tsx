import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, QrCode, FileText } from "lucide-react";
import { useState } from "react";
import { getLoginUrl } from "@/const";

export default function LoginPublico() {
  const [documentId, setDocumentId] = useState("");
  const [verificationResult, setVerificationResult] = useState<any>(null);

  const handleVerifyById = () => {
    if (documentId.trim()) {
      // Mock verification result
      setVerificationResult({
        id: documentId,
        name: "Certificado de Registro.pdf",
        status: "verificado",
        verifiedDate: new Date().toLocaleDateString("pt-PT"),
        hash: "a3b7f...9c2d8",
        issuer: "Ministério da Economia, Angola",
        isValid: true,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex items-center justify-center h-12 w-12 bg-accent rounded-lg">
              <Shield className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight font-poppins">
                ChainProof
              </h1>
              <p className="text-sm text-accent font-semibold">ANGOLA</p>
            </div>
          </div>
          <p className="text-muted-foreground">
            Plataforma de Verificação de Autenticidade de Documentos
          </p>
        </div>

        {/* Main Card */}
        <Card className="border-border bg-card shadow-lg">
          <Tabs defaultValue="usuario" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-muted rounded-t-lg">
              <TabsTrigger value="usuario">Utilizador</TabsTrigger>
              <TabsTrigger value="visitante">
                Visitante - Verificação Pública
              </TabsTrigger>
            </TabsList>

            {/* Aba Utilizador */}
            <TabsContent value="usuario">
              <CardHeader>
                <CardTitle>Acesso de Utilizador</CardTitle>
                <CardDescription>
                  Faça login para gerir e submeter documentos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted/50 p-4 rounded-lg space-y-3">
                  <h3 className="font-semibold text-sm">
                    Funcionalidades Disponíveis:
                  </h3>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="text-accent">✓</span> Submeter documentos
                      para verificação
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-accent">✓</span> Acompanhar status
                      de verificação
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-accent">✓</span> Consultar histórico
                      de documentos
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-accent">✓</span> Descarregar
                      certificados de autenticidade
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={() => {
                    window.location.href = getLoginUrl();
                  }}
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                >
                  Fazer Login
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Não tem conta? Contacte-nos para criar uma conta de
                  utilizador.
                </p>
              </CardContent>
            </TabsContent>

            {/* Aba Visitante */}
            <TabsContent value="visitante">
              <CardHeader>
                <CardTitle>Verificação Pública</CardTitle>
                <CardDescription>
                  Verifique a autenticidade de um documento sem fazer login
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!verificationResult ? (
                  <>
                    {/* Opção 1: Verificar por ID */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Verificar por ID do Documento
                        </label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Ex: DOC-2024-001245"
                            value={documentId}
                            onChange={e => setDocumentId(e.target.value)}
                            className="bg-input border-border"
                          />
                          <Button
                            onClick={handleVerifyById}
                            className="bg-accent hover:bg-accent/90 text-accent-foreground"
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Verificar
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border"></div>
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="px-2 bg-card text-muted-foreground">
                          Ou
                        </span>
                      </div>
                    </div>

                    {/* Opção 2: Verificar por QR Code */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Verificar por QR Code
                        </label>
                        <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center gap-3 bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
                          <QrCode className="h-12 w-12 text-muted-foreground" />
                          <div className="text-center">
                            <p className="text-sm font-medium">
                              Aponte a câmara para o QR Code
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Ou clique para selecionar uma imagem
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                      <p className="text-sm text-blue-300">
                        <span className="font-semibold">ℹ️ Informação:</span> A
                        verificação pública permite apenas consultar o status de
                        autenticidade. Para mais detalhes, faça login como
                        utilizador.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Resultado da Verificação */}
                    <div
                      className={`p-4 rounded-lg border-2 ${verificationResult.isValid ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"}`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${verificationResult.isValid ? "bg-green-500/20" : "bg-red-500/20"}`}
                        >
                          <span
                            className={`text-lg ${verificationResult.isValid ? "text-green-400" : "text-red-400"}`}
                          >
                            {verificationResult.isValid ? "✓" : "✗"}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h3
                            className={`font-semibold ${verificationResult.isValid ? "text-green-400" : "text-red-400"}`}
                          >
                            {verificationResult.isValid
                              ? "Documento Verificado"
                              : "Documento Inválido"}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {verificationResult.isValid
                              ? "Este documento foi verificado e confirmado como autêntico."
                              : "Este documento não passou na verificação de autenticidade."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Detalhes */}
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted/50 p-3 rounded-lg">
                          <p className="text-xs text-muted-foreground mb-1">
                            ID do Documento
                          </p>
                          <p className="font-semibold text-sm">
                            {verificationResult.id}
                          </p>
                        </div>
                        <div className="bg-muted/50 p-3 rounded-lg">
                          <p className="text-xs text-muted-foreground mb-1">
                            Data de Verificação
                          </p>
                          <p className="font-semibold text-sm">
                            {verificationResult.verifiedDate}
                          </p>
                        </div>
                        <div className="bg-muted/50 p-3 rounded-lg col-span-2">
                          <p className="text-xs text-muted-foreground mb-1">
                            Nome do Documento
                          </p>
                          <p className="font-semibold text-sm">
                            {verificationResult.name}
                          </p>
                        </div>
                        <div className="bg-muted/50 p-3 rounded-lg col-span-2">
                          <p className="text-xs text-muted-foreground mb-1">
                            Entidade Emissora
                          </p>
                          <p className="font-semibold text-sm">
                            {verificationResult.issuer}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => {
                        setVerificationResult(null);
                        setDocumentId("");
                      }}
                      variant="outline"
                      className="w-full border-border hover:bg-muted"
                    >
                      Verificar Outro Documento
                    </Button>
                  </>
                )}
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-muted-foreground space-y-2">
          <p>
            © 2024 ChainProof Angola - Plataforma de Verificação de
            Autenticidade
          </p>
          <p>
            Fundador: João Silva |{" "}
            <a href="#" className="hover:text-foreground transition-colors">
              Privacidade
            </a>{" "}
            |{" "}
            <a href="#" className="hover:text-foreground transition-colors">
              Termos
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

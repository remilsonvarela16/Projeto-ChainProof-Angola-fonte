import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MessageSquare, BookOpen, HelpCircle } from "lucide-react";

export default function Suporte() {
  return (
    <div className="flex-1 space-y-8 p-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-poppins">
          Suporte Técnico e Ajuda
        </h1>
        <p className="text-muted-foreground">
          Encontre respostas e contacte-nos para assistência
        </p>
      </div>

      <Tabs defaultValue="faq" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted">
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="manual">Manual de Instruções</TabsTrigger>
          <TabsTrigger value="contacto">Contacto</TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Perguntas Frequentes</CardTitle>
              <CardDescription>
                Respostas às dúvidas mais comuns
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                {
                  question: "Como submeter um documento para verificação?",
                  answer:
                    "Aceda à página 'Documentos', clique em 'Novo Documento' e selecione o ficheiro PDF que deseja verificar. O sistema gerará automaticamente um hash de verificação.",
                },
                {
                  question:
                    "Quanto tempo demora a verificação de um documento?",
                  answer:
                    "A maioria dos documentos é verificada em menos de 5 minutos. Documentos complexos podem demorar até 24 horas.",
                },
                {
                  question:
                    "Como posso verificar a autenticidade de um documento sem fazer login?",
                  answer:
                    "Utilize a opção 'Verificação Pública' na página de login. Pode verificar documentos usando o ID ou QR code.",
                },
                {
                  question: "O que significa 'Documento Verificado'?",
                  answer:
                    "Significa que o documento passou em todas as verificações de autenticidade e foi registado na blockchain.",
                },
                {
                  question:
                    "Posso descarregar um certificado de autenticidade?",
                  answer:
                    "Sim, após a verificação bem-sucedida, pode descarregar o certificado na página de detalhes do documento.",
                },
                {
                  question: "Como funciona a verificação por QR code?",
                  answer:
                    "Cada documento verificado recebe um QR code único. Pode escanear este código para verificar rapidamente a autenticidade.",
                },
                {
                  question: "Quais são os formatos de ficheiro aceites?",
                  answer:
                    "Aceitamos PDF, DOCX, JPG, PNG e outros formatos comuns. O tamanho máximo é 50MB.",
                },
                {
                  question: "Como posso recuperar a minha senha?",
                  answer:
                    "Clique em 'Esqueceu a senha?' na página de login e siga as instruções enviadas para o seu email.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="border-b border-border last:border-b-0 pb-4 last:pb-0"
                >
                  <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-accent" />
                    {item.question}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.answer}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Manual Tab */}
        <TabsContent value="manual" className="space-y-6">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Manual de Instruções
              </CardTitle>
              <CardDescription>
                Guia completo de utilização da plataforma
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                {
                  title: "1. Começar",
                  steps: [
                    "Aceda ao site da ChainProof Angola",
                    "Clique em 'Fazer Login' para aceder com a sua conta",
                    "Se não tem conta, contacte-nos para criar uma",
                  ],
                },
                {
                  title: "2. Submeter um Documento",
                  steps: [
                    "Navegue até à página 'Documentos'",
                    "Clique no botão 'Novo Documento'",
                    "Selecione o ficheiro que deseja verificar",
                    "Adicione uma descrição (opcional)",
                    "Clique em 'Submeter para Verificação'",
                  ],
                },
                {
                  title: "3. Acompanhar Verificação",
                  steps: [
                    "Aceda ao Dashboard para ver o status geral",
                    "Clique em 'Documentos' para ver a lista completa",
                    "Clique num documento para ver detalhes e histórico",
                    "Receba notificações quando o status muda",
                  ],
                },
                {
                  title: "4. Descarregar Certificado",
                  steps: [
                    "Abra o documento verificado",
                    "Clique no botão 'Descarregar'",
                    "O certificado será guardado no seu computador",
                    "Pode partilhar o certificado com terceiros",
                  ],
                },
                {
                  title: "5. Verificação Pública",
                  steps: [
                    "Aceda à página de login",
                    "Clique na aba 'Visitante - Verificação Pública'",
                    "Introduza o ID do documento ou escaneie o QR code",
                    "Veja o resultado da verificação",
                  ],
                },
              ].map((section, index) => (
                <div key={index} className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-base mb-3">
                    {section.title}
                  </h3>
                  <ol className="space-y-2">
                    {section.steps.map((step, stepIndex) => (
                      <li
                        key={stepIndex}
                        className="text-sm text-muted-foreground flex gap-3"
                      >
                        <span className="font-semibold text-accent min-w-fit">
                          {stepIndex + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mt-6">
                <p className="text-sm text-blue-300">
                  <span className="font-semibold">💡 Dica:</span> Pode
                  descarregar este manual em PDF clicando no botão abaixo.
                </p>
              </div>

              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                Descarregar Manual em PDF
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contacto Tab */}
        <TabsContent value="contacto" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Contact Info */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Informações de Contacto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Email</p>
                    <p className="text-sm text-muted-foreground">
                      suporte@chainproof.ao
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Telefone</p>
                    <p className="text-sm text-muted-foreground">
                      +244 222 123 456
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Chat ao Vivo</p>
                    <p className="text-sm text-muted-foreground">
                      Disponível de 2ª a 6ª, 9h-17h
                    </p>
                  </div>
                </div>

                <div className="bg-muted/50 p-3 rounded-lg mt-4">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold">Tempo de Resposta:</span>{" "}
                    Respondemos a todos os emails em menos de 24 horas.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Form */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Enviar Mensagem</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Nome</label>
                  <Input
                    placeholder="Seu nome"
                    className="bg-input border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    className="bg-input border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Assunto
                  </label>
                  <Input
                    placeholder="Assunto da mensagem"
                    className="bg-input border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Mensagem
                  </label>
                  <Textarea
                    placeholder="Descreva o seu problema ou dúvida..."
                    className="bg-input border-border min-h-24"
                  />
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  Enviar Mensagem
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Support Hours */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Horário de Suporte</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="font-semibold text-sm mb-3">
                    Suporte por Email
                  </p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Segunda a Sexta: 8h - 18h</p>
                    <p>Sábado: 9h - 13h</p>
                    <p>Domingo: Fechado</p>
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-sm mb-3">Chat ao Vivo</p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Segunda a Sexta: 9h - 17h</p>
                    <p>Sábado: Fechado</p>
                    <p>Domingo: Fechado</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* About Section */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Sobre a Empresa e Fundadores</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex gap-4">
              <div className="h-24 w-24 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-bold text-accent">RB</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Remilson Bernardo</h3>
                <p className="text-sm text-accent font-semibold mb-2">CEO</p>
                <p className="text-sm text-muted-foreground">
                  Líder estratégico com experiência em tecnologia blockchain e
                  verificação de documentos. Visionário na transformação digital
                  em Angola.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-semibold mb-1">
                  Co-fundador: Hélder Fernandes
                </p>
                <p className="text-sm text-muted-foreground">
                  Especialista em segurança de documentos e criptografia.
                  Responsável pela arquitetura técnica da plataforma ChainProof
                  Angola.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-1">
                  Empresa: Beren Group
                </p>
                <p className="text-sm text-muted-foreground">
                  Grupo de tecnologia focado em soluções inovadoras de
                  verificação e autenticação de documentos em Angola e na
                  África.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-1">Missão</p>
                <p className="text-sm text-muted-foreground">
                  Tornar a verificação de autenticidade de documentos acessível,
                  segura e confiável para todos em Angola.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-1">Visão</p>
                <p className="text-sm text-muted-foreground">
                  Ser a plataforma líder de verificação de documentos na África
                  Lusófona, promovendo confiança e segurança nas transações
                  digitais.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

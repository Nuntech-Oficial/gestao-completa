"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Settings,
  Users,
  MessageSquare,
  Bot,
  Building2,
  Clock,
  Bell,
  Zap,
  Instagram,
  Facebook,
  MessageCircle,
  Save,
  Plus,
  Trash2,
  Edit,
} from "lucide-react"

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState("geral")

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
            <p className="text-muted-foreground">Gerencie as configurações do sistema</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Save className="mr-2 h-4 w-4" />
            Salvar Alterações
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
            <TabsTrigger value="geral" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Geral</span>
            </TabsTrigger>
            <TabsTrigger value="usuarios" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Usuários</span>
            </TabsTrigger>
            <TabsTrigger value="canais" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Canais</span>
            </TabsTrigger>
            <TabsTrigger value="chatbot" className="flex items-center gap-2">
              <Bot className="h-4 w-4" />
              <span className="hidden sm:inline">Chatbot</span>
            </TabsTrigger>
            <TabsTrigger value="departamentos" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              <span className="hidden sm:inline">Depto</span>
            </TabsTrigger>
            <TabsTrigger value="horarios" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="hidden sm:inline">Horários</span>
            </TabsTrigger>
            <TabsTrigger value="notificacoes" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notif</span>
            </TabsTrigger>
            <TabsTrigger value="integracoes" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              <span className="hidden sm:inline">Integr</span>
            </TabsTrigger>
          </TabsList>

          {/* Configurações Gerais */}
          <TabsContent value="geral" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações Gerais</CardTitle>
                <CardDescription>Configurações básicas do sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="empresa">Nome da Empresa</Label>
                    <Input id="empresa" placeholder="Digite o nome da empresa" defaultValue="Minha Empresa LTDA" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cnpj">CNPJ</Label>
                    <Input id="cnpj" placeholder="00.000.000/0000-00" defaultValue="12.345.678/0001-90" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endereco">Endereço</Label>
                  <Input id="endereco" placeholder="Endereço completo" defaultValue="Rua das Flores, 123 - Centro" />
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input id="telefone" placeholder="(11) 99999-9999" defaultValue="(11) 98765-4321" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="contato@empresa.com"
                      defaultValue="contato@minhaempresa.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="site">Website</Label>
                    <Input id="site" placeholder="www.empresa.com" defaultValue="www.minhaempresa.com" />
                  </div>
                </div>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Configurações do Sistema</h3>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Modo Escuro</Label>
                      <p className="text-sm text-muted-foreground">Ativar tema escuro por padrão</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificações Push</Label>
                      <p className="text-sm text-muted-foreground">Receber notificações no navegador</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Auto-backup</Label>
                      <p className="text-sm text-muted-foreground">Backup automático dos dados</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Configurações de Usuários */}
          <TabsContent value="usuarios" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Usuários e Permissões</CardTitle>
                  <CardDescription>Gerencie usuários e suas permissões</CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Novo Usuário
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { nome: "João Silva", email: "joao@empresa.com", perfil: "Admin", status: "Ativo" },
                    { nome: "Maria Santos", email: "maria@empresa.com", perfil: "SDR", status: "Ativo" },
                    { nome: "Pedro Costa", email: "pedro@empresa.com", perfil: "Estoquista", status: "Inativo" },
                  ].map((usuario, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="space-y-1">
                        <p className="font-medium">{usuario.nome}</p>
                        <p className="text-sm text-muted-foreground">{usuario.email}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={usuario.perfil === "Admin" ? "default" : "secondary"}>{usuario.perfil}</Badge>
                        <Badge variant={usuario.status === "Ativo" ? "default" : "destructive"}>{usuario.status}</Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Configurações de Canais */}
          <TabsContent value="canais" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-green-600" />
                    WhatsApp
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <Badge className="bg-green-100 text-green-800">Conectado</Badge>
                  </div>
                  <div className="space-y-2">
                    <Label>Número</Label>
                    <Input defaultValue="+55 11 98765-4321" />
                  </div>
                  <div className="space-y-2">
                    <Label>Token API</Label>
                    <Input type="password" defaultValue="••••••••••••••••" />
                  </div>
                  <Button className="w-full">Reconectar</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Instagram className="h-5 w-5 text-pink-600" />
                    Instagram
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <Badge className="bg-green-100 text-green-800">Conectado</Badge>
                  </div>
                  <div className="space-y-2">
                    <Label>Usuário</Label>
                    <Input defaultValue="@minhaempresa" />
                  </div>
                  <div className="space-y-2">
                    <Label>Token API</Label>
                    <Input type="password" defaultValue="••••••••••••••••" />
                  </div>
                  <Button className="w-full">Reconectar</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Facebook className="h-5 w-5 text-blue-600" />
                    Facebook
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <Badge variant="destructive">Desconectado</Badge>
                  </div>
                  <div className="space-y-2">
                    <Label>Página</Label>
                    <Input placeholder="Nome da página" />
                  </div>
                  <div className="space-y-2">
                    <Label>Token API</Label>
                    <Input type="password" placeholder="Cole o token aqui" />
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    Conectar
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Configurações de Chatbot */}
          <TabsContent value="chatbot" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações do Chatbot</CardTitle>
                <CardDescription>Configure as respostas automáticas e fluxos do chatbot</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Chatbot Ativo</Label>
                    <p className="text-sm text-muted-foreground">Ativar respostas automáticas</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Mensagens Automáticas</h3>
                  <div className="space-y-2">
                    <Label>Mensagem de Boas-vindas</Label>
                    <Input defaultValue="Olá! Como posso ajudá-lo hoje?" />
                  </div>
                  <div className="space-y-2">
                    <Label>Mensagem Fora do Horário</Label>
                    <Input defaultValue="Estamos fora do horário de atendimento. Retornaremos em breve!" />
                  </div>
                  <div className="space-y-2">
                    <Label>Tempo de Resposta (segundos)</Label>
                    <Input type="number" defaultValue="5" />
                  </div>
                </div>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Palavras-chave</h3>
                  <div className="flex flex-wrap gap-2">
                    {["vendas", "suporte", "preço", "produto", "entrega"].map((palavra) => (
                      <Badge key={palavra} variant="secondary" className="cursor-pointer">
                        {palavra} <Trash2 className="ml-1 h-3 w-3" />
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input placeholder="Nova palavra-chave" />
                    <Button>Adicionar</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Outras abas continuariam aqui... */}
          <TabsContent value="departamentos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Departamentos</CardTitle>
                <CardDescription>Configure os departamentos da empresa</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Vendas", "Suporte", "Financeiro", "Estoque"].map((dept, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                      <span className="font-medium">{dept}</span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Button className="w-full bg-transparent" variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Adicionar Departamento
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="horarios" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Horários de Funcionamento</CardTitle>
                <CardDescription>Configure os horários de atendimento</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"].map((dia, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Switch defaultChecked={index < 5} />
                      <span className="w-20">{dia}</span>
                    </div>
                    <div className="flex gap-2">
                      <Input type="time" defaultValue="08:00" className="w-24" />
                      <span>às</span>
                      <Input type="time" defaultValue="18:00" className="w-24" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notificacoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notificações</CardTitle>
                <CardDescription>Configure as notificações do sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Novo atendimento", "Mensagem recebida", "Cliente aguardando", "Estoque baixo", "Meta atingida"].map(
                  (notif, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span>{notif}</span>
                      <Switch defaultChecked />
                    </div>
                  ),
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integracoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Integrações</CardTitle>
                <CardDescription>Configure integrações com sistemas externos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { nome: "ERP Sistema", status: "Conectado", tipo: "API" },
                  { nome: "Gateway Pagamento", status: "Desconectado", tipo: "Webhook" },
                  { nome: "E-mail Marketing", status: "Conectado", tipo: "API" },
                ].map((integ, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                      <p className="font-medium">{integ.nome}</p>
                      <p className="text-sm text-muted-foreground">{integ.tipo}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={integ.status === "Conectado" ? "default" : "destructive"}>{integ.status}</Badge>
                      <Button size="sm" variant="outline">
                        Configurar
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

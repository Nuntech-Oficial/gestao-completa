"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Bell,
  Mail,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  Info,
  X,
  Settings,
  Calendar,
  Send,
} from "lucide-react"

const notificacoes = [
  {
    id: "1",
    tipo: "ticket",
    titulo: "Novo ticket #1234 atribuído",
    descricao: "Cliente: João Silva - Problema com produto",
    tempo: "2 minutos atrás",
    lida: false,
    prioridade: "alta",
    canal: "whatsapp",
  },
  {
    id: "2",
    tipo: "sla",
    titulo: "SLA próximo do limite",
    descricao: "Ticket #1230 - Restam 15 minutos",
    tempo: "5 minutos atrás",
    lida: false,
    prioridade: "critica",
    canal: "sistema",
  },
  {
    id: "3",
    tipo: "resposta",
    titulo: "Cliente respondeu ticket #1230",
    descricao: "Nova mensagem recebida via Instagram",
    tempo: "8 minutos atrás",
    lida: true,
    prioridade: "media",
    canal: "instagram",
  },
  {
    id: "4",
    tipo: "sistema",
    titulo: "Backup concluído com sucesso",
    descricao: "Backup automático realizado às 02:00",
    tempo: "2 horas atrás",
    lida: true,
    prioridade: "baixa",
    canal: "sistema",
  },
]

const agendamentos = [
  {
    id: "1",
    titulo: "Follow-up Cliente Premium",
    descricao: "Entrar em contato com clientes premium sem resposta há 3 dias",
    agendado: "2024-01-15 14:00",
    status: "ativo",
    canal: "whatsapp",
  },
  {
    id: "2",
    titulo: "Relatório Semanal",
    descricao: "Enviar relatório de performance para gerência",
    agendado: "2024-01-19 09:00",
    status: "ativo",
    canal: "email",
  },
]

export default function NotificacoesPage() {
  const [configuracoes, setConfiguracoes] = useState({
    emailTickets: true,
    emailResumo: true,
    pushNovos: true,
    pushSLA: true,
    whatsappFollow: false,
  })

  const [novoAgendamento, setNovoAgendamento] = useState({
    titulo: "",
    descricao: "",
    data: "",
    hora: "",
    canal: "email",
  })

  const marcarComoLida = (id: string) => {
    console.log(`Marcando notificação ${id} como lida`)
  }

  const removerNotificacao = (id: string) => {
    console.log(`Removendo notificação ${id}`)
  }

  const criarAgendamento = () => {
    console.log("Criando agendamento:", novoAgendamento)
    setNovoAgendamento({ titulo: "", descricao: "", data: "", hora: "", canal: "email" })
  }

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case "critica":
        return "destructive"
      case "alta":
        return "default"
      case "media":
        return "secondary"
      case "baixa":
        return "outline"
      default:
        return "secondary"
    }
  }

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case "ticket":
        return <MessageSquare className="h-4 w-4" />
      case "sla":
        return <AlertTriangle className="h-4 w-4" />
      case "resposta":
        return <Mail className="h-4 w-4" />
      case "sistema":
        return <Info className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Central de Notificações</h2>
        <Button>
          <Settings className="h-4 w-4 mr-2" />
          Configurações
        </Button>
      </div>

      <Tabs defaultValue="caixa" className="space-y-4">
        <TabsList>
          <TabsTrigger value="caixa">Caixa de Entrada</TabsTrigger>
          <TabsTrigger value="agendamentos">Agendamentos</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="caixa" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notificações Recentes</CardTitle>
              <CardDescription>
                {notificacoes.filter((n) => !n.lida).length} não lidas de {notificacoes.length} total
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notificacoes.map((notificacao) => (
                  <div
                    key={notificacao.id}
                    className={`flex items-start gap-4 p-4 border rounded-lg ${!notificacao.lida ? "bg-muted/50" : ""}`}
                  >
                    <div className="flex-shrink-0 mt-1">{getTipoIcon(notificacao.tipo)}</div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{notificacao.titulo}</h4>
                        <Badge variant={getPrioridadeColor(notificacao.prioridade)} className="text-xs">
                          {notificacao.prioridade}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {notificacao.canal}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{notificacao.descricao}</p>
                      <p className="text-xs text-muted-foreground">{notificacao.tempo}</p>
                    </div>
                    <div className="flex gap-2">
                      {!notificacao.lida && (
                        <Button size="sm" variant="ghost" onClick={() => marcarComoLida(notificacao.id)}>
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" onClick={() => removerNotificacao(notificacao.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="agendamentos" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Agendamentos Ativos</CardTitle>
                <CardDescription>Notificações programadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agendamentos.map((agendamento) => (
                    <div key={agendamento.id} className="flex items-start gap-4 p-4 border rounded-lg">
                      <Clock className="h-4 w-4 mt-1 text-muted-foreground" />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-medium">{agendamento.titulo}</h4>
                        <p className="text-sm text-muted-foreground">{agendamento.descricao}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {agendamento.agendado}
                          <Badge variant="outline" className="text-xs">
                            {agendamento.canal}
                          </Badge>
                        </div>
                      </div>
                      <Badge variant={agendamento.status === "ativo" ? "default" : "secondary"}>
                        {agendamento.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Novo Agendamento</CardTitle>
                <CardDescription>Programar nova notificação</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="titulo">Título</Label>
                  <Input
                    id="titulo"
                    value={novoAgendamento.titulo}
                    onChange={(e) => setNovoAgendamento((prev) => ({ ...prev, titulo: e.target.value }))}
                    placeholder="Ex: Follow-up cliente"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    value={novoAgendamento.descricao}
                    onChange={(e) => setNovoAgendamento((prev) => ({ ...prev, descricao: e.target.value }))}
                    placeholder="Descreva a ação a ser executada"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="data">Data</Label>
                    <Input
                      id="data"
                      type="date"
                      value={novoAgendamento.data}
                      onChange={(e) => setNovoAgendamento((prev) => ({ ...prev, data: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hora">Hora</Label>
                    <Input
                      id="hora"
                      type="time"
                      value={novoAgendamento.hora}
                      onChange={(e) => setNovoAgendamento((prev) => ({ ...prev, hora: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="canal">Canal</Label>
                  <Select
                    value={novoAgendamento.canal}
                    onValueChange={(value) => setNovoAgendamento((prev) => ({ ...prev, canal: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="push">Push</SelectItem>
                      <SelectItem value="sistema">Sistema</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={criarAgendamento} className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Agendar Notificação
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Notificações por Email</CardTitle>
                <CardDescription>Configure quando receber emails</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Atualizações de ticket</Label>
                    <p className="text-sm text-muted-foreground">Receber email quando tickets forem atualizados</p>
                  </div>
                  <Switch
                    checked={configuracoes.emailTickets}
                    onCheckedChange={(checked) => setConfiguracoes((prev) => ({ ...prev, emailTickets: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Resumo diário</Label>
                    <p className="text-sm text-muted-foreground">Relatório diário de atividades por email</p>
                  </div>
                  <Switch
                    checked={configuracoes.emailResumo}
                    onCheckedChange={(checked) => setConfiguracoes((prev) => ({ ...prev, emailResumo: checked }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notificações Push</CardTitle>
                <CardDescription>Configure notificações do navegador</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Novo atendimento</Label>
                    <p className="text-sm text-muted-foreground">Notificar quando novo atendimento for atribuído</p>
                  </div>
                  <Switch
                    checked={configuracoes.pushNovos}
                    onCheckedChange={(checked) => setConfiguracoes((prev) => ({ ...prev, pushNovos: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Alertas de SLA</Label>
                    <p className="text-sm text-muted-foreground">Notificar quando SLA estiver próximo do limite</p>
                  </div>
                  <Switch
                    checked={configuracoes.pushSLA}
                    onCheckedChange={(checked) => setConfiguracoes((prev) => ({ ...prev, pushSLA: checked }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>WhatsApp Business</CardTitle>
                <CardDescription>Configurações de follow-up automático</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Follow-up automático</Label>
                    <p className="text-sm text-muted-foreground">Enviar mensagens de follow-up via WhatsApp</p>
                  </div>
                  <Switch
                    checked={configuracoes.whatsappFollow}
                    onCheckedChange={(checked) => setConfiguracoes((prev) => ({ ...prev, whatsappFollow: checked }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Horários de Funcionamento</CardTitle>
                <CardDescription>Definir quando receber notificações</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Início</Label>
                    <Input type="time" defaultValue="08:00" />
                  </div>
                  <div className="space-y-2">
                    <Label>Fim</Label>
                    <Input type="time" defaultValue="18:00" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Dias da semana</Label>
                  <div className="flex gap-2">
                    {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((dia) => (
                      <Button key={dia} variant="outline" size="sm">
                        {dia}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

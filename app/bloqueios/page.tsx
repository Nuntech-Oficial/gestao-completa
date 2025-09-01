"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Trash2, AlertTriangle, Bot, User } from "lucide-react"

const contatosBloqueados = [
  {
    id: 1,
    contato: "+55 11 99999-9999",
    nome: "João Spam",
    motivo: "Spam repetitivo",
    canal: "WhatsApp",
    data: "2024-06-15",
    ativo: true,
  },
  {
    id: 2,
    contato: "@usuario_fake",
    nome: "Perfil Fake",
    motivo: "Perfil falso",
    canal: "Instagram",
    data: "2024-06-10",
    ativo: true,
  },
  {
    id: 3,
    contato: "spam@email.com",
    nome: "Email Spam",
    motivo: "Conteúdo inadequado",
    canal: "Email",
    data: "2024-06-08",
    ativo: false,
  },
]

const botsBloqueados = [
  {
    id: 1,
    identificador: "bot_spam_001",
    descricao: "Bot de spam automático",
    padroes: ["mensagem repetitiva", "links suspeitos"],
    data: "2024-06-12",
    ativo: true,
  },
  {
    id: 2,
    identificador: "scraper_bot",
    descricao: "Bot de coleta de dados",
    padroes: ["requisições em massa", "user-agent suspeito"],
    data: "2024-06-05",
    ativo: true,
  },
]

const termosBloqueados = [
  { id: 1, termo: "viagra", categoria: "Medicamentos", acao: "Bloquear mensagem", data: "2024-06-01", ativo: true },
  {
    id: 2,
    termo: "ganhe dinheiro fácil",
    categoria: "Spam financeiro",
    acao: "Marcar como spam",
    data: "2024-05-28",
    ativo: true,
  },
  {
    id: 3,
    termo: "clique aqui",
    categoria: "Links suspeitos",
    acao: "Revisar manualmente",
    data: "2024-05-25",
    ativo: false,
  },
]

export default function BloqueiosPage() {
  const [activeTab, setActiveTab] = useState("contatos")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [tipoDialog, setTipoDialog] = useState("")

  const abrirDialog = (tipo) => {
    setTipoDialog(tipo)
    setIsDialogOpen(true)
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Bloqueios</h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Search className="mr-2 h-4 w-4" />
            Buscar
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contatos Bloqueados</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contatosBloqueados.filter((c) => c.ativo).length}</div>
            <p className="text-xs text-muted-foreground">Ativos de {contatosBloqueados.length} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bots Bloqueados</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{botsBloqueados.filter((b) => b.ativo).length}</div>
            <p className="text-xs text-muted-foreground">Ativos de {botsBloqueados.length} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Termos Bloqueados</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{termosBloqueados.filter((t) => t.ativo).length}</div>
            <p className="text-xs text-muted-foreground">Ativos de {termosBloqueados.length} total</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="contatos">Contatos</TabsTrigger>
          <TabsTrigger value="bots">Bots</TabsTrigger>
          <TabsTrigger value="termos">Termos</TabsTrigger>
        </TabsList>

        <TabsContent value="contatos" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Contatos Bloqueados</CardTitle>
                  <CardDescription>Gerencie contatos que foram bloqueados no sistema</CardDescription>
                </div>
                <Button onClick={() => abrirDialog("contato")}>
                  <Plus className="mr-2 h-4 w-4" />
                  Bloquear Contato
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contatosBloqueados.map((contato) => (
                  <div key={contato.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{contato.contato}</p>
                        <Badge variant={contato.ativo ? "destructive" : "secondary"}>
                          {contato.ativo ? "Bloqueado" : "Inativo"}
                        </Badge>
                        <Badge variant="outline">{contato.canal}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{contato.nome}</p>
                      <p className="text-xs text-muted-foreground">
                        Motivo: {contato.motivo} • {contato.data}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        {contato.ativo ? "Desbloquear" : "Reativar"}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bots" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Bots Bloqueados</CardTitle>
                  <CardDescription>Gerencie bots e automações bloqueadas</CardDescription>
                </div>
                <Button onClick={() => abrirDialog("bot")}>
                  <Plus className="mr-2 h-4 w-4" />
                  Bloquear Bot
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {botsBloqueados.map((bot) => (
                  <div key={bot.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{bot.identificador}</p>
                        <Badge variant={bot.ativo ? "destructive" : "secondary"}>
                          {bot.ativo ? "Bloqueado" : "Inativo"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{bot.descricao}</p>
                      <div className="flex space-x-1">
                        {bot.padroes.map((padrao, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {padrao}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">Bloqueado em: {bot.data}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        {bot.ativo ? "Desbloquear" : "Reativar"}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="termos" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Termos Bloqueados</CardTitle>
                  <CardDescription>Gerencie palavras e frases que são automaticamente bloqueadas</CardDescription>
                </div>
                <Button onClick={() => abrirDialog("termo")}>
                  <Plus className="mr-2 h-4 w-4" />
                  Bloquear Termo
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {termosBloqueados.map((termo) => (
                  <div key={termo.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">"{termo.termo}"</p>
                        <Badge variant={termo.ativo ? "destructive" : "secondary"}>
                          {termo.ativo ? "Ativo" : "Inativo"}
                        </Badge>
                        <Badge variant="outline">{termo.categoria}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Ação: {termo.acao}</p>
                      <p className="text-xs text-muted-foreground">Adicionado em: {termo.data}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        {termo.ativo ? "Desativar" : "Ativar"}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {tipoDialog === "contato" && "Bloquear Contato"}
              {tipoDialog === "bot" && "Bloquear Bot"}
              {tipoDialog === "termo" && "Bloquear Termo"}
            </DialogTitle>
            <DialogDescription>
              {tipoDialog === "contato" && "Adicione um contato à lista de bloqueios"}
              {tipoDialog === "bot" && "Adicione um bot à lista de bloqueios"}
              {tipoDialog === "termo" && "Adicione um termo à lista de bloqueios"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {tipoDialog === "contato" && (
              <>
                <div className="space-y-2">
                  <Label>Contato</Label>
                  <Input placeholder="Telefone, email ou usuário" />
                </div>
                <div className="space-y-2">
                  <Label>Nome</Label>
                  <Input placeholder="Nome do contato" />
                </div>
                <div className="space-y-2">
                  <Label>Canal</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o canal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Motivo</Label>
                  <Textarea placeholder="Descreva o motivo do bloqueio" />
                </div>
              </>
            )}
            {tipoDialog === "bot" && (
              <>
                <div className="space-y-2">
                  <Label>Identificador</Label>
                  <Input placeholder="ID ou nome do bot" />
                </div>
                <div className="space-y-2">
                  <Label>Descrição</Label>
                  <Input placeholder="Descrição do bot" />
                </div>
                <div className="space-y-2">
                  <Label>Padrões de Detecção</Label>
                  <Textarea placeholder="Padrões que identificam este bot (um por linha)" />
                </div>
              </>
            )}
            {tipoDialog === "termo" && (
              <>
                <div className="space-y-2">
                  <Label>Termo</Label>
                  <Input placeholder="Palavra ou frase a ser bloqueada" />
                </div>
                <div className="space-y-2">
                  <Label>Categoria</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spam">Spam</SelectItem>
                      <SelectItem value="ofensivo">Conteúdo Ofensivo</SelectItem>
                      <SelectItem value="medicamentos">Medicamentos</SelectItem>
                      <SelectItem value="financeiro">Spam Financeiro</SelectItem>
                      <SelectItem value="links">Links Suspeitos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Ação</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Ação a ser tomada" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bloquear">Bloquear mensagem</SelectItem>
                      <SelectItem value="spam">Marcar como spam</SelectItem>
                      <SelectItem value="revisar">Revisar manualmente</SelectItem>
                      <SelectItem value="alertar">Alertar moderador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancelar
            </Button>
            <Button>Adicionar Bloqueio</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

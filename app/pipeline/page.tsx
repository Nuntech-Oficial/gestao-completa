"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { Plus, Phone, Mail, MessageSquare, DollarSign } from "lucide-react"

const etapas = [
  { id: "prospeccao", nome: "Prospecção", cor: "bg-gray-100", deals: [] },
  { id: "qualificacao", nome: "Qualificação", cor: "bg-blue-100", deals: [] },
  { id: "proposta", nome: "Proposta", cor: "bg-yellow-100", deals: [] },
  { id: "negociacao", nome: "Negociação", cor: "bg-orange-100", deals: [] },
  { id: "fechamento", nome: "Fechamento", cor: "bg-green-100", deals: [] },
]

const dealsData = [
  {
    id: 1,
    cliente: "Empresa ABC Ltda",
    contato: "João Silva",
    valor: 25000,
    probabilidade: 80,
    etapa: "negociacao",
    responsavel: "Ana Silva",
    dataFechamento: "2024-07-15",
    origem: "Website",
    telefone: "(11) 99999-9999",
    email: "joao@empresaabc.com",
    observacoes: "Cliente interessado em pacote completo",
  },
  {
    id: 2,
    cliente: "Tech Solutions",
    contato: "Maria Santos",
    valor: 15000,
    probabilidade: 60,
    etapa: "proposta",
    responsavel: "Carlos Santos",
    dataFechamento: "2024-07-20",
    origem: "Indicação",
    telefone: "(11) 88888-8888",
    email: "maria@techsolutions.com",
    observacoes: "Aguardando aprovação do orçamento",
  },
  {
    id: 3,
    cliente: "Inovação Digital",
    contato: "Pedro Costa",
    valor: 35000,
    probabilidade: 90,
    etapa: "fechamento",
    responsavel: "Ana Silva",
    dataFechamento: "2024-07-10",
    origem: "LinkedIn",
    telefone: "(11) 77777-7777",
    email: "pedro@inovacaodigital.com",
    observacoes: "Contrato em análise jurídica",
  },
  {
    id: 4,
    cliente: "StartUp XYZ",
    contato: "Ana Oliveira",
    valor: 8000,
    probabilidade: 40,
    etapa: "qualificacao",
    responsavel: "Maria Oliveira",
    dataFechamento: "2024-08-01",
    origem: "Google Ads",
    telefone: "(11) 66666-6666",
    email: "ana@startupxyz.com",
    observacoes: "Primeira reunião agendada",
  },
]

export default function PipelinePage() {
  const [deals, setDeals] = useState(dealsData)
  const [selectedDeal, setSelectedDeal] = useState(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [filtroResponsavel, setFiltroResponsavel] = useState("todos")

  const etapasComDeals = etapas.map((etapa) => ({
    ...etapa,
    deals: deals.filter((deal) => deal.etapa === etapa.id),
  }))

  const totalPipeline = deals.reduce((sum, deal) => sum + deal.valor, 0)
  const valorPonderado = deals.reduce((sum, deal) => sum + (deal.valor * deal.probabilidade) / 100, 0)

  const handleDragStart = (e, dealId) => {
    e.dataTransfer.setData("text/plain", dealId)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e, novaEtapa) => {
    e.preventDefault()
    const dealId = Number.parseInt(e.dataTransfer.getData("text/plain"))
    setDeals(deals.map((deal) => (deal.id === dealId ? { ...deal, etapa: novaEtapa } : deal)))
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Pipeline de Vendas</h2>
        <div className="flex items-center space-x-2">
          <Select value={filtroResponsavel} onValueChange={setFiltroResponsavel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Responsável" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="ana">Ana Silva</SelectItem>
              <SelectItem value="carlos">Carlos Santos</SelectItem>
              <SelectItem value="maria">Maria Oliveira</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nova Oportunidade
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total Pipeline</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {totalPipeline.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{deals.length} oportunidades ativas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Ponderado</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {Math.round(valorPonderado).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Baseado na probabilidade</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24%</div>
            <p className="text-xs text-muted-foreground">Últimos 90 dias</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-5 gap-4 min-h-[600px]">
        {etapasComDeals.map((etapa) => (
          <div
            key={etapa.id}
            className={`${etapa.cor} rounded-lg p-4 space-y-4`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, etapa.id)}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{etapa.nome}</h3>
              <Badge variant="secondary">{etapa.deals.length}</Badge>
            </div>

            <div className="space-y-3">
              {etapa.deals.map((deal) => (
                <Card
                  key={deal.id}
                  className="cursor-move hover:shadow-md transition-shadow"
                  draggable
                  onDragStart={(e) => handleDragStart(e, deal.id)}
                  onClick={() => {
                    setSelectedDeal(deal)
                    setIsDialogOpen(true)
                  }}
                >
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">{deal.cliente}</h4>
                      <p className="text-xs text-muted-foreground">{deal.contato}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-green-600">R$ {deal.valor.toLocaleString()}</span>
                        <Badge variant="outline" className="text-xs">
                          {deal.probabilidade}%
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{deal.responsavel}</span>
                        <span>{new Date(deal.dataFechamento).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedDeal?.cliente}</DialogTitle>
            <DialogDescription>Detalhes da oportunidade</DialogDescription>
          </DialogHeader>
          {selectedDeal && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Cliente</Label>
                  <Input value={selectedDeal.cliente} readOnly />
                </div>
                <div className="space-y-2">
                  <Label>Contato</Label>
                  <Input value={selectedDeal.contato} readOnly />
                </div>
                <div className="space-y-2">
                  <Label>Valor</Label>
                  <Input value={`R$ ${selectedDeal.valor.toLocaleString()}`} readOnly />
                </div>
                <div className="space-y-2">
                  <Label>Probabilidade</Label>
                  <Input value={`${selectedDeal.probabilidade}%`} readOnly />
                </div>
                <div className="space-y-2">
                  <Label>Responsável</Label>
                  <Input value={selectedDeal.responsavel} readOnly />
                </div>
                <div className="space-y-2">
                  <Label>Data Fechamento</Label>
                  <Input value={new Date(selectedDeal.dataFechamento).toLocaleDateString()} readOnly />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Observações</Label>
                <Textarea value={selectedDeal.observacoes} readOnly />
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Phone className="mr-2 h-4 w-4" />
                  {selectedDeal.telefone}
                </Button>
                <Button size="sm" variant="outline">
                  <Mail className="mr-2 h-4 w-4" />
                  {selectedDeal.email}
                </Button>
                <Button size="sm" variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Fechar
            </Button>
            <Button>Editar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

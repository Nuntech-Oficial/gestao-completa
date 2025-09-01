"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Plus, Search, Filter, MoreVertical, Phone, Mail, MessageSquare } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ClientesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")

  const kanbanColumns = [
    {
      id: "lead",
      title: "Leads",
      color: "bg-blue-100 text-blue-800",
      count: 12,
    },
    {
      id: "qualificado",
      title: "Qualificados",
      color: "bg-yellow-100 text-yellow-800",
      count: 8,
    },
    {
      id: "proposta",
      title: "Proposta Enviada",
      color: "bg-purple-100 text-purple-800",
      count: 5,
    },
    {
      id: "negociacao",
      title: "Negociação",
      color: "bg-orange-100 text-orange-800",
      count: 3,
    },
    {
      id: "fechado",
      title: "Fechado",
      color: "bg-green-100 text-green-800",
      count: 15,
    },
  ]

  const clients = {
    lead: [
      {
        id: 1,
        name: "Maria Santos",
        company: "Empresa ABC",
        value: "R$ 5.000",
        source: "Instagram",
        avatar: "MS",
        lastContact: "2 dias",
      },
      {
        id: 2,
        name: "João Silva",
        company: "Tech Solutions",
        value: "R$ 8.500",
        source: "WhatsApp",
        avatar: "JS",
        lastContact: "1 dia",
      },
    ],
    qualificado: [
      {
        id: 3,
        name: "Ana Costa",
        company: "Inovação Ltda",
        value: "R$ 12.000",
        source: "Facebook",
        avatar: "AC",
        lastContact: "3 horas",
      },
      {
        id: 4,
        name: "Pedro Lima",
        company: "StartupXYZ",
        value: "R$ 15.000",
        source: "Site",
        avatar: "PL",
        lastContact: "1 dia",
      },
    ],
    proposta: [
      {
        id: 5,
        name: "Carla Souza",
        company: "Consultoria Pro",
        value: "R$ 25.000",
        source: "Indicação",
        avatar: "CS",
        lastContact: "2 horas",
      },
    ],
    negociacao: [
      {
        id: 6,
        name: "Roberto Alves",
        company: "Mega Corp",
        value: "R$ 50.000",
        source: "LinkedIn",
        avatar: "RA",
        lastContact: "30 min",
      },
    ],
    fechado: [
      {
        id: 7,
        name: "Lucia Ferreira",
        company: "Global Inc",
        value: "R$ 35.000",
        source: "WhatsApp",
        avatar: "LF",
        lastContact: "Hoje",
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gestão de Clientes</h1>
              <p className="text-sm text-muted-foreground">Pipeline de vendas em Kanban</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar clientes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Novo Cliente
            </Button>
          </div>
        </div>
      </header>

      {/* Kanban Board */}
      <div className="p-6">
        <div className="flex gap-6 overflow-x-auto pb-4">
          {kanbanColumns.map((column) => (
            <div key={column.id} className="flex-shrink-0 w-80">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{column.title}</CardTitle>
                    <Badge variant="outline" className={column.color}>
                      {column.count}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {clients[column.id as keyof typeof clients]?.map((client) => (
                    <Card key={client.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="text-xs">{client.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-medium text-sm">{client.name}</h4>
                              <p className="text-xs text-muted-foreground">{client.company}</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Valor:</span>
                            <span className="text-sm font-bold text-green-600">{client.value}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Origem:</span>
                            <Badge variant="outline" className="text-xs">
                              {client.source}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Último contato:</span>
                            <span className="text-xs text-muted-foreground">{client.lastContact}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 mt-3 pt-3 border-t">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Phone className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  <Button variant="ghost" className="w-full border-2 border-dashed border-muted-foreground/25 h-12">
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar Cliente
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

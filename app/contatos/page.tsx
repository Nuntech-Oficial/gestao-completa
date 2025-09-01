"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  ArrowLeft,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  MoreVertical,
  Phone,
  Mail,
  MessageSquare,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function ContatosPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedContacts, setSelectedContacts] = useState<number[]>([])

  const contacts = [
    {
      id: 1,
      name: "Maria Santos",
      email: "maria@email.com",
      phone: "(11) 99999-9999",
      company: "Empresa ABC",
      status: "Lead",
      source: "Instagram",
      lastContact: "2024-12-15",
      avatar: "MS",
    },
    {
      id: 2,
      name: "João Silva",
      email: "joao@techsolutions.com",
      phone: "(11) 88888-8888",
      company: "Tech Solutions",
      status: "Cliente",
      source: "WhatsApp",
      lastContact: "2024-12-14",
      avatar: "JS",
    },
    {
      id: 3,
      name: "Ana Costa",
      email: "ana@inovacao.com",
      phone: "(11) 77777-7777",
      company: "Inovação Ltda",
      status: "Qualificado",
      source: "Facebook",
      lastContact: "2024-12-15",
      avatar: "AC",
    },
    {
      id: 4,
      name: "Pedro Lima",
      email: "pedro@startupxyz.com",
      phone: "(11) 66666-6666",
      company: "StartupXYZ",
      status: "Oportunidade",
      source: "Site",
      lastContact: "2024-12-13",
      avatar: "PL",
    },
    {
      id: 5,
      name: "Carla Souza",
      email: "carla@consultoria.com",
      phone: "(11) 55555-5555",
      company: "Consultoria Pro",
      status: "Proposta",
      source: "Indicação",
      lastContact: "2024-12-15",
      avatar: "CS",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Lead":
        return "bg-blue-100 text-blue-800"
      case "Qualificado":
        return "bg-yellow-100 text-yellow-800"
      case "Oportunidade":
        return "bg-purple-100 text-purple-800"
      case "Proposta":
        return "bg-orange-100 text-orange-800"
      case "Cliente":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "WhatsApp":
        return <MessageCircle className="h-4 w-4 text-green-600" />
      case "Instagram":
        return <Instagram className="h-4 w-4 text-pink-600" />
      case "Facebook":
        return <Facebook className="h-4 w-4 text-blue-600" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedContacts(contacts.map((c) => c.id))
    } else {
      setSelectedContacts([])
    }
  }

  const handleSelectContact = (contactId: number, checked: boolean) => {
    if (checked) {
      setSelectedContacts([...selectedContacts, contactId])
    } else {
      setSelectedContacts(selectedContacts.filter((id) => id !== contactId))
    }
  }

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
              <h1 className="text-2xl font-bold text-foreground">Lista de Contatos</h1>
              <p className="text-sm text-muted-foreground">Gestão completa da base de contatos</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar contatos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Importar
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Novo Contato
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {[
            { label: "Total de Contatos", value: "1.247", color: "text-blue-600" },
            { label: "Leads", value: "456", color: "text-yellow-600" },
            { label: "Qualificados", value: "234", color: "text-purple-600" },
            { label: "Clientes", value: "345", color: "text-green-600" },
            { label: "Inativos", value: "212", color: "text-gray-600" },
          ].map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={`text-sm ${stat.color}`}>{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Actions Bar */}
        {selectedContacts.length > 0 && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm">
                  <span className="font-medium">{selectedContacts.length}</span> contatos selecionados
                </p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    Adicionar Etiqueta
                  </Button>
                  <Button variant="outline" size="sm">
                    Exportar Selecionados
                  </Button>
                  <Button variant="outline" size="sm">
                    Enviar Mensagem
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Contacts Table */}
        <Card>
          <CardHeader>
            <CardTitle>Contatos ({filteredContacts.length})</CardTitle>
            <CardDescription>Lista completa de contatos com informações detalhadas</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox checked={selectedContacts.length === contacts.length} onCheckedChange={handleSelectAll} />
                  </TableHead>
                  <TableHead>Contato</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Origem</TableHead>
                  <TableHead>Último Contato</TableHead>
                  <TableHead className="w-12">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedContacts.includes(contact.id)}
                        onCheckedChange={(checked) => handleSelectContact(contact.id, checked as boolean)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">{contact.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{contact.name}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{contact.email}</span>
                            <span>•</span>
                            <span>{contact.phone}</span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{contact.company}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(contact.status)}>
                        {contact.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getSourceIcon(contact.source)}
                        <span className="text-sm">{contact.source}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground">
                        {new Date(contact.lastContact).toLocaleDateString("pt-BR")}
                      </p>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Phone className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Mail className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MessageSquare className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreVertical className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

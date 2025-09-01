"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ArrowLeft, Search, Filter, Download, CalendarIcon, TrendingUp, TrendingDown } from "lucide-react"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

export default function MovimentacoesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()

  const movements = [
    {
      id: 1,
      type: "entrada",
      product: "Sofá 3 Lugares Retrátil Nogueira",
      sku: "SOF-001-NOG-3L",
      quantity: 8,
      unitCost: 1250.0,
      totalCost: 10000.0,
      supplier: "Móveis Paraná Ltda",
      document: "NF-45678",
      date: "2024-12-15T10:30:00",
      user: "João Silva",
      reason: "Compra",
      dimensions: "220x95x85cm",
      weight: "85kg",
    },
    {
      id: 2,
      type: "saida",
      product: "Cozinha Planejada Completa Branca",
      sku: "COZ-002-BR-COMP",
      quantity: 2,
      unitCost: 3500.0,
      totalCost: 7000.0,
      supplier: null,
      document: "Venda #1234",
      date: "2024-12-15T14:22:00",
      user: "Maria Santos",
      reason: "Venda",
      dimensions: "300x60x220cm",
      weight: "180kg",
    },
    {
      id: 3,
      type: "entrada",
      product: "Guarda-Roupa 4 Portas Oak",
      sku: "GUA-003-OAK-4P",
      quantity: 5,
      unitCost: 890.0,
      totalCost: 4450.0,
      supplier: "Madeireira São Paulo",
      document: "NF-45679",
      date: "2024-12-14T16:45:00",
      user: "Pedro Lima",
      reason: "Compra",
      dimensions: "180x58x220cm",
      weight: "120kg",
    },
    {
      id: 4,
      type: "saida",
      product: "Mesa de Jantar 6 Lugares Carvalho",
      sku: "MES-004-CAR-6L",
      quantity: 3,
      unitCost: 680.0,
      totalCost: 2040.0,
      supplier: null,
      document: "Venda #1235",
      date: "2024-12-14T11:15:00",
      user: "Ana Costa",
      reason: "Venda",
      dimensions: "160x90x75cm",
      weight: "45kg",
    },
    {
      id: 5,
      type: "ajuste",
      product: 'Rack TV 55" Suspenso Preto',
      sku: "RAC-005-PT-55",
      quantity: -1,
      unitCost: 320.0,
      totalCost: -320.0,
      supplier: null,
      document: "AJ-001",
      date: "2024-12-13T09:30:00",
      user: "Roberto Alves",
      reason: "Avaria no Transporte",
      dimensions: "136x35x25cm",
      weight: "18kg",
    },
    {
      id: 6,
      type: "entrada",
      product: "Poltrona Reclinável Couro Marrom",
      sku: "POL-006-MAR-REC",
      quantity: 12,
      unitCost: 750.0,
      totalCost: 9000.0,
      supplier: "Estofados Premium",
      document: "NF-45680",
      date: "2024-12-13T13:20:00",
      user: "Carla Souza",
      reason: "Compra",
      dimensions: "85x90x105cm",
      weight: "35kg",
    },
    {
      id: 7,
      type: "saida",
      product: "Cama Box Casal Queen Ortobom",
      sku: "CAM-007-QUE-BOX",
      quantity: 4,
      unitCost: 1100.0,
      totalCost: 4400.0,
      supplier: null,
      document: "Venda #1236",
      date: "2024-12-12T15:30:00",
      user: "Lucas Ferreira",
      reason: "Venda",
      dimensions: "158x198x58cm",
      weight: "65kg",
    },
    {
      id: 8,
      type: "ajuste",
      product: "Estante Livros 5 Prateleiras Pinus",
      sku: "EST-008-PIN-5P",
      quantity: -2,
      unitCost: 180.0,
      totalCost: -360.0,
      supplier: null,
      document: "AJ-002",
      date: "2024-12-12T10:15:00",
      user: "Fernanda Lima",
      reason: "Defeito de Fabricação",
      dimensions: "80x30x180cm",
      weight: "25kg",
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "entrada":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "saida":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      case "ajuste":
        return <Filter className="h-4 w-4 text-blue-600" />
      default:
        return null
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "entrada":
        return "bg-green-100 text-green-800"
      case "saida":
        return "bg-red-100 text-red-800"
      case "ajuste":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "entrada":
        return "Entrada"
      case "saida":
        return "Saída"
      case "ajuste":
        return "Ajuste"
      default:
        return type
    }
  }

  const filteredMovements = movements.filter((movement) => {
    const matchesSearch =
      movement.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movement.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movement.document.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === "all" || movement.type === selectedType
    return matchesSearch && matchesType
  })

  const totalEntradas = movements.filter((m) => m.type === "entrada").reduce((total, m) => total + m.quantity, 0)

  const totalSaidas = movements.filter((m) => m.type === "saida").reduce((total, m) => total + Math.abs(m.quantity), 0)

  const totalAjustes = movements
    .filter((m) => m.type === "ajuste")
    .reduce((total, m) => total + Math.abs(m.quantity), 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/estoque")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Movimentações de Móveis</h1>
              <p className="text-sm text-muted-foreground">
                Histórico completo de entradas, saídas e ajustes de móveis
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Peças Recebidas</p>
                  <p className="text-2xl font-bold text-green-600">+{totalEntradas}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Peças Vendidas</p>
                  <p className="text-2xl font-bold text-red-600">-{totalSaidas}</p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ajustes</p>
                  <p className="text-2xl font-bold text-blue-600">{totalAjustes}</p>
                </div>
                <Filter className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Movimentações</p>
                  <p className="text-2xl font-bold">{movements.length}</p>
                </div>
                <Filter className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filtros</CardTitle>
            <CardDescription>Refine sua busca por movimentações de móveis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar móvel, SKU ou documento..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-80"
                />
              </div>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Tipos</SelectItem>
                  <SelectItem value="entrada">Entradas</SelectItem>
                  <SelectItem value="saida">Saídas</SelectItem>
                  <SelectItem value="ajuste">Ajustes</SelectItem>
                </SelectContent>
              </Select>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-40 bg-transparent">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateFrom ? format(dateFrom, "dd/MM/yyyy", { locale: ptBR }) : "Data Inicial"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus />
                </PopoverContent>
              </Popover>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-40 bg-transparent">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateTo ? format(dateTo, "dd/MM/yyyy", { locale: ptBR }) : "Data Final"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus />
                </PopoverContent>
              </Popover>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedType("all")
                  setDateFrom(undefined)
                  setDateTo(undefined)
                }}
              >
                Limpar Filtros
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Movements Table */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Movimentações ({filteredMovements.length})</CardTitle>
            <CardDescription>Lista detalhada de todas as movimentações de móveis</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Móvel</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Qtd</TableHead>
                  <TableHead>Dimensões</TableHead>
                  <TableHead>Peso</TableHead>
                  <TableHead>Valor Unit.</TableHead>
                  <TableHead>Valor Total</TableHead>
                  <TableHead>Documento</TableHead>
                  <TableHead>Data/Hora</TableHead>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Motivo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMovements.map((movement) => (
                  <TableRow key={movement.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(movement.type)}
                        <Badge variant="outline" className={getTypeColor(movement.type)}>
                          {getTypeLabel(movement.type)}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{movement.product}</p>
                        {movement.supplier && <p className="text-sm text-muted-foreground">{movement.supplier}</p>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-sm bg-muted px-2 py-1 rounded">{movement.sku}</code>
                    </TableCell>
                    <TableCell>
                      <span className={`font-medium ${movement.quantity > 0 ? "text-green-600" : "text-red-600"}`}>
                        {movement.quantity > 0 ? "+" : ""}
                        {movement.quantity}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">{movement.dimensions}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">{movement.weight}</span>
                    </TableCell>
                    <TableCell>R$ {movement.unitCost.toFixed(2)}</TableCell>
                    <TableCell>
                      <span className={`font-medium ${movement.totalCost > 0 ? "text-green-600" : "text-red-600"}`}>
                        R$ {movement.totalCost.toFixed(2)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <code className="text-sm bg-muted px-2 py-1 rounded">{movement.document}</code>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{format(new Date(movement.date), "dd/MM/yyyy", { locale: ptBR })}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(movement.date), "HH:mm", { locale: ptBR })}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{movement.user}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{movement.reason}</Badge>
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

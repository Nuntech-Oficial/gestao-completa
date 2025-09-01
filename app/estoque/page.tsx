"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Package,
  DollarSign,
  AlertTriangle,
  ArrowLeft,
  Plus,
  BarChart3,
  Search,
  ImageIcon,
  QrCode,
  ShoppingCart,
  Clock,
  Star,
  Ruler,
  Truck,
  HelpCircle,
  Upload,
  RefreshCw,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function EstoquistaDashboard() {
  const router = useRouter()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [activeColumn, setActiveColumn] = useState("recebido")

  const kanbanColumns = [
    { id: "recebido", title: "Recebido", count: 12, color: "bg-blue-100 border-blue-300" },
    { id: "qualidade", title: "Qualidade & Medidas", count: 8, color: "bg-yellow-100 border-yellow-300" },
    { id: "cadastro", title: "Cadastro Base", count: 15, color: "bg-purple-100 border-purple-300" },
    { id: "conteudo", title: "Conteúdo & Mídia", count: 6, color: "bg-orange-100 border-orange-300" },
    { id: "preco", title: "Preço & Canais", count: 9, color: "bg-green-100 border-green-300" },
    { id: "pronto", title: "Pronto p/ Publicar", count: 4, color: "bg-emerald-100 border-emerald-300" },
    { id: "publicado", title: "Publicado", count: 23, color: "bg-blue-100 border-blue-300" },
    { id: "espera", title: "Em Espera ⚠️", count: 7, color: "bg-red-100 border-red-300" },
  ]

  const produtos = [
    {
      id: 1,
      sku: "SOF-3L-NOG-001",
      nome: "Sofá 3 Lugares Nogueira",
      variacao: "Tecido Linho Cinza",
      score: 85,
      estoque: 12,
      status: "qualidade",
      pendencias: ["sem embalagem", "falta foto close"],
      foto: "/sofa-3-lugares-nogueira.png",
    },
    {
      id: 2,
      sku: "COZ-PLA-BRA-002",
      nome: "Cozinha Planejada Branca",
      variacao: "MDF Laca Alto Brilho",
      score: 72,
      estoque: 3,
      status: "cadastro",
      pendencias: ["sem medidas", "sem NCM"],
      foto: "/cozinha-planejada-branca.png",
    },
    {
      id: 3,
      sku: "GUA-4P-OAK-003",
      nome: "Guarda-Roupa 4 Portas Oak",
      variacao: "MDP Laminado",
      score: 94,
      estoque: 8,
      status: "pronto",
      pendencias: [],
      foto: "/guarda-roupa-4-portas-oak.png",
    },
  ]

  const alertas = [
    { tipo: "Baixo Estoque", count: 23, icon: AlertTriangle, color: "text-red-600" },
    { tipo: "Sem Fotos", count: 15, icon: ImageIcon, color: "text-orange-600" },
    { tipo: "Sem Medidas", count: 8, icon: Ruler, color: "text-yellow-600" },
    { tipo: "Pendente ML", count: 12, icon: ShoppingCart, color: "text-blue-600" },
  ]

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card sticky top-0 z-50">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Estoque Móveis</h1>
                <p className="text-sm text-muted-foreground">Onboarding completo de produtos</p>
              </div>
            </div>

            {/* Busca Universal */}
            <div className="flex items-center gap-2 flex-1 max-w-md mx-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar SKU, EAN, nome, fornecedor, cor..." className="pl-10" />
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="sm" variant="outline">
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Leitor de código de barras</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="sm" variant="outline">
                    <QrCode className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Leitor de QR Code</TooltipContent>
              </Tooltip>
            </div>

            {/* Ações Rápidas */}
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Truck className="h-4 w-4 mr-2" />
                Receber Mercadoria
              </Button>
              <Button size="sm" variant="outline">
                <BarChart3 className="h-4 w-4 mr-2" />
                Contagem Rápida
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Novo Produto
              </Button>
            </div>
          </div>

          {/* Alertas */}
          <div className="px-6 pb-4">
            <div className="flex items-center gap-4">
              {alertas.map((alerta, index) => {
                const IconComponent = alerta.icon
                return (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <IconComponent className={`h-4 w-4 ${alerta.color}`} />
                    <span className="font-medium">{alerta.count}</span>
                    <span className="text-muted-foreground">{alerta.tipo}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </header>

        <div className="p-6">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Funil de Onboarding</h2>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Importar CSV
                </Button>
                <Button size="sm" variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Atualizar
                </Button>
              </div>
            </div>

            {/* Colunas do Kanban */}
            <div className="grid grid-cols-8 gap-4 mb-6">
              {kanbanColumns.map((column) => (
                <Card key={column.id} className={`${column.color} cursor-pointer transition-all hover:shadow-md`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">{column.title}</CardTitle>
                      <Badge variant="secondary" className="text-xs">
                        {column.count}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* Produtos no Kanban */}
            <div className="grid grid-cols-8 gap-4">
              {kanbanColumns.map((column) => (
                <div key={column.id} className="space-y-3">
                  {produtos
                    .filter(
                      (produto) =>
                        produto.status === column.id || (column.id === "recebido" && produtos.indexOf(produto) < 2),
                    )
                    .map((produto) => (
                      <Card
                        key={produto.id}
                        className="cursor-pointer hover:shadow-md transition-all"
                        onClick={() => setSelectedProduct(produto)}
                      >
                        <CardContent className="p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <img
                              src={produto.foto || "/placeholder.svg"}
                              alt={produto.nome}
                              className="w-8 h-8 rounded object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium truncate">{produto.sku}</p>
                              <p className="text-xs text-muted-foreground truncate">{produto.variacao}</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Score</span>
                              <span className="text-xs font-medium">{produto.score}%</span>
                            </div>
                            <Progress value={produto.score} className="h-1" />

                            {produto.pendencias.length > 0 && (
                              <div className="space-y-1">
                                {produto.pendencias.map((pendencia, idx) => (
                                  <Badge key={idx} variant="destructive" className="text-xs">
                                    {pendencia}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">Estoque:</span>
                              <span className="font-medium">{produto.estoque}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  Baixo Estoque por Família
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sofás</span>
                  <span className="font-medium text-red-600">8 itens</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Cozinhas</span>
                  <span className="font-medium text-red-600">3 itens</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Guarda-roupas</span>
                  <span className="font-medium text-red-600">12 itens</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-600" />
                  Ruptura Iminente (14d)
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-3 w-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>Produtos que podem acabar em 14 dias baseado na venda média</TooltipContent>
                  </Tooltip>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Mesa Jantar 6L</span>
                  <span className="font-medium text-orange-600">5 dias</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Rack TV 1.8m</span>
                  <span className="font-medium text-orange-600">9 dias</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Cama Box Queen</span>
                  <span className="font-medium text-orange-600">12 dias</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Package className="h-4 w-4 text-purple-600" />
                  Aging &gt;120 dias
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-3 w-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>Produtos parados há mais de 120 dias - sugerir promoção</TooltipContent>
                  </Tooltip>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Poltrona Vintage</span>
                  <span className="font-medium text-purple-600">156d</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Mesa Centro Vidro</span>
                  <span className="font-medium text-purple-600">134d</span>
                </div>
                <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                  Sugerir Outlet
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Star className="h-4 w-4 text-green-600" />
                  Score Completude
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-3 w-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>Produtos com score abaixo de 80% não podem ser publicados</TooltipContent>
                  </Tooltip>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Score &lt; 80%</span>
                  <span className="font-medium text-red-600">23 itens</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Prontos (≥90%)</span>
                  <span className="font-medium text-green-600">45 itens</span>
                </div>
                <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                  Ver Pendências
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Ações em Massa
              </CardTitle>
              <CardDescription>Ferramentas para otimizar a produtividade</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-6 gap-4">
                <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                  <Upload className="h-5 w-5" />
                  <span className="text-xs">Importar CSV</span>
                </Button>
                <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                  <QrCode className="h-5 w-5" />
                  <span className="text-xs">Gerar EAN</span>
                </Button>
                <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                  <DollarSign className="h-5 w-5" />
                  <span className="text-xs">Aplicar Preços</span>
                </Button>
                <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                  <ImageIcon className="h-5 w-5" />
                  <span className="text-xs">Reprocessar Fotos</span>
                </Button>
                <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="text-xs">Publicar Canais</span>
                </Button>
                <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                  <BarChart3 className="h-5 w-5" />
                  <span className="text-xs">Contagem ABC</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {selectedProduct && (
          <div className="fixed inset-y-0 right-0 w-96 bg-card border-l shadow-lg z-50 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Detalhes do Produto</h3>
                <Button variant="ghost" size="sm" onClick={() => setSelectedProduct(null)}>
                  <XCircle className="h-4 w-4" />
                </Button>
              </div>

              <Tabs defaultValue="essenciais" className="space-y-4">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="essenciais" className="text-xs">
                    Essenciais
                  </TabsTrigger>
                  <TabsTrigger value="midia" className="text-xs">
                    Mídia
                  </TabsTrigger>
                  <TabsTrigger value="estoque" className="text-xs">
                    Estoque
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="essenciais" className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs">SKU Raiz + Variações</Label>
                      <Input value={selectedProduct.sku} className="text-sm" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-xs">Cor</Label>
                        <Select>
                          <SelectTrigger className="text-sm">
                            <SelectValue placeholder="Selecionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cinza">Cinza</SelectItem>
                            <SelectItem value="bege">Bege</SelectItem>
                            <SelectItem value="azul">Azul</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs">Acabamento</Label>
                        <Select>
                          <SelectTrigger className="text-sm">
                            <SelectValue placeholder="Selecionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="nogueira">Nogueira</SelectItem>
                            <SelectItem value="oak">Oak</SelectItem>
                            <SelectItem value="freijo">Freijó</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Dimensões (L×A×P cm)</Label>
                      <div className="grid grid-cols-3 gap-1">
                        <Input placeholder="L" className="text-sm" />
                        <Input placeholder="A" className="text-sm" />
                        <Input placeholder="P" className="text-sm" />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Materiais</Label>
                      <Textarea placeholder="MDF, MDP, maciço, ferragens..." className="text-sm" rows={2} />
                    </div>
                    <div>
                      <Label className="text-xs flex items-center gap-1">
                        Score de Completude
                        <Tooltip>
                          <TooltipTrigger>
                            <HelpCircle className="h-3 w-3 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>Baseado em fotos, medidas, descrição, preço e dados técnicos</TooltipContent>
                        </Tooltip>
                      </Label>
                      <div className="flex items-center gap-2">
                        <Progress value={selectedProduct.score} className="flex-1" />
                        <span className="text-sm font-medium">{selectedProduct.score}%</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="midia" className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs">Checklist de Fotos</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {["Hero 45°", "Lateral", "Traseira", "Textura", "Lifestyle", "Close Ferragem"].map((foto) => (
                          <div key={foto} className="flex items-center gap-2 text-xs">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            <span>{foto}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Upload de Imagens</Label>
                      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4 text-center">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Arraste imagens ou clique para selecionar</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">3D/AR (Opcional)</Label>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <ImageIcon className="h-4 w-4 mr-2" />
                        Gerar Spin 360°
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="estoque" className="space-y-4">
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-xs">Estoque Atual</Label>
                        <Input value={selectedProduct.estoque} className="text-sm" />
                      </div>
                      <div>
                        <Label className="text-xs">Estoque Mínimo</Label>
                        <Input placeholder="5" className="text-sm" />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Endereçamento</Label>
                      <div className="grid grid-cols-4 gap-1">
                        <Input placeholder="Rua" className="text-sm" />
                        <Input placeholder="Mod" className="text-sm" />
                        <Input placeholder="Niv" className="text-sm" />
                        <Input placeholder="Pos" className="text-sm" />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Fornecedor</Label>
                      <Select>
                        <SelectTrigger className="text-sm">
                          <SelectValue placeholder="Selecionar fornecedor" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fornecedor1">Móveis Sul Ltda</SelectItem>
                          <SelectItem value="fornecedor2">Madeira & Cia</SelectItem>
                          <SelectItem value="fornecedor3">Design House</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-xs">Lead Time</Label>
                      <Select>
                        <SelectTrigger className="text-sm">
                          <SelectValue placeholder="Selecionar" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pronta">Pronta Entrega</SelectItem>
                          <SelectItem value="7dias">7 dias</SelectItem>
                          <SelectItem value="15dias">15 dias</SelectItem>
                          <SelectItem value="30dias">30 dias</SelectItem>
                          <SelectItem value="encomenda">Sob Encomenda</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex gap-2 mt-6">
                <Button className="flex-1">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Salvar
                </Button>
                <Button variant="outline">
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}

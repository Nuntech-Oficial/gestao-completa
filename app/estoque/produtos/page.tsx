"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  ArrowLeft,
  Plus,
  Search,
  Edit,
  Trash2,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  MoreVertical,
  Sofa,
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function ProdutosPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const products = [
    {
      id: 1,
      name: "Sofá 3 Lugares Retrátil",
      sku: "SOF-001",
      category: "Sofás",
      variants: [
        {
          color: "Cinza",
          material: "Tecido",
          dimensions: "2,20x0,90x0,85m",
          stock: 8,
          minStock: 5,
          cost: 1200.0,
          price: 2499.9,
          leadTime: "15-20 dias",
          weight: "85kg",
        },
        {
          color: "Bege",
          material: "Tecido",
          dimensions: "2,20x0,90x0,85m",
          stock: 3,
          minStock: 5,
          cost: 1200.0,
          price: 2499.9,
          leadTime: "15-20 dias",
          weight: "85kg",
        },
        {
          color: "Marrom",
          material: "Couro Sintético",
          dimensions: "2,20x0,90x0,85m",
          stock: 12,
          minStock: 5,
          cost: 1400.0,
          price: 2899.9,
          leadTime: "20-25 dias",
          weight: "90kg",
        },
      ],
      supplier: "Móveis Confort Ltda",
      status: "active",
      assembly: "Necessária",
      warranty: "12 meses",
    },
    {
      id: 2,
      name: "Cozinha Planejada Completa",
      sku: "COZ-002",
      category: "Cozinhas",
      variants: [
        {
          color: "Branco",
          material: "MDF",
          dimensions: "3,60x2,40x0,60m",
          stock: 2,
          minStock: 3,
          cost: 3500.0,
          price: 7999.9,
          leadTime: "30-45 dias",
          weight: "180kg",
        },
        {
          color: "Amadeirado",
          material: "MDF",
          dimensions: "3,60x2,40x0,60m",
          stock: 1,
          minStock: 3,
          cost: 3500.0,
          price: 7999.9,
          leadTime: "30-45 dias",
          weight: "180kg",
        },
      ],
      supplier: "Planejados Premium",
      status: "active",
      assembly: "Obrigatória",
      warranty: "24 meses",
    },
    {
      id: 3,
      name: "Guarda-Roupa 6 Portas",
      sku: "GUA-003",
      category: "Dormitórios",
      variants: [
        {
          color: "Branco",
          material: "MDP",
          dimensions: "2,76x0,58x2,20m",
          stock: 5,
          minStock: 4,
          cost: 800.0,
          price: 1699.9,
          leadTime: "10-15 dias",
          weight: "120kg",
        },
        {
          color: "Carvalho",
          material: "MDP",
          dimensions: "2,76x0,58x2,20m",
          stock: 2,
          minStock: 4,
          cost: 850.0,
          price: 1799.9,
          leadTime: "10-15 dias",
          weight: "120kg",
        },
      ],
      supplier: "Móveis Família",
      status: "active",
      assembly: "Necessária",
      warranty: "12 meses",
    },
  ]

  const categories = ["all", "Sofás", "Cozinhas", "Dormitórios", "Mesas", "Cadeiras", "Estantes"]

  const getStockStatus = (current: number, minimum: number) => {
    if (current === 0) return { label: "Sem Estoque", color: "bg-red-100 text-red-800" }
    if (current <= minimum) return { label: "Baixo Estoque", color: "bg-yellow-100 text-yellow-800" }
    return { label: "Normal", color: "bg-green-100 text-green-800" }
  }

  const getTotalStock = (variants: any[]) => {
    return variants.reduce((total, variant) => total + variant.stock, 0)
  }

  const getLowStockCount = (variants: any[]) => {
    return variants.filter((variant) => variant.stock <= variant.minStock).length
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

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
              <h1 className="text-2xl font-bold text-foreground">Gestão de Móveis</h1>
              <p className="text-sm text-muted-foreground">Cadastro e controle de móveis e variações</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar móveis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas Categorias</SelectItem>
                {categories.slice(1).map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Móvel
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl">
                <DialogHeader>
                  <DialogTitle>Cadastrar Novo Móvel</DialogTitle>
                  <DialogDescription>Preencha as informações específicas do móvel</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-name">Nome do Móvel</Label>
                      <Input id="product-name" placeholder="Ex: Sofá 3 Lugares Retrátil" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-sku">SKU</Label>
                      <Input id="product-sku" placeholder="Ex: SOF-001" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-category">Categoria</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sofas">Sofás</SelectItem>
                          <SelectItem value="cozinhas">Cozinhas</SelectItem>
                          <SelectItem value="dormitorios">Dormitórios</SelectItem>
                          <SelectItem value="mesas">Mesas</SelectItem>
                          <SelectItem value="cadeiras">Cadeiras</SelectItem>
                          <SelectItem value="estantes">Estantes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-material">Material Principal</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o material" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mdf">MDF</SelectItem>
                          <SelectItem value="mdp">MDP</SelectItem>
                          <SelectItem value="tecido">Tecido</SelectItem>
                          <SelectItem value="couro">Couro</SelectItem>
                          <SelectItem value="madeira-macica">Madeira Maciça</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-assembly">Montagem</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Tipo de montagem" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="necessaria">Necessária</SelectItem>
                          <SelectItem value="obrigatoria">Obrigatória</SelectItem>
                          <SelectItem value="opcional">Opcional</SelectItem>
                          <SelectItem value="nao-necessaria">Não Necessária</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-dimensions">Dimensões (LxPxA)</Label>
                      <Input id="product-dimensions" placeholder="Ex: 2,20x0,90x0,85m" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-weight">Peso (kg)</Label>
                      <Input id="product-weight" placeholder="Ex: 85" type="number" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-warranty">Garantia (meses)</Label>
                      <Input id="product-warranty" placeholder="Ex: 12" type="number" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product-supplier">Fornecedor</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um fornecedor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="moveis-confort">Móveis Confort Ltda</SelectItem>
                        <SelectItem value="planejados-premium">Planejados Premium</SelectItem>
                        <SelectItem value="moveis-familia">Móveis Família</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product-description">Descrição</Label>
                    <Textarea
                      id="product-description"
                      placeholder="Descrição detalhada do móvel, características especiais, etc."
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline">Cancelar</Button>
                  <Button>Salvar Móvel</Button>
                </div>
              </DialogContent>
            </Dialog>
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
                  <p className="text-sm text-muted-foreground">Total de Móveis</p>
                  <p className="text-2xl font-bold">{products.length}</p>
                </div>
                <Sofa className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Variações</p>
                  <p className="text-2xl font-bold">
                    {products.reduce((total, product) => total + product.variants.length, 0)}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Baixo Estoque</p>
                  <p className="text-2xl font-bold">
                    {products.reduce((total, product) => total + getLowStockCount(product.variants), 0)}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Sem Estoque</p>
                  <p className="text-2xl font-bold">
                    {products.reduce(
                      (total, product) => total + product.variants.filter((v) => v.stock === 0).length,
                      0,
                    )}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products List */}
        <div className="space-y-4">
          {filteredProducts.map((product) => (
            <Card key={product.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription>
                      SKU: {product.sku} • Categoria: {product.category} • Fornecedor: {product.supplier} • Montagem:{" "}
                      {product.assembly} • Garantia: {product.warranty}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-green-100 text-green-800">
                      {product.status === "active" ? "Ativo" : "Inativo"}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="variants" className="w-full">
                  <TabsList>
                    <TabsTrigger value="variants">Variações ({product.variants.length})</TabsTrigger>
                    <TabsTrigger value="summary">Resumo</TabsTrigger>
                  </TabsList>
                  <TabsContent value="variants" className="mt-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Cor</TableHead>
                          <TableHead>Material</TableHead>
                          <TableHead>Dimensões</TableHead>
                          <TableHead>Peso</TableHead>
                          <TableHead>Estoque</TableHead>
                          <TableHead>Mín.</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Lead Time</TableHead>
                          <TableHead>Custo</TableHead>
                          <TableHead>Preço</TableHead>
                          <TableHead>Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {product.variants.map((variant, index) => {
                          const status = getStockStatus(variant.stock, variant.minStock)
                          return (
                            <TableRow key={index}>
                              <TableCell>{variant.color}</TableCell>
                              <TableCell>{variant.material}</TableCell>
                              <TableCell className="text-xs">{variant.dimensions}</TableCell>
                              <TableCell>{variant.weight}</TableCell>
                              <TableCell className="font-medium">{variant.stock}</TableCell>
                              <TableCell>{variant.minStock}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className={status.color}>
                                  {status.label}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-xs">{variant.leadTime}</TableCell>
                              <TableCell>R$ {variant.cost.toFixed(2)}</TableCell>
                              <TableCell>R$ {variant.price.toFixed(2)}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-1">
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </TabsContent>
                  <TabsContent value="summary" className="mt-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">{getTotalStock(product.variants)}</p>
                        <p className="text-sm text-muted-foreground">Total em Estoque</p>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">{getLowStockCount(product.variants)}</p>
                        <p className="text-sm text-muted-foreground">Baixo Estoque</p>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">
                          R${" "}
                          {product.variants
                            .reduce((total, variant) => total + variant.cost * variant.stock, 0)
                            .toFixed(2)}
                        </p>
                        <p className="text-sm text-muted-foreground">Valor em Custo</p>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">
                          R${" "}
                          {product.variants
                            .reduce((total, variant) => total + variant.price * variant.stock, 0)
                            .toFixed(2)}
                        </p>
                        <p className="text-sm text-muted-foreground">Valor de Venda</p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

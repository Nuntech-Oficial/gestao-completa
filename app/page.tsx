"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MessageSquare, Package, BarChart3, Headphones, Shield } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LandingPage() {
  const router = useRouter()

  const roles = [
    {
      id: "admin",
      title: "Administrativo",
      subtitle: "Gestão Completa do Sistema",
      description:
        "Acesso total para gestão de times, relatórios executivos, configurações avançadas e monitoramento de SLA/CSAT.",
      icon: Shield,
      features: ["Gestão de Usuários", "Relatórios Executivos", "Configurações do Sistema", "Monitoramento SLA/CSAT"],
      color: "bg-blue-600",
      route: "/loginadm",
      buttonText: "Login Administrativo",
    },
    {
      id: "sdr",
      title: "SDR/Vendas",
      subtitle: "Atendimento e Qualificação",
      description:
        "Acesse sua fila do dia com atendimentos priorizados. Interface otimizada para atendimento rápido e qualificação de oportunidades.",
      icon: Headphones,
      features: ["Atendimento Omnichannel", "Qualificação de Leads", "Pipeline de Vendas", "Metas e Comissões"],
      color: "bg-green-600",
      route: "/loginvendedor",
      buttonText: "Login Vendedor/SDR",
    },
    {
      id: "estoque",
      title: "Estoquista",
      subtitle: "Controle de Inventário",
      description:
        "Entrada por NF, cadastro de produto e fotos padrão e-commerce. Gestão completa do estoque com controle de movimentações.",
      icon: Package,
      features: ["Entrada por NF", "Controle de Saldos", "Movimentações", "Relatórios de Estoque"],
      color: "bg-orange-600",
      route: "/loginestoquista",
      buttonText: "Login Estoquista",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-muted/20">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">CRM Omnichannel</h1>
                <p className="text-sm text-muted-foreground">Sistema Integrado de Gestão</p>
              </div>
            </div>
            <Badge variant="secondary" className="hidden sm:flex">
              DEMO Navegável
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Escolha seu Perfil de Acesso
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Sistema completo de CRM + SDR + Controle de Estoque com atendimento omnichannel via Instagram, Facebook e
            WhatsApp
          </p>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200 max-w-2xl mx-auto">
            <p className="text-sm text-blue-800">
              <strong>Experiências Personalizadas:</strong> Cada perfil possui sua própria página de login e interface
              otimizada para suas funções específicas.
            </p>
          </div>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {roles.map((role) => {
            const IconComponent = role.icon
            return (
              <Card
                key={role.id}
                className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 ${role.color}`} />

                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${role.color} text-white`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{role.title}</CardTitle>
                      <CardDescription className="text-sm">{role.subtitle}</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{role.description}</p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-foreground">Principais Funcionalidades:</h4>
                    <ul className="space-y-1">
                      {role.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    className={`w-full mt-6 group-hover:scale-105 transition-transform text-white ${role.color} hover:opacity-90`}
                    onClick={() => router.push(role.route)}
                  >
                    {role.buttonText}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Features Overview */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Recursos do Sistema</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: MessageSquare, label: "Omnichannel", desc: "Instagram, Facebook, WhatsApp" },
              { icon: Users, label: "CRM Completo", desc: "Gestão de clientes e leads" },
              { icon: Package, label: "Controle Estoque", desc: "Entrada por NF e saldos" },
              { icon: BarChart3, label: "Dashboards", desc: "KPIs e relatórios em tempo real" },
            ].map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-medium text-foreground">{feature.label}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>Sistema CRM + SDR + Estoque - DEMO Navegável</p>
            <p className="mt-1">Interface 100% responsiva em português brasileiro</p>
            <p className="mt-2 text-xs">
              <strong>Credenciais Demo:</strong> admin@demo.com | vendedor@demo.com | estoque@demo.com - Senha: demo123
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

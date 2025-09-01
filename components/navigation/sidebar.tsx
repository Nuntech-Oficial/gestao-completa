"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  MessageSquare,
  Package,
  Settings,
  LogOut,
  X,
  UserCheck,
  Building2,
  ChevronDown,
  ChevronRight,
  Users,
  TrendingUp,
  FileText,
  Bell,
  Shield,
  PieChart,
  Target,
  Headphones,
} from "lucide-react"
import Link from "next/link"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [userRole, setUserRole] = useState<string>("")
  const [userName, setUserName] = useState<string>("")
  const [expandedSections, setExpandedSections] = useState<string[]>(["dashboard"])

  useEffect(() => {
    setUserRole(localStorage.getItem("userRole") || "")
    setUserName(localStorage.getItem("userName") || "")
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userRole")
    localStorage.removeItem("userName")
    router.push("/")
  }

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const getMenuItemsByRole = () => {
    switch (userRole) {
      case "admin":
        return [
          {
            title: "Dashboard",
            icon: BarChart3,
            children: [
              { title: "Visão Executiva", href: "/admin", icon: PieChart },
              { title: "Dashboards Avançados", href: "/dashboards", icon: BarChart3 },
              { title: "Pipeline de Vendas", href: "/pipeline", icon: TrendingUp },
              { title: "Ranking SDRs", href: "/dashboards/ranking", icon: Target },
            ],
          },
          {
            title: "Atendimento",
            icon: MessageSquare,
            children: [
              { title: "Atendimentos", href: "/atendimentos", icon: MessageSquare },
              { title: "Clientes", href: "/clientes", icon: Users },
              { title: "Contatos", href: "/contatos", icon: UserCheck },
              { title: "Canais", href: "/canais", icon: Settings },
              { title: "Bloqueios", href: "/bloqueios", icon: Shield },
            ],
          },
          {
            title: "Estoque",
            icon: Package,
            children: [
              { title: "Dashboard", href: "/estoque", icon: BarChart3 },
              { title: "Produtos", href: "/estoque/produtos", icon: Package },
              { title: "Movimentações", href: "/estoque/movimentacoes", icon: TrendingUp },
              { title: "Relatórios", href: "/estoque/relatorios", icon: FileText },
            ],
          },
          {
            title: "Relatórios",
            icon: FileText,
            href: "/relatorios",
          },
          {
            title: "Notificações",
            icon: Bell,
            href: "/notificacoes",
          },
          {
            title: "Configurações",
            icon: Settings,
            href: "/configuracoes",
          },
        ]

      case "sdr":
        return [
          {
            title: "Meu Dashboard",
            icon: Target,
            href: "/sdr",
          },
          {
            title: "Atendimento",
            icon: Headphones,
            children: [
              { title: "Minha Fila", href: "/atendimentos", icon: MessageSquare },
              { title: "Clientes", href: "/clientes", icon: Users },
              { title: "Contatos", href: "/contatos", icon: UserCheck },
            ],
          },
          {
            title: "Relatórios",
            icon: FileText,
            href: "/relatorios",
          },
          {
            title: "Notificações",
            icon: Bell,
            href: "/notificacoes",
          },
        ]

      case "estoquista":
        return [
          {
            title: "Meu Dashboard",
            icon: Package,
            href: "/estoque",
          },
          {
            title: "Produtos",
            icon: Package,
            children: [
              { title: "Cadastrar Produto", href: "/estoque/produtos", icon: Package },
              { title: "Movimentações", href: "/estoque/movimentacoes", icon: TrendingUp },
              { title: "Relatórios", href: "/estoque/relatorios", icon: FileText },
            ],
          },
          {
            title: "Notificações",
            icon: Bell,
            href: "/notificacoes",
          },
        ]

      default:
        return []
    }
  }

  const menuItems = getMenuItemsByRole()

  const getDisplayName = () => {
    switch (userRole) {
      case "admin":
        return "João Silva - Admin"
      case "sdr":
        return "Maria Santos - SDR"
      case "estoquista":
        return "Carlos Oliveira - Estoquista"
      default:
        return userName || "Usuário"
    }
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onToggle} />}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 z-50 h-full w-64 bg-sidebar border-r border-sidebar-border shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between p-6 border-b border-sidebar-border bg-sidebar">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
                <Building2 className="h-5 w-5 text-sidebar-primary-foreground" />
              </div>
              <div>
                <span className="font-bold text-sidebar-foreground text-lg">CRM Pro</span>
                <p className="text-xs text-muted-foreground">Sistema Omnichannel</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-4 border-b border-sidebar-border bg-sidebar">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/50">
              <div className="h-10 w-10 rounded-full bg-sidebar-primary flex items-center justify-center">
                <UserCheck className="h-5 w-5 text-sidebar-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-sidebar-foreground truncate">{getDisplayName()}</p>
                <Badge variant="secondary" className="text-xs mt-1">
                  {userRole === "admin" ? "Administrador" : userRole === "sdr" ? "SDR/Vendedor" : "Estoquista"}
                </Badge>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 bg-sidebar">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <div key={item.title}>
                  {item.children ? (
                    <div>
                      <Button
                        variant="ghost"
                        className={`w-full justify-between text-left h-10 px-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                          item.children.some((child) => pathname === child.href)
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : ""
                        }`}
                        onClick={() => toggleSection(item.title.toLowerCase())}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="h-4 w-4" />
                          <span className="font-medium">{item.title}</span>
                        </div>
                        {expandedSections.includes(item.title.toLowerCase()) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </Button>
                      {expandedSections.includes(item.title.toLowerCase()) && (
                        <div className="ml-3 mt-1 space-y-1 border-l border-sidebar-border pl-3">
                          {item.children.map((child) => (
                            <Link key={child.href} href={child.href}>
                              <Button
                                variant="ghost"
                                size="sm"
                                className={`w-full justify-start text-left h-9 px-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                                  pathname === child.href
                                    ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
                                    : ""
                                }`}
                                onClick={() => onToggle()}
                              >
                                {child.icon && <child.icon className="mr-3 h-4 w-4" />}
                                {child.title}
                              </Button>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link href={item.href!}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start h-10 px-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                          pathname === item.href ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium" : ""
                        }`}
                        onClick={() => onToggle()}
                      >
                        <item.icon className="mr-3 h-4 w-4" />
                        <span className="font-medium">{item.title}</span>
                      </Button>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </nav>

          <div className="p-4 border-t border-sidebar-border bg-sidebar">
            <Button
              variant="ghost"
              className="w-full justify-start h-10 px-3 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut className="mr-3 h-4 w-4" />
              <span className="font-medium">Sair do Sistema</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

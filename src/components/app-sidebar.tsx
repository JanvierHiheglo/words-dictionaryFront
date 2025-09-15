"use client"

import * as React from "react"
import { BookOpen, Bot, Command, Settings2, Users } from "lucide-react"

import { NavMain } from "../components/nav-main"

import {
  Sidebar,
  SidebarContent,

  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../components/ui/sidebar"

import { useAuth } from "../context/AuthContext"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user, logout } = useAuth()

  // menus accessibles à tout le monde
  let navMain = [
    // {
    //   title: "Accueil",
    //   url: "/",
    //   icon: SquareTerminal,
    // },
    {
      title: "Mots",
      url: "/",
      icon: BookOpen,
      
    },
  ]

  // menus pour Manager + Admin
  // if (user?.role === "manager" || user?.role === "admin") {
    navMain.push({
      title: "Propositions",
      url: "/propositions",
      icon: Settings2,
    })
  // }

  // menus réservés à Admin
  // if (user?.role === "admin") {
    navMain.push(
      {
        title: "Gestion des langues",
        url: "/langues",
        icon: Bot,
      },
      {
        title: "Gestion des utilisateurs",
        url: "/users",
        icon: Users,
      },
      {
        title: "Gestion du dictionnaire",
        url: "/dictionnaire",
        icon: Settings2,
      }
    )
  // }

  // données utilisateur (en bas de la sidebar)
  const userData = {
    name: user?.email || "Invité",
    email: user?.role ? `Rôle: ${user.role}` : "",
    avatar: "/avatars/shadcn.jpg", // tu pourras mettre l’avatar venant de ton API
  }

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Dictionnaire</span>
                  <span className="truncate text-xs">Multilingue</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={navMain} />
        
      
      </SidebarContent>

      
    </Sidebar>
  )
}

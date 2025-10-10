import { 
  Calculator, 
  Infinity, 
  Grid3x3, 
  GitBranch,
  Activity,
  Sigma
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";

const calculatorItems = [
  {
    title: "Производные",
    url: "/",
    icon: Activity,
  },
  {
    title: "Интегралы",
    url: "/integral",
    icon: Sigma,
  },
  {
    title: "Матрицы",
    url: "/matrix",
    icon: Grid3x3,
  },
  {
    title: "Комплексные числа",
    url: "/complex",
    icon: GitBranch,
  },
  {
    title: "Пределы",
    url: "/limit",
    icon: Infinity,
  },
  {
    title: "Диф. уравнения",
    url: "/differential",
    icon: Calculator,
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
            <Calculator className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Math Calc</h2>
            <p className="text-xs text-muted-foreground">Высшая математика</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Калькуляторы</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {calculatorItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.url === '/' ? 'derivative' : item.url.substring(1)}`}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

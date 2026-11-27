import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Produção',
      items: [
        { label: 'Produtos', icon: 'package', href: '/produtos' },
        { label: 'Ordens de Produção', icon: 'clipboard', href: '/ordens-producao' },
        { label: 'Máquinas', icon: 'wrench', href: '/maquinas' },
        { label: 'Materiais', icon: 'layers', href: '/materiais' },
        { label: 'Fornecedores', icon: 'truck', href: '/fornecedores' },
      ],
    },
    {
      title: 'Relatórios',
      items: [
        { label: 'Analytics', icon: 'chart', href: '/charts' },
      ],
    },
    {
      title: 'Operações',
      items: [
        { label: 'Caixa de entrada', icon: 'mail', href: '/inbox', badge: '3' },
        { label: 'Arquivos', icon: 'grid', href: '/files' },
        {
          label: 'Financeiro',
          icon: 'dollar',
          children: [
            { label: 'Faturas', icon: 'dollar', href: '/invoice' },
            { label: 'Cobrança', icon: 'tag', href: '/billing' },
          ],
        },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})

# 🧳 TravelPlanner - Planejador de Viagens em Grupo

Uma aplicação moderna e completa para planejar viagens em grupo, desenvolvida com React, TypeScript e tecnologias de ponta.

## ✨ Funcionalidades

### 🔐 Autenticação
- Sistema de login e registro
- Gerenciamento de perfil de usuário
- Autenticação persistente

### 👥 Gerenciamento de Grupos
- Criação de grupos de viagem
- Convite de membros
- Controle de permissões (admin/membro)

### 📅 Itinerário Inteligente
- Editor de atividades com drag & drop
- Integração com Google Maps para navegação
- Integração com Uber para transporte
- Categorização de atividades (atrações, restaurantes, transporte, etc.)
- Horários e duração das atividades

### 💰 Controle de Orçamento
- Orçamento total e por categorias
- Registro de despesas
- Divisão automática de custos
- Relatórios de gastos
- Alertas de orçamento

### 📸 Compartilhamento de Fotos
- Upload de fotos da viagem
- Organização por localização
- Sistema de tags
- Galeria compartilhada

### 💬 Chat em Tempo Real
- Mensagens instantâneas
- Compartilhamento de localização
- Notificações de atividades

## 🚀 Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS
- **Framer Motion** - Animações
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Zustand** - Gerenciamento de estado
- **React Router** - Roteamento
- **React Query** - Cache e sincronização de dados

### Integrações
- **Google Maps API** - Navegação e localização
- **Uber API** - Solicitação de corridas
- **React Beautiful DnD** - Drag and drop

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd travel-planner
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto em modo de desenvolvimento**
```bash
npm run dev
```

4. **Acesse a aplicação**
```
http://localhost:5173
```

### Credenciais de Demo
- **Email:** joao@example.com
- **Senha:** 123456

## 📱 Funcionalidades Principais

### Dashboard
- Visão geral dos grupos de viagem
- Estatísticas de gastos e atividades
- Atividades recentes
- Acesso rápido aos grupos

### Criação de Grupos
- Formulário intuitivo para criar grupos
- Definição de orçamento por categorias
- Configuração de datas e destino
- Adição de membros

### Visualização de Grupos
- **Aba Itinerário:** Lista de atividades com integração ao Google Maps e Uber
- **Aba Orçamento:** Controle de gastos e categorias
- **Aba Fotos:** Galeria compartilhada
- **Aba Chat:** Comunicação em tempo real

### Integrações Externas
- **Google Maps:** Navegação direta para locais
- **Uber:** Solicitação de corridas com destino pré-definido
- **Sistema de Notificações:** Alertas de atividades e gastos

## 🎨 Design e UX

- **Design Responsivo:** Funciona perfeitamente em desktop, tablet e mobile
- **Interface Moderna:** Design limpo e intuitivo
- **Animações Suaves:** Transições e micro-interações
- **Tema Consistente:** Paleta de cores e tipografia padronizadas
- **Acessibilidade:** Componentes acessíveis e navegação por teclado

## 🔧 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Auth/           # Componentes de autenticação
│   ├── Dashboard/      # Componentes do dashboard
│   ├── Group/          # Componentes de grupos
│   └── Layout/         # Componentes de layout
├── store/              # Gerenciamento de estado (Zustand)
├── types/              # Definições de tipos TypeScript
└── utils/              # Funções utilitárias
```

## 🚀 Próximas Funcionalidades

- [ ] Sistema de notificações push
- [ ] Modo offline com sincronização
- [ ] Integração com mais serviços de transporte
- [ ] Sistema de avaliações de locais
- [ ] Exportação de itinerários em PDF
- [ ] Integração com redes sociais
- [ ] Sistema de backup automático

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ para demonstrar habilidades em desenvolvimento frontend moderno.

---

**TravelPlanner** - Transformando o planejamento de viagens em grupo em uma experiência incrível! 🌍✈️

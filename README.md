# PayGate - Gateway de Pagamento

Um aplicativo moderno de gateway de pagamento com suporte para PIX, Cartões e Criptomoedas.

![demonstração](https://github.com/eumatoliveira/App-Bank-Card-Crypto-payments-/blob/main/V%C3%ADdeo%20sem%20t%C3%ADtulo%20%E2%80%90%20Feito%20com%20o%20Clipchamp.gif).

## 🚀 Funcionalidades

### Métodos de Pagamento
- **PIX**: Pagamento via QR Code ou Chave PIX
- **Cartão**: Suporte para múltiplos cartões (Visa, Mastercard)
- **Criptomoedas**: Bitcoin (BTC), Ethereum (ETH), Tether (USDT)

### Telas Principais
- **Home**: Visão geral do saldo e transações recentes
- **Faturas**: Visualização de faturas atuais e histórico
- **Atalhos de Pagamento**: Acesso rápido aos métodos de pagamento
- **Ajuda**: Central de ajuda com FAQ e contatos

## 🎨 Design

O aplicativo foi desenvolvido com foco em:
- **Design Moderno**: Gradientes vibrantes e animações suaves
- **Dark Mode**: Interface elegante em modo escuro
- **Responsivo**: Funciona perfeitamente em dispositivos móveis e desktop
- **Micro-animações**: Feedback visual para todas as interações
- **Glassmorphism**: Efeitos de vidro fosco para elementos elevados

## 📱 Como Usar

### Instalação
1. Abra o arquivo `index.html` em um navegador moderno
2. Para melhor experiência mobile, use as ferramentas de desenvolvedor (F12) e ative o modo de dispositivo móvel

### Navegação
- Use a barra de navegação inferior para alternar entre as telas
- Clique nos atalhos de pagamento para acessar rapidamente os métodos de pagamento
- Use o botão de ajuda (?) no topo para acessar a central de ajuda

### Pagamentos

#### PIX
1. Clique no atalho "PIX"
2. Escolha entre QR Code ou Chave PIX
3. Para Chave PIX: insira a chave e o valor
4. Confirme o pagamento

#### Cartão
1. Clique no atalho "Cartão"
2. Selecione um cartão salvo ou adicione um novo
3. Insira o valor e o CVV
4. Confirme o pagamento

#### Criptomoedas
1. Clique no atalho "Crypto"
2. Selecione a criptomoeda (BTC, ETH, USDT)
3. Insira o endereço da carteira e o valor em BRL
4. Veja a conversão automática
5. Confirme o pagamento

### Faturas
- Visualize sua fatura atual e o vencimento
- Acesse o histórico de faturas pagas
- Baixe a fatura atual em PDF

### Ajuda
- Pesquise por tópicos de ajuda
- Navegue pelas perguntas frequentes
- Entre em contato via email ou telefone

## 🛠️ Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Design moderno com variáveis CSS e animações
- **JavaScript (Vanilla)**: Lógica da aplicação sem dependências
- **Google Fonts**: Tipografia Inter

## 🎯 Recursos Técnicos

### Design System
- Variáveis CSS para cores, espaçamentos e tipografia
- Gradientes personalizados para cada método de pagamento
- Sistema de sombras e bordas arredondadas
- Transições suaves e animações

### Funcionalidades JavaScript
- Gerenciamento de estado da aplicação
- Navegação entre telas
- Processamento de pagamentos (simulado)
- Conversão de moedas para criptomoedas
- Sistema de notificações toast
- Accordion para FAQ
- Toggle de visibilidade do saldo

### Acessibilidade
- Estrutura HTML semântica
- Contraste adequado de cores
- Feedback visual para todas as interações
- Suporte para navegação por teclado

## 📊 Estrutura de Arquivos

```
PaymentGatewayApp/
├── index.html      # Estrutura HTML principal
├── styles.css      # Estilos e design system
├── app.js          # Lógica da aplicação
└── README.md       # Documentação
```

## 🔒 Segurança

**Nota**: Este é um projeto de demonstração. Em produção, você deve:
- Implementar autenticação segura
- Usar HTTPS para todas as comunicações
- Validar dados no backend
- Implementar tokenização para dados de cartão
- Usar APIs de pagamento certificadas (PCI-DSS)
- Implementar 2FA para transações
- Criptografar dados sensíveis

## 🚀 Próximos Passos

Para transformar este projeto em uma aplicação real:
1. Integrar com APIs de pagamento reais (Stripe, Mercado Pago, etc.)
2. Implementar backend com Node.js/Express ou similar
3. Adicionar banco de dados (MongoDB, PostgreSQL)
4. Implementar autenticação (JWT, OAuth)
5. Adicionar testes unitários e de integração
6. Configurar CI/CD
7. Transformar em PWA (Progressive Web App)
8. Adicionar notificações push
9. Implementar analytics

## 📝 Licença

Este projeto é apenas para fins educacionais e de demonstração.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ usando tecnologias web modernas.

---

**Importante**: Este é um protótipo funcional. Não use em produção sem implementar as medidas de segurança adequadas.

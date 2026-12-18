# Estrutura de um projeto completo

Stack sugerida: Next.js + TypeScript + Tailwind, React Three Fiber para o 3D, PostgreSQL (ou Supabase), provedor de pagamento (Pix e cartão) e API de WhatsApp.

```
pente-fino/
├── app/
│   ├── layout.tsx              # fontes, metadados, menu flutuante, rodapé
│   ├── page.tsx                # home: junta todas as seções
│   ├── agendar/page.tsx        # fluxo de agendamento (4 passos)
│   ├── clube/page.tsx          # planos e assinatura
│   ├── loja/page.tsx           # lista de produtos
│   ├── loja/[slug]/page.tsx    # página de cada produto
│   ├── carrinho/page.tsx
│   ├── vale-presente/page.tsx
│   ├── minha-conta/page.tsx    # agendamentos, assinatura, histórico
│   └── api/
│       ├── agendamentos/route.ts   # horários livres e reservas
│       ├── pagamentos/route.ts     # sinal de R$ 10 e assinaturas
│       ├── webhooks/route.ts       # confirmação do pagamento
│       └── lembretes/route.ts      # WhatsApp na véspera
├── components/
│   ├── sections/               # Hero, Cardapio, PorQue, Barbeiros, Clube,
│   │                           # Loja, ValePresente, Avaliacoes, Faq, Onde
│   ├── three/                  # Canvas único, Cadeira, Tesoura, Relogio...
│   └── ui/                     # Botao, Pilula, Acordeao, Chip, Cursor
├── data/                       # serviços, barbeiros, cortes, planos, produtos
├── lib/                        # agenda, preços, validações, cliente do banco
├── public/models/              # modelos .glb comprimidos
├── public/images/              # fotos dos barbeiros e dos cortes (P&B)
├── prisma/schema.prisma        # modelo do banco de dados
└── README.md
```

## O que cada parte resolve
- **Agendamento:** serviço → barbeiro → horário (calculado pela agenda, descontando reservas) → sinal de R$ 10.
- **Banco de dados:** barbeiros, serviços, horários de trabalho, agendamentos, clientes, assinaturas, produtos, pedidos e vales-presente (com código e saldo).
- **Pagamento:** Pix e cartão; o webhook confirma o pagamento e só então libera o horário.
- **Lembretes:** WhatsApp um dia antes e confirmação na hora do agendamento.
- **Login do cliente:** por e-mail ou WhatsApp, sem senha.
- **Painel interno:** agenda do dia, bloqueio de horários, preços, assinantes e vales vendidos.
- **3D:** um único Canvas fixo, carregamento sob demanda e imagens estáticas para quem não tem WebGL.

## Ordem sugerida de construção
1. Site vitrine (home com seções e 3D).
2. Banco de dados e agendamento, sem pagamento.
3. Pagamento do sinal e lembretes.
4. Clube, loja e vale-presente.
5. Painel interno e métricas.

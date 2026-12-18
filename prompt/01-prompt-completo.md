# Prompt completo: site "Pente Fino" (com modelos 3D)

Cole o bloco abaixo em um agente de código (Claude Code, Cursor etc.).

```
Crie um site de página única, em português do Brasil, para a barbearia fictícia "Pente Fino". Quero uma experiência premium e editorial, com objetos 3D reais e animações guiadas por scroll. Nada de visual genérico de template.

STACK
- Next.js + TypeScript + Tailwind.
- Three.js com React Three Fiber e @react-three/drei para o 3D.
- GSAP + ScrollTrigger (ou Framer Motion) para animações e Lenis para scroll suave.
- Mobile-first e responsivo. Respeite prefers-reduced-motion.
- Um único <Canvas> fixo, atrás do conteúdo, usando <View> do drei para ancorar cada objeto 3D ao seu elemento DOM. Isso evita vários contextos WebGL.

DIREÇÃO VISUAL
- Paleta monocromática: preto #0b0b0c, off-white #e8e6e3, cinzas intermediários. Sem cor de destaque. O contraste vem das seções que alternam entre fundo escuro e claro.
- Tipografia:
  - Display: sans geométrica larga (Syne, Unbounded ou Clash Display), usada em dois pesos na mesma frase. A primeira parte em peso leve (400), a parte-chave em extra-bold (800). Exemplo: "Todo corte **tem um número.**"
  - Rótulos e dados: monoespaçada pequena em caixa-alta com tracking aberto (JetBrains Mono ou Space Mono). Exemplo: "#1 · POR QUE AGENDAR AQUI".
  - Texto corrido: Manrope ou similar.
- Cantos arredondados generosos, botões em pílula com ícone de seta circular que gira no hover, sombras suaves e longas.
- Fotos dos barbeiros e dos produtos em preto e branco, com iluminação de estúdio e cone de luz de cima.

NAVEGAÇÃO
- Barra flutuante centralizada em pílula translúcida com blur: Serviços, Barbeiros, Clube, Loja, Endereço. O item da seção atual fica destacado com um pontinho embaixo (scrollspy). Em telas estreitas, a pílula some.
- Logo à esquerda (ícone de pente + "PENTE FINO").
- À direita, botão "Agendar ↗" fixo.
- Etiqueta de status em mono: "FECHADO AGORA · ABRE HOJE ÀS 9:00" ou "ABERTO AGORA · FECHA ÀS 20:00", calculada pelo horário real.
- Barra de progresso de scroll fina no topo.

MODELOS 3D (.glb, comprimidos com Draco, no máximo 1,5 MB cada, até 30 mil triângulos)
1. cadeira-barbeiro.glb: cadeira reclinável vintage com couro preto estofado em gomos, base circular cromada e apoio de pé.
2. tesoura.glb, maquina.glb e navalha.glb: cromo escovado com detalhes pretos.
3. relogio.glb: relógio de parede redondo, aro cromado, mostrador preto e ponteiros brancos.
4. pote-pomada.glb, frasco-pump.glb, conta-gotas.glb, tonico.glb e pente.glb: objetos de bancada e de loja.
5. Vale-presente: cartão metálico prateado como plano com cantos arredondados (RoundedBox) e material físico procedural (sem arquivo .glb).
Se não houver os arquivos, gere os modelos em Blender (ou com um gerador de modelos 3D) seguindo estas descrições. Se usar modelos de terceiros, só use licença CC0 ou CC-BY e registre os créditos no README.

MATERIAIS E LUZ
- MeshPhysicalMaterial. Cromo: metalness 1, roughness 0.15. Couro: roughness 0.55 com clearcoat leve.
- Ambiente com HDRI de estúdio escuro (drei Environment, preset "studio", intensidade baixa).
- No hero, um SpotLight de cima desenhando o cone de luz, com sombra suave no chão (ContactShadows).
- Nas seções claras, luz difusa e sombras longas e suaves.

SEÇÕES

1. Hero (fundo preto)
- As palavras "pente" (peso 400) e "fino" (peso 800) ocupam a tela inteira, e a cadeira 3D fica entre elas, sob um cone de luz. "pente" fica atrás da cadeira e "fino" na frente.
- Na intro, a cadeira entra girando 360° em 1,2 s e para de frente. Depois acompanha o mouse com rotação suave limitada a ±25° (lerp). No scroll, afasta-se levemente e escurece.
- Texto: "Você escolhe o corte. A gente passa o pente fino." Subtexto: "Degradê, navalha e barba na toalha quente. Agende seu barbeiro em menos de um minuto."
- CTAs "Agendar cadeira ↗" e "Ver preços". Abaixo, uma linha mono: "★★★★★ 4,9 | 612 AVALIAÇÕES NO GOOGLE".
- O hero tem a altura do próprio conteúdo, sem 100vh.

2. Cardápio (fundo claro)
- Título "Todo corte tem um número." Subtexto: "O preço já inclui a lavagem, a toalha quente no pescoço e o pezinho na saída. Sem surpresa na cadeira."
- Lista numerada #0 a #6, cada linha com nome, descrição curta, duração, preço e botão "Agendar ↗".
- Itens: Degradê R$60 (45 min), Disfarçado R$55 (40 min), Na tesoura R$70 (50 min), Pezinho e contorno R$30 (20 min), Barba desenhada R$40 (25 min), Barba na toalha quente R$50 (35 min), Corte e barba R$95 (70 min).
- No hover, a linha fica em destaque e as outras esmaecem. Um objeto 3D (tesoura, máquina ou navalha, conforme a linha) segue o cursor com atraso, inclina pela velocidade do mouse e simula motion blur com rotação rápida. Esconder o objeto em telas sem hover.
- Rodapé em mono: "TODO SERVIÇO TERMINA COM O PEZINHO NA NAVALHA · PIX E CARTÃO NA CADEIRA".

3. Por que agendar aqui (fundo claro)
- Frase central grande: "Ninguém merece mandar direct à meia-noite por **um horário às 14h.**"
- Relógio, frasco e pote 3D flutuam ao redor, em profundidades diferentes, com parallax pelo scroll, rotação lenta contínua e sombra desfocada projetada no fundo.
- Três pílulas pretas com número grande e texto mono: "−1 dia · LEMBRETE NO WHATSAPP NA VÉSPERA", "60 s · PARA AGENDAR, DE MADRUGADA OU NÃO", "R$ 10 · DE SINAL, QUE SAI DO VALOR DO CORTE".

4. Barbeiros (fundo preto)
- Título "Quatro espelhos. **Escolha o seu.**" Subtexto: "Cada barbeiro tem a própria bancada e a própria agenda. Escolha um espelho para acender a luz dele."
- 4 painéis verticais, cada um com uma luminária pendente sobre ele. O painel em hover (ou toque) expande e se acende, mostrando foto, nome (#1 Caio, #2 Renan, #3 Toninho, #4 Davi) e uma linha mono com especialidade e anos de cadeira. Os demais escurecem.
- Abaixo, chips de filtro (Todos, Caio, Renan, Toninho, Davi) e um grid 4×2 de cortes em fotos P&B, com o nome do corte, o preço, "AGENDAR ESTE CORTE →" e uma tag "VER DE COSTAS" que alterna a vista do retrato. O filtro reorganiza o grid com animação de layout.
- Cortes: Degradê com risca R$65, Cacheado disfarçado R$60, Franja texturizada R$70, Social com risca R$70, Máquina e barba R$85, Topete solto R$70, Degradê com desenho R$75, Barba cheia R$95.

5. Clube (fundo claro)
- Título "Seu corte, **no calendário.**" Subtexto: "Um degradê segura umas três semanas. Quem é do clube tem cadeira fixa e paga menos do que avulso."
- Três cards de assinatura sobrepostos e levemente rotacionados. O do meio (preto, etiqueta "MAIS ESCOLHIDO") fica em destaque.
  - Pezinho R$69/mês: dois pezinhos por mês, 10% em qualquer corte, agenda com 14 dias de antecedência. Economiza R$ 09 por mês.
  - Clube do Degradê R$149/mês: dois degradês por mês, pezinho à vontade, cadeira segurada sexta sim, sexta não. Economiza R$ 20 por mês. Botão "Entrar no clube ↗".
  - Toda semana R$289/mês: um corte por semana, barba desenhada inclusa, primeira escolha dos horários de sábado. Economiza R$ 56 por mês.
- No hover, os cards se endireitam. No mobile, empilham.

6. Loja (fundo preto)
- Título "O que seu barbeiro **usou em você.**" Subtexto: "Leve na hora do corte ou receba em casa no dia seguinte."
- Produtos 3D sob cone de luz: Pomada matte R$59 (100 g), Óleo para barba R$49 (30 ml), Tônico capilar R$45 (200 ml), Pente de bolso R$29 (acetato), cada um com botão "Adicionar +".
- No hover, o modelo gira devagar e sobe 6 px. Ao clicar em "Adicionar", o modelo dá um pequeno pulo e o botão confirma "Adicionado ✓".

7. Vale-presente (fundo preto)
- Título "Uma cadeira, **de presente.**" Subtexto: "Chega por e-mail em um minuto, vale para qualquer serviço ou produto e não vence."
- Cartão metálico prateado em 3D que inclina com o mouse, com reflexo anisotrópico que acompanha o cursor. O valor impresso (textura gerada em canvas) atualiza ao escolher R$ 80, R$ 150 ou R$ 250. Botão "Enviar vale-presente ↗".

8. Avaliações (fundo claro)
- A nota "4,9" gigante à esquerda e, à direita, um card preto de depoimento empilhado sobre outros cards. Navegação "1 / 4 · PRÓXIMO →" e transição em carrossel de pilha. Cada depoimento tem autor e serviço em mono.
- Exemplo: "O Caio salvou um degradê que outra barbearia destruiu. Marquei o próximo antes de levantar." (Marcos · Degradê)

9. FAQ (fundo preto)
- Título "Antes de **agendar.**" à esquerda e acordeão à direita: Por que um sinal de R$ 10? / E se eu me atrasar? / Quando marco o próximo corte? / Vocês atendem sem hora marcada? / Como eu pago?
- Embaixo, uma faixa de recrutamento: "Contratando: **duas cadeiras para alugar** · clientela fixa, seus horários, sua agenda" com o botão "Quero saber".

10. Onde fica (fundo preto) e rodapé
- Título "Dois degraus **abaixo da rua.**", endereço fictício, horários (seg a sex 9h às 20h, sábado 8h às 18h, domingo fechado) e um mapa estilizado em P&B (SVG).
- Rodapé com o nome "PENTE FINO" gigante em contorno, links e a nota "Site de demonstração · marca, preços e fotos são fictícios".

MICROINTERAÇÕES
- Cursor com atraso em links e botões.
- Botões com seta que gira no hover.
- Reveal de títulos por palavra, com máscara.
- Sem elementos que fiquem invisíveis esperando um observer: tudo que é lido deve estar visível no estado inicial.

PERFORMANCE E FALLBACK
- Carregue cada modelo só quando sua seção estiver a menos de 1 viewport de distância (lazy + Suspense) e use useGLTF.preload só para a cadeira do hero.
- Limite o DPR a 1.5 e use frameloop="demand" quando nenhum objeto estiver animando.
- Em celular, reduza para 1 canvas, sem sombras dinâmicas e com rotação automática em vez de seguir o mouse.
- Se WebGL falhar ou o usuário usar prefers-reduced-motion, mostre uma imagem PNG estática de cada objeto (render do próprio modelo) no lugar do 3D.
- Imagens em AVIF/WebP. Alvo: Lighthouse de desempenho acima de 85 no mobile e 60 fps no desktop.

ACESSIBILIDADE
- Contraste AA, foco visível, navegação por teclado, alt em todas as imagens e aria-label nos objetos 3D decorativos (ou aria-hidden quando só decoram).

ENTREGA
- Componentes organizados por seção.
- Dados (serviços, barbeiros, cortes, planos, produtos, depoimentos, FAQ) em arquivos separados.
- Pasta /public/models com os .glb e um script de compressão (gltf-transform com Draco).
- README com instruções de execução e a origem e licença de cada modelo.
```

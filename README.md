# Pente Fino — pacote do site

Site fictício de barbearia, criado a partir da análise de um vídeo de referência. Preto e off-white, tipografia em dois pesos, rótulos em mono e objetos 3D que reagem ao mouse e ao scroll.

## O que há neste pacote

| Pasta / arquivo | Conteúdo |
|---|---|
| `site/index.html` | Site funcional em um único arquivo (HTML + CSS + JavaScript + 3D em Three.js) |
| `prompt/01-prompt-completo.md` | Prompt completo para recriar o site em um agente de código, já com os modelos 3D |
| `docs/ANALISE-DO-VIDEO.md` | Análise do vídeo de referência: estilo, seções e interações |
| `docs/ESTRUTURA-DO-PROJETO.md` | Estrutura de um projeto completo de produção (Next.js, banco, pagamento, lembretes) |
| `docs/AJUSTES-FEITOS.md` | Histórico das correções feitas depois da primeira versão |

## Como abrir o site

Dê dois cliques em `site/index.html`. É preciso internet, porque as fontes vêm do Google Fonts e o Three.js vem da CDN jsDelivr (versão 0.158.0). Sem internet, a página abre, mas com fontes padrão e sem 3D (as ilustrações 2D aparecem no lugar).

O arquivo não tem as tags `<html>`, `<head>` e `<body>`, porque foi escrito para ser publicado como página (Artifact). Os navegadores aceitam assim, mas aparece uma margem de 8 px nas bordas. Para hospedar em um servidor próprio, envolva o conteúdo em uma estrutura HTML completa e defina `body{margin:0}`.

## Como o 3D funciona

- Um único `<canvas>` fixo fica acima do conteúdo, sem capturar cliques.
- Cada elemento da página serve de âncora: o código lê a posição dele a cada quadro e coloca o modelo 3D no mesmo lugar.
- Os modelos são construídos por código (sem arquivos `.glb`), com materiais cromados e de couro e um estúdio de luz criado por código.
- Se o WebGL falhar, ou se o usuário preferir menos movimento, o site mostra as ilustrações 2D.

## Seções do site

Hero · Cardápio (#0) · Por que agendar (#1) · Barbeiros (#2) · Clube (#3) · Loja (#4) · Vale-presente · Avaliações (#5) · FAQ · Onde fica (#6)

## Limitações

- Marca, endereço, preços e depoimentos são fictícios.
- Os retratos são silhuetas, não fotos reais.
- Botões de agendar, assinar e comprar são demonstrativos: não existe backend.
- Os modelos 3D são simplificados. Para um acabamento de produção, substitua-os por modelos `.glb` feitos em Blender.

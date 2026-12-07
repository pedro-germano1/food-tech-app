# Food Tech: app mobile da hamburgueria (PIM IV, Etapa 5, UNIP ADS)

Autor: Pedro Germano. Projeto da faculdade, parte de desenvolvimento mobile de um trabalho em grupo.

## Stack
- React Native + Expo (Expo Go), TypeScript.
- React Navigation (stack + abas inferiores), AsyncStorage, Expo SecureStore (sessão/JWT).
- Ícones: @expo/vector-icons (Ionicons). Animações: API Animated do React Native. Fonte do sistema.

## Estrutura (src/)
- `screens/`: Login, Registro, Home, Cardápio, Produto, Carrinho, Checkout, Acompanhamento, Pedidos, Perfil, Endereços, Favoritos.
- `components/`: componentes compartilhados (PressableScale, Skeleton, Toast, ui.tsx, etc.).
- `context/`: Auth, Carrinho, Endereços, Favoritos, Sincronização.
- `domain/`: regras puras de preço, promoção, frete e "pedir de novo" (testadas).
- `services/`: `apiHttp.ts` (API real) e `apiMock.ts` (API simulada), escolhidas por `config.USAR_MOCK`; `sincronizacao.ts` (cache de leitura + fila de pedidos offline com chave de idempotência); `armazenamento.ts`.
- `theme.ts`: design system (cores, tipografia, espaçamentos). `config.ts`: configurações.
- `assets/produtos/`: 13 ilustrações originais dos produtos (não são fotos; podem ser trocadas mantendo os nomes).

## Identidade visual
Azul-marinho #0A1F44, azul de ação #1D6FE8, fundo #F4F7FC, branco. Amarelo #FFB84D só para promoções. Logo em `assets/logo.png`.

## Regras de negócio
- Preço do item = preço (ou promocional) + acréscimo do tamanho + adicionais. Subtotal a preço de tabela; desconto = economia das promoções.
- Taxa de entrega R$ 6,00; grátis quando os itens (com promoção) chegam a R$ 70,00; retirada não tem taxa nem endereço.
- O servidor é a fonte do total: os valores no app são estimativa. Quantidade máxima por item: 20.
- Pagamento é SIMULADO (Pix/Cartão/Dinheiro só registram a escolha). O acompanhamento é DEMONSTRAÇÃO (avança por tempo), e isso deve ficar claro na tela.
- Status: Recebido, Confirmado, EmPreparo, SaiuParaEntrega (entrega), ProntoParaRetirada (retirada), Entregue, Cancelado.

## Como rodar
O repositório tem só o código (sem package.json). Crie um projeto Expo e copie `src`, `assets` e `App.tsx` para dentro:
```
npx create-expo-app@latest food-tech --template blank-typescript
cd food-tech
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage expo-secure-store expo-status-bar @expo/vector-icons
npx expo install react-dom react-native-web @expo/metro-runtime
```
Celular: `npx expo start` (QR Code no Expo Go). Navegador: `npx expo start --web`. Demo: demo@foodtech.com / 123456.

## Estado atual
- Redesign concluído e testado no iPhone (Expo Go). A versão web (react-native-web) NÃO foi testada: conferir botões e caixas de confirmação (Alert não funciona na web).
- Bug já corrigido: `PressableScale` usa um único elemento animado (antes esticava o layout no celular).
- Integração com a API real da Etapa 4 pendente: o contrato mudou (modalidade, desconto, adicionais, tamanhos, preço promocional, status novos).
- Fora de escopo, de propósito: notificações, cupom, preferências.

## Regras ao mexer no código
- Não quebrar o que funciona; não deixar botão sem ação nem tela incompleta; não inventar dados.
- Manter as regras de preço só em `src/domain/preco.ts`. Textos da interface em português.
- Rodar a checagem de tipos e conferir no Expo Go depois de mudanças visuais.

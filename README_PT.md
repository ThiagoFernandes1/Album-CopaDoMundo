# 🏆 Álbum Copa do Mundo 2026

Um site interativo para coleção de figurinhas da Copa do Mundo 2026 com suporte a abrir pacotes, colar figurinhas e visualizar seu progresso.

## 🎮 Features

- **Abrir Pacotes**: Clique no pacote para abrir e receber 5 figurinhas aleatórias
- **Coleção Interativa**: Veja todas as figurinhas coletadas organizadas por time
- **Figurinhas Duplicadas**: Identifique facilmente as cópias que você possui
- **Progresso Visual**: Acompanhe seu progresso de preenchimento do álbum com barras percentuais
- **Persistência**: Seus dados são salvos no navegador (localStorage) automaticamente
- **Design Responsivo**: Interface intuitiva e colorida

## 🛠️ Tecnologias

- **Next.js 16** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Styling
- **Context API** - Gerenciamento de estado
- **localStorage** - Persistência de dados

## 📦 Como Instalar

```bash
# Clonar ou extrair o projeto
cd album

# Instalar dependências
npm install

# Rodar servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver a aplicação.

## 🎯 Como Usar

### Abrir Pacotes
1. Na aba **"Abrir Pacotes"**, clique no pacote roxo
2. Aguarde a animação de abertura
3. Receba 5 figurinhas aleatórias
4. Figurinhas repetidas aparecem marcadas com ⭐

### Ver Álbum
1. Clique na aba **"Ver Álbum"**
2. Veja seu progresso geral em percentual
3. Clique em cada time para expandir/recolher
4. Veja a quantidade de figurinhas por time
5. Visualize as figurinhas duplicadas em uma aba separada

### Gerenciar Figurinhas
- Passe o mouse sobre uma figurinha para ver o botão de remover (🗑️)
- Clique para remover a figurinha de sua coleção

## 📊 Estrutura de Dados

O projeto inclui 8 times da Copa do Mundo 2026:
- 🇧🇷 Brasil
- 🇦🇷 Argentina
- 🇫🇷 França
- 🇩🇪 Alemanha
- 🇪🇸 Espanha
- 🇧🇪 Bélgica
- 🇮🇹 Itália
- 🇲🇽 México

Cada time tem 8 jogadores, totalizando **64 figurinhas** para coletar.

## 🗂️ Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout principal com Provider
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globais
├── components/
│   ├── AlbumApp.tsx        # Componente principal
│   ├── PackOpener.tsx      # Lógica de abrir pacotes
│   ├── AlbumView.tsx       # Visualização do álbum
│   └── StickerCard.tsx     # Cartão individual de figurinha
├── contexts/
│   └── AlbumContext.tsx    # Context API para gerenciar estado
└── data/
    └── teams.ts           # Dados dos times e jogadores
```

## 💾 Dados Salvos

Os dados são salvos automaticamente no localStorage do navegador com a chave `album-collection`. O JSON contém:

```json
{
  "collected": [
    {
      "id": 101,
      "name": "Alisson",
      "position": "GK",
      "number": 1,
      "collectionId": "101-1234567890-0",
      "collectedAt": 1234567890,
      "duplicate": 0
    }
  ],
  "duplicates": []
}
```

## 🔧 Comandos

```bash
# Desenvolver
npm run dev

# Build para produção
npm run build

# Rodar versão produção
npm start

# Lint do código
npm run lint
```

## 🎨 Customização

### Adicionar mais times
Edite `src/data/teams.ts` e adicione novos times ao array `TEAMS`.

### Mudar cores
As cores dos times estão no campo `color` de cada time em `src/data/teams.ts`.

### Ajustar quantidade de figurinhas por pacote
Em `src/contexts/AlbumContext.tsx`, altere o loop `for (let i = 0; i < 5; i++)` para o número desejado.

## 📝 Licença

Este projeto é fornecido como está para fins educacionais e de diversão.

## 🎉 Aproveite!

Comece a coletar figurinhas e complemente seu álbum da Copa do Mundo 2026! 🏆

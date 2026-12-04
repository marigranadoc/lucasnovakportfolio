# Lucas Novak — Portfólio UGC

Portfólio responsivo em HTML, CSS e JavaScript, com duas fotos fornecidas por Lucas.

## Conteúdo

- Hero com retrato em luz neon.
- Cinco vídeos UGC verticais 9:16, com capas e reprodução sob demanda.
- O vídeo Trading & FOMO tem identificação de áudio em inglês e bandeira dos EUA.
- Apresentação, formatos de trabalho e diferenciais.
- Depoimentos preservados no template inativo `depoimentos-salvos`, sem aparecer na página nem na navegação.
- Formulário que prepara e copia uma mensagem de contato; não envia dados a um servidor.
- Português do Brasil e inglês americano, com seletor no cabeçalho. A escolha manual fica salva neste navegador.

Na primeira visita, acessos do Brasil recebem português e os demais países recebem inglês americano. A função `/api/locale` usa o país informado pela Vercel, sem solicitar GPS nem salvar endereços IP. Quando o país não estiver disponível, o idioma do navegador define a alternativa (português ou inglês). A escolha manual sempre tem prioridade.

Os cinco vídeos fornecidos pelo autor foram preparados em H.264/AAC, mantendo enquadramento, duração e áudio. Os arquivos originais permanecem fora deste repositório. Não há reprodução automática.

Para reativar depoimentos, mova a seção de dentro do template `depoimentos-salvos` para o fluxo da página, adicione os vídeos reais e restaure o link `#feedbacks` no menu.

## Prévia local

Sirva esta pasta com qualquer servidor estático e abra `index.html`. Sem a função da Vercel, a prévia usa o idioma do navegador e a escolha manual. Não há dependências nem etapa de compilação.

## Vercel

Importe este repositório, mantenha a raiz do projeto e use o preset Other. O arquivo `vercel.json` publica os arquivos, sem instalação nem compilação. A Vercel também disponibiliza a função Node em `api/locale.js`.

## Estrutura

- `index.html`: textos e seções.
- `site.css`: estilos e adaptação para celular.
- `site.js`: menu, navegação dos vídeos e cópia da mensagem.
- `i18n.js`: traduções, seleção automática e preferência manual.
- `api/locale.js`: detecção de país na Vercel, com resposta privada sem cache.
- `assets/`: retratos e fontes locais.

Nenhuma chave ou variável de ambiente é necessária.

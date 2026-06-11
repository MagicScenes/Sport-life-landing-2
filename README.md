# Sport Life — Landing Page

Landing page institucional da **Sport Life**, academia localizada no bairro Santo Amaro, em Cambé (PR). O projeto foi desenvolvido como um site single-file (HTML, CSS e JS em um único arquivo), com estética dark/industrial e identidade visual focada em performance.

## Demonstração

Abra o arquivo [`index.html`](./index.html) diretamente no navegador — não há dependências de build ou instalação.

## Estrutura da página

A landing page segue o fluxo:

1. **Hero** — chamada principal, estatísticas da academia e CTAs de matrícula
2. **Diferenciais** — cards destacando equipamentos, profissionais, treino personalizado, comunidade e estrutura
3. **Estrutura** — apresentação do espaço físico da academia
4. **Modalidades** — galeria de modalidades disponíveis (musculação, cardio, funcional, spinning, yoga)
5. **Planos** — três planos de assinatura com destaque para o mais popular
6. **Depoimentos** — avaliações de alunos
7. **Localização** — endereço, horário de funcionamento e contato (WhatsApp + mapa)
8. **CTA final** — chamada de conversão para aula experimental
9. **Blog** — segunda aba do site, com sistema de filtros por categoria e leitor de posts integrado, usada para publicar lançamentos semanais/mensais da academia

## Blog

O blog é acessado pela aba **"Blog"** no menu de navegação e funciona como uma página independente dentro do mesmo arquivo (sem reload). Principais recursos:

- Post em destaque (featured) no topo da listagem
- Filtros por categoria: Lançamentos, Treino, Nutrição, Novidades, Resultados
- Leitor de artigo completo com botão de retorno à listagem

### Como adicionar um novo post

Os posts ficam definidos no array `posts`, dentro da tag `<script>` no final do `index.html`. Para publicar um novo conteúdo, basta adicionar um novo objeto seguindo o modelo:

```javascript
{
  id: 7,
  cat: 'lancamentos',       // lancamentos | treino | nutricao | novidades | resultados
  tag: 'Lançamento',
  date: '11 Jun 2026',
  img: 'https://url-da-imagem.jpg',
  title: 'Título do post',
  excerpt: 'Resumo curto exibido no card da listagem.',
  content: `
    <h2>Subtítulo</h2>
    <p>Texto do artigo...</p>
    <ul>
      <li>Item de destaque</li>
    </ul>
  `
}
```

Não é necessário nenhuma outra alteração — o post aparece automaticamente na listagem e nos filtros correspondentes.

## Tecnologias

- HTML5
- CSS3 (variáveis nativas, grid e flexbox)
- JavaScript vanilla (sem frameworks ou dependências externas)
- Fontes: [Barlow](https://fonts.google.com/specimen/Barlow) e [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) via Google Fonts

## Identidade visual

| Elemento     | Valor               |
|--------------|---------------------|
| Cor primária | `#D42B2B` (vermelho)|
| Fundo        | `#0a0a0a` (preto)   |
| Tipografia display | Barlow Condensed |
| Tipografia texto   | Barlow |

## Personalização

Antes de publicar, atualize os seguintes pontos com as informações reais da academia:

- Endereço completo e link do Google Maps (seção `#localizacao`)
- Número de WhatsApp e e-mail de contato
- Valores e benefícios dos planos (seção `#planos`)
- Fotos do espaço (atualmente usando imagens de banco de imagens via Unsplash)
- Redes sociais no rodapé

## Licença

Projeto de uso interno desenvolvido para a Sport Life — Cambé, PR.

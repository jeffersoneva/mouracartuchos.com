# Moura Cartuchos — Landing Page

Landing page institucional da **Moura Cartuchos**, especializada em **manutenção e
recarga de impressoras** de tanque e a laser, atendendo **Taubaté e Região (SP)**.

> A empresa presta **serviços** (não vende produtos), com **busca e entrega do
> equipamento em domicílio** *(consulte condições)*. O principal canal de contato é o
> **WhatsApp**.

## Stack

- HTML5, CSS3 e JavaScript puro (sem back-end / sem build).
- Fontes: [Barlow](https://fonts.google.com/specimen/Barlow) + [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) (Google Fonts).
- Totalmente responsivo, com abordagem **mobile-first**.

## Estrutura

```
mouracartuchos.com/
├── index.html              # Página única (Header, Hero, Serviços, Atendimento, CTA, Rodapé)
├── .htaccess               # GZIP, cache, headers de segurança
├── README.md
└── assets/
    ├── css/style.css       # Estilos (paleta e componentes)
    ├── js/main.js          # Header ao rolar, reveal on scroll, ano dinâmico
    └── img/
        ├── logo.png             # Logo oficial (fundo transparente) — cabeçalho
        ├── logo-badge.jpg       # Logo em fundo amarelo — rodapé / redes
        ├── favicon.svg          # Ícone do navegador
        ├── apple-touch-icon.png # Ícone iOS (180×180)
        └── og-image.jpg         # Imagem de compartilhamento (1200×630)
```

## Identidade visual (extraída do logo)

| Cor        | HEX       | Uso                                  |
|------------|-----------|--------------------------------------|
| Amarelo    | `#F0D010` | Cor de marca / fundo do hero         |
| Vermelho   | `#F02030` | Destaques e chamadas                 |
| Marinho    | `#305060` | Títulos e áreas de contraste         |
| Ciano      | `#00A0E0` | Detalhes / onda da marca             |
| Verde WhatsApp | `#25D366` | Botões de ação (convenção do app) |

## Contato

- **WhatsApp:** (12) 98272-8189 → `https://wa.me/5512982728189`
- Todos os botões abrem o WhatsApp com uma mensagem pré-preenchida conforme o contexto.

## Publicação

Site estático: basta subir o conteúdo da pasta para a raiz do domínio
`mouracartuchos.com`. Nenhuma configuração de servidor é necessária além do
`.htaccess` incluído (opcional).

### Itens que o cliente pode fornecer depois

- Foto real de uma impressora/atendimento para reforçar o hero (hoje há uma
  ilustração vetorial).
- Redes sociais (Instagram/Facebook), se houver, para adicionar ao rodapé.
- Imagem de compartilhamento definitiva (a atual usa o logo sobre o amarelo da marca).

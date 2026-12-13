# Soul Sound PWA

App de música aberta (Audius) publicado no GitHub Pages:
https://d3rlord40.github.io/soul-sound-pwa/

## Como funciona o acesso

- **Visitante:** qualquer pessoa pode tocar em "Ouvir agora sem conta" e usar
  busca e reprodutor sem cadastro. A escolha fica salva no aparelho.
- **Conta:** login/cadastro por email e senha, com código de confirmação
  enviado por email. Serve para favoritos e playlists.

## Configurar o login (Supabase)

O login usa o Supabase Auth. A configuração pública fica em
`supabase-config.js`:

```js
window.SOUL_SOUND_SUPABASE_CONFIG = Object.freeze({
  "url": "https://SEU-PROJETO.supabase.co",
  "anonKey": "SUA_CHAVE_PUBLICA"
});
```

- `url`: URL do projeto (Supabase → Settings → API → Project URL).
- `anonKey`: chave pública do projeto (anon/publishable). **Nunca** coloque a
  chave `service_role`/secreta aqui — este arquivo é público.
- No Supabase, habilite o provedor Email em Authentication e confirme que os
  emails de confirmação/recuperação estão ativos.
- Se `url`/`anonKey` estiverem vazios ou inválidos, o app esconde o login com
  uma mensagem amigável e mantém o modo visitante funcionando.

## Publicar

Faça push para a branch principal do repositório; o GitHub Pages atualiza o
site. Ao mudar arquivos em cache (`assets/`, ícones, manifest), aumente a
versão `CACHE` em `sw.js` para os aparelhos receberem a atualização.

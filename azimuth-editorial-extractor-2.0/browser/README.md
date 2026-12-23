# Captura de imagens pelo chat original

A captura do navegador continua como etapa complementar. O primeiro capturador v0.2 foi testado e não encontrou mensagens porque os seletores usados não correspondiam à estrutura atual do ChatGPT. O diagnóstico posterior identificou `[data-virtualized-turn]` como candidato, mas ainda não validamos que ele represente consistentemente cada mensagem.

Não usar o primeiro capturador como ferramenta de produção. Próximo desenvolvimento: adaptar o script de captura já preservado no M01/1.3, validá-lo no chat original e acrescentar coleta progressiva/manifesto de imagens. Não afirmar cobertura integral enquanto a virtualização do DOM não estiver resolvida.

/* A etiqueta aponta para cá e daqui para onde a Tino estiver. Mudou de lugar? Troque só destino.json. */
;(async () => {
  const dizer = (titulo, texto, repetir) => {
    document.getElementById('titulo').textContent = titulo
    document.getElementById('texto').textContent = texto
    const b = document.getElementById('de-novo')
    b.hidden = !repetir
    b.onclick = () => location.reload()
  }
  // Medalha, link de peça e as páginas públicas abaixo. Nada mais do endereço segue adiante.
  const m = /^\/(f|t)\/([0-9A-Za-z]{8,20})\/?$/.exec(location.pathname)
  const pagina = /^\/(loja|find|tap|studio|conta|ativar)?\/?$/.exec(location.pathname)
  if (!m && !pagina) return dizer('Tino', 'Aproxime o celular de uma medalha Tino Find ou leia o QR dela.')
  try {
    const { destino } = await (await fetch('/destino.json', { cache: 'no-store' })).json()
    const base = new URL(destino)
    if (base.protocol !== 'https:') throw new Error('destino')
    // Não lê a resposta: só descobre se há alguém lá antes de levar a pessoa.
    await fetch(new URL('/api/saude', base), { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(12000) })
    location.replace(new URL(m ? `/${m[1]}/${m[2].toUpperCase()}` : `/${pagina[1] ?? ''}`, base))
  } catch {
    dizer('Não abriu agora', m ? 'A página desta medalha está fora do ar. Tente de novo em alguns minutos.' : 'A Tino está fora do ar. Tente de novo em alguns minutos.', true)
  }
})()

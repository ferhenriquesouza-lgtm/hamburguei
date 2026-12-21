const oferta=c=>`
  <article class="placa">${portal.foto(c.foto)}
    <div class="centro">
      <h3>${c.beneficio}</h3>
      <p class="lugar">${portal.icon('pin')}${c.nome}, ${c.cidade}</p>
      <p>${c.regra}</p>
      <a href="${portal.urlCasa(c)}#beneficio" class="texto-link" data-cta="parceira">Ver na página da casa</a>
    </div>
  </article>`;
const [trilho,...outras]=exemplo.parceiras;
document.querySelector('.destaque').innerHTML=oferta(trilho);
document.querySelector('.outras').innerHTML=outras.map(oferta).join('');

#!/usr/bin/env python3
"""Genera la versión pública del sitio (carpeta sitio/) a partir de la maqueta.

La maqueta editable (index.html) sigue siendo la fuente de los textos: este
script toma de ella el CSS, el encabezado, las secciones y el pie, quita el
editor y el PIN, y arma una página por ruta:

  /                         Inicio
  /servicios/               Servicios y áreas de práctica
  /como-trabajamos/         Proceso en 3 pasos
  /nosotros/                Nosotros (espera foto y trayectoria)
  /contacto/                Contacto
  /cancelacion-de-hipoteca/ ... y las otras 5 páginas de servicio

Uso, desde la raíz del repositorio:

    python3 herramientas/generar_sitio.py

Cada vez que cambie un texto en index.html, vuelva a ejecutarlo.
"""
import html
import json
import re
import shutil
import sys
from pathlib import Path
from urllib.parse import quote

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / 'sitio'
DOMINIO = 'https://suiiurislex.com.sv'
NOMBRE = 'Sui Iuris Lex'
WA = '50375496640'

src = (RAIZ / 'index.html').read_text(encoding='utf-8')


def uno(patron, texto=src):
    m = re.search(patron, texto, re.S)
    if not m:
        raise SystemExit('No se encontró en index.html: ' + patron)
    return m.group(0)


def seccion(id_):
    return uno(r'<section class="[^"]*" id="%s"[^>]*>.*?</section>' % id_)


def texto(fragmento):
    fragmento = re.sub(r'<br\s*/?>', ' ', fragmento)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', fragmento))).strip()


def wa(msg):
    return 'https://wa.me/%s?text=%s' % (WA, quote(msg, safe=''))


# ---------- piezas de la maqueta ----------
css = uno(r'<style>\n/\* Layout.*?</style>')[len('<style>\n'):-len('</style>')]
css_base = 'body{margin:0}img{max-width:100%}[hidden]{display:none!important}\n'
sprite = uno(r'<svg width="0" height="0".*?</svg>')
header = uno(r'<header>.*?</header>')
hero = uno(r'<section class="hero">.*?</section>')
servicios = seccion('servicios')
pasos = seccion('pasos')
compra = seccion('compra')
areas = seccion('areas')
bodas = seccion('bodas')
faq = uno(r'<section class="band">\s*<div class="wrap">\s*<div class="head"><div class="eyebrow">Preguntas frecuentes.*?</section>')
contacto = seccion('contacto')
footer = uno(r'<footer>.*?</footer>')
flotante = uno(r'<a class="btn btn-wa float".*?</a>')

# ---------- servicios ----------
SERVICIOS = [
    ('cancelacion-de-hipoteca', 's-hipoteca', 'Pagué mi préstamo y deseo cancelar la hipoteca',
     'Cancelación de hipoteca en el CNR'),
    ('remedicion-de-terrenos', 's-terreno', 'Mi terreno no coincide con la escritura',
     'Remedición y rectificación de terrenos en El Salvador'),
    ('revision-previa-a-la-compra', 's-compra', 'Deseo revisar una propiedad antes de comprarla',
     'Revisión jurídica antes de comprar casa, terreno o lote'),
    ('viaje-de-menores', 's-viaje', 'Necesito una autorización de viaje para mi hijo',
     'Permiso notarial de viaje para niños y niñas'),
    ('matrimonio', 's-matrimonio', 'Deseamos información sobre matrimonio civil',
     'Matrimonio civil con notario en El Salvador'),
    ('constitucion-de-empresas', 's-empresa', 'Deseo formalizar mi empresa',
     'Constitución de empresas y sociedades en El Salvador'),
]
tarjetas = re.findall(r'<article class="card">.*?</article>', servicios, re.S)
if len(tarjetas) != len(SERVICIOS):
    raise SystemExit('Se esperaban 6 tarjetas de servicio')
info = []
for (ruta, img, msg, seo), t in zip(SERVICIOS, tarjetas):
    info.append(dict(
        ruta=ruta, img=img, msg=msg, seo=seo,
        titulo=texto(uno(r'<h3>.*?</h3>', t)),
        sub=texto(uno(r'<p class="sub">.*?</p>', t)),
        desc=texto(re.findall(r'<p>(.*?)</p>', t, re.S)[0]),
    ))
# cada botón "Ver…" de las tarjetas lleva a su página
for t, s in zip(tarjetas, info):
    nueva = re.sub(r'<a class="more" href="[^"]*"', '<a class="more" href="@/%s/"' % s['ruta'], t)
    servicios = servicios.replace(t, nueva)


# ---------- enlaces ----------
ANCLAS = {
    '#inicio': '@/', '#servicios': '@/servicios/', '#pasos': '@/como-trabajamos/',
    '#compra': '@/revision-previa-a-la-compra/', '#areas': '@/servicios/#areas',
    '#bodas': '@/matrimonio/', '#contacto': '@/contacto/',
}


def enlaces(h):
    for a, b in ANCLAS.items():
        h = h.replace('href="%s"' % a, 'href="%s"' % b)
    return h


header = header.replace(
    uno(r'<nav aria-label="Principal">.*?</nav>', header),
    '<nav aria-label="Principal">\n      <a href="@/servicios/">Servicios</a><a href="@/como-trabajamos/">Cómo trabajamos</a>'
    '<a href="@/matrimonio/">Matrimonio</a><a href="@/nosotros/">Nosotros</a><a href="@/contacto/">Contacto</a>\n    </nav>')

# el formulario de contacto abre WhatsApp de verdad
contacto = contacto.replace(
    '<p id="formMsg">En el sitio real, este botón abre WhatsApp con su mensaje ya escrito.</p>',
    '<p id="formMsg">Se abrirá WhatsApp con su mensaje ya escrito.</p>')
FORM_JS = """<script>
(function(){var f=document.getElementById('cform');if(!f)return;f.addEventListener('submit',function(e){
  e.preventDefault();
  var n=document.getElementById('f-name').value.trim(),s=document.getElementById('f-serv').value,m=document.getElementById('f-msg').value.trim();
  var t='Hola, soy '+(n||'[nombre]')+'. Consulta sobre: '+s+'. '+m;
  window.open('https://wa.me/%s?text='+encodeURIComponent(t),'_blank','noopener');
});})();
</script>""" % WA

# Medición de clics en WhatsApp: envía un evento a Google Analytics 4 (gtag)
# y al Pixel de Meta (fbq) si están instalados. Sin ellos no hace nada.
MEDICION_JS = """<script>
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(!a)return;
  var s=a.getAttribute('data-servicio')||document.body.getAttribute('data-servicio')||'general';
  if(window.gtag)gtag('event','clic_whatsapp',{servicio:s,pagina:location.pathname});
  if(window.fbq)fbq('track','Contact',{content_name:s});
  if(window.dataLayer)dataLayer.push({event:'clic_whatsapp',servicio:s});
});
</script>"""

CSS_EXTRA = """
/* el pie queda abajo aunque la página sea corta */
body{display:flex;flex-direction:column;min-height:100vh}main{flex:1;display:flex;flex-direction:column}main>section:last-of-type{flex:1}
/* páginas internas */
.page-head{background:radial-gradient(120% 90% at 85% 10%,var(--navy-2),var(--navy) 60%);color:#fff}
.page-head .wrap{padding-block:48px 52px;display:grid;gap:12px}
.page-head h1{color:#fff;font-size:clamp(1.9rem,4.2vw,2.7rem);line-height:1.15}
.page-head p{color:#C8D0E0;font-size:1.12rem;max-width:40em}
.svc-photo{width:100%;height:auto;aspect-ratio:16/6;max-height:420px;object-fit:cover;display:block}
@media (max-width:760px){.svc-photo{aspect-ratio:5/3}}
.svc{display:grid;grid-template-columns:1.4fr .6fr;gap:44px;align-items:start}
.svc h2{font-size:clamp(1.3rem,2.6vw,1.7rem);margin:34px 0 12px}
.svc h2:first-child{margin-top:0}
.svc p,.svc li{color:var(--muted)}
.svc ol{padding-left:1.2em;display:grid;gap:10px}
.svc p+p{margin-top:10px}
.req{list-style:none;padding:0;margin:0;display:grid;gap:0;border-top:1px solid var(--line)}
.req li{padding:10px 0 10px 30px;border-bottom:1px solid var(--line);position:relative}
.req li::before{content:"✓";position:absolute;left:4px;color:var(--gold);font-weight:700}
.nota{font-size:.9rem;margin-top:10px}
.svc ol b{color:var(--navy)}
.tbd{color:#9A7B2E;font-style:italic}
.aside{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:22px;display:grid;gap:14px;position:sticky;top:90px}
.aside p{font-size:.95rem}
.back{font-weight:700;color:var(--navy);text-decoration:none}
.back::before{content:"← ";color:var(--gold)}
.svc .check{margin-top:8px}
.about{display:grid;grid-template-columns:.5fr 1.5fr;gap:40px;align-items:center}
.h1-sec{font-size:clamp(1.6rem,3.2vw,2.3rem)}
.steps-band .h1-sec{color:#fff}
@media (max-width:760px){.svc,.about{grid-template-columns:1fr}.aside{position:static}}
"""


# ---------- plantilla ----------
def json_ld(extra=None):
    datos = [{
        '@context': 'https://schema.org', '@type': 'LegalService', 'name': NOMBRE,
        'url': DOMINIO + '/', 'telephone': '+503 7549-6640', 'image': DOMINIO + '/img/sello.png',
        'areaServed': 'El Salvador',
        # Agregar "address" y "openingHours" cuando el despacho los confirme.
    }]
    if extra:
        datos.append(extra)
    return ''.join('<script type="application/ld+json">%s</script>\n' % json.dumps(d, ensure_ascii=False) for d in datos)


def pagina(ruta, titulo, descripcion, cuerpo, servicio='general', extra_ld=None, archivo=None, raiz=None):
    nivel = 0 if ruta == '' else ruta.count('/') + 1
    if raiz is None:
        raiz = '.' if nivel == 0 else '/'.join(['..'] * nivel)
    canon = DOMINIO + '/' + (ruta + '/' if ruta else '')
    doc = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{html.escape(titulo)}</title>
<meta name="description" content="{html.escape(descripcion)}">
<link rel="canonical" href="{canon}">
<meta property="og:title" content="{html.escape(titulo)}">
<meta property="og:description" content="{html.escape(descripcion)}">
<meta property="og:image" content="{DOMINIO}/img/sello.png">
<meta property="og:locale" content="es_SV">
<link rel="icon" href="@/img/sello.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&display=swap">
<link rel="stylesheet" href="@/estilos.css">
{json_ld(extra_ld)}</head>
<body data-servicio="{servicio}">
{sprite}

{header}

<main>
{cuerpo}
</main>

{footer}

{flotante}
{MEDICION_JS}
</body>
</html>
"""
    doc = enlaces(doc).replace('src="img/', 'src="@/img/').replace('"@/', '"%s/' % raiz)
    destino = SALIDA / (archivo or (ruta + '/index.html' if ruta else 'index.html'))
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(doc, encoding='utf-8')


def page_head(eyebrow, h1, lead=''):
    p = f'<p>{lead}</p>' if lead else ''
    return f'<section class="page-head"><div class="wrap"><div class="eyebrow">{eyebrow}</div><h1>{h1}</h1>{p}</div></section>'


def boton_wa(msg, etiqueta, servicio):
    return (f'<a class="btn btn-wa" href="{wa("Hola, " + msg[0].lower() + msg[1:])}" target="_blank" rel="noopener" '
            f'data-servicio="{servicio}"><svg><use href="#wa"/></svg>{etiqueta}</a>')


# ---------- generar ----------
if SALIDA.exists():
    shutil.rmtree(SALIDA)
(SALIDA / 'img').mkdir(parents=True)
for f in ['sello.png', 'compra-segura.webp', 'boda-coatepeque.webp'] + [s['img'] + '.webp' for s in info]:
    shutil.copy(RAIZ / 'img' / f, SALIDA / 'img' / f)
(SALIDA / 'estilos.css').write_text(css_base + css + CSS_EXTRA, encoding='utf-8')

# FAQ como datos estructurados
preguntas = re.findall(r'<details[^>]*><summary>(.*?)</summary><p>(.*?)</p></details>', faq, re.S)
faq_ld = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
    {'@type': 'Question', 'name': texto(q), 'acceptedAnswer': {'@type': 'Answer', 'text': texto(a)}}
    for q, a in preguntas]}

def con_h1(seccion_html):
    """En las páginas internas, el primer título de la sección pasa a ser el h1."""
    return re.sub(r'<h2>(.*?)</h2>', r'<h1 class="h1-sec">\1</h1>', seccion_html, count=1, flags=re.S)


pagina('', f'{NOMBRE} · Abogado y notario en El Salvador',
       'Despacho jurídico y notarial: cancelación de hipoteca en el CNR, remedición de terrenos, compra segura, '
       'permisos de viaje de menores, matrimonio civil y empresas. Consulte por WhatsApp.',
       '\n'.join([hero, servicios, pasos, faq,
                  '<section class="band contact"><div class="wrap"><div class="head"><div class="eyebrow">Contacto</div>'
                  '<h2>Solicite su consulta</h2><p>Escríbanos por WhatsApp o vea la dirección y el horario en la página de contacto.</p>'
                  '<div><a class="btn btn-ghost" style="color:var(--navy)" href="@/contacto/">Ir a Contacto</a></div></div></div></section>']),
       extra_ld=faq_ld)

pagina('servicios', f'Servicios legales y notariales · {NOMBRE}',
       'Cancelación de hipoteca, remedición de terrenos, revisión previa a la compra, permisos de viaje, matrimonio civil, '
       'empresas y representación judicial en El Salvador.',
       con_h1(servicios) + '\n' + areas)

pagina('como-trabajamos', f'Cómo trabajamos · {NOMBRE}',
       'Diagnóstico jurídico, estrategia personalizada y gestión integral: un proceso validado por usted en cada etapa.',
       con_h1(pasos))

pagina('nosotros', f'Nosotros · {NOMBRE}',
       f'Conozca al despacho {NOMBRE}, abogado y notario en El Salvador.',
       page_head('Nosotros', NOMBRE, 'Despacho jurídico y notarial en El Salvador.') +
       '<section class="band"><div class="wrap about"><img src="img/sello.png" alt="Sello de ' + NOMBRE + '" width="300" height="300">'
       '<div class="svc"><div><h2>Trayectoria</h2><p class="tbd">Fotografía y trayectoria del abogado por confirmar.</p>'
       '<div style="margin-top:22px">' + boton_wa('Quiero una consulta', 'Consultar por WhatsApp', 'nosotros') +
       '</div></div></div></div></section>', servicio='nosotros')

pagina('contacto', f'Contacto · {NOMBRE}',
       'Escríbanos por WhatsApp al +503 7549-6640 para una consulta sobre su trámite legal o notarial.',
       con_h1(contacto) + '\n' + FORM_JS, servicio='contacto')

for s in info:
    # el contenido de cada trámite sale de su sección editable en la maqueta (#t-<ruta>)
    t = seccion('t-' + s['ruta'])
    explica = uno(r'<div class="t-explica">(.*?)</div>', t)[len('<div class="t-explica">'):-len('</div>')]
    requisitos = uno(r'<ul class="req">(.*?)</ul>', t)[len('<ul class="req">'):-len('</ul>')]
    procedimiento = uno(r'<ol class="t-pasos">(.*?)</ol>', t)[len('<ol class="t-pasos">'):-len('</ol>')]
    tiempo = re.sub(r'^.*?</b>\s*', '', uno(r'<p class="t-tiempo">.*?</p>', t)[len('<p class="t-tiempo">'):-len('</p>')], flags=re.S).strip()
    if 'confirmar' in tiempo:
        tiempo = '<span class="tbd">' + tiempo + '</span>'
    extra = ''
    if s['ruta'] == 'revision-previa-a-la-compra':
        extra = '<h2>Qué verificamos</h2>' + uno(r'<ul class="check">.*?</ul>', compra)
    if s['ruta'] == 'matrimonio':
        extra = '<h2>Dónde lo celebramos</h2><p>' + texto(uno(r'<p>.*?</p>', bodas)) + '</p>'
    foto = 'boda-coatepeque' if s['ruta'] == 'matrimonio' else s['img']
    cuerpo = (
        page_head('Servicios', s['titulo'], s['sub']) +
        f'<img class="svc-photo" src="img/{foto}.webp" alt="" width="1200" height="720">'
        '<section class="band"><div class="wrap svc"><div>'
        f'<h2>En qué consiste</h2>{explica}'
        + extra +
        f'<h2>Qué necesita</h2><ul class="req">{requisitos}</ul>'
        '<p class="nota">Los documentos pueden variar según su caso. Envíenos una foto por WhatsApp y le confirmamos.</p>'
        f'<h2>Cómo lo hacemos</h2><ol>{procedimiento}</ol>'
        f'<p style="margin-top:12px"><b style="color:var(--navy)">Tiempo aproximado:</b> {tiempo}</p>'
        '</div><aside class="aside"><h3>Consulte su caso</h3>'
        '<p>Escríbanos por WhatsApp y le indicamos el siguiente paso.</p>'
        + boton_wa(s['msg'], 'Consultar por WhatsApp', s['ruta']) +
        '<a class="back" href="@/servicios/">Volver a Servicios</a></aside></div></section>')
    pagina(s['ruta'], f'{s["seo"]} · {NOMBRE}', f'{s["sub"]} {s["desc"]}', cuerpo, servicio=s['ruta'])

# Página 404 (Cloudflare Pages la usa para rutas que no existen; enlaces absolutos)
pagina('', f'Página no encontrada · {NOMBRE}', 'La página que busca no existe.',
       page_head('Error 404', 'No encontramos esta página', 'Puede volver al inicio o escribirnos por WhatsApp.') +
       '<section class="band"><div class="wrap"><a class="back" href="@/">Volver al inicio</a></div></section>',
       archivo='404.html', raiz='')
rutas = [''] + ['servicios', 'como-trabajamos', 'nosotros', 'contacto'] + [s['ruta'] for s in info]
(SALIDA / 'sitemap.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'  <url><loc>{DOMINIO}/{r + "/" if r else ""}</loc></url>\n' for r in rutas) + '</urlset>\n', encoding='utf-8')
(SALIDA / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {DOMINIO}/sitemap.xml\n', encoding='utf-8')
print('Sitio generado en', SALIDA.relative_to(RAIZ), '·', len(rutas), 'páginas')

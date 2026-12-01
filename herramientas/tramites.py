"""Contenido de las páginas de cada trámite (sitio/<ruta>/).

BORRADOR: redactado a partir de la práctica general en El Salvador. Don Roberto
debe revisarlo y corregirlo antes de publicar. Para cambiar un texto, edítelo
aquí y vuelva a ejecutar `python3 herramientas/generar_sitio.py`.

Cada trámite tiene:
  explica     párrafos: qué es el trámite y por qué hace falta
  requisitos  lista de documentos que el cliente debe traer o enviar
  pasos       lista de (título, explicación) del procedimiento
  tiempo      texto del tiempo aproximado, o None si está por confirmar
"""

TRAMITES = {
    'cancelacion-de-hipoteca': {
        'explica': [
            'Cuando usted termina de pagar un préstamo con garantía hipotecaria, la hipoteca no desaparece sola: '
            'sigue inscrita sobre su inmueble en el Registro de la Propiedad Raíz e Hipotecas del CNR.',
            'Para liberarlo, el banco o la persona que le prestó debe otorgar la cancelación ante notario, y esa '
            'cancelación debe inscribirse en el CNR. Mientras no se inscriba, el inmueble aparece con el gravamen '
            'y eso le puede impedir venderlo, donarlo o usarlo como garantía de un nuevo crédito.',
        ],
        'requisitos': [
            'DUI del propietario o propietarios del inmueble.',
            'Constancia de cancelación o finiquito del préstamo emitida por el banco o acreedor.',
            'Copia de la escritura de hipoteca o, si no la tiene, el número de matrícula del inmueble.',
            'Si el acreedor es una persona y no un banco: su DUI, porque debe firmar la cancelación ante notario.',
            'Si el acreedor falleció o la institución ya no existe, avísenos: se revisa el caso con otros documentos.',
        ],
        'pasos': [
            ('Revisión', 'Verificamos en el CNR cómo está inscrita la hipoteca y qué documentos hacen falta.'),
            ('Cancelación', 'Gestionamos con el acreedor la escritura de cancelación, o la elaboramos y la firma ante notario.'),
            ('Inscripción', 'Presentamos la cancelación al CNR, damos seguimiento y le entregamos el inmueble ya liberado.'),
        ],
        'tiempo': None,
    },
    'remedicion-de-terrenos': {
        'explica': [
            'Es frecuente que el área real de un terreno no coincida con la que dice la escritura: medidas antiguas, '
            'mojones que se movieron o terrenos que nunca se midieron con instrumentos.',
            'La remedición mide el inmueble con un profesional autorizado y, con ese plano, se rectifica la escritura '
            'para que el CNR inscriba el área y los linderos correctos. También se puede reunir en un solo inmueble '
            'dos o más terrenos colindantes del mismo dueño.',
        ],
        'requisitos': [
            'DUI del propietario o propietarios.',
            'Escritura de propiedad inscrita, o el número de matrícula del inmueble.',
            'Solvencia de impuestos municipales, si el inmueble está en una zona donde se cobran.',
            'Nombres de los colindantes, si los conoce.',
            'El plano de remedición lo coordinamos nosotros con un perito o topógrafo autorizado.',
        ],
        'pasos': [
            ('Revisión', 'Revisamos su escritura y el estado del inmueble en el CNR para confirmar que procede.'),
            ('Medición', 'El perito mide el terreno, ubica los mojones y elabora el plano para su aprobación catastral.'),
            ('Rectificación e inscripción', 'Elaboramos la escritura de remedición o rectificación y la inscribimos en el CNR.'),
        ],
        'tiempo': None,
    },
    'revision-previa-a-la-compra': {
        'explica': [
            'Antes de entregar dinero por una casa, un terreno o un lote, conviene confirmar que quien vende es el '
            'verdadero dueño y que el inmueble no tiene problemas que pasarían a usted al comprarlo.',
            'Revisamos el inmueble en el CNR, en Catastro y en la alcaldía, y le explicamos en palabras claras si es '
            'seguro comprar, qué riesgos hay y qué debe pedirle al vendedor.',
        ],
        'requisitos': [
            'Copia de la escritura del vendedor, o el número de matrícula del inmueble.',
            'Nombre completo y DUI del vendedor.',
            'Ubicación del inmueble y, si es un lote, el nombre de la lotificación.',
            'Si ya firmó una promesa de venta o le dieron recibos, envíenos una copia.',
        ],
        'pasos': [
            ('Verificación', 'Consultamos el CNR y la alcaldía: dueño, hipotecas, embargos, área y solvencia.'),
            ('Informe', 'Le explicamos el resultado y lo que debe exigir antes de pagar.'),
            ('Escrituración', 'Si decide comprar, elaboramos la escritura de compraventa y la inscribimos a su nombre.'),
        ],
        'tiempo': None,
    },
    'viaje-de-menores': {
        'explica': [
            'Cuando un niño o niña sale de El Salvador sin sus dos padres, Migración solicita una autorización '
            'notarial del padre, la madre o ambos, según con quién viaje.',
            'Preparamos el documento notarial con los datos del viaje para que el niño o niña pueda salir sin '
            'contratiempos. Si uno de los padres vive en el extranjero o no es posible localizarlo, le orientamos '
            'sobre la opción que corresponde.',
        ],
        'requisitos': [
            'Partida de nacimiento del niño o niña.',
            'Pasaporte vigente del niño o niña.',
            'DUI del padre, la madre o ambos, según quién autoriza.',
            'Nombre y documento de identidad de la persona que acompañará al niño o niña, si no es uno de los padres.',
            'Destino, fechas del viaje y motivo.',
        ],
        'pasos': [
            ('Revisión', 'Confirmamos quién debe autorizar según con quién viaja el niño o niña.'),
            ('Documento notarial', 'Redactamos la autorización y la firman ante notario quienes deben autorizar.'),
            ('Entrega', 'Le entregamos el documento listo para presentarlo en Migración.'),
        ],
        'tiempo': None,
    },
    'matrimonio': {
        'explica': [
            'El matrimonio civil puede celebrarse ante notario en nuestra oficina o en el lugar que los novios '
            'elijan. Nos encargamos de los requisitos legales y de la inscripción posterior.',
            'Si van a reconocer hijos en el mismo acto, les damos asesoría previa para hacerlo correctamente.',
        ],
        'requisitos': [
            'Partida de nacimiento reciente de cada contrayente.',
            'DUI de cada contrayente; pasaporte si alguno es extranjero.',
            'Dos testigos mayores de edad con su DUI.',
            'Si alguno estuvo casado antes: partida de divorcio o de defunción del cónyuge anterior.',
            'Si alguno es extranjero: sus documentos apostillados o legalizados y, si aplica, traducidos.',
            'Si van a reconocer hijos: partida de nacimiento de cada hijo.',
        ],
        'pasos': [
            ('Revisión', 'Revisamos los documentos de los contrayentes y les indicamos lo que haga falta.'),
            ('Celebración', 'El notario celebra el matrimonio en el lugar y la fecha que ustedes elijan.'),
            ('Inscripción', 'Gestionamos el asentamiento del matrimonio en el Registro del Estado Familiar.'),
        ],
        'tiempo': None,
    },
    'constitucion-de-empresas': {
        'explica': [
            'Formalizar su negocio le permite facturar, contratar con otras empresas y con el Estado, y separar '
            'su patrimonio personal del de la empresa.',
            'Le asesoramos sobre el tipo de sociedad que le conviene, elaboramos la escritura de constitución y '
            'la inscribimos en el Registro de Comercio, además de los registros en Hacienda y la alcaldía.',
        ],
        'requisitos': [
            'DUI de cada socio; pasaporte si alguno es extranjero.',
            'Nombre que propone para la sociedad (con una o dos opciones de reserva).',
            'Actividad principal del negocio y dirección donde operará.',
            'Monto del capital y cuánto aporta cada socio.',
            'Quién será el administrador o representante legal.',
        ],
        'pasos': [
            ('Asesoría', 'Definimos con usted el tipo de sociedad, los socios, el capital y la administración.'),
            ('Escritura', 'Elaboramos la escritura de constitución y la firman los socios ante notario.'),
            ('Registros', 'Inscribimos la sociedad en el Registro de Comercio y le orientamos en Hacienda y la alcaldía.'),
        ],
        'tiempo': None,
    },
}

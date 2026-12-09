
import './style.css';
import { createClient } from '@supabase/supabase-js';
import { iniciarPanelAdmin } from './admin.js';

// ==========================================
// CONEXIÓN CON SUPABASE
// ==========================================

const SUPABASE_URL = 'https://lzftaxqhwtbynwbjtuza.supabase.co';

const SUPABASE_KEY =
  'sb_publishable_y2XiWbBRMNdlJ_vYxI-6IQ_Buxyaimg';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ==========================================
// FUNCIÓN PÚBLICA DE CARNETS
// ==========================================

const URL_FUNCION_CARNET =
  `${SUPABASE_URL}/functions/v1/quick-worker`;

// ==========================================
// LOGO
// ==========================================

const logoFilial =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROUzTvPol92B2JwNaNRGMHltRlaCF2ZpFA8kXA32Ix27jb7cOEGsaSIo4&s=10';

// ==========================================
// FOTOGRAFÍAS DE NUESTRA FILIAL
// ==========================================

const fotosNosotros = [
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWBCiSg9AL3SPyaajCYGiHVa7klP_zH5H2SWZ-lflLfA&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmfCY8LBBVjcJRH5LeQieNRKYkeY86KTJdg8v3ft0I1WILz1-IIRssOe0&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_wYwxLCebQy2SWIcvVzLc4K6G3I-h6zccbpwyB30wfA&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB1of7LyChwPGK3lxP49JE0afLdL7BQitIBar83ZwyjA&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsLBtIINdRHR4Z6llIbV7tAR51mgtClrFLdQx2hKjwHw&s=10'
];

// ==========================================
// LISTA PROVISIONAL DE AUTORIZADOS
// BLOQUE DESAFÍO
// ==========================================

const autorizadosDesafio = [
  'yely',
  'osmar',
  'luana',
  'enrique',
  'eduardo',
  'nick',
  'aracely',
  'milagros',
  'fabian',
  'deivid',
  'franko',
  'gilmer',
  'sayuri',
  'greys',
  'isis',
  'zair',
  'alison',
  'william',
  'emi'
];

// ==========================================
// NORMALIZAR NOMBRES
// ==========================================

function normalizarNombre(nombre) {
  return nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

// ==========================================
// ESCAPAR TEXTO HTML
// ==========================================

function escaparHTML(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, caracter => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[caracter]);
}

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

document.querySelector('#app').innerHTML = `

  <!-- ENCABEZADO -->

  <header class="encabezado">

    <div class="marca" style="
      display:flex;
      align-items:center;
      gap:12px;
    ">

      <img
        src="${logoFilial}"
        alt="Logo Señores Caporales"
        style="
          width:60px;
          height:60px;
          object-fit:contain;
          border-radius:0;
          border:2px solid #c9a449;
        "
      >

      <span>SEÑORES CAPORALES</span>

    </div>

    <nav>
      <a href="#inicio">Inicio</a>
      <a href="#nosotros">Nosotros</a>
      <a href="#inscripcion">Inscripciones</a>
      <a href="#ver-carnet">Ver mi carnet</a>
    </nav>

  </header>

  <!-- PORTADA -->

  <section class="portada" id="inicio">

    <p style="
      color:#e4bd61;
      font-size:18px;
      font-weight:bold;
      letter-spacing:3px;
      margin-bottom:18px;
    ">
      CAPORAL DE TIEMPO ATRÁS
    </p>

    <h1>SEÑORES CAPORALES</h1>

    <h2 style="
      color:white;
      font-size:clamp(22px,3vw,32px);
      margin-top:5px;
      margin-bottom:25px;
    ">
      FILIAL HUANCAYO
    </h2>

    <div style="
      display:flex;
      justify-content:center;
      align-items:center;
      width:100%;
      margin:10px auto 25px;
    ">

      <img
        src="${logoFilial}"
        alt="Logo oficial de Señores Caporales Filial Huancayo"
        style="
          width:230px;
          height:230px;
          max-width:75vw;
          object-fit:contain;
          display:block;
          border-radius:0;
          border:2px solid #c9a449;
          box-shadow:0 0 25px rgba(201,164,73,0.25);
        "
      >

    </div>

    <p style="
      max-width:700px;
      margin:0 auto;
      text-align:center;
    ">
      Una pasión que nos une, una tradición que nos representa
      y una familia que crece al ritmo de los caporales.
    </p>

    <a href="#inscripcion" class="boton">
      INSCRÍBETE AQUÍ
    </a>

  </section>

  <!-- NOSOTROS -->

  <section class="seccion" id="nosotros">

    <h2>NOSOTROS</h2>

    <p style="
      text-align:center;
      margin-bottom:30px;
      color:#d0d3dc;
      line-height:1.9;
    ">
      Somos Señores Caporales – Filial Huancayo,
      una familia unida por la música, la danza,
      la tradición y la pasión por los caporales.
      Compartimos momentos que fortalecen nuestra
      hermandad y representan nuestra identidad.
    </p>

    <h2 style="margin-top:35px;">
      NUESTRA FAMILIA
    </h2>

    <p style="
      text-align:center;
      color:#d0d3dc;
      margin-bottom:25px;
    ">
      Unidos por una misma pasión y una sola tradición.
    </p>

    <div class="fotos-nosotros">

      ${fotosNosotros.map((foto, indice) => `
        <img
          src="${foto}"
          alt="Fotografía de nuestra filial ${indice + 1}"
          loading="lazy"
        >
      `).join('')}

    </div>

    <h2 style="margin-top:45px;">
      NUESTRA IDENTIDAD
    </h2>

    <div class="bloques">

      <div class="bloque">
        <h3>TRADICIÓN</h3>
        <p>
          Representamos la fuerza, elegancia y tradición
          de los caporales.
        </p>
      </div>

      <div class="bloque">
        <h3>HERMANDAD</h3>
        <p>
          Somos una familia unida por la música,
          la danza y la cultura.
        </p>
      </div>

      <div class="bloque">
        <h3>ACTIVIDADES</h3>
        <p>
          Ensayos, presentaciones, concursos
          y momentos inolvidables.
        </p>
      </div>

    </div>

  </section>

  <!-- INSCRIPCIONES -->

  <section class="seccion" id="inscripcion">

    <h2>FORMULARIO DE INSCRIPCIÓN</h2>

    <p style="
      text-align:center;
      color:#d0d3dc;
      margin-bottom:25px;
      line-height:1.7;
    ">
      Registra tus datos para formar parte de nuestra familia
      de Señores Caporales – Filial Huancayo.
    </p>

    <div style="
      background:#141d2d;
      border:1px solid #c9a449;
      border-radius:9px;
      padding:20px;
      margin-bottom:25px;
      text-align:center;
    ">

      <h3 style="color:#e4bd61;margin-bottom:10px;">
        NUESTROS BLOQUES
      </h3>

      <p style="color:#d0d3dc;line-height:1.8;">
        El Bloque General representa a todos nuestros integrantes.
        El Bloque Desafío es un grupo de integrantes autorizados
        que también forman parte del Bloque General.
      </p>

      <p style="
        color:#e4bd61;
        margin-top:10px;
        font-size:13px;
      ">
        Los integrantes del Desafío no necesitan realizar
        una segunda inscripción para pertenecer al General.
      </p>

    </div>

    <form class="formulario" id="formularioInscripcion">

      <div class="campos">

        <div class="campo">
          <label for="dni">DNI *</label>
          <input id="dni" type="text" maxlength="8"
            inputmode="numeric" pattern="[0-9]{8}" required>
        </div>

        <div class="campo">
          <label for="fechaNacimiento">Fecha de nacimiento *</label>
          <input id="fechaNacimiento" type="date" required>
        </div>

        <div class="campo">
          <label for="nombres">Nombres *</label>
          <input id="nombres" type="text" required>
        </div>

        <div class="campo">
          <label for="apellidos">Apellidos *</label>
          <input id="apellidos" type="text" required>
        </div>

        <div class="campo">
          <label for="celular">Celular *</label>
          <input id="celular" type="tel" required>
        </div>

        <div class="campo">
          <label for="correo">Correo electrónico</label>
          <input id="correo" type="email">
        </div>

        <div class="campo">
          <label for="direccion">Dirección *</label>
          <input id="direccion" type="text" required>
        </div>

        <div class="campo">
          <label for="bloque">Bloque de inscripción *</label>
          <select id="bloque" required>
            <option value="">Selecciona tu bloque</option>
            <option value="Grupo General">Bloque General</option>
            <option value="Grupo Desafío">Bloque Desafío</option>
          </select>
        </div>

        <div class="campo">
          <label for="fotografia">Fotografía *</label>
          <input id="fotografia" type="file"
            accept="image/jpeg,image/png,image/webp" required>
        </div>

      </div>

      <div id="informacionBloque" style="
        display:none;
        margin-top:18px;
        padding:15px;
        border:1px solid #c9a449;
        border-radius:7px;
        color:#d0d3dc;
        line-height:1.7;
      "></div>

      <div id="vistaFotografia" style="margin-top:15px;text-align:center;"></div>

      <div id="seccionApoderado" style="display:none;margin-top:30px;">

        <h3 style="color:#e4bd61;margin-bottom:18px;">
          DATOS DEL APODERADO
        </h3>

        <div class="campos">

          <div class="campo">
            <label for="nombreApoderado">Nombre completo *</label>
            <input id="nombreApoderado" type="text">
          </div>

          <div class="campo">
            <label for="dniApoderado">DNI del apoderado *</label>
            <input id="dniApoderado" type="text"
              maxlength="8" inputmode="numeric" pattern="[0-9]{8}">
          </div>

          <div class="campo">
            <label for="parentesco">Parentesco *</label>
            <select id="parentesco">
              <option value="">Selecciona</option>
              <option value="Madre">Madre</option>
              <option value="Padre">Padre</option>
              <option value="Tutor legal">Tutor legal</option>
              <option value="Otro familiar">Otro familiar</option>
            </select>
          </div>

          <div class="campo">
            <label for="celularApoderado">Celular del apoderado *</label>
            <input id="celularApoderado" type="tel">
          </div>

        </div>

      </div>

      <div class="mensaje" id="mensaje"></div>

      <button type="submit" class="boton" id="botonEnviar">
        ENVIAR SOLICITUD DE INSCRIPCIÓN
      </button>

      <p style="
        color:#aeb5c2;font-size:12px;margin-top:15px;line-height:1.6;
      ">
        Tu solicitud será revisada por la administración
        antes de ser aprobada.
      </p>

    </form>

  </section>

  <!-- CONSULTA DE CARNET -->

  <section class="seccion" id="ver-carnet">

    <h2>VER MI CARNET DIGITAL</h2>

    <p style="
      text-align:center;
      color:#d0d3dc;
      margin-bottom:25px;
      line-height:1.7;
    ">
      Ingresa tu DNI para consultar tu carnet de
      Señores Caporales – Filial Huancayo.
    </p>

    <form id="formularioCarnet" class="formulario">

      <div class="campo">
        <label for="dniCarnet">DNI del integrante *</label>
        <input
          id="dniCarnet"
          type="text"
          maxlength="8"
          inputmode="numeric"
          pattern="[0-9]{8}"
          placeholder="Ingresa tus 8 dígitos"
          required
        >
      </div>

      <button type="submit" class="boton" id="botonConsultarCarnet">
        CONSULTAR MI CARNET
      </button>

      <p id="mensajeCarnet" style="
        display:none;
        margin-top:18px;
        text-align:center;
      "></p>

    </form>

    <div id="resultadoCarnet" style="
      display:none;
      margin:30px auto;
      max-width:540px;
    "></div>

  </section>

  <!-- PIE DE PÁGINA -->

  <footer class="pie">
    <p>© 2026 SEÑORES CAPORALES – FILIAL HUANCAYO</p>
    <p>Tradición, cultura y hermandad.</p>
  </footer>

`;

// ==========================================
// ELEMENTOS DEL FORMULARIO
// ==========================================

const formulario = document.querySelector('#formularioInscripcion');
const fechaNacimiento = document.querySelector('#fechaNacimiento');
const seccionApoderado = document.querySelector('#seccionApoderado');
const fotografia = document.querySelector('#fotografia');
const vistaFotografia = document.querySelector('#vistaFotografia');
const mensaje = document.querySelector('#mensaje');
const botonEnviar = document.querySelector('#botonEnviar');
const selectorBloque = document.querySelector('#bloque');
const informacionBloque = document.querySelector('#informacionBloque');

// ==========================================
// CALCULAR EDAD
// ==========================================

function esMenorDeEdad(fecha) {
  if (!fecha) return false;

  const nacimiento = new Date(fecha + 'T00:00:00');
  const hoy = new Date();

  let edad = hoy.getFullYear() - nacimiento.getFullYear();

  if (
    hoy.getMonth() < nacimiento.getMonth() ||
    (
      hoy.getMonth() === nacimiento.getMonth() &&
      hoy.getDate() < nacimiento.getDate()
    )
  ) {
    edad--;
  }

  return edad < 18;
}

// ==========================================
// MOSTRAR DATOS DEL APODERADO
// ==========================================

function actualizarApoderado() {
  const menor = esMenorDeEdad(fechaNacimiento.value);

  seccionApoderado.style.display = menor ? 'block' : 'none';

  document.querySelector('#nombreApoderado').required = menor;
  document.querySelector('#dniApoderado').required = menor;
  document.querySelector('#parentesco').required = menor;
  document.querySelector('#celularApoderado').required = menor;
}

fechaNacimiento.addEventListener('change', actualizarApoderado);

// ==========================================
// MENSAJES
// ==========================================

function mostrarMensaje(texto, error = false) {
  mensaje.style.display = 'block';
  mensaje.background = error ? '#572727' : '#263b2d';
  mensaje.style.background = error ? '#572727' : '#263b2d';
  mensaje.style.color = 'white';
  mensaje.textContent = texto;
}

// ==========================================
// CAMBIO DE BLOQUE
// ==========================================

selectorBloque.addEventListener('change', () => {
  informacionBloque.style.display = 'block';

  if (selectorBloque.value === 'Grupo General') {
    informacionBloque.innerHTML = `
      <strong style="color:#e4bd61;">BLOQUE GENERAL</strong>
      <p>Tu solicitud será registrada para el Bloque General.</p>
    `;
  } else if (selectorBloque.value === 'Grupo Desafío') {
    informacionBloque.innerHTML = `
      <strong style="color:#e4bd61;">BLOQUE DESAFÍO</strong>
      <p>
        Esta opción está destinada únicamente a integrantes
        autorizados. Se comprobará tu nombre con la lista
        provisional de autorización.
      </p>
      <p>
        Recuerda que el Bloque Desafío también forma parte
        del Bloque General.
      </p>
    `;
  } else {
    informacionBloque.style.display = 'none';
  }
});

// ==========================================
// VISTA PREVIA DE FOTOGRAFÍA
// ==========================================

fotografia.addEventListener('change', () => {
  vistaFotografia.innerHTML = '';

  const archivo = fotografia.files[0];

  if (!archivo) return;

  const tiposPermitidos = [
    'image/jpeg',
    'image/png',
    'image/webp'
  ];

  if (!tiposPermitidos.includes(archivo.type)) {
    fotografia.value = '';
    mostrarMensaje('Selecciona una fotografía JPG, PNG o WEBP.', true);
    return;
  }

  if (archivo.size > 5 * 1024 * 1024) {
    fotografia.value = '';
    mostrarMensaje('La fotografía no debe superar los 5 MB.', true);
    return;
  }

  const imagen = document.createElement('img');

  imagen.src = URL.createObjectURL(archivo);
  imagen.alt = 'Fotografía seleccionada';
  imagen.style.width = '150px';
  imagen.style.height = '150px';
  imagen.style.objectFit = 'cover';
  imagen.style.borderRadius = '10px';
  imagen.style.border = '2px solid #c9a449';

  vistaFotografia.appendChild(imagen);
});

// ==========================================
// VALIDAR AUTORIZACIÓN PROVISIONAL
// ==========================================

function estaAutorizadoParaDesafio(nombres) {
  const primerNombre = normalizarNombre(nombres).split(/\s+/)[0];
  return autorizadosDesafio.includes(primerNombre);
}

// ==========================================
// ENVIAR INSCRIPCIÓN
// ==========================================

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  actualizarApoderado();

  if (!formulario.reportValidity()) return;

  const archivo = fotografia.files[0];

  if (!archivo || archivo.size > 5 * 1024 * 1024) {
    mostrarMensaje('Selecciona una fotografía válida de máximo 5 MB.', true);
    return;
  }

  const dni = document.querySelector('#dni').value.trim();
  const nombres = document.querySelector('#nombres').value.trim();
  const fecha = fechaNacimiento.value;
  const menor = esMenorDeEdad(fecha);
  const bloqueSeleccionado = selectorBloque.value;

  if (!/^\d{8}$/.test(dni)) {
    mostrarMensaje('Ingresa un DNI válido de 8 dígitos.', true);
    return;
  }

  if (bloqueSeleccionado === 'Grupo Desafío') {
    if (!estaAutorizadoParaDesafio(nombres)) {
      mostrarMensaje(
        'No encontramos tu nombre en la lista provisional de integrantes autorizados para el Bloque Desafío. Verifica tus datos o comunícate con la administración.',
        true
      );
      return;
    }
  }

  if (
    bloqueSeleccionado !== 'Grupo General' &&
    bloqueSeleccionado !== 'Grupo Desafío'
  ) {
    mostrarMensaje('Selecciona un bloque para continuar.', true);
    return;
  }

  botonEnviar.disabled = true;
  botonEnviar.textContent = 'VERIFICANDO DNI...';

  let rutaFoto = null;

  try {
    // ==========================================
    // VERIFICAR SI EL DNI YA FUE UTILIZADO
    // ==========================================

    const { data: estadoDni, error: errorDni } = await supabase
      .rpc('verificar_dni_inscripcion', {
        p_dni: dni
      });

    if (errorDni) throw errorDni;

    if (estadoDni === 'pending') {
      mostrarMensaje(
        'Este DNI ya fue utilizado para una inscripción. Tu solicitud está pendiente de revisión por la administración.',
        true
      );
      return;
    }

    if (estadoDni === 'approved' || estadoDni === 'integrante') {
      mostrarMensaje(
        'Este DNI ya se encuentra registrado como integrante de Señores Caporales. No necesitas inscribirte nuevamente.',
        true
      );
      return;
    }

    if (estadoDni === 'rejected') {
      mostrarMensaje(
        'Este DNI ya fue utilizado en una solicitud que fue rechazada. Comunícate con la administración para solicitar una nueva revisión.',
        true
      );
      return;
    }

    if (estadoDni !== 'disponible') {
      throw new Error('No se pudo verificar el estado del DNI.');
    }

    // ==========================================
    // SUBIR FOTOGRAFÍA
    // ==========================================

    botonEnviar.textContent = 'SUBIENDO FOTOGRAFÍA...';

    const extension = archivo.name.split('.').pop().toLowerCase();

    const nombreArchivo =
      `${dni}/${Date.now()}-${crypto.randomUUID()}.${extension}`;

    const { data: foto, error: errorFoto } = await supabase
      .storage
      .from('fotos-integrantes')
      .upload(nombreArchivo, archivo, {
        upsert: false,
        contentType: archivo.type
      });

    if (errorFoto) throw errorFoto;

    rutaFoto = foto.path;

    // ==========================================
    // PREPARAR DATOS
    // ==========================================

    const datos = {
      dni,
      nombres,
      apellidos: document.querySelector('#apellidos').value.trim(),
      fecha_nacimiento: fecha,
      celular: document.querySelector('#celular').value.trim(),
      correo: document.querySelector('#correo').value.trim() || null,
      direccion: document.querySelector('#direccion').value.trim(),
      bloque: bloqueSeleccionado,

      nombre_apoderado: menor
        ? document.querySelector('#nombreApoderado').value.trim()
        : null,

      dni_apoderado: menor
        ? document.querySelector('#dniApoderado').value.trim()
        : null,

      parentesco_apoderado: menor
        ? document.querySelector('#parentesco').value
        : null,

      celular_apoderado: menor
        ? document.querySelector('#celularApoderado').value.trim()
        : null,

      fotografia: rutaFoto,
      estado: 'pending'
    };

    // ==========================================
    // REGISTRAR INSCRIPCIÓN
    // ==========================================

    botonEnviar.textContent = 'REGISTRANDO SOLICITUD...';

    const { error: errorRegistro } = await supabase
      .from('inscripciones')
      .insert([datos]);

    if (errorRegistro) {
      if (errorRegistro.code === '23505') {
        throw new Error(
          'Este DNI ya fue utilizado para una inscripción. Comunícate con la administración si necesitas una revisión.'
        );
      }

      throw errorRegistro;
    }

    const nombreBloque =
      bloqueSeleccionado === 'Grupo Desafío'
        ? 'Bloque Desafío'
        : 'Bloque General';

    mostrarMensaje(
      `¡Solicitud enviada correctamente! Tu inscripción al ${nombreBloque} quedó pendiente de revisión por la administración.`
    );

    formulario.reset();
    vistaFotografia.innerHTML = '';
    informacionBloque.style.display = 'none';

    actualizarApoderado();

  } catch (error) {
    console.error('Error de inscripción:', error);

    if (rutaFoto) {
      const { error: errorEliminar } = await supabase
        .storage
        .from('fotos-integrantes')
        .remove([rutaFoto]);

      if (errorEliminar) {
        console.error('No se pudo eliminar la fotografía:', errorEliminar);
      }
    }

    mostrarMensaje(
      'No se pudo completar la inscripción: ' + error.message,
      true
    );

  } finally {
    botonEnviar.disabled = false;
    botonEnviar.textContent = 'ENVIAR SOLICITUD DE INSCRIPCIÓN';
  }
});

// ==========================================
// GENERADOR QR
// ==========================================

function cargarGeneradorQR() {
  return new Promise((resolve, reject) => {
    if (window.QRCode) {
      resolve();
      return;
    }

    const script = document.createElement('script');

    script.src =
      'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';

    script.onload = resolve;
    script.onerror = () => reject(
      new Error('No se pudo cargar el generador QR.')
    );

    document.head.appendChild(script);
  });
}

// ==========================================
// CONSULTA PÚBLICA DEL CARNET
// ==========================================

const formularioCarnet = document.querySelector('#formularioCarnet');
const dniCarnet = document.querySelector('#dniCarnet');
const botonConsultarCarnet = document.querySelector('#botonConsultarCarnet');
const mensajeCarnet = document.querySelector('#mensajeCarnet');
const resultadoCarnet = document.querySelector('#resultadoCarnet');

function mostrarMensajeCarnet(texto, error = false) {
  mensajeCarnet.style.display = 'block';
  mensajeCarnet.style.color = error ? '#ff9999' : '#e4bd61';
  mensajeCarnet.textContent = texto;
}

formularioCarnet.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const dni = dniCarnet.value.trim();

  if (!/^\d{8}$/.test(dni)) {
    mostrarMensajeCarnet('Ingresa un DNI válido de 8 dígitos.', true);
    return;
  }

  botonConsultarCarnet.disabled = true;
  botonConsultarCarnet.textContent = 'CONSULTANDO...';

  resultadoCarnet.style.display = 'none';
  resultadoCarnet.innerHTML = '';

  mostrarMensajeCarnet('Estamos buscando tu carnet...');

  try {
    const respuesta = await fetch(URL_FUNCION_CARNET, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`
      },
      body: JSON.stringify({ dni })
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(
        resultado.error || 'No se pudo consultar el carnet.'
      );
    }

    const carnet = resultado.carnet;

    if (!carnet || carnet.estado !== 'activo') {
      throw new Error('El carnet no está activo.');
    }

    if (!carnet.codigo_qr) {
      throw new Error('El carnet no tiene un código QR disponible.');
    }

    // ==========================================
    // DISEÑO AUTOMÁTICO SEGÚN EL BLOQUE
    // ==========================================

    const esDesafio = Boolean(carnet.pertenece_desafio);

    const esGeneral = Boolean(carnet.pertenece_general) || esDesafio;

    const fondoCarnet = esDesafio
      ? 'linear-gradient(145deg, #08264b, #174d83, #102e54)'
      : 'linear-gradient(145deg, #080808, #252525, #111111)';

    const colorBorde = '#c9a449';
    const colorDorado = '#e4bd61';

    const fondoInsignias = esDesafio ? '#174d83' : '#080808';

    await cargarGeneradorQR();

    const afiliaciones = [];

    // ==========================================
    // INSIGNIA GENERAL
    // ==========================================

    if (esGeneral) {
      afiliaciones.push(`
        <span style="
          display:inline-block;
          background:${fondoInsignias};
          color:${colorDorado};
          border:1px solid ${colorBorde};
          padding:8px 14px;
          border-radius:20px;
          margin:4px;
          font-weight:bold;
        ">
          BLOQUE GENERAL
        </span>
      `);
    }

    // ==========================================
    // INSIGNIA DESAFÍO
    // ==========================================

    if (esDesafio) {
      afiliaciones.push(`
        <span style="
          display:inline-block;
          background:${fondoInsignias};
          color:${colorDorado};
          border:1px solid ${colorBorde};
          padding:8px 14px;
          border-radius:20px;
          margin:4px;
          font-weight:bold;
        ">
          BLOQUE DESAFÍO
        </span>
      `);
    }

    const fechaEmision = carnet.fecha_emision
      ? new Date(carnet.fecha_emision).toLocaleDateString('es-PE')
      : 'No disponible';

    resultadoCarnet.innerHTML = `
      <div id="carnetDigital" style="
        background:${fondoCarnet};
        border:3px solid ${colorBorde};
        border-radius:18px;
        padding:24px;
        color:white;
        text-align:center;
        box-shadow:0 10px 35px rgba(0,0,0,0.45);
      ">

        <img
          src="${escaparHTML(logoFilial)}"
          alt="Logo oficial"
          style="
            width:85px;
            height:85px;
            object-fit:contain;
          "
        >

        <h2 style="color:${colorDorado};margin:12px 0 4px;">
          SEÑORES CAPORALES
        </h2>

        <p style="font-size:13px;letter-spacing:2px;">
          FILIAL HUANCAYO
        </p>

        <div style="
          height:2px;
          background:${colorBorde};
          margin:18px auto;
          width:85%;
        "></div>

        <div style="margin:20px auto;">
          ${carnet.fotografia_url ? `
            <img
              src="${escaparHTML(carnet.fotografia_url)}"
              alt="Fotografía del integrante"
              style="
                width:145px;
                height:165px;
                object-fit:cover;
                border:3px solid ${colorBorde};
                border-radius:12px;
                background:#293449;
              "
              onerror="this.style.display='none'"
            >
          ` : `
            <div style="
              width:145px;
              height:165px;
              margin:auto;
              display:flex;
              align-items:center;
              justify-content:center;
              border:2px solid ${colorBorde};
              border-radius:12px;
              color:${colorDorado};
            ">
              SIN FOTOGRAFÍA
            </div>
          `}
        </div>

        <h2 style="color:#ffffff;margin:10px 0;">
          ${escaparHTML(carnet.nombre_completo)}
        </h2>

        <p style="
          color:${colorDorado};
          font-weight:bold;
          letter-spacing:1px;
        ">
          INTEGRANTE ACREDITADO
        </p>

        <div style="
          text-align:left;
          background:rgba(0,0,0,0.35);
          border:1px solid rgba(201,164,73,0.5);
          padding:16px;
          border-radius:10px;
          margin:20px 0;
          line-height:2;
        ">
          <p>
            <strong style="color:${colorDorado};">DNI:</strong>
            ${escaparHTML(carnet.dni)}
          </p>

          <p>
            <strong style="color:${colorDorado};">CÓDIGO:</strong>
            ${escaparHTML(carnet.codigo_integrante)}
          </p>

          <p>
            <strong style="color:${colorDorado};">EMISIÓN:</strong>
            ${escaparHTML(fechaEmision)}
          </p>

          <p>
            <strong style="color:${colorDorado};">ESTADO:</strong>
            <span style="color:#70df91;font-weight:bold;">
              ACTIVO
            </span>
          </p>
        </div>

        <h3 style="color:${colorDorado};">
          AFILIACIÓN
        </h3>

        <div style="margin:12px 0;">
          ${afiliaciones.join('') || '<p>Sin afiliación registrada</p>'}
        </div>

        ${carnet.tiene_apoderado ? `
          <p style="
            background:#f0cc72;
            color:#171717;
            padding:10px;
            border-radius:7px;
            font-weight:bold;
            margin:15px 0;
          ">
            CON APODERADO
          </p>
        ` : ''}

        <div style="
          background:white;
          padding:15px;
          border-radius:12px;
          display:inline-block;
          margin:20px auto;
        ">
          <div id="codigoQRPersonal"></div>
        </div>

        <p style="
          color:${colorDorado};
          font-size:12px;
          font-weight:bold;
        ">
          CÓDIGO QR PERSONAL
        </p>

        <div style="
          height:2px;
          background:${colorBorde};
          margin:18px auto;
          width:85%;
        "></div>

        <p style="
          font-size:11px;
          color:#d0d3dc;
          margin-top:18px;
        ">
          Este carnet acredita la condición de integrante
          de Señores Caporales – Filial Huancayo.
        </p>

      </div>
    `;

    resultadoCarnet.style.display = 'block';

    new QRCode(
      document.querySelector('#codigoQRPersonal'),
      {
        text: carnet.codigo_qr,
        width: 170,
        height: 170,
        colorDark: '#111111',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      }
    );

    mostrarMensajeCarnet('¡Carnet encontrado correctamente!');

    resultadoCarnet.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

  } catch (error) {
    console.error('Error al consultar carnet:', error);
    mostrarMensajeCarnet(error.message, true);

  } finally {
    botonConsultarCarnet.disabled = false;
    botonConsultarCarnet.textContent = 'CONSULTAR MI CARNET';
  }
});

// ==========================================
// INICIAR PANEL ADMINISTRATIVO
// ==========================================

iniciarPanelAdmin();

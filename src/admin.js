
import { createClient } from '@supabase/supabase-js';

// ==========================================
// CONEXIÓN CON SUPABASE
// ==========================================

const supabaseAdmin = createClient(
  'https://lzftaxqhwtbynwbjtuza.supabase.co',
  'sb_publishable_y2XiWbBRMNdlJ_vYxI-6IQ_Buxyaimg'
);

// ==========================================
// PANEL ADMINISTRATIVO
// ==========================================

export function iniciarPanelAdmin() {

  if (document.querySelector('#panelAdministrativo')) return;

  const navegacion = document.querySelector('header nav');

  if (navegacion && !document.querySelector('#enlaceAdmin')) {
    const enlace = document.createElement('a');
    enlace.id = 'enlaceAdmin';
    enlace.href = '#admin';
    enlace.textContent = 'Administración';
    navegacion.appendChild(enlace);
  }

  // ==========================================
  // ESTILOS
  // ==========================================

  const estilos = document.createElement('style');

  estilos.textContent = `
    #panelAdministrativo {
      position: fixed;
      inset: 0;
      z-index: 99999;
      overflow-y: auto;
      background: #080b13;
      color: white;
      font-family: Montserrat, sans-serif;
      padding: 25px 16px 50px;
    }

    #panelAdministrativo * {
      box-sizing: border-box;
    }

    .admin-contenedor {
      max-width: 1150px;
      margin: 0 auto;
    }

    .admin-cabecera {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
      padding: 20px;
      background: #101827;
      border: 1px solid #c9a449;
      border-radius: 10px;
      margin-bottom: 20px;
    }

    .admin-titulo {
      color: #e4c36b;
      font-family: Cinzel, serif;
      font-size: 24px;
    }

    .admin-subtitulo {
      color: #c5cbd5;
      font-size: 13px;
      margin-top: 5px;
    }

    .admin-tarjeta {
      background: #111b2b;
      border: 1px solid rgba(201,164,73,.55);
      border-radius: 10px;
      padding: 20px;
      margin-bottom: 16px;
    }

    .admin-formulario {
      max-width: 430px;
      margin: 65px auto;
    }

    .admin-formulario h2 {
      color: #e4c36b;
      font-family: Cinzel, serif;
      text-align: center;
      margin-bottom: 12px;
    }

    .admin-formulario p {
      color: #c5cbd5;
      text-align: center;
      font-size: 13px;
      margin-bottom: 25px;
    }

    .admin-campo {
      margin-bottom: 18px;
    }

    .admin-campo label {
      display: block;
      color: #e4c36b;
      font-size: 13px;
      font-weight: bold;
      margin-bottom: 7px;
    }

    .admin-campo input,
    .admin-filtro,
    .admin-buscador {
      width: 100%;
      padding: 12px;
      background: #080e19;
      color: white;
      border: 1px solid #45516a;
      border-radius: 5px;
      outline: none;
      font-family: inherit;
    }

    .admin-campo input:focus,
    .admin-filtro:focus,
    .admin-buscador:focus {
      border-color: #d8b65a;
    }

    .admin-boton {
      padding: 12px 17px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 800;
      font-size: 12px;
      letter-spacing: .4px;
      font-family: inherit;
    }

    .admin-boton-principal {
      background: linear-gradient(135deg,#f0d27b,#b58a2e);
      color: #101010;
    }

    .admin-boton-secundario {
      background: #26354b;
      color: white;
      border: 1px solid #c9a449;
    }

    .admin-boton-rechazar {
      background: #6a2929;
      color: white;
    }

    .admin-boton:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    .admin-mensaje {
      padding: 12px;
      margin-top: 15px;
      border-radius: 5px;
      font-size: 13px;
      display: none;
      overflow-wrap: anywhere;
      white-space: pre-line;
    }

    .admin-resumen {
      display: grid;
      grid-template-columns: repeat(auto-fit,minmax(145px,1fr));
      gap: 12px;
      margin-bottom: 20px;
    }

    .admin-numero {
      color: #e4c36b;
      font-size: 28px;
      font-weight: 800;
    }

    .admin-etiqueta {
      color: #c5cbd5;
      font-size: 12px;
    }

    .admin-menu {
      display: flex;
      gap: 9px;
      flex-wrap: wrap;
      margin: 20px 0;
    }

    .admin-menu button {
      flex: 1;
      min-width: 130px;
    }

    .admin-menu button.activo {
      background: linear-gradient(135deg,#f0d27b,#b58a2e);
      color: #101010;
      border: none;
    }

    .admin-controles {
      display: grid;
      grid-template-columns: minmax(180px,2fr) minmax(150px,1fr);
      gap: 12px;
      margin: 18px 0;
    }

    .admin-integrante {
      display: grid;
      grid-template-columns: 115px 1fr;
      gap: 20px;
      align-items: start;
    }

    .admin-foto {
      width: 115px;
      height: 145px;
      object-fit: contain;
      background: #080e19;
      border: 2px solid #c9a449;
      border-radius: 7px;
    }

    .admin-datos h3 {
      color: #e4c36b;
      margin-bottom: 10px;
      font-family: Cinzel, serif;
      font-size: 17px;
    }

    .admin-datos p {
      color: #d5d9e0;
      font-size: 13px;
      margin: 6px 0;
      overflow-wrap: anywhere;
    }

    .admin-acciones {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 15px;
    }

    .admin-estado {
      display: inline-block;
      margin-top: 10px;
      padding: 5px 10px;
      border-radius: 20px;
      background: #55451e;
      color: #f5d77d;
      font-size: 11px;
      font-weight: bold;
    }

    .admin-etiqueta-azul {
      background: #183b60;
      color: #a9d8ff;
    }

    .admin-etiqueta-verde {
      background: #1c4933;
      color: #a8edbd;
    }

    .admin-etiqueta-roja {
      background: #572727;
      color: #ffb4b4;
    }

    .admin-vacio {
      color: #c5cbd5;
      text-align: center;
      padding: 30px 10px;
    }

    .admin-seccion-titulo {
      color: #e4c36b;
      font-family: Cinzel, serif;
      font-size: 20px;
      margin-bottom: 8px;
    }

    .admin-ayuda {
      color: #c5cbd5;
      font-size: 12px;
      line-height: 1.6;
    }

    #lectorQR video {
      width: 100% !important;
      border-radius: 8px;
    }

    @media(max-width:600px) {
      .admin-integrante {
        grid-template-columns: 1fr;
      }

      .admin-foto {
        width: 130px;
        height: 150px;
      }

      .admin-titulo {
        font-size: 19px;
      }

      .admin-controles {
        grid-template-columns: 1fr;
      }

      .admin-menu button {
        min-width: 100%;
      }
    }
  `;

  document.head.appendChild(estilos);

  // ==========================================
  // ESTRUCTURA DEL PANEL
  // ==========================================

  const panel = document.createElement('div');

  panel.id = 'panelAdministrativo';
  panel.style.display = 'none';

  panel.innerHTML = `
    <div class="admin-contenedor">

      <div class="admin-cabecera">
        <div>
          <div class="admin-titulo">SEÑORES CAPORALES</div>
          <div class="admin-subtitulo">
            PANEL DE ADMINISTRACIÓN · FILIAL HUANCAYO
          </div>
        </div>

        <button
          class="admin-boton admin-boton-secundario"
          id="adminCerrarPanel"
          type="button"
        >
          VOLVER A LA PÁGINA
        </button>
      </div>

      <div id="adminContenido"></div>

    </div>
  `;

  const app = document.querySelector('#app');

  if (!app) {
    console.error('No se encontró el elemento #app.');
    return;
  }

  app.appendChild(panel);

  const contenido = panel.querySelector('#adminContenido');

  let integrantesActuales = [];
  let carnetsActuales = [];

  // ==========================================
  // UTILIDADES
  // ==========================================

  function crearElemento(etiqueta, texto, clase = '') {
    const elemento = document.createElement(etiqueta);
    elemento.textContent = texto || '';

    if (clase) elemento.className = clase;

    return elemento;
  }

  function agregarCampo(contenedor, etiqueta, valor) {
    if (valor === null || valor === undefined || valor === '') return;

    const p = document.createElement('p');
    p.textContent = `${etiqueta}: ${valor}`;
    contenedor.appendChild(p);
  }

  function mostrarCargando(contenedor, mensaje = 'Cargando información...') {
    contenedor.innerHTML = '';

    const tarjeta = crearElemento(
      'div',
      mensaje,
      'admin-tarjeta admin-vacio'
    );

    contenedor.appendChild(tarjeta);
  }

  async function obtenerFoto(ruta) {
    if (!ruta) return null;

    const { data, error } = await supabaseAdmin
      .storage
      .from('fotos-integrantes')
      .createSignedUrl(ruta, 3600);

    if (error) {
      console.error('Error obteniendo fotografía:', error);
      return null;
    }

    return data?.signedUrl || null;
  }

  // ==========================================
  // LOGIN
  // ==========================================

  function mostrarMensaje(texto, error = false) {
    const caja = panel.querySelector('#adminMensaje');

    if (!caja) return;

    caja.style.display = 'block';
    caja.style.background = error ? '#572727' : '#263b2d';
    caja.style.color = 'white';
    caja.textContent = texto;
  }

  function mostrarLogin(mensaje = '', esError = false) {

    contenido.innerHTML = `
      <div class="admin-tarjeta admin-formulario">

        <h2>ACCESO ADMINISTRATIVO</h2>

        <p>
          Ingresa con tu correo y contraseña autorizados.
        </p>

        <form id="formularioAdmin">

          <div class="admin-campo">
            <label for="correoAdmin">Correo electrónico</label>
            <input
              id="correoAdmin"
              type="email"
              placeholder="tucorreo@gmail.com"
              autocomplete="username"
              required
            >
          </div>

          <div class="admin-campo">
            <label for="claveAdmin">Contraseña</label>
            <input
              id="claveAdmin"
              type="password"
              placeholder="Tu contraseña"
              autocomplete="current-password"
              required
            >
          </div>

          <button
            class="admin-boton admin-boton-principal"
            id="botonIngresarAdmin"
            type="submit"
            style="width:100%;"
          >
            INGRESAR AL PANEL
          </button>

          <div class="admin-mensaje" id="adminMensaje"></div>

        </form>

      </div>
    `;

    if (mensaje) mostrarMensaje(mensaje, esError);

    panel.querySelector('#formularioAdmin').addEventListener(
      'submit',
      iniciarSesion
    );
  }

  // ==========================================
  // INICIAR SESIÓN
  // ==========================================

  async function iniciarSesion(evento) {

    evento.preventDefault();

    const correo = panel.querySelector('#correoAdmin').value.trim();
    const password = panel.querySelector('#claveAdmin').value;
    const boton = panel.querySelector('#botonIngresarAdmin');

    boton.disabled = true;
    boton.textContent = 'VERIFICANDO...';

    try {

      const { data, error } =
        await supabaseAdmin.auth.signInWithPassword({
          email: correo,
          password
        });

      if (error) throw error;

      await verificarAdministrador(data.user);

    } catch (error) {

      console.error(error);

      mostrarLogin(
        'No se pudo iniciar sesión. Verifica tu correo y contraseña.',
        true
      );
    }
  }

  // ==========================================
  // VERIFICAR ADMINISTRADOR
  // ==========================================

  async function verificarAdministrador(usuario) {

    if (!usuario) {
      mostrarLogin();
      return;
    }

    try {

      const { data, error } = await supabaseAdmin.rpc(
        'es_administrador'
      );

      if (error) throw error;

      if (data !== true) {

        await supabaseAdmin.auth.signOut();

        mostrarLogin(
          'Esta cuenta no tiene autorización para ingresar al panel.',
          true
        );

        return;
      }

      await mostrarDashboard(usuario);

    } catch (error) {

      console.error('Error verificando administrador:', error);

      mostrarLogin(
        'No se pudo verificar la autorización. Intenta nuevamente.',
        true
      );
    }
  }

  // ==========================================
  // DASHBOARD
  // ==========================================

  async function mostrarDashboard(usuario) {

    contenido.innerHTML = `
      <div class="admin-tarjeta">

        <h2 class="admin-seccion-titulo">
          BIENVENIDO AL PANEL
        </h2>

        <p class="admin-ayuda">
          Sesión iniciada como:
          <strong id="correoSesion" style="color:white;"></strong>
        </p>

        <div class="admin-menu">

          <button class="admin-boton admin-boton-secundario activo"
            data-modulo="inscripciones">
            INSCRIPCIONES
          </button>

          <button class="admin-boton admin-boton-secundario"
            data-modulo="integrantes">
            INTEGRANTES
          </button>

          <button class="admin-boton admin-boton-secundario"
            data-modulo="carnets">
            CARNETS
          </button>

          <button class="admin-boton admin-boton-secundario"
            data-modulo="controlqr">
            CONTROL QR
          </button>

        </div>

        <div class="admin-acciones">
          <button
            class="admin-boton admin-boton-secundario"
            id="adminSalir"
          >
            CERRAR SESIÓN
          </button>
        </div>

      </div>

      <div id="adminModulo"></div>
    `;

    contenido.querySelector('#correoSesion').textContent =
      usuario.email || '';

    contenido.querySelectorAll('[data-modulo]').forEach(boton => {

      boton.addEventListener('click', () => {

        contenido.querySelectorAll('[data-modulo]').forEach(item => {
          item.classList.remove('activo');
        });

        boton.classList.add('activo');

        mostrarModulo(boton.dataset.modulo);
      });

    });

    contenido.querySelector('#adminSalir').addEventListener(
      'click',
      cerrarSesion
    );

    await mostrarModulo('inscripciones');
  }

  // ==========================================
  // CAMBIAR DE MÓDULO
  // ==========================================

  async function mostrarModulo(modulo) {

    const zona = contenido.querySelector('#adminModulo');

    if (!zona) return;

    if (modulo === 'inscripciones') {
      await cargarInscripciones(zona);
    }

    if (modulo === 'integrantes') {
      await cargarIntegrantes(zona);
    }

    if (modulo === 'carnets') {
      await cargarCarnets(zona);
    }

    if (modulo === 'controlqr') {
      await cargarControlQR(zona);
    }
  }

  // ==========================================
  // MÓDULO: INSCRIPCIONES
  // ==========================================

  async function cargarInscripciones(zona) {

    if (!zona) zona = contenido.querySelector('#adminModulo');
    if (!zona) return;

    zona.innerHTML = `
      <div class="admin-tarjeta">
        <h2 class="admin-seccion-titulo">
          SOLICITUDES DE INSCRIPCIÓN
        </h2>

        <p class="admin-ayuda">
          Revisa los datos antes de aprobar o rechazar una solicitud.
        </p>

        <div class="admin-acciones">
          <button class="admin-boton admin-boton-principal"
            id="adminActualizarInscripciones">
            ACTUALIZAR SOLICITUDES
          </button>
        </div>
      </div>

      <div class="admin-resumen">
        <div class="admin-tarjeta">
          <div class="admin-numero" id="totalPendientes">-</div>
          <div class="admin-etiqueta">Pendientes</div>
        </div>

        <div class="admin-tarjeta">
          <div class="admin-numero" id="totalAprobados">-</div>
          <div class="admin-etiqueta">Aprobados</div>
        </div>

        <div class="admin-tarjeta">
          <div class="admin-numero" id="totalRechazados">-</div>
          <div class="admin-etiqueta">Rechazados</div>
        </div>
      </div>

      <div id="listaInscripciones"></div>
    `;

    zona.querySelector('#adminActualizarInscripciones').addEventListener(
      'click',
      () => cargarInscripciones(zona)
    );

    const lista = zona.querySelector('#listaInscripciones');

    mostrarCargando(lista, 'Cargando solicitudes...');

    try {

      const { data, error } = await supabaseAdmin
        .from('inscripciones')
        .select('*')
        .order('fecha_solicitud', { ascending: false });

      if (error) throw error;

      const registros = data || [];

      const pendientes = registros.filter(item => item.estado === 'pending');
      const aprobados = registros.filter(item => item.estado === 'approved');
      const rechazados = registros.filter(item => item.estado === 'rejected');

      zona.querySelector('#totalPendientes').textContent = pendientes.length;
      zona.querySelector('#totalAprobados').textContent = aprobados.length;
      zona.querySelector('#totalRechazados').textContent = rechazados.length;

      lista.innerHTML = '';

      if (registros.length === 0) {
        mostrarCargando(lista, 'Todavía no hay inscripciones registradas.');
        return;
      }

      for (const registro of registros) {

        const tarjeta = document.createElement('div');
        tarjeta.className = 'admin-tarjeta admin-integrante';

        const imagen = document.createElement('img');
        imagen.className = 'admin-foto';
        imagen.alt = 'Fotografía del solicitante';

        const urlFoto = await obtenerFoto(registro.fotografia);

        if (urlFoto) {
          imagen.src = urlFoto;
        } else {
          imagen.alt = 'Sin fotografía disponible';
        }

        tarjeta.appendChild(imagen);

        const datos = document.createElement('div');
        datos.className = 'admin-datos';

        const titulo = crearElemento(
          'h3',
          `${registro.nombres || ''} ${registro.apellidos || ''}`.trim()
            || 'Integrante sin nombre'
        );

        datos.appendChild(titulo);

        const campos = [
          ['DNI', registro.dni],
          ['Fecha de nacimiento', registro.fecha_nacimiento],
          ['Celular', registro.celular],
          ['Correo', registro.correo],
          ['Dirección', registro.direccion],
          ['Bloque', registro.bloque],
          ['Nombre del apoderado', registro.nombre_apoderado],
          ['DNI del apoderado', registro.dni_apoderado],
          ['Parentesco', registro.parentesco_apoderado],
          ['Celular del apoderado', registro.celular_apoderado],
          ['Fecha de solicitud', registro.fecha_solicitud]
        ];

        campos.forEach(([etiqueta, valor]) => {
          agregarCampo(datos, etiqueta, valor);
        });

        const estado = crearElemento(
          'span',
          registro.estado === 'pending'
            ? 'PENDIENTE'
            : registro.estado === 'approved'
              ? 'APROBADO'
              : registro.estado === 'rejected'
                ? 'RECHAZADO'
                : registro.estado || 'SIN ESTADO',
          'admin-estado'
        );

        datos.appendChild(estado);

        if (registro.estado === 'pending') {

          const acciones = document.createElement('div');
          acciones.className = 'admin-acciones';

          const aprobar = crearElemento(
            'button',
            'APROBAR',
            'admin-boton admin-boton-principal'
          );

          const rechazar = crearElemento(
            'button',
            'RECHAZAR',
            'admin-boton admin-boton-rechazar'
          );

          aprobar.addEventListener('click', () => {
            cambiarEstado(registro, 'approved', aprobar, rechazar);
          });

          rechazar.addEventListener('click', () => {
            cambiarEstado(registro, 'rejected', aprobar, rechazar);
          });

          acciones.appendChild(aprobar);
          acciones.appendChild(rechazar);
          datos.appendChild(acciones);
        }

        tarjeta.appendChild(datos);
        lista.appendChild(tarjeta);
      }

    } catch (error) {

      console.error('Error cargando inscripciones:', error);

      lista.innerHTML = '';

      const errorTarjeta = crearElemento(
        'div',
        `No se pudieron cargar las inscripciones. ${error.message || ''}`,
        'admin-tarjeta admin-vacio'
      );

      lista.appendChild(errorTarjeta);
    }
  }

  // ==========================================
  // APROBAR O RECHAZAR INSCRIPCIONES
  // ==========================================

  async function cambiarEstado(
    registro,
    nuevoEstado,
    botonAprobar,
    botonRechazar
  ) {

    const nombre =
      `${registro.nombres || ''} ${registro.apellidos || ''}`.trim();

    const confirmacion = confirm(
      nuevoEstado === 'approved'
        ? `¿Confirmas aprobar a ${nombre}?\n\nSe creará o actualizará su registro de integrante y se generará su carnet QR.`
        : `¿Confirmas rechazar la solicitud de ${nombre}?`
    );

    if (!confirmacion) return;

    if (botonAprobar) botonAprobar.disabled = true;
    if (botonRechazar) botonRechazar.disabled = true;

    try {

      if (nuevoEstado === 'approved') {

        const { data, error } = await supabaseAdmin.rpc(
          'aprobar_inscripcion',
          {
            p_inscripcion_id: registro.id
          }
        );

        if (error) throw error;

        if (!data || data.correcto !== true) {
          throw new Error('La aprobación no pudo completarse.');
        }

        alert(
          `¡Integrante aprobado correctamente!\n\nCódigo: ${data.codigo_integrante || 'Generado'}\n\nSu carnet QR ya fue creado.`
        );

        await cargarInscripciones();

        return;
      }

      const { error } = await supabaseAdmin
        .from('inscripciones')
        .update({ estado: 'rejected' })
        .eq('id', registro.id)
        .eq('estado', 'pending');

      if (error) throw error;

      alert('Solicitud rechazada correctamente.');

      await cargarInscripciones();

    } catch (error) {

      console.error('Error procesando solicitud:', error);

      alert(
        'No se pudo procesar la solicitud:\n\n' +
        (error.message || 'Error desconocido')
      );

      if (botonAprobar) botonAprobar.disabled = false;
      if (botonRechazar) botonRechazar.disabled = false;
    }
  }

  // ==========================================
  // MÓDULO: INTEGRANTES
  // ==========================================

  async function cargarIntegrantes(zona) {

    zona.innerHTML = `
      <div class="admin-tarjeta">
        <h2 class="admin-seccion-titulo">
          PADRÓN DE INTEGRANTES
        </h2>

        <p class="admin-ayuda">
          Consulta los integrantes registrados en la filial.
        </p>

        <div class="admin-acciones">
          <button class="admin-boton admin-boton-principal"
            id="adminActualizarIntegrantes">
            ACTUALIZAR PADRÓN
          </button>
        </div>

        <div class="admin-controles">
          <input
            type="search"
            class="admin-buscador"
            id="buscarIntegrante"
            placeholder="Buscar por nombre, DNI o código..."
          >

          <select class="admin-filtro" id="filtroIntegrante">
            <option value="todos">Todos los integrantes</option>
            <option value="general">Pertenecen a General</option>
            <option value="desafio">Pertenecen a Desafío</option>
            <option value="apoderado">Con apoderado</option>
            <option value="sin-apoderado">Sin apoderado</option>
            <option value="activo">Activos</option>
            <option value="inactivo">Inactivos</option>
          </select>
        </div>

        <p class="admin-ayuda" id="contadorIntegrantes"></p>
      </div>

      <div id="listaIntegrantes"></div>
    `;

    const lista = zona.querySelector('#listaIntegrantes');
    const buscador = zona.querySelector('#buscarIntegrante');
    const filtro = zona.querySelector('#filtroIntegrante');

    zona.querySelector('#adminActualizarIntegrantes').addEventListener(
      'click',
      () => cargarIntegrantes(zona)
    );

    mostrarCargando(lista, 'Consultando padrón de integrantes...');

    try {

      const { data, error } = await supabaseAdmin.rpc(
        'listar_integrantes_admin'
      );

      if (error) throw error;

      integrantesActuales = data || [];

      async function dibujarIntegrantes() {

        const texto = buscador.value.trim().toLowerCase();
        const tipo = filtro.value;

        let filtrados = integrantesActuales.filter(item => {

          const coincideTexto = [
            item.nombre_completo,
            item.dni,
            item.codigo_integrante
          ].some(valor => String(valor || '').toLowerCase().includes(texto));

          if (!coincideTexto) return false;

          if (tipo === 'general' && item.pertenece_general !== true) return false;
          if (tipo === 'desafio' && item.pertenece_desafio !== true) return false;
          if (tipo === 'apoderado' && item.tiene_apoderado !== true) return false;
          if (tipo === 'sin-apoderado' && item.tiene_apoderado === true) return false;
          if (tipo === 'activo' && item.estado !== 'activo') return false;
          if (tipo === 'inactivo' && item.estado === 'activo') return false;

          return true;
        });

        lista.innerHTML = '';

        zona.querySelector('#contadorIntegrantes').textContent =
          `Mostrando ${filtrados.length} de ${integrantesActuales.length} integrantes.`;

        if (filtrados.length === 0) {
          mostrarCargando(lista, 'No se encontraron integrantes.');
          return;
        }

        for (const integrante of filtrados) {

          const tarjeta = document.createElement('div');
          tarjeta.className = 'admin-tarjeta admin-integrante';

          const imagen = document.createElement('img');
          imagen.className = 'admin-foto';
          imagen.alt = 'Fotografía del integrante';

          const urlFoto = await obtenerFoto(integrante.fotografia);

          if (urlFoto) {
            imagen.src = urlFoto;
          } else {
            imagen.alt = 'Sin fotografía disponible';
          }

          tarjeta.appendChild(imagen);

          const datos = document.createElement('div');
          datos.className = 'admin-datos';

          datos.appendChild(
            crearElemento(
              'h3',
              integrante.nombre_completo || 'Sin nombre registrado'
            )
          );

          agregarCampo(datos, 'Código', integrante.codigo_integrante);
          agregarCampo(datos, 'DNI', integrante.dni);
          agregarCampo(datos, 'Bloque', integrante.bloque);
          agregarCampo(datos, 'Fecha de registro', integrante.fecha_registro);

          const estado = crearElemento(
            'span',
            integrante.estado === 'activo' ? 'ACTIVO' : (integrante.estado || 'SIN ESTADO'),
            `admin-estado ${integrante.estado === 'activo' ? 'admin-etiqueta-verde' : 'admin-etiqueta-roja'}`
          );

          datos.appendChild(estado);

          const pertenencias = document.createElement('div');
          pertenencias.className = 'admin-acciones';

          if (integrante.pertenece_general === true) {
            pertenencias.appendChild(
              crearElemento('span', 'GENERAL', 'admin-estado admin-etiqueta-verde')
            );
          }

          if (integrante.pertenece_desafio === true) {
            pertenencias.appendChild(
              crearElemento('span', 'DESAFÍO', 'admin-estado admin-etiqueta-azul')
            );
          }

          if (integrante.pertenece_general !== true &&
              integrante.pertenece_desafio !== true) {
            pertenencias.appendChild(
              crearElemento('span', 'Pertenencia no confirmada', 'admin-estado')
            );
          }

          datos.appendChild(pertenencias);

          if (integrante.tiene_apoderado === true) {
            datos.appendChild(
              crearElemento(
                'span',
                'CON APODERADO REGISTRADO',
                'admin-estado admin-etiqueta-azul'
              )
            );
          }

          tarjeta.appendChild(datos);
          lista.appendChild(tarjeta);
        }
      }

      buscador.addEventListener('input', dibujarIntegrantes);
      filtro.addEventListener('change', dibujarIntegrantes);

      await dibujarIntegrantes();

    } catch (error) {

      console.error('Error cargando integrantes:', error);

      lista.innerHTML = '';

      lista.appendChild(
        crearElemento(
          'div',
          `No se pudo consultar el padrón. ${error.message || ''}`,
          'admin-tarjeta admin-vacio'
        )
      );
    }
  }

  // ==========================================
  // MÓDULO: CARNETS
  // ==========================================

  async function cargarCarnets(zona) {

    zona.innerHTML = `
      <div class="admin-tarjeta">
        <h2 class="admin-seccion-titulo">
          CARNETS DIGITALES
        </h2>

        <p class="admin-ayuda">
          Consulta los carnets generados y su estado de emisión.
          El código QR privado no se muestra en este listado.
        </p>

        <div class="admin-acciones">
          <button class="admin-boton admin-boton-principal"
            id="adminActualizarCarnets">
            ACTUALIZAR CARNETS
          </button>
        </div>

        <div class="admin-controles">
          <input
            type="search"
            class="admin-buscador"
            id="buscarCarnet"
            placeholder="Buscar por nombre o código..."
          >

          <select class="admin-filtro" id="filtroCarnet">
            <option value="todos">Todos los carnets</option>
            <option value="activo">Activos</option>
            <option value="inactivo">Inactivos</option>
          </select>
        </div>

        <p class="admin-ayuda" id="contadorCarnets"></p>
      </div>

      <div id="listaCarnets"></div>
    `;

    const lista = zona.querySelector('#listaCarnets');
    const buscador = zona.querySelector('#buscarCarnet');
    const filtro = zona.querySelector('#filtroCarnet');

    zona.querySelector('#adminActualizarCarnets').addEventListener(
      'click',
      () => cargarCarnets(zona)
    );

    mostrarCargando(lista, 'Consultando carnets...');

    try {

      const [respuestaCarnets, respuestaIntegrantes] = await Promise.all([
        supabaseAdmin.rpc('listar_carnets_admin'),
        supabaseAdmin.rpc('listar_integrantes_admin')
      ]);

      if (respuestaCarnets.error) throw respuestaCarnets.error;
      if (respuestaIntegrantes.error) throw respuestaIntegrantes.error;

      carnetsActuales = respuestaCarnets.data || [];
      const integrantes = respuestaIntegrantes.data || [];

      const integrantesPorId = new Map(
        integrantes.map(item => [item.id, item])
      );

      function dibujarCarnets() {

        const texto = buscador.value.trim().toLowerCase();
        const tipo = filtro.value;

        const filtrados = carnetsActuales.filter(carnet => {

          const integrante = integrantesPorId.get(carnet.integrante_id);

          const nombre = integrante?.nombre_completo || '';
          const codigo = integrante?.codigo_integrante || '';

          const coincideTexto =
            nombre.toLowerCase().includes(texto) ||
            codigo.toLowerCase().includes(texto);

          if (!coincideTexto) return false;

          if (tipo === 'activo' && carnet.estado !== 'activo') return false;
          if (tipo === 'inactivo' && carnet.estado === 'activo') return false;

          return true;
        });

        lista.innerHTML = '';

        zona.querySelector('#contadorCarnets').textContent =
          `Mostrando ${filtrados.length} de ${carnetsActuales.length} carnets.`;

        if (filtrados.length === 0) {
          mostrarCargando(lista, 'No se encontraron carnets.');
          return;
        }

        for (const carnet of filtrados) {

          const integrante = integrantesPorId.get(carnet.integrante_id);

          const tarjeta = document.createElement('div');
          tarjeta.className = 'admin-tarjeta';

          tarjeta.appendChild(
            crearElemento(
              'h3',
              integrante?.nombre_completo || 'Integrante no encontrado',
              'admin-seccion-titulo'
            )
          );

          agregarCampo(tarjeta, 'Código de integrante', integrante?.codigo_integrante);
          agregarCampo(tarjeta, 'DNI', integrante?.dni);
          agregarCampo(tarjeta, 'Fecha de emisión', carnet.fecha_emision);

          tarjeta.appendChild(
            crearElemento(
              'span',
              carnet.estado === 'activo' ? 'CARNET ACTIVO' : (carnet.estado || 'SIN ESTADO'),
              `admin-estado ${carnet.estado === 'activo' ? 'admin-etiqueta-verde' : 'admin-etiqueta-roja'}`
            )
          );

          if (integrante?.tiene_apoderado === true) {
            tarjeta.appendChild(
              crearElemento(
                'span',
                'CON APODERADO REGISTRADO',
                'admin-estado admin-etiqueta-azul'
              )
            );
          }

          lista.appendChild(tarjeta);
        }
      }

      buscador.addEventListener('input', dibujarCarnets);
      filtro.addEventListener('change', dibujarCarnets);

      dibujarCarnets();

    } catch (error) {

      console.error('Error cargando carnets:', error);

      lista.innerHTML = '';

      lista.appendChild(
        crearElemento(
          'div',
          `No se pudieron consultar los carnets. ${error.message || ''}`,
          'admin-tarjeta admin-vacio'
        )
      );
    }
  }

  // ==========================================
  // MÓDULO: CONTROL QR
  // ==========================================

  async function cargarControlQR(zona) {

    zona.innerHTML = `
      <div class="admin-tarjeta">

        <h2 class="admin-seccion-titulo">
          CONTROL DE INGRESOS QR
        </h2>

        <p class="admin-ayuda">
          Escanea el carnet del integrante para registrar su ingreso.
          Cada integrante podrá registrar un solo ingreso por evento.
        </p>

        <div class="admin-acciones">
          <button class="admin-boton admin-boton-principal"
            id="iniciarCamaraQR">
            ACTIVAR CÁMARA
          </button>

          <button class="admin-boton admin-boton-secundario"
            id="detenerCamaraQR"
            disabled>
            DETENER CÁMARA
          </button>
        </div>

        <div id="lectorQR"
          style="
            width:100%;
            max-width:450px;
            margin:20px auto;
            background:#080e19;
            border-radius:8px;
            overflow:hidden;
          ">
        </div>

        <div class="admin-campo">
          <label for="codigoManualQR">
            REGISTRO MANUAL DE CÓDIGO
          </label>

          <input
            id="codigoManualQR"
            type="text"
            placeholder="Introduce el código QR"
            autocomplete="off"
          >
        </div>

        <button
          class="admin-boton admin-boton-principal"
          id="registrarManualQR"
          style="width:100%;"
        >
          REGISTRAR INGRESO
        </button>

        <div id="resultadoQR"
          class="admin-mensaje"
          style="display:block;margin-top:20px;">
          Esperando lectura del carnet...
        </div>

      </div>
    `;

    let lector = null;
    let procesando = false;

    const botonIniciar = zona.querySelector('#iniciarCamaraQR');
    const botonDetener = zona.querySelector('#detenerCamaraQR');
    const botonManual = zona.querySelector('#registrarManualQR');
    const campoManual = zona.querySelector('#codigoManualQR');
    const resultado = zona.querySelector('#resultadoQR');

    function mostrarResultado(mensaje, correcto = true) {
      resultado.style.display = 'block';
      resultado.style.background = correcto ? '#263b2d' : '#572727';
      resultado.style.color = 'white';
      resultado.textContent = mensaje;
    }

    function extraerCodigoQR(valor) {

      const texto = String(valor || '').trim();

      if (!texto) return '';

      try {
        const url = new URL(texto);

        const token =
          url.searchParams.get('token') ||
          url.searchParams.get('codigo') ||
          url.searchParams.get('c');

        if (token) return token.trim();

        const partes = url.pathname.split('/').filter(Boolean);

        if (partes.length > 0) {
          return partes[partes.length - 1];
        }

      } catch (_) {
        // Se utiliza el código directamente si no es un enlace.
      }

      return texto;
    }

    async function detenerCamara() {

      if (!lector) return;

      try {
        await lector.stop();
        await lector.clear();
      } catch (error) {
        console.warn('La cámara ya estaba detenida:', error);
      }

      lector = null;
      botonIniciar.disabled = false;
      botonDetener.disabled = true;
    }

    async function registrarCodigo(valor) {

      if (procesando) return;

      const codigo = extraerCodigoQR(valor);

      if (!codigo) {
        mostrarResultado('Introduce o escanea un código QR válido.', false);
        return;
      }

      procesando = true;
      botonManual.disabled = true;
      botonIniciar.disabled = true;

      mostrarResultado('Validando carnet y registrando ingreso...');

      try {

        const { data, error } = await supabaseAdmin.rpc(
          'registrar_ingreso_qr',
          {
            p_codigo_qr: codigo
          }
        );

        if (error) throw error;

        if (!data || data.correcto !== true) {
          mostrarResultado(
            data?.mensaje || 'No se pudo validar el carnet.',
            false
          );
          return;
        }

        const fecha = data.fecha_ingreso
          ? new Date(data.fecha_ingreso).toLocaleString('es-PE')
          : 'No disponible';

        const mensaje = [
          data.duplicado
            ? '⚠️ INGRESO YA REGISTRADO'
            : '✅ INGRESO REGISTRADO CORRECTAMENTE',
          '',
          `Integrante: ${data.nombre_completo || 'Sin nombre'}`,
          `Código: ${data.codigo_integrante || 'No disponible'}`,
          `Evento: ${data.evento || 'Evento actual'}`,
          `Fecha: ${fecha}`,
          '',
          data.pertenece_general ? 'PERTENECE A GENERAL' : '',
          data.pertenece_desafio ? 'PERTENECE A DESAFÍO' : '',
          data.tiene_apoderado
            ? `CON APODERADO REGISTRADO: ${data.nombre_apoderado || 'Registrado'} (${data.parentesco_apoderado || 'Parentesco no indicado'})`
            : ''
        ].filter(Boolean).join('\n');

        mostrarResultado(mensaje, !data.duplicado);

        campoManual.value = '';

      } catch (error) {

        console.error('Error registrando ingreso QR:', error);

        mostrarResultado(
          'Error al registrar el ingreso: ' +
          (error.message || 'Error desconocido'),
          false
        );

      } finally {

        procesando = false;
        botonManual.disabled = false;
        botonIniciar.disabled = false;
      }
    }

    botonManual.addEventListener('click', () => {
      registrarCodigo(campoManual.value);
    });

    campoManual.addEventListener('keydown', evento => {
      if (evento.key === 'Enter') {
        registrarCodigo(campoManual.value);
      }
    });

    botonIniciar.addEventListener('click', async () => {

      botonIniciar.disabled = true;

      try {

        if (!window.Html5Qrcode) {

          mostrarResultado('Preparando lector QR...');

          await new Promise((resolve, reject) => {

            let script = document.querySelector('#bibliotecaHtml5QR');

            if (script && window.Html5Qrcode) {
              resolve();
              return;
            }

            if (script) {
              script.addEventListener('load', resolve, { once: true });
              script.addEventListener('error', reject, { once: true });
              return;
            }

            script = document.createElement('script');
            script.id = 'bibliotecaHtml5QR';
            script.src =
              'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js';

            script.onload = resolve;
            script.onerror = reject;

            document.head.appendChild(script);
          });
        }

        if (!window.Html5Qrcode) {
          throw new Error('No se pudo cargar el lector QR.');
        }

        lector = new window.Html5Qrcode('lectorQR');

        await lector.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 }
          },
          async codigoLeido => {

            await detenerCamara();

            await registrarCodigo(codigoLeido);

          },
          () => {}
        );

        botonIniciar.disabled = true;
        botonDetener.disabled = false;

        mostrarResultado(
          'Cámara activada. Coloca el código QR frente a la cámara.'
        );

      } catch (error) {

        console.error('Error activando cámara:', error);

        lector = null;

        botonIniciar.disabled = false;
        botonDetener.disabled = true;

        mostrarResultado(
          'No se pudo activar la cámara. Verifica los permisos del navegador y que estés usando HTTPS. También puedes introducir el código manualmente.',
          false
        );
      }
    });

    botonDetener.addEventListener('click', async () => {
      await detenerCamara();
      mostrarResultado('Cámara detenida.');
    });
  }

  // ==========================================
  // CERRAR SESIÓN
  // ==========================================

  async function cerrarSesion() {

    const { error } = await supabaseAdmin.auth.signOut();

    if (error) {
      alert('No se pudo cerrar sesión: ' + error.message);
      return;
    }

    mostrarLogin();
  }

  // ==========================================
  // ABRIR Y CERRAR PANEL
  // ==========================================

  async function abrirPanel() {

    panel.style.display = 'block';

    const { data, error } = await supabaseAdmin.auth.getSession();

    if (error) {
      mostrarLogin('No se pudo comprobar la sesión.', true);
      return;
    }

    if (data.session?.user) {
      await verificarAdministrador(data.session.user);
    } else {
      mostrarLogin();
    }
  }

  function cerrarPanel() {

    panel.style.display = 'none';

    if (window.location.hash === '#admin') {
      window.location.hash = 'inicio';
    }
  }

  panel.querySelector('#adminCerrarPanel').addEventListener(
    'click',
    cerrarPanel
  );

  window.addEventListener('hashchange', () => {

    if (window.location.hash === '#admin') {
      abrirPanel();
    } else {
      panel.style.display = 'none';
    }

  });

  if (window.location.hash === '#admin') {
    abrirPanel();
  }
}

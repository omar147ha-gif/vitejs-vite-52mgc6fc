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
      .admin-campo select,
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
      .admin-campo select:focus,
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

      .admin-boton-recuperar {
        background: #18583b;
        color: white;
      }

      .admin-boton-eliminar {
        background: #762b2b;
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

      .admin-modal-fondo {
        position: fixed;
        inset: 0;
        z-index: 100001;
        background: rgba(0,0,0,.85);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: 25px 12px;
        overflow-y: auto;
      }

      .admin-modal {
        width: 100%;
        max-width: 650px;
        background: #111b2b;
        border: 1px solid #c9a449;
        border-radius: 10px;
        padding: 22px;
        margin: auto;
      }

      .admin-modal h2 {
        color: #e4c36b;
        font-family: Cinzel, serif;
        margin-bottom: 8px;
      }

      .admin-modal-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0 14px;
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

        .admin-controles,
        .admin-modal-grid {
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

      const tarjeta = crearElemento('div', mensaje, 'admin-tarjeta admin-vacio');

      contenedor.appendChild(tarjeta);
    }

    async function obtenerFoto(ruta) {
      if (!ruta) return null;

      const { data, error } = await supabaseAdmin.storage
        .from('fotos-integrantes')
        .createSignedUrl(ruta, 3600);

      if (error) {
        console.error('Error obteniendo fotografía:', error);
        return null;
      }

      return data?.signedUrl || null;
    }

    function obtenerExtensionFoto(archivo) {
      const extension = archivo.name.split('.').pop().toLowerCase();

      if (['jpg', 'jpeg', 'png', 'webp'].includes(extension)) {
        return extension === 'jpeg' ? 'jpg' : extension;
      }

      if (archivo.type === 'image/jpeg') return 'jpg';
      if (archivo.type === 'image/png') return 'png';
      if (archivo.type === 'image/webp') return 'webp';

      throw new Error('Formato no permitido. Usa JPG, PNG o WEBP.');
    }

    // ==========================================
    // NORMALIZAR ESTADOS
    // ==========================================

    function normalizarEstado(estado) {
      const valor = String(estado || '')
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      if (['pending', 'pendiente'].includes(valor)) {
        return 'pending';
      }

      if (['approved', 'aprobado', 'aprobada'].includes(valor)) {
        return 'approved';
      }

      if (['rejected', 'rechazado', 'rechazada'].includes(valor)) {
        return 'rejected';
      }

      return valor;
    }

    function normalizarEstadoIntegrante(estado) {
      const valor = String(estado || '')
        .trim()
        .toLowerCase();

      if (['activo', 'licencia', 'inactivo'].includes(valor)) {
        return valor;
      }

      return 'sin estado';
    }

    function textoEstadoIntegrante(estado) {
      const valor = normalizarEstadoIntegrante(estado);

      if (valor === 'activo') return 'ACTIVO';
      if (valor === 'licencia') return 'CON LICENCIA';
      if (valor === 'inactivo') return 'INACTIVO';

      return 'SIN ESTADO';
    }

    function claseEstadoIntegrante(estado) {
      const valor = normalizarEstadoIntegrante(estado);

      if (valor === 'activo') return 'admin-etiqueta-verde';
      if (valor === 'licencia') return 'admin-etiqueta-azul';
      if (valor === 'inactivo') return 'admin-etiqueta-roja';

      return '';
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

      panel
        .querySelector('#formularioAdmin')
        .addEventListener('submit', iniciarSesion);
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
        const { data, error } = await supabaseAdmin.auth.signInWithPassword({
          email: correo,
          password,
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
        const { data, error } = await supabaseAdmin.rpc('es_administrador');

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

      contenido.querySelector('#correoSesion').textContent = usuario.email || '';

      contenido.querySelectorAll('[data-modulo]').forEach((boton) => {
        boton.addEventListener('click', () => {
          contenido.querySelectorAll('[data-modulo]').forEach((item) => {
            item.classList.remove('activo');
          });

          boton.classList.add('activo');

          mostrarModulo(boton.dataset.modulo);
        });
      });

      contenido
        .querySelector('#adminSalir')
        .addEventListener('click', cerrarSesion);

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
            Las solicitudes rechazadas pueden editarse, recuperarse o eliminarse.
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

      zona
        .querySelector('#adminActualizarInscripciones')
        .addEventListener('click', () => cargarInscripciones(zona));

      const lista = zona.querySelector('#listaInscripciones');

      mostrarCargando(lista, 'Cargando solicitudes...');

      try {
        const { data, error } = await supabaseAdmin
          .from('inscripciones')
          .select('*')
          .order('fecha_solicitud', { ascending: false });

        if (error) throw error;

        const registros = data || [];

        const pendientes = registros.filter(
          (item) => normalizarEstado(item.estado) === 'pending'
        );

        const aprobados = registros.filter(
          (item) => normalizarEstado(item.estado) === 'approved'
        );

        const rechazados = registros.filter(
          (item) => normalizarEstado(item.estado) === 'rejected'
        );

        zona.querySelector('#totalPendientes').textContent = pendientes.length;

        zona.querySelector('#totalAprobados').textContent = aprobados.length;

        zona.querySelector('#totalRechazados').textContent = rechazados.length;

        lista.innerHTML = '';

        if (registros.length === 0) {
          mostrarCargando(lista, 'Todavía no hay inscripciones registradas.');
          return;
        }

        for (const registro of registros) {
          const estadoRegistro = normalizarEstado(registro.estado);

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
            `${registro.nombres || ''} ${registro.apellidos || ''}`.trim() ||
              'Integrante sin nombre'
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
            ['Fecha de solicitud', registro.fecha_solicitud],
          ];

          campos.forEach(([etiqueta, valor]) => {
            agregarCampo(datos, etiqueta, valor);
          });

          let textoEstado = registro.estado || 'SIN ESTADO';

          if (estadoRegistro === 'pending') textoEstado = 'PENDIENTE';
          if (estadoRegistro === 'approved') textoEstado = 'APROBADO';
          if (estadoRegistro === 'rejected') textoEstado = 'RECHAZADO';

          const estado = crearElemento('span', textoEstado, 'admin-estado');

          if (estadoRegistro === 'approved') {
            estado.classList.add('admin-etiqueta-verde');
          }

          if (estadoRegistro === 'rejected') {
            estado.classList.add('admin-etiqueta-roja');
          }

          if (estadoRegistro === 'pending') {
            estado.classList.add('admin-etiqueta-azul');
          }

          datos.appendChild(estado);

          const acciones = document.createElement('div');
          acciones.className = 'admin-acciones';

          // ACCIONES PARA SOLICITUDES PENDIENTES

          if (estadoRegistro === 'pending') {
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
              cambiarEstado(registro, 'approved', aprobar, rechazar, zona);
            });

            rechazar.addEventListener('click', () => {
              cambiarEstado(registro, 'rejected', aprobar, rechazar, zona);
            });

            acciones.appendChild(aprobar);
            acciones.appendChild(rechazar);
          }

          // ACCIONES PARA SOLICITUDES RECHAZADAS

          if (estadoRegistro === 'rejected') {
            const editar = crearElemento(
              'button',
              'EDITAR DATOS',
              'admin-boton admin-boton-secundario'
            );

            const cambiarFoto = crearElemento(
              'button',
              'CAMBIAR FOTO',
              'admin-boton admin-boton-secundario'
            );

            const recuperar = crearElemento(
              'button',
              'RECUPERAR',
              'admin-boton admin-boton-recuperar'
            );

            const eliminar = crearElemento(
              'button',
              'ELIMINAR',
              'admin-boton admin-boton-eliminar'
            );

            editar.addEventListener('click', () => {
              abrirEditorInscripcion(registro, zona);
            });

            cambiarFoto.addEventListener('click', () => {
              cambiarFotografiaInscripcion(registro, zona);
            });

            recuperar.addEventListener('click', () => {
              recuperarInscripcion(registro, recuperar, zona);
            });

            eliminar.addEventListener('click', () => {
              eliminarInscripcion(registro, eliminar, zona);
            });

            acciones.appendChild(editar);
            acciones.appendChild(cambiarFoto);
            acciones.appendChild(recuperar);
            acciones.appendChild(eliminar);
          }

          if (acciones.children.length > 0) {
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
    // EDITAR DATOS DE UNA SOLICITUD RECHAZADA
    // ==========================================

    function abrirEditorInscripcion(registro, zona) {
      if (normalizarEstado(registro.estado) !== 'rejected') {
        alert('Solo se pueden editar solicitudes rechazadas desde esta opción.');
        return;
      }

      const fondo = document.createElement('div');
      fondo.className = 'admin-modal-fondo';

      fondo.innerHTML = `
        <div class="admin-modal">

          <h2>EDITAR SOLICITUD RECHAZADA</h2>

          <p class="admin-ayuda">
            Modifica los datos que necesites corregir.
            La fecha de solicitud original se conservará.
          </p>

          <form id="formEditarInscripcion">

            <div class="admin-modal-grid">

              <div class="admin-campo">
                <label>Nombres</label>
                <input name="nombres" required maxlength="150">
              </div>

              <div class="admin-campo">
                <label>Apellidos</label>
                <input name="apellidos" required maxlength="150">
              </div>

              <div class="admin-campo">
                <label>DNI</label>
                <input name="dni" required maxlength="8" inputmode="numeric">
              </div>

              <div class="admin-campo">
                <label>Fecha de nacimiento</label>
                <input name="fecha_nacimiento" type="date" required>
              </div>

              <div class="admin-campo">
                <label>Celular</label>
                <input name="celular" required>
              </div>

              <div class="admin-campo">
                <label>Correo electrónico</label>
                <input name="correo" type="email">
              </div>

              <div class="admin-campo">
                <label>Dirección</label>
                <input name="direccion">
              </div>

              <div class="admin-campo">
                <label>Bloque</label>
                <input name="bloque" required>
              </div>

              <div class="admin-campo">
                <label>Nombre del apoderado</label>
                <input name="nombre_apoderado">
              </div>

              <div class="admin-campo">
                <label>DNI del apoderado</label>
                <input name="dni_apoderado" maxlength="8" inputmode="numeric">
              </div>

              <div class="admin-campo">
                <label>Parentesco</label>
                <input name="parentesco_apoderado">
              </div>

              <div class="admin-campo">
                <label>Celular del apoderado</label>
                <input name="celular_apoderado">
              </div>

            </div>

            <div class="admin-ayuda" style="margin-bottom:15px;">
              Si no corresponde algún dato del apoderado, puedes dejarlo vacío.
            </div>

            <div class="admin-acciones">

              <button
                type="submit"
                class="admin-boton admin-boton-principal"
                id="guardarEdicionInscripcion"
              >
                GUARDAR CAMBIOS
              </button>

              <button
                type="button"
                class="admin-boton admin-boton-secundario"
                id="cancelarEdicionInscripcion"
              >
                CANCELAR
              </button>

            </div>

          </form>

        </div>
      `;

      panel.appendChild(fondo);

      const formulario = fondo.querySelector('#formEditarInscripcion');

      const valores = {
        nombres: registro.nombres || '',
        apellidos: registro.apellidos || '',
        dni: registro.dni || '',
        fecha_nacimiento: registro.fecha_nacimiento || '',
        celular: registro.celular || '',
        correo: registro.correo || '',
        direccion: registro.direccion || '',
        bloque: registro.bloque || '',
        nombre_apoderado: registro.nombre_apoderado || '',
        dni_apoderado: registro.dni_apoderado || '',
        parentesco_apoderado: registro.parentesco_apoderado || '',
        celular_apoderado: registro.celular_apoderado || '',
      };

      Object.entries(valores).forEach(([campo, valor]) => {
        formulario.elements[campo].value = valor;
      });

      fondo
        .querySelector('#cancelarEdicionInscripcion')
        .addEventListener('click', () => fondo.remove());

      formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault();

        const boton = fondo.querySelector('#guardarEdicionInscripcion');
        boton.disabled = true;
        boton.textContent = 'GUARDANDO...';

        const nuevosDatos = {
          nombres: formulario.elements.nombres.value.trim(),
          apellidos: formulario.elements.apellidos.value.trim(),
          dni: formulario.elements.dni.value.trim(),
          fecha_nacimiento: formulario.elements.fecha_nacimiento.value,
          celular: formulario.elements.celular.value.trim(),
          correo: formulario.elements.correo.value.trim() || null,
          direccion: formulario.elements.direccion.value.trim() || null,
          bloque: formulario.elements.bloque.value.trim(),
          nombre_apoderado:
            formulario.elements.nombre_apoderado.value.trim() || null,
          dni_apoderado: formulario.elements.dni_apoderado.value.trim() || null,
          parentesco_apoderado:
            formulario.elements.parentesco_apoderado.value.trim() || null,
          celular_apoderado:
            formulario.elements.celular_apoderado.value.trim() || null,
        };

        try {
          if (normalizarEstado(registro.estado) !== 'rejected') {
            throw new Error(
              'Esta solicitud ya no está rechazada. Actualiza la lista e inténtalo nuevamente.'
            );
          }

          if (!/^\d{8}$/.test(nuevosDatos.dni)) {
            throw new Error('El DNI debe tener exactamente 8 números.');
          }

          if (
            nuevosDatos.dni_apoderado &&
            !/^\d{8}$/.test(nuevosDatos.dni_apoderado)
          ) {
            throw new Error('El DNI del apoderado debe tener 8 números.');
          }

          if (nuevosDatos.dni !== String(registro.dni).trim()) {
            const { data: estadoDni, error: errorDni } = await supabaseAdmin.rpc(
              'verificar_dni_inscripcion',
              { p_dni: nuevosDatos.dni }
            );

            if (errorDni) throw errorDni;

            if (estadoDni !== 'disponible') {
              throw new Error(
                'Ese DNI ya está registrado en otra solicitud o pertenece a un integrante.'
              );
            }
          }

          const { data, error } = await supabaseAdmin
            .from('inscripciones')
            .update(nuevosDatos)
            .eq('id', registro.id)
            .eq('estado', registro.estado)
            .select('id');

          if (error) {
            if (error.code === '23505') {
              throw new Error('Ese DNI ya se encuentra registrado.');
            }
            throw error;
          }

          if (!data || data.length === 0) {
            throw new Error(
              'No se actualizaron los datos. Comprueba que la solicitud siga rechazada.'
            );
          }

          alert('Los datos de la solicitud se actualizaron correctamente.');

          fondo.remove();
          await cargarInscripciones(zona);
        } catch (error) {
          console.error('Error editando solicitud:', error);

          alert(
            'No se pudieron guardar los cambios:\n\n' +
              (error.message || 'Error desconocido')
          );

          boton.disabled = false;
          boton.textContent = 'GUARDAR CAMBIOS';
        }
      });
    }

    // ==========================================
    // CAMBIAR FOTOGRAFÍA DE SOLICITUD RECHAZADA
    // ==========================================

    async function cambiarFotografiaInscripcion(registro, zona) {
      if (normalizarEstado(registro.estado) !== 'rejected') {
        alert('Solo puedes cambiar la foto de solicitudes rechazadas.');
        return;
      }

      const selector = document.createElement('input');
      selector.type = 'file';
      selector.accept = 'image/jpeg,image/png,image/webp';

      selector.addEventListener('change', async () => {
        const archivo = selector.files?.[0];

        if (!archivo) return;

        if (archivo.size > 5 * 1024 * 1024) {
          alert('La fotografía no debe superar los 5 MB.');
          return;
        }

        let nuevaRuta = null;

        try {
          if (normalizarEstado(registro.estado) !== 'rejected') {
            throw new Error('La solicitud ya no está rechazada.');
          }

          const extension = obtenerExtensionFoto(archivo);
          const dni = String(registro.dni || 'sin-dni').trim();

          nuevaRuta = `${dni}/${Date.now()}-${crypto.randomUUID()}.${extension}`;

          const { error: errorSubida } = await supabaseAdmin.storage
            .from('fotos-integrantes')
            .upload(nuevaRuta, archivo, {
              cacheControl: '3600',
              upsert: false,
              contentType: archivo.type,
            });

          if (errorSubida) throw errorSubida;

          const { data, error } = await supabaseAdmin
            .from('inscripciones')
            .update({ fotografia: nuevaRuta })
            .eq('id', registro.id)
            .eq('estado', registro.estado)
            .select('id');

          if (error) throw error;

          if (!data || data.length === 0) {
            throw new Error('No se actualizó la solicitud. Comprueba su estado.');
          }

          // Eliminar la fotografía anterior después de guardar la nueva.

          if (registro.fotografia) {
            const { error: errorEliminarAnterior } = await supabaseAdmin.storage
              .from('fotos-integrantes')
              .remove([registro.fotografia]);

            if (errorEliminarAnterior) {
              console.warn(
                'La nueva foto se guardó, pero no se pudo eliminar la anterior:',
                errorEliminarAnterior
              );

              alert(
                'La nueva fotografía se guardó correctamente, pero la anterior no pudo eliminarse del almacenamiento.'
              );

              await cargarInscripciones(zona);
              return;
            }
          }

          alert('Fotografía actualizada correctamente.');

          await cargarInscripciones(zona);
        } catch (error) {
          console.error('Error cambiando fotografía:', error);

          if (nuevaRuta) {
            await supabaseAdmin.storage
              .from('fotos-integrantes')
              .remove([nuevaRuta]);
          }

          alert(
            'No se pudo cambiar la fotografía:\n\n' +
              (error.message || 'Error desconocido')
          );
        }
      });

      selector.click();
    }

    // ==========================================
    // RECUPERAR SOLICITUD RECHAZADA
    // ==========================================

    async function recuperarInscripcion(registro, boton, zona) {
      if (normalizarEstado(registro.estado) !== 'rejected') {
        alert('Solo se pueden recuperar solicitudes rechazadas.');
        return;
      }

      const nombre = `${registro.nombres || ''} ${
        registro.apellidos || ''
      }`.trim();

      const confirmar = confirm(
        `¿Deseas recuperar la solicitud de ${nombre}?\n\nLa solicitud volverá a estar PENDIENTE y podrás aprobarla o rechazarla nuevamente.`
      );

      if (!confirmar) return;

      boton.disabled = true;
      boton.textContent = 'RECUPERANDO...';

      try {
        const { data, error } = await supabaseAdmin
          .from('inscripciones')
          .update({ estado: 'pending' })
          .eq('id', registro.id)
          .eq('estado', registro.estado)
          .select('id');

        if (error) throw error;

        if (!data || data.length === 0) {
          throw new Error(
            'No se pudo recuperar. La solicitud ya no figura como rechazada.'
          );
        }

        alert(
          'Solicitud recuperada correctamente. Ahora aparece como pendiente.'
        );

        await cargarInscripciones(zona);
      } catch (error) {
        console.error('Error recuperando solicitud:', error);

        alert(
          'No se pudo recuperar la solicitud:\n\n' +
            (error.message || 'Error desconocido')
        );

        boton.disabled = false;
        boton.textContent = 'RECUPERAR';
      }
    }

    // ==========================================
    // ELIMINAR SOLICITUD RECHAZADA
    // ==========================================

    async function eliminarInscripcion(registro, boton, zona) {
      if (normalizarEstado(registro.estado) !== 'rejected') {
        alert('Solo se pueden eliminar solicitudes rechazadas.');
        return;
      }

      const nombre = `${registro.nombres || ''} ${
        registro.apellidos || ''
      }`.trim();

      const confirmar = confirm(
        `¿Estás seguro de eliminar definitivamente la solicitud de ${nombre}?\n\nTambién se intentará eliminar su fotografía del almacenamiento.\n\nEsta acción no se puede deshacer.`
      );

      if (!confirmar) return;

      boton.disabled = true;
      boton.textContent = 'ELIMINANDO...';

      try {
        const { data, error } = await supabaseAdmin
          .from('inscripciones')
          .delete()
          .eq('id', registro.id)
          .eq('estado', registro.estado)
          .select('id');

        if (error) throw error;

        if (!data || data.length === 0) {
          throw new Error(
            'No se eliminó la solicitud. Comprueba que siga rechazada.'
          );
        }

        let avisoFoto = '';

        if (registro.fotografia) {
          const { error: errorFoto } = await supabaseAdmin.storage
            .from('fotos-integrantes')
            .remove([registro.fotografia]);

          if (errorFoto) {
            console.error('No se pudo eliminar la fotografía:', errorFoto);

            avisoFoto =
              '\n\nLa solicitud se eliminó, pero no se pudo eliminar su fotografía del almacenamiento.';
          }
        }

        alert('Solicitud eliminada correctamente.' + avisoFoto);

        await cargarInscripciones(zona);
      } catch (error) {
        console.error('Error eliminando solicitud:', error);

        alert(
          'No se pudo eliminar la solicitud:\n\n' +
            (error.message || 'Error desconocido')
        );

        boton.disabled = false;
        boton.textContent = 'ELIMINAR';
      }
    }

    // ==========================================
    // APROBAR O RECHAZAR INSCRIPCIONES
    // ==========================================

    async function cambiarEstado(
      registro,
      nuevoEstado,
      botonAprobar,
      botonRechazar,
      zona
    ) {
      if (normalizarEstado(registro.estado) !== 'pending') {
        alert('Esta solicitud ya no está pendiente. Actualiza la lista.');
        return;
      }

      const nombre = `${registro.nombres || ''} ${
        registro.apellidos || ''
      }`.trim();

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
          const { data, error } = await supabaseAdmin.rpc('aprobar_inscripcion', {
            p_inscripcion_id: registro.id,
          });

          if (error) throw error;

          if (!data || data.correcto !== true) {
            throw new Error('La aprobación no pudo completarse.');
          }

          alert(
            `¡Integrante aprobado correctamente!\n\nCódigo: ${
              data.codigo_integrante || 'Generado'
            }\n\nSu carnet QR ya fue creado.`
          );

          await cargarInscripciones(zona);

          return;
        }

        const { data, error } = await supabaseAdmin
          .from('inscripciones')
          .update({ estado: 'rejected' })
          .eq('id', registro.id)
          .eq('estado', registro.estado)
          .select('id');

        if (error) throw error;

        if (!data || data.length === 0) {
          throw new Error('No se pudo rechazar la solicitud.');
        }

        alert('Solicitud rechazada correctamente.');

        await cargarInscripciones(zona);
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
            Consulta los integrantes registrados y cambia su estado
            directamente desde cada tarjeta.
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
              <option value="licencia">Con licencia</option>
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

      zona
        .querySelector('#adminActualizarIntegrantes')
        .addEventListener('click', () => cargarIntegrantes(zona));

      mostrarCargando(lista, 'Consultando padrón de integrantes...');

      try {
        const { data, error } = await supabaseAdmin.rpc(
          'listar_integrantes_admin'
        );

        if (error) throw error;

        integrantesActuales = data || [];

        // ==========================================
        // CAMBIAR ESTADO DE UN INTEGRANTE
        // ==========================================

        async function actualizarEstadoIntegrante(
          integrante,
          nuevoEstado,
          boton
        ) {
          const nombre = integrante.nombre_completo || 'este integrante';

          const estadoTexto = textoEstadoIntegrante(nuevoEstado);

          const confirmar = confirm(
            `¿Confirmas cambiar el estado de ${nombre} a ${estadoTexto}?\n\n` +
              (nuevoEstado === 'activo'
                ? 'El integrante quedará habilitado para registrar asistencia mediante QR.'
                : 'El integrante conservará su carnet, pero no podrá registrar asistencia mediante QR.')
          );

          if (!confirmar) return;

          boton.disabled = true;
          boton.textContent = 'GUARDANDO...';

          try {
            const { data, error } = await supabaseAdmin.rpc(
              'actualizar_estado_integrante',
              {
                p_integrante_id: integrante.id,
                p_estado: nuevoEstado,
              }
            );

            if (error) throw error;

            if (!data || data.correcto !== true) {
              throw new Error(
                data?.mensaje || 'No se pudo actualizar el estado.'
              );
            }

            alert(
              `Estado actualizado correctamente.\n\nIntegrante: ${
                data.nombre_completo || nombre
              }\nNuevo estado: ${textoEstadoIntegrante(data.estado)}`
            );

            await cargarIntegrantes(zona);
          } catch (error) {
            console.error('Error actualizando estado:', error);

            alert(
              'No se pudo actualizar el estado:\n\n' +
                (error.message || 'Error desconocido')
            );

            boton.disabled = false;
            boton.textContent = 'GUARDAR ESTADO';
          }
        }

        // ==========================================
        // DIBUJAR PADRÓN
        // ==========================================

        async function dibujarIntegrantes() {
          const texto = buscador.value.trim().toLowerCase();
          const tipo = filtro.value;

          const filtrados = integrantesActuales.filter((item) => {
            const estadoIntegrante = normalizarEstadoIntegrante(item.estado);

            const coincideTexto = [
              item.nombre_completo,
              item.dni,
              item.codigo_integrante,
            ].some((valor) =>
              String(valor || '')
                .toLowerCase()
                .includes(texto)
            );

            if (!coincideTexto) return false;

            if (tipo === 'general' && item.pertenece_general !== true)
              return false;
            if (tipo === 'desafio' && item.pertenece_desafio !== true)
              return false;
            if (tipo === 'apoderado' && item.tiene_apoderado !== true)
              return false;
            if (tipo === 'sin-apoderado' && item.tiene_apoderado === true)
              return false;
            if (tipo === 'activo' && estadoIntegrante !== 'activo') return false;
            if (tipo === 'licencia' && estadoIntegrante !== 'licencia')
              return false;
            if (tipo === 'inactivo' && estadoIntegrante !== 'inactivo')
              return false;

            return true;
          });

          lista.innerHTML = '';

          zona.querySelector(
            '#contadorIntegrantes'
          ).textContent = `Mostrando ${filtrados.length} de ${integrantesActuales.length} integrantes.`;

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

            const estadoActual = normalizarEstadoIntegrante(integrante.estado);

            // INDICADOR DE ESTADO

            datos.appendChild(
              crearElemento(
                'span',
                textoEstadoIntegrante(estadoActual),
                `admin-estado ${claseEstadoIntegrante(estadoActual)}`
              )
            );

            // PERTENENCIAS

            const pertenencias = document.createElement('div');
            pertenencias.className = 'admin-acciones';

            if (integrante.pertenece_general === true) {
              pertenencias.appendChild(
                crearElemento(
                  'span',
                  'GENERAL',
                  'admin-estado admin-etiqueta-verde'
                )
              );
            }

            if (integrante.pertenece_desafio === true) {
              pertenencias.appendChild(
                crearElemento(
                  'span',
                  'DESAFÍO',
                  'admin-estado admin-etiqueta-azul'
                )
              );
            }

            if (
              integrante.pertenece_general !== true &&
              integrante.pertenece_desafio !== true
            ) {
              pertenencias.appendChild(
                crearElemento('span', 'Pertenencia no confirmada', 'admin-estado')
              );
            }

            datos.appendChild(pertenencias);

            // APODERADO

            if (integrante.tiene_apoderado === true) {
              datos.appendChild(
                crearElemento(
                  'span',
                  'CON APODERADO REGISTRADO',
                  'admin-estado admin-etiqueta-azul'
                )
              );
            }

            // ==========================================
            // SELECTOR PARA CAMBIAR ESTADO
            // ==========================================

            const controlesEstado = document.createElement('div');
            controlesEstado.className = 'admin-acciones';

            const selectorEstado = document.createElement('select');
            selectorEstado.className = 'admin-filtro';
            selectorEstado.style.maxWidth = '220px';

            selectorEstado.innerHTML = `
              <option value="activo">ACTIVO</option>
              <option value="licencia">CON LICENCIA</option>
              <option value="inactivo">INACTIVO</option>
            `;

            selectorEstado.value = ['activo', 'licencia', 'inactivo'].includes(
              estadoActual
            )
              ? estadoActual
              : 'activo';

            const botonGuardarEstado = crearElemento(
              'button',
              'GUARDAR ESTADO',
              'admin-boton admin-boton-principal'
            );

            botonGuardarEstado.addEventListener('click', () => {
              const nuevoEstado = selectorEstado.value;

              if (nuevoEstado === estadoActual) {
                alert('El integrante ya tiene ese estado.');
                return;
              }

              actualizarEstadoIntegrante(
                integrante,
                nuevoEstado,
                botonGuardarEstado
              );
            });

            controlesEstado.appendChild(selectorEstado);
            controlesEstado.appendChild(botonGuardarEstado);

            datos.appendChild(controlesEstado);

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
            Consulta los carnets generados. Aquí se muestran por separado
            el estado de emisión del carnet y el estado actual del integrante.
            Los códigos QR no se modifican al cambiar el estado del integrante.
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
              <option value="activo">Carnet activo</option>
              <option value="inactivo">Carnet inactivo</option>
            </select>

            <select class="admin-filtro" id="filtroEstadoIntegranteCarnet">
              <option value="todos">Todos los estados de integrante</option>
              <option value="activo">Integrantes activos</option>
              <option value="licencia">Integrantes con licencia</option>
              <option value="inactivo">Integrantes inactivos</option>
            </select>
          </div>

          <p class="admin-ayuda" id="contadorCarnets"></p>
        </div>

        <div id="listaCarnets"></div>
      `;

      const lista = zona.querySelector('#listaCarnets');
      const buscador = zona.querySelector('#buscarCarnet');
      const filtro = zona.querySelector('#filtroCarnet');
      const filtroEstadoIntegrante = zona.querySelector(
        '#filtroEstadoIntegranteCarnet'
      );

      zona
        .querySelector('#adminActualizarCarnets')
        .addEventListener('click', () => cargarCarnets(zona));

      mostrarCargando(lista, 'Consultando carnets...');

      try {
        const [respuestaCarnets, respuestaIntegrantes] = await Promise.all([
          supabaseAdmin.rpc('listar_carnets_admin'),
          supabaseAdmin.rpc('listar_integrantes_admin'),
        ]);

        if (respuestaCarnets.error) throw respuestaCarnets.error;
        if (respuestaIntegrantes.error) throw respuestaIntegrantes.error;

        carnetsActuales = respuestaCarnets.data || [];
        const integrantes = respuestaIntegrantes.data || [];

        const integrantesPorId = new Map(
          integrantes.map((item) => [item.id, item])
        );

        function dibujarCarnets() {
          const texto = buscador.value.trim().toLowerCase();
          const tipoCarnet = filtro.value;
          const tipoIntegrante = filtroEstadoIntegrante.value;

          const filtrados = carnetsActuales.filter((carnet) => {
            const integrante = integrantesPorId.get(carnet.integrante_id);

            const nombre = integrante?.nombre_completo || '';
            const codigo = integrante?.codigo_integrante || '';
            const dni = integrante?.dni || '';

            const coincideTexto =
              nombre.toLowerCase().includes(texto) ||
              codigo.toLowerCase().includes(texto) ||
              dni.toLowerCase().includes(texto);

            if (!coincideTexto) return false;

            // FILTRO DEL ESTADO DEL CARNET

            const estadoCarnet = String(carnet.estado || '')
              .trim()
              .toLowerCase();

            if (tipoCarnet === 'activo' && estadoCarnet !== 'activo') {
              return false;
            }

            if (tipoCarnet === 'inactivo' && estadoCarnet === 'activo') {
              return false;
            }

            // FILTRO DEL ESTADO DEL INTEGRANTE

            const estadoIntegrante = normalizarEstadoIntegrante(
              integrante?.estado
            );

            if (
              tipoIntegrante !== 'todos' &&
              estadoIntegrante !== tipoIntegrante
            ) {
              return false;
            }

            return true;
          });

          lista.innerHTML = '';

          zona.querySelector(
            '#contadorCarnets'
          ).textContent = `Mostrando ${filtrados.length} de ${carnetsActuales.length} carnets.`;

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

            agregarCampo(
              tarjeta,
              'Código de integrante',
              integrante?.codigo_integrante
            );

            agregarCampo(tarjeta, 'DNI', integrante?.dni);
            agregarCampo(tarjeta, 'Fecha de emisión', carnet.fecha_emision);

            // ESTADO DE EMISIÓN DEL CARNET

            const estadoCarnet = String(carnet.estado || '')
              .trim()
              .toLowerCase();

            tarjeta.appendChild(
              crearElemento(
                'span',
                estadoCarnet === 'activo'
                  ? 'CARNET ACTIVO'
                  : `CARNET ${String(
                      carnet.estado || 'SIN ESTADO'
                    ).toUpperCase()}`,
                `admin-estado ${
                  estadoCarnet === 'activo'
                    ? 'admin-etiqueta-verde'
                    : 'admin-etiqueta-roja'
                }`
              )
            );

            // ESTADO DEL INTEGRANTE

            const estadoIntegrante = normalizarEstadoIntegrante(
              integrante?.estado
            );

            tarjeta.appendChild(
              crearElemento(
                'span',
                `INTEGRANTE: ${textoEstadoIntegrante(estadoIntegrante)}`,
                `admin-estado ${claseEstadoIntegrante(estadoIntegrante)}`
              )
            );

            // AVISOS INFORMATIVOS

            if (estadoIntegrante === 'licencia') {
              tarjeta.appendChild(
                crearElemento(
                  'p',
                  'Este integrante tiene licencia. Su carnet se conserva, pero no está habilitado para registrar asistencia.',
                  'admin-ayuda'
                )
              );
            }

            if (estadoIntegrante === 'inactivo') {
              tarjeta.appendChild(
                crearElemento(
                  'p',
                  'Este integrante se encuentra inactivo. Su carnet se conserva, pero no está habilitado para registrar asistencia.',
                  'admin-ayuda'
                )
              );
            }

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
        filtroEstadoIntegrante.addEventListener('change', dibujarCarnets);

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
            Los integrantes con licencia o inactivos no podrán registrar asistencia.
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
              p_codigo_qr: codigo,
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
              ? `CON APODERADO REGISTRADO: ${
                  data.nombre_apoderado || 'Registrado'
                } (${data.parentesco_apoderado || 'Parentesco no indicado'})`
              : '',
          ]
            .filter(Boolean)
            .join('\n');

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

      campoManual.addEventListener('keydown', (evento) => {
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
              qrbox: { width: 250, height: 250 },
            },
            async (codigoLeido) => {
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

    panel
      .querySelector('#adminCerrarPanel')
      .addEventListener('click', cerrarPanel);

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

if (window.tailwind) {
  window.tailwind.config = { darkMode: 'class' };
}

const state = {
  referenceDate: '2026-11-24',
  users: [
    { id: 'U1', name: 'Ana Torres', email: 'ana@example.com', plan: 'Profesional', joined: '2026-01-15', status: 'Activo' },
    { id: 'U2', name: 'Bruno Pérez', email: 'bruno@example.com', plan: 'Básico', joined: '2026-03-10', status: 'Activo' },
    { id: 'U3', name: 'Carla Ruiz', email: 'carla@example.com', plan: 'Profesional', joined: '2026-04-22', status: 'Activo' },
    { id: 'U4', name: 'Diego Martín', email: 'diego@example.com', plan: 'Básico', joined: '2026-06-08', status: 'Inactivo' },
    { id: 'U5', name: 'Elena Vidal', email: 'elena@example.com', plan: 'Profesional', joined: '2026-09-17', status: 'Activo' }
  ],
  skills: [
    { id: 'S1', name: 'Análisis de datos', description: 'Analiza datos y resume los resultados.', price: 100 },
    { id: 'S2', name: 'Redacción', description: 'Redacta contenido a partir de instrucciones.', price: 60 },
    { id: 'S3', name: 'Atención al cliente', description: 'Responde consultas de clientes.', price: 80 },
    { id: 'S4', name: 'Clasificación', description: 'Clasifica solicitudes según su contenido.', price: 40 }
  ],
  agents: [
    { id: 'A1', name: 'Analista', ownerId: 'U1', ownerName: 'Ana Torres', status: 'Activo', skillIds: ['S1', 'S2'], prompt: 'Analiza los datos proporcionados y redacta un resumen claro.' },
    { id: 'A2', name: 'Asistente de soporte', ownerId: 'U2', ownerName: 'Bruno Pérez', status: 'Fallando', skillIds: ['S3', 'S4'], prompt: 'Atiende consultas y clasifica las solicitudes recibidas.' },
    { id: 'A3', name: 'Consultor', ownerId: 'U3', ownerName: 'Carla Ruiz', status: 'Activo', skillIds: ['S1', 'S3'], prompt: 'Analiza la información y responde las consultas del cliente.' },
    { id: 'A4', name: 'Clasificador', ownerId: 'U4', ownerName: 'Diego Martín', status: 'Fallando', skillIds: ['S4'], prompt: 'Clasifica cada solicitud según su contenido.' }
  ],
  contracts: [
    { id: 'C1', clientId: 'U2', clientName: 'Bruno Pérez', agentId: 'A1', agentName: 'Analista', skills: [{ id: 'S1', name: 'Análisis de datos', price: 100 }, { id: 'S2', name: 'Redacción', price: 60 }], start: '2026-11-03', end: '2026-11-30', discountType: 'Descuento', discount: 10 },
    { id: 'C2', clientId: 'U3', clientName: 'Carla Ruiz', agentId: 'A2', agentName: 'Asistente de soporte', skills: [{ id: 'S3', name: 'Atención al cliente', price: 80 }, { id: 'S4', name: 'Clasificación', price: 40 }], start: '2026-11-05', end: '2026-11-30', discountType: 'Cupón', discount: 20 },
    { id: 'C3', clientId: 'U4', clientName: 'Diego Martín', agentId: 'A3', agentName: 'Consultor', skills: [{ id: 'S1', name: 'Análisis de datos', price: 100 }, { id: 'S3', name: 'Atención al cliente', price: 80 }], start: '2026-11-10', end: '2026-11-30', discountType: 'Ninguna', discount: 0 },
    { id: 'C4', clientId: 'U5', clientName: 'Elena Vidal', agentId: 'A4', agentName: 'Clasificador', skills: [{ id: 'S4', name: 'Clasificación', price: 40 }], start: '2026-11-12', end: '2026-11-18', discountType: 'Ninguna', discount: 0 }
  ],
  errors: [
    { id: 'E1', timestamp: '2026-11-18 09:15:00', agentId: 'A2', agentName: 'Asistente de soporte', type: 'Tiempo de espera', description: 'La solicitud de soporte agotó el tiempo disponible.', severity: 'Alta', status: 'Abierto', trace: 'Solicitud de soporte -> procesamiento -> TimeoutError: tiempo agotado' },
    { id: 'E2', timestamp: '2026-11-18 10:30:00', agentId: 'A4', agentName: 'Clasificador', type: 'Entrada inválida', description: 'La solicitud no contiene texto para clasificar.', severity: 'Media', status: 'Abierto', trace: 'Solicitud de clasificación -> validación -> ValueError: texto vacío' },
    { id: 'E3', timestamp: '2026-11-19 08:05:00', agentId: 'A1', agentName: 'Analista', type: 'Datos incompletos', description: 'Faltan datos para generar el resumen.', severity: 'Media', status: 'Resuelto', trace: 'Solicitud de análisis -> validación -> ValueError: datos incompletos' },
    { id: 'E4', timestamp: '2026-11-19 11:42:00', agentId: 'A2', agentName: 'Asistente de soporte', type: 'Procesamiento', description: 'No se pudo clasificar la consulta.', severity: 'Alta', status: 'Abierto', trace: 'Solicitud de soporte -> clasificación -> ProcessingError: clasificación fallida' },
    { id: 'E5', timestamp: '2026-11-20 14:10:00', agentId: 'A3', agentName: 'Consultor', type: 'Formato inválido', description: 'El contenido recibido tiene un formato no válido.', severity: 'Baja', status: 'Resuelto', trace: 'Solicitud de consulta -> lectura -> FormatError: formato no válido' },
    { id: 'E6', timestamp: '2026-11-21 16:25:00', agentId: 'A4', agentName: 'Clasificador', type: 'Procesamiento', description: 'No se pudo completar la clasificación.', severity: 'Alta', status: 'Abierto', trace: 'Solicitud de clasificación -> procesamiento -> ProcessingError: clasificación fallida' }
  ]
};

const navigation = document.querySelectorAll('[data-view]');
const sections = document.querySelectorAll('[data-section]');
const activeClasses = ['text-[#00174B]', 'bg-[#DBE1FF]', 'dark:text-[#DBE1FF]', 'dark:bg-[#1E3A8A]'];
const inactiveClasses = ['text-[#434655]', 'dark:text-[#C3C6D7]', 'hover:bg-[#EDEDF9]', 'dark:hover:bg-[#282A32]'];

function renderDashboard() {
  const month = state.referenceDate.slice(0, 7);
  const contracts = state.contracts.filter(contract => contract.start.startsWith(month));
  const revenue = contracts.reduce((sum, contract) => sum + contract.skills.reduce((subtotal, skill) => subtotal + skill.price, 0) - contract.discount, 0);
  const discounts = contracts.reduce((sum, contract) => sum + contract.discount, 0);
  document.getElementById('revenue').textContent = `${revenue} €`;
  document.getElementById('discounts').textContent = `${discounts} €`;
  document.getElementById('active-agents').textContent = state.agents.filter(agent => agent.status === 'Activo').length;
  document.getElementById('failing-agents').textContent = state.agents.filter(agent => agent.status === 'Fallando').length;
}

navigation.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const view = link.dataset.view;
    sections.forEach(section => { section.hidden = section.id !== view; });
    navigation.forEach(item => {
      const active = item === link;
      item.classList.toggle('font-semibold', active);
      activeClasses.forEach(className => item.classList.toggle(className, active));
      inactiveClasses.forEach(className => item.classList.toggle(className, !active));
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    document.getElementById('page-title').textContent = link.textContent.trim();
    document.getElementById('reference-month').classList.toggle('lg:inline', view === 'dashboard');
    if (view === 'dashboard') renderDashboard();
  });
});

document.getElementById('theme-toggle').addEventListener('click', event => {
  const dark = document.documentElement.classList.toggle('dark');
  event.currentTarget.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
  document.getElementById('theme-label').textContent = dark ? 'Modo claro' : 'Modo oscuro';
});

renderDashboard();
import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Users,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Search,
  Filter,
  Sliders,
  CheckCircle2,
  X,
  Lock,
  UserCheck,
  Copy,
  Check,
  AlertTriangle,
  MessageSquare,
  Award,
  HeartHandshake,
  Activity,
  FileText,
  Play,
  RotateCcw,
} from 'lucide-react';

// ============================================================================
// DEFINICIÓN DE TIPOS E INTERFACES ESTRICTAS (TypeScript strict: true)
// ============================================================================

export type DepartamentoNombre =
  | 'Atención al cliente'
  | 'Comercial B2B'
  | 'Marketing'
  | 'Operaciones y Logística'
  | 'Finanzas'
  | 'Gente y Cultura'
  | 'Ingeniería y P&D';

export type DepartamentoFiltro = 'TODOS' | DepartamentoNombre;

export type EscenarioRetencion = 'conservador' | 'base' | 'acelerado';

export type TabActiva = 'analytics' | 'simulador_sbi' | 'plan_gobernanza';

export type PerfilSBIID = 'PERFIL-01' | 'PERFIL-02' | 'PERFIL-03' | 'PERFIL-04';

export type NivelRiesgo =
  | 'Crítico Extremo'
  | 'Crítico Alto'
  | 'Moderado'
  | 'Controlado'
  | 'Referente Interno';

export interface DepartamentoMetricas {
  departamento: DepartamentoNombre;
  dotacionActiva: number;
  bajasUltimoAno: number;
  turnoverAnualPct: number;
  turnover90dPct: number;
  enpsActual: number;
  nivelRiesgo: NivelRiesgo;
  diagnosticoClave: string;
  notaAuditoria?: string;
}

export interface CausaSalida {
  id: string;
  causa: string;
  bajasCount: number;
  porcentaje: number;
  areasPrincipales: string;
  color: string;
}

export interface SentimientoCluster {
  name: string;
  porcentaje: number;
  color: string;
  detalle: string;
}

export interface ColaboradorRiesgo {
  idAnonimo: string;
  departamento: DepartamentoNombre;
  rol: string;
  antiguedadDias: number;
  modalidad: 'Híbrido 3x2' | 'Remoto' | 'Presencial CD';
  ausentismoDias: number;
  enpsIndividual: number;
  riesgoNivel: 'Alto' | 'Medio' | 'Bajo';
  senalTemprana: string;
  protocoloHRBP: string;
}

export interface TurnoRoleplaySBI {
  turno: number;
  liderEtiqueta: string;
  liderMensaje: string;
  colaboradorRespuesta: string;
}

export interface EvaluacionSBI {
  puntajeGlobal: string;
  nivelMaestria: string;
  criterios: { nombre: string; puntaje: string; detalle: string }[];
  fortalezas: string[];
  mejorasPrompt: string[];
}

export interface PerfilSBI {
  id: PerfilSBIID;
  codigo: string;
  nombre: string;
  cargoArea: string;
  antiguedad: string;
  actitudInicial: string;
  contextoOperativo: string;
  indicadoresCriticos: string[];
  transcripcionSBI: TurnoRoleplaySBI[];
  evaluacion: EvaluacionSBI;
}

export interface ConfiguracionEscenarioRRHH {
  key: EscenarioRetencion;
  label: string;
  metaTurnover90dPct: number;
  metaENPS: number;
  ahorroRuta3USD: number;
}

// ============================================================================
// DATASET OFICIAL AUDITADO — TARANIS BLACK PEOPLE ANALYTICS (280 COLABORADORES)
// ============================================================================

const DEPARTAMENTOS_DATA: DepartamentoMetricas[] = [
  {
    departamento: 'Atención al cliente',
    dotacionActiva: 65,
    bajasUltimoAno: 25,
    turnoverAnualPct: 38.5,
    turnover90dPct: 32.0,
    enpsActual: 8,
    nivelRiesgo: 'Crítico Extremo',
    diagnosticoClave:
      'Mayor foco de fuga temprana (32.0% <90d): reprimendas públicas en WhatsApp, onboarding de choque y >4h/día cruzando datos manuales de NF-e y ERP lento.',
  },
  {
    departamento: 'Comercial B2B',
    dotacionActiva: 55,
    bajasUltimoAno: 17,
    turnoverAnualPct: 30.9,
    turnover90dPct: 29.4,
    enpsActual: 18,
    nivelRiesgo: 'Crítico Alto',
    diagnosticoClave:
      'Segunda área más crítica (29.4% <90d): SDRs y ejecutivos invierten >40% de su semana actualizando CRM/Excel manualmente sin acompañamiento 1:1 estructurado.',
  },
  {
    departamento: 'Operaciones y Logística',
    dotacionActiva: 60,
    bajasUltimoAno: 9,
    turnoverAnualPct: 15.0,
    turnover90dPct: 11.1,
    enpsActual: 34,
    nivelRiesgo: 'Moderado',
    diagnosticoClave:
      'Fricción interdepartamental entre supervisión de CD, Finanzas y Ventas por urgencias de despacho y falta de comunicación empática.',
  },
  {
    departamento: 'Marketing',
    dotacionActiva: 25,
    bajasUltimoAno: 4,
    turnoverAnualPct: 16.0,
    turnover90dPct: 0.0,
    enpsActual: 36,
    nivelRiesgo: 'Moderado',
    diagnosticoClave:
      'Sobrecarga operativa en equipo reducido multicanal; 1 salida temprana puntual detectada en auditoría fila por fila (TB-142).',
    notaAuditoria: '1 caso puntual en base cruda (TB-142)',
  },
  {
    departamento: 'Finanzas',
    dotacionActiva: 30,
    bajasUltimoAno: 4,
    turnoverAnualPct: 13.3,
    turnover90dPct: 0.0,
    enpsActual: 32,
    nivelRiesgo: 'Controlado',
    diagnosticoClave:
      'Desgaste en cierres contables manuales de 7 días y validación Serasa; 1 caso temprano auditado en base individual (TB-173).',
    notaAuditoria: '1 caso puntual en base cruda (TB-173)',
  },
  {
    departamento: 'Gente y Cultura',
    dotacionActiva: 15,
    bajasUltimoAno: 2,
    turnoverAnualPct: 13.3,
    turnover90dPct: 0.0,
    enpsActual: 40,
    nivelRiesgo: 'Controlado',
    diagnosticoClave:
      'Equipo HRBP en transición de gestión reactiva hacia People Analytics preventivo; 1 salida temprana registrada en base individual (TB-274).',
    notaAuditoria: '1 caso puntual en base cruda (TB-274)',
  },
  {
    departamento: 'Ingeniería y P&D',
    dotacionActiva: 30,
    bajasUltimoAno: 3,
    turnoverAnualPct: 10.0,
    turnover90dPct: 0.0,
    enpsActual: 58,
    nivelRiesgo: 'Referente Interno',
    diagnosticoClave:
      'Referente interno de retención (10.0% turnover) y clima (+58 eNPS) gracias al orgullo por los productos ErgoPro, SmartDesk y Silence; 1 caso puntual (TB-240).',
    notaAuditoria: '1 caso puntual en base cruda (TB-240)',
  },
];

const CAUSAS_SALIDA_DATA: CausaSalida[] = [
  {
    id: 'CAUSA-01',
    causa:
      'Falta de claridad en objetivos y comunicación difícil con liderazgo',
    bajasCount: 26,
    porcentaje: 40.6,
    areasPrincipales:
      'Atención al cliente (10), Operaciones (6), Comercial B2B (4)',
    color: '#f43f5e',
  },
  {
    id: 'CAUSA-02',
    causa: 'Sobrecarga con tareas manuales y sistemas lentos (Excel / ERP)',
    bajasCount: 20,
    porcentaje: 31.3,
    areasPrincipales:
      'Comercial B2B (8), Atención al cliente (8), Finanzas (4)',
    color: '#f59e0b',
  },
  {
    id: 'CAUSA-03',
    causa: 'Propuesta salarial de competidor',
    bajasCount: 11,
    porcentaje: 17.2,
    areasPrincipales:
      'Atención al cliente (5), Comercial B2B (4), Marketing (2)',
    color: '#38bdf8',
  },
  {
    id: 'CAUSA-04',
    causa: 'Otros motivos personales / estudios / salud familiar',
    bajasCount: 7,
    porcentaje: 10.9,
    areasPrincipales: 'Distribuido transversalmente',
    color: '#94a3b8',
  },
];

const SENTIMIENTO_CLIMA_DATA: SentimientoCluster[] = [
  {
    name: 'Negativo (64.3%)',
    porcentaje: 64.3,
    color: '#f43f5e',
    detalle:
      'Clúster 1: Liderazgo reactivo / broncas WhatsApp (42.9%) + Clúster 2: Fricción manual >4h/día en Excel/ERP (35.7%).',
  },
  {
    name: 'Neutro (21.4%)',
    porcentaje: 21.4,
    color: '#f59e0b',
    detalle:
      'Expectativa de mejoras en herramientas digitales y claridad de planes de carrera tras crecimiento >35% anual.',
  },
  {
    name: 'Positivo (14.3%)',
    porcentaje: 14.3,
    color: '#10b981',
    detalle:
      'Clúster 3: Fuerte orgullo por la calidad ergonómica de ErgoPro/SmartDesk (REG-001, REG-013) y compañerismo.',
  },
];

const EARLY_WARNING_COHORT: ColaboradorRiesgo[] = [
  {
    idAnonimo: 'TB-041',
    departamento: 'Atención al cliente',
    rol: 'Especialista CX Senior',
    antiguedadDias: 82,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 18,
    enpsIndividual: 2,
    riesgoNivel: 'Alto',
    senalTemprana:
      '18 días de ausentismo + reporte de reprimenda pública en WhatsApp y metas cambiantes.',
    protocoloHRBP:
      'Entrevista confidencial HRBP en <48h + sesión de coaching SBI con supervisor directo + asignación de mentor par.',
  },
  {
    idAnonimo: 'TB-003',
    departamento: 'Comercial B2B',
    rol: 'SDR Pleno B2B',
    antiguedadDias: 75,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 14,
    enpsIndividual: 3,
    riesgoNivel: 'Alto',
    senalTemprana:
      '14 días de ausentismo + >4h diarias copiando datos entre 3 hojas de Excel y ERP lento.',
    protocoloHRBP:
      'Check-in de Día 75 + activación de Copiloto CRM (Ruta 1) para reducir carga administrativa del 40% al <15%.',
  },
  {
    idAnonimo: 'TB-056',
    departamento: 'Atención al cliente',
    rol: 'Analista Soporte Posventa',
    antiguedadDias: 64,
    modalidad: 'Remoto',
    ausentismoDias: 16,
    enpsIndividual: 3,
    riesgoNivel: 'Alto',
    senalTemprana:
      'Onboarding de choque sin playbook digital; bloqueos recurrentes en emisión de NF-e.',
    protocoloHRBP:
      'Incorporación inmediata al programa "Primeros 90 Días Blindados" + revisión quincenal 1:1 con coordinador certificado en SBI.',
  },
  {
    idAnonimo: 'TB-101',
    departamento: 'Comercial B2B',
    rol: 'Ejecutivo de Cuentas B2B',
    antiguedadDias: 88,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 12,
    enpsIndividual: 4,
    riesgoNivel: 'Alto',
    senalTemprana:
      'Falta de claridad en criterios de comisionamiento y demoras de 48h en cotizaciones complejas.',
    protocoloHRBP:
      'Alineación 1:1 estructurada (Situación-Comportamiento-Impacto) + entrega de Playbook Consultivo y calculador TCO.',
  },
  {
    idAnonimo: 'TB-142',
    departamento: 'Marketing',
    rol: 'Creador de Contenido Digital',
    antiguedadDias: 79,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 11,
    enpsIndividual: 4,
    riesgoNivel: 'Alto',
    senalTemprana:
      'Saturación por gestión simultánea de 4 redes y brecha entre herramientas prometidas vs. reales.',
    protocoloHRBP:
      'Habilitación de Asistente Multicanal IA (Ruta 2) + redistribución de carga editorial con Líder de Marca.',
  },
  {
    idAnonimo: 'TB-173',
    departamento: 'Finanzas',
    rol: 'Analista Facturación & Crédito',
    antiguedadDias: 85,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 10,
    enpsIndividual: 4,
    riesgoNivel: 'Medio',
    senalTemprana:
      'Picos de estrés en cierres contables de 7 días y consultas manuales Serasa.',
    protocoloHRBP:
      'Monitoreo preventivo HRBP + capacitación en flujo automatizado IA/OCR (Ruta 0) para cierre en 2 días.',
  },
  {
    idAnonimo: 'TB-215',
    departamento: 'Operaciones y Logística',
    rol: 'Supervisor Centro Distribución',
    antiguedadDias: 290,
    modalidad: 'Presencial CD',
    ausentismoDias: 9,
    enpsIndividual: 5,
    riesgoNivel: 'Medio',
    senalTemprana:
      'Fricción comunicacional con Finanzas y Ventas ante pedidos urgentes en CD Santa Catarina.',
    protocoloHRBP:
      'Certificación obligatoria en Simulador SBI (Perfil Valeria Mendoza) + protocolo SLA inter-áreas.',
  },
  {
    idAnonimo: 'TB-240',
    departamento: 'Ingeniería y P&D',
    rol: 'Diseñador Industrial Ergonómico',
    antiguedadDias: 65,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 8,
    enpsIndividual: 5,
    riesgoNivel: 'Medio',
    senalTemprana:
      'Cambios semanales de prioridades sin retroalimentación clara de jefatura técnica recién ascendida.',
    protocoloHRBP:
      'Sesión 1:1 de calibración de objetivos trimestrales + entrenamiento SBI para gerente de I+D.',
  },
  {
    idAnonimo: 'TB-274',
    departamento: 'Gente y Cultura',
    rol: 'Analista Atracción de Talento',
    antiguedadDias: 72,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 9,
    enpsIndividual: 5,
    riesgoNivel: 'Medio',
    senalTemprana:
      'Alta presión por cubrir vacantes de rotación temprana en CX y Comercial B2B.',
    protocoloHRBP:
      'Revisión de carga de requisiciones + estandarización de filtro cultural y expectativas reales en entrevista.',
  },
  {
    idAnonimo: 'TB-198',
    departamento: 'Ingeniería y P&D',
    rol: 'Especialista Ergonomía NR-17',
    antiguedadDias: 540,
    modalidad: 'Híbrido 3x2',
    ausentismoDias: 2,
    enpsIndividual: 9,
    riesgoNivel: 'Bajo',
    senalTemprana:
      'Embajador interno de cultura y orgullo por productos ErgoPro / SmartDesk (Benchmark retención).',
    protocoloHRBP:
      'Integrar como Mentor Par en el programa "Primeros 90 Días Blindados" y red de embajadores.',
  },
];

const MASTER_SBI_SYSTEM_PROMPT = `Rol y Misión:
Actúa como un Simulador Avanzado de Entrenamiento en Liderazgo Empático y Conversaciones Difíciles para los líderes recién ascendidos de Taranis Black. Tu propósito es ofrecer un entorno psicológico seguro donde los coordinadores y supervisores practiquen retroalimentación estructurada bajo el marco SBI (Situación – Comportamiento – Impacto) antes de tener conversaciones reales con sus equipos.

Perfiles Disponibles:
- [PERFIL 1: Sofía Morales — SDR Pleno B2B, 75 días, defensiva por sobrecarga ERP/Excel]
- [PERFIL 2: Mateo Ríos — Especialista CX, 8 meses, desmotivado tras reprimendas públicas en WhatsApp]
- [PERFIL 3: Valeria Mendoza — Supervisora CD Logística, comunicación brusca inter-áreas]
- [PERFIL 4: Lucas Navarro — Diseñador Técnico I+D, 65 días, riesgo de fuga por falta de claridad]

Reglas de Interacción:
1. Cuando el usuario elija un perfil (o por defecto el Perfil 2: Mateo Ríos), asume el rol en primera persona con realismo emocional, respuestas breves (máximo 4 líneas por turno) y resistencia inicial natural.
2. Condición de apertura: Solo baja la guardia y colabora si el líder: (a) inicia en un espacio privado con empatía genuina; (b) describe una Situación específica (fecha/contexto); (c) señala un Comportamiento observable sin juicios de valor ni ataques personales; (d) explica el Impacto real en el cliente, el equipo o el negocio; y (e) abre espacio para escuchar al colaborador y co-crear un acuerdo.
3. Si el líder utiliza generalizaciones ('siempre llegas tarde', 'tienes mala actitud') o tono autoritario, reacciona con mayor cierre emocional para evidenciar el error.
4. Cuando el usuario escriba 'EVALUAR', sal del personaje y entrega un reporte estructurado con: (1) Puntaje de 1 a 10 en aplicación de Situación, Comportamiento, Impacto, Escucha Activa y Acuerdos; (2) Frases textuales acertadas; (3) Oportunidades de mejora; y (4) Sugerencia de guion optimizado.
5. Gobernanza y Privacidad: No solicites ni almacenes datos personales reales de empleados de Taranis Black; mantén la práctica 100% sobre escenarios ficticios de entrenamiento.`;

const PERFILES_SBI_DATA: PerfilSBI[] = [
  {
    id: 'PERFIL-02',
    codigo: 'PERFIL 2 · CRÍTICO CX',
    nombre: 'Mateo Ríos',
    cargoArea: 'Especialista de CX · Atención al Cliente',
    antiguedad: '8 meses',
    actitudInicial: 'Desmotivado, cínico y evasivo (eNPS individual: 2/10)',
    contextoOperativo:
      'Tras ser reprendido colectivamente en el grupo de WhatsApp por retrasos en entregas y errores de NF-e, dejó de reportar incidencias críticas a tiempo por temor a exposición pública.',
    indicadoresCriticos: [
      'eNPS: 2/10',
      'Bloqueos NF-e / ERP',
      'Seguridad psicológica dañada',
    ],
    transcripcionSBI: [
      {
        turno: 1,
        liderEtiqueta: 'Apertura + Situación + Comportamiento + Impacto (SBI)',
        liderMensaje:
          'Hola, Mateo. Gracias por tomarte estos 15 minutos en privado. Quiero conversar contigo sobre lo ocurrido ayer por la tarde en el cierre de tickets de soporte [SITUACIÓN]. Noté que tres casos escalados por retraso de entrega quedaron sin actualización en el sistema durante más de 5 horas y no fueron avisados en nuestra reunión diaria [COMPORTAMIENTO]. El impacto de esto es que dos clientes corporativos llamaron molestos a Comercial y el equipo tuvo que rehacer el seguimiento de urgencia [IMPACTO]. Antes de ver cómo lo resolvemos, me gustaría escucharte: ¿qué pasó desde tu lado?',
        colaboradorRespuesta:
          'Sinceramente, ayer el ERP se trabó tres veces mientras cruzaba las notas fiscales manuales. Además, la semana pasada cuando reporté un bloqueo en el grupo de WhatsApp recibimos una reprimenda general frente a todos, así que preferí intentar resolverlo solo antes de avisar.',
      },
      {
        turno: 2,
        liderEtiqueta: 'Validación Empática + Reconocimiento + Co-creación',
        liderMensaje:
          'Tienes toda la razón en algo importante, Mateo, y te pido disculpas por haber manejado el aviso anterior de forma colectiva en WhatsApp; ese no es el canal ni la forma adecuada de dar seguimiento. Entiendo la frustración con la lentitud del ERP. Mi objetivo hoy no es buscar culpables, sino evitar que cargues solo con bloqueos críticos. ¿Qué te parece si acordamos una regla simple: cada vez que un ticket supere las 2 horas bloqueado por sistemas, me envías un mensaje directo breve para escalarlo juntos a Operaciones?',
        colaboradorRespuesta:
          'Agradezco que lo digas así. Si tenemos ese canal directo sin exposición en el grupo, por supuesto que te aviso apenas vea un cuello de botella con las notas o el ERP.',
      },
      {
        turno: 3,
        liderEtiqueta: 'Cierre y Compromiso Medible',
        liderMensaje:
          'Excelente, Mateo. Hagamos esa prueba esta semana y el viernes a las 4:00 PM revisamos en 10 minutos cómo te sentiste con el flujo y qué podemos automatizar con TI para quitarte carga manual. Gracias por tu franqueza.',
        colaboradorRespuesta:
          'Perfecto, nos vemos el viernes a las 4:00 PM con el registro de los casos bloqueados.',
      },
    ],
    evaluacion: {
      puntajeGlobal: '9.4 / 10',
      nivelMaestria: 'Avanzado / Conducción Ejemplar',
      criterios: [
        {
          nombre: 'Situación (S)',
          puntaje: '10 / 10',
          detalle:
            'Delimita momento exacto ("ayer por la tarde en el cierre de tickets").',
        },
        {
          nombre: 'Comportamiento (B)',
          puntaje: '9.5 / 10',
          detalle: 'Hechos verificables sin juicios de valor ni ataques.',
        },
        {
          nombre: 'Impacto (I)',
          puntaje: '9.0 / 10',
          detalle: 'Conecta con reclamos de clientes y retrabajo en Comercial.',
        },
        {
          nombre: 'Escucha & Seguridad',
          puntaje: '9.5 / 10',
          detalle:
            'Repara el error previo en WhatsApp y valida frustración técnica.',
        },
        {
          nombre: 'Acuerdos 1:1',
          puntaje: '9.0 / 10',
          detalle: 'Establece regla de 2 horas y revisión el viernes 4:00 PM.',
        },
      ],
      fortalezas: [
        'Separación rigurosa entre hechos observables y juicios personales.',
        'Disculpa auténtica por retroalimentación pública previa, restaurando seguridad psicológica.',
      ],
      mejorasPrompt: [
        'Explorar explícitamente el nivel de carga semanal antes de cerrar el acuerdo.',
      ],
    },
  },
  {
    id: 'PERFIL-01',
    codigo: 'PERFIL 1 · FUGA <90 DÍAS',
    nombre: 'Sofía Morales',
    cargoArea: 'SDR Pleno · Comercial B2B',
    antiguedad: '75 días (<90 días)',
    actitudInicial: 'Defensiva y abrumada (14 días de ausentismo)',
    contextoOperativo:
      'Alto potencial analítico, pero sufre bloqueo operativo copiando datos manualmente entre 3 hojas de Excel y el ERP legado, acumulando 14 días de ausentismo y caída en llamadas.',
    indicadoresCriticos: [
      'Antigüedad: 75 días',
      'Ausentismo: 14 días',
      'Carga manual >40% CRM',
    ],
    transcripcionSBI: [
      {
        turno: 1,
        liderEtiqueta: 'Apertura + Situación + Comportamiento + Impacto (SBI)',
        liderMensaje:
          'Hola, Sofía, gracias por este espacio en privado. Quería revisar contigo lo que vimos en el tablero de prospección de esta semana [SITUACIÓN]. Noté que tu volumen de llamadas efectivas bajó de 35 a 14 diarias y que tuvimos tres ausencias sin aviso previo en las últimas dos semanas [COMPORTAMIENTO]. Esto impacta en la generación de reuniones calificadas para el equipo Enterprise y aumenta la carga de seguimiento [IMPACTO]. Me importa mucho cómo estás viviendo tus primeros 75 días aquí: ¿qué está pasando?',
        colaboradorRespuesta:
          'La verdad es que me siento saturada. Paso más de cuatro horas al día copiando datos entre tres Excel y un ERP que se cuelga, y nadie me explicó bien cómo priorizar cuentas. Siento que solo me miden llamadas pero no tengo herramientas.',
      },
      {
        turno: 2,
        liderEtiqueta: 'Empatía + Desbloqueo Operativo + Co-creación',
        liderMensaje:
          'Gracias por decírmelo con tanta claridad, Sofía. Tienes razón: no te dimos un onboarding estructurado y la carga manual del ERP te está consumiendo el día. No quiero que te quemes en tus primeros 90 días. ¿Qué te parece si hoy mismo te asigno a un mentor senior para depurar tu lista de cuentas y activamos las plantillas del Copiloto CRM para ahorrarte esas horas de copia?',
        colaboradorRespuesta:
          'Eso cambiaría mucho las cosas. Si no pierdo toda la mañana transcribiendo datos, puedo retomar sin problema el ritmo de llamadas.',
      },
      {
        turno: 3,
        liderEtiqueta: 'Acuerdo de Seguimiento',
        liderMensaje:
          'Trato hecho. Hoy a las 3:00 PM hacemos la sesión de 20 minutos con tu mentor y el próximo miércoles revisamos cómo vas con el nuevo flujo.',
        colaboradorRespuesta:
          'Gracias por escucharme en lugar de solo exigirme números. Nos vemos a las 3:00 PM.',
      },
    ],
    evaluacion: {
      puntajeGlobal: '9.2 / 10',
      nivelMaestria: 'Avanzado / Prevención de Fuga Temprana',
      criterios: [
        {
          nombre: 'Situación (S)',
          puntaje: '9.5 / 10',
          detalle: 'Contextualiza la semana actual y sus primeros 75 días.',
        },
        {
          nombre: 'Comportamiento (B)',
          puntaje: '9.5 / 10',
          detalle: 'Datos objetivos (35 a 14 llamadas y 3 ausencias).',
        },
        {
          nombre: 'Impacto (I)',
          puntaje: '9.0 / 10',
          detalle: 'Explica efecto en reuniones Enterprise del equipo.',
        },
        {
          nombre: 'Escucha & Seguridad',
          puntaje: '9.0 / 10',
          detalle: 'Valida la falla de onboarding sin culpabilizar.',
        },
        {
          nombre: 'Acuerdos 1:1',
          puntaje: '9.0 / 10',
          detalle: 'Asigna mentor y copiloto CRM el mismo día.',
        },
      ],
      fortalezas: [
        'Aborda las señales tempranas (14 días de ausentismo) antes de la renuncia.',
        'Ataca la causa raíz operativa (carga manual Excel/ERP).',
      ],
      mejorasPrompt: [
        'Incluir seguimiento conjunto con HRBP en el hito formal del Día 90.',
      ],
    },
  },
  {
    id: 'PERFIL-03',
    codigo: 'PERFIL 3 · FRICCIÓN ÁREAS',
    nombre: 'Valeria Mendoza',
    cargoArea: 'Supervisora CD · Operaciones y Logística',
    antiguedad: '10 meses',
    actitudInicial: 'Rígida y centrada exclusivamente en la tarea',
    contextoOperativo:
      'Excelente dominio técnico en despachos de ErgoPro y SmartDesk, pero genera fricción constante con Finanzas y Ventas al responder correos con tono brusco y rechazar urgencias.',
    indicadoresCriticos: [
      'Causa salida #1: 40.6%',
      'Tensión CD vs. Ventas',
      'Alta competencia técnica',
    ],
    transcripcionSBI: [
      {
        turno: 1,
        liderEtiqueta: 'Apertura + Situación + Comportamiento + Impacto (SBI)',
        liderMensaje:
          'Hola, Valeria. Valoro muchísimo la precisión con la que lideras los despachos en el CD. Quiero conversar sobre el intercambio de correos de ayer con Comercial y Finanzas por el pedido urgente de Santa Catarina [SITUACIÓN]. En la cadena de mensajes respondiste en mayúsculas que "no es problema de Logística" y cerraste el ticket sin ofrecer fecha alternativa [COMPORTAMIENTO]. El impacto es que Ventas quedó paralizado frente al cliente y se generó una escalada innecesaria entre áreas [IMPACTO]. ¿Cómo viste tú esa situación?',
        colaboradorRespuesta:
          'Es que Ventas promete entregas en 7 días sin revisar si Finanzas liberó el crédito, y luego pretenden que en el CD hagamos milagros. Yo cumplo con las reglas de despacho.',
      },
      {
        turno: 2,
        liderEtiqueta: 'Reconocimiento + Alineación de Impacto Colaborativo',
        liderMensaje:
          'Coincido contigo en que no podemos despachar sin liberación financiera y que el orden operativo protege al CD. Al mismo tiempo, necesitamos que cuando ocurra un bloqueo así, la respuesta indique qué condición falta y cuál es la siguiente ventana real de salida, en lugar de cerrar la puerta de golpe. ¿Cómo podemos estructurar una respuesta estándar de 3 líneas para esos casos?',
        colaboradorRespuesta:
          'Tiene sentido. Si dejamos claro que en cuanto Finanzas apruebe el boleto sale en la ventana de las 2:00 PM, evito discusiones largas por correo.',
      },
      {
        turno: 3,
        liderEtiqueta: 'Acuerdo Inter-Áreas',
        liderMensaje:
          'Exacto, Valeria. Redactemos hoy esa plantilla juntos y la compartimos con Ventas y Finanzas para alinear expectativas.',
        colaboradorRespuesta: 'De acuerdo, te mando el borrador esta tarde.',
      },
    ],
    evaluacion: {
      puntajeGlobal: '9.1 / 10',
      nivelMaestria: 'Avanzado / Alineación Interdepartamental',
      criterios: [
        {
          nombre: 'Situación (S)',
          puntaje: '9.5 / 10',
          detalle: 'Cita exactamente el hilo de correos de ayer.',
        },
        {
          nombre: 'Comportamiento (B)',
          puntaje: '9.0 / 10',
          detalle:
            'Describe uso de mayúsculas y cierre de ticket sin alternativa.',
        },
        {
          nombre: 'Impacto (I)',
          puntaje: '9.0 / 10',
          detalle: 'Muestra consecuencia en el cliente y fricción interna.',
        },
        {
          nombre: 'Escucha & Seguridad',
          puntaje: '9.0 / 10',
          detalle:
            'Valida su rigor técnico antes de pedir ajuste comunicacional.',
        },
        {
          nombre: 'Acuerdos 1:1',
          puntaje: '9.0 / 10',
          detalle: 'Co-crea plantilla operativa de respuesta estándar.',
        },
      ],
      fortalezas: [
        'Reconoce primero la fortaleza técnica de Valeria evitando actitud defensiva.',
        'Transforma una queja de "actitud" en un comportamiento observable y corregible.',
      ],
      mejorasPrompt: [
        'Agendar reunión breve de sincronización semanal entre CD, Finanzas y Comercial.',
      ],
    },
  },
  {
    id: 'PERFIL-04',
    codigo: 'PERFIL 4 · TALENTO I+D',
    nombre: 'Lucas Navarro',
    cargoArea: 'Diseñador Técnico · Ingeniería y P&D',
    antiguedad: '65 días (<90 días)',
    actitudInicial: 'Analítico, escéptico y evaluando renuncia temprana',
    contextoOperativo:
      'Talento senior recién contratado que evalúa renunciar antes de cumplir 90 días porque sus prioridades cambian cada semana sin retroalimentación clara de su gerente recién promovido.',
    indicadoresCriticos: [
      'Antigüedad: 65 días',
      'Prioridades cambiantes',
      'Riesgo fuga senior',
    ],
    transcripcionSBI: [
      {
        turno: 1,
        liderEtiqueta: 'Apertura + Situación + Comportamiento + Impacto (SBI)',
        liderMensaje:
          'Hola, Lucas. Gracias por reunirnos hoy. Quiero conversar sobre nuestra revisión de diseño de ayer sobre los ajustes de soporte lumbar 3D [SITUACIÓN]. Noté que durante la sesión estuviste muy silencioso y entregaste solo el boceto inicial sin las pruebas de tolerancia que habíamos comentado la semana pasada [COMPORTAMIENTO]. El impacto es que se retrasa una semana la validación con laboratorio ABERGO [IMPACTO]. Me gustaría entender qué está frenando el avance desde tu perspectiva.',
        colaboradorRespuesta:
          'Sinceramente, en tres semanas me cambiaron la prioridad cuatro veces entre ErgoPro y SmartDesk sin explicarme qué criterio define el éxito. Sentí que hacer las pruebas de tolerancia podía volver a quedar descartado.',
      },
      {
        turno: 2,
        liderEtiqueta: 'Autocrítica de Liderazgo + Claridad de Criterios',
        liderMensaje:
          'Gracias por tu honestidad, Lucas. Como líder recién asumido en esta área, reconozco que te trasladé urgencias comerciales sin proteger tu foco técnico ni fijar criterios claros de cierre. Tu aporte es clave para nuestros estándares NR-17 y ABERGO. A partir de hoy bloqueamos un sprint fijo de 2 semanas sin cambios externos y definimos juntos los 3 entregables exactos. ¿Te da eso la claridad que necesitas?',
        colaboradorRespuesta:
          'Sí, totalmente. Si tenemos prioridades estables por sprint y criterios técnicos claros, puedo entregar las pruebas completas este viernes.',
      },
      {
        turno: 3,
        liderEtiqueta: 'Cierre y Compromiso',
        liderMensaje:
          'Perfecto, Lucas. Revisamos los 3 criterios hoy a las 5:00 PM y blindamos tu calendario para el viernes.',
        colaboradorRespuesta:
          'Excelente, preparo la matriz técnica para las 5:00 PM.',
      },
    ],
    evaluacion: {
      puntajeGlobal: '9.5 / 10',
      nivelMaestria: 'Ejemplar / Retención de Talento Senior',
      criterios: [
        {
          nombre: 'Situación (S)',
          puntaje: '9.5 / 10',
          detalle: 'Refiere la revisión de diseño de ayer.',
        },
        {
          nombre: 'Comportamiento (B)',
          puntaje: '9.5 / 10',
          detalle:
            'Señala ausencia de pruebas de tolerancia sin juzgar compromiso.',
        },
        {
          nombre: 'Impacto (I)',
          puntaje: '9.5 / 10',
          detalle: 'Conecta con el cronograma de certificación ABERGO.',
        },
        {
          nombre: 'Escucha & Seguridad',
          puntaje: '9.5 / 10',
          detalle: 'Asume con madurez los cambios de prioridad del liderazgo.',
        },
        {
          nombre: 'Acuerdos 1:1',
          puntaje: '9.5 / 10',
          detalle: 'Instaura sprints fijos de 2 semanas y criterios de éxito.',
        },
      ],
      fortalezas: [
        'Demuestra humildad gerencial y corrige la causa real de desmotivación senior.',
        'Retiene talento estratégico antes de cruzar el umbral crítico de los 90 días.',
      ],
      mejorasPrompt: [
        'Documentar los criterios de éxito en el tablero compartido de Ingeniería.',
      ],
    },
  },
];

const SCENARIO_CONFIGS_RRHH: Record<
  EscenarioRetencion,
  ConfiguracionEscenarioRRHH
> = {
  conservador: {
    key: 'conservador',
    label: 'Conservador (<15% rot. <90d)',
    metaTurnover90dPct: 14.5,
    metaENPS: 44,
    ahorroRuta3USD: 295000,
  },
  base: {
    key: 'base',
    label: 'Base Auditado (<12% rot. <90d)',
    metaTurnover90dPct: 11.5,
    metaENPS: 52,
    ahorroRuta3USD: 385000,
  },
  acelerado: {
    key: 'acelerado',
    label: 'Acelerado (<9% rot. <90d)',
    metaTurnover90dPct: 8.8,
    metaENPS: 58,
    ahorroRuta3USD: 475000,
  },
};

// ============================================================================
// UTILIDADES DE FORMATO
// ============================================================================

const formatUSD = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

// ============================================================================
// COMPONENTE PRINCIPAL: PEOPLE ANALYTICS & SBI LEADERSHIP AI COMMAND CENTER
// ============================================================================

export default function App(): React.ReactElement {
  // Estados globales con tipado estricto
  const [selectedDept, setSelectedDept] = useState<DepartamentoFiltro>('TODOS');
  const [scenario, setScenario] = useState<EscenarioRetencion>('base');
  const [activeTab, setActiveTab] = useState<TabActiva>('analytics');
  const [selectedPerfilId, setSelectedPerfilId] =
    useState<PerfilSBIID>('PERFIL-02');
  const [activeTurnStep, setActiveTurnStep] = useState<number>(3);
  const [showEvaluationReport, setShowEvaluationReport] =
    useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [riskFilter, setRiskFilter] = useState<
    'ALL' | 'Alto' | 'Medio' | 'Bajo'
  >('ALL');
  const [activeColaboradorModal, setActiveColaboradorModal] =
    useState<ColaboradorRiesgo | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);

  // Sliders del Simulador de Sensibilidad ROI de Retención (Pestaña 3)
  const [simTargetTurnover90d, setSimTargetTurnover90d] =
    useState<number>(11.5);
  const [simCertifiedLeaders, setSimCertifiedLeaders] = useState<number>(28);
  const [simReplacementCost, setSimReplacementCost] = useState<number>(9500);

  // Métricas filtradas por departamento
  const selectedDeptObj = useMemo<DepartamentoMetricas | null>(() => {
    if (selectedDept === 'TODOS') return null;
    return (
      DEPARTAMENTOS_DATA.find((d) => d.departamento === selectedDept) || null
    );
  }, [selectedDept]);

  // Cálculo dinámico de los 4 KPIs ejecutivos
  const kpiMetrics = useMemo(() => {
    const activeCfg = SCENARIO_CONFIGS_RRHH[scenario];

    if (!selectedDeptObj) {
      return {
        dotacion: 280,
        bajas: 64,
        turnover90dActual: '23.4%',
        turnover90dMeta: `<${activeCfg.metaTurnover90dPct}%`,
        turnoverAnualActual: '22.8%',
        enpsActual: '+28',
        enpsMeta: `+${activeCfg.metaENPS}`,
        ahorroAnualUSD: activeCfg.ahorroRuta3USD,
      };
    }

    const ratioDotacion = selectedDeptObj.dotacionActiva / 280;
    const deptTarget90d =
      selectedDeptObj.turnover90dPct > 0
        ? (
            selectedDeptObj.turnover90dPct *
            (activeCfg.metaTurnover90dPct / 23.4)
          ).toFixed(1)
        : '0.0';
    const deptTargetENPS = Math.min(
      68,
      Math.round(selectedDeptObj.enpsActual + (activeCfg.metaENPS - 28))
    );

    return {
      dotacion: selectedDeptObj.dotacionActiva,
      bajas: selectedDeptObj.bajasUltimoAno,
      turnover90dActual: `${selectedDeptObj.turnover90dPct.toFixed(1)}%`,
      turnover90dMeta: `<${deptTarget90d}%`,
      turnoverAnualActual: `${selectedDeptObj.turnoverAnualPct.toFixed(1)}%`,
      enpsActual: `+${selectedDeptObj.enpsActual}`,
      enpsMeta: `+${deptTargetENPS}`,
      ahorroAnualUSD: Math.round(
        activeCfg.ahorroRuta3USD * ratioDotacion * 1.4
      ),
    };
  }, [selectedDeptObj, scenario]);

  // Filtrado de la cohorte de alerta temprana (TB-001 a TB-280)
  const filteredCohort = useMemo<ColaboradorRiesgo[]>(() => {
    const q = searchTerm.trim().toLowerCase();
    return EARLY_WARNING_COHORT.filter((c) => {
      const matchesDept =
        selectedDept === 'TODOS' || c.departamento === selectedDept;
      const matchesRisk = riskFilter === 'ALL' || c.riesgoNivel === riskFilter;
      const matchesSearch =
        !q ||
        c.idAnonimo.toLowerCase().includes(q) ||
        c.rol.toLowerCase().includes(q) ||
        c.departamento.toLowerCase().includes(q) ||
        c.senalTemprana.toLowerCase().includes(q);
      return matchesDept && matchesRisk && matchesSearch;
    });
  }, [selectedDept, riskFilter, searchTerm]);

  // Perfil SBI activo en el simulador
  const activePerfilSBI = useMemo<PerfilSBI>(() => {
    return (
      PERFILES_SBI_DATA.find((p) => p.id === selectedPerfilId) ||
      PERFILES_SBI_DATA[0]
    );
  }, [selectedPerfilId]);

  // Simulador interactivo de ROI de Retención (Pestaña 3)
  const simulatorResults = useMemo(() => {
    const pctReduction = Math.max(2, 23.4 - simTargetTurnover90d);
    const leaderFactor = Math.min(1.25, simCertifiedLeaders / 28);
    const preventedExitsYear = Math.round(
      64 * (pctReduction / 23.4) * 0.72 * leaderFactor
    );
    const annualRetentionSavings = preventedExitsYear * simReplacementCost;
    const projectedENPS = Math.min(
      65,
      Math.round(28 + pctReduction * 1.5 + (simCertifiedLeaders - 15) * 0.3)
    );
    const investmentRuta3 = 15000;
    const paybackDays =
      annualRetentionSavings > 0
        ? Math.max(
            9,
            Math.round((investmentRuta3 / annualRetentionSavings) * 365)
          )
        : 45;

    return {
      preventedExitsYear,
      annualRetentionSavings,
      projectedENPS,
      paybackDays,
    };
  }, [simTargetTurnover90d, simCertifiedLeaders, simReplacementCost]);

  const handleCopyPrompt = (): void => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(MASTER_SBI_SYSTEM_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/30">
      {/* =================================================================== */}
      {/* HEADER EJECUTIVO C-LEVEL + FILTROS GLOBALES                         */}
      {/* =================================================================== */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/90 px-4 sm:px-8 py-4 shadow-xl shadow-black/30">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          {/* Identidad Corporativa */}
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
              <Users className="w-5 h-5 text-slate-950 stroke-[2.4]" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                TARANIS BLACK{' '}
                <span className="text-slate-600 font-normal mx-1">|</span>
                <span className="text-amber-400">
                  People Analytics &amp; SBI Leadership AI Command Center
                </span>
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Ruta 3: IA para RR. HH. y People Analytics · 280 Colaboradores
                Activos · Crecimiento &gt;35% anual · USD 48.5M Ingresos
              </p>
            </div>
          </div>

          {/* Controles Globales: Selector Departamento + Escenario */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Selector de Departamento */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              <span className="px-2 text-[11px] font-semibold text-slate-400 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5 text-amber-400" />
                Área:
              </span>
              <select
                value={selectedDept}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setSelectedDept(e.target.value as DepartamentoFiltro)
                }
                className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-semibold text-white focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="TODOS">TODOS (280 Colaboradores)</option>
                <option value="Atención al cliente">
                  Atención al cliente (65)
                </option>
                <option value="Comercial B2B">Comercial B2B (55)</option>
                <option value="Operaciones y Logística">
                  Operaciones y Logística (60)
                </option>
                <option value="Marketing">Marketing (25)</option>
                <option value="Finanzas">Finanzas (30)</option>
                <option value="Ingeniería y P&D">
                  Ingeniería y P&amp;D (30)
                </option>
                <option value="Gente y Cultura">Gente y Cultura (15)</option>
              </select>
            </div>

            {/* Selector de Escenario */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
              <span className="px-2 text-[11px] font-semibold text-slate-400 flex items-center gap-1 shrink-0">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                Escenario:
              </span>
              {(
                Object.values(
                  SCENARIO_CONFIGS_RRHH
                ) as ConfiguracionEscenarioRRHH[]
              ).map((cfg) => (
                <button
                  key={cfg.key}
                  type="button"
                  onClick={() => setScenario(cfg.key)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    scenario === cfg.key
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Pestañas de Navegación */}
        <div className="max-w-7xl mx-auto mt-4 pt-3 border-t border-slate-800/80 flex gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-amber-500/15 text-amber-400 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Activity className="w-4 h-4" />
            1. People Analytics &amp; Diagnóstico (280)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('simulador_sbi')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'simulador_sbi'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            2. Simulador SBI &amp; Roleplay Liderazgo
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('plan_gobernanza')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'plan_gobernanza'
                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            3. Plan 90 Días, ROI &amp; Gobernanza
          </button>
        </div>
      </header>

      {/* =================================================================== */}
      {/* CONTENIDO PRINCIPAL                                                 */}
      {/* =================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
        {/* ================================================================= */}
        {/* 4 TARJETAS KPI EJECUTIVAS                                         */}
        {/* ================================================================= */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI 1: Rotación Temprana (0-90 días) */}
          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-rose-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Rotación Temprana (0–90 días)
              </span>
              <div className="p-2 rounded-lg bg-rose-500/15 text-rose-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-rose-400 tracking-tight">
                  {kpiMetrics.turnover90dActual}
                </span>
                <span className="text-xs font-bold text-emerald-400">
                  → Meta {kpiMetrics.turnover90dMeta}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                CX <strong className="text-rose-300">32.0%</strong> · Comercial
                B2B <strong className="text-amber-300">29.4%</strong> · Ops
                11.1%
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-rose-400 font-semibold">
                Alerta Crítica &lt;90d
              </span>
              <span className="text-slate-400">Dataset Auditado</span>
            </div>
          </div>

          {/* KPI 2: Turnover Anual & Bajas */}
          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-amber-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Turnover Anual &amp; Bajas
              </span>
              <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                <TrendingDown className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {kpiMetrics.turnoverAnualActual}{' '}
                <span className="text-base font-bold text-amber-400">
                  ({kpiMetrics.bajas} bajas)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Dotación activa:{' '}
                <strong className="text-slate-200">
                  {kpiMetrics.dotacion} colaboradores
                </strong>
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-amber-400 font-semibold">
                Correlación Ausentismo r=+0.74
              </span>
              <span className="text-slate-400">14.9d vs 4.4d</span>
            </div>
          </div>

          {/* KPI 3: Índice eNPS Corporativo */}
          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-sky-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Índice eNPS Corporativo
              </span>
              <div className="p-2 rounded-lg bg-sky-500/15 text-sky-400">
                <MessageSquare className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {kpiMetrics.enpsActual}
                </span>
                <span className="text-xs font-bold text-emerald-400">
                  → Meta {kpiMetrics.enpsMeta}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Caída desde{' '}
                <span className="text-rose-400 line-through">+62</span> · Bajas
                promedian <strong className="text-slate-200">3.3/10</strong>
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-sky-400 font-semibold">
                100% Líderes SBI
              </span>
              <span className="text-slate-400">r = -0.68</span>
            </div>
          </div>

          {/* KPI 4: Ahorro Retención & ROI Ruta 0 */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/40 rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Ahorro Retención &amp; ROI Ruta 0
              </span>
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 tracking-tight">
                &gt;{formatUSD(kpiMetrics.ahorroAnualUSD)}/año
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Consolidado Ruta 0:{' '}
                <strong className="text-white">USD 2.04M</strong> ·{' '}
                <strong className="text-emerald-400">ROI 2,617%</strong>
              </p>
            </div>
            <div className="pt-3 border-t border-amber-500/20 flex items-center justify-between text-xs">
              <span className="text-emerald-400 font-bold">
                ~18,240 h/año liberadas
              </span>
              <span className="text-amber-300">Inv. $75k/año</span>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* PESTAÑA 1: PEOPLE ANALYTICS & DIAGNÓSTICO (280)                   */}
        {/* ================================================================= */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Fila 1: Gráfico Rotación Anual vs <90d por Departamento + Tarjeta Diagnóstico */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                <div className="mb-4">
                  <h2 className="text-base font-bold text-white">
                    Turnover Anual (%) vs. Rotación Primeros 90 Días (%) por
                    Departamento
                  </h2>
                  <p className="text-xs text-slate-400">
                    Haz clic en una barra para filtrar el diagnóstico
                    departamental y la cohorte de alerta temprana
                  </p>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={DEPARTAMENTOS_DATA}
                      margin={{ top: 10, right: 20, left: 0, bottom: 15 }}
                      onClick={(state) => {
                        if (state?.activeTooltipIndex != null) {
                          const idx = Number(state.activeTooltipIndex);
                          if (!Number.isNaN(idx) && DEPARTAMENTOS_DATA[idx]) {
                            const clicked =
                              DEPARTAMENTOS_DATA[idx].departamento;
                            setSelectedDept((prev) =>
                              prev === clicked ? 'TODOS' : clicked
                            );
                          }
                        }
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#1e293b"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="departamento"
                        stroke="#cbd5e1"
                        fontSize={10}
                        interval={0}
                        angle={-15}
                        textAnchor="end"
                      />
                      <YAxis
                        stroke="#94a3b8"
                        fontSize={11}
                        tickFormatter={(v: number) => `${v}%`}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(245, 158, 11, 0.08)' }}
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                        formatter={(val, name) => {
                          const num = Number(
                            Array.isArray(val) ? val[0] : val ?? 0
                          );
                          return [`${num.toFixed(1)}%`, String(name ?? 'Tasa')];
                        }}
                      />
                      <Legend
                        wrapperStyle={{ fontSize: '11px', paddingTop: '12px' }}
                      />
                      <Bar
                        dataKey="turnoverAnualPct"
                        name="Turnover Anual (%)"
                        fill="#f59e0b"
                        radius={[6, 6, 0, 0]}
                        className="cursor-pointer"
                      />
                      <Bar
                        dataKey="turnover90dPct"
                        name="Turnover Primeros 90 Días (%)"
                        fill="#f43f5e"
                        radius={[6, 6, 0, 0]}
                        className="cursor-pointer"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Panel Lateral: Diagnóstico Departamental & Señales Predictivas */}
              <div className="lg:col-span-5 bg-slate-900 border border-amber-500/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Diagnóstico People Analytics
                    </span>
                    {selectedDept !== 'TODOS' && (
                      <button
                        type="button"
                        onClick={() => setSelectedDept('TODOS')}
                        className="text-xs text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                      >
                        Ver toda la empresa (280)
                      </button>
                    )}
                  </div>

                  {selectedDeptObj ? (
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-white">
                        {selectedDeptObj.departamento} (
                        {selectedDeptObj.dotacionActiva} activos)
                      </h3>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                          <span className="text-slate-400 block">
                            Turnover Anual
                          </span>
                          <strong className="text-amber-400 text-sm">
                            {selectedDeptObj.turnoverAnualPct}%
                          </strong>
                        </div>
                        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                          <span className="text-slate-400 block">
                            Rotación &lt;90d
                          </span>
                          <strong className="text-rose-400 text-sm">
                            {selectedDeptObj.turnover90dPct}%
                          </strong>
                        </div>
                        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                          <span className="text-slate-400 block">
                            eNPS Actual
                          </span>
                          <strong className="text-sky-400 text-sm">
                            +{selectedDeptObj.enpsActual}
                          </strong>
                        </div>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                        {selectedDeptObj.diagnosticoClave}
                      </p>
                      {selectedDeptObj.notaAuditoria && (
                        <p className="text-[11px] text-amber-300 italic">
                          * Auditoría de calidad de datos:{' '}
                          {selectedDeptObj.notaAuditoria}.
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-white">
                        Hallazgo Central: 71.9% de las 64 Bajas No Son
                        Salariales
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        El <strong>40.6%</strong> responde a líderes recién
                        ascendidos sin herramientas de feedback y el{' '}
                        <strong>31.3%</strong> a sobrecarga manual en Excel/ERP.
                        Solo el <strong>17.2%</strong> se debe a ofertas
                        salariales externas.
                      </p>
                    </div>
                  )}
                </div>

                {/* 2 Tarjetas de Correlación Estadística */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-800">
                  <div className="bg-rose-950/25 border border-rose-500/30 rounded-xl p-3">
                    <span className="text-[10px] font-extrabold uppercase text-rose-400 block">
                      Correlación Ausentismo (r = +0.74)
                    </span>
                    <div className="text-sm font-extrabold text-white mt-1">
                      14.9 días vs. 4.4 días
                    </div>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      +238% más ausentismo en quienes renuncian (picos de
                      18–22d).
                    </p>
                  </div>
                  <div className="bg-sky-950/25 border border-sky-500/30 rounded-xl p-3">
                    <span className="text-[10px] font-extrabold uppercase text-sky-400 block">
                      Correlación eNPS (r = -0.68)
                    </span>
                    <div className="text-sm font-extrabold text-white mt-1">
                      3.3 / 10 vs. 6.9 / 10
                    </div>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Notas eNPS &le;4 anticipan fuga silenciosa en &lt;60 días.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fila 2: Causas de Salida (64 Bajas) + Análisis de Sentimiento de Clima */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Causas de Desvinculación */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                <h3 className="text-base font-bold text-white mb-1">
                  Causas de Desvinculación Auditadas (64 Bajas Último Año)
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  Distribución real extraída de entrevistas de salida y
                  registros de RR. HH.
                </p>
                <div className="space-y-3">
                  {CAUSAS_SALIDA_DATA.map((item) => (
                    <div
                      key={item.id}
                      className="bg-slate-950 border border-slate-800 rounded-xl p-3.5"
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-bold text-white">
                          {item.causa}
                        </span>
                        <span className="font-extrabold text-amber-400 shrink-0 ml-2">
                          {item.bajasCount} bajas ({item.porcentaje}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${item.porcentaje}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1.5">
                        Foco principal: {item.areasPrincipales}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Análisis de Sentimiento NLP de la Encuesta de Clima */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">
                    Análisis de Sentimiento NLP — Encuesta de Clima Laboral
                  </h3>
                  <p className="text-xs text-slate-400 mb-2">
                    Clústeres semánticos identificados sobre comentarios
                    abiertos de colaboradores
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-4">
                  <div className="sm:col-span-5 h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={SENTIMIENTO_CLIMA_DATA}
                          dataKey="porcentaje"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={75}
                          paddingAngle={3}
                        >
                          {SENTIMIENTO_CLIMA_DATA.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            borderColor: '#334155',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                          formatter={(val, name) => {
                            const num = Number(
                              Array.isArray(val) ? val[0] : val ?? 0
                            );
                            return [`${num}%`, String(name ?? 'Sentimiento')];
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="sm:col-span-7 space-y-2.5">
                    {SENTIMIENTO_CLIMA_DATA.map((sent) => (
                      <div
                        key={sent.name}
                        className="bg-slate-950 p-3 rounded-xl border border-slate-800/90 text-xs"
                      >
                        <div className="flex items-center gap-2 font-bold text-white mb-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: sent.color }}
                          />
                          <span>{sent.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-relaxed">
                          {sent.detalle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Fila 3: Tabla de Cohorte de Alerta Temprana Anonimizada (TB-001 a TB-280) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-base font-bold text-white">
                    Radar de Alerta Temprana Anonimizado (
                    {filteredCohort.length} casos representativos de TB-001 a
                    TB-280)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Disparador preventivo HRBP (Ausentismo &gt;8 días o eNPS
                    &le;5) · Cumplimiento Ley 31814 y Ley 21.719
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setSearchTerm(e.target.value)
                      }
                      placeholder="Buscar ID (TB-041), rol o señal..."
                      className="bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <select
                    value={riskFilter}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setRiskFilter(
                        e.target.value as 'ALL' | 'Alto' | 'Medio' | 'Bajo'
                      )
                    }
                    className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    <option value="ALL">Todos los niveles de riesgo</option>
                    <option value="Alto">
                      Riesgo Alto (&lt;90d / &gt;10d aus.)
                    </option>
                    <option value="Medio">Riesgo Medio (8–10d aus.)</option>
                    <option value="Bajo">Benchmark Retención</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider">
                      <th className="py-3 px-3">ID Anónimo</th>
                      <th className="py-3 px-3">Departamento / Rol</th>
                      <th className="py-3 px-3">Antigüedad</th>
                      <th className="py-3 px-3 text-center">Ausentismo</th>
                      <th className="py-3 px-3 text-center">eNPS</th>
                      <th className="py-3 px-3">Riesgo</th>
                      <th className="py-3 px-3 text-center">
                        Intervención HITL
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {filteredCohort.map((col) => (
                      <tr
                        key={col.idAnonimo}
                        className="hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-3 px-3 font-mono font-bold text-amber-400">
                          {col.idAnonimo}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-bold text-white">
                            {col.departamento}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {col.rol} · {col.modalidad}
                          </div>
                        </td>
                        <td className="py-3 px-3 text-slate-300">
                          {col.antiguedadDias} días{' '}
                          {col.antiguedadDias <= 90 && (
                            <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                              &lt;90d
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-center font-bold text-white">
                          {col.ausentismoDias} d/año
                        </td>
                        <td className="py-3 px-3 text-center font-bold text-sky-400">
                          {col.enpsIndividual}/10
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-md font-bold ${
                              col.riesgoNivel === 'Alto'
                                ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                                : col.riesgoNivel === 'Medio'
                                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                                : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            }`}
                          >
                            {col.riesgoNivel}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => setActiveColaboradorModal(col)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors cursor-pointer"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            Protocolo HRBP
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* PESTAÑA 2: SIMULADOR SBI & ROLEPLAY LIDERAZGO                     */}
        {/* ================================================================= */}
        {activeTab === 'simulador_sbi' && (
          <div className="space-y-6">
            {/* Selector de los 4 Perfiles Críticos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {PERFILES_SBI_DATA.map((perfil) => (
                <button
                  key={perfil.id}
                  type="button"
                  onClick={() => {
                    setSelectedPerfilId(perfil.id);
                    setActiveTurnStep(3);
                    setShowEvaluationReport(true);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedPerfilId === perfil.id
                      ? 'bg-slate-900 border-amber-500 shadow-lg shadow-amber-500/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block mb-1">
                    {perfil.codigo}
                  </span>
                  <div className="text-sm font-bold text-white">
                    {perfil.nombre}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {perfil.cargoArea}
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] text-rose-300 font-medium">
                    {perfil.actitudInicial}
                  </div>
                </button>
              ))}
            </div>

            {/* Simulador Interactivo SBI + Rúbrica EVALUAR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Conversación Paso a Paso (7 columnas) */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Práctica Deliberada · Modelo Situación – Comportamiento –
                      Impacto
                    </span>
                    <h2 className="text-base font-bold text-white mt-1.5">
                      Roleplay Activo: {activePerfilSBI.nombre} (
                      {activePerfilSBI.antiguedad})
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTurnStep(1);
                        setShowEvaluationReport(false);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reiniciar Turnos
                    </button>
                    {activeTurnStep < 3 && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveTurnStep((prev) => Math.min(3, prev + 1))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-xs font-bold text-slate-950 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Siguiente Turno ({activeTurnStep}/3)
                      </button>
                    )}
                  </div>
                </div>

                {/* Contexto del Perfil */}
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-2">
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-white">Contexto del caso:</strong>{' '}
                    {activePerfilSBI.contextoOperativo}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activePerfilSBI.indicadoresCriticos.map((ind) => (
                      <span
                        key={ind}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[11px] font-semibold text-amber-300"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Turnos de Intercambio */}
                <div className="space-y-3.5">
                  {activePerfilSBI.transcripcionSBI
                    .slice(0, activeTurnStep)
                    .map((t) => (
                      <div key={t.turno} className="space-y-2">
                        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 text-xs">
                          <span className="text-[10px] font-extrabold uppercase text-amber-400 block mb-1">
                            Turno {t.turno} · Líder ({t.liderEtiqueta}):
                          </span>
                          <p className="text-slate-100 leading-relaxed">
                            &ldquo;{t.liderMensaje}&rdquo;
                          </p>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs ml-4">
                          <span className="text-[10px] font-extrabold uppercase text-sky-400 block mb-1">
                            Respuesta {activePerfilSBI.nombre} (Simulador):
                          </span>
                          <p className="text-slate-300 italic leading-relaxed">
                            &ldquo;{t.colaboradorRespuesta}&rdquo;
                          </p>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Botón Comando EVALUAR */}
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    Entorno psicológico seguro · 0 datos personales reales
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowEvaluationReport(true)}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer"
                  >
                    Ejecutar Comando EVALUAR
                  </button>
                </div>
              </div>

              {/* Panel Derecho: Rúbrica EVALUAR + System Prompt Maestro (5 columnas) */}
              <div className="lg:col-span-5 space-y-6">
                {showEvaluationReport && (
                  <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-md text-xs font-extrabold uppercase bg-emerald-500/20 text-emerald-300">
                        Reporte Automático · EVALUAR
                      </span>
                      <span className="text-xl font-extrabold text-emerald-400">
                        {activePerfilSBI.evaluacion.puntajeGlobal}
                      </span>
                    </div>

                    <div className="text-xs font-bold text-white">
                      {activePerfilSBI.evaluacion.nivelMaestria}
                    </div>

                    <div className="space-y-2">
                      {activePerfilSBI.evaluacion.criterios.map((crit) => (
                        <div
                          key={crit.nombre}
                          className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs"
                        >
                          <div className="flex justify-between font-bold text-slate-200">
                            <span>{crit.nombre}</span>
                            <span className="text-amber-400">
                              {crit.puntaje}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {crit.detalle}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1.5">
                      <span className="font-bold text-emerald-400 block">
                        Fortalezas &amp; Mejora Continua:
                      </span>
                      {activePerfilSBI.evaluacion.fortalezas.map((f) => (
                        <p key={f} className="text-[11px] text-slate-300">
                          ✓ {f}
                        </p>
                      ))}
                      {activePerfilSBI.evaluacion.mejorasPrompt.map((m) => (
                        <p key={m} className="text-[11px] text-amber-300">
                          → {m}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* System Prompt Maestro Copiable */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                      <FileText className="w-4 h-4" /> System Prompt: Liderazgo
                      SBI Coach
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 hover:border-amber-500 text-xs font-semibold text-amber-400 cursor-pointer"
                    >
                      {copiedPrompt ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedPrompt ? 'Copiado' : 'Copiar Prompt'}
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800 max-h-44 overflow-y-auto whitespace-pre-line leading-relaxed">
                    {MASTER_SBI_SYSTEM_PROMPT}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* PESTAÑA 3: PLAN 90 DÍAS, ROI & GOBERNANZA                         */}
        {/* ================================================================= */}
        {activeTab === 'plan_gobernanza' && (
          <div className="space-y-6">
            {/* Hoja de Ruta de Intervención a 90 Días (4 Fases) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    Plan de Intervención Accionable · Taranis Black
                  </span>
                  <h2 className="text-base font-bold text-white mt-2">
                    Hoja de Ruta a 90 Días para Retención Temprana y
                    Recuperación de eNPS
                  </h2>
                </div>
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4" /> Conducción presencial por
                  HRBPs y Líderes Directos
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  {
                    phase: 'DÍAS 1–30 · QUICK WIN',
                    title: 'Certificación Simulador SBI',
                    desc: '28 líderes recién ascendidos (CX, Comercial B2B, Ops) aprueban 3 prácticas con >=8.5/10 y eliminan broncas en WhatsApp.',
                    meta: 'Meta: 100% certificados · -60% conflictos',
                    border: 'border-t-amber-500',
                  },
                  {
                    phase: 'DÍAS 15–45 · ONBOARDING',
                    title: 'Primeros 90 Días Blindados',
                    desc: 'Playbooks digitales asistidos por IA, mentoría par y check-ins estructurados en días 15, 30, 60 y 90 para nuevos ingresos.',
                    meta: 'Meta: Rotación <90d de 23.4% a <12%',
                    border: 'border-t-emerald-500',
                  },
                  {
                    phase: 'DÍAS 30–60 · PREDICTIVO',
                    title: 'Alerta Temprana Ausentismo',
                    desc: 'Alerta confidencial al HRBP al superar 8 días de ausentismo o pulso eNPS <=5 para entrevista preventiva de escucha.',
                    meta: 'Meta: Ausentismo riesgo <6 días/año',
                    border: 'border-t-sky-500',
                  },
                  {
                    phase: 'DÍAS 45–90 · SINERGIA RUTA 0',
                    title: 'Automatización CRM + OCR',
                    desc: 'Eliminar >4h/día de copia manual en Excel/ERP en Ventas y CX, acompañado de revisión competitiva de bandas variables.',
                    meta: 'Meta: eNPS >+50 · Ahorro >$380k/año',
                    border: 'border-t-purple-500',
                  },
                ].map((step) => (
                  <div
                    key={step.phase}
                    className={`bg-slate-950 border border-slate-800 border-t-4 ${step.border} rounded-xl p-4 flex flex-col justify-between`}
                  >
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1.5">
                        {step.phase}
                      </span>
                      <h3 className="text-sm font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed mb-3">
                        {step.desc}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-800 text-[11px] font-bold text-emerald-400">
                      {step.meta}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulador Interactivo ROI de Retención + Gobernanza Ética */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Simulador ROI de Retención (6 columnas) */}
              <div className="lg:col-span-6 bg-slate-900 border border-amber-500/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 mb-2">
                    <Sliders className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Simulador de Sensibilidad · Retención y eNPS
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Impacto Financiero por Reducción de Rotación Temprana
                  </h3>

                  <div className="space-y-4 mt-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                    {/* Slider 1 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-300">
                          Meta rotación temprana (0–90 días):
                        </span>
                        <span className="text-emerald-400 font-bold">
                          {simTargetTurnover90d.toFixed(1)}% (desde 23.4%)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={8}
                        max={16}
                        step={0.5}
                        value={simTargetTurnover90d}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setSimTargetTurnover90d(Number(e.target.value))
                        }
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                    </div>

                    {/* Slider 2 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-300">
                          Líderes certificados en Simulador SBI:
                        </span>
                        <span className="text-amber-400 font-bold">
                          {simCertifiedLeaders} líderes
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={40}
                        step={2}
                        value={simCertifiedLeaders}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setSimCertifiedLeaders(Number(e.target.value))
                        }
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>

                    {/* Slider 3 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-300">
                          Costo promedio reemplazo + curva onboarding:
                        </span>
                        <span className="text-sky-400 font-bold">
                          {formatUSD(simReplacementCost)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={6000}
                        max={15000}
                        step={500}
                        value={simReplacementCost}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setSimReplacementCost(Number(e.target.value))
                        }
                        className="w-full accent-sky-500 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        Salidas Evitadas / Año
                      </span>
                      <span className="text-xl font-extrabold text-white mt-1 block">
                        {simulatorResults.preventedExitsYear} colaboradores
                      </span>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        Ahorro Retención Ruta 3
                      </span>
                      <span className="text-xl font-extrabold text-emerald-400 mt-1 block">
                        {formatUSD(simulatorResults.annualRetentionSavings)}
                      </span>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        eNPS Proyectado
                      </span>
                      <span className="text-xl font-extrabold text-amber-400 mt-1 block">
                        +{simulatorResults.projectedENPS} pts
                      </span>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        Payback Estimado
                      </span>
                      <span className="text-xl font-extrabold text-sky-400 mt-1 block">
                        ~{simulatorResults.paybackDays} días
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                  <span>Portafolio Consolidado Ruta 0 (Año 1):</span>
                  <span className="font-bold text-emerald-400">
                    USD 2.04M (ROI 2,617%)
                  </span>
                </div>
              </div>

              {/* Gobernanza Ética, Privacidad de Datos y Marco Legal (6 columnas) */}
              <div className="lg:col-span-6 bg-slate-900 border border-sky-500/30 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-sky-400" />
                    Gobernanza Ética, Privacidad Laboral y Marco Legal
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="font-bold text-sky-400 block mb-1">
                        Cumplimiento Legal Regional (Perú y Chile)
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        Operación alineada a la{' '}
                        <strong>
                          Ley N° 31814 de Perú (D.S. 115-2025-PCM)
                        </strong>{' '}
                        y la <strong>Ley N° 21.719 de Chile</strong>: protección
                        reforzada de datos sensibles de trabajadores,
                        prohibición de decisiones automatizadas de despido o
                        evaluación disciplinaria, y derecho a explicación
                        humana.
                      </p>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="font-bold text-amber-400 block mb-1">
                        Anonimización Estricta y Mitigación de Sesgos
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        Toda la base de People Analytics opera exclusivamente
                        mediante identificadores disociados (
                        <strong>TB-001 a TB-280</strong>). Se audita
                        trimestralmente que las alertas de retención no
                        penalicen modalidad híbrida/remota, género ni edad.
                      </p>
                    </div>
                    <div className="bg-emerald-950/25 p-3.5 rounded-xl border border-emerald-500/30">
                      <span className="font-bold text-emerald-400 block mb-1">
                        Supervisión Human-in-the-Loop (HRBP + Líderes)
                      </span>
                      <p className="text-slate-200 leading-relaxed">
                        La IA funciona como copiloto de entrenamiento (Simulador
                        SBI) y radar estadístico preventivo, pero cada
                        entrevista de escucha, plan de carrera o feedback 1:1 es
                        conducido presencialmente por personas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* =================================================================== */}
      {/* MODAL DE PROTOCOLO HRBP HUMAN-IN-THE-LOOP POR COLABORADOR ANÓNIMO   */}
      {/* =================================================================== */}
      {activeColaboradorModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">
                    {activeColaboradorModal.idAnonimo}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {activeColaboradorModal.departamento} ·{' '}
                    {activeColaboradorModal.modalidad}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1">
                  {activeColaboradorModal.rol}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveColaboradorModal(null)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block">Antigüedad</span>
                <span className="text-base font-extrabold text-white mt-0.5 block">
                  {activeColaboradorModal.antiguedadDias} días
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block">Ausentismo Anual</span>
                <span className="text-base font-extrabold text-rose-400 mt-0.5 block">
                  {activeColaboradorModal.ausentismoDias} días
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block">Pulso eNPS</span>
                <span className="text-base font-extrabold text-sky-400 mt-0.5 block">
                  {activeColaboradorModal.enpsIndividual} / 10
                </span>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs">
              <span className="font-bold text-amber-400 block mb-1">
                Señal Temprana Detectada (People Analytics):
              </span>
              <p className="text-slate-300 leading-relaxed">
                {activeColaboradorModal.senalTemprana}
              </p>
            </div>

            <div className="bg-emerald-950/25 border border-emerald-500/30 p-3.5 rounded-xl text-xs">
              <span className="font-bold text-emerald-400 uppercase flex items-center gap-1.5 mb-1">
                <CheckCircle2 className="w-4 h-4" /> Protocolo de Intervención
                HRBP (Human-in-the-Loop):
              </span>
              <p className="text-slate-200 leading-relaxed">
                {activeColaboradorModal.protocoloHRBP}
              </p>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setActiveColaboradorModal(null)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
              >
                Cerrar Ficha Preventiva
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* FOOTER DE TRAZABILIDAD                                              */}
      {/* =================================================================== */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-8 py-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span>
            Gobernanza IA: Ley 31814 (Perú) · Ley 21.719 (Chile) · Anonimización
            TB-001–TB-280 · Control Human-in-the-Loop
          </span>
        </div>
        <div>
          Taranis Black · People Analytics &amp; SBI Leadership AI Command
          Center (Ruta 3 TypeScript) · Hugo Velarde
        </div>
      </footer>
    </div>
  );
}

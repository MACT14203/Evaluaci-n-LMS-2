window.PILOT_FORM_SECTIONS = [
  {
    "id": 1,
    "title": "Información del participante",
    "description": "Identifica a la persona que completó el curso y la fecha de la prueba.",
    "icon": "person",
    "questions": [
      {
        "id": 1,
        "text": "Nombre y apellidos.",
        "type": "text",
        "options": [],
        "required": true,
        "automatic": true
      },
      {
        "id": 2,
        "text": "Puesto o área de trabajo.",
        "type": "text",
        "options": [],
        "required": true
      },
      {
        "id": 3,
        "text": "Fecha en que completó el curso.",
        "type": "date",
        "options": [],
        "required": true,
        "automatic": true
      }
    ]
  },
  {
    "id": 2,
    "title": "Equipo y conexión utilizada",
    "description": "Registra el equipo y las condiciones tecnológicas utilizadas durante todo el curso.",
    "icon": "devices",
    "questions": [
      {
        "id": 4,
        "text": "¿Qué equipo utilizó para completar el curso?",
        "type": "radio",
        "options": [
          "Computadora de escritorio",
          "Computadora portátil",
          "Tableta",
          "Teléfono celular",
          "Otro"
        ],
        "required": true
      },
      {
        "id": 5,
        "text": "¿Qué sistema operativo utilizó?",
        "type": "radio",
        "options": [
          "Windows",
          "macOS",
          "iOS",
          "Android",
          "ChromeOS",
          "Otro",
          "No lo sé"
        ],
        "required": true
      },
      {
        "id": 6,
        "text": "¿Qué navegador utilizó?",
        "type": "radio",
        "options": [
          "Google Chrome",
          "Safari",
          "Microsoft Edge",
          "Mozilla Firefox",
          "Otro",
          "No lo sé"
        ],
        "required": true
      },
      {
        "id": 7,
        "text": "¿Qué tipo de conexión utilizó principalmente?",
        "type": "radio",
        "options": [
          "Wi-Fi",
          "Cable de internet",
          "Datos móviles",
          "Red del lugar de trabajo",
          "Otro",
          "No lo sé"
        ],
        "required": true
      }
    ]
  },
  {
    "id": 3,
    "title": "Registro de duración",
    "description": "Esta información se completa automáticamente con el cronómetro utilizado mientras tomó el curso.",
    "icon": "timer",
    "questions": [
      {
        "id": 8,
        "text": "Hora en que comenzó el curso.",
        "type": "time",
        "options": [],
        "required": true,
        "automatic": true
      },
      {
        "id": 9,
        "text": "Hora en que finalizó el curso y su examen.",
        "type": "time",
        "options": [],
        "required": true,
        "automatic": true
      },
      {
        "id": 10,
        "text": "Tiempo activo dedicado al curso.",
        "type": "duration",
        "options": [],
        "required": true,
        "automatic": true
      },
      {
        "id": 11,
        "text": "Tiempo total registrado en pausa.",
        "type": "duration",
        "options": [],
        "required": true,
        "automatic": true
      },
      {
        "id": 12,
        "text": "Cantidad de pausas o interrupciones registradas.",
        "type": "number",
        "options": [],
        "required": true,
        "automatic": true
      }
    ]
  },
  {
    "id": 4,
    "title": "Facilidad de uso de la plataforma",
    "description": "Evalúa solamente la experiencia tecnológica de acceder y navegar por TalentLMS.",
    "icon": "navigation",
    "questions": [
      {
        "id": 13,
        "text": "Fue fácil acceder al curso, identificar por dónde comenzar y avanzar entre las secciones.",
        "type": "scale5",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 14,
        "text": "Los botones, menús, instrucciones de navegación e indicador de progreso fueron claros e intuitivos.",
        "type": "scale5",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ]
  },
  {
    "id": 5,
    "title": "Calidad de la presentación",
    "description": "Considera legibilidad, organización visual, tamaño de texto, imágenes, diapositivas y consistencia del diseño.",
    "icon": "presentation",
    "questions": [
      {
        "id": 15,
        "text": "Los textos, imágenes, diapositivas y elementos visuales se presentaron de forma clara, legible y profesional.",
        "type": "scale5",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ]
  },
  {
    "id": 6,
    "title": "Videos y narraciones",
    "description": "Evalúa únicamente la reproducción, duración, ritmo, claridad de audio y visibilidad de los videos.",
    "icon": "video",
    "questions": [
      {
        "id": 16,
        "text": "Los videos y narraciones tuvieron una duración, ritmo, volumen y claridad adecuados para el equipo utilizado.",
        "type": "scale5",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ]
  },
  {
    "id": 7,
    "title": "Funcionamiento técnico",
    "description": "Evalúa carga, reproducción, adaptación de pantalla, botones, actividades y estabilidad de la plataforma.",
    "icon": "technical",
    "questions": [
      {
        "id": 17,
        "text": "El curso se visualizó y pudo completarse cómodamente en el equipo utilizado.",
        "type": "scale5",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 18,
        "text": "Los módulos, videos, botones, documentos y actividades cargaron y respondieron correctamente.",
        "type": "scale5",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 19,
        "text": "Describa la principal dificultad tecnológica que experimentó. Indique la sección o el momento en que ocurrió.",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 20,
        "text": "¿Qué mejora tecnológica recomienda antes de utilizar el curso con todos los empleados?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ]
  }
];

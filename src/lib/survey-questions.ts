import { z } from 'zod';

export const countries = [
  "El Salvador",
  "Guatemala",
  "Honduras",
  "Nicaragua",
"Costa Rica",
  "Panama"
];

export const departments: { [key: string]: string[] } = {
  "El Salvador": ["Ahuachapán", "Cabañas", "Chalatenango", "Cuscatlán", "La Libertad", "La Paz", "La Unión", "Morazán", "San Miguel", "San Salvador", "San Vicente", "Santa Ana", "Sonsonate", "Usulután"],
  "Guatemala": ["Alta Verapaz", "Baja Verapaz", "Chimaltenango", "Chiquimula", "El Progreso", "Escuintla", "Guatemala", "Huehuetenango", "Izabal", "Jalapa", "Jutiapa", "Petén", "Quetzaltenango", "Quiché", "Retalhuleu", "Sacatepéquez", "San Marcos", "Santa Rosa", "Sololá", "Suchitepéquez", "Totonicapán", "Zacapa"],
  "Honduras": ["Atlántida", "Choluteca", "Colón", "Comayagua", "Copán", "Cortés", "El Paraíso", "Francisco Morazán", "Gracias a Dios", "Intibucá", "Islas de la Bahía", "La Paz", "Lempira", "Ocotepeque", "Olancho", "Santa Bárbara", "Valle", "Yoro"],
  "Nicaragua": ["Boaco", "Carazo", "Chinandega", "Chontales", "Estelí", "Granada", "Jinotega", "León", "Madriz", "Managua", "Masaya", "Matagalpa", "Nueva Segovia", "Río San Juan", "Rivas", "Costa Caribe Norte", "Costa Caribe Sur"],
  "Costa Rica": ["Alajuela", "Cartago", "Guanacaste", "Heredia", "Limón", "Puntarenas", "San José"],
  "Panama": ["Bocas del Toro", "Chiriquí", "Coclé", "Colón", "Darién", "Herrera", "Los Santos", "Panamá", "Veraguas", "Panamá Oeste", "Emberá", "Guna Yala", "Ngäbe-Buglé"],
};


export const userInfoSchema = z.object({
  email: z.string().email("Por favor, ingrese una dirección de correo electrónico válida."),
  country: z.string().min(1, "Por favor, seleccione un país."),
  department: z.string().min(1, "Por favor, seleccione un departamento."),
});

export type UserInfo = z.infer<typeof userInfoSchema>;

export type Question = {
  id: string;
  type: 'userInfo' | 'rating' | 'single-choice' | 'multiple-choice' | 'text';
  question: string;
  description?: string;
  options?: string[];
  schema: z.ZodTypeAny;
  next?: (value: any) => string | null;
};

const categories = [
    'Tecnología',
    'Zapatos',
    'Hogar',
    'Línea blanca',
    'Maquillaje',
    'Ropa',
    'Ferretería',
    'Otros',
];

export const surveyQuestions: Question[] = [
  {
    id: 'userInfo',
    type: 'userInfo',
    question: 'Conozcámonos un poco',
    description: 'Necesitamos información básica para comenzar.',
    schema: userInfoSchema,
  },
  {
    id: 'seenPromotions',
    type: 'multiple-choice',
    question: '¿Usted ha visto alguna de las siguientes promociones?',
    options: ['Black Month', 'Black Friday', 'Ciber Monday', 'Black Week', 'Black Weekend', 'Otros'],
    schema: z.array(z.string()).min(1, 'Por favor, seleccione al menos una opción.'),
  },
  {
    id: 'promotionBrands',
    type: 'text',
    question: '¿Cuáles son las marcas o establecimientos donde ha visto estos tipos de publicidad sobre promociones?',
    schema: z.string().min(3, 'Por favor, ingrese al menos una marca o establecimiento.'),
  },
  {
    id: 'promotionCategories',
    type: 'multiple-choice',
    question: '¿Cuáles son las categorías o productos en las que ha visto estas promociones?',
    options: categories,
    schema: z.array(z.string()).min(1, 'Por favor, seleccione al menos una categoría.'),
  },
  {
    id: 'consideringPurchase',
    type: 'single-choice',
    question: '¿Usted está considerando comprar algún producto de cara a las promociones que ha visto o escuchado?',
    options: ['Sí', 'No'],
    schema: z.string({ required_error: 'Por favor, seleccione una opción.' }),
    next: (value: string) => (value === 'Sí' ? 'purchaseCategories' : 'communicationChannels'),
  },
  {
    id: 'purchaseCategories',
    type: 'multiple-choice',
    question: '¿Qué categorías o productos está considerando para comprar y así aprovechar ofertas?',
    options: categories,
    schema: z.array(z.string()).min(1, 'Por favor, seleccione al menos una categoría.'),
    next: () => 'communicationChannels',
  },
  {
    id: 'communicationChannels',
    type: 'multiple-choice',
    question: '¿Por qué medios de comunicación usted se entera de estas promociones?',
    options: ['Redes sociales', 'Centros comerciales', 'Rótulos en vía pública', 'Publicidad en el establecimiento', 'Email', 'YouTube'],
    schema: z.array(z.string()).min(1, 'Por favor, seleccione al menos un medio.'),
  },
  {
    id: 'visitedMall',
    type: 'single-choice',
    question: '¿Usted ha visitado en los últimos 30 días, algún centro comercial?',
    options: ['Sí', 'No'],
    schema: z.string({ required_error: 'Por favor, seleccione una opción.' }),
    next: (value: string) => (value === 'Sí' ? 'madePurchase' : 'noVisitReason'),
  },
  {
    id: 'madePurchase',
    type: 'single-choice',
    question: '¿Realizó alguna compra?',
    options: ['Sí', 'No'],
    schema: z.string({ required_error: 'Por favor, seleccione una opción.' }),
    next: (value: string) => (value === 'Sí' ? 'purchaseCategory' : 'noPurchaseReasonMall'),
  },
  {
    id: 'purchaseCategory',
    type: 'multiple-choice',
    question: '¿Qué categoría compró?',
    options: categories,
    schema: z.array(z.string()).min(1, 'Por favor, seleccione la categoría de su compra.'),
    next: () => null, // This is a branching end
  },
  {
    id: 'noPurchaseReasonMall',
    type: 'text',
    question: '¿Podría compartir el motivo principal por el cual decidió no realizar la compra durante su visita?',
    description: 'Su respuesta nos ayuda a mejorar la experiencia en nuestros establecimientos.',
    schema: z.string().min(10, 'Por favor, describa el motivo principal (mínimo 10 caracteres).'),
    next: ()=> null,
  },
  {
    id: 'noVisitReason',
    type: 'text',
    question: '¿Por qué razón no ha visitado un centro comercial?',
    schema: z.string().min(5, 'Por favor, explique brevemente la razón.'),
    next: () => null, // This is a branching end
  },
];

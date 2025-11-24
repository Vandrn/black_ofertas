"use server";

import { BigQuery } from '@google-cloud/bigquery';

async function getBigQueryClient() {
  // CORRECCIÓN CLAVE: Usar el projectId de Producción (PRD) para la escritura remota.
  const bigquery = new BigQuery({ projectId: 'adoc-bi-prd' }); // <--- Modificado
  return bigquery;
}

export async function submitSurvey(data: any) {
  console.log("Survey data received:", data);

  const bigquery = await getBigQueryClient();

  const [datasetId, tableId] = "prd_ext_desarrollo.Des01_Ventas".split('.');

  // Mapeo de los datos del formulario al esquema de la tabla de BigQuery
  // Aseguramos que todos los campos tengan un valor definido, usando null como default.
  const row = {
    id: Date.now(), // Genera un ID único basado en el timestamp
    correo: data.userInfo?.email ?? null,
    pais: data.userInfo?.country ?? null,
    departamento: data.userInfo?.department ?? null,
    promos: data.seenPromotions?.join(', ') ?? null, 
    marcas: data.promotionBrands ?? null,
    cat_vistas: data.promotionCategories?.join(', ') ?? null,
    comprar_producto: data.consideringPurchase ?? null,
    cat_comprar: data.purchaseCategories?.join(', ') ?? null,
    medios: data.communicationChannels?.join(', ') ?? null,
    visita_mall: data.visitedMall ?? null,
    compro_mall: data.madePurchase ?? null,
    cat_comprar_mall: data.purchaseCategory?.join(', ') ?? null,
    razon_mall: data.noVisitReason ?? null,
    razon_no_compra_mall: data.noPurchaseReasonMall || null,
  };
  
  console.log("Row to be inserted:", row);

  try {
    // Inserta la fila en la tabla de BigQuery
    await bigquery.dataset(datasetId).table(tableId).insert([row]);
    console.log(`Inserted 1 row into ${datasetId}.${tableId}`);
    return {
      success: true,
      message: "¡Gracias por tus comentarios!",
    };
  } catch (error) {
    console.error("BIGQUERY_INSERT_ERROR:", error);

    // Si hay errores, especialmente sobre los campos, se mostrarán en la consola.
    if ((error as any).name === 'PartialFailureError' && (error as any).errors?.length > 0) {
        console.error("INSERT_ERRORS:", (error as any).errors);
        (error as any).errors.forEach((err: any) => {
          console.error('Row data that failed:', err.row);
          console.error('Field errors:', err.errors);
          err.errors.forEach((fieldError: any) => {
            console.error(`- Field: ${fieldError.location}, Reason: ${fieldError.reason}, Message: ${fieldError.message}`);
          });
        });
    }
    
    return {
      success: false,
      message: "Hubo un error al guardar tu respuesta. Por favor, inténtalo de nuevo.",
    };
  }
}

// Presentation compatibility for the original example dataset only.
const legacy={salary:['Sueldo de ejemplo','Sueldo mensual'],home:['Arriendo · ejemplo','Arriendo'],food:['Supermercado · ejemplo','Supermercado'],transport:['Transporte · ejemplo','Transporte'],services:['Servicios · ejemplo','Servicios'],leisure:['Restaurante · ejemplo','Restaurante'],health:['Farmacia · ejemplo','Farmacia']};
export function displayDescription(t,hasExampleHistory=false){const pair=legacy[t.categoryId];return hasExampleHistory&&pair&&t.description===pair[0]&&t.createdAt===t.updatedAt?pair[1]:t.description}

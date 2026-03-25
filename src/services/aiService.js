export const analyzeTask = (text) => {
  let priority = "baixa";

  if (text.includes("urgente") || text.includes("amanhã")) {
    priority = "alta";
  }

  let category = "pessoal";

  if (text.includes("estudar")) category = "estudo";
  if (text.includes("trabalho")) category = "trabalho";

  return { priority, category };
};
export default class BcbService {
  constructor() {
    this.url =
      "https://olinda.bcb.gov.br/olinda/servico/taxaJuros/versao/v2/odata/TaxasJurosDiariaPorInicioPeriodo?$format=json&$top=50&$filter=Modalidade%20eq%20'Aquisi%C3%A7%C3%A3o%20de%20ve%C3%ADculos%20-%20Prefixado'";
    this.cacheKey = "bcb-rates";
    this.pending = null;
  }

  getVehicleRates() {
    if (!this.pending) {
      this.pending = this.loadRates();
    }
    return this.pending;
  }

  async loadRates() {
    const cached = sessionStorage.getItem(this.cacheKey);
    if (cached !== null) {
      return JSON.parse(cached);
    }

    try {
      const response = await fetch(this.url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      if (data.value.length === 0) {
        return [];
      }

      const latestPeriod = data.value[0].InicioPeriodo;
      const rates = data.value
        .filter((row) => row.InicioPeriodo === latestPeriod)
        .map((row) => ({
          bank: row.InstituicaoFinanceira,
          monthlyRate: row.TaxaJurosAoMes,
          yearlyRate: row.TaxaJurosAoAno,
          position: row.Posicao,
          period: row.InicioPeriodo,
          periodEnd: row.FimPeriodo,
        }));

      sessionStorage.setItem(this.cacheKey, JSON.stringify(rates));
      return rates;
    } catch (error) {
      this.pending = null;
      throw error;
    }
  }
}

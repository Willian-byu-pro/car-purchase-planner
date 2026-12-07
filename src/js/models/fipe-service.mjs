export default class FipeService {
  constructor() {
    this.baseUrl = "https://parallelum.com.br/fipe/api/v1/carros";
    this.cache = {};
  }

  fetchJson(url) {
    if (!this.cache[url]) {
      this.cache[url] = this.request(url);
    }
    return this.cache[url];
  }

  async request(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      delete this.cache[url];
      throw error;
    }
  }

  getBrands() {
    return this.fetchJson(`${this.baseUrl}/marcas`);
  }

  /**
   * TODO: fetch `${this.baseUrl}/marcas/${brandId}/modelos` and return only `data.modelos`.
   * @param {string} brandId
   * @returns {Promise<Array<{ codigo: number, nome: string }>>}
   */
  async getModels(brandId) {
    const data = await this.fetchJson(
      `${this.baseUrl}/marcas/${brandId}/modelos`,
    );
    return data.modelos;
  }

  /**
   * TODO: return this.fetchJson(`${this.baseUrl}/marcas/${brandId}/modelos/${modelId}/anos`);
   * @param {string} brandId
   * @param {string} modelId
   * @returns {Promise<Array<{ codigo: string, nome: string }>>}
   */
  getYears(brandId, modelId) {
    return this.fetchJson(
      `${this.baseUrl}/marcas/${brandId}/modelos/${modelId}/anos`,
    );
  }

  getPrice(brandId, modelId, yearId) {
    return this.fetchJson(
      `${this.baseUrl}/marcas/${brandId}/modelos/${modelId}/anos/${yearId}`,
    );
  }
}

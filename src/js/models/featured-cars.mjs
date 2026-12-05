import { parseBRL } from "../utils/helpers.mjs";

const CACHE_KEY = "cpp-featured-cars";
const ONE_DAY = 24 * 60 * 60 * 1000;

const FEATURED = [
  {
    id: "argo",
    brand: "Fiat",
    name: "Argo",
    trim: "Argo 1.0 6V Flex",
    year: 2024,
    fuel: "Flex",
    type: "hatch",
    paint: "green",
    fipe: { brandId: "21", modelId: "11401", yearId: "2024-5" },
    wiki: "Fiat_Argo",
    price: 64092,
    reference: "dezembro de 2026",
  },
  {
    id: "onix",
    brand: "Chevrolet",
    name: "Onix",
    trim: "Onix Hatch 1.0 12V",
    year: 2027,
    fuel: "Flex",
    type: "hatch",
    paint: "navy",
    fipe: { brandId: "23", modelId: "12322", yearId: "2027-5" },
    wiki: "Chevrolet_Onix",
    price: 93274,
    reference: "dezembro de 2026",
  },
  {
    id: "pulse",
    brand: "Fiat",
    name: "Pulse",
    trim: "Pulse Drive 1.3 Flex",
    year: 2025,
    fuel: "Flex",
    type: "suv",
    paint: "steel",
    fipe: { brandId: "21", modelId: "9648", yearId: "2025-5" },
    wiki: "Fiat_Pulse",
    price: 87871,
    reference: "dezembro de 2026",
  },
  {
    id: "polo",
    brand: "Volkswagen",
    name: "Polo Track",
    trim: "Polo Track 1.0 Flex 12V",
    year: 2025,
    fuel: "Flex",
    type: "hatch",
    paint: "charcoal",
    fipe: { brandId: "59", modelId: "11082", yearId: "2025-5" },
    wiki: "Volkswagen_Polo",
    price: 74593,
    reference: "dezembro de 2026",
  },
  {
    id: "strada",
    brand: "Fiat",
    name: "Strada",
    trim: "Strada Freedom 1.3 CD",
    year: 2024,
    fuel: "Flex",
    type: "pickup",
    paint: "navy",
    fipe: { brandId: "21", modelId: "9111", yearId: "2024-5" },
    wiki: "Fiat_Strada",
    price: 97382,
    reference: "dezembro de 2026",
  },
  {
    id: "corolla",
    brand: "Toyota",
    name: "Corolla",
    trim: "Corolla XEi 2.0 Flex",
    year: 2024,
    fuel: "Flex",
    type: "sedan",
    paint: "green",
    fipe: { brandId: "56", modelId: "5194", yearId: "2024-5" },
    wiki: "Toyota_Corolla",
    price: 133549,
    reference: "dezembro de 2026",
  },
  {
    id: "compass",
    brand: "Jeep",
    name: "Compass",
    trim: "Compass Longitude T270",
    year: 2027,
    fuel: "Hybrid",
    type: "suv",
    paint: "charcoal",
    fipe: { brandId: "29", modelId: "12311", yearId: "2027-6" },
    wiki: "Jeep_Compass",
    price: 175415,
    reference: "dezembro de 2026",
  },
  {
    id: "hrv",
    brand: "Honda",
    name: "HR-V",
    trim: "HR-V EXL 1.5 Flex",
    year: 2024,
    fuel: "Flex",
    type: "suv",
    paint: "steel",
    fipe: { brandId: "25", modelId: "11726", yearId: "2024-5" },
    wiki: "Honda_HR-V",
    price: 132913,
    reference: "dezembro de 2026",
  },
  {
    id: "hb20",
    brand: "Hyundai",
    name: "HB20",
    trim: "HB20 Comfort Plus 1.0 Flex",
    year: 2025,
    fuel: "Flex",
    type: "hatch",
    paint: "steel",
    fipe: { brandId: "26", modelId: "10861", yearId: "2025-5" },
    wiki: "Hyundai_HB20",
    price: 72728,
    reference: "dezembro de 2026",
  },
  {
    id: "tcross",
    brand: "Volkswagen",
    name: "T-Cross",
    trim: "T-Cross 200 TSI 1.0",
    year: 2026,
    fuel: "Flex",
    type: "suv",
    paint: "green",
    fipe: { brandId: "59", modelId: "12172", yearId: "2026-5" },
    wiki: "Volkswagen_T-Cross",
    price: 123672,
    reference: "dezembro de 2026",
  },
];

export default class FeaturedCars {
  constructor(fipeService, imageService) {
    this.fipe = fipeService;
    this.images = imageService;
    this.saved = this.readCache();
    this.cars = FEATURED.map((car) =>
      Object.assign({}, car, this.saved[car.id]),
    );
  }

  getAll() {
    return this.cars;
  }

  readCache() {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  isFresh(car) {
    const entry = this.saved[car.id];
    return entry !== undefined && Date.now() - entry.savedAt < ONE_DAY;
  }

  refresh(onUpdate) {
    return this.loadCar(0, onUpdate);
  }

  async loadCar(index, onUpdate) {
    if (index >= this.cars.length) {
      return;
    }

    const car = this.cars[index];
    if (!this.isFresh(car)) {
      const priceLoaded = await this.loadPrice(car);
      const photoLoaded = await this.loadPhoto(car);
      if (priceLoaded && photoLoaded) {
        this.saved[car.id] = {
          price: car.price,
          reference: car.reference,
          photo: car.photo,
          savedAt: Date.now(),
        };
        localStorage.setItem(CACHE_KEY, JSON.stringify(this.saved));
      }
      onUpdate(car, index);
    }

    await this.loadCar(index + 1, onUpdate);
  }

  async loadPrice(car) {
    try {
      const details = await this.fipe.getPrice(
        car.fipe.brandId,
        car.fipe.modelId,
        car.fipe.yearId,
      );
      car.price = parseBRL(details.Valor);
      car.reference = details.MesReferencia.trim();
      return true;
    } catch (error) {
      return false;
    }
  }

  async loadPhoto(car) {
    try {
      const photo = await this.images.getPhoto(car.wiki);
      if (photo) {
        car.photo = photo;
      }
      return true;
    } catch (error) {
      return false;
    }
  }
}

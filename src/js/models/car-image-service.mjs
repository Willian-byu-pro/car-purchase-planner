const TILE_WIDTH = 250;

export default class CarImageService {
  constructor() {
    this.baseUrl = "https://en.wikipedia.org/api/rest_v1/page/summary";
  }

  async getPhoto(title) {
    const response = await fetch(
      `${this.baseUrl}/${encodeURIComponent(title)}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    const thumbnail = data.thumbnail;
    if (!thumbnail) {
      return null;
    }
    return {
      src: thumbnail.source.replace(
        `/${thumbnail.width}px-`,
        `/${TILE_WIDTH}px-`,
      ),
      fallback: thumbnail.source,
      width: TILE_WIDTH,
      height: Math.round((thumbnail.height * TILE_WIDTH) / thumbnail.width),
      page: data.content_urls ? data.content_urls.desktop.page : "",
    };
  }
}

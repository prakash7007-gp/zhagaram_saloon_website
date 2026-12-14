/**
 * Image library
 * -------------
 * Curated Unsplash imagery, served through the Unsplash CDN at the
 * exact width needed. Swap these URLs for the salon's own photography
 * for a fully original portfolio.
 */
export const photo = (id, width = 1200, height = 1500) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`

export const images = {
  hero: photo('photo-1487412947147-5cebf100ffc2', 2000, 1200),
  welcomeMain: photo('photo-1600948836101-f9ffda59d250', 1000, 1250),
  welcomeSmall: photo('photo-1524504388940-b1c1722653e1', 700, 700),
  hair: photo('photo-1562322140-8baeececf3df', 1100, 1400),
  skin: photo('photo-1570172619644-dfd03ed5d881', 1100, 1400),
  bridal: photo('photo-1617627143750-d86bc21e42bb', 1300, 1700),
  cta: photo('photo-1521590832167-7bcbfaa6381f', 1800, 1100),
  ctaAlt: photo('photo-1560750588-73207b1ef5b8', 1800, 1100),
  pageAbout: photo('photo-1522337360788-8b13dee7a37e', 2000, 1200),
  pageServices: photo('photo-1560066984-138dadb4c035', 2000, 1200),
  pageBridal: photo('photo-1595959183082-7b570b7e08e2', 2000, 1200),
  pageGallery: photo('photo-1596462502278-27bfdc403348', 2000, 1200),
  pagePricing: photo('photo-1512496015851-a90fb38ba796', 2000, 1200),
  pageContact: photo('photo-1600948836101-f9ffda59d250', 2000, 1200),
  pageAppointment: photo('photo-1594736797933-d0501ba2fe65', 2000, 1200),
  teamHair: photo('photo-1560066984-138dadb4c035', 900, 1100),
  teamSkin: photo('photo-1570172619644-dfd03ed5d881', 900, 1100),
  teamBridal: photo('photo-1594736797933-d0501ba2fe65', 900, 1100),
  spaceOne: photo('photo-1521590832167-7bcbfaa6381f', 900, 1100),
  spaceTwo: photo('photo-1600948836101-f9ffda59d250', 900, 700),
  spaceThree: photo('photo-1516975080664-ed2fc6a32937', 900, 1100),
  before: photo('photo-1508214751196-bcfd4ca60f91', 1200, 900),
  after: photo('photo-1524504388940-b1c1722653e1', 1200, 900),
  beforeBridal: photo('photo-1595959183082-7b570b7e08e2', 1200, 900),
  afterBridal: photo('photo-1617627143750-d86bc21e42bb', 1200, 900),
}

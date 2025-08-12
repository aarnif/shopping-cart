import type {
  FeaturedArtwork,
  ArtworksConnection,
  Artwork,
  ShoppingCartItem,
} from "../types";

export const featuredArtworksMockData: FeaturedArtwork[] = [
  {
    id: 118283,
    title: "The Coffee House",
    artist: "Alson Skinner Clark",
    image: {
      uri: "https://www.artic.edu/iiif/2/cf5de951-64e9-d78c-4847-d80c9fbff168/full/843,/0/default.jpg",
      height: 5951,
      width: 4716,
    },
    description:
      '<p>In <em>The Coffee House</em>, Alson Skinner Clark painted Chicago on a winter day, with ice floating down the river and the city’s skyscrapers looming through smoke and fog. The State Street Bridge, with its characteristic curving ironwork, draws the viewer’s eye into the picture. Clark’s scene is in the tradition of the urban realism of the French Impressionists, recalling such pictures as Claude Monet’s <a href="https://www.artic.edu/artworks/16571"><em>Arrival of the Normandy Train, Gare Saint-Lazare</em></a>. Like Monet, Clark sought to suggest both the ephemeral nature of fog and smoke and the atmosphere’s effect upon the forms of the city.</p>\n',
    sizes: [
      {
        width: 40,
        height: 50,
        price: 237,
      },
      {
        width: 60,
        height: 76,
        price: 288,
      },
      {
        width: 80,
        height: 101,
        price: 339,
      },
      {
        width: 120,
        height: 151,
        price: 441,
      },
      {
        width: 160,
        height: 202,
        price: 610,
      },
    ],
    reviews: [
      {
        name: "Maria G.",
        date: "2024-02-28",
        rating: 5,
        text: "Love this piece! It's even more stunning in person.",
      },
      {
        name: "Sarah M.",
        date: "2024-11-21",
        rating: 3,
        text: "The print is acceptable, though not as sharp as I hoped.",
      },
      {
        name: "Michael R.",
        date: "2024-03-15",
        rating: 3,
        text: "It's fine, but I've seen better quality elsewhere.",
      },
      {
        name: "Chris N.",
        date: "2024-03-10",
        rating: 4,
        text: "This artwork brings such positive energy to the room.",
      },
    ],
    startingPrice: 237,
    averageRating: 3.75,
    reviewsCount: 4,
  },
  {
    id: 86998,
    title: "Sandvika, Norway",
    artist: "Claude Monet",
    image: {
      uri: "https://www.artic.edu/iiif/2/07d8dd31-d44b-85aa-ab09-ca51ee86f631/full/843,/0/default.jpg",
      height: 6981,
      width: 8923,
    },
    description:
      "<p>Claude Monet’s trip to Norway in 1895 was perhaps the most physically taxing of all his many painting campaigns. Touring the country with his stepson Jacques Hoschedé, who lived in Christiania (now Oslo), he was awestruck but initially frustrated in his search for good motifs amid the snow. Nevertheless, he painted 29 Norwegian scenes during a two-month stay. These included at least six views of Sandvika, a village near Christiania whose iron bridge may have reminded Monet of the Japanese bridge at his home in Giverny.</p>\n",
    sizes: [
      {
        width: 40,
        height: 31,
        price: 137,
      },
      {
        width: 60,
        height: 47,
        price: 167,
      },
      {
        width: 80,
        height: 63,
        price: 196,
      },
      {
        width: 120,
        height: 94,
        price: 255,
      },
      {
        width: 160,
        height: 125,
        price: 353,
      },
    ],
    reviews: [
      {
        name: "Sophie B.",
        date: "2025-03-25",
        rating: 4,
        text: "The frame quality is also excellent. Professional presentation.",
      },
      {
        name: "Michelle L.",
        date: "2024-05-10",
        rating: 3,
        text: "Nice artwork, though the colors appear slightly different than expected.",
      },
      {
        name: "Madison U.",
        date: "2024-11-03",
        rating: 5,
        text: "The print quality exceeded my expectations. Love it!",
      },
      {
        name: "Matthew W.",
        date: "2025-04-30",
        rating: 4,
        text: "Perfect size and beautiful colors. Very happy with this purchase.",
      },
      {
        name: "Rachel H.",
        date: "2025-05-16",
        rating: 3,
        text: "Not bad, but the frame could be better quality.",
      },
      {
        name: "Nicholas B.",
        date: "2024-05-24",
        rating: 5,
        text: "Wonderful piece of art. Looks fantastic on my wall.",
      },
    ],
    startingPrice: 137,
    averageRating: 4,
    reviewsCount: 6,
  },
  {
    id: 46327,
    title: "Black Cross, New Mexico",
    artist: "Georgia O'Keeffe",
    image: {
      uri: "https://www.artic.edu/iiif/2/f98530b2-8570-58b2-38b4-e7544b49f1bd/full/843,/0/default.jpg",
      height: 9542,
      width: 7300,
    },
    description:
      "<p>“For me, painting the crosses was a way of painting the country,” recalled Georgia O’Keeffe about the series of compositions featuring Catholic crosses that she created upon visiting the Southwest in 1929. In <em>Black Cross, New Mexico</em>, she contrasted the handmade cross, magnified in scale and isolated flat against the picture plane, with the distant brilliance of the sunset behind the rolling hills. O’Keeffe’s cross paintings helped cement her association with New Mexico, to which she would return every summer until she moved there permanently in 1949. The Art Institute organized her first major museum retrospective in 1943, and purchased this painting at the time.</p>\n",
    sizes: [
      {
        width: 40,
        height: 52,
        price: 229,
      },
      {
        width: 60,
        height: 78,
        price: 278,
      },
      {
        width: 80,
        height: 105,
        price: 327,
      },
      {
        width: 120,
        height: 157,
        price: 425,
      },
      {
        width: 160,
        height: 209,
        price: 589,
      },
    ],
    reviews: [
      {
        name: "Ashley Q.",
        date: "2024-05-22",
        rating: 5,
        text: "The print quality exceeded my expectations. Love it!",
      },
      {
        name: "Ethan Y.",
        date: "2025-04-09",
        rating: 4,
        text: "The large size really makes a statement. Fantastic focal point.",
      },
      {
        name: "Lucas G.",
        date: "2024-03-31",
        rating: 5,
        text: "Wonderful piece of art. Looks fantastic on my wall.",
      },
      {
        name: "Olivia S.",
        date: "2025-06-01",
        rating: 3,
        text: "The artwork is fine, but I was hoping for more vibrant colors.",
      },
      {
        name: "Jordan E.",
        date: "2024-06-30",
        rating: 3,
        text: "Not bad, but the frame could be better quality.",
      },
      {
        name: "Jacob I.",
        date: "2024-11-22",
        rating: 4,
        text: "Perfect size and beautiful colors. Very happy with this purchase.",
      },
      {
        name: "Matthew W.",
        date: "2024-05-16",
        rating: 4,
        text: "Great value for money. The quality rivals expensive gallery pieces.",
      },
    ],
    startingPrice: 229,
    averageRating: 4,
    reviewsCount: 7,
  },
  {
    id: 70374,
    title: "Untitled (Dream of Venus) formerly Visions of Eternity",
    artist: "Salvador Dalí",
    image: {
      uri: "https://www.artic.edu/iiif/2/e61642c8-9c14-617c-771f-8fb892b90a4f/full/843,/0/default.jpg",
      height: 16442,
      width: 9334,
    },
    description:
      "<p>This painting originally comprised the left-most portion of a much larger mural featured in the popular and salacious Dream of Venus pavilion, which Dalí created for the 1939 New York World’s Fair. Incorporating the artist’s major iconography of the decade, including a melting clock and a burning giraffe, the mural hung in the “dry” portion of the presentation. The adjacent “wet” aquarium featured a burlesque performance that complemented the pavilion’s celebration of classical beauty. The arched passage in this painting was mirrored on the mural’s right side in a panel that remains lost today.</p>\n",
    sizes: [
      {
        width: 40,
        height: 70,
        price: 93,
      },
      {
        width: 60,
        height: 106,
        price: 113,
      },
      {
        width: 80,
        height: 141,
        price: 133,
      },
      {
        width: 120,
        height: 211,
        price: 173,
      },
      {
        width: 160,
        height: 282,
        price: 239,
      },
    ],
    reviews: [
      {
        name: "Andrew C.",
        date: "2025-03-14",
        rating: 4,
        text: "Great quality print. The details are crisp and clear.",
      },
      {
        name: "Maria G.",
        date: "2024-12-08",
        rating: 5,
        text: "The colors are rich and the print quality is outstanding.",
      },
      {
        name: "Jacob I.",
        date: "2023-10-04",
        rating: 4,
        text: "Exactly what I was looking for. Fast delivery and good customer service.",
      },
      {
        name: "Nathan H.",
        date: "2025-05-23",
        rating: 5,
        text: "Beautiful artwork! The colors are vibrant and the quality is excellent.",
      },
    ],
    startingPrice: 93,
    averageRating: 4.5,
    reviewsCount: 4,
  },
  {
    id: 44739,
    title: "Milton Dictating to His Daughter",
    artist: "Henry Fuseli",
    image: {
      uri: "https://www.artic.edu/iiif/2/6006b9e7-567a-4fb8-34e2-a120886690fe/full/843,/0/default.jpg",
      height: 6366,
      width: 6133,
    },
    description:
      "<p>This painting by Swiss artist Henry Fuseli depicts 17th-century English poet John Milton, who became blind in his 40s, dictating his epic poem <em>Paradise Lost</em>. His daughter transcribes his words while another woman listens intently as she sews. A forerunner of the Romantic Movement, Fuseli created drama through chromatic contrast. A cool light illuminates the rosy-cheeked women and casts deep shadows around Milton’s ghostly figure and face. Fuseli created this painting for his Milton Gallery, a self-run enterprise that showcased the artist’s Milton-inspired works. While this entrepreneurial venture failed commercially, it raised Fuseli’s prestige and visibility as an artist.</p>\n",
    sizes: [
      {
        width: 40,
        height: 42,
        price: 207,
      },
      {
        width: 60,
        height: 62,
        price: 252,
      },
      {
        width: 80,
        height: 83,
        price: 296,
      },
      {
        width: 120,
        height: 125,
        price: 385,
      },
      {
        width: 160,
        height: 166,
        price: 533,
      },
    ],
    reviews: [
      {
        name: "Victoria N.",
        date: "2023-09-13",
        rating: 3,
        text: "It's a nice piece, though smaller than I imagined from the photos.",
      },
      {
        name: "Jacob I.",
        date: "2024-04-14",
        rating: 5,
        text: "The colors are rich and the print quality is outstanding.",
      },
      {
        name: "Sarah M.",
        date: "2025-05-06",
        rating: 4,
        text: "Great value for money. The quality rivals expensive gallery pieces.",
      },
    ],
    startingPrice: 207,
    averageRating: 4,
    reviewsCount: 3,
  },
  {
    id: 16169,
    title: "The Beheading of Saint John the Baptist",
    artist: "Giovanni di Paolo",
    image: {
      uri: "https://www.artic.edu/iiif/2/7b642fae-1cc9-ee08-0f4c-f8b2974c71c9/full/843,/0/default.jpg",
      height: 5231,
      width: 2874,
    },
    description:
      '<p>This is one of <a href="https://www.artic.edu/collection?q=panel&categoryQuery=di+Paolo&artist_ids=Giovanni+di+Paolo">six paintings</a> illustrating scenes from the life of Saint John the Baptist, a prophet considered a forerunner of Jesus. They were originally part of a group of 12 that possibly formed the doors of a reliquary shrine to the saint. The first painting depicts John twice, leaving civilization—marked by ornate buildings and manicured agricultural fields—and entering the wilderness to become a hermit. In the next scene, John wears a hair shirt, symbolizing his ascetic life in the wilderness, as he announces that Jesus, at his right, is the savior prophesied as the agnus dei, the Lamb of God.</p>\n<p>The following three panels depict John the Baptist’s imprisonment and execution at the hands of Herod, ruler of Galilee. According to one version of the story, Herod—seen in blue at the head of the table in the fourth panel from the left—was so taken by his stepdaughter Salome’s dancing that he reluctantly obliged when she requested John’s beheading (visualized gruesomely in the fifth panel). Giovanni di Paolo related the Baptist’s complex biography with expressive figures represented multiple times to indicate their movement through highly imaginative and stylized settings.</p>\n',
    sizes: [
      {
        width: 40,
        height: 73,
        price: 98,
      },
      {
        width: 60,
        height: 109,
        price: 119,
      },
      {
        width: 80,
        height: 146,
        price: 140,
      },
      {
        width: 120,
        height: 218,
        price: 182,
      },
      {
        width: 160,
        height: 291,
        price: 252,
      },
    ],
    reviews: [
      {
        name: "Madison U.",
        date: "2023-08-31",
        rating: 4,
        text: "The colors match my decor perfectly. Couldn't be happier.",
      },
      {
        name: "Sarah M.",
        date: "2024-07-24",
        rating: 5,
        text: "Perfect addition to my living room. Shipped quickly and well packaged.",
      },
      {
        name: "Victoria N.",
        date: "2023-08-29",
        rating: 4,
        text: "The texture and depth of this print is incredible.",
      },
      {
        name: "Thomas B.",
        date: "2024-11-06",
        rating: 4,
        text: "Great quality print. The details are crisp and clear.",
      },
      {
        name: "Thomas B.",
        date: "2024-10-23",
        rating: 5,
        text: "The attention to detail in this print is remarkable. Worth every penny.",
      },
      {
        name: "Mark E.",
        date: "2025-07-01",
        rating: 4,
        text: "Arrived safely and looks even better than the online photos.",
      },
    ],
    startingPrice: 98,
    averageRating: 4.333333333333333,
    reviewsCount: 6,
  },
  {
    id: 81546,
    title: "The Petite Creuse River",
    artist: "Claude Monet",
    image: {
      uri: "https://www.artic.edu/iiif/2/ec1f6262-09c2-8f7e-baa9-9c0b267337ff/full/843,/0/default.jpg",
      height: 4532,
      width: 6441,
    },
    description:
      "<p>Claude Monet began this canvas—one of three of the Petite Creuse—in April 1889 but only returned to it later that spring, by which time the landscape had changed considerably. The oak tree, for example, was sprouting leaves, obscuring the view he had already established. Rather than rework or restart the canvas to depict the current season, Monet hired workers to defoliate the tree so that he could re-create its earlier appearance.</p>\n<p>Monet spent three months in the remote Creuse valley in central France beginning in early March 1889 after visiting the region for a few days with art critic Gustave Geffroy in February. Despite bouts of poor health and bad weather, he returned to Giverny having painted 24 canvases. These constituted the artist’s first planned and rigorously defined series of paintings.</p>\n",
    sizes: [
      {
        width: 40,
        height: 28,
        price: 192,
      },
      {
        width: 60,
        height: 42,
        price: 233,
      },
      {
        width: 80,
        height: 56,
        price: 274,
      },
      {
        width: 120,
        height: 84,
        price: 356,
      },
      {
        width: 160,
        height: 113,
        price: 493,
      },
    ],
    reviews: [
      {
        name: "Robert C.",
        date: "2024-01-09",
        rating: 4,
        text: "Great quality print. The details are crisp and clear.",
      },
      {
        name: "Emma K.",
        date: "2024-11-10",
        rating: 4,
        text: "Exactly what I was looking for. Fast delivery and good customer service.",
      },
      {
        name: "Rachel H.",
        date: "2023-10-15",
        rating: 5,
        text: "Excellent quality and great customer service. Will buy again!",
      },
      {
        name: "Nathan H.",
        date: "2023-10-16",
        rating: 3,
        text: "Good quality overall, but shipping took longer than anticipated.",
      },
      {
        name: "Andrew C.",
        date: "2025-01-13",
        rating: 5,
        text: "Wonderful piece of art. Looks fantastic on my wall.",
      },
      {
        name: "Brandon K.",
        date: "2023-10-13",
        rating: 3,
        text: "Decent print quality. It's okay for the price point.",
      },
      {
        name: "Lucas G.",
        date: "2023-08-27",
        rating: 5,
        text: "Excellent quality and great customer service. Will buy again!",
      },
    ],
    startingPrice: 192,
    averageRating: 4.142857142857143,
    reviewsCount: 7,
  },
  {
    id: 191183,
    title: "Madame Paul Escudier (Louise Lefevre)",
    artist: "John Singer Sargent",
    image: {
      uri: "https://www.artic.edu/iiif/2/c6da9f8c-643b-f331-0f8f-a9b6a844caf6/full/843,/0/default.jpg",
      height: 9696,
      width: 6766,
    },
    description:
      "<p>In this depiction of Frenchwoman Louise Escudier, John Singer Sargent undercut traditional portrait conventions by prioritizing the dramatic effects of light and dark in a Parisian apartment. The picture grew out of a series of atmospheric views of working-class women in darkened interiors that the artist produced on two trips to Venice between 1880 and 1882. Undertaken in Paris shortly thereafter, this painting transforms those techniques in the portrayal of a fashionable sitter, similarly combining the gestural brushwork of the Impressionists with a heightened chiaroscuro (light and shade) drawn from Spanish Baroque artists such as Diego Velázquez. Such works helped to establish Sargent’s reputation in Paris as a daring and original painter.</p>\n",
    sizes: [
      {
        width: 40,
        height: 57,
        price: 111,
      },
      {
        width: 60,
        height: 86,
        price: 134,
      },
      {
        width: 80,
        height: 115,
        price: 158,
      },
      {
        width: 120,
        height: 172,
        price: 205,
      },
      {
        width: 160,
        height: 229,
        price: 284,
      },
    ],
    reviews: [
      {
        name: "Lucas G.",
        date: "2024-06-16",
        rating: 3,
        text: "The print quality is average. Gets the job done.",
      },
      {
        name: "Ryan M.",
        date: "2024-05-29",
        rating: 5,
        text: "Such a unique piece! Gets compliments from everyone who visits.",
      },
      {
        name: "Amy F.",
        date: "2024-06-17",
        rating: 5,
        text: "Wonderful piece of art. Looks fantastic on my wall.",
      },
      {
        name: "Maria G.",
        date: "2024-04-04",
        rating: 3,
        text: "Decent print quality. It's okay for the price point.",
      },
    ],
    startingPrice: 111,
    averageRating: 4,
    reviewsCount: 4,
  },
  {
    id: 81551,
    title: "The Place du Havre, Paris",
    artist: "Camille Pissarro",
    image: {
      uri: "https://www.artic.edu/iiif/2/0ff20364-c795-c2ca-c1e8-e5a848f09554/full/843,/0/default.jpg",
      height: 14221,
      width: 17440,
    },
    description:
      '<p>After a period of experimentation with the Neo-Impressionist style developed by <a href="https://www.artic.edu/artists/40810">Georges Seurat</a>, Camille Pissarro returned to the loose, multidirectional brushstrokes that he had used in his earlier Impressionist works. He also revisited an Impressionist subject that his colleagues had all but abandoned by the 1890s—the modern city. This bustling scene, alive with the noise and movement of traffic and pedestrians, was the view from his window at the Hôtel Garnier in Paris, where he stayed for a few weeks early in 1893. The building at the left edge of the canvas is the Gare Saint-Lazare.</p>\n',
    sizes: [
      {
        width: 40,
        height: 33,
        price: 221,
      },
      {
        width: 60,
        height: 49,
        price: 268,
      },
      {
        width: 80,
        height: 65,
        price: 315,
      },
      {
        width: 120,
        height: 98,
        price: 410,
      },
      {
        width: 160,
        height: 130,
        price: 567,
      },
    ],
    reviews: [
      {
        name: "Brandon K.",
        date: "2023-10-13",
        rating: 3,
        text: "Decent print quality. It's okay for the price point.",
      },
      {
        name: "Lucas G.",
        date: "2023-08-27",
        rating: 5,
        text: "Excellent quality and great customer service. Will buy again!",
      },
      {
        name: "Grace C.",
        date: "2025-07-30",
        rating: 4,
        text: "The colors match my decor perfectly. Couldn't be happier.",
      },
      {
        name: "Nicole A.",
        date: "2024-04-27",
        rating: 3,
        text: "Decent addition to my collection, though not my favorite piece.",
      },
      {
        name: "Chloe F.",
        date: "2025-04-10",
        rating: 5,
        text: "Beautiful artwork! The colors are vibrant and the quality is excellent.",
      },
      {
        name: "Thomas B.",
        date: "2023-09-22",
        rating: 5,
        text: "High quality print, excellent packaging. Very satisfied with my purchase.",
      },
      {
        name: "Jacob I.",
        date: "2024-01-25",
        rating: 5,
        text: "The print quality exceeded my expectations. Love it!",
      },
      {
        name: "Benjamin Z.",
        date: "2025-03-19",
        rating: 3,
        text: "It's fine, but I've seen better quality elsewhere.",
      },
    ],
    startingPrice: 221,
    averageRating: 4.125,
    reviewsCount: 8,
  },
  {
    id: 16487,
    title: "The Bay of Marseille, Seen from L'Estaque",
    artist: "Paul Cezanne",
    image: {
      uri: "https://www.artic.edu/iiif/2/d4ca6321-8656-3d3f-a362-2ee297b2b813/full/843,/0/default.jpg",
      height: 10275,
      width: 12821,
    },
    description:
      '<p>In a letter to his friend and teacher <a href="https://www.artic.edu/artists/36211/camille-pissarro">Camille Pissarro</a>, Paul Cézanne compared the view of the sea from L’Estaque to a playing card, with its simple shapes and colors. The landscape’s configuration and color fascinated him. This painting is one of more than a dozen such vistas created by the artist during the 1880s. Cézanne divided the canvas into four zones—architecture, water, mountain, and sky. Although these four elements are seen repeatedly in Impressionist paintings, Cézanne’s work is very different from that of his fellow artists. Whereas their primary purpose was to record the transient effects of light, Cézanne was interested in the underlying structure and composition of the views he painted. Filling the canvas with shapes defined by strong, contrasting colors and a complex grid of horizontal, vertical, and diagonal lines, he created a highly compact, dynamic pattern of water, sky, land, and village that at once refers back to traditionally structured landscape paintings and looks forward to the innovations of Cubism. Using blocklike brushstrokes to build the space, Cézanne created a composition that seems both two- and three-dimensional. Not locked tightly in place, his forms appear to touch and shift continually, creating a sense of volume and space that strengthens the composition and brings it to life.</p>\n',
    sizes: [
      {
        width: 40,
        height: 32,
        price: 141,
      },
      {
        width: 60,
        height: 48,
        price: 172,
      },
      {
        width: 80,
        height: 64,
        price: 202,
      },
      {
        width: 120,
        height: 96,
        price: 263,
      },
      {
        width: 160,
        height: 128,
        price: 364,
      },
    ],
    reviews: [
      {
        name: "Mark E.",
        date: "2024-02-28",
        rating: 4,
        text: "Fast shipping and careful packaging. The art arrived in perfect condition.",
      },
      {
        name: "Kimberly N.",
        date: "2024-01-20",
        rating: 3,
        text: "Good quality overall, but shipping took longer than anticipated.",
      },
      {
        name: "Aaron J.",
        date: "2024-01-27",
        rating: 5,
        text: "Beautiful artwork! The colors are vibrant and the quality is excellent.",
      },
      {
        name: "Olivia S.",
        date: "2023-11-24",
        rating: 5,
        text: "Outstanding customer service when I had questions about sizing.",
      },
      {
        name: "Maria G.",
        date: "2024-10-18",
        rating: 4,
        text: "The texture and depth of this print is incredible.",
      },
      {
        name: "Daniel V.",
        date: "2023-12-29",
        rating: 5,
        text: "Excellent quality and great customer service. Will buy again!",
      },
    ],
    startingPrice: 141,
    averageRating: 4.333333333333333,
    reviewsCount: 6,
  },
];

export const allArtworksMockData: ArtworksConnection = {
  totalCount: 1000,
  edges: [
    {
      cursor: 0,
      node: {
        id: 129884,
        title: "Starry Night and the Astronauts",
        artist: "Alma Thomas",
        image: {
          uri: "https://www.artic.edu/iiif/2/e966799b-97ee-1cc6-bd2f-a94b4b8bb8f9/full/843,/0/default.jpg",
          height: 6112,
          width: 5376,
        },
        description:
          "<p>After decades as a representational painter, in her seventies Alma Thomas turned to abstraction, creating shimmering, mosaic-like fields of color with rhythmic dabs of paint that were often inspired by forms from nature. The artist had been fascinated with space exploration since the late 1960s, and her later paintings often referenced America’s manned Apollo missions to the moon. Although she had never flown, Thomas began to paint as if she were in an airplane, capturing what she described as shifting patterns of light and streaks of color. “You look down on things,” she explained. “You streak through the clouds so fast. . . . You see only streaks of color.”</p>\n<p><em>Starry Night and the Astronauts</em> evokes the open expanse and celestial patterns of a night sky, but despite its narrative title, the work could also be read as an aerial view of a watery surface, playing with our sense of immersion within an otherwise flat picture plane. The viewer is immersed not only in the sense of organic expanse that this painting achieves, however, but also in an encounter with Thomas’s process: the surface here is clearly constructed stroke by stroke. Meanwhile, the glimpses of raw canvas between each primary-colored mark seem as vivid as the applied paint itself—almost as if the composition were backlit. Thomas relied on the enlivening properties of color throughout her late-blooming career. “Color is life,” she once proclaimed, “and light is the mother of color.” This painting was created in 1972, when the artist was eighty. In the same year, she became the first African American woman to receive a solo exhibition at a major art museum, the Whitney Museum of American Art in New York City.</p>\n",
        sizes: [
          {
            width: 40,
            height: 45,
            price: 345,
          },
          {
            width: 60,
            height: 68,
            price: 419,
          },
          {
            width: 80,
            height: 91,
            price: 493,
          },
          {
            width: 120,
            height: 136,
            price: 641,
          },
          {
            width: 160,
            height: 182,
            price: 887,
          },
        ],
        reviews: [
          {
            name: "Nicholas B.",
            date: "2024-10-09",
            rating: 3,
            text: "Decent addition to my collection, though not my favorite piece.",
          },
          {
            name: "Brandon K.",
            date: "2025-03-13",
            rating: 4,
            text: "The texture and depth of this print is incredible.",
          },
          {
            name: "Aaron J.",
            date: "2023-10-23",
            rating: 5,
            text: "Amazing artwork! It really brightens up the space.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.1369047619047619,
        startingPrice: 345,
        averageRating: 4,
        reviewsCount: 3,
      },
    },
    {
      cursor: 1,
      node: {
        id: 28560,
        title: "The Bedroom",
        artist: "Vincent van Gogh",
        image: {
          uri: "https://www.artic.edu/iiif/2/25c31d8d-21a4-9ea1-1d73-6a2eca4dda7e/full/843,/0/default.jpg",
          height: 11406,
          width: 14407,
        },
        description:
          "<p>Vincent van Gogh so highly esteemed his bedroom painting that he made three distinct versions: the first, now in the collection of the Van Gogh Museum, Amsterdam; the second, belonging to the Art Institute of Chicago, painted a year later on the same scale and almost identical; and a third, smaller canvas in the collection of the Musée d’Orsay, Paris, which he made as a gift for his mother and sister. Van Gogh conceived the first <em>Bedroom</em> in October 1888, a month after he moved into his “Yellow House” in Arles, France. This moment marked the first time the artist had a home of his own, and he had immediately and enthusiastically set about decorating, painting a suite of canvases to fill the walls. Completely exhausted from the effort, he spent two-and-a-half days in bed and was then inspired to create a painting of his bedroom. As he wrote to his brother Theo, “It amused me enormously doing this bare interior. With a simplicity à la Seurat. In ﬂat tints, but coarsely brushed in full impasto, the walls pale lilac, the ﬂoor in a broken and faded red, the chairs and the bed chrome yellow, the pillows and the sheet very pale lemon green, the bedspread blood-red, the dressing-table orange, the washbasin blue, the window green. I had wished to express utter repose with all these very different tones.” Although the picture symbolized relaxation and peace to the artist, to our eyes the canvas seems to teem with nervous energy, instability, and turmoil, an effect heightened by the sharply receding perspective.</p>\n",
        sizes: [
          {
            width: 40,
            height: 32,
            price: 261,
          },
          {
            width: 60,
            height: 48,
            price: 317,
          },
          {
            width: 80,
            height: 63,
            price: 373,
          },
          {
            width: 120,
            height: 95,
            price: 485,
          },
          {
            width: 160,
            height: 127,
            price: 671,
          },
        ],
        reviews: [
          {
            name: "Mark E.",
            date: "2024-11-14",
            rating: 5,
            text: "Love this piece! It's even more stunning in person.",
          },
          {
            name: "Zoe R.",
            date: "2024-06-10",
            rating: 3,
            text: "Good quality overall, but shipping took longer than anticipated.",
          },
          {
            name: "Joshua P.",
            date: "2025-01-07",
            rating: 5,
            text: "Impressed with the quality and fast shipping. Highly recommend!",
          },
          {
            name: "Christopher M.",
            date: "2024-05-21",
            rating: 5,
            text: "High quality print, excellent packaging. Very satisfied with my purchase.",
          },
          {
            name: "Ryan M.",
            date: "2024-06-22",
            rating: 5,
            text: "Beautiful artwork! The colors are vibrant and the quality is excellent.",
          },
          {
            name: "Jacob I.",
            date: "2024-01-17",
            rating: 5,
            text: "High quality print, excellent packaging. Very satisfied with my purchase.",
          },
          {
            name: "Christopher M.",
            date: "2024-12-29",
            rating: 4,
            text: "The frame quality is also excellent. Professional presentation.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.7916984799056015,
        startingPrice: 261,
        averageRating: 4.571428571428571,
        reviewsCount: 7,
      },
    },
    {
      cursor: 2,
      node: {
        id: 137125,
        title: "Many Mansions",
        artist: "Kerry James Marshall",
        image: {
          uri: "https://www.artic.edu/iiif/2/d94d0e3d-5d89-ce07-ee0f-7fa6d8def8ab/full/843,/0/default.jpg",
          height: 8754,
          width: 10256,
        },
        description:
          "<p><em>Many Mansions</em> is the first in Kerry James Marshall’s series of five large-scale paintings depicting public housing projects in Chicago and Los Angeles such as Rockwell Gardens, Wentworth Gardens, or, as in <em>Many Mansions</em>, Stateway Gardens. Struck by the absurdity of the term “garden” to describe these failed solutions to low-income housing, Marshall was inspired to represent the profound contradictions of living in such an environment. <em>Many Mansions</em> is filled with ironic and startling juxtapositions of the real and artificial—from the unnaturally cheerful landscape to the three haunting, ebony-skinned figures dressed in nostalgic Sunday best. The title of the painting, visible on the red ribbon above, is a variation on Christ’s oft-quoted remark found in John [14:2]: “In my Father’s house there are many mansions.”</p>\n",
        sizes: [
          {
            width: 40,
            height: 34,
            price: 71,
          },
          {
            width: 60,
            height: 51,
            price: 86,
          },
          {
            width: 80,
            height: 68,
            price: 101,
          },
          {
            width: 120,
            height: 102,
            price: 131,
          },
          {
            width: 160,
            height: 137,
            price: 182,
          },
        ],
        reviews: [
          {
            name: "Megan T.",
            date: "2024-04-04",
            rating: 3,
            text: "The artwork is fine, but I was hoping for more vibrant colors.",
          },
          {
            name: "Lauren X.",
            date: "2023-12-13",
            rating: 5,
            text: "Wonderful piece of art. Looks fantastic on my wall.",
          },
          {
            name: "Kevin P.",
            date: "2024-08-31",
            rating: 3,
            text: "Decent addition to my collection, though not my favorite piece.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.8535491419656787,
        startingPrice: 71,
        averageRating: 3.6666666666666665,
        reviewsCount: 3,
      },
    },
    {
      cursor: 3,
      node: {
        id: 229393,
        title: "Untitled",
        artist: "Tanaka Atsuko",
        image: {
          uri: "https://www.artic.edu/iiif/2/e9611bae-b59f-02ce-276f-79fadca24b19/full/843,/0/default.jpg",
          height: 6825,
          width: 5513,
        },
        description: null,
        sizes: [
          {
            width: 40,
            height: 50,
            price: 102,
          },
          {
            width: 60,
            height: 74,
            price: 124,
          },
          {
            width: 80,
            height: 99,
            price: 146,
          },
          {
            width: 120,
            height: 149,
            price: 190,
          },
          {
            width: 160,
            height: 198,
            price: 263,
          },
        ],
        reviews: [
          {
            name: "Stephanie V.",
            date: "2024-12-05",
            rating: 5,
            text: "This piece transformed my office space completely. Absolutely love it!",
          },
          {
            name: "Zoe R.",
            date: "2024-02-13",
            rating: 4,
            text: "Exactly what I was looking for. Fast delivery and good customer service.",
          },
          {
            name: "Zoe R.",
            date: "2024-05-02",
            rating: 4,
            text: "Fast shipping and careful packaging. The art arrived in perfect condition.",
          },
          {
            name: "Jacob I.",
            date: "2024-03-16",
            rating: 5,
            text: "Such a unique piece! Gets compliments from everyone who visits.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.2379829493923453,
        startingPrice: 102,
        averageRating: 4.5,
        reviewsCount: 4,
      },
    },
    {
      cursor: 4,
      node: {
        id: 20684,
        title: "Paris Street; Rainy Day",
        artist: "Gustave Caillebotte",
        image: {
          uri: "https://www.artic.edu/iiif/2/f8fd76e9-c396-5678-36ed-6a348c904d27/full/843,/0/default.jpg",
          height: 7755,
          width: 9987,
        },
        description:
          "<p>This complex intersection, just minutes away from the Saint-Lazare train station, represents in microcosm the changing urban milieu of late nineteenth-century Paris. Gustave Caillebotte grew up near this district when it was a relatively unsettled hill with narrow, crooked streets. As part of a new city plan designed by Baron Georges-Eugène Haussmann, these streets were relaid and their buildings razed during the artist’s lifetime. In this monumental urban view, which measures almost seven by ten feet and is considered the artist’s masterpiece, Caillebotte strikingly captured a vast, stark modernity, complete with life-size figures strolling in the foreground and wearing the latest fashions. The painting’s highly crafted surface, rigorous perspective, and grand scale pleased Parisian audiences accustomed to the academic aesthetic of the official Salon. On the other hand, its asymmetrical composition, unusually cropped forms, rain-washed mood, and candidly contemporary subject stimulated a more radical sensibility. For these reasons, the painting dominated the celebrated Impressionist exhibition of 1877, largely organized by the artist himself. In many ways, Caillebotte’s frozen poetry of the Parisian bourgeoisie prefigures Georges Seurat’s luminous <em>Sunday on La Grande Jatte—1884</em>, painted less than a decade later.</p>\n",
        sizes: [
          {
            width: 40,
            height: 31,
            price: 172,
          },
          {
            width: 60,
            height: 47,
            price: 208,
          },
          {
            width: 80,
            height: 62,
            price: 245,
          },
          {
            width: 120,
            height: 93,
            price: 319,
          },
          {
            width: 160,
            height: 124,
            price: 441,
          },
        ],
        reviews: [
          {
            name: "Michael R.",
            date: "2024-01-07",
            rating: 3,
            text: "The artwork is okay, but customer service was slow to respond.",
          },
          {
            name: "Victoria N.",
            date: "2025-06-03",
            rating: 4,
            text: "Love supporting artists through this platform. Beautiful work!",
          },
          {
            name: "Matthew W.",
            date: "2025-07-16",
            rating: 5,
            text: "Excellent quality and great customer service. Will buy again!",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.7765094623009913,
        startingPrice: 172,
        averageRating: 4,
        reviewsCount: 3,
      },
    },
    {
      cursor: 5,
      node: {
        id: 27992,
        title: "A Sunday on La Grande Jatte — 1884",
        artist: "Georges Seurat",
        image: {
          uri: "https://www.artic.edu/iiif/2/2d484387-2509-5e8e-2c43-22f9981972eb/full/843,/0/default.jpg",
          height: 6237,
          width: 9310,
        },
        description:
          '<p>In his best-known and largest painting, Georges Seurat depicted people from different social classes strolling and relaxing in a park just west of Paris on La Grande Jatte, an island in the Seine River. Although he took his subject from modern life, Seurat sought to evoke the sense of timelessness associated with ancient art, especially Egyptian and Greek sculpture. He once wrote, “I want to make modern people, in their essential traits, move about as they do on those friezes, and place them on canvases organized by harmonies of color.”</p>\n<p>Seurat painted <em>A Sunday on La Grande Jatte—1884</em> using pointillism, a highly systematic and scientific technique based on the hypothesis that closely positioned points of pure color mix together in the viewer’s eye. He began work on the canvas in 1884 (and included this date in the title) with a layer of small, horizontal brushstrokes in complementary colors. He next added a series of dots that coalesce into solid and luminous forms when seen from a distance. Sometime before 1889 Seurat added a border of blue, orange, and red dots that provide a visual transition between the painting’s interior and the specially designed white frame, <a href="https://www.artic.edu/articles/969/la-grande-jatte-frame-by-frame">which has been re-created at the Art Institute</a>.</p>\n',
        sizes: [
          {
            width: 40,
            height: 27,
            price: 69,
          },
          {
            width: 60,
            height: 40,
            price: 83,
          },
          {
            width: 80,
            height: 54,
            price: 98,
          },
          {
            width: 120,
            height: 80,
            price: 127,
          },
          {
            width: 160,
            height: 107,
            price: 176,
          },
        ],
        reviews: [
          {
            name: "Michelle L.",
            date: "2023-10-25",
            rating: 5,
            text: "Excellent quality and great customer service. Will buy again!",
          },
          {
            name: "Victoria N.",
            date: "2025-02-21",
            rating: 5,
            text: "Wonderful piece of art. Looks fantastic on my wall.",
          },
          {
            name: "Olivia S.",
            date: "2023-09-03",
            rating: 4,
            text: "Great artwork at a reasonable price. Fast delivery too!",
          },
          {
            name: "Chris N.",
            date: "2025-05-30",
            rating: 5,
            text: "The colors are rich and the print quality is outstanding.",
          },
          {
            name: "Kevin P.",
            date: "2023-10-30",
            rating: 5,
            text: "Amazing artwork! It really brightens up the space.",
          },
          {
            name: "Victoria N.",
            date: "2025-03-31",
            rating: 4,
            text: "Perfect for my bedroom. Creates such a calming atmosphere.",
          },
          {
            name: "Sophie B.",
            date: "2023-11-17",
            rating: 4,
            text: "Exactly what I was looking for. Fast delivery and good customer service.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.6699248120300751,
        startingPrice: 69,
        averageRating: 4.571428571428571,
        reviewsCount: 7,
      },
    },
    {
      cursor: 6,
      node: {
        id: 151363,
        title: "Weaving",
        artist: "Diego Rivera",
        image: {
          uri: "https://www.artic.edu/iiif/2/96e26f4f-c578-b14c-2714-2a565f19e0d0/full/843,/0/default.jpg",
          height: 5692,
          width: 9578,
        },
        description:
          "<p>Laboring at a backstrap loom in this painting is Luz Jiménez, a master weaver and Nahua, one of the largest Indigenous groups in Mesoamerica. With expertise and dexterity, Jiménez threads weft through warp, slowly building her intricately patterned textile, the completed portion resting on her lap. Diego Rivera, a leading modernist painter who came to prominence in the years after the Mexican Revolution (1910–20), promoted a vision of Mexican national identity rooted in Indigenous and folk cultures, distinct from the legacies of Spanish colonialism. By centering Jiménez in <em>Weaving</em>, Rivera claimed her traditions as part of his own.</p>\n",
        sizes: [
          {
            width: 40,
            height: 24,
            price: 188,
          },
          {
            width: 60,
            height: 36,
            price: 229,
          },
          {
            width: 80,
            height: 48,
            price: 269,
          },
          {
            width: 120,
            height: 71,
            price: 350,
          },
          {
            width: 160,
            height: 95,
            price: 484,
          },
        ],
        reviews: [
          {
            name: "Benjamin Z.",
            date: "2025-02-27",
            rating: 5,
            text: "Wonderful piece of art. Looks fantastic on my wall.",
          },
          {
            name: "Stephanie V.",
            date: "2024-09-14",
            rating: 3,
            text: "Not bad, but the frame could be better quality.",
          },
          {
            name: "Emma K.",
            date: "2024-08-09",
            rating: 5,
            text: "Perfect addition to my living room. Shipped quickly and well packaged.",
          },
          {
            name: "David L.",
            date: "2024-11-07",
            rating: 4,
            text: "Love supporting artists through this platform. Beautiful work!",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.5942785550219253,
        startingPrice: 188,
        averageRating: 4.25,
        reviewsCount: 4,
      },
    },
    {
      cursor: 7,
      node: {
        id: 86385,
        title: "City Landscape",
        artist: "Joan Mitchell",
        image: {
          uri: "https://www.artic.edu/iiif/2/33d04b6a-3ebe-f577-444c-969cb208ad8d/full/843,/0/default.jpg",
          height: 14467,
          width: 14485,
        },
        description:
          "<p>Although influenced by Abstract Expressionist artists in New York in the early 1950s, Joan Mitchell did not prioritize self-expression: her often exuberant abstractions were “about landscape, not about me,” she once explained. Mitchell painted large, light-filled canvases animated by loosely applied skeins of bright color—here infused with the energy of a large metropolis.</p>\n<p>The title suggests a relationship between the painting’s network of pigments and the nerves or arteries of an urban space. The sense of spontaneity conveyed in City Landscape, however, belies Mitchell’s methods. Unlike many of her contemporaries, who were dubbed “action painters,” Mitchell worked slowly and deliberately. “I paint a little,” she said. “Then I sit and look at the painting, sometimes for hours. Eventually, the painting tells me what to do.”</p>\n",
        sizes: [
          {
            width: 40,
            height: 40,
            price: 162,
          },
          {
            width: 60,
            height: 60,
            price: 197,
          },
          {
            width: 80,
            height: 80,
            price: 232,
          },
          {
            width: 120,
            height: 120,
            price: 302,
          },
          {
            width: 160,
            height: 160,
            price: 418,
          },
        ],
        reviews: [
          {
            name: "Robert C.",
            date: "2024-06-02",
            rating: 4,
            text: "The colors match my decor perfectly. Couldn't be happier.",
          },
          {
            name: "Victoria N.",
            date: "2023-09-21",
            rating: 3,
            text: "Good quality overall, but shipping took longer than anticipated.",
          },
          {
            name: "Benjamin Z.",
            date: "2024-09-30",
            rating: 5,
            text: "This piece transformed my office space completely. Absolutely love it!",
          },
          {
            name: "Daniel V.",
            date: "2025-06-24",
            rating: 5,
            text: "Love this piece! It's even more stunning in person.",
          },
          {
            name: "Ryan M.",
            date: "2025-04-24",
            rating: 3,
            text: "The print quality is average. Gets the job done.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.9987573351743183,
        startingPrice: 162,
        averageRating: 4,
        reviewsCount: 5,
      },
    },
    {
      cursor: 8,
      node: {
        id: 117266,
        title: "Nightlife",
        artist: "Archibald John Motley Jr.",
        image: {
          uri: "https://www.artic.edu/iiif/2/ec19d5f1-ae0f-5186-d421-4a53dca5fb90/full/843,/0/default.jpg",
          height: 9498,
          width: 12755,
        },
        description:
          '<p>A palpable energy and sense of movement enliven <em>Nightlife</em>, Archibald Motley’s portrayal of a crowded cabaret in the South Side neighborhood of Bronzeville in Chicago. With stylized figures, an array of diagonal lines, and heightened colors keyed to shades of magenta and violet, the artist captured the exuberance of city dwellers out on the town. Motley created a network of gestures and glances among the people, drawing attention to the various social interactions that animate the scene.</p>\n<p>The composition is an exploration of artificial lighting. Motley was inspired, in part, to paint <em>Nightlife</em> after having seen Edward Hopper’s <a href="https://www.artic.edu/artworks/111628/nighthawks"><em>Nighthawks</em></a> (1942.51), which had entered the Art Institute’s collection the prior year.</p>\n',
        sizes: [
          {
            width: 40,
            height: 30,
            price: 302,
          },
          {
            width: 60,
            height: 45,
            price: 366,
          },
          {
            width: 80,
            height: 60,
            price: 431,
          },
          {
            width: 120,
            height: 89,
            price: 560,
          },
          {
            width: 160,
            height: 119,
            price: 776,
          },
        ],
        reviews: [
          {
            name: "Daniel V.",
            date: "2025-05-08",
            rating: 3,
            text: "Good quality overall, but shipping took longer than anticipated.",
          },
          {
            name: "Chloe F.",
            date: "2024-06-23",
            rating: 3,
            text: "The print is acceptable, though not as sharp as I hoped.",
          },
          {
            name: "Madison U.",
            date: "2024-11-10",
            rating: 3,
            text: "The artwork is fine, but I was hoping for more vibrant colors.",
          },
          {
            name: "Victoria N.",
            date: "2025-06-07",
            rating: 4,
            text: "Great quality print. The details are crisp and clear.",
          },
          {
            name: "Victoria N.",
            date: "2025-03-21",
            rating: 4,
            text: "The large size really makes a statement. Fantastic focal point.",
          },
          {
            name: "Alex T.",
            date: "2025-05-11",
            rating: 4,
            text: "Arrived safely and looks even better than the online photos.",
          },
          {
            name: "Anna S.",
            date: "2024-04-26",
            rating: 4,
            text: "The large size really makes a statement. Fantastic focal point.",
          },
          {
            name: "Zoe R.",
            date: "2024-02-08",
            rating: 5,
            text: "Beautiful artwork! The colors are vibrant and the quality is excellent.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.7446491571932575,
        startingPrice: 302,
        averageRating: 3.75,
        reviewsCount: 8,
      },
    },
    {
      cursor: 9,
      node: {
        id: 111628,
        title: "Nighthawks",
        artist: "Edward Hopper",
        image: {
          uri: "https://www.artic.edu/iiif/2/831a05de-d3f6-f4fa-a460-23008dd58dda/full/843,/0/default.jpg",
          height: 5912,
          width: 10817,
        },
        description:
          "<p>About <em>Nighthawks</em> Edward Hopper recollected, “unconsciously, probably, I was painting the loneliness of a large city.” In an all-night diner, three customers sit at the counter opposite a server, each appear to be lost in thought and disengaged from one another. The composition is tightly organized and spare in details: there is no entrance to the establishment, no debris on the streets. Through harmonious geometric forms and the glow of the diner’s electric lighting, Hopper created a serene, beautiful, yet enigmatic scene. Although inspired by a restaurant Hopper had seen on Greenwich Avenue in New York, the painting is not a realistic transcription of an actual place. As viewers, we are left to wonder about the figures, their relationships, and this imagined world.</p>\n",
        sizes: [
          {
            width: 40,
            height: 22,
            price: 97,
          },
          {
            width: 60,
            height: 33,
            price: 118,
          },
          {
            width: 80,
            height: 44,
            price: 139,
          },
          {
            width: 120,
            height: 66,
            price: 181,
          },
          {
            width: 160,
            height: 87,
            price: 250,
          },
        ],
        reviews: [
          {
            name: "Ryan M.",
            date: "2024-01-28",
            rating: 5,
            text: "Amazing artwork! It really brightens up the space.",
          },
          {
            name: "Victoria N.",
            date: "2025-01-17",
            rating: 4,
            text: "Bought this as a gift and the recipient was thrilled!",
          },
          {
            name: "Zoe R.",
            date: "2024-10-17",
            rating: 4,
            text: "Perfect size and beautiful colors. Very happy with this purchase.",
          },
          {
            name: "Michael R.",
            date: "2024-05-30",
            rating: 5,
            text: "High quality print, excellent packaging. Very satisfied with my purchase.",
          },
          {
            name: "Matthew W.",
            date: "2023-10-13",
            rating: 5,
            text: "The colors are rich and the print quality is outstanding.",
          },
          {
            name: "Anna S.",
            date: "2024-03-29",
            rating: 5,
            text: "The print quality exceeded my expectations. Love it!",
          },
          {
            name: "Brandon K.",
            date: "2025-07-09",
            rating: 4,
            text: "Great artwork at a reasonable price. Fast delivery too!",
          },
          {
            name: "Rachel H.",
            date: "2024-08-09",
            rating: 4,
            text: "Great artwork at a reasonable price. Fast delivery too!",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.5465471017842285,
        startingPrice: 97,
        averageRating: 4.5,
        reviewsCount: 8,
      },
    },
    {
      cursor: 10,
      node: {
        id: 24306,
        title: "Blue and Green Music",
        artist: "Georgia O'Keeffe",
        image: {
          uri: "https://www.artic.edu/iiif/2/3ee54063-9d78-ee86-0103-b477d988a93f/full/843,/0/default.jpg",
          height: 7803,
          width: 6411,
        },
        description:
          "<p>Around 1920 Georgia O’Keeffe painted a number of oils exploring, as she later recalled, “the idea that music could be translated into something for the eye.” In <em>Blue and Green Music</em>, O’Keeffe’s colors and forms simultaneously suggest the natural world and evoke the experience of sound. She was drawn to the theories of the Russian Expressionist painter Vasily Kandinsky, who, in his 1912 text <em>Concerning the Spiritual in Art</em>, argued that visual artists should emulate music in order to achieve pure expression free of literary references.</p>\n",
        sizes: [
          {
            width: 40,
            height: 49,
            price: 337,
          },
          {
            width: 60,
            height: 73,
            price: 410,
          },
          {
            width: 80,
            height: 97,
            price: 482,
          },
          {
            width: 120,
            height: 146,
            price: 627,
          },
          {
            width: 160,
            height: 195,
            price: 868,
          },
        ],
        reviews: [
          {
            name: "David L.",
            date: "2023-11-07",
            rating: 4,
            text: "The large size really makes a statement. Fantastic focal point.",
          },
          {
            name: "Megan T.",
            date: "2024-11-02",
            rating: 4,
            text: "Exactly what I was looking for. Fast delivery and good customer service.",
          },
          {
            name: "Jordan E.",
            date: "2023-11-21",
            rating: 5,
            text: "Wonderful piece of art. Looks fantastic on my wall.",
          },
          {
            name: "Samantha V.",
            date: "2023-12-17",
            rating: 5,
            text: "Impressed with the quality and fast shipping. Highly recommend!",
          },
          {
            name: "Andrew C.",
            date: "2025-05-25",
            rating: 4,
            text: "The texture and depth of this print is incredible.",
          },
          {
            name: "Sarah M.",
            date: "2024-01-07",
            rating: 5,
            text: "High quality print, excellent packaging. Very satisfied with my purchase.",
          },
          {
            name: "Chloe F.",
            date: "2024-03-24",
            rating: 4,
            text: "Fast shipping and careful packaging. The art arrived in perfect condition.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.2171268132896584,
        startingPrice: 337,
        averageRating: 4.428571428571429,
        reviewsCount: 7,
      },
    },
    {
      cursor: 11,
      node: {
        id: 79307,
        title: "Bathers by a River",
        artist: "Henri Matisse",
        image: {
          uri: "https://www.artic.edu/iiif/2/419ddce3-c90b-3d0c-43b3-73683a87bf98/full/843,/0/default.jpg",
          height: 11452,
          width: 17164,
        },
        description:
          "<p>Henri Matisse considered <em>Bathers by a River</em> to be one of the five most “pivotal” works of his career, and with good reason: it facilitated the evolution of the artist’s style over the course of nearly a decade. Originally, the work was related to a 1909 commission by the Russian collector Sergei Shchukin, who wanted two large canvases to decorate the staircase of his Moscow home. Matisse proposed three pastoral images, though Shchukin decided to purchase only two works, <em>Dance II</em> and <em>Music</em> (both State Hermitage Museum, Saint Petersburg).</p>\n<p>Four years later, Matisse returned to this canvas, the rejected third image, altering the idyllic scene and changing the pastel palette to reflect his new interest in Cubism. He reordered the composition, making the figures more columnar, with faceless, ovoid heads. Over the next years, Matisse transformed the background into four vertical bands and turned the formerly blue river into a thick black vertical band. With its restricted palette and severely abstracted forms, <em>Bathers by a River</em> is far removed from <em>Dance II</em> and <em>Music</em>, which convey a graceful lyricism. The sobriety and hint of danger in <em>Bathers by a River</em> may in part reflect the artist’s concerns during the terrible, war-torn period during which he completed it.</p>\n",
        sizes: [
          {
            width: 40,
            height: 27,
            price: 98,
          },
          {
            width: 60,
            height: 40,
            price: 119,
          },
          {
            width: 80,
            height: 53,
            price: 140,
          },
          {
            width: 120,
            height: 80,
            price: 182,
          },
          {
            width: 160,
            height: 107,
            price: 252,
          },
        ],
        reviews: [
          {
            name: "Nicholas B.",
            date: "2023-09-09",
            rating: 4,
            text: "Arrived safely and looks even better than the online photos.",
          },
          {
            name: "James W.",
            date: "2025-01-12",
            rating: 4,
            text: "Great value for money. The quality rivals expensive gallery pieces.",
          },
          {
            name: "Grace C.",
            date: "2024-08-28",
            rating: 3,
            text: "Decent addition to my collection, though not my favorite piece.",
          },
          {
            name: "Kate O.",
            date: "2025-04-01",
            rating: 3,
            text: "The artwork is okay, but customer service was slow to respond.",
          },
          {
            name: "Jessica L.",
            date: "2024-02-18",
            rating: 4,
            text: "Great quality print. The details are crisp and clear.",
          },
          {
            name: "Chris N.",
            date: "2024-04-29",
            rating: 4,
            text: "The large size really makes a statement. Fantastic focal point.",
          },
          {
            name: "Sophie B.",
            date: "2023-10-10",
            rating: 3,
            text: "The artwork is fine, but I was hoping for more vibrant colors.",
          },
          {
            name: "Ryan M.",
            date: "2025-08-10",
            rating: 5,
            text: "Amazing artwork! It really brightens up the space.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.66721044045677,
        startingPrice: 98,
        averageRating: 3.75,
        reviewsCount: 8,
      },
    },
    {
      cursor: 12,
      node: {
        id: 28067,
        title: "The Old Guitarist",
        artist: "Pablo Picasso",
        image: {
          uri: "https://www.artic.edu/iiif/2/4e7f3081-179a-af18-8abd-7908a7ae8c4e/full/843,/0/default.jpg",
          height: 15979,
          width: 10727,
        },
        description:
          "<p>Pablo Picasso made <em>The Old Guitarist</em> while working in Barcelona. In the paintings of his Blue Period (1901-04), the artist restricted himself to a cold, monochromatic blue palette, flattened forms, and emotional, psychological themes of human misery and alienation related to the work of such artists as Edvard Munch and Paul Gauguin. The elongated, angular figure of the blind musician also relates to Picasso's interest in Spanish art and, in particular, the great 16th-century artist El Greco. The image reﬂects the twenty-two-year-old Picasso's personal struggle and sympathy for the plight of the downtrodden; he knew what it was like to be poor, having been nearly penniless during all of 1902.</p>\n",
        sizes: [
          {
            width: 40,
            height: 60,
            price: 137,
          },
          {
            width: 60,
            height: 89,
            price: 167,
          },
          {
            width: 80,
            height: 119,
            price: 196,
          },
          {
            width: 120,
            height: 179,
            price: 255,
          },
          {
            width: 160,
            height: 238,
            price: 353,
          },
        ],
        reviews: [
          {
            name: "Aaron J.",
            date: "2024-07-08",
            rating: 3,
            text: "It's a nice piece, though smaller than I imagined from the photos.",
          },
          {
            name: "Anna S.",
            date: "2025-03-31",
            rating: 3,
            text: "Good quality overall, but shipping took longer than anticipated.",
          },
          {
            name: "Matthew W.",
            date: "2024-07-07",
            rating: 4,
            text: "Bought this as a gift and the recipient was thrilled!",
          },
          {
            name: "Christopher M.",
            date: "2025-03-23",
            rating: 4,
            text: "The texture and depth of this print is incredible.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.4896056679407104,
        startingPrice: 137,
        averageRating: 3.5,
        reviewsCount: 4,
      },
    },
    {
      cursor: 13,
      node: {
        id: 87479,
        title: "The Assumption of the Virgin",
        artist: "Domenico Theotokópoulos, called El Greco",
        image: {
          uri: "https://www.artic.edu/iiif/2/47fd1564-93f5-f30b-7786-013421133b4a/full/843,/0/default.jpg",
          height: 7631,
          width: 3990,
        },
        description:
          "<p>This painting was the central element of the altarpiece that was El Greco’s ﬁrst major Spanish commission and ﬁrst large public work. After living in Venice and Rome, where he absorbed the late Mannerist style, the Greek-born artist settled in the Spanish city of Toledo in 1577 to work on the high altar of the convent church of Santo Domingo el Antiguo. The church of this ancient Cistercian convent was being rebuilt as the funerary chapel of a pious widow, Doña Maria de Silva. In El Greco’s grand design, the Assumption was surmounted by a representation of the Trinity and was ﬂanked by two side altars decorated with paintings of the Adoration of the Shepherds and the Resurrection. The visionary imagery of the Assumption and the Trinity aptly expressed the patron’s hope of salvation. Here the Virgin ﬂoats upward, supported on the crescent moon that is symbolic of her purity, while the boldly modeled heads of the crowd of apostles gathered around her empty tomb express amazement and concern. The vigor of El Greco’s broad brushstrokes proclaims the conﬁdent achievement of this early work, as does this artist’s large signature in Greek, painted as though affixed to the surface of the picture at the lower right.</p>\n",
        sizes: [
          {
            width: 40,
            height: 77,
            price: 95,
          },
          {
            width: 60,
            height: 115,
            price: 115,
          },
          {
            width: 80,
            height: 153,
            price: 135,
          },
          {
            width: 120,
            height: 230,
            price: 176,
          },
          {
            width: 160,
            height: 306,
            price: 243,
          },
        ],
        reviews: [
          {
            name: "Mark E.",
            date: "2024-11-28",
            rating: 5,
            text: "Such a unique piece! Gets compliments from everyone who visits.",
          },
          {
            name: "Madison U.",
            date: "2024-08-09",
            rating: 3,
            text: "The artwork is okay, but customer service was slow to respond.",
          },
          {
            name: "Nathan H.",
            date: "2024-07-30",
            rating: 4,
            text: "Fast shipping and careful packaging. The art arrived in perfect condition.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.912531328320802,
        startingPrice: 95,
        averageRating: 4,
        reviewsCount: 3,
      },
    },
    {
      cursor: 14,
      node: {
        id: 64818,
        title: "Stacks of Wheat (End of Summer)",
        artist: "Claude Monet",
        image: {
          uri: "https://www.artic.edu/iiif/2/a38e2828-ec6f-ece1-a30f-70243449197b/full/843,/0/default.jpg",
          height: 4068,
          width: 6884,
        },
        description:
          '<p>The monumental stacks that Claude Monet depicted in his series <a href="https://www.youtube.com/watch?v=NFPs_cRRGdM&feature=youtu.be"><em>Stacks of Wheat</em></a> rose fifteen to twenty feet and stood just outside the artist’s farmhouse at Giverny. Through 1890 and 1891, he worked on this series both in the field, painting simultaneously at several easels, and in the studio, refining pictorial harmonies. In May 1891, Monet hung fifteen of these canvases next to each other in one small room in the Galerie Durand-Ruel in Paris. An unprecedented critical and financial success, the exhibition marked a breakthrough in Monet’s career, as well as in the history of French art. In this view, and in nearly all of the autumn views in the series, the conical tops of the stacks break the horizon and push into the sky. But in most of the winter views, which constitute the core of the series, the stacks seem wrapped by bands of hill and field, as if bedded down for the season. For Monet, the stack was a resonant symbol of sustenance and survival. He followed this group with further series depicting poplars, the facade of Rouen Cathedral, and, later, his own garden at Giverny. The Art Institute has the largest group of Monet’s <em>Stacks of Wheat</em> in the world.</p>\n',
        sizes: [
          {
            width: 40,
            height: 24,
            price: 67,
          },
          {
            width: 60,
            height: 35,
            price: 81,
          },
          {
            width: 80,
            height: 47,
            price: 95,
          },
          {
            width: 120,
            height: 71,
            price: 124,
          },
          {
            width: 160,
            height: 95,
            price: 171,
          },
        ],
        reviews: [
          {
            name: "Nicole A.",
            date: "2023-12-25",
            rating: 3,
            text: "The print quality is average. Gets the job done.",
          },
          {
            name: "Nathan H.",
            date: "2025-01-29",
            rating: 3,
            text: "Decent print quality. It's okay for the price point.",
          },
          {
            name: "Daniel V.",
            date: "2024-12-25",
            rating: 4,
            text: "Perfect for my bedroom. Creates such a calming atmosphere.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.5909355026147589,
        startingPrice: 67,
        averageRating: 3.3333333333333335,
        reviewsCount: 3,
      },
    },
    {
      cursor: 15,
      node: {
        id: 11,
        title: "Self-Portrait",
        artist: "Walter Shirlaw",
        image: {
          uri: "https://www.artic.edu/iiif/2/7b7a6f39-1cd8-ea2f-9811-18b0e23edac0/full/843,/0/default.jpg",
          height: 8002,
          width: 6125,
        },
        description: null,
        sizes: [
          {
            width: 40,
            height: 52,
            price: 66,
          },
          {
            width: 60,
            height: 78,
            price: 80,
          },
          {
            width: 80,
            height: 105,
            price: 94,
          },
          {
            width: 120,
            height: 157,
            price: 122,
          },
          {
            width: 160,
            height: 209,
            price: 169,
          },
        ],
        reviews: [
          {
            name: "Emma K.",
            date: "2023-09-20",
            rating: 5,
            text: "The colors are rich and the print quality is outstanding.",
          },
          {
            name: "Brandon K.",
            date: "2024-05-12",
            rating: 3,
            text: "Nice artwork, though the colors appear slightly different than expected.",
          },
          {
            name: "Aaron J.",
            date: "2025-03-29",
            rating: 5,
            text: "Excellent quality and great customer service. Will buy again!",
          },
          {
            name: "Jessica L.",
            date: "2024-01-12",
            rating: 5,
            text: "High quality print, excellent packaging. Very satisfied with my purchase.",
          },
          {
            name: "Jessica L.",
            date: "2025-06-01",
            rating: 4,
            text: "Great value for money. The quality rivals expensive gallery pieces.",
          },
          {
            name: "Nicole A.",
            date: "2024-12-28",
            rating: 3,
            text: "Not terrible, but not amazing either. It's just okay.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.3064489795918368,
        startingPrice: 66,
        averageRating: 4.166666666666667,
        reviewsCount: 6,
      },
    },
    {
      cursor: 16,
      node: {
        id: 9,
        title: "Interior of St. Mark's, Venice",
        artist: "David Dalhoff Neal",
        image: {
          uri: "https://www.artic.edu/iiif/2/b55d836c-ee20-59f8-1f0c-a95e09905361/full/843,/0/default.jpg",
          height: 2250,
          width: 1938,
        },
        description: null,
        sizes: [
          {
            width: 40,
            height: 46,
            price: 93,
          },
          {
            width: 60,
            height: 70,
            price: 113,
          },
          {
            width: 80,
            height: 93,
            price: 133,
          },
          {
            width: 120,
            height: 139,
            price: 173,
          },
          {
            width: 160,
            height: 186,
            price: 239,
          },
        ],
        reviews: [
          {
            name: "Chris N.",
            date: "2025-02-09",
            rating: 5,
            text: "Perfect addition to my living room. Shipped quickly and well packaged.",
          },
          {
            name: "Hannah W.",
            date: "2023-12-21",
            rating: 3,
            text: "It's a nice piece, though smaller than I imagined from the photos.",
          },
          {
            name: "Emma K.",
            date: "2023-09-20",
            rating: 5,
            text: "The colors are rich and the print quality is outstanding.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.1609907120743035,
        startingPrice: 93,
        averageRating: 4.333333333333333,
        reviewsCount: 3,
      },
    },
    {
      cursor: 17,
      node: {
        id: 6565,
        title: "American Gothic",
        artist: "Grant Wood",
        image: {
          uri: "https://www.artic.edu/iiif/2/b272df73-a965-ac37-4172-be4e99483637/full/843,/0/default.jpg",
          height: 8400,
          width: 6949,
        },
        description:
          "<p>In <em>American Gothic</em>, Grant Wood directly evoked images of an earlier generation by featuring a farmer and his daughter posed stiffly and dressed as if they were, as the artist put it, “tintypes from my old family album.” They stand outside of their home, built in an 1880s style known as Carpenter Gothic. Wood had seen a similar farmhouse during a visit to Eldon, Iowa.</p>\n<p>When it was exhibited at the Art Institute in 1930, the painting became an instant sensation, its ambiguity prompting viewers to speculate about the figures and their story. Many understood the work to be a satirical comment on midwesterners out of step with a modernizing world. Yet Wood intended it to convey a positive image of rural American values, offering a vision of reassurance at the beginning of the Great Depression.</p>\n",
        sizes: [
          {
            width: 40,
            height: 48,
            price: 319,
          },
          {
            width: 60,
            height: 73,
            price: 388,
          },
          {
            width: 80,
            height: 97,
            price: 456,
          },
          {
            width: 120,
            height: 145,
            price: 593,
          },
          {
            width: 160,
            height: 193,
            price: 821,
          },
        ],
        reviews: [
          {
            name: "Nicole A.",
            date: "2023-12-09",
            rating: 4,
            text: "Perfect for my bedroom. Creates such a calming atmosphere.",
          },
          {
            name: "Anna S.",
            date: "2023-11-03",
            rating: 5,
            text: "Impressed with the quality and fast shipping. Highly recommend!",
          },
          {
            name: "Nathan H.",
            date: "2024-06-19",
            rating: 3,
            text: "It's fine, but I've seen better quality elsewhere.",
          },
          {
            name: "Andrew C.",
            date: "2024-06-20",
            rating: 3,
            text: "Not terrible, but not amazing either. It's just okay.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.2088070225931788,
        startingPrice: 319,
        averageRating: 3.75,
        reviewsCount: 4,
      },
    },
    {
      cursor: 18,
      node: {
        id: 16568,
        title: "Water Lilies",
        artist: "Claude Monet",
        image: {
          uri: "https://www.artic.edu/iiif/2/3c27b499-af56-f0d5-93b5-a7f2f1ad5813/full/843,/0/default.jpg",
          height: 8460,
          width: 8808,
        },
        description:
          '<p>“One instant, one aspect of nature contains it all,” said Claude Monet, referring to his late masterpieces, the water landscapes that he produced at his home in Giverny between 1897 and his death in 1926. These works replaced the varied contemporary subjects he had painted from the 1870s through the 1890s with a single, timeless motif—water lilies. The focal point of these paintings was the artist’s beloved ﬂower garden, which featured a water garden and a smaller pond spanned by a Japanese footbridge. In his first <a href="https://www.youtube.com/watch?v=NFPs_cRRGdM&feature=youtu.be">water-lily series</a> (1897–99), Monet painted the pond environment, with its plants, bridge, and trees neatly divided by a fixed horizon. Over time, the artist became less and less concerned with conventional pictorial space. By the time he painted <em>Water Lilies</em>, which comes from his third group of these works, he had dispensed with the horizon line altogether. In this spatially ambiguous canvas, the artist looked down, focusing solely on the surface of the pond, with its cluster of vegetation ﬂoating amid the reﬂection of sky and trees. Monet thus created the image of a horizontal surface on a vertical one.</p>\n',
        sizes: [
          {
            width: 40,
            height: 38,
            price: 125,
          },
          {
            width: 60,
            height: 58,
            price: 151,
          },
          {
            width: 80,
            height: 77,
            price: 178,
          },
          {
            width: 120,
            height: 115,
            price: 231,
          },
          {
            width: 160,
            height: 154,
            price: 320,
          },
        ],
        reviews: [
          {
            name: "Ashley Q.",
            date: "2024-10-22",
            rating: 3,
            text: "It's fine, but I've seen better quality elsewhere.",
          },
          {
            name: "Hannah W.",
            date: "2024-10-22",
            rating: 5,
            text: "Perfect addition to my living room. Shipped quickly and well packaged.",
          },
          {
            name: "Rachel H.",
            date: "2024-06-05",
            rating: 4,
            text: "Bought this as a gift and the recipient was thrilled!",
          },
          {
            name: "Robert C.",
            date: "2025-03-05",
            rating: 5,
            text: "Love this piece! It's even more stunning in person.",
          },
          {
            name: "Maria G.",
            date: "2024-05-31",
            rating: 4,
            text: "The large size really makes a statement. Fantastic focal point.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.9604904632152589,
        startingPrice: 125,
        averageRating: 4.2,
        reviewsCount: 5,
      },
    },
    {
      cursor: 19,
      node: {
        id: 14655,
        title: "Two Sisters (On the Terrace)",
        artist: "Pierre-Auguste Renoir",
        image: {
          uri: "https://www.artic.edu/iiif/2/3a608f55-d76e-fa96-d0b1-0789fbc48f1e/full/843,/0/default.jpg",
          height: 24629,
          width: 19848,
        },
        description:
          "<p>“He loves everything that is joyous, brilliant, and consoling in life,” an anonymous interviewer once wrote about Pierre-Auguste Renoir. This may explain why <em>Two Sisters (On the Terrace)</em> is one of the most popular paintings in the Art Institute. Here Renoir depicted the radiance of lovely young women on a warm and beautiful day. The older girl, wearing the female boater’s blue ﬂannel, is posed in the center of the evocative landscape backdrop of Chatou, a suburban town where the artist spent much of the spring of 1881. She gazes absently beyond her younger companion, who seems, in a charming visual conceit, to have just dashed into the picture. Technically, the painting is a tour de force: Renoir juxtaposed solid, almost life-size figures against a landscape that—like a stage set—seems a realm of pure vision and fantasy. The sewing basket in the left foreground evokes a palette, holding the bright, pure pigments that the artist mixed, diluted, and altered to create the rest of the painting. Although the girls were not actually sisters, Renoir’s dealer showed the work with this title, along with <em>Acrobats at the Cirque Fernando</em> and others, at the seventh Impressionist exhibition, in 1882.</p>\n",
        sizes: [
          {
            width: 40,
            height: 50,
            price: 348,
          },
          {
            width: 60,
            height: 74,
            price: 422,
          },
          {
            width: 80,
            height: 99,
            price: 497,
          },
          {
            width: 120,
            height: 149,
            price: 646,
          },
          {
            width: 160,
            height: 199,
            price: 895,
          },
        ],
        reviews: [
          {
            name: "Olivia S.",
            date: "2024-11-08",
            rating: 5,
            text: "Excellent quality and great customer service. Will buy again!",
          },
          {
            name: "Sarah M.",
            date: "2025-06-09",
            rating: 3,
            text: "It's a nice piece, though smaller than I imagined from the photos.",
          },
          {
            name: "Jacob I.",
            date: "2024-11-23",
            rating: 4,
            text: "The texture and depth of this print is incredible.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.2408806932688432,
        startingPrice: 348,
        averageRating: 4,
        reviewsCount: 3,
      },
    },
    {
      cursor: 20,
      node: {
        id: 80607,
        title: "Self-Portrait",
        artist: "Vincent van Gogh",
        image: {
          uri: "https://www.artic.edu/iiif/2/47c5bcb8-62ef-e5d7-55e7-f5121f409a30/full/843,/0/default.jpg",
          height: 7794,
          width: 6116,
        },
        description:
          '<p>In 1886 Vincent van Gogh left his native Holland and settled in Paris, where his beloved brother Theo was a dealer in paintings. Van Gogh created at least twenty-four self-portraits during his two-year stay in the energetic French capital. This early example is modest in size and was painted on prepared artist’s board rather than canvas. Its densely dabbed brushwork, which became a hallmark of Van Gogh’s style, reﬂects the artist’s response to Georges Seurat’s revolutionary pointillist technique in <em>A Sunday on La Grande Jatte—1884</em>. But what was for Seurat a method based on the cool objectivity of science became in Van Gogh’s hands an intense emotional language. The surface of the painting dances with particles of color—intense greens, blues, reds, and oranges. Dominating this dazzling array of staccato dots and dashes are the artist’s deep green eyes and the intensity of their gaze. “I prefer painting people’s eyes to cathedrals,” Van Gogh once wrote to Theo. “However solemn and imposing the latter may be—a human soul, be it that of a poor streetwalker, is more interesting to me.” From Paris, Van Gogh traveled to the southern town of Arles for fifteen months. At the time of his death, in 1890, he had actively pursued his art for only five years.</p>\n<p>This is one of thirty-five works that comprise the Winterbotham Collection. <a href="https://www.artic.edu/the-winterbotham-collection">Click here to learn more about the collection.</a></p>\n',
        sizes: [
          {
            width: 40,
            height: 51,
            price: 329,
          },
          {
            width: 60,
            height: 76,
            price: 400,
          },
          {
            width: 80,
            height: 102,
            price: 470,
          },
          {
            width: 120,
            height: 153,
            price: 611,
          },
          {
            width: 160,
            height: 204,
            price: 846,
          },
        ],
        reviews: [
          {
            name: "John D.",
            date: "2025-07-30",
            rating: 4,
            text: "The colors match my decor perfectly. Couldn't be happier.",
          },
          {
            name: "Tyler D.",
            date: "2025-01-18",
            rating: 5,
            text: "Amazing artwork! It really brightens up the space.",
          },
          {
            name: "Joshua P.",
            date: "2024-01-05",
            rating: 3,
            text: "It works for the space, but nothing particularly special.",
          },
          {
            name: "Jessica L.",
            date: "2024-06-28",
            rating: 5,
            text: "Excellent quality and great customer service. Will buy again!",
          },
          {
            name: "Christopher M.",
            date: "2023-12-10",
            rating: 4,
            text: "Great quality print. The details are crisp and clear.",
          },
          {
            name: "Matthew W.",
            date: "2025-03-10",
            rating: 5,
            text: "High quality print, excellent packaging. Very satisfied with my purchase.",
          },
          {
            name: "Jacob I.",
            date: "2023-11-28",
            rating: 3,
            text: "Decent print quality. It's okay for the price point.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.274362328319163,
        startingPrice: 329,
        averageRating: 4.142857142857143,
        reviewsCount: 7,
      },
    },
    {
      cursor: 21,
      node: {
        id: 111442,
        title: "The Child's Bath",
        artist: "Mary Cassatt",
        image: {
          uri: "https://www.artic.edu/iiif/2/3b885ae0-4d46-5fe4-d70a-00474827f02c/full/843,/0/default.jpg",
          height: 11613,
          width: 14301,
        },
        description:
          "<p><em>The Child’s Bath</em> is a tender portrayal of familial closeness, a subject that Mary Cassatt explored throughout her career. The caregiver’s cheek brushing the child’s shoulder, her encircling embrace, and the child’s pudgy hand on her knee suggest an emotional bond between the two.</p>\n<p>Captivated by a large exhibition of Japanese prints in Paris in 1890, Cassatt set out to produce a series of color prints influenced by Japanese aesthetics. She then continued her investigation across media, culminating in this bold composition, with its dramatically flattened picture plane, decorative patterning, and bright palette.</p>\n",
        sizes: [
          {
            width: 40,
            height: 32,
            price: 334,
          },
          {
            width: 60,
            height: 49,
            price: 405,
          },
          {
            width: 80,
            height: 65,
            price: 477,
          },
          {
            width: 120,
            height: 97,
            price: 620,
          },
          {
            width: 160,
            height: 130,
            price: 859,
          },
        ],
        reviews: [
          {
            name: "James W.",
            date: "2024-04-16",
            rating: 5,
            text: "Amazing artwork! It really brightens up the space.",
          },
          {
            name: "Jessica L.",
            date: "2025-02-16",
            rating: 5,
            text: "Beautiful artwork that adds character to any room.",
          },
          {
            name: "Emma K.",
            date: "2024-08-27",
            rating: 4,
            text: "Arrived safely and looks even better than the online photos.",
          },
          {
            name: "Michael R.",
            date: "2025-01-23",
            rating: 5,
            text: "The colors are rich and the print quality is outstanding.",
          },
          {
            name: "Matthew W.",
            date: "2023-12-16",
            rating: 5,
            text: "Beautiful artwork! The colors are vibrant and the quality is excellent.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.8120411160058737,
        startingPrice: 334,
        averageRating: 4.8,
        reviewsCount: 5,
      },
    },
    {
      cursor: 22,
      node: {
        id: 59426,
        title: "White Crucifixion",
        artist: "Marc Chagall",
        image: {
          uri: "https://www.artic.edu/iiif/2/cefba431-1241-6240-3a92-ffa787e5fa49/full/843,/0/default.jpg",
          height: 6866,
          width: 6199,
        },
        description:
          "<p><em>White Crucifixion</em> is the first in Marc Chagall’s series of compositions that feature Jesus as a Jewish martyr and dramatically call attention to the persecution and suffering of Jews in 1930s Germany at the hands of the National Socialist Party. Chagall stressed Jesus’s religious identity by depicting him and the biblical figures above him in traditional Jewish garments. The surrounding images show the devastation of pogroms, violent attacks against Jewish communities often organized or sanctioned by local governments. Combining the Crucifixion with contemporary events, Chagall’s painting links the martyred Jesus with the Jewish people being persecuted across Europe and implicitly compares the Nazis with Jesus’s tormentors.</p>\n",
        sizes: [
          {
            width: 40,
            height: 44,
            price: 109,
          },
          {
            width: 60,
            height: 66,
            price: 133,
          },
          {
            width: 80,
            height: 89,
            price: 156,
          },
          {
            width: 120,
            height: 133,
            price: 203,
          },
          {
            width: 160,
            height: 177,
            price: 281,
          },
        ],
        reviews: [
          {
            name: "Jacob I.",
            date: "2023-11-16",
            rating: 5,
            text: "The attention to detail in this print is remarkable. Worth every penny.",
          },
          {
            name: "Daniel V.",
            date: "2023-12-10",
            rating: 4,
            text: "This artwork brings such positive energy to the room.",
          },
          {
            name: "Nicholas B.",
            date: "2023-12-26",
            rating: 3,
            text: "Not bad, but the frame could be better quality.",
          },
          {
            name: "Daniel V.",
            date: "2023-10-27",
            rating: 3,
            text: "Fair quality for the price. Would consider other options next time.",
          },
          {
            name: "Maria G.",
            date: "2024-07-10",
            rating: 3,
            text: "The print is acceptable, though not as sharp as I hoped.",
          },
          {
            name: "Ashley Q.",
            date: "2024-12-04",
            rating: 5,
            text: "Excellent quality and great customer service. Will buy again!",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.1075979996773673,
        startingPrice: 109,
        averageRating: 3.8333333333333335,
        reviewsCount: 6,
      },
    },
    {
      cursor: 23,
      node: {
        id: 93798,
        title: "Picture of Dorian Gray",
        artist: "Ivan Albright",
        image: {
          uri: "https://www.artic.edu/iiif/2/aa2b57e9-3773-03c1-0fb4-0135e7358dc6/full/843,/0/default.jpg",
          height: 20988,
          width: 10205,
        },
        description:
          "<p>Chicago artist Ivan Albright executed this grisly work for the 1945 movie adaptation of Oscar Wilde’s 1891 novel <em>The Picture of Dorian Gray</em>. In Wilde’s tale, a portrait of the young and attractive Gray decays as the protagonist leads an increasingly wayward life, recording the extent of his moral corruption in paint. Having established a reputation for capturing the macabre, Albright was the ideal choice to create such a horrific image that both attracts and repulses its viewers. The portrait appeared in vivid Technicolor, within the otherwise black-and-white film, causing a sensation. When Albright’s canvas was exhibited at the Art Institute later that year, the Chicago Tribune reported that the museum “is having a heck of a time handling the crowds flocking to see his painting.”</p>\n",
        sizes: [
          {
            width: 40,
            height: 82,
            price: 147,
          },
          {
            width: 60,
            height: 123,
            price: 179,
          },
          {
            width: 80,
            height: 165,
            price: 210,
          },
          {
            width: 120,
            height: 247,
            price: 273,
          },
          {
            width: 160,
            height: 329,
            price: 378,
          },
        ],
        reviews: [
          {
            name: "Olivia S.",
            date: "2024-07-14",
            rating: 5,
            text: "Such a unique piece! Gets compliments from everyone who visits.",
          },
          {
            name: "Daniel V.",
            date: "2025-03-24",
            rating: 5,
            text: "The attention to detail in this print is remarkable. Worth every penny.",
          },
          {
            name: "Madison U.",
            date: "2024-05-16",
            rating: 4,
            text: "Great value for money. The quality rivals expensive gallery pieces.",
          },
          {
            name: "Emma K.",
            date: "2024-07-01",
            rating: 4,
            text: "Love supporting artists through this platform. Beautiful work!",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 2.0566389024987752,
        startingPrice: 147,
        averageRating: 4.5,
        reviewsCount: 4,
      },
    },
    {
      cursor: 24,
      node: {
        id: 34181,
        title: "La durée poignardée (Time Transfixed)",
        artist: "René Magritte",
        image: {
          uri: "https://www.artic.edu/iiif/2/6a7160ea-df65-9083-c16c-33b30662208d/full/843,/0/default.jpg",
          height: 6209,
          width: 4137,
        },
        description:
          '<p>René Magritte painted <em>Time Transfixed</em> at a moment when he was attempting to elicit “poetic secrets” through his works. With both philosophy and psychology in mind, the artist challenged himself to juxtapose two images in such a way that they would suggest in the viewer’s mind a third un-pictured thing. Here he connected two highly disparate objects—a train and a fireplace—in a composition that became one of his most iconic works. Although the fireplace is domestic and the train is industrial, they are linked by the smoke. Magritte understood that viewers would connect the locomotive’s billowing exhaust with the plumes of smoke that travel up chimneys, uncovering the painting’s poetic secret.</p>\n<p>This is one of thirty-five works that comprise the Winterbotham Collection. <a href="https://www.artic.edu/the-winterbotham-collection">Click here to learn more about the collection.</a></p>\n',
        sizes: [
          {
            width: 40,
            height: 60,
            price: 51,
          },
          {
            width: 60,
            height: 90,
            price: 62,
          },
          {
            width: 80,
            height: 120,
            price: 73,
          },
          {
            width: 120,
            height: 180,
            price: 95,
          },
          {
            width: 160,
            height: 240,
            price: 131,
          },
        ],
        reviews: [
          {
            name: "Lucas G.",
            date: "2024-05-01",
            rating: 3,
            text: "It works for the space, but nothing particularly special.",
          },
          {
            name: "Madison U.",
            date: "2025-03-25",
            rating: 3,
            text: "It's a nice piece, though smaller than I imagined from the photos.",
          },
          {
            name: "Rachel H.",
            date: "2024-12-27",
            rating: 3,
            text: "It works for the space, but nothing particularly special.",
          },
          {
            name: "Sarah M.",
            date: "2023-12-14",
            rating: 3,
            text: "Decent print quality. It's okay for the price point.",
          },
          {
            name: "Lucas G.",
            date: "2024-12-11",
            rating: 3,
            text: "Decent addition to my collection, though not my favorite piece.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.5008460236886634,
        startingPrice: 51,
        averageRating: 3,
        reviewsCount: 5,
      },
    },
    {
      cursor: 25,
      node: {
        id: 76244,
        title: "Excavation",
        artist: "Willem de Kooning",
        image: {
          uri: "https://www.artic.edu/iiif/2/6e72d851-0c15-978f-d0cf-0eadb94c0cf9/full/843,/0/default.jpg",
          height: 4820,
          width: 6013,
        },
        description:
          "<p>Willem de Kooning was a central figure in Abstract Expressionism, an art movement that espoused the painterly actions of the artist as a sign of his or her emotions. De Kooning completed <em>Excavation</em> in June 1950, just in time for it to be exhibited in the twenty-fifth Venice Biennale. His largest painting up to that date, the work exemplifies the Dutch-born innovator’s style, with its expressive brushwork and distinctive organization of space into sliding planes with open contours. According to the artist, the point of departure for the painting was an image of women working in a rice field in <em>Bitter Rice</em>, a 1949 Neorealist film by Italian director Giuseppe de Santis. The mobile structure of hooked calligraphic lines defines anatomical parts—bird and fish shapes, human noses, eyes, teeth, necks, and jaws—that seem to dance across the painted surface, revealing the particular tension between abstraction and figuration that is inherent in de Kooning’s work. The original white pigment has yellowed over the years, diluting somewhat the flashes of red, blue, yellow, and pink that punctuate the composition. Aptly titled, the painting reflects de Kooning’s technically masterful painting process: an intensive building up of the surface and scraping down of its paint layers, often for months, until the desired effect was achieved.</p>\n",
        sizes: [
          {
            width: 40,
            height: 32,
            price: 323,
          },
          {
            width: 60,
            height: 48,
            price: 392,
          },
          {
            width: 80,
            height: 64,
            price: 461,
          },
          {
            width: 120,
            height: 96,
            price: 599,
          },
          {
            width: 160,
            height: 128,
            price: 830,
          },
        ],
        reviews: [
          {
            name: "Nathan H.",
            date: "2024-11-29",
            rating: 3,
            text: "The print quality is average. Gets the job done.",
          },
          {
            name: "Lisa P.",
            date: "2023-12-23",
            rating: 5,
            text: "Perfect addition to my living room. Shipped quickly and well packaged.",
          },
          {
            name: "Benjamin Z.",
            date: "2024-11-05",
            rating: 3,
            text: "It's fine, but I've seen better quality elsewhere.",
          },
          {
            name: "Hannah W.",
            date: "2023-10-18",
            rating: 3,
            text: "The print is acceptable, though not as sharp as I hoped.",
          },
          {
            name: "Victoria N.",
            date: "2024-12-03",
            rating: 5,
            text: "The print quality exceeded my expectations. Love it!",
          },
          {
            name: "Maria G.",
            date: "2024-09-02",
            rating: 3,
            text: "It's fine, but I've seen better quality elsewhere.",
          },
          {
            name: "Chloe F.",
            date: "2025-05-07",
            rating: 3,
            text: "Good artwork, but had some minor packaging issues.",
          },
          {
            name: "Ryan M.",
            date: "2023-12-30",
            rating: 5,
            text: "Wonderful piece of art. Looks fantastic on my wall.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.8015965408282055,
        startingPrice: 323,
        averageRating: 3.75,
        reviewsCount: 8,
      },
    },
    {
      cursor: 26,
      node: {
        id: 94841,
        title: "The Song of the Lark",
        artist: "Jules Breton",
        image: {
          uri: "https://www.artic.edu/iiif/2/48b2de88-ba73-8e19-f448-d1cef4a1c847/full/843,/0/default.jpg",
          height: 6127,
          width: 4724,
        },
        description:
          "<p>A lone peasant girl pauses her work to listen to a lark singing in the distance. Her emotional response to this moment of natural beauty is accentuated by the glow of the sun rising behind her, suffusing the landscape with golden light.</p>\n<p>Jules Breton specialized in scenes of rustic life in the countryside. Having been raised in the rural village of Courrières in northern France, he admired the people living there for their resourcefulness and connection to nature and gained immense popularity by painting them in his idealized style.</p>\n",
        sizes: [
          {
            width: 40,
            height: 52,
            price: 246,
          },
          {
            width: 60,
            height: 78,
            price: 298,
          },
          {
            width: 80,
            height: 104,
            price: 351,
          },
          {
            width: 120,
            height: 156,
            price: 456,
          },
          {
            width: 160,
            height: 208,
            price: 632,
          },
        ],
        reviews: [
          {
            name: "Jessica L.",
            date: "2024-02-27",
            rating: 4,
            text: "The colors match my decor perfectly. Couldn't be happier.",
          },
          {
            name: "Nicholas B.",
            date: "2024-12-24",
            rating: 5,
            text: "Beautiful artwork that adds character to any room.",
          },
          {
            name: "Nathan H.",
            date: "2024-05-07",
            rating: 3,
            text: "The artwork is okay, but customer service was slow to respond.",
          },
          {
            name: "Stephanie V.",
            date: "2024-07-20",
            rating: 3,
            text: "The artwork is fine, but I was hoping for more vibrant colors.",
          },
          {
            name: "Hannah W.",
            date: "2024-07-31",
            rating: 5,
            text: "Beautiful artwork that adds character to any room.",
          },
          {
            name: "Jordan E.",
            date: "2024-03-09",
            rating: 3,
            text: "The print is acceptable, though not as sharp as I hoped.",
          },
          {
            name: "Hannah W.",
            date: "2025-01-09",
            rating: 5,
            text: "Outstanding customer service when I had questions about sizing.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.2969940728196443,
        startingPrice: 246,
        averageRating: 4,
        reviewsCount: 7,
      },
    },
    {
      cursor: 27,
      node: {
        id: 61428,
        title: "Cow's Skull with Calico Roses",
        artist: "Georgia O'Keeffe",
        image: {
          uri: "https://www.artic.edu/iiif/2/9ae64560-a416-ec19-851a-c76c5ca3c64f/full/843,/0/default.jpg",
          height: 14171,
          width: 9426,
        },
        description:
          "<p>Georgia O’Keeffe collected this cow’s skull in New Mexico during the summer of 1930, when a drought had devasted the Southwest, and many animal skeletons could be found in the desert. She was captivated by the stark elegance of the bones and shipped some back to New York so she could paint them the following year. She noted, “To me they are as beautiful as anything I know. . . . The bones seem to cut sharply to the center of something that is keenly alive on the desert.” O’Keeffe’s inclusion of the calico fabric roses—which were used to decorate graves in New Mexico—further evokes questions of life, death, and mortality.</p>\n",
        sizes: [
          {
            width: 40,
            height: 60,
            price: 55,
          },
          {
            width: 60,
            height: 90,
            price: 66,
          },
          {
            width: 80,
            height: 120,
            price: 78,
          },
          {
            width: 120,
            height: 180,
            price: 101,
          },
          {
            width: 160,
            height: 241,
            price: 140,
          },
        ],
        reviews: [
          {
            name: "Rachel H.",
            date: "2024-05-07",
            rating: 3,
            text: "It's fine, but I've seen better quality elsewhere.",
          },
          {
            name: "Sophie B.",
            date: "2024-07-20",
            rating: 4,
            text: "Love supporting artists through this platform. Beautiful work!",
          },
          {
            name: "Michael R.",
            date: "2024-10-11",
            rating: 5,
            text: "Beautiful artwork that adds character to any room.",
          },
          {
            name: "Nicholas B.",
            date: "2025-07-13",
            rating: 3,
            text: "It's a nice piece, though smaller than I imagined from the photos.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 1.5033948652662847,
        startingPrice: 55,
        averageRating: 3.75,
        reviewsCount: 4,
      },
    },
    {
      cursor: 28,
      node: {
        id: 61128,
        title: "At the Moulin Rouge",
        artist: "Henri de Toulouse-Lautrec",
        image: {
          uri: "https://www.artic.edu/iiif/2/defb4004-b500-218d-3d9b-9a02423f097d/full/843,/0/default.jpg",
          height: 6807,
          width: 7788,
        },
        description:
          '<p>Henri de Toulouse-Lautrec has been associated with the Moulin Rouge since its opening in 1889: the owner of the legendary nightclub bought the artist’s <a href="https://www.artic.edu/artworks/16146/equestrienne-at-the-cirque-fernando"><em>Equestrienne</em></a> as a decoration for the foyer. Toulouse-Lautrec populated <em>At the Moulin Rouge</em> with portraits of the legendary nightclub’s regulars, including himself—the diminutive figure in the center background—accompanied by his cousin, physician Gabriel Tapié de Céleyran. Dancer La Goulue arranges her hair behind the table where <a href="https://www.artic.edu/collection?q=Avril&artist_ids=Henri%20de%20Toulouse-Lautrec&material_ids=paper%20%28fiber%20product%29">Jane Avril</a>, another famous performer, socializes. Singer May Milton peers out from the right edge of the painting, her face harshly lit and acid green. At some point, the artist or his dealer cut down the canvas to remove Milton, perhaps because her strange appearance made the work hard to sell. Whatever the reason, by 1914 the cut section had been reattached to the painting.</p>\n',
        sizes: [
          {
            width: 40,
            height: 35,
            price: 244,
          },
          {
            width: 60,
            height: 52,
            price: 297,
          },
          {
            width: 80,
            height: 70,
            price: 349,
          },
          {
            width: 120,
            height: 105,
            price: 454,
          },
          {
            width: 160,
            height: 140,
            price: 628,
          },
        ],
        reviews: [
          {
            name: "Ethan Y.",
            date: "2024-04-21",
            rating: 4,
            text: "Exactly what I was looking for. Fast delivery and good customer service.",
          },
          {
            name: "Aaron J.",
            date: "2024-09-01",
            rating: 3,
            text: "The artwork is fine, but I was hoping for more vibrant colors.",
          },
          {
            name: "Rachel H.",
            date: "2024-07-01",
            rating: 4,
            text: "Exactly what I was looking for. Fast delivery and good customer service.",
          },
          {
            name: "Christopher M.",
            date: "2024-07-21",
            rating: 4,
            text: "Love supporting artists through this platform. Beautiful work!",
          },
          {
            name: "Samantha V.",
            date: "2025-07-11",
            rating: 5,
            text: "High quality print, excellent packaging. Very satisfied with my purchase.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.8740369799691834,
        startingPrice: 244,
        averageRating: 4,
        reviewsCount: 5,
      },
    },
    {
      cursor: 29,
      node: {
        id: 100858,
        title: "Sky above Clouds IV",
        artist: "Georgia O'Keeffe",
        image: {
          uri: "https://www.artic.edu/iiif/2/ace9f8d4-eac7-e5f7-50b2-6a77f7029c9b/full/843,/0/default.jpg",
          height: 9607,
          width: 28971,
        },
        description:
          "<p>Painted in the summer of 1965, when Georgia O’Keeffe was 77 years old, this monumental work culminates a series inspired by the artist’s experiences as an airplane passenger during the 1950s. Working in Abiquiu, New Mexico, O’Keeffe began around 1963 to capture the endless expanses of clouds she had observed from airplane windows during trips all over the world. Beginning with a relatively realistic depiction of small white clouds on a three-by-four-foot canvas, she progressed to more stylized images of the motif on larger surfaces. O’Keeffe wrote:</p>\n<p>&quot;I painted a painting eight feet high and twenty-four feet wide—it kept me working every minute from six a.m. till eight or nine at night as I had to be finished before it was cold—I worked in the garage and it had no heat—Such a size is of course ridiculous but I had it in my head as something I wanted to do for a couple of years.&quot;</p>\n<p>In 1970 <em>Sky above Clouds IV</em> was scheduled to be included in a retrospective of O’Keeffe’s work at the Whitney Museum of American Art, New York, the Art Institute of Chicago, and the San Francisco Museum of Art. After being shown in New York and Chicago, the painting was determined to be too large to enter the doors of the museum in San Francisco. It thus remained on loan to the Art Institute for more than a decade, while the artist and public-minded collectors of her art arranged for it to join the museum’s permanent collection.</p>\n<p>The special relationship between O’Keeffe and the Art Institute began in 1905, when she enrolled as a student at the School of the Art Institute. Her first museum retrospective was organized here in 1943. Later, as the executor for the estate of her husband, the pioneering American photographer and art dealer Alfred Stieglitz, O’Keeffe presented the Art Institute with an important group of modernist works, including a number of her own, many of which are on view in the galleries of American art. She continued to make significant additions to this bequest until her death, at age 98, in 1986.</p>\n",
        sizes: [
          {
            width: 40,
            height: 13,
            price: 142,
          },
          {
            width: 60,
            height: 20,
            price: 173,
          },
          {
            width: 80,
            height: 27,
            price: 203,
          },
          {
            width: 120,
            height: 40,
            price: 264,
          },
          {
            width: 160,
            height: 53,
            price: 365,
          },
        ],
        reviews: [
          {
            name: "Jordan E.",
            date: "2023-11-17",
            rating: 4,
            text: "Great artwork at a reasonable price. Fast delivery too!",
          },
          {
            name: "David L.",
            date: "2025-06-26",
            rating: 4,
            text: "Exactly what I was looking for. Fast delivery and good customer service.",
          },
          {
            name: "James W.",
            date: "2024-05-01",
            rating: 5,
            text: "The print quality exceeded my expectations. Love it!",
          },
          {
            name: "Christopher M.",
            date: "2023-12-07",
            rating: 3,
            text: "The artwork is fine, but I was hoping for more vibrant colors.",
          },
          {
            name: "Sarah M.",
            date: "2025-02-21",
            rating: 4,
            text: "This artwork brings such positive energy to the room.",
          },
          {
            name: "David L.",
            date: "2025-01-04",
            rating: 3,
            text: "Not terrible, but not amazing either. It's just okay.",
          },
        ],
        relevanceScore: 0,
        heightToWidthRatio: 0.331607469538504,
        startingPrice: 142,
        averageRating: 3.8333333333333335,
        reviewsCount: 6,
      },
    },
  ],
  pageInfo: {
    startCursor: 0,
    endCursor: 29,
    currentPage: 0,
    hasNextPage: true,
  },
};

export const artworkMockData: Artwork = {
  id: 129884,
  title: "Starry Night and the Astronauts",
  artist: "Alma Thomas",
  image: {
    uri: "https://www.artic.edu/iiif/2/e966799b-97ee-1cc6-bd2f-a94b4b8bb8f9/full/843,/0/default.jpg",
    height: 6112,
    width: 5376,
  },
  description:
    "<p>After decades as a representational painter, in her seventies Alma Thomas turned to abstraction, creating shimmering, mosaic-like fields of color with rhythmic dabs of paint that were often inspired by forms from nature. The artist had been fascinated with space exploration since the late 1960s, and her later paintings often referenced America’s manned Apollo missions to the moon. Although she had never flown, Thomas began to paint as if she were in an airplane, capturing what she described as shifting patterns of light and streaks of color. “You look down on things,” she explained. “You streak through the clouds so fast. . . . You see only streaks of color.”</p>\n<p><em>Starry Night and the Astronauts</em> evokes the open expanse and celestial patterns of a night sky, but despite its narrative title, the work could also be read as an aerial view of a watery surface, playing with our sense of immersion within an otherwise flat picture plane. The viewer is immersed not only in the sense of organic expanse that this painting achieves, however, but also in an encounter with Thomas’s process: the surface here is clearly constructed stroke by stroke. Meanwhile, the glimpses of raw canvas between each primary-colored mark seem as vivid as the applied paint itself—almost as if the composition were backlit. Thomas relied on the enlivening properties of color throughout her late-blooming career. “Color is life,” she once proclaimed, “and light is the mother of color.” This painting was created in 1972, when the artist was eighty. In the same year, she became the first African American woman to receive a solo exhibition at a major art museum, the Whitney Museum of American Art in New York City.</p>\n",
  sizes: [
    {
      width: 40,
      height: 45,
      price: 345,
    },
    {
      width: 60,
      height: 68,
      price: 419,
    },
    {
      width: 80,
      height: 91,
      price: 493,
    },
    {
      width: 120,
      height: 136,
      price: 641,
    },
    {
      width: 160,
      height: 182,
      price: 887,
    },
  ],
  reviews: [
    {
      name: "Nicholas B.",
      date: "2024-10-09",
      rating: 3,
      text: "Decent addition to my collection, though not my favorite piece.",
    },
    {
      name: "Brandon K.",
      date: "2025-03-13",
      rating: 4,
      text: "The texture and depth of this print is incredible.",
    },
    {
      name: "Aaron J.",
      date: "2023-10-23",
      rating: 5,
      text: "Amazing artwork! It really brightens up the space.",
    },
  ],
};

export const newItemMockData: ShoppingCartItem = {
  id: "1",
  title: "Mock Artwork",
  artist: "Mock Artist",
  image: {
    width: 1024,
    height: 1792,
    uri: "https://example.com/mock-artwork.jpg",
  },
  size: {
    width: 100,
    height: 100,
    price: 1000,
  },
  quantity: 1,
};

export const shoppingCartMockData: ShoppingCartItem[] = [
  {
    id: "1",
    title: "Item 1",
    artist: "Artist 1",
    image: {
      width: 300,
      height: 400,
      uri: "image1.jpg",
    },
    size: {
      width: 30,
      height: 40,
      price: 100,
    },
    quantity: 1,
  },
  {
    id: "2",
    title: "Item 2",
    artist: "Artist 2",
    image: {
      width: 400,
      height: 500,
      uri: "image2.jpg",
    },
    size: {
      width: 40,
      height: 50,
      price: 200,
    },
    quantity: 2,
  },
];

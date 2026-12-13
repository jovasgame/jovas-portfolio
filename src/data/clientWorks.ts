import type { CategorySlug } from '../utils/router';

export interface ClientWorkImage {
  full: string;
  thumb: string;
  alt: string;
  width: number;
  height: number;
}

export interface ClientWorkGroup {
  id: string;
  client: string;
  slug: string;
  category: CategorySlug;
  count: number;
  images: ClientWorkImage[];
}

/**
 * Archivo real por cliente y disciplina, generado desde
 * "L:\\img portafolio\\Sitio WEB SELECCION" (imágenes optimizadas en public/portafolio).
 */
export const CLIENT_WORKS: ClientWorkGroup[] = [
  {
    "id": "ilustracion-seleccion",
    "client": "Selección",
    "slug": "seleccion",
    "category": "ilustracion",
    "count": 12,
    "images": [
      {
        "full": "/portafolio/ilustracion/seleccion/01.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/01-thumb.jpg",
        "alt": "Selección — pieza 1",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/ilustracion/seleccion/02.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/02-thumb.jpg",
        "alt": "Selección — pieza 2",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/ilustracion/seleccion/03.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/03-thumb.jpg",
        "alt": "Selección — pieza 3",
        "width": 1500,
        "height": 1159
      },
      {
        "full": "/portafolio/ilustracion/seleccion/04.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/04-thumb.jpg",
        "alt": "Selección — pieza 4",
        "width": 1500,
        "height": 1480
      },
      {
        "full": "/portafolio/ilustracion/seleccion/05.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/05-thumb.jpg",
        "alt": "Selección — pieza 5",
        "width": 1363,
        "height": 1123
      },
      {
        "full": "/portafolio/ilustracion/seleccion/06.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/06-thumb.jpg",
        "alt": "Selección — pieza 6",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/ilustracion/seleccion/07.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/07-thumb.jpg",
        "alt": "Selección — pieza 7",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/ilustracion/seleccion/08.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/08-thumb.jpg",
        "alt": "Selección — pieza 8",
        "width": 1500,
        "height": 844
      },
      {
        "full": "/portafolio/ilustracion/seleccion/09.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/09-thumb.jpg",
        "alt": "Selección — pieza 9",
        "width": 1500,
        "height": 970
      },
      {
        "full": "/portafolio/ilustracion/seleccion/10.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/10-thumb.jpg",
        "alt": "Selección — pieza 10",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/ilustracion/seleccion/11.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/11-thumb.jpg",
        "alt": "Selección — pieza 11",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/ilustracion/seleccion/12.jpg",
        "thumb": "/portafolio/ilustracion/seleccion/12-thumb.jpg",
        "alt": "Selección — pieza 12",
        "width": 1500,
        "height": 970
      }
    ]
  },
  {
    "id": "marcas-branding-intelmax",
    "client": "Intelmax",
    "slug": "intelmax",
    "category": "marcas-branding",
    "count": 6,
    "images": [
      {
        "full": "/portafolio/marcas-branding/intelmax/01.jpg",
        "thumb": "/portafolio/marcas-branding/intelmax/01-thumb.jpg",
        "alt": "Intelmax — pieza 1",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/intelmax/02.jpg",
        "thumb": "/portafolio/marcas-branding/intelmax/02-thumb.jpg",
        "alt": "Intelmax — pieza 2",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/intelmax/03.jpg",
        "thumb": "/portafolio/marcas-branding/intelmax/03-thumb.jpg",
        "alt": "Intelmax — pieza 3",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/intelmax/04.jpg",
        "thumb": "/portafolio/marcas-branding/intelmax/04-thumb.jpg",
        "alt": "Intelmax — pieza 4",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/intelmax/05.jpg",
        "thumb": "/portafolio/marcas-branding/intelmax/05-thumb.jpg",
        "alt": "Intelmax — pieza 5",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/intelmax/06.jpg",
        "thumb": "/portafolio/marcas-branding/intelmax/06-thumb.jpg",
        "alt": "Intelmax — pieza 6",
        "width": 960,
        "height": 960
      }
    ]
  },
  {
    "id": "marcas-branding-marca-jovas",
    "client": "Marca Jovas",
    "slug": "marca-jovas",
    "category": "marcas-branding",
    "count": 5,
    "images": [
      {
        "full": "/portafolio/marcas-branding/marca-jovas/01.jpg",
        "thumb": "/portafolio/marcas-branding/marca-jovas/01-thumb.jpg",
        "alt": "Marca Jovas — pieza 1",
        "width": 1500,
        "height": 1125
      },
      {
        "full": "/portafolio/marcas-branding/marca-jovas/02.jpg",
        "thumb": "/portafolio/marcas-branding/marca-jovas/02-thumb.jpg",
        "alt": "Marca Jovas — pieza 2",
        "width": 1500,
        "height": 1421
      },
      {
        "full": "/portafolio/marcas-branding/marca-jovas/03.jpg",
        "thumb": "/portafolio/marcas-branding/marca-jovas/03-thumb.jpg",
        "alt": "Marca Jovas — pieza 3",
        "width": 1500,
        "height": 1066
      },
      {
        "full": "/portafolio/marcas-branding/marca-jovas/04.jpg",
        "thumb": "/portafolio/marcas-branding/marca-jovas/04-thumb.jpg",
        "alt": "Marca Jovas — pieza 4",
        "width": 600,
        "height": 600
      },
      {
        "full": "/portafolio/marcas-branding/marca-jovas/05.jpg",
        "thumb": "/portafolio/marcas-branding/marca-jovas/05-thumb.jpg",
        "alt": "Marca Jovas — pieza 5",
        "width": 1500,
        "height": 1327
      }
    ]
  },
  {
    "id": "marcas-branding-maverick",
    "client": "Maverick",
    "slug": "maverick",
    "category": "marcas-branding",
    "count": 5,
    "images": [
      {
        "full": "/portafolio/marcas-branding/maverick/01.jpg",
        "thumb": "/portafolio/marcas-branding/maverick/01-thumb.jpg",
        "alt": "Maverick — pieza 1",
        "width": 1500,
        "height": 733
      },
      {
        "full": "/portafolio/marcas-branding/maverick/02.jpg",
        "thumb": "/portafolio/marcas-branding/maverick/02-thumb.jpg",
        "alt": "Maverick — pieza 2",
        "width": 1500,
        "height": 1120
      },
      {
        "full": "/portafolio/marcas-branding/maverick/03.jpg",
        "thumb": "/portafolio/marcas-branding/maverick/03-thumb.jpg",
        "alt": "Maverick — pieza 3",
        "width": 1500,
        "height": 1120
      },
      {
        "full": "/portafolio/marcas-branding/maverick/04.jpg",
        "thumb": "/portafolio/marcas-branding/maverick/04-thumb.jpg",
        "alt": "Maverick — pieza 4",
        "width": 1500,
        "height": 1227
      },
      {
        "full": "/portafolio/marcas-branding/maverick/05.jpg",
        "thumb": "/portafolio/marcas-branding/maverick/05-thumb.jpg",
        "alt": "Maverick — pieza 5",
        "width": 1500,
        "height": 1120
      }
    ]
  },
  {
    "id": "marcas-branding-mending",
    "client": "Mending",
    "slug": "mending",
    "category": "marcas-branding",
    "count": 7,
    "images": [
      {
        "full": "/portafolio/marcas-branding/mending/01.jpg",
        "thumb": "/portafolio/marcas-branding/mending/01-thumb.jpg",
        "alt": "Mending — pieza 1",
        "width": 761,
        "height": 1008
      },
      {
        "full": "/portafolio/marcas-branding/mending/02.jpg",
        "thumb": "/portafolio/marcas-branding/mending/02-thumb.jpg",
        "alt": "Mending — pieza 2",
        "width": 1080,
        "height": 1080
      },
      {
        "full": "/portafolio/marcas-branding/mending/03.jpg",
        "thumb": "/portafolio/marcas-branding/mending/03-thumb.jpg",
        "alt": "Mending — pieza 3",
        "width": 1080,
        "height": 1080
      },
      {
        "full": "/portafolio/marcas-branding/mending/04.jpg",
        "thumb": "/portafolio/marcas-branding/mending/04-thumb.jpg",
        "alt": "Mending — pieza 4",
        "width": 1080,
        "height": 1080
      },
      {
        "full": "/portafolio/marcas-branding/mending/05.jpg",
        "thumb": "/portafolio/marcas-branding/mending/05-thumb.jpg",
        "alt": "Mending — pieza 5",
        "width": 498,
        "height": 1500
      },
      {
        "full": "/portafolio/marcas-branding/mending/06.jpg",
        "thumb": "/portafolio/marcas-branding/mending/06-thumb.jpg",
        "alt": "Mending — pieza 6",
        "width": 1500,
        "height": 579
      },
      {
        "full": "/portafolio/marcas-branding/mending/07.jpg",
        "thumb": "/portafolio/marcas-branding/mending/07-thumb.jpg",
        "alt": "Mending — pieza 7",
        "width": 1500,
        "height": 579
      }
    ]
  },
  {
    "id": "marcas-branding-otras-marcas",
    "client": "Otras Marcas",
    "slug": "otras-marcas",
    "category": "marcas-branding",
    "count": 3,
    "images": [
      {
        "full": "/portafolio/marcas-branding/otras-marcas/01.jpg",
        "thumb": "/portafolio/marcas-branding/otras-marcas/01-thumb.jpg",
        "alt": "Otras Marcas — pieza 1",
        "width": 1122,
        "height": 1122
      },
      {
        "full": "/portafolio/marcas-branding/otras-marcas/02.jpg",
        "thumb": "/portafolio/marcas-branding/otras-marcas/02-thumb.jpg",
        "alt": "Otras Marcas — pieza 2",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/otras-marcas/03.jpg",
        "thumb": "/portafolio/marcas-branding/otras-marcas/03-thumb.jpg",
        "alt": "Otras Marcas — pieza 3",
        "width": 1000,
        "height": 1000
      }
    ]
  },
  {
    "id": "marcas-branding-post-socialmedia",
    "client": "Post socialmedia",
    "slug": "post-socialmedia",
    "category": "marcas-branding",
    "count": 6,
    "images": [
      {
        "full": "/portafolio/marcas-branding/post-socialmedia/01.jpg",
        "thumb": "/portafolio/marcas-branding/post-socialmedia/01-thumb.jpg",
        "alt": "Post socialmedia — pieza 1",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/post-socialmedia/02.jpg",
        "thumb": "/portafolio/marcas-branding/post-socialmedia/02-thumb.jpg",
        "alt": "Post socialmedia — pieza 2",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/marcas-branding/post-socialmedia/03.jpg",
        "thumb": "/portafolio/marcas-branding/post-socialmedia/03-thumb.jpg",
        "alt": "Post socialmedia — pieza 3",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/marcas-branding/post-socialmedia/04.jpg",
        "thumb": "/portafolio/marcas-branding/post-socialmedia/04-thumb.jpg",
        "alt": "Post socialmedia — pieza 4",
        "width": 1013,
        "height": 1025
      },
      {
        "full": "/portafolio/marcas-branding/post-socialmedia/05.jpg",
        "thumb": "/portafolio/marcas-branding/post-socialmedia/05-thumb.jpg",
        "alt": "Post socialmedia — pieza 5",
        "width": 1013,
        "height": 1025
      },
      {
        "full": "/portafolio/marcas-branding/post-socialmedia/06.jpg",
        "thumb": "/portafolio/marcas-branding/post-socialmedia/06-thumb.jpg",
        "alt": "Post socialmedia — pieza 6",
        "width": 1500,
        "height": 1500
      }
    ]
  },
  {
    "id": "marcas-branding-rediseno-codreisa",
    "client": "Rediseño Codreisa",
    "slug": "rediseno-codreisa",
    "category": "marcas-branding",
    "count": 4,
    "images": [
      {
        "full": "/portafolio/marcas-branding/rediseno-codreisa/01.jpg",
        "thumb": "/portafolio/marcas-branding/rediseno-codreisa/01-thumb.jpg",
        "alt": "Rediseño Codreisa — pieza 1",
        "width": 1111,
        "height": 569
      },
      {
        "full": "/portafolio/marcas-branding/rediseno-codreisa/02.jpg",
        "thumb": "/portafolio/marcas-branding/rediseno-codreisa/02-thumb.jpg",
        "alt": "Rediseño Codreisa — pieza 2",
        "width": 1253,
        "height": 615
      },
      {
        "full": "/portafolio/marcas-branding/rediseno-codreisa/03.jpg",
        "thumb": "/portafolio/marcas-branding/rediseno-codreisa/03-thumb.jpg",
        "alt": "Rediseño Codreisa — pieza 3",
        "width": 1324,
        "height": 660
      },
      {
        "full": "/portafolio/marcas-branding/rediseno-codreisa/04.jpg",
        "thumb": "/portafolio/marcas-branding/rediseno-codreisa/04-thumb.jpg",
        "alt": "Rediseño Codreisa — pieza 4",
        "width": 1300,
        "height": 629
      }
    ]
  },
  {
    "id": "marcas-branding-unichemical",
    "client": "Unichemical",
    "slug": "unichemical",
    "category": "marcas-branding",
    "count": 8,
    "images": [
      {
        "full": "/portafolio/marcas-branding/unichemical/01.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/01-thumb.jpg",
        "alt": "Unichemical — pieza 1",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/unichemical/02.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/02-thumb.jpg",
        "alt": "Unichemical — pieza 2",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/unichemical/03.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/03-thumb.jpg",
        "alt": "Unichemical — pieza 3",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/unichemical/04.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/04-thumb.jpg",
        "alt": "Unichemical — pieza 4",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/unichemical/05.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/05-thumb.jpg",
        "alt": "Unichemical — pieza 5",
        "width": 1417,
        "height": 669
      },
      {
        "full": "/portafolio/marcas-branding/unichemical/06.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/06-thumb.jpg",
        "alt": "Unichemical — pieza 6",
        "width": 1417,
        "height": 669
      },
      {
        "full": "/portafolio/marcas-branding/unichemical/07.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/07-thumb.jpg",
        "alt": "Unichemical — pieza 7",
        "width": 1000,
        "height": 1000
      },
      {
        "full": "/portafolio/marcas-branding/unichemical/08.jpg",
        "thumb": "/portafolio/marcas-branding/unichemical/08-thumb.jpg",
        "alt": "Unichemical — pieza 8",
        "width": 1000,
        "height": 1000
      }
    ]
  },
  {
    "id": "marcas-branding-variedades-franco",
    "client": "Variedades Franco",
    "slug": "variedades-franco",
    "category": "marcas-branding",
    "count": 4,
    "images": [
      {
        "full": "/portafolio/marcas-branding/variedades-franco/01.jpg",
        "thumb": "/portafolio/marcas-branding/variedades-franco/01-thumb.jpg",
        "alt": "Variedades Franco — pieza 1",
        "width": 1500,
        "height": 624
      },
      {
        "full": "/portafolio/marcas-branding/variedades-franco/02.jpg",
        "thumb": "/portafolio/marcas-branding/variedades-franco/02-thumb.jpg",
        "alt": "Variedades Franco — pieza 2",
        "width": 1500,
        "height": 849
      },
      {
        "full": "/portafolio/marcas-branding/variedades-franco/03.jpg",
        "thumb": "/portafolio/marcas-branding/variedades-franco/03-thumb.jpg",
        "alt": "Variedades Franco — pieza 3",
        "width": 1500,
        "height": 570
      },
      {
        "full": "/portafolio/marcas-branding/variedades-franco/04.jpg",
        "thumb": "/portafolio/marcas-branding/variedades-franco/04-thumb.jpg",
        "alt": "Variedades Franco — pieza 4",
        "width": 1500,
        "height": 1500
      }
    ]
  },
  {
    "id": "marcas-branding-variedades-genesis",
    "client": "Variedades Genesis",
    "slug": "variedades-genesis",
    "category": "marcas-branding",
    "count": 3,
    "images": [
      {
        "full": "/portafolio/marcas-branding/variedades-genesis/01.jpg",
        "thumb": "/portafolio/marcas-branding/variedades-genesis/01-thumb.jpg",
        "alt": "Variedades Genesis — pieza 1",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/marcas-branding/variedades-genesis/02.jpg",
        "thumb": "/portafolio/marcas-branding/variedades-genesis/02-thumb.jpg",
        "alt": "Variedades Genesis — pieza 2",
        "width": 1183,
        "height": 1500
      },
      {
        "full": "/portafolio/marcas-branding/variedades-genesis/03.jpg",
        "thumb": "/portafolio/marcas-branding/variedades-genesis/03-thumb.jpg",
        "alt": "Variedades Genesis — pieza 3",
        "width": 1009,
        "height": 1280
      }
    ]
  },
  {
    "id": "modelado-3d-arma",
    "client": "Arma",
    "slug": "arma",
    "category": "modelado-3d",
    "count": 4,
    "images": [
      {
        "full": "/portafolio/modelado-3d/arma/01.jpg",
        "thumb": "/portafolio/modelado-3d/arma/01-thumb.jpg",
        "alt": "Arma — pieza 1",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/arma/02.jpg",
        "thumb": "/portafolio/modelado-3d/arma/02-thumb.jpg",
        "alt": "Arma — pieza 2",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/arma/03.jpg",
        "thumb": "/portafolio/modelado-3d/arma/03-thumb.jpg",
        "alt": "Arma — pieza 3",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/arma/04.jpg",
        "thumb": "/portafolio/modelado-3d/arma/04-thumb.jpg",
        "alt": "Arma — pieza 4",
        "width": 1500,
        "height": 1500
      }
    ]
  },
  {
    "id": "modelado-3d-casa",
    "client": "Casa",
    "slug": "casa",
    "category": "modelado-3d",
    "count": 6,
    "images": [
      {
        "full": "/portafolio/modelado-3d/casa/01.jpg",
        "thumb": "/portafolio/modelado-3d/casa/01-thumb.jpg",
        "alt": "Casa — pieza 1",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/modelado-3d/casa/02.jpg",
        "thumb": "/portafolio/modelado-3d/casa/02-thumb.jpg",
        "alt": "Casa — pieza 2",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/modelado-3d/casa/03.jpg",
        "thumb": "/portafolio/modelado-3d/casa/03-thumb.jpg",
        "alt": "Casa — pieza 3",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/modelado-3d/casa/04.jpg",
        "thumb": "/portafolio/modelado-3d/casa/04-thumb.jpg",
        "alt": "Casa — pieza 4",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/modelado-3d/casa/05.jpg",
        "thumb": "/portafolio/modelado-3d/casa/05-thumb.jpg",
        "alt": "Casa — pieza 5",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/modelado-3d/casa/06.jpg",
        "thumb": "/portafolio/modelado-3d/casa/06-thumb.jpg",
        "alt": "Casa — pieza 6",
        "width": 1500,
        "height": 843
      }
    ]
  },
  {
    "id": "modelado-3d-cuarto",
    "client": "Cuarto",
    "slug": "cuarto",
    "category": "modelado-3d",
    "count": 5,
    "images": [
      {
        "full": "/portafolio/modelado-3d/cuarto/01.jpg",
        "thumb": "/portafolio/modelado-3d/cuarto/01-thumb.jpg",
        "alt": "Cuarto — pieza 1",
        "width": 1500,
        "height": 1045
      },
      {
        "full": "/portafolio/modelado-3d/cuarto/02.jpg",
        "thumb": "/portafolio/modelado-3d/cuarto/02-thumb.jpg",
        "alt": "Cuarto — pieza 2",
        "width": 1500,
        "height": 1045
      },
      {
        "full": "/portafolio/modelado-3d/cuarto/03.jpg",
        "thumb": "/portafolio/modelado-3d/cuarto/03-thumb.jpg",
        "alt": "Cuarto — pieza 3",
        "width": 1500,
        "height": 1045
      },
      {
        "full": "/portafolio/modelado-3d/cuarto/04.jpg",
        "thumb": "/portafolio/modelado-3d/cuarto/04-thumb.jpg",
        "alt": "Cuarto — pieza 4",
        "width": 1500,
        "height": 1045
      },
      {
        "full": "/portafolio/modelado-3d/cuarto/05.jpg",
        "thumb": "/portafolio/modelado-3d/cuarto/05-thumb.jpg",
        "alt": "Cuarto — pieza 5",
        "width": 600,
        "height": 600
      }
    ]
  },
  {
    "id": "modelado-3d-mokup-mending",
    "client": "Mokup Mending",
    "slug": "mokup-mending",
    "category": "modelado-3d",
    "count": 5,
    "images": [
      {
        "full": "/portafolio/modelado-3d/mokup-mending/01.jpg",
        "thumb": "/portafolio/modelado-3d/mokup-mending/01-thumb.jpg",
        "alt": "Mokup Mending — pieza 1",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/mokup-mending/02.jpg",
        "thumb": "/portafolio/modelado-3d/mokup-mending/02-thumb.jpg",
        "alt": "Mokup Mending — pieza 2",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/modelado-3d/mokup-mending/03.jpg",
        "thumb": "/portafolio/modelado-3d/mokup-mending/03-thumb.jpg",
        "alt": "Mokup Mending — pieza 3",
        "width": 1500,
        "height": 843
      },
      {
        "full": "/portafolio/modelado-3d/mokup-mending/04.jpg",
        "thumb": "/portafolio/modelado-3d/mokup-mending/04-thumb.jpg",
        "alt": "Mokup Mending — pieza 4",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/mokup-mending/05.jpg",
        "thumb": "/portafolio/modelado-3d/mokup-mending/05-thumb.jpg",
        "alt": "Mokup Mending — pieza 5",
        "width": 1500,
        "height": 1500
      }
    ]
  },
  {
    "id": "modelado-3d-personajes",
    "client": "Personajes",
    "slug": "personajes",
    "category": "modelado-3d",
    "count": 9,
    "images": [
      {
        "full": "/portafolio/modelado-3d/personajes/01.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/01-thumb.jpg",
        "alt": "Personajes — pieza 1",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/personajes/02.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/02-thumb.jpg",
        "alt": "Personajes — pieza 2",
        "width": 1130,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/personajes/03.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/03-thumb.jpg",
        "alt": "Personajes — pieza 3",
        "width": 1500,
        "height": 752
      },
      {
        "full": "/portafolio/modelado-3d/personajes/04.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/04-thumb.jpg",
        "alt": "Personajes — pieza 4",
        "width": 1280,
        "height": 1280
      },
      {
        "full": "/portafolio/modelado-3d/personajes/05.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/05-thumb.jpg",
        "alt": "Personajes — pieza 5",
        "width": 1280,
        "height": 1280
      },
      {
        "full": "/portafolio/modelado-3d/personajes/06.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/06-thumb.jpg",
        "alt": "Personajes — pieza 6",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/personajes/07.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/07-thumb.jpg",
        "alt": "Personajes — pieza 7",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/personajes/08.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/08-thumb.jpg",
        "alt": "Personajes — pieza 8",
        "width": 1500,
        "height": 1500
      },
      {
        "full": "/portafolio/modelado-3d/personajes/09.jpg",
        "thumb": "/portafolio/modelado-3d/personajes/09-thumb.jpg",
        "alt": "Personajes — pieza 9",
        "width": 1500,
        "height": 1278
      }
    ]
  },
  {
    "id": "fotografia-seleccion",
    "client": "Selección",
    "slug": "seleccion",
    "category": "fotografia",
    "count": 15,
    "images": [
      {
        "full": "/portafolio/fotografia/seleccion/01.jpg",
        "thumb": "/portafolio/fotografia/seleccion/01-thumb.jpg",
        "alt": "Selección — pieza 1",
        "width": 1499,
        "height": 1000
      },
      {
        "full": "/portafolio/fotografia/seleccion/02.jpg",
        "thumb": "/portafolio/fotografia/seleccion/02-thumb.jpg",
        "alt": "Selección — pieza 2",
        "width": 1500,
        "height": 999
      },
      {
        "full": "/portafolio/fotografia/seleccion/03.jpg",
        "thumb": "/portafolio/fotografia/seleccion/03-thumb.jpg",
        "alt": "Selección — pieza 3",
        "width": 1500,
        "height": 1000
      },
      {
        "full": "/portafolio/fotografia/seleccion/04.jpg",
        "thumb": "/portafolio/fotografia/seleccion/04-thumb.jpg",
        "alt": "Selección — pieza 4",
        "width": 1500,
        "height": 1168
      },
      {
        "full": "/portafolio/fotografia/seleccion/05.jpg",
        "thumb": "/portafolio/fotografia/seleccion/05-thumb.jpg",
        "alt": "Selección — pieza 5",
        "width": 1500,
        "height": 844
      },
      {
        "full": "/portafolio/fotografia/seleccion/06.jpg",
        "thumb": "/portafolio/fotografia/seleccion/06-thumb.jpg",
        "alt": "Selección — pieza 6",
        "width": 1500,
        "height": 1000
      },
      {
        "full": "/portafolio/fotografia/seleccion/07.jpg",
        "thumb": "/portafolio/fotografia/seleccion/07-thumb.jpg",
        "alt": "Selección — pieza 7",
        "width": 1500,
        "height": 1000
      },
      {
        "full": "/portafolio/fotografia/seleccion/08.jpg",
        "thumb": "/portafolio/fotografia/seleccion/08-thumb.jpg",
        "alt": "Selección — pieza 8",
        "width": 1500,
        "height": 1077
      },
      {
        "full": "/portafolio/fotografia/seleccion/09.jpg",
        "thumb": "/portafolio/fotografia/seleccion/09-thumb.jpg",
        "alt": "Selección — pieza 9",
        "width": 1500,
        "height": 1000
      },
      {
        "full": "/portafolio/fotografia/seleccion/10.jpg",
        "thumb": "/portafolio/fotografia/seleccion/10-thumb.jpg",
        "alt": "Selección — pieza 10",
        "width": 1500,
        "height": 1082
      },
      {
        "full": "/portafolio/fotografia/seleccion/11.jpg",
        "thumb": "/portafolio/fotografia/seleccion/11-thumb.jpg",
        "alt": "Selección — pieza 11",
        "width": 1500,
        "height": 875
      },
      {
        "full": "/portafolio/fotografia/seleccion/12.jpg",
        "thumb": "/portafolio/fotografia/seleccion/12-thumb.jpg",
        "alt": "Selección — pieza 12",
        "width": 1500,
        "height": 1155
      },
      {
        "full": "/portafolio/fotografia/seleccion/13.jpg",
        "thumb": "/portafolio/fotografia/seleccion/13-thumb.jpg",
        "alt": "Selección — pieza 13",
        "width": 1500,
        "height": 1000
      },
      {
        "full": "/portafolio/fotografia/seleccion/14.jpg",
        "thumb": "/portafolio/fotografia/seleccion/14-thumb.jpg",
        "alt": "Selección — pieza 14",
        "width": 1500,
        "height": 1000
      },
      {
        "full": "/portafolio/fotografia/seleccion/15.jpg",
        "thumb": "/portafolio/fotografia/seleccion/15-thumb.jpg",
        "alt": "Selección — pieza 15",
        "width": 1500,
        "height": 1000
      }
    ]
  }
];

export const getClientWorks = (slug: CategorySlug): ClientWorkGroup[] =>
  CLIENT_WORKS.filter((group) => group.category === slug);

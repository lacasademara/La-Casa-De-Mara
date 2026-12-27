const PRODUCTOS = [
  {
    "id": 1,
    "nombre": "Pulsera de Cuentas Azules",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Pulsera elástica de cuentas esféricas azul intenso combinadas con esferas doradas.",
    "imagen": "img/p01.jpg"
  },
  {
    "id": 2,
    "nombre": "Anillo Búho con Piedra Azul",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Anillo dorado con diseño de búho calado y una piedra azul en forma de gota.",
    "imagen": "img/p02.jpg"
  },
  {
    "id": 3,
    "nombre": "Set Collar y Aretes Trébol Verde",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado con colgante de trébol esmaltado en verde y aretes de botón a juego.",
    "imagen": "img/p03.jpg"
  },
  {
    "id": 4,
    "nombre": "Aretes Argolla con Cristales",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Aretes de argolla dorada gruesa con una línea de cristales brillantes.",
    "imagen": "img/p04.jpg"
  },
  {
    "id": 5,
    "nombre": "Set Collar y Aretes Árbol de la Vida",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado con dije circular de árbol de la vida calado y aretes de botón a juego.",
    "imagen": "img/p05.jpg"
  },
  {
    "id": 6,
    "nombre": "Anillo Corazón Brillante",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Anillo de plata con un corazón de cristal facetado como pieza central.",
    "imagen": "img/p06.jpg"
  },
  {
    "id": 7,
    "nombre": "Aretes Piedra Verde Colgante",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Aretes colgantes plateados con piedra verde vetada en forma de lágrima.",
    "imagen": "img/p07.jpg"
  },
  {
    "id": 8,
    "nombre": "Brazalete Calado de Plata",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Brazalete rígido de plata con diseño calado de círculos entrelazados.",
    "imagen": "img/p08.jpg"
  },
  {
    "id": 9,
    "nombre": "Pulsera de Conchas Nácar",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Pulsera de discos de concha nácar en tonos blancos y grises con destellos tornasol.",
    "imagen": "img/p09.jpg"
  },
  {
    "id": 10,
    "nombre": "Set Collar y Aretes Flor Verde",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado con colgante de flor de pétalos verdes y aretes de botón a juego.",
    "imagen": "img/p10.jpg"
  },
  {
    "id": 11,
    "nombre": "Anillos Flor Dorados",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Par de anillos dorados de banda abierta con motivo de flor calada.",
    "imagen": "img/p11.jpg"
  },
  {
    "id": 12,
    "nombre": "Set Collar y Aretes Árbol de la Vida II",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado con dije de árbol de la vida y aretes de botón a juego, de cadena fina.",
    "imagen": "img/p12.jpg"
  },
  {
    "id": 13,
    "nombre": "Anillos Flor Dorados II",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Par de anillos dorados con flores caladas en el frente.",
    "imagen": "img/p13.jpg"
  },
  {
    "id": 14,
    "nombre": "Set Leopardo",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Set de collar y aretes con dijes cuadrados de estampado leopardo en tono dorado.",
    "imagen": "img/p14.jpg"
  },
  {
    "id": 15,
    "nombre": "Set Anillos Apilables",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Juego de anillos finos apilables que combinan tonos dorado y plateado.",
    "imagen": "img/p15.jpg"
  },
  {
    "id": 16,
    "nombre": "Aretes Argolla Piedra Verde",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Aretes de argolla dorada con piedra verde triangular facetada como colgante.",
    "imagen": "img/p16.jpg"
  },
  {
    "id": 17,
    "nombre": "Pulsera de Conchas Marrón",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Pulsera de discos de concha en tonos marrón y crema con brillo nacarado.",
    "imagen": "img/p17.jpg"
  },
  {
    "id": 18,
    "nombre": "Pulsera de Cuentas Moradas",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Pulsera de cuentas moradas translúcidas combinadas con esferas plateadas.",
    "imagen": "img/p18.jpg"
  },
  {
    "id": 19,
    "nombre": "Anillo Corazón Azul",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Anillo de plata con un corazón cubierto de pequeñas piedras azules.",
    "imagen": "img/p19.jpg"
  },
  {
    "id": 20,
    "nombre": "Collar Cadena Serpiente",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado de cadena serpiente tejida, ideal para usar solo o con dije.",
    "imagen": "img/p20.jpg"
  },
  {
    "id": 21,
    "nombre": "Set Brazalete y Anillo con Esferas",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Brazalete abierto dorado con esferas y anillo a juego.",
    "imagen": "img/p21.jpg"
  },
  {
    "id": 22,
    "nombre": "Reloj Deportivo Digital Negro",
    "categoria": "Relojes",
    "precio": null,
    "descripcion": "Reloj deportivo digital negro con pantalla multifunción y correa resistente.",
    "imagen": "img/p22.jpg"
  },
  {
    "id": 23,
    "nombre": "Pulsera de Conchas Perladas",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Pulsera de piezas de concha irregulares con acabado perlado y detalles dorados.",
    "imagen": "img/p23.jpg"
  },
  {
    "id": 24,
    "nombre": "Set Collar y Aretes Filigrana",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado con esferas caladas de filigrana y aretes de botón a juego.",
    "imagen": "img/p24.jpg"
  },
  {
    "id": 25,
    "nombre": "Pulsera de Cuentas Rojas",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Pulsera elástica de cuentas rojo vino con esferas doradas intercaladas.",
    "imagen": "img/p25.jpg"
  },
  {
    "id": 26,
    "nombre": "Set Ojo de Tigre",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado con colgante ovalado de ojo de tigre y aretes a juego.",
    "imagen": "img/p26.jpg"
  },
  {
    "id": 27,
    "nombre": "Anillo Ancho Multipistas",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Anillo ancho dorado formado por varias bandas apiladas con textura trenzada.",
    "imagen": "img/p27.jpg"
  },
  {
    "id": 28,
    "nombre": "Anillo Calado",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Anillo de plata con diseño calado de eslabones entrelazados.",
    "imagen": "img/p28.jpg"
  },
  {
    "id": 29,
    "nombre": "Anillo Capas con Cristales",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Anillo de plata de bandas cruzadas con una línea de cristales brillantes.",
    "imagen": "img/p29.jpg"
  },
  {
    "id": 30,
    "nombre": "Pulsera de Monedas",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Pulsera de plata con monedas redondas grabadas como eslabones.",
    "imagen": "img/p30.jpg"
  },
  {
    "id": 31,
    "nombre": "Aretes Argolla Trenzados",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Aretes de argolla dorada con textura trenzada.",
    "imagen": "img/p31.jpg"
  },
  {
    "id": 32,
    "nombre": "Aretes Argolla Trenzados Grandes",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Aretes de argolla dorada grande con textura trenzada.",
    "imagen": "img/p32.jpg"
  },
  {
    "id": 33,
    "nombre": "Anillo Multipistas",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Anillo dorado de varias bandas lisas superpuestas.",
    "imagen": "img/p33.jpg"
  },
  {
    "id": 34,
    "nombre": "Set Collar y Aretes Flor Medallón",
    "categoria": "Oro",
    "precio": null,
    "descripcion": "Collar dorado con medallón circular de flor calada y aretes a juego.",
    "imagen": "img/p34.jpg"
  },
  {
    "id": 35,
    "nombre": "Pulsera de Triángulos Nácar",
    "categoria": "Joyas",
    "precio": null,
    "descripcion": "Pulsera de piezas triangulares de nácar blanco unidas con detalles dorados.",
    "imagen": "img/p35.jpg"
  },
  {
    "id": 36,
    "nombre": "Anillo Flor",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Anillo de plata con una flor calada como detalle central.",
    "imagen": "img/p36.jpg"
  },
  {
    "id": 37,
    "nombre": "Reloj Deportivo Negro",
    "categoria": "Relojes",
    "precio": null,
    "descripcion": "Reloj deportivo negro de correa ancha con esfera de estilo cronógrafo.",
    "imagen": "img/p37.jpg"
  },
  {
    "id": 38,
    "nombre": "Collar Mariposa Negra",
    "categoria": "Plata",
    "precio": null,
    "descripcion": "Collar de cadena plateada con colgante de mariposa negra de borde plateado.",
    "imagen": "img/p38.jpg"
  }
];

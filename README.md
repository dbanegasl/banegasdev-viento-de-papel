# Viento de papel ✈️

Un avión de papel vuela sobre los tejados de una ciudad andina al atardecer. Empezó como **una sola imagen** hecha con Nano Banana 3.

[![Viento de papel](portada.jpg)](https://banegas.dev/juegos/viento-de-papel/)

**[▶ Juégalo en tu navegador](https://banegas.dev/juegos/viento-de-papel/)** · [Mira el video](https://www.youtube.com/shorts/8oAOuGpi53I) · [Paso a paso en banegas.dev](https://banegas.dev/v/cree-un-juego-con-nano-banana-3)

> ⭐ **¿Te sirvió?** Deja una estrella arriba a la derecha. Así sé que quieres más juegos con su código.

## Controles

| Acción | Teclado | Teléfono |
|---|---|---|
| Subir | Mantén `espacio` | Botón «Aire» |
| Esquivar | `←` `→` | Botones de flecha |

## Ábrelo en tu computadora

1. Toca **Code → Download ZIP** y descomprime, o clona el repositorio:
   ```bash
   git clone https://github.com/dbanegasl/banegasdev-viento-de-papel.git
   ```
2. Abre `index.html` con doble clic. No hay que instalar nada.

## Hazlo tuyo

- **Cambia el paisaje:** reemplaza `capa1.webp` a `capa5.webp`. La 1 es el cielo y la 5, los tejados.
- **Cambia la velocidad:** en `juego.js`, los números de `vel`. Lejos, lento; cerca, rápido.
- **Cambia los obstáculos:** en `juego.js`, la lista `ruta`.

¿Hiciste tu versión? Cuéntala en [Issues](https://github.com/dbanegasl/banegasdev-viento-de-papel/issues) con una captura. También sirve para errores e ideas.

## Los pedidos que usé

### 1. Pide el paisaje

Abre Gemini, elige crear una imagen y pega esto. Cambia el lugar por el tuyo.

```text
Crea una ilustración horizontal 16:9 para un juego 2D de plataformas. Atardecer andino en dos planos bien separados. Al fondo, cielo violeta con un gran sol naranja y montañas lilas. Delante, una franja continua de tejados azul noche con ventanas doradas, cúpulas y azoteas planas en el tercio inferior. Vista lateral, formas limpias, sin personajes, texto, logos ni interfaz.
```

### 2. Sepáralo en capas

Adjunta tu imagen. Al mover cada capa a distinta velocidad, el paisaje gana profundidad.

```text
Separa este paisaje con Nano Banana 3 en cinco capas para un juego 2D. De atrás hacia delante: cielo con sol y nubes, cordillera lejana, colinas cercanas, pueblo con cúpulas y tejados del primer plano. Entrega cinco PNG independientes alineados, con el mismo lienzo 16:9. Fondo completo y transparencia real en las demás capas. Rellena lo que estaba tapado. Sin collage, sin texto y sin cambiar el estilo.
```

### 3. Conviértelo en un juego

Guarda las imágenes como capa1.png a capa5.png, junto al código que te dé.

```text
Monta las cinco capas en un juego de avión de papel. Mantener ESPACIO enciende un ventilador abajo que sigue al avión y lo eleva. Al soltar, cae. Con ← y → esquivo edificios y globos. Mueve cada PNG a distinta velocidad, con los tejados delante del avión. Usa capa1.png a capa5.png en ese orden. Dame el código aquí, en un solo bloque HTML breve y sin librerías, Canvas vertical de 540 × 960, física a 60 Hz con inercia, colisiones, meta y reinicio. Sin generar otras imágenes.
```

### 4. Ajústalo a tu gusto

La primera versión no salió perfecta: hubo que mover el pueblo, dibujar mejor las torres y equilibrar los obstáculos. En el código, cambia los números de «vel» y «ruta» y mira qué pasa.

## Créditos

Imágenes: Nano Banana 3. Código: Gemini Neon, GPT Astra 6 y Claude Opus 5.5, con dirección de Daniel. Este proyecto es independiente y no tiene relación con Google.

Hecho en Cuenca, Ecuador, por [Banegas Dev](https://banegas.dev) · [YouTube](https://www.youtube.com/@BanegasDev)

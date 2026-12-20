## Imágenes del recorrido a pantalla completa

Se generaron con la herramienta integrada para probar el recorrido. Los personajes del estante son diseños de muestra. La consulta usa el número de WhatsApp impreso en `29.png` del manual. Su vigencia queda por confirmar antes de publicar.

## Versión centrada en el regalo personalizado

### Secuencia continua y transparencia

[storyboard-transparente.png](../src/assets/landing/storyboard-transparente.png) reúne el tejido y el empaque en una sola cuadrícula editada con ImageGen a partir de las dos secuencias anteriores. El recorrido omite el fotograma en que desaparece la bufanda y alinea el conejo mientras entra la caja. [estante-transparente.png](../src/assets/landing/estante-transparente.png) conserva la posición de las diez piezas del estante original con fondo alfa y repisas de extremos suaves. El logotipo y el favicon recortan visualmente la marca crema sobre borgoña de la lámina `1.png`, reutilizada dentro de los SVG. La tarjeta usa los colores y el marco dorado de las referencias de papelería.

```text
+Produce a SINGLE photorealistic animation sprite sheet with an actual transparent canvas. STRICT 4 columns and 4 rows, EXACTLY 16 equally sized square frames, zero gutters, no lines, captions or grid; frames are divided on exactly 25%, 50%, 75% edges. IMPORTANT: in each cell the background is genuinely transparent. Only the fiber, rabbit, gift box, floral tissue paper, cards, seal, plus a small feathered contact shadow under them are opaque. Absolutely no square fabric swatches or opaque rectangles behind the subjects. Input 1 is the shape, stitch and scarf reference; input 2 is the authentic packaging reference. A single continuous locked camera view, constant angle, cream hand-crocheted rabbit with upright ears, red burgundy scarf, realistic small scale. Rabbit in center of its own cell with room for the box from left. First row: 1 loose curved ivory yarn; 2 tiny knotted loop; 3 small round flat crochet swatch; 4 small bowl. Second row: 5 round torso; 6 torso with head; 7 completed rabbit with eyes, ears, no scarf; 8 exact same rabbit with neck scarf. Third row: 9 same rabbit stays in same place, a sliver of side of open box entering from the left; 10 same rabbit beside open ivory Jheiky box which has now entered farther, muted gold floral tissue and kraft filling; 11 same rabbit just touching the box edge; 12 same rabbit now placed lying inside box and burgundy card next to it. Fourth row: 13 same box with tissue partly folded; 14 tissue folded over rabbit; 15 sealed floral tissue with circular burgundy logo sticker; 16 finished closed ivory box with simple flat dark burgundy paper belly band and cream logo. Keep the exact same rabbit scale from cell 7 through 11, the same camera, no props except packaging, no hands, no seams beyond cut-out, no watermark. Absolutely precise 4x4 format, one photographic frame per cell with a transparent margin between objects and all cell edges.
```

```text
+Edit only the outer framing and plaster background of the provided exact 10-toy two-shelf photo. Keep the ten crocheted animals, wooden ledges and layout EXACTLY pixel-aligned with source, same aspect ratio 3:2, same scale, positions, lighting and color. Remove the plain plaster behind them and replace it with real alpha transparency; preserve any very faint contact shadows directly beneath the animals and wood. Feather the far left and right tips of both wooden ledges to alpha within the outermost 3 percent only. Outside contours should be delicately antialiased. Full visible original subjects, retain exact two shelves, five per row. Do not add any other items. Absolutely no opaque background beyond the shelves, no white backdrop, no words, no fake checkerboard.
```

El recorrido de empaque usa [secuencia-empaque.png](../src/assets/landing/secuencia-empaque.png), una recreación de seis planos generada con la herramienta integrada. El conejo de la secuencia de tejido, el interior de la caja (`41.png`) y el sobre con sello (`36.png`) fueron referencias visuales. La última escena se inspira en la caja crema con faja borgoña del manual. El control «Ver el empaque abierto» muestra la fotografía de referencia original.

Las imágenes adjuntas se conservan como [patrón mixto](../src/assets/landing/patron-mixto.png), [patrón geométrico](../src/assets/landing/patron-geometrico.png) y [lámina de motivos](../src/assets/landing/motivos-manual.png). La web usa el patrón mixto en el tejido, el geométrico durante la espera real y en el regalo, y la flor de la lámina como adorno de la dedicatoria.

### Instrucciones de generación del empaque

```text
+Photorealistic stop-motion sprite sheet for an artisan crochet brand. Strict 3 columns x 2 rows, 6 exact equally sized rectangular cells, no gaps, frames, text, captions or decorative separator, image will be cropped exactly in thirds and halves. All six stages are the SAME pale warm linen tabletop viewed camera locked in a 45-degree overhead view (same light, optical scale and framing), quiet luxury, delicate dried baby's-breath sprigs at outer edges, warm cream and muted burgundy. Input 1 bottom right cell is the exact cream knit upright long-ear rabbit with small burgundy crochet scarf to reproduce consistently. Input 2 is the real Jheiky box open, tissue, crinkle kraft paper, burgundy thank-you insert and cream care card. Input 3 is the Jheiky paper envelope, round cream/burgundy sticker and ivory delicate floral tissue paper, consult faithfully. Sequential panels read left to right and top to bottom. 1: rabbit with burgundy crochet scarf sits beside open ivory box containing kraft shreds and laid-open floral tissue. 2: same rabbit has been placed face-up in the open box, recognizable head and scarf visible, tissue still open. 3: same rabbit in same box, small cream card and burgundy insert laid neatly beside it; a single tissue edge folds slightly inward. 4: tissue folds over the rabbit from both sides in the same open box, only rabbit ears peeking above fold. 5: same box open with tissue fully wrapped and sealed with the small circular burgundy Jheiky sticker, ivory envelope beside box. 6: same ivory tuck-top box fully closed with a broad straight burgundy paper belly band, as a Jheiky store gift, ivory envelope with gold decoration beside it. Do not add ribbon bows, twine or colored packaging. Preserve same subject, box position and cream palette, no visual seams within a cell. Center action with a safe clear margin of 12 percent on each cell edge.
```

- [secuencia-bufanda.png](../src/assets/landing/secuencia-bufanda.png) adapta la última imagen de la secuencia de tejido. El conejo usa una bufanda borgoña que conecta las notas iniciales con la dedicatoria.
- [manual-empaque.png](../src/assets/landing/manual-empaque.png) es la lámina `40.png` del manual. La web encuadra la caja crema con faja borgoña y reserva la lámina `41.png` (`regalo.png`) para ver cómo se presenta abierta, con el papel seda, el relleno y la tarjeta de cuidados. La dedicatoria manuscrita es un ejemplo narrativo de la web.
- [estante-clasicos.png](../src/assets/landing/estante-clasicos.png) propone diez diseños de muestra en dos niveles. La selección visual no confirma inventario.

### Instrucciones de generación de la bufanda

```text
Precise edit of the supplied photorealistic 4 by 3 storyboard sprite sheet. Exact same dimensions and locked grid, no layout or crops changed. Preserve the first eleven panels and all photographic textures, alignment, the rabbit's face, position, ears, lighting, and the linen completely. ONLY alter the deep burgundy bow in the bottom right (row 3 column 4) frame: replace that bow with a miniature hand-crocheted deep burgundy scarf wrapped around the same rabbit's neck, with one short hanging end on its chest. The scarf stays within the silhouette width. Match real yarn stitch, no text, keep edges of the four columns and three rows at identical coordinates.
```

### Instrucciones de generación del estante de clásicos

```text
Use case photorealistic natural. An artisan Jheiky crochet product shelf, straight on, symmetrical, exactly ten handmade amigurumi on TWO shelves (five top row, five bottom row), not a collage. Wide landscape. Warm ivory plaster and real honey oak. Fill the image with the photographed shelf. Five equally spaced columns centered at 10%, 30%, 50%, 70%, 90%, no side walls. Top row animals' bodies fully visible around y=29%, feet resting on horizontal top shelf y=46%. Bottom row animals' bodies fully visible around y=76%, feet resting on horizontal lower shelf y=94%. Exact left-to-right top row: ivory rabbit with two upright long ears and small crocheted burgundy SCARF, honey brown bear, terracotta fox, ivory curled wool sheep, pale sage frog. Bottom row left-to-right: gray cat, cream puppy with cocoa ears, soft blue whale at same roughly visible scale, muted warm pink octopus, ivory duck with pale gold bill. No other characters. Warm daylight, textured yarn, tactile hand stitch, brand colors cream sand and a little oxblood burgundy. Separation between each object. Understated editorial, almost like real physical studio shelf. No text or labels, no lettering, no watermark. Arrange each figure in the designated cells.
```

### estante.png

[estante.png](../src/assets/landing/estante.png)

```text
Use case: photorealistic-natural. Very wide horizontal camera, front-facing single wooden product shelf across a warm off-white plaster wall, fine antique oak surface at approximately y=72% of the canvas. Exactly FOUR distinct handmade crocheted amigurumi sit on that SAME shelf in exactly one row, all the same scale and facing viewer, evenly spaced at x=16%, x=39%, x=62%, x=84%. In this exact left-to-right order: ivory rabbit with a burgundy ribbon and long floppy ears, caramel teddy bear with a small sand bow tie, russet fox with ivory muzzle and deep burgundy knit scarf, cream sheep with round boucle fleece and little tan ears and legs. Each character is completely separate with generous gaps and room to crop individually. All figures occupy roughly y=34% to y=72%; generous uncluttered plaster above them. Lower part only calm shadow, oak edge and backdrop. Quiet window light, subtle editorial falloff, visible fiber texture, linen, oat cream and oxblood palette from an independent Latin American artisan atelier. No signs, no props in front, no grid, no text, no watermark, no other toys, do not cut off toys. Extremely realistic product photography, landscape at widest available aspect ratio.
```

### entrega.png

[entrega.png](../src/assets/landing/entrega.png)

```text
Use case: photorealistic-natural. Wide editorial photograph for a Spanish-speaking handmade crochet brand, quiet unposed moment of giving a present. Two different adults' hands and sweater sleeves meet holding a small ivory cardboard gift box wrapped with a deep burgundy cotton ribbon tied in a bow. One pair offers, another receives. All hands are anatomically correct. Frame from slightly above at table level, no faces. Box and the hands are clustered on the right half and center, leftmost 30 percent is simply softly lit warm ivory linen and shadow with space for website type. Warm sunny linen studio, authentic and understated, blushless warm cream, muted oxblood accent, paper texture, natural gentle window shadow, editorial luxury handmade gift. Wide horizontal landscape photo. No logo, no writing, no text, no watermark.
```

### taller.png

[taller.png](../src/assets/landing/taller.png)

```text
Use case: photorealistic-natural. Wide horizontal editorial photograph of a crochet maker's hands while forming an ivory amigurumi rabbit with a small wooden crochet hook at a warm wooden worktable. Genuine small cream crochet stitches with one partially completed rabbit head, skeins of cream and dark red cotton, scissors out of focus. Maker is only visible from forearms in natural flax-colored sleeves, no face. Keep hands and work on the right side, left half softly lit beige linen in negative space. Warm daylight from the right, delicate depth of field, subtle shadows, cream, sand and burgundy palette, quietly documentary and intimate, realistic tactile materials. No other toys, no typography, no branding, no watermark.
```


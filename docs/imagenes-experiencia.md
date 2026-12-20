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

## PNG individuales de la landing

Cada archivo se generó por separado a 1254 × 1254 px con transparencia. La landing usa versiones WebP optimizadas por Astro. El estante también usa `06-bufanda.png` para el conejo.

### 01-hebra

[01-hebra.png](../src/assets/landing/storyboard/01-hebra.png)

```text
Generate one high-resolution product-photo PNG with real alpha transparent backdrop. The entire image contains ONLY a short single thin, loose strand of warm ivory crochet cotton yarn laid down in a shallow horizontal S curve. It is about 28 centimeters of loose unworked thread, with a visible cut end at each side. Slightly overhead angle, real fine twisted fibers and an extremely subtle soft contact shadow, warm neutral light from upper left. Center the loose strand and keep it fully in frame with generous transparent margins. No loop or knot, no other props or surfaces. Absolutely no animal, toy, knitted object, skein, needle, hand, box, cards, text or border. Photorealistic still life, transparent square PNG.
```

### 02-anillo

[02-anillo.png](../src/assets/landing/storyboard/02-anillo.png)

```text
Generate one high-resolution PNG with actual alpha transparency, photorealistic macro product photograph. ONLY a tiny starting crochet magic ring of warm ivory cotton: a small flat horizontal circular loop with exactly six short single crochet stitches gathered around the loop, hole in center. One loose cotton tail winds gently towards the right, the working end toward the left. Front three-quarter near-overhead view, lighting from upper left, subtle contact shadow. Center around mid-canvas with transparent margins. Show real twisted creamy cotton fibers of a work in progress. There are no other objects, no props, no toy, no amigurumi outline, no scarf, no hands, no hook, no text, no background. One individual square PNG.
```

### 03-cuerpo

[03-cuerpo.png](../src/assets/landing/storyboard/03-cuerpo.png)

```text
One individual high-resolution PNG with genuine alpha transparency. Realistic handmade object product photography. Show ONLY an unfinished small egg-shaped cream cotton single-crochet piece, a torso-in-progress before assembly. It is like a tiny upright softly rounded egg-shaped ivory crochet pouch sitting on its closed rounded base, with a small clearly open unfinished top and a loose ivory working thread curling to the right. No rim decoration. The entire piece and the one strand are the SAME warm ivory cotton color. No red anywhere, no scarf, no head, eyes, ears, legs, arms, hands, tools, rabbit or other toy. Fibers visible, gently directional warm light from upper left. Front three-quarter view like a tabletop product photo, model centered in transparent square frame, slight natural contact shadow. There is no table, no fabric, no text, only the cream pouch and its thread.
```

### 04-piezas

[04-piezas.png](../src/assets/landing/storyboard/04-piezas.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. A carefully laid out maker's assembly on a transparent canvas: the oval stuffed ivory crochet body, separate round cream head with the exact black eyes and embroidered V nose in reference, two upright separately crocheted long ears, two short arms and two plump feet. The pieces sit close to their future attachment points, laid out to form the recognizable silhouette, slightly separated. No scarf. Heads and feet are NOT connected yet. Photography, no diagrams or arrows. The rabbit's proportions, look, yarn and scarf are anchored to the supplied isolated product reference.
```

### 05-montado

[05-montado.png](../src/assets/landing/storyboard/05-montado.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Use the identical finished rabbit from the reference but remove only its burgundy scarf. Show its original completed shape, seated, both ears and arms sewn on, no garment. Preserve centered orientation, lighting and size of reference. The rabbit's proportions, look, yarn and scarf are anchored to the supplied isolated product reference.
```

### 06-bufanda

[06-bufanda.png](../src/assets/landing/storyboard/06-bufanda.png)

```text
Generate ONE standalone high resolution photorealistic transparent-background PNG, no sprite, one item only. From reference sheet use only the finished rabbit from row 2 column 4. Re-create that exact upright seated handmade ivory cotton crochet rabbit with upright close-set plush ears, small glossy black safety eyes, simple brown embroidered V nose, two small arms, two plump feet, deep burgundy slim hand-crocheted scarf with one short hanging end on the front. Same proportions and personality. Front-on with subtly elevated 3/4 camera, gentle warm light from upper left, clean detailed cotton fiber. Match the original no other props. Show entire ears and feet. Rabbit sits horizontally centered, its feet at 85% canvas height, subject overall height about 70% of square image, transparent margin all around. Keep only a very faint feathered contact shadow, no cloth rectangle, no ground plane, no text. This is a digital product photo for an image-by-image scroll sequence.
```

### 07-caja

[07-caja.png](../src/assets/landing/storyboard/07-caja.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. The same completed rabbit in its exact prior upright seated pose on the right side of the frame (center at 64% canvas width). Next to it on the left sits one open cream rectangular Jheiky tuck-top cardboard box, with gold floral tissue lining and light brown paper shred filling. The box is large enough to hold the rabbit. Neutral cream color with no ribbon. This is the first instant after the box has slid into the scene. The rabbit's proportions, look, yarn and scarf are anchored to the supplied isolated product reference.
```

### 08-papel-y-tarjetas

[08-papel-y-tarjetas.png](../src/assets/landing/storyboard/08-papel-y-tarjetas.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. The exact same rabbit now placed inside that same open cream tuck-top box, same camera angle as its neighbor shot. Ears, eyes and burgundy scarf visible against cream floral printed tissue and paper shreds. Place a burgundy brand insert and a cream care card next to the rabbit as in the manual; the artwork is background-scale, no new typographic overlay on the image. Show the whole box. The rabbit's proportions, look, yarn and scarf are anchored to the supplied isolated product reference.
```

### 09-sello

[09-sello.png](../src/assets/landing/storyboard/09-sello.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. The same open cream tuck-top box at the same camera angle and zoom, now both sheets of delicate gold-floral ivory tissue have folded over the rabbit so it is completely covered. A round deep burgundy circular Jheiky seal holds the tissue shut. Whole box, neatly folded paper, no outer ribbon. The rabbit's proportions, look, yarn and scarf are anchored to the supplied isolated product reference.
```

### 10-faja

[10-faja.png](../src/assets/landing/storyboard/10-faja.png)

```text
Produce ONE hyper-realistic product photography high resolution PNG with real transparent background alpha. The ONLY object visible in the image is a completely CLOSED shallow ivory/cream paperboard rectangular mailer gift box, turned 15 degrees clockwise, viewed from front and above. Around its center is a wide dark oxblood burgundy paper belly band with the word Jheiky as small cream rounded handwritten brand lettering and a minimal cream line symbol of a bunny with two ears. The box fills the center while keeping generous transparent margins and a subtle photographic contact shadow falling down-right. Warm light from upper left, deluxe handmade brand visual identity, visible fine natural paper texture. Absolutely no physical rabbit toy, no scarf, no other objects, no flowers, no envelopes, no ribbons, no open lid. Do not draw a rabbit outside of the small printed icon on the band.
```

### oso

[oso.png](../src/assets/landing/clasicos/oso.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the top row second figure, caramel brown seated bear, round ears and embroidered cocoa nose from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### zorro

[zorro.png](../src/assets/landing/clasicos/zorro.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the top row third figure, seated terracotta fox with creamy chin and curled cream-tipped tail from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### oveja

[oveja.png](../src/assets/landing/clasicos/oveja.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the top row fourth figure, creamy wool-texture sheep with softly hanging ears from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### rana

[rana.png](../src/assets/landing/clasicos/rana.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the top row fifth figure, muted sage green seated frog with cream belly from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### gato

[gato.png](../src/assets/landing/clasicos/gato.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the bottom row first figure, cool gray crochet cat with pink triangular nose, embroidered whiskers from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### perro

[perro.png](../src/assets/landing/clasicos/perro.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the bottom row second figure, cream seated puppy with floppy chocolate-colored ears from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### ballena

[ballena.png](../src/assets/landing/clasicos/ballena.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the bottom row third figure, muted blue whale with cream belly and small cream crochet spray on its head from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### pulpo

[pulpo.png](../src/assets/landing/clasicos/pulpo.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the bottom row fourth figure, dusty rose octopus with round head and curled two-tone tentacles from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```

### pato

[pato.png](../src/assets/landing/clasicos/pato.png)

```text
Create one standalone high resolution square photorealistic PNG with true alpha transparency, not a grid or collage. Handmade crochet studio photography with realistic cotton fibers, warm light from upper left, subtle faint feathered contact shadow only. No fabric square, no backdrop, no ground plane, no watermark, no writing outside brand packaging. Keep the complete subject within safe margins; fixed camera subtly elevated 3/4, object bottom at about 85% canvas height. Recreate ONLY the bottom row fifth figure, ivory yellow duck with golden yellow beak and feet from the supplied ten-animal shelf reference. Preserve its handmade details and color. Remove the shelf and all other animals entirely. Frontal seated orientation, silhouette centered, entire ears, tail, feet or tentacles included. Subject occupies 76-80% of square image height.
```


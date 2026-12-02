# NOMA COFFEE

Landing page conceitual de uma rede brasileira de cafeterias especiais com torrefação própria. O cardápio, os lotes, os preços, os horários e o contato são demonstrativos.

## Rodar localmente

Use Node.js 20.9 ou superior.

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para verificar a compilação, use `npm run build` e `npm run typecheck`. Para servir o build localmente, use `npm start`.

Defina `NEXT_PUBLIC_SITE_URL` antes de gerar um build para um domínio público. Essa variável informa a origem absoluta da imagem de compartilhamento social.

## Estrutura

- `src/app/page.tsx`, composição da narrativa e pontos de entrada.
- `src/app/globals.css`, identidade visual, layouts responsivos e transições CSS.
- `src/content.ts`, origens, cardápio, etapas e legendas.
- `src/components/`, navegação, wordmark, imagens responsivas, abas, narrativa e galeria.
- `src/components/scroll-motion.ts`, Lenis, GSAP e ScrollTrigger. Carrega em telas maiores com movimento permitido. O movimento da galeria editorial acompanha a rolagem.
- `public/noma/`, imagens locais em WebP. O Next.js serve variantes proporcionais à tela e carrega as imagens das seções seguintes sob demanda.

## Origem dos assets

As fotografias conceituais e as embalagens foram produzidas com a ferramenta integrada de geração de imagens para este projeto. Os arquivos foram convertidos em WebP, com recorte dedicado para a abertura mobile. A fotografia da abertura também originou o arquivo de compartilhamento social.

| Arquivos em `public/noma/` | Direção usada nos prompts |
| --- | --- |
| `hero*.webp` | Fotografia editorial ampla. Caneca artesanal com café e vapor à direita, luz âmbar lateral, madeira escura e espaço negativo à esquerda para o título. |
| `manifesto.webp` | Retrato de um barista preparando café coado com uma chaleira de bico fino. Luz difusa, paleta de tabaco e sombras profundas. |
| `mantiqueira.webp`, `cerrado.webp`, `caparao.webp` | Três embalagens NOMA fotografadas de frente, com papel fosco, linhas topográficas e iluminação lateral. Tons de argila, oliva e ameixa representam as origens. |
| `menu-*.webp` | Quatro fotografias editoriais de cappuccino, cold brew, coado em filtro cerâmico e croissant. As cenas foram geradas em uma folha de contato e recortadas em arquivos independentes. |
| `cultivo.webp`, `selecao.webp`, `torrefacao.webp`, `extracao.webp` | Folha de contato com café maduro no ramo, grãos verdes separados à mão, grãos recém-torrados e espresso em extração. |
| `salao.webp`, `janela.webp`, `bancada.webp` | Fotografias arquitetônicas de uma cafeteria imaginária. Balcão de madeira, azulejos de terracota, cerâmica, janela e luz natural. |
| `papel.webp` | Textura procedural criada com ImageMagick. |

O wordmark, o emblema inspirado no grão de café e o favicon foram desenhados em SVG. Instrument Serif e DM Sans foram instaladas via Fontsource e são servidas localmente. SPECTR COFFEE ROASTERS e Roast Ritual foram referências conceituais de composição editorial e atmosfera artesanal.

- [SPECTR COFFEE ROASTERS, projeto no Behance](https://www.behance.net/gallery/249217399/SPECTR-COFFEE-ROASTERS-Corporate-Website)
- [Roast & Ritual, projeto de Samson Bojesomo](https://contra.com/p/2R3FFRAW-roast-and-ritual-coffee-brand-website-design)

<details>
<summary>Prompts de geração</summary>

**Abertura**

> Create a single premium Brazilian specialty coffee campaign HERO PHOTO for Noma Coffee site, ultra-wide landscape 3:2 or wider. Real editorial photography. A dramatic close-up low three-quarter angle: a large circular thick handmade espresso brown / warm ivory speckled ceramic cappuccino cup with crema and shallow organic ripples, seen slightly from above, on a dark stone saucer on espresso-black wood. Cup centered at x=71% y=56%, fills the right half, cropped neither cup nor saucer at top. Handle to the right. A thin wisp of steam rises, directional amber morning sunlight from upper right grazes ceramic and textured wood. LEFT 48% intentionally completely empty deep dark espresso shadows, matte texture subtle, nearly black so cream typography can be overlaid in later web design; no object left of center. Overall luxury fashion photograph, espresso shadows #1c1510 and tobacco with cream coffee highlights, rich blacks and high contrast, fine film grain, not excessively orange. No words, no logo, no overlay, no graphic design, no borders. The right side must be clearly legible and warm. In-focus beautiful real ceramic textures, hazy distant background.

**Manifesto**

> Portrait 4:5 editorial campaign photograph, high-end Brazilian specialty coffee publication, rich tobacco and black palette with golden highlights and olive tones. Close-up of realistic hands of Brazilian barista in dark apron pouring steaming coffee from black kettle with curved gooseneck into a simple ceramic filter on a bar at dawn, diffused side light, rich textured shadows, shallow depth of field, hands centered in the frame, camera from the side. Cinematic editorial 35mm film, intimate ritual, zero text, no graphics, no logos.

**Mantiqueira**

> Landscape 3:2 premium coffee packaging campaign product photograph, one bag only, dark muted burgundy/rust brown matte paper standing gusset pouch with subtle natural wrinkles and crimped top. Deliberate graphic design of the bag uses thin abstract cream topographic engraving lines of a Brazilian mountain range across lower half of bag, and large high contrast bold condensed cream typographic original wordmark 'NOMA' on upper front, small 'COFFEE' under it, small 'MANTIQUEIRA' near middle. No other words. Bag occupies about 66% of frame height, horizontally centered, resting on matte brown terracotta floor with a chocolate clay wall behind, late afternoon side sunlight with organic shadows and realistic tactile detail, shot like Aesop advertising. Elegant low-saturation caramel-red palette, ample frame clearance no object cut off, photo only, no borders. Perfectly frontal bag orientation and centered.

**Cerrado**

> Premium Brazilian coffee packaging campaign product photograph, landscape 3:2. Single medium deep olive-green matte paper standing gusset pouch with subtle natural wrinkles and crimped top. Deliberate design uses thin cream topographic engraving lines of a Brazilian plateau across lower half, and large bold condensed cream typographic original wordmark 'NOMA' on upper front, small 'COFFEE' under it, small 'CERRADO' near middle, no other words. Bag occupies about 70% frame height, horizontally centered, on matte olive green studio floor against an olive green-grey wall, late afternoon directional side sunlight with organic shadows and natural tactile detail. Dark mood, luxury real editorial photo only, no borders, perfectly frontal bag orientation.

**Caparaó**

> Premium Brazilian coffee packaging campaign product photograph, landscape 3:2. Single dusty purple-plum matte paper standing gusset pouch with subtle natural wrinkles and crimped top. Deliberate design uses thin cream topographic engraving lines of a Brazilian mountain range across lower half, and large bold condensed cream typographic original wordmark 'NOMA' on upper front, small 'COFFEE' under it, small 'CAPARAÓ' near middle, no other words. Bag occupies about 70% frame height, horizontally centered, on matte raisin plum studio floor against a dark plum wall, late afternoon directional side sunlight with organic shadows and natural tactile detail. Dark mood, luxury real editorial photo only, no borders, perfectly frontal bag orientation.

**Cardápio**

> Create ONE square 2x2 photographic contact sheet, equal square quadrants, absolutely no borders no gutters. Distinct photos will be cropped at x50% and y50%, all subjects have safe padding inside each quadrant. Upper left single speckled off-white cup of cappuccino with latte art on tobacco wood, side light. Upper right a tall glass of cold brew and large ice cubes on warm wood, soft golden light. Lower left fluted ceramic V60 pour over dripper on glass server on brown ceramic tile, natural window light. Lower right layered buttery croissant on a dark ceramic plate with crumbs and beige linen. Four cohesive natural editorial close-up photographs for a refined Brazilian café in warm cream and tobacco tones, tactile physically real details, shallow depth of field, film grain, no text or overlays.

**Do grão à xícara**

> One landscape 3:2 photography contact sheet, exact 2x2 grid no borders no gutters. Images are distinct scenes cropped into equal quadrants later, important objects near each quadrant center, warm cinematic photographic style from specialty Brazilian coffee magazine. Upper left green coffee branches with glossy deep green leaves and clusters of red coffee cherries with Brazilian mountains out of focus; upper right human hands carefully sorting green unroasted coffee beans on rustic black tray, close-up; lower left warm rich brown roasted coffee beans spilling out of a professional coffee roaster cooling drum into cooling tray; lower right view of double shot espresso streams pouring slowly from portafilter into tiny pale ceramic cup. High end tactile editorial photos, warm subdued palette, no words, no borders.

**Salão**

> One landscape 3:2 cinematic architectural photo of premium intimate Brazilian artisan coffee shop, contemporary independent Brazilian design. Warm espresso-colored timber lined coffee bar on center-right, cream textured plaster and warm rust tile, handmade ceramic cups, greenery, tall street windows to left with buttery natural daylight, rich sculptural shadows, wood chairs, slightly angled from a table. Luxurious but real, rich brick red, browns, cream, and olive. No people, no signs, no text, no typographic overlays, no graphic border.

**Janela**

> One landscape 3:2 architectural editorial photograph of the quiet side of a Brazilian specialty coffee shop. Upholstered tobacco brown banquette against textured warm cream plaster wall, warm sun streaks from a big old wood framed window, dramatically raking the surface. Dark wood cafe table in foreground, small single handmade ceramic espresso cup on the table, wild twig in a rough clay vase. Mood intimate slow, natural material texture fine grain smooth cinematic exposure and quality. No text or logos. No people.

**Bancada**

> Brazilian specialty cafe, landscape 3:2 medium-wide candid architectural photography. Third photo in an editorial gallery about a premium independent Brazilian coffee shop. Look along the dark walnut service counter with warm terracotta tile front, row of handmade speckled ivory ceramic cups at center front rest on one dark tray, polished simple espresso machine and grinder in soft focus behind, mottled cream plaster, deep shadows and directional natural golden morning sunlight, small quiet interior. View from counter level with human-scale perspective. No people, letters, patterns or logos. Coherent with tobacco brown, cream, and olive color palette; textured, film grain, elegant boutique magazine.

</details>

## Navegação e narrativa

O acionador Menu abre um diálogo nativo com atalhos para todas as seções. A seleção de uma seção fecha o diálogo e leva o foco ao título correspondente. No cardápio, o mouse antecipa a foto de um item. Clique, toque, Enter e Espaço fixam a seleção.

O processo mantém cinco etapas em um quadro de tela cheia. Fotografia e texto compõem a mesma camada e são revelados juntos conforme a rolagem avança ou retorna. As prévias desfocadas ocupam o quadro durante o carregamento da fotografia. Em janelas baixas ou com movimento reduzido, os capítulos aparecem em sequência no fluxo da página. A galeria reúne dois espaços conceituais com fotos que entram no enquadramento durante a rolagem.

### Assets acrescentados

As fotos a seguir foram criadas com a ferramenta integrada de geração de imagens. As paisagens são interpretações visuais inspiradas nas regiões e foram identificadas como ilustrativas na página. O mapa é um esquema SVG desenhado para indicar a posição relativa das origens.

| Arquivos em `public/noma/` | Direção dos prompts |
| --- | --- |
| `paisagem-mantiqueira.webp`, `paisagem-cerrado.webp`, `paisagem-caparao.webp`, `preparo.webp` | Folha de contato em três colunas, com cafezais nas encostas da Mantiqueira, lavouras em terra avermelhada no Cerrado, montanhas com neblina no Caparaó e coado com chaleira de bico fino. Fotografia editorial com tons de âmbar e oliva. |
| `secagem.webp` | Cerejas de café em leitos elevados em uma fazenda de Minas Gerais, com uma pessoa revolvendo os frutos e luz lateral dourada. |
| `moagem.webp` | Café moído caindo de um moinho comercial preto para um porta-filtro de metal, com luz lateral e foco nos grãos moídos. |
| `menu-prensa.webp`, `menu-aeropress.webp`, `menu-chemex.webp`, `menu-espresso.webp` | Folha de contato com prensa francesa, prensa manual sobre uma caneca, Chemex com colar de madeira e close de um espresso em cerâmica. |
| `menu-flat-white.webp`, `menu-mocha.webp`, `menu-tonica.webp`, `menu-latte-gelado.webp` | Folha de contato de quatro bebidas fotografadas sobre madeira e cerâmica em luz lateral quente. |
| `menu-pao-de-queijo.webp`, `menu-bolo.webp`, `menu-tostada.webp`, `menu-rapadura.webp` | Folha de contato com pão de queijo, bolo de banana com nozes, tostada com manteiga e geleia e cold brew com rapadura. |

Referências para as descrições geográficas dos territórios. Os perfis sensoriais dos lotes fazem parte da marca fictícia.

- [INPI · Mantiqueira de Minas](https://www.gov.br/inpi/pt-br/servicos/indicacoes-geograficas/arquivos/fichas-tecnicas-de-indicacoes-geograficas/MantiqueiradeMinas.pdf)
- [Ministério da Agricultura · Cafés brasileiros com indicação geográfica](https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/indicacao-geografica/arquivos-publicacoes-ig/catalogo-cafes-brasileiros-com-indicacao-geografica#page=18)
- [Café Caparaó · Características da origem](https://caparao.org.br/caparao/)

### As casas NOMA

Casa da Luz, Casa do Pátio, Casa da Pedra e Casa da Varanda são unidades fictícias. A galeria reaproveita `salao.webp` e `bancada.webp` e acrescenta três imagens de arquitetura produzidas com a ferramenta integrada de geração de imagens, em `public/noma/`.

<details>
<summary>Prompts das novas fotografias</summary>

**`casa-luz-fachada.webp`**

> Wide horizontal 3:2 architectural editorial photograph of the street facade of a premium, fictional Brazilian specialty cafe Casa da Luz in a quiet leafy neighborhood. Modest historic urban building with warm sand plaster, tall arched windows on left and a walnut-framed recessed doorway, finely weathered dark wood doors, calm early sun breaking through street trees, small handmade terracotta pots and cafe stools set back from pavement. Warm copper, olive, muted cream and espresso tones. Architectural composition from the opposite sidewalk at a shallow angle, uncluttered, real lens and natural film texture. Brazilian design context, no iconic landmarks, no visible street number or words, discreet. Real understated hospitality feel, no graphic overlays.

**`casa-patio-salao.webp`**

> Wide horizontal 3:2 Brazilian architecture magazine editorial photograph of a fictional premium specialty cafe Casa do Pátio, a contemporary cafe in a retrofit building organized around an interior garden. In the foreground a sculptural dark timber bar, espresso setup, warm red brick screens, tactile off-white plaster and burnt clay floor, pale walnut stools, then a luminous courtyard with a native tree, leaves casting shadows in late afternoon. Warm deep wood and clay, subdued olive, modern Brazilian architectural details. Real photography with nuanced light, atmospheric but welcoming. Quiet, empty, no signs or text, eye level camera, visual depth.

**`casa-patio-fachada.webp`**

> Portrait 4:5 editorial architecture photograph of a fictional independent Brazilian coffee shop in a contemporary adaptive reuse storefront. Take a close exterior photo of a tall warm terra cotta breeze block screen and dark timber and glass door, with a glimpse of pale plaster courtyard and greenery beyond, shadow details of a native tree across the pavement. De-emphasize the street. Sunlit real surfaces, olive and chestnut-accented warm color palette, authentic Brazilian material language, boutique architecture magazine, no people, no lettering, no graphic overlay.

</details>

### Expansão das casas, dos cafés e do cardápio

As 13 imagens desta expansão foram produzidas com a ferramenta integrada de geração de imagens e convertidas para WebP em `public/noma/`. As paisagens representam visualmente as origens. Os perfis sensoriais foram definidos para os lotes conceituais da NOMA.

- [INPI · Alta Mogiana](https://www.gov.br/inpi/pt-br/servicos/indicacoes-geograficas/arquivos/fichas-tecnicas-de-indicacoes-geograficas/copy_of_AltaMogiana.pdf#page=3)
- [Seagri da Bahia · Chapada Diamantina](https://www.ba.gov.br/seagri/noticias/2024/10/16/bahia-chapada-diamantina-conquista-indica%C3%A7%C3%A3o-geogr%C3%A1fica-para-caf%C3%A9s-produzidos-na)

<details>
<summary>Prompts das imagens da expansão</summary>

**alta-mogiana.webp**

> Create a single photoreal horizontal 3:2 editorial product shot of a NOMA specialty coffee package. The package belongs to a series of matte gusseted stand-up coffee pouches. Center one mid-sized bag (70% of image height) on a seamless textured espresso-brown studio surface. Deep petroleum blue bag (dark blue-green, clearly differentiated from olive). Front artwork from top to bottom: very tall compact cream lettering reading exactly 'NOMA', small spaced 'COFFEE', small spaced 'ALTA MOGIANA', then thin engraved cream contour line artwork of softly undulating Brazilian coffee hills across the lower half from edge to edge. Keep text minimal and exact. Golden side lighting with soft organic dappled shadow on wall, brown ambient shadows, photographic paper texture and real crimp and wrinkles, strong legibility. No other objects or words. Art-directed Brazilian craft roastery magazine, frontal angle with slight depth, same visual family as traditional earthy tobacco, forest green and burgundy bags.

**chapada-diamantina.webp**

> Create a single photoreal horizontal 3:2 editorial product shot of a NOMA specialty coffee package. The package belongs to a series of matte gusseted stand-up coffee pouches. Center one mid-sized bag (70% of image height) on a seamless textured tobacco-brown studio surface. Ochre amber bag (deep golden mustard, clearly distinct from typical rust-red bag). Front artwork from top to bottom: very tall compact cream lettering reading exactly 'NOMA', small spaced 'COFFEE', small spaced 'CHAPADA DIAMANTINA', then thin engraved cream contour line artwork of dramatic Brazilian tabletop mountains across the lower half from edge to edge. Keep text minimal and exact. Golden side lighting with soft organic dappled shadow on wall, brown ambient shadows, photographic paper texture and real crimp and wrinkles, strong legibility. No other objects or words. Art-directed Brazilian craft roastery magazine, frontal angle with slight depth, same visual family as traditional earthy tobacco, forest green and burgundy bags.

**paisagem-alta-mogiana.webp, paisagem-chapada-diamantina.webp**

> Create ONE horizontal diptych contact sheet, two exact equal adjacent vertical crop areas, zero borders gutters or words. The left half is its own photograph of the Alta Mogiana rural coffee landscape in northeastern São Paulo, green coffee rows on rolling gentle upland hills with dark reddish soil, hazy low hills in warm early light. The right half is its own distinct photograph of Chapada Diamantina Bahia, lush Brazilian highland with a large stratified flat-top sandstone mesa and green valley, soft warm sidelight. Each has horizon near its mid-height and is centered in its own half because the two are to be cropped. Warm subdued film palette, real specialty coffee magazine landscape photography, no text.

**casa-pedra-fachada.webp**

> A horizontal 3:2 photo diptych with exact two adjacent equal square or portrait cells separated by no borders, no gutter, no lettering. Each cell is a standalone architectural editorial photo of the same fictional Brazilian premium coffee shop Casa da Pedra, known for honed gray-brown natural stone, dark solid wood and soft amber lighting. Left photo: warm ground-level contemporary boutique cafe interior, long dark timber espresso counter with a fluted stone base, patched natural stone wall, amber lamps, pale handmade ceramic cups, wood chairs, light from a tall side window, intimate and quietly confident. Right photo: close architectural vignette of the same slate-and-walnut storefront entrance, large recessed door, coffee shop interior visible through glass and some foliage, gentle stone texture, late afternoon side light. Both cells independent and centered, no people and no logos. Photoreal magazine quality, muted olive, espresso and terracotta accents.

**casa-varanda-balcao.webp**

> A horizontal 3:2 photo diptych with exact two adjacent equal square or portrait cells separated by no borders, no gutter, no lettering. Each cell is a standalone architectural editorial photo of the same fictional Brazilian premium coffee shop Casa da Varanda, known for wide covered wood veranda, deep green ceramic tile, lime plaster, native greenery and warm cherry timber. Left photo: light airy covered veranda with long wooden communal table, beige ceramic place settings, sunlight cut by timber slats and warm plaster columns, plants frame the view, inviting high-end Brazilian architecture journal photograph. Right photo: medium shot of the adjacent service area, wood-framed opening to the same shaded veranda, a tactile cream handmade cup on green glazed-tile bar top, amber light and a background of wood and plants. Both cells independent and centered, no people, signage or text. Same restrained warm organic tonality as a Brazilian craft coffee brand's editorial gallery.

**menu-focaccia.webp, menu-ciabatta.webp**

> One horizontal photoreal editorial diptych, exact two adjacent equal tiles for independent crop, no gutter, no borders, warm muted Brazilian specialty cafe natural window lighting, handmade ceramics and dark walnut. Left image: a rectangular slice of fluffy golden handmade focaccia topped with rosemary and sea salt on a rough dark plate, clearly visible open crumb. Right image: a rustic ciabatta sandwich with mozzarella, roasted red tomatoes and green basil pesto, cut in two on a rough warm earthenware plate. Close-up appetizing still life, main subject centered in each cell, no text, no props crossing between tiles.

**menu-cinnamon-roll.webp, menu-torta-chocolate.webp, menu-cheesecake.webp**

> One landscape photoreal editorial contact sheet with three equal adjacent tiles separated by no gutters or borders, three distinct desserts independently centered with ample margin. Left: a round golden cinnamon roll with spiral and thin cream icing. Center: one wedge of dark chocolate tart in a cocoa pastry crust with shiny chocolate ganache. Right: a classic ivory cheesecake slice with glossy dark red berry coulis and raspberries. Each on separate handmade plates on rich walnut, same specialty Brazilian café warmth and subdued golden sidelight, real food editorial photography; no text or graphic overlays.

**casa-pedra-salao.webp**

> One wide landscape panoramic 3:2 editorial architectural photograph of a fictional Brazilian premium cafe Casa da Pedra. A warm intimate coffee shop renovated in natural rough faced gray-brown stone and honest dark walnut. Wide ground-level photograph from one corner, long walnut espresso counter with a fluted natural-stone base and espresso machine on the right, a bit of seating and natural light from tall recessed windows on the left, orange amber spot lighting, pale handmade cups, natural floor in brick tones, quiet and sophisticated. Frame architecture wide with clear sense of place, warm golden rich natural and film colors, quietly artisanal; no people, no signage, no lettering. One single full-bleed photo.

**casa-varanda-salao.webp**

> One wide landscape 3:2 high-end editorial architectural photograph of a fictional Brazilian premium specialty coffee shop named Casa da Varanda. Wide covered porch under beautiful rhythmic dark cherry wood slats and lime plaster columns, long communal walnut table under the porch with several handmade beige ceramic cups and simple wooden chairs, no food, warm light filtered through timber, dappled plants outside, a dark green ceramic tiled small serving counter far behind. Modern authentic Brazilian architecture, cozy warmth and filtered light with open sides. Natural real photography, warm organic cinematographic palette, no people, no logo, no typography. Single wide photograph.

</details>

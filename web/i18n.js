// Stable German source messages followed by English, French, Swedish, Spanish.
// Stored projects contain persistent design IDs. No locale data is stored in a job.
export const LANGUAGES=Object.freeze({de:'Deutsch',en:'English',fr:'Français',sv:'Svenska',es:'Español'});
const order=Object.keys(LANGUAGES), storageKey='keytatou-studio-language';
const source=`
Schriftgröße|Lettering size|Taille du lettrage|Textstorlek|Tamaño del texto
Schriftgröße ändern|Resize lettering|Redimensionner le lettrage|Ändra textstorlek|Cambiar el tamaño del texto
Name verschieben|Move name|Déplacer le nom|Flytta namnet|Mover nombre
Zentrieren|Center|Centrer|Centrera|Centrar
Im Beschriftungsbereich zentrieren|Center in the lettering area|Centrer dans la zone de lettrage|Centrera i textytan|Centrar en el área de texto
Motivgalerie|Design gallery|Galerie de motifs|Motivgalleri|Galería de diseños
Ausschnitt aus der Webb-Aufnahme|Crop of the Webb image|Recadrage de l’image de Webb|Utsnitt ur Webbs bild|Recorte de la imagen de Webb
Das Beispiel konnte nicht geöffnet werden. Du kannst im Studio ein Motiv auswählen.|This example could not be opened. Choose a design in the studio.|Impossible d’ouvrir cet exemple. Choisissez un motif dans le studio.|Exemplet kunde inte öppnas. Välj ett motiv i studion.|No se ha podido abrir este ejemplo. Elige un diseño en el estudio.
Für die automatische Vorschau brauchst du Chrome oder Playwright Chromium sowie playwright-core. Öffne das Projekt alternativ im Studio.|Automated previews require Chrome or Playwright Chromium and playwright-core. You can also open the project in Studio.|L’aperçu automatique nécessite Chrome ou Playwright Chromium et playwright-core. Vous pouvez aussi ouvrir le projet dans le studio.|Automatisk förhandsvisning kräver Chrome eller Playwright Chromium och playwright-core. Du kan även öppna projektet i studion.|La vista previa automática requiere Chrome o Playwright Chromium y playwright-core. También puedes abrir el proyecto en el estudio.
Symbolgalerie|Symbol gallery|Galerie de symboles|Symbolgalleri|Galería de símbolos
Symbolfarbe|Symbol colour|Couleur du symbole|Symbolfärg|Color del símbolo
Drehen und skalieren|Rotate and scale|Pivoter et redimensionner|Rotera och skala|Girar y escalar
Hibiskussiegel|Hibiscus seal|Sceau d’hibiscus|Hibiskussigill|Sello de hibisco
Samtrose|Velvet rose|Rose de velours|Sammetsros|Rosa de terciopelo
Pfauenfeder|Peacock feather|Plume de paon|Påfågelfjäder|Pluma de pavo real
Schirmqualle|Bell jellyfish|Méduse en cloche|Klockmanet|Medusa campana
Kolibriflug|Hummingbird in flight|Vol de colibri|Kolibri i flykt|Vuelo de colibrí
Korallenzweig|Coral branch|Branche de corail|Korallgren|Rama de coral
Stahlsaiten|Steel strings|Cordes d’acier|Stålsträngar|Cuerdas de acero
Stadtsilhouette|Skyline|Silhouette urbaine|Stadssilhuett|Silueta urbana
Nachtfahrt|Night drive|Virée nocturne|Nattkörning|Viaje nocturno
Seidenfalten|Silk folds|Plis de soie|Sidenveck|Pliegues de seda
Klöppelspitze|Bobbin lace|Dentelle aux fuseaux|Knypplad spets|Encaje de bolillos
Kürbisgrinsen|Pumpkin grin|Sourire de citrouille|Pumpaflin|Sonrisa de calabaza
Spuk|Apparition|Apparition|Spöke|Espectro
Lindwurm|Lindworm|Dragon serpent|Lindorm|Dragón serpiente
Leiterbahn|Circuit trace|Piste conductrice|Ledningsbana|Pista conductora
Taganbruch|Daybreak|Point du jour|Gryning|Alba
Werkzeuge|Tools|Outils|Verktyg|Herramientas
Anordnen|Arrange|Disposer|Placera|Colocar
Sticker|Sticker|Autocollant|Dekal|Pegatina
Fotovergleich|Compare photo|Comparer la photo|Jämför foto|Comparar foto
Ebene|Layer|Calque|Lager|Capa
Schrift|Lettering|Lettrage|Text|Texto
Symbol|Symbol|Symbole|Symbol|Símbolo
Rückgängig|Undo|Annuler|Ångra|Deshacer
Wiederholen|Redo|Rétablir|Gör om|Rehacer
Symbol auswählen|Choose a symbol|Choisir un symbole|Välj symbol|Elegir símbolo
Kein Symbol|No symbol|Aucun symbole|Ingen symbol|Sin símbolo
Eigenes Symbol|Your symbol|Votre symbole|Egen symbol|Símbolo propio
Versatz X in mm|X offset in mm|Décalage X en mm|X-förskjutning i mm|Desplazamiento X en mm
Versatz Y in mm|Y offset in mm|Décalage Y en mm|Y-förskjutning i mm|Desplazamiento Y en mm
Größe|Size|Taille|Storlek|Tamaño
Winkel|Angle|Angle|Vinkel|Ángulo
In der Vorschau ziehen. Pfeiltasten bewegen um 0,1 mm, mit Umschalt um 1 mm.|Drag in the preview. Arrow keys move by 0.1 mm, or 1 mm with Shift.|Faites glisser dans l’aperçu. Les flèches déplacent de 0,1 mm, ou de 1 mm avec Maj.|Dra i förhandsvisningen. Piltangenterna flyttar 0,1 mm, eller 1 mm med Skift.|Arrastra en la vista previa. Las flechas desplazan 0,1 mm, o 1 mm con Mayús.
Ebene verschieben|Move layer|Déplacer le calque|Flytta lager|Mover capa
Schließen|Close|Fermer|Stäng|Cerrar
Stickerwerkstatt|Sticker workshop|Atelier d’autocollants|Dekalverkstad|Taller de pegatinas
Druckbild|Print artwork|Visuel à imprimer|Tryckbild|Imagen para imprimir
Schnittkontur|Cut contour|Contour de découpe|Skärkontur|Contorno de corte
{0} Pfade|{0} paths|{0} tracés|{0} banor|{0} trazados
Die SVG enthält die Ebenen Print und Cut. Blende Cut beim Drucken aus. Das ZIP enthält zusätzlich druckfertige PNGs und eine separate cut.svg.|The SVG has Print and Cut layers. Hide Cut when printing. The ZIP also includes print PNGs and a separate cut.svg.|Le SVG contient les calques Print et Cut. Masquez Cut à l’impression. Le ZIP inclut aussi les PNG à imprimer et un fichier cut.svg séparé.|SVG-filen har lagren Print och Cut. Dölj Cut vid utskrift. ZIP-filen innehåller även PNG-filer för utskrift och en separat cut.svg.|El SVG incluye las capas Print y Cut. Oculta Cut al imprimir. El ZIP también incluye los PNG de impresión y un archivo cut.svg separado.
Ohne Beschnitt. Prüfe Größe und Schnitt zuerst auf einem Muster.|No bleed. Test the size and cut on a sample first.|Sans fond perdu. Vérifiez la taille et la découpe sur un échantillon.|Utan utfall. Prova storlek och skärning på ett prov först.|Sin sangrado. Prueba primero el tamaño y el corte en una muestra.
Sticker als SVG|Sticker as SVG|Autocollant SVG|Dekal som SVG|Pegatina en SVG
Stickerpaket laden|Download sticker pack|Télécharger le lot|Hämta dekalpaket|Descargar paquete
Entwurf|Design|Maquette|Utkast|Boceto
Dein Foto|Your photo|Votre photo|Ditt foto|Tu foto
Kontur|Contour|Contour|Kontur|Contorno
Foto auswählen|Choose photo|Choisir une photo|Välj foto|Elegir foto
Fotografiere den Key von oben mit dem Ringloch links. Richte das Foto an der Kontur aus. Die Passprüfung bleibt unabhängig davon.|Photograph the key from above with the ring hole on the left. Align the photo with the contour. Check the physical fit separately.|Photographiez la clé de dessus, trou à gauche. Alignez la photo sur le contour. Vérifiez séparément l’ajustement sur la clé.|Fotografera nyckeln ovanifrån med ringhålet till vänster. Rikta in fotot efter konturen. Kontrollera passformen separat.|Fotografía la llave desde arriba con el orificio a la izquierda. Alinea la foto con el contorno. Comprueba el ajuste físico por separado.
Kontur im Foto anzeigen|Show contour on photo|Afficher le contour sur la photo|Visa kontur på fotot|Mostrar contorno en la foto
Foto wechseln|Change photo|Changer de photo|Byt foto|Cambiar foto
Vergleich als PNG|Comparison as PNG|Comparaison en PNG|Jämförelse som PNG|Comparación en PNG
Dein Foto bleibt auf diesem Gerät. Beim Schließen verwirft das Studio das Foto. Nur im Vergleichsbild wird es auf Wunsch gespeichert.|Your photo stays on this device. Closing this window clears it from the studio. Only the comparison image you choose to save includes the photo.|Votre photo reste sur cet appareil. Fermer cette fenêtre l’efface du studio. Seule l’image comparative que vous enregistrez inclut la photo.|Fotot stannar på enheten. När fönstret stängs tas fotot bort från studion. Det ingår bara i jämförelsebilden om du sparar den.|Tu foto permanece en este dispositivo. Al cerrar la ventana se elimina del estudio. Solo se incluye en la comparación que decidas guardar.
Die Schrift könnte am Rand oder an einer Aussparung abgeschnitten werden.|The lettering may be clipped at an edge or opening.|Le lettrage risque d’être coupé par un bord ou une ouverture.|Texten kan skäras av vid en kant eller öppning.|El texto podría quedar recortado en un borde o una abertura.
Das Symbol könnte am Rand oder an einer Aussparung abgeschnitten werden.|The symbol may be clipped at an edge or opening.|Le symbole risque d’être coupé par un bord ou une ouverture.|Symbolen kan skäras av vid en kant eller öppning.|El símbolo podría quedar recortado en un borde o una abertura.
Sticker benötigen den UV-Modus.|Stickers require UV mode.|Les autocollants nécessitent le mode UV.|Dekaler kräver UV-läge.|Las pegatinas requieren el modo UV.
Passendes Motiv · {0}|Matching design · {0}|Motif assorti · {0}|Matchande motiv · {0}|Diseño a juego · {0}
Tattoostudio für Keys|Tattoo studio for keys|Tatouages pour clés|Tatueringar för nycklar|Tatuajes para llaves
Sprache|Language|Langue|Språk|Idioma
Zu den Einstellungen|Skip to settings|Aller aux réglages|Gå till inställningarna|Ir a los ajustes
KeyTatou Studio Startseite|KeyTatou Studio home|Accueil de KeyTatou Studio|KeyTatou Studios startsida|Inicio de KeyTatou Studio
Fertigungsverfahren|Production method|Procédé de fabrication|Tillverkningsmetod|Método de producción
UV-Druck|UV print|Impression UV|UV-tryck|Impresión UV
Laser|Laser|Laser|Laser|Láser
Gespeichertes Projekt öffnen|Open a saved project|Ouvrir un projet enregistré|Öppna ett sparat projekt|Abrir un proyecto guardado
Öffnen|Open|Ouvrir|Öppna|Abrir
Projekt lokal als JSON speichern|Save project as JSON on this device|Enregistrer le projet JSON sur cet appareil|Spara projektet som JSON på enheten|Guardar el proyecto JSON en este dispositivo
Speichern|Save|Enregistrer|Spara|Guardar
Projektinformationen öffnen|Open project information|Informations sur le projet|Visa projektinformation|Información del proyecto
Quellcode auf GitHub|Source code on GitHub|Code source sur GitHub|Källkod på GitHub|Código fuente en GitHub
KOLLEKTION  /  01|COLLECTION  /  01|COLLECTION  /  01|SAMLING  /  01|COLECCIÓN  /  01
Motivarchiv|Art library|Motifothèque|Motivarkiv|Galería
Motiv suchen …|Find a design…|Rechercher un motif…|Sök motiv…|Buscar un diseño…
Designs durchsuchen|Search designs|Rechercher des motifs|Sök bland motiven|Buscar diseños
Designkategorien|Design categories|Catégories de motifs|Motivkategorier|Categorías de diseños
Alle|All|Tous|Alla|Todos
Alle Motive|All designs|Tous les motifs|Alla motiv|Todos los diseños
Weitere Motivgruppen|More categories|Autres catégories|Fler kategorier|Más categorías
Mehr|More|Plus|Fler|Más
Designs werden geladen …|Loading designs…|Chargement des motifs…|Läser in motiv…|Cargando diseños…
Keine Stimmung gefunden. Probiere einen anderen Suchbegriff.|No results. Try another search.|Aucun motif trouvé. Essayez un autre mot.|Inga träffar. Prova ett annat sökord.|Sin resultados. Prueba con otra palabra.
Illustrationen & Grafik|Illustrations & graphics|Illustrations et graphismes|Illustrationer och grafik|Ilustraciones y gráficos
Designvorschau|Design preview|Aperçu du motif|Förhandsvisning av motiv|Vista previa del diseño
ATELIER|STUDIO|ATELIER|ATELJÉ|TALLER
ILLUSTRATION|ILLUSTRATION|ILLUSTRATION|ILLUSTRATION|ILUSTRACIÓN
GRAVUR|ENGRAVING|GRAVURE|GRAVYR|GRABADO
EIGENES BILD|YOUR IMAGE|VOTRE IMAGE|EGEN BILD|TU IMAGEN
GRAFIK|GRAPHIC|GRAPHISME|GRAFIK|GRÁFICO
BLATT {0}|PLATE {0}|PLANCHE {0}|BLAD {0}|LÁMINA {0}
EIGENES BLATT|YOUR PLATE|VOTRE PLANCHE|EGET BLAD|TU LÁMINA
Vorheriges Motiv|Previous design|Motif précédent|Föregående motiv|Diseño anterior
Nächstes Motiv|Next design|Motif suivant|Nästa motiv|Diseño siguiente
Vorschauart|Preview mode|Mode d’aperçu|Visningsläge|Modo de vista previa
Druckdatei|Print file|Fichier d’impression|Tryckfil|Archivo de impresión
Am Key|On key|Sur la clé|På nyckeln|En la llave
Motiv|Artwork|Motif|Motiv|Diseño
Die Kontur bleibt unverändert|Fixed outline|Contour fixe|Fast kontur|Contorno fijo
Vorschau des aktuellen Druckmotivs|Preview of current artwork|Aperçu du motif actuel|Förhandsvisning av aktuellt motiv|Vista previa del diseño actual
Dein Design entsteht …|Preparing preview…|Préparation de l’aperçu…|Förbereder förhandsvisning…|Preparando vista previa…
← Schlüsselring|← Key ring|← Anneau|← Nyckelring|← Anilla
USB-Anschluss →|USB connector →|Port USB →|USB-kontakt →|Conector USB →
Transparente Flächen bleiben unbedruckt.|Transparent areas stay unprinted.|Les zones transparentes restent vierges.|Genomskinliga ytor lämnas otryckta.|Las zonas transparentes quedan sin imprimir.
Vorlage wird geladen|Loading template|Chargement du gabarit|Läser in mall|Cargando plantilla
Wähle, wo du deine Idee ausarbeiten möchtest.|Choose where to develop your idea.|Choisissez où développer votre idée.|Välj var du vill utveckla din idé.|Elige dónde desarrollar tu idea.
Auftrag für|Prepare a brief for|Préparer une demande pour|Förbered ett uppdrag för|Preparar un encargo para
Bildmodell|Image model|Modèle d’image|Bildmodell|Modelo de imagen
Bildteil|Image layer|Élément à créer|Bildlager|Capa de imagen
Hintergrund ohne Schrift|Background without lettering|Fond sans texte|Bakgrund utan text|Fondo sin texto
Schriftzug mit meinem Namen|Lettering with my name|Lettrage avec mon nom|Text med mitt namn|Rótulo con mi nombre
Der Skill nutzt das Bildwerkzeug deines Chats, sofern verfügbar.|The skill uses your chat’s image tool when available.|Le skill utilise l’outil de création d’images de votre conversation si disponible.|Skillen använder chattens bildverktyg om det finns.|El skill usa la herramienta de imagen del chat si está disponible.
Claude kann Referenzen beurteilen und Katalogentwürfe erstellen. Für neue Illustrationen braucht Claude einen Bildgenerator.|Claude can assess references and make catalog drafts. New illustrations need an image generator.|Claude peut analyser les références et préparer des motifs du catalogue. Une nouvelle illustration nécessite un générateur d’images.|Claude kan bedöma referenser och skapa utkast ur katalogen. Nya illustrationer kräver en bildgenerator.|Claude puede analizar referencias y preparar borradores del catálogo. Para ilustraciones nuevas necesita un generador de imágenes.
Für GPT Image, Gemini mit Bilderzeugung oder dein bevorzugtes Bildwerkzeug. Du brauchst dafür keinen Skill.|For GPT Image, an image-generating Gemini model or your preferred image tool. No skill is required.|Pour GPT Image, un modèle Gemini de génération d’images ou votre outil préféré. Aucun skill requis.|För GPT Image, en bildskapande Gemini-modell eller ditt favoritverktyg. Ingen skill behövs.|Para GPT Image, un modelo Gemini de generación de imágenes o tu herramienta favorita. No requiere skill.
Für ein Bildwerkzeug mit transparentem PNG als Ausgabe. Prüfe die Schreibweise auf dunklem Grund.|Use a tool that exports transparent PNGs. Check the spelling on a dark background.|Choisissez un outil qui exporte un PNG transparent. Vérifiez le texte sur fond sombre.|Välj ett verktyg som kan skapa en transparent PNG. Kontrollera stavningen mot mörk bakgrund.|Elige una herramienta que exporte PNG transparente. Comprueba el texto sobre fondo oscuro.
Nur deine Idee und die Bildvorgaben werden kopiert. Namen aus den Einstellungen bleiben im Studio. Prüfe deinen Freitext vor dem Teilen.|Only your idea and art instructions are copied. Names from settings stay in Studio. Review your text before sharing.|Seules votre idée et les consignes visuelles sont copiées. Les noms des réglages restent dans le Studio. Relisez votre texte avant de le partager.|Bara din idé och bildanvisningarna kopieras. Namn från inställningarna stannar i studion. Läs igenom din text innan du delar den.|Solo se copian tu idea y las indicaciones visuales. Los nombres de los ajustes quedan en el estudio. Revisa tu texto antes de compartirlo.
Dieser Auftrag enthält deine vollständige Beschriftung und deinen Freitext. Du entscheidest, wo du beides einfügst.|This brief contains your full label and free text. You choose where to paste them.|Cette demande contient votre inscription complète et votre texte libre. Vous décidez où les coller.|Uppdraget innehåller hela din märkning och din fritext. Du väljer var du klistrar in dem.|Este encargo contiene tu rótulo completo y tu texto libre. Tú eliges dónde pegarlos.
Füge den Auftrag in dein Bildwerkzeug ein. Speichere das Bild und lade es über „Eigenes Motiv“. Prüfe die Platzierung an den Aussparungen.|Paste the prompt into your image tool. Save the image and load it via “Your artwork”. Check the placement at the cutouts.|Collez la consigne dans votre outil. Enregistrez l’image et importez-la via « Votre image ». Vérifiez le placement autour des découpes.|Klistra in uppdraget i bildverktyget. Spara bilden och läs in den via ”Eget motiv”. Kontrollera läget vid urtagen.|Pega la instrucción en tu herramienta. Guarda la imagen y cárgala desde «Tu imagen». Comprueba la posición junto a los recortes.
Füge den Auftrag in dein Bildwerkzeug ein und speichere das transparente PNG. Wähle hier „Eigenen Schriftzug laden“.|Paste the prompt into your image tool and save the transparent PNG. Choose “Import lettering” here.|Collez la consigne dans votre outil et enregistrez le PNG transparent. Sélectionnez « Importer un lettrage » ici.|Klistra in uppdraget i bildverktyget och spara en transparent PNG. Välj ”Läs in egen textbild” här.|Pega la instrucción en tu herramienta y guarda el PNG transparente. Elige «Importar rótulo» aquí.
Auftrag kopiert. Du kannst ihn jetzt einfügen.|Brief copied. You can paste it now.|Demande copiée. Vous pouvez la coller.|Uppdraget är kopierat. Du kan klistra in det nu.|Encargo copiado. Ya puedes pegarlo.
Antworte auf Deutsch.|Reply in English.|Répondez en français.|Svara på svenska.|Responde en español.
Nutze den Skill KeyTatou.|Use the KeyTatou skill.|Utilisez le skill KeyTatou.|Använd skillen KeyTatou.|Usa el skill KeyTatou.
Prüfe, ob du Bilder erzeugen kannst. Ohne Generator liefere einen Katalogentwurf und einen kopierbaren Bildauftrag. Teile meine Daten nur mit einem von mir gewählten Dienst.|Check whether you can generate images. Without a generator, provide a catalog draft and a copyable image prompt. Share my data only with a service I choose.|Vérifiez si vous pouvez créer des images. Sans générateur, proposez un motif du catalogue et une consigne à copier. Partagez mes données uniquement avec un service de mon choix.|Kontrollera om du kan skapa bilder. Utan generator, ge ett katalogutkast och en bildbeskrivning att kopiera. Dela mina uppgifter bara med en tjänst jag väljer.|Comprueba si puedes generar imágenes. Sin generador, entrega un borrador del catálogo y una instrucción para copiar. Comparte mis datos solo con un servicio que yo elija.
Erzeuge ein einzelnes Bild im Querformat 32∶17. Wähle das nächste breite Format mit Beschnittreserve. Das Motiv muss bei 32 mm Breite erkennbar bleiben.|Generate a single landscape image with a 32∶17 ratio. Use the closest wide format with room to crop. Keep the subject legible at 32 mm wide.|Créez une image horizontale au rapport 32∶17. Choisissez le format large le plus proche avec une marge de recadrage. Le sujet doit rester lisible sur 32 mm de large.|Skapa en liggande bild i formatet 32∶17. Välj närmaste breda format med beskärningsmån. Motivet ska synas tydligt vid 32 mm bredd.|Genera una imagen horizontal de proporción 32∶17. Elige el formato ancho más cercano con margen de recorte. El motivo debe distinguirse a 32 mm de ancho.
Koordinaten ab links oben. In den linken 25 % liegen wichtige Details ganz oben oder ganz unten, außerhalb der mittleren 40 % der Höhe.|Measure from the top left. In the leftmost 25%, keep focal details at the top or bottom, outside the middle 40% of the height.|Mesurez depuis le coin supérieur gauche. Dans le quart gauche, placez les détails en haut ou en bas, hors des 40 % centraux de la hauteur.|Mät från övre vänstra hörnet. I vänstra fjärdedelen ska viktiga detaljer ligga upptill eller nedtill, utanför höjdens mellersta 40 %.|Mide desde la esquina superior izquierda. En el cuarto izquierdo sitúa los detalles arriba o abajo, fuera del 40 % central de la altura.
Halte die Mitte rechts für einen späteren Schriftzug ruhig (x 27–96 %, y 32–68 %).|Keep the center right subdued for later lettering (x 27–96%, y 32–68%).|Gardez le centre droit sobre pour le texte ajouté ensuite (x 27–96 %, y 32–68 %).|Håll mitten till höger lugn för senare text (x 27–96 %, y 32–68 %).|Mantén despejada la zona central derecha para añadir texto (x 27–96 %, y 32–68 %).
Halte den Bereich um (17,8 / 8,5) mm mit Radius {0} mm und den senkrechten Streifen bei x = {1} mm (Breite {2} mm) frei von wichtigen Details.|Keep focal details outside the circle at (17.8 / 8.5) mm with radius {0} mm and the vertical strip centered at x = {1} mm (width {2} mm).|Éloignez les détails du cercle en (17,8 / 8,5) mm de rayon {0} mm et de la bande verticale centrée en x = {1} mm (largeur {2} mm).|Håll viktiga detaljer utanför cirkeln vid (17,8 / 8,5) mm med radie {0} mm och det lodräta fältet vid x = {1} mm (bredd {2} mm).|Evita detalles en el círculo centrado en (17,8 / 8,5) mm de radio {0} mm y la franja vertical centrada en x = {1} mm (ancho {2} mm).
Reserviere auch x 27–31,5 mm bei y 7–10 mm für die LEDs.|Reserve x 27–31.5 mm at y 7–10 mm for the LEDs too.|Réservez aussi x 27–31,5 mm et y 7–10 mm pour les LED.|Reservera även x 27–31,5 mm vid y 7–10 mm för lysdioderna.|Reserva también x 27–31,5 mm e y 7–10 mm para los LED.
Nur die flache Bilddatei. Ohne Schrift, Zahlen, Rahmen, Schablone oder sichtbare Aussparungen.|Return the flat image file alone. Omit lettering, numbers, frames, templates and visible cutouts.|Fournissez l’image à plat, sans texte, chiffres, cadre, gabarit ni découpes visibles.|Leverera enbart den plana bildfilen. Utelämna text, siffror, ramar, mallar och synliga urtag.|Entrega solo la imagen plana. Omite texto, cifras, marcos, plantillas y recortes visibles.
Erzeuge nur den exakten Schriftzug „{0}“ in Weiß als PNG mit echtem Alphakanal. Erhalte alle Akzente, Großbuchstaben und Abstände. Lass rundum etwas Platz. Ohne Hintergrund, Schatten, Motiv oder weitere Zeichen.|Generate only the exact lettering “{0}” in white as a PNG with a real alpha channel. Preserve accents, capitalization and spacing. Leave a small margin on all sides. Omit background, shadows, illustrations and extra characters.|Créez uniquement l’inscription exacte « {0} » en blanc dans un PNG avec un vrai canal alpha. Respectez les accents, majuscules et espaces. Laissez une petite marge. Sans fond, ombre, motif ni caractères ajoutés.|Skapa enbart den exakta texten ”{0}” i vitt som PNG med riktig alfakanal. Bevara accenter, versaler och mellanrum. Lämna en liten marginal. Utelämna bakgrund, skuggor, motiv och extra tecken.|Genera solo el rótulo exacto «{0}» en blanco como PNG con canal alfa real. Conserva acentos, mayúsculas y espacios. Deja un pequeño margen alrededor. Omite fondo, sombras, ilustraciones y caracteres adicionales.
Mit KI gestalten|Design with AI|Créer avec l’IA|Skapa med AI|Diseñar con IA
Neue Bilder & Schriftzüge|New art & lettering|Images et lettrages|Bilder och bokstäver|Imágenes y letras
Eigenes Motiv|Your artwork|Votre image|Eget motiv|Tu imagen
PNG, JPG oder WebP|PNG, JPG or WebP|PNG, JPG ou WebP|PNG, JPG eller WebP|PNG, JPG o WebP
Eigenes Motiv aktiv|Custom image in use|Image personnelle active|Egen bild används|Imagen propia en uso
Entfernen ×|Remove ×|Retirer ×|Ta bort ×|Quitar ×
Weitere Entwürfe|More designs|Autres créations|Fler förslag|Más diseños
Weiterblättern|Discover more|À découvrir|Bläddra vidare|Sigue explorando
Zum Archiv ↗|View library ↗|Voir la collection ↗|Till arkivet ↗|Ver galería ↗
Edition 04|Edition 04|Édition 04|Utgåva 04|Edición 04
Anleitung|Guide|Guide|Guide|Guía
Designeinstellungen|Design settings|Réglages du motif|Motivinställningar|Ajustes del diseño
GESTALTUNG  /  02|DESIGN  /  02|CRÉATION  /  02|UTFORMNING  /  02|DISEÑO  /  02
Personalisieren|Personalize|Personnaliser|Anpassa|Personalizar
Name oder kurzer Text|Name or short text|Nom ou texte court|Namn eller kort text|Nombre o texto breve
Key nummerieren|Number the key|Numéroter la clé|Numrera nyckeln|Numerar la llave
Start bei|Start at|Départ|Börja på|Empezar en
Anzahl|Quantity|Quantité|Antal|Cantidad
Mehrere Namen gestalten|Design for several names|Créer pour plusieurs noms|Skapa för flera namn|Crear para varios nombres
Ein Name pro Zeile|One name per line|Un nom par ligne|Ett namn per rad|Un nombre por línea
Wenn gefüllt, ersetzt diese Liste das einzelne Namensfeld. Nummern beginnen pro Person neu.|This list replaces the single name when filled in. Numbering restarts for each person.|Une fois remplie, la liste remplace le nom unique. La numérotation reprend pour chaque personne.|Listan ersätter namnfältet när den fylls i. Numreringen börjar om för varje person.|Si rellenas esta lista, sustituye al nombre individual. La numeración empieza de nuevo para cada persona.
Key & Kontur|Key & outline|Clé et contour|Nyckel och kontur|Llave y contorno
Profil|Profile|Profil|Profil|Perfil
YubiKey 5C NFC · Standard|YubiKey 5C NFC · Standard|YubiKey 5C NFC · Standard|YubiKey 5C NFC · Standard|YubiKey 5C NFC · Estándar
YubiKey Bio · Sensor + LEDs|YubiKey Bio · Sensor + LEDs|YubiKey Bio · Capteur + LED|YubiKey Bio · Sensor + lysdioder|YubiKey Bio · Sensor + LED
Seite|Side|Face|Sida|Cara
Rückseite|Back|Verso|Baksida|Reverso
Vorderseite|Front|Recto|Framsida|Anverso
Konturprofil|Outline profile|Profil du contour|Konturprofil|Perfil del contorno
Festes Konturprofil|Fixed outline profile|Profil de contour fixe|Fast konturprofil|Perfil de contorno fijo
Frühere Vorlage (V1)|Earlier template (V1)|Ancien gabarit (V1)|Tidigare mall (V1)|Plantilla anterior (V1)
Aktuelle Vorlage (V2)|Current template (V2)|Gabarit actuel (V2)|Aktuell mall (V2)|Plantilla actual (V2)
32 × 17 mm bleiben fest. Prüfe neue Profile vor der Fertigung am eigenen Key.|The size stays at 32 × 17 mm. Check new profiles against your key before production.|Le format reste à 32 × 17 mm. Vérifiez chaque nouveau profil sur votre clé avant fabrication.|Formatet är alltid 32 × 17 mm. Kontrollera nya profiler mot din nyckel före tillverkning.|El formato se mantiene en 32 × 17 mm. Comprueba cada perfil nuevo con tu llave antes de producir.
Dieses Profil passt im Scan zu meinem Key.|This profile matches the scan of my key.|Ce profil correspond au scan de ma clé.|Profilen stämmer med skanningen av min nyckel.|Este perfil coincide con el escaneo de mi llave.
Gehäuse, Ringloch und alle Kontaktflächen müssen vollständig passen.|Check the body, ring hole and all contact surfaces.|Vérifiez le boîtier, le trou de l’anneau et toutes les zones de contact.|Kontrollera höljet, hålet för nyckelringen och alla kontaktytor.|Comprueba la carcasa, el orificio de la anilla y todas las superficies de contacto.
Passschablone herunterladen ↗|Download fit template ↗|Télécharger le gabarit ↗|Hämta passningsmall ↗|Descargar plantilla de ajuste ↗
Schrift & Finish|Lettering & finish|Lettrage et finition|Text och ytfinish|Letras y acabado
Schrift & Gravur|Lettering & engraving|Lettrage et gravure|Text och gravyr|Letras y grabado
Schriftstil|Lettering style|Style de lettrage|Textstil|Estilo de letra
Atelier Pinsel|Atelier Brush|Pinceau d’atelier|Ateljépensel|Pincel de taller
Modern — klar & kräftig|Modern · bold|Moderne · gras|Modern · kraftig|Moderna · negrita
Klassisch — mit Serifen|Classic · serif|Classique · avec empattements|Klassisk · seriff|Clásica · con remates
Code — technisch|Code · monospace|Code · chasse fixe|Kod · fast bredd|Código · monoespaciada
Handschrift — persönlich|Handwriting · personal|Manuscrit · personnel|Handstil · personlig|Manuscrita · personal
Schriftzug auf transparentem Grund als PNG|PNG lettering on a transparent background|Lettrage PNG sur fond transparent|Text som PNG med genomskinlig bakgrund|Letras en PNG con fondo transparente
Eigenen Schriftzug laden|Import lettering|Importer un lettrage|Läs in egen textbild|Importar rótulo
Schriftzug ersetzen|Replace lettering|Remplacer le lettrage|Byt textbild|Sustituir rótulo
Entfernen|Remove|Retirer|Ta bort|Quitar
Schriftfarbe|Text color|Couleur du texte|Textfärg|Color del texto
Weiße Unterschicht|White underbase|Sous-couche blanche|Vit grundfärg|Base blanca
Klarlack|Clear varnish|Vernis transparent|Klarlack|Barniz transparente
Ohne Lackmaske|No varnish|Sans vernis|Utan lack|Sin barniz
Nur Schrift|Lettering only|Lettrage seul|Endast text|Solo letras
Gesamtes Motiv|Entire artwork|Motif entier|Hela motivet|Diseño completo
Umsetzung|Conversion|Conversion|Omvandling|Conversión
Klare Schwarz-Weiß-Flächen|Solid black and white|Noir et blanc uni|Rena svartvita ytor|Blanco y negro puro
Raster für Tonwerte|Dithered tones|Tramage des nuances|Raster för gråtoner|Tramado de tonos
Schwelle|Threshold|Seuil|Tröskelvärde|Umbral
Hell / Dunkel umkehren|Invert light and dark|Inverser clair et foncé|Invertera ljust och mörkt|Invertir claros y oscuros
Schwarz markiert die zu bearbeitenden Flächen. Maschinenparameter werden nicht vorgegeben.|Black marks areas to engrave. Machine settings are separate.|Le noir indique les zones à graver. Les réglages machine sont à définir séparément.|Svart markerar ytor som ska graveras. Maskininställningar anges separat.|El negro marca las zonas de grabado. Los parámetros de la máquina se ajustan aparte.
Motivausschnitt|Image crop|Cadrage|Bildutsnitt|Encuadre
Zurücksetzen|Reset|Réinitialiser|Återställ|Restablecer
Zoom|Zoom|Zoom|Zoom|Zoom
Horizontal|Horizontal|Horizontal|Vågrätt|Horizontal
Vertikal|Vertical|Vertical|Lodrätt|Vertical
Druckpaket laden|Download print package|Télécharger le pack UV|Hämta tryckpaket|Descargar paquete UV
Laserpaket laden|Download laser package|Télécharger le pack laser|Hämta laserpaket|Descargar paquete láser
SVG mit identischer eingebetteter Rastergrafik, 32 × 17 mm|SVG with the same embedded raster, 32 × 17 mm|SVG avec la même image matricielle intégrée, 32 × 17 mm|SVG med samma inbäddade rasterbild, 32 × 17 mm|SVG con la misma imagen de mapa de bits incrustada, 32 × 17 mm
Passschablone|Fit template|Gabarit|Passningsmall|Plantilla
Farbe, Weiß und gewählte Lackmaske als Paket.|Color, white and selected varnish layers.|Calques couleur, blanc et vernis sélectionné.|Färg, vitt och vald lackmask i ett paket.|Capas de color, blanco y barniz elegido.
Ein unabhängiges Open-Source-Projekt.|An independent open-source project.|Un projet indépendant à code ouvert.|Ett oberoende projekt med öppen källkod.|Un proyecto independiente de código abierto.
YubiKey und xTool bezeichnen die Kompatibilität.|YubiKey and xTool indicate compatibility.|YubiKey et xTool indiquent la compatibilité.|YubiKey och xTool anger kompatibilitet.|YubiKey y xTool indican compatibilidad.
MIT-Lizenz ↗|MIT license ↗|Licence MIT ↗|MIT-licens ↗|Licencia MIT ↗
Deine Idee wird zum Auftrag für Codex oder ChatGPT.|Turn your idea into a brief for Codex or ChatGPT.|Préparez votre demande pour Codex ou ChatGPT.|Gör din idé till ett uppdrag för Codex eller ChatGPT.|Convierte tu idea en un encargo para Codex o ChatGPT.
Fenster schließen|Close dialog|Fermer la fenêtre|Stäng dialogrutan|Cerrar ventana
Was möchtest du gestalten?|What would you like to design?|Que souhaitez-vous créer ?|Vad vill du skapa?|¿Qué quieres diseñar?
Beschreibe Motiv und Schrift …|Describe the image and lettering…|Décrivez le motif et le lettrage…|Beskriv motivet och textstilen…|Describe el motivo y las letras…
Vollständigen Auftrag ansehen|Show full brief|Voir la demande complète|Visa hela uppdraget|Ver encargo completo
Auftrag zum Kopieren|Brief to copy|Demande à copier|Uppdrag att kopiera|Encargo para copiar
Der Auftrag enthält Namen und Profil. Bilder kannst du im Chat separat anhängen. Erst beim Absenden im Chat teilst du diese Inhalte.|The brief includes names and the profile. Attach images separately in chat. You share this content when you send it there.|La demande contient les noms et le profil. Joignez vos images dans la conversation. L’envoi du message partage ces éléments.|Uppdraget innehåller namn och profil. Bifoga bilder separat i chatten. Innehållet delas först när du skickar meddelandet där.|El encargo incluye los nombres y el perfil. Adjunta las imágenes en el chat. El contenido se comparte cuando envías el mensaje.
Auftrag kopieren|Copy brief|Copier la demande|Kopiera uppdraget|Copiar encargo
Öffne deinen Chat mit dem|Open a chat with the|Ouvrez une conversation avec le|Öppna en chatt med|Abre un chat con el
KeyTatou-Skill ↗|KeyTatou skill ↗|skill KeyTatou ↗|KeyTatou-skillen ↗|skill de KeyTatou ↗
und füge den Auftrag ein.|and paste the brief.|et collez la demande.|och klistra in uppdraget.|y pega el encargo.
Öffne das zurückgegebene Projekt hier über „Öffnen“. Einzelbilder kommen über „Eigenes Motiv“ und „Eigenen Schriftzug laden“ in den Entwurf.|Use “Open” to load the returned project here. Use “Your artwork” and “Import lettering” for separate images.|Chargez le projet reçu via « Ouvrir ». Pour des images séparées, utilisez « Votre image » et « Importer un lettrage ».|Läs in det färdiga projektet med ”Öppna”. Använd ”Eget motiv” och ”Läs in egen textbild” för separata bilder.|Carga el proyecto recibido con «Abrir». Para imágenes separadas, usa «Tu imagen» e «Importar rótulo».
Optional auf dem eigenen Rechner|Optional local generation|Génération locale en option|Skapa lokalt på din dator|Generación local opcional
Mit einer laufenden lokalen ComfyUI-Installation kannst du ein Hintergrundbild direkt übernehmen.|Import a background directly from a running local ComfyUI installation.|Importez directement un fond depuis votre installation locale de ComfyUI en cours d’exécution.|Hämta en bakgrund direkt från en lokal ComfyUI-installation som körs.|Importa un fondo directamente desde una instalación local de ComfyUI en ejecución.
Lokalen Generator öffnen ↗|Open local generator ↗|Ouvrir le générateur local ↗|Öppna lokal generator ↗|Abrir generador local ↗
VON DER IDEE ZUM MOTIV|FROM IDEA TO IMAGE|DE L’IDÉE AU MOTIF|FRÅN IDÉ TILL MOTIV|DE LA IDEA AL DISEÑO
Deine lokale KI.|Your local AI|Votre IA locale|Din lokala AI|Tu IA local
Ein neues Design. Berechnet auf deinem Rechner.|Create a design on your own computer.|Créez un motif sur votre ordinateur.|Skapa ett motiv på din egen dator.|Crea un diseño en tu ordenador.
KI-Fenster schließen|Close AI dialog|Fermer la fenêtre IA|Stäng AI-fönstret|Cerrar ventana de IA
Noch nicht verbunden|Not connected|Non connecté|Inte ansluten|Sin conexión
LOKAL|LOCAL|LOCAL|LOKALT|LOCAL
Lokale Verbindung|Local address|Adresse locale|Lokal adress|Dirección local
Verbindungscode|Connection code|Code de connexion|Anslutningskod|Código de conexión
Code aus dem Terminal deines lokalen Dienstes|Code from the local service terminal|Code du terminal du service local|Kod från den lokala tjänstens terminal|Código del terminal del servicio local
Verbindung prüfen|Test connection|Tester la connexion|Testa anslutningen|Probar conexión
Lokales Bildmodell|Local image model|Modèle d’image local|Lokal bildmodell|Modelo de imagen local
Erste Einrichtung|Initial setup|Première installation|Kom igång|Configuración inicial
Ein Bildmodell in ComfyUI auf deinem Rechner bereitstellen.|Set up an image model in ComfyUI on your computer.|Installez un modèle d’image dans ComfyUI sur votre ordinateur.|Installera en bildmodell i ComfyUI på din dator.|Configura un modelo de imagen en ComfyUI en tu ordenador.
Den lokalen Dienst aus diesem Projekt starten:|Start the local service with|Lancez le service local avec|Starta den lokala tjänsten med|Inicia el servicio local con
Diese Seite mit der lokalen Verbindung verbinden. Eine Browserfreigabe für den Zugriff auf deinen Rechner kann erforderlich sein.|Connect this page to the local service. Your browser may ask for permission.|Reliez cette page au service local. Votre navigateur peut demander une autorisation.|Anslut sidan till den lokala tjänsten. Webbläsaren kan be om tillåtelse.|Conecta la página al servicio local. El navegador puede pedirte permiso.
Alternativ die Oberfläche vollständig über den lokalen Dienst öffnen.|You can also open the studio through the local service.|Vous pouvez aussi ouvrir le studio via le service local.|Du kan även öppna studion via den lokala tjänsten.|También puedes abrir el estudio desde el servicio local.
Schritt-für-Schritt-Anleitung ↗|Setup guide ↗|Guide d’installation ↗|Installationsguide ↗|Guía de instalación ↗
Was für eine Stimmung soll dein Key bekommen?|What mood do you want for your key?|Quelle ambiance pour votre clé ?|Vilken stämning vill du ge din nyckel?|¿Qué ambiente buscas para tu llave?
Zum Beispiel: nächtlicher Rave, violette Laser, leuchtender Nebel, harte Kontraste …|A night rave, purple beams, glowing mist, sharp contrast…|Une fête nocturne, des faisceaux violets, une brume lumineuse…|Nattligt rave, lila ljus, lysande dimma och skarpa kontraster…|Una fiesta nocturna, haces violetas, niebla luminosa…
Aktuelle Stimmung übernehmen|Use current style|Utiliser le style actuel|Använd aktuell stil|Usar estilo actual
Originale Motive|Original designs|Motifs originaux|Egna motiv|Diseños originales
Die KI gestaltet den Hintergrund. Dein Name und die festen Aussparungen werden anschließend hinzugefügt.|AI creates the background. The studio adds your name and the fixed cutouts.|L’IA crée le fond. Le studio ajoute votre nom et les découpes fixes.|AI skapar bakgrunden. Studion lägger till namnet och de fasta urtagen.|La IA crea el fondo. El estudio añade el nombre y los recortes fijos.
Vorschau des lokal generierten Hintergrunds|Preview of locally generated background|Aperçu du fond créé en local|Förhandsvisning av lokalt skapad bakgrund|Vista previa del fondo generado localmente
Hintergrund · noch ohne Druckkontur|Background · before masking|Fond · avant détourage|Bakgrund · före maskering|Fondo · antes del recorte
Abbrechen|Cancel|Annuler|Avbryt|Cancelar
Motiv lokal generieren|Generate locally|Créer en local|Skapa lokalt|Generar localmente
Kopiert. Füge den Auftrag in deinen Chat mit dem Skill ein.|Copied. Paste the brief into your chat with the skill.|Demande copiée. Collez-la dans votre conversation avec le skill.|Kopierat. Klistra in uppdraget i din chatt med skillen.|Copiado. Pega el encargo en el chat con el skill.
Der Auftrag ist markiert. Du kannst ihn jetzt manuell kopieren.|Brief selected. Copy it manually.|La demande est sélectionnée. Copiez-la manuellement.|Uppdraget är markerat. Kopiera det manuellt.|Encargo seleccionado. Puedes copiarlo manualmente.
z. B. zwei ausgebreitete Fledermausflügel|Try a bat with outstretched wings|Une chauve-souris aux ailes déployées|En fladdermus med utbredda vingar|Un murciélago con las alas extendidas
z. B. schwarzer Samt, silberne Falter, weiche Pinselschrift|Try black velvet, silver moths and soft brush lettering|Du velours noir, des papillons argentés et un lettrage au pinceau|Svart sammet, silverfjärilar och mjuk penselskrift|Terciopelo negro, polillas plateadas y letras suaves a pincel
Silhouetten & Schriftzüge|Silhouettes & lettering|Silhouettes et lettrages|Silhuetter och text|Siluetas y letras
SCHWARZ AUF WEISS|BLACK ON WHITE|NOIR SUR BLANC|SVART PÅ VITT|NEGRO SOBRE BLANCO
Gravurarchiv|Engraving library|Gravures|Gravyrarkiv|Grabados
Zeichnungen für die Gravur|Drawings for engraving|Dessins pour la gravure|Teckningar för gravyr|Dibujos para grabar
Platzierung|Placement|Placement|Placering|Posición
Laserdatei|Laser file|Fichier laser|Laserfil|Archivo láser
Aussparungen zur Ansicht freigestellt.|Cutouts are transparent in this view.|Découpes transparentes dans cet aperçu.|Urtagen visas genomskinliga här.|Recortes transparentes en esta vista.
Schwarz gravieren. Weiß aussparen.|Engrave black. Leave white clear.|Graver le noir. Préserver le blanc.|Gravera svart. Lämna vitt orört.|Graba el negro. Deja el blanco intacto.
Schwarz-Weiß-Daten. Schwarz = bearbeiten.|Black and white file. Black engraves.|Fichier noir et blanc. Le noir sera gravé.|Svartvit fil. Svarta ytor graveras.|Archivo en blanco y negro. Se graba el negro.
Schematische Key-Vorschau · kein Druckmotiv.|Schematic view on the key.|Aperçu schématique sur la clé.|Schematisk vy på nyckeln.|Vista esquemática en la llave.
Konturen unverändert · Export verfügbar|Fixed outline · Ready to export|Contour fixe · Export disponible|Fast kontur · Klar för export|Contorno fijo · Exportación disponible
Entwurf · Passprüfung erforderlich|Draft · Check fit first|Brouillon · Ajustement à vérifier|Utkast · Kontrollera passformen|Borrador · Comprueba el ajuste
Gehäusekontur und Ringloch müssen zur aktuellen Rückseite passen.|Check the outline and ring hole against the back of your key.|Vérifiez le contour et le trou de l’anneau au verso de votre clé.|Kontrollera konturen och hålet för nyckelringen mot baksidan.|Comprueba el contorno y el orificio de la anilla en el reverso de tu llave.
Ringloch, gesamter Sensor mit Metallring und beide LEDs müssen innerhalb ihrer Aussparungen liegen.|The ring hole, entire sensor with metal rim and both LEDs must fit inside their cutouts.|Le trou, tout le capteur avec son anneau métallique et les deux LED doivent tenir dans les découpes.|Hålet, hela sensorn med metallring och båda lysdioderna ska rymmas i urtagen.|El orificio, el sensor completo con aro metálico y ambos LED deben quedar dentro de sus recortes.
Gehäuse, Ringloch und der vollständige Touchkontakt müssen innerhalb der Konturen liegen.|Check the body, ring hole and full touch contact against the outline and cutouts.|Vérifiez le boîtier, le trou et toute la zone tactile sur le gabarit.|Kontrollera höljet, hålet och hela beröringsytan mot mallen.|Comprueba la carcasa, el orificio y toda la zona táctil con la plantilla.
Bitte die Passung am eigenen Key prüfen.|Check the fit on your key.|Vérifiez l’ajustement sur votre clé.|Kontrollera passformen på din nyckel.|Comprueba el ajuste en tu llave.
Die scan-v2-Rückseite am eigenen Key prüfen: Gehäusekontur und Loch müssen passen.|Check the scan-v2 back on your key. Align the body outline and ring hole.|Vérifiez le verso scan-v2 sur votre clé. Alignez le contour et le trou de l’anneau.|Kontrollera baksidan i scan-v2 mot din nyckel. Passa in konturen och hålet för nyckelringen.|Comprueba el reverso scan-v2 en tu llave. Alinea el contorno y el orificio de la anilla.
Vorderseite am eigenen Key prüfen: Loch, Kontakt beziehungsweise Sensor und beim Bio beide LEDs müssen innerhalb der Aussparungen liegen.|Check the front on your key. The hole, contact or sensor and both Bio LEDs must fit within their cutouts.|Vérifiez le recto. Le trou, le contact ou le capteur et les deux LED du Bio doivent tenir dans leurs découpes.|Kontrollera framsidan. Hålet, kontakten eller sensorn och båda lysdioderna på Bio ska rymmas i urtagen.|Comprueba el anverso. El orificio, el contacto o sensor y ambos LED del Bio deben quedar dentro de sus recortes.
Beim Bio liegt die Schrift im schmalen Bereich zwischen Ringloch und Sensor.|On Bio, the text fits between the ring hole and sensor.|Sur le Bio, le texte se place entre le trou et le capteur.|På Bio placeras texten mellan hålet och sensorn.|En el Bio, el texto queda entre el orificio y el sensor.
Schriftbild für „{0}“ aktiv. Bitte Schreibweise prüfen.|Lettering for “{0}” active. Check spelling.|Lettrage pour « {0} » actif. Vérifiez l’orthographe.|Textbild för ”{0}” används. Kontrollera stavningen.|Rótulo para «{0}» activo. Comprueba la ortografía.
Atelier Pinsel deckt einzelne Zeichen dieser Serie nicht ab. Die betreffenden Namen erscheinen vollständig in der lokalen Standardschrift.|Some characters are outside the brush alphabet. Affected names use the system font throughout.|Certains signes manquent dans l’alphabet au pinceau. Les noms concernés utilisent la police système.|Penselstilen saknar vissa tecken. Berörda namn visas helt med systemets typsnitt.|El alfabeto a pincel no incluye algunos caracteres. Los nombres afectados usan la fuente del sistema.
Übernommenes Motiv aus einem älteren Projekt. Wähle im Archiv eine Zeichnung für die Gravur.|Design from an older project. Choose an engraving from the library.|Motif d’un ancien projet. Choisissez une gravure dans la collection.|Motiv från ett äldre projekt. Välj en gravyr i arkivet.|Diseño de un proyecto anterior. Elige un grabado en la galería.
Import|Import|Import|Import|Importación
Dein Design|Your design|Votre motif|Ditt motiv|Tu diseño
Unbeschriftetes Motiv|Design without text|Motif sans texte|Motiv utan text|Diseño sin texto
Vorschau 1 von {0}|Preview 1 of {0}|Aperçu 1 sur {0}|Förhandsvisning 1 av {0}|Vista previa 1 de {0}
Design|design|motif|motiv|diseño
Designs|designs|motifs|motiv|diseños
Eingaben prüfen|Check your entries|Vérifiez les données|Kontrollera uppgifterna|Revisa los datos
Für mehrere Designs das Paket verwenden|Use the package for several designs|Utilisez le pack pour plusieurs motifs|Välj paketet för flera motiv|Usa el paquete para varios diseños
PNG mit 1200 dpi und festem Format|PNG at 1200 dpi, fixed size|PNG à 1200 ppp, format fixe|PNG med 1200 dpi och fast format|PNG a 1200 ppp y tamaño fijo
Dateien werden erstellt …|Preparing files…|Préparation des fichiers…|Skapar filer…|Preparando archivos…
SVG mit eingebetteter Rastergrafik in 32 × 17 mm geladen.|Downloaded a 32 × 17 mm SVG with embedded raster.|SVG de 32 × 17 mm avec image matricielle téléchargé.|SVG med inbäddad rasterbild i 32 × 17 mm har hämtats.|SVG de 32 × 17 mm con imagen incrustada descargado.
Fertig. Beim Import 32 × 17 mm beibehalten.|Done. Keep 32 × 17 mm when importing.|Terminé. Conservez 32 × 17 mm à l’import.|Klart. Behåll 32 × 17 mm vid import.|Listo. Mantén 32 × 17 mm al importar.
Dein Paket ist bereit.|Your package is ready.|Votre pack est prêt.|Ditt paket är klart.|Tu paquete está listo.
{0} heruntergeladen.|{0} downloaded.|{0} téléchargé.|{0} har hämtats.|{0} descargado.
Passschablone geladen. Prüflinien dienen nur der Ausrichtung.|Template downloaded. Lines are for alignment only.|Gabarit téléchargé. Les lignes servent à l’alignement.|Mall hämtad. Linjerna är endast till för inpassning.|Plantilla descargada. Las líneas solo sirven para alinear.
Projekt gespeichert. Verbindungscodes bleiben im Browser.|Project saved. Connection codes stay in the browser.|Projet enregistré. Les codes de connexion restent dans le navigateur.|Projektet sparat. Anslutningskoder stannar i webbläsaren.|Proyecto guardado. Los códigos de conexión se quedan en el navegador.
Projekt geöffnet. Die Passung für den aktuellen Key bitte erneut prüfen.|Project opened. Check the fit on this key again.|Projet ouvert. Vérifiez l’ajustement sur cette clé.|Projektet öppnat. Kontrollera passformen på den här nyckeln igen.|Proyecto abierto. Comprueba de nuevo el ajuste en esta llave.
Motiv aus deinem Projekt|Artwork from your project|Image de votre projet|Bild från ditt projekt|Imagen de tu proyecto
Beschriftung geändert. Der bisherige Schriftzug wurde gelöst.|Label changed. The previous lettering was detached.|Texte modifié. L’ancien lettrage a été retiré.|Texten har ändrats. Den tidigare textbilden har tagits bort.|Texto modificado. Se ha desvinculado el rótulo anterior.
Dein Motiv wurde übernommen.|Artwork applied.|Image appliquée.|Motivet har lagts till.|Imagen aplicada.
Florales|Floral|Fleurs|Blommor|Flores
Vampir & Goth|Vampire & goth|Vampire et gothique|Vampyr och goth|Vampiros y gótico
Goth|Goth|Goth|Goth|Gótico
Metal|Metal|Metal|Metal|Metal
Fauna|Wildlife|Faune|Djurliv|Fauna
Fernweh|Wanderlust|Évasion|Reslust|Viajes
Materie|Matter|Matières|Materia|Materia
Nachtleben|Nightlife|Vie nocturne|Nattliv|Vida nocturna
Kosmos|Cosmos|Cosmos|Kosmos|Cosmos
Tempo|Speed|Vitesse|Fart|Velocidad
Grafik|Graphics|Graphisme|Grafik|Gráficos
Weitere|Other|Autres|Övriga|Otros
Digital|Digital|Numérique|Digitalt|Digital
Fantasy|Fantasy|Imaginaire|Fantasy|Fantasía
Verfolgung|Chase|Poursuite|Jakt|Persecución
Natur|Nature|Nature|Natur|Naturaleza
Technisch|Technical|Technique|Teknik|Técnica
Landschaften|Landscapes|Paysages|Landskap|Paisajes
Materialien|Materials|Matériaux|Material|Materiales
Verspielt|Playful|Ludique|Lekfullt|Lúdico
Geometrisch|Geometric|Géométrie|Geometri|Geometría
Atmosphäre|Atmosphere|Ambiance|Stämning|Atmósfera
Abstrakt|Abstract|Abstrait|Abstrakt|Abstracto
Minimal|Minimal|Épuré|Avskalat|Minimalista
Hibiskusnacht|Hibiscus Night|Nuit d’hibiscus|Hibiskusnatt|Noche de hibiscos
Mohnseide|Poppy Silk|Soie de pavot|Vallmosilke|Seda de amapola
Iris in Tinte|Ink Iris|Iris à l’encre|Iris i bläck|Iris en tinta
Pfingstrosensamt|Velvet Peony|Pivoine de velours|Pionsammet|Peonía de terciopelo
Magnolienlicht|Magnolia Light|Lueur de magnolia|Magnolialjus|Luz de magnolia
Dahlienfeuer|Dahlia Fire|Dahlia de feu|Dahliaeld|Dalia de fuego
Wildorchidee|Wild Orchid|Orchidée sauvage|Vild orkidé|Orquídea silvestre
Seerosengarten|Water Lily Garden|Jardin de nénuphars|Näckrosträdgård|Jardín de nenúfares
Pfauenauge|Peacock Eye|Œil de paon|Påfågelsöga|Ojo de pavo real
Atlasfalter|Atlas Moth|Papillon atlas|Atlasspinnare|Polilla atlas
Koiteich|Koi Pond|Bassin de koïs|Koidamm|Estanque de kois
Leuchtquallen|Glowing Jellies|Méduses lumineuses|Lysande maneter|Medusas luminosas
Nektarflug|Nectar Flight|Vol du colibri|Kolibriflykt|Vuelo del colibrí
Kupferfuchs|Copper Fox|Renard cuivré|Kopparräv|Zorro cobrizo
Brandung|Breaking Surf|Déferlante|Bränning|Rompiente
Wüstengold|Desert Gold|Or du désert|Ökenguld|Oro del desierto
Alpenglühen|Alpenglow|Lueur des Alpes|Alpglöd|Resplandor alpino
Tangwald|Kelp Forest|Forêt de laminaires|Tångskog|Bosque de algas
Regenstadt|Rain City|Ville sous la pluie|Regnstad|Ciudad de lluvia
Achatstrom|Agate Flow|Veine d’agate|Agatström|Río de ágata
Schwarzopal|Black Opal|Opale noire|Svart opal|Ópalo negro
Papiermarmor|Marbled Paper|Papier marbré|Marmorerat papper|Papel jaspeado
Kupferseide|Copper Silk|Soie cuivrée|Kopparsilke|Seda cobriza
Korallenrot|Coral Red|Rouge corail|Korallrött|Rojo coral
Plattenladen|Record Shop|Disquaire|Skivbutik|Tienda de discos
Clubnebel|Club Haze|Brume électrique|Klubbdimma|Niebla de club
Rückkopplung|Feedback|Larsen|Rundgång|Acople
Betontakt|Concrete Beat|Rythme de béton|Betongrytm|Ritmo de hormigón
Ringplanet|Ringed Planet|Planète aux anneaux|Ringplanet|Planeta con anillos
Sternenstaub|Stardust|Poussière d’étoiles|Stjärnstoft|Polvo de estrellas
Steilkurve|Banked Turn|Virage relevé|Doserad kurva|Curva peraltada
Plakatabriss|Torn Poster|Affiche déchirée|Riven affisch|Cartel rasgado
Nach dem Biss|After the Bite|Après la morsure|Efter bettet|Tras el mordisco
Die Gräfin|The Countess|La Comtesse|Grevinnan|La condesa
Blutmondflug|Blood Moon Flight|Vol sous la lune rouge|Flykt i blodmåne|Vuelo bajo la luna roja
Schwarze Rosen|Black Roses|Roses noires|Svarta rosor|Rosas negras
Rabenschatten|Raven’s Shadow|Ombre du corbeau|Korpskugga|Sombra de cuervo
Trauerspitze|Mourning Lace|Dentelle de deuil|Sorgespets|Encaje de luto
Flügelsamt|Velvet Wings|Ailes de velours|Sammetsvingar|Alas de terciopelo
Karminrausch|Carmine Rush|Ivresse carmin|Karminrus|Frenesí carmín
Chromschädel|Chrome Skull|Crâne chromé|Kromskalle|Cráneo cromado
Kaltstahl|Cold Steel|Acier froid|Kallt stål|Acero frío
Glutwerk|Foundry Glow|Braise de fonderie|Gjuteriglöd|Ascuas de fundición
Doppelpedal|Double Pedal|Double pédale|Dubbelpedal|Doble pedal
Nachtschwarm|Night Swarm|Nuée nocturne|Nattsvärm|Enjambre nocturno
Fangpaar|Twin Fangs|Deux crocs|Huggtänder|Colmillos
Kolk|Raven|Grand corbeau|Korp|Cuervo
Sichelmond|Crescent Moon|Croissant de lune|Månskära|Luna creciente
Roter Tropfen|Crimson Drop|Goutte écarlate|Röd droppe|Gota carmesí
Dornranke|Thorn Vine|Ronce|Törnslinga|Zarza
Nachtfalter|Night Moth|Papillon de nuit|Nattfjäril|Mariposa nocturna
Katzenblick|Cat’s Eye|Œil de chat|Kattblick|Ojo de gato
Totenkopf|Skull|Tête de mort|Dödskalle|Calavera
Kettenzug|Chain Hoist|Palan à chaîne|Kätting|Polipasto
Hochspannung|High Voltage|Haute tension|Högspänning|Alta tensión
Glut|Embers|Braises|Glöd|Brasas
Verzerrung|Distortion|Distorsion|Distorsion|Distorsión
Bassdrums|Kick Drums|Grosses caisses|Bastrummor|Bombos
Rillen|Grooves|Sillons|Skivspår|Surcos
Marguerite|Daisy|Marguerite|Prästkrage|Margarita
Olivenzweig|Olive Branch|Rameau d’olivier|Olivkvist|Rama de olivo
Lotussiegel|Lotus Seal|Sceau de lotus|Lotussigill|Sello de loto
Felsgrat|Rocky Ridge|Crête rocheuse|Bergskam|Cresta rocosa
Wellenkamm|Wave Crest|Crête de vague|Vågkam|Cresta de ola
Saturn|Saturn|Saturne|Saturnus|Saturno
Tannenhain|Fir Grove|Sapinière|Grandunge|Abetal
Rotfuchs|Red Fox|Renard roux|Rödräv|Zorro rojo
Silberfisch|Silver Fish|Poisson argenté|Silverfisk|Pez plateado
Fächer|Fan|Éventail|Solfjäder|Abanico
Facetten|Facets|Facettes|Facetter|Facetas
Torbogen|Archway|Arche|Valvbåge|Arco
Neon Bloom|Neon Bloom|Fleur néon|Neonblomma|Flor de neón
Aurora|Aurora|Aurore|Norrsken|Aurora
Prisma|Prism|Prisme|Prisma|Prisma
Farbfluss|Color Flow|Couleurs fluides|Färgflöde|Flujo de color
Konturlinien|Contour Lines|Courbes de niveau|Höjdkurvor|Curvas de nivel
Signalwege|Signal Paths|Pistes de signal|Signalvägar|Rutas de señal
Geometrischer Pop|Geometric Pop|Pop géométrique|Geometrisk pop|Pop geométrico
Papierlagen|Paper Layers|Strates de papier|Papperslager|Capas de papel
Bögen und Fächer|Arches and Fans|Arcs et éventails|Bågar och solfjädrar|Arcos y abanicos
Schwarze Signatur|Black Signature|Signature noire|Svart signatur|Firma negra
Sonnenuntergang|Sunset|Coucher de soleil|Solnedgång|Atardecer
Botanische Tinte|Botanical Ink|Encre botanique|Botaniskt bläck|Tinta botánica
Steinadern|Stone Veins|Veines de pierre|Stenådror|Vetas de piedra
Pixelgarten|Pixel Garden|Jardin de pixels|Pixelträdgård|Jardín de píxeles
Farbbänder|Color Ribbons|Rubans colorés|Färgband|Cintas de color
Halloween Haunt|Halloween Haunt|Nuit d’Halloween|Halloweennatt|Noche de Halloween
Pumpkin Patch|Pumpkin Patch|Champ de citrouilles|Pumpaland|Campo de calabazas
Ghost Parade|Ghost Parade|Défilé de fantômes|Spökparad|Desfile de fantasmas
Seidenfäden|Silk Threads|Fils de soie|Silkestrådar|Hilos de seda
Heavy Metal|Heavy Metal|Heavy metal|Heavy metal|Heavy metal
Molten Forge|Molten Forge|Forge ardente|Glödande smedja|Forja incandescente
Industrial Steel|Industrial Steel|Acier industriel|Industristål|Acero industrial
Electric Storm|Electric Storm|Orage électrique|Åskoväder|Tormenta eléctrica
Rave Pulse|Rave Pulse|Pulsation rave|Ravepuls|Pulso rave
Acid Wave|Acid Wave|Vague acide|Acidvåg|Ola ácida
Laser Tunnel|Laser Tunnel|Tunnel laser|Lasertunnel|Túnel láser
Midnight Equalizer|Midnight Equalizer|Égaliseur de minuit|Midnattsrytm|Ecualizador nocturno
Digital Rain|Digital Rain|Pluie numérique|Digitalt regn|Lluvia digital
Glitch Signal|Glitch Signal|Signal brouillé|Signalstörning|Señal distorsionada
Terminal Green|Terminal Green|Vert terminal|Terminalgrönt|Verde terminal
Cyber Circuit|Cyber Circuit|Circuit numérique|Digital krets|Circuito digital
Epic Realm|Epic Realm|Royaume épique|Sagorike|Reino épico
Enchanted Forest|Enchanted Forest|Forêt enchantée|Trollskog|Bosque encantado
Dragon Scale|Dragon Scale|Écaille de dragon|Drakfjäll|Escama de dragón
Papierfalten|Paper Folds|Plis de papier|Pappersveck|Pliegues de papel
Celestial Quest|Celestial Quest|Quête céleste|Stjärnfärd|Travesía celeste
Urban Hunt|Urban Hunt|Traque urbaine|Stadsjakt|Caza urbana
Night Escape|Night Escape|Fuite nocturne|Nattflykt|Huida nocturna
Pursuit Alert|Pursuit Alert|Alerte poursuite|Jaktlarm|Alerta de persecución
Jungle Survival|Jungle Survival|Survie en jungle|Djungelliv|Supervivencia en la selva
Stealth Topography|Stealth Topography|Relief discret|Dold terräng|Relieve oculto
Ocean Depths|Ocean Depths|Abysses|Havsdjup|Abismos marinos
Koi Current|Koi Current|Courant de koïs|Koiström|Corriente de kois
Sakura Mist|Sakura Mist|Brume de cerisiers|Sakuradimma|Bruma de cerezos
Alpine Dawn|Alpine Dawn|Aube alpine|Alpgryning|Amanecer alpino
Desert Dunes|Desert Dunes|Dunes du désert|Ökendyner|Dunas del desierto
Frost Crystal|Frost Crystal|Cristal de givre|Frostkristall|Cristal de escarcha
Solar Flare|Solar Flare|Éruption solaire|Solutbrott|Erupción solar
Retro Arcade|Retro Arcade|Arcade rétro|Retroarkad|Arcade retro
Halloween|Halloween|Halloween|Halloween|Halloween
Rave|Rave|Rave|Rave|Rave
Retro|Retro|Rétro|Retro|Retro
Die Datei konnte nicht gelesen werden.|Cannot read the file.|Lecture du fichier impossible.|Filen kunde inte läsas.|No se puede leer el archivo.
Das Motiv muss eine PNG-, JPG- oder WebP-Datei sein.|Use a PNG, JPG or WebP image.|Utilisez une image PNG, JPG ou WebP.|Använd en PNG-, JPG- eller WebP-bild.|Usa una imagen PNG, JPG o WebP.
Dieses Bild konnte nicht geöffnet werden.|Cannot open the image.|Ouverture de l’image impossible.|Bilden kunde inte öppnas.|No se puede abrir la imagen.
Das Bild ist leer oder zu groß. Bitte unter 64 Megapixel bleiben.|Empty image or over 64 MP.|Image vide ou supérieure à 64 Mpx.|Tom bild eller över 64 megapixlar.|Imagen vacía o de más de 64 MP.
Bitte eine gültige lokale Adresse angeben.|Enter a valid local address.|Saisissez une adresse locale valide.|Ange en giltig lokal adress.|Introduce una dirección local válida.
Die KI-Verbindung muss auf deinem Rechner liegen: localhost, 127.0.0.1 oder [::1].|Use localhost, 127.0.0.1 or [::1] for the local AI connection.|Utilisez localhost, 127.0.0.1 ou [::1] pour l’IA locale.|Använd localhost, 127.0.0.1 eller [::1] för lokal AI.|Usa localhost, 127.0.0.1 o [::1] para la IA local.
Die lokale Basisadresse darf keine Suchparameter enthalten.|Remove query parameters from the local address.|Retirez les paramètres de l’adresse locale.|Ta bort frågeparametrar från den lokala adressen.|Quita los parámetros de consulta de la dirección local.
Der lokale Dienst hat keine gültige JSON-Antwort geliefert.|Invalid JSON from local service.|Réponse JSON du service local invalide.|Ogiltigt JSON-svar från den lokala tjänsten.|Respuesta JSON no válida del servicio local.
Verbinde …|Connecting…|Connexion…|Ansluter…|Conectando…
Erneut prüfen|Test again|Vérifier à nouveau|Testa igen|Volver a probar
Motiv entsteht …|Creating image…|Création du motif…|Skapar motiv…|Creando imagen…
Mit deinem Rechner verbunden|Connected to your computer|Connexion à votre ordinateur établie|Ansluten till din dator|Conectado a tu ordenador
Lokalen Bildgenerator suchen …|Looking for local generator…|Recherche du générateur local…|Söker efter lokal bildgenerator…|Buscando el generador local…
Trage den Verbindungscode ein, den dein lokaler Dienst beim Start im Terminal anzeigt.|Enter the connection code shown when the service starts.|Saisissez le code affiché au démarrage du service.|Ange anslutningskoden som visas när tjänsten startar.|Introduce el código que aparece al iniciar el servicio.
Der Dienst läuft, aber ComfyUI oder ein Bildmodell ist noch nicht verfügbar.|Service running. Check ComfyUI and the model.|Service actif. Vérifiez ComfyUI et le modèle.|Tjänsten körs. Kontrollera ComfyUI och modellen.|Servicio activo. Comprueba ComfyUI y el modelo.
Bereit. Dein Motiv wird vollständig lokal generiert.|Ready for local generation.|Prêt pour la génération locale.|Redo att skapa lokalt.|Listo para generar localmente.
Keine Antwort vom lokalen Dienst. Ist er gestartet?|No response. Check that the service is running.|Aucune réponse. Vérifiez que le service est lancé.|Inget svar. Kontrollera att tjänsten körs.|Sin respuesta. Comprueba que el servicio esté activo.
Der Browser erreicht den lokalen Dienst nicht. Prüfe Start, Adresse und die Browserfreigabe für lokale Netzwerkzugriffe. Du kannst die Oberfläche auch direkt über den lokalen Dienst öffnen.|Cannot reach the local service. Check the service, address and browser permissions or use the local interface.|Service inaccessible. Vérifiez le service, l’adresse et les autorisations ou ouvrez l’interface locale.|Tjänsten kan inte nås. Kontrollera tjänsten, adressen och behörigheterna eller öppna det lokala gränssnittet.|No se puede acceder al servicio. Comprueba el servicio, la dirección y los permisos o abre la interfaz local.
Eigenes Design|Your design|Votre motif|Eget motiv|Tu diseño
Beschreibe zuerst die gewünschte Stimmung.|Describe the mood first.|Décrivez d’abord l’ambiance.|Beskriv först vilken stämning du vill ha.|Describe primero el ambiente.
Dein Rechner generiert das Motiv. Je nach Modell und Hardware kann das einige Minuten dauern.|Generating on your computer. This may take a few minutes.|Création sur votre ordinateur. Cela peut prendre quelques minutes.|Bilden skapas på din dator. Det kan ta några minuter.|Generando en tu ordenador. Puede tardar unos minutos.
Der lokale Dienst hat kein Bild zurückgegeben.|No image returned by local service.|Aucune image renvoyée par le service local.|Den lokala tjänsten returnerade ingen bild.|El servicio local no devolvió ninguna imagen.
Lokal generiertes KI-Motiv|Locally generated artwork|Motif créé en local|Lokalt skapat motiv|Diseño generado localmente
Das Motiv ist in deinem Entwurf. Name und Aussparungen wurden unverändert angewendet.|Artwork applied with your label and cutouts intact.|Motif appliqué. Le nom et les découpes sont conservés.|Motivet har lagts till med namn och urtag oförändrade.|Diseño aplicado. Se mantienen el nombre y los recortes.
Dein KI-Motiv wurde übernommen.|AI artwork applied.|Motif IA appliqué.|AI-motivet har lagts till.|Diseño de IA aplicado.
Anfrage abgebrochen. Ein bereits gestarteter lokaler Modelllauf kann noch zu Ende laufen.|Request cancelled. The local model may finish its current job.|Demande annulée. Le modèle local peut terminer le calcul en cours.|Begäran avbruten. Modellen kan slutföra ett pågående jobb.|Solicitud cancelada. El modelo local puede terminar el trabajo en curso.
Die lokale Verbindung wurde unterbrochen. Prüfe ComfyUI und den Verbindungsdienst.|Connection interrupted. Check ComfyUI and the local service.|Connexion interrompue. Vérifiez ComfyUI et le service local.|Anslutningen bröts. Kontrollera ComfyUI och den lokala tjänsten.|Conexión interrumpida. Comprueba ComfyUI y el servicio local.
Bitte zuerst eine einzelne Beschriftung eintragen.|Enter a single label first.|Saisissez d’abord un seul texte.|Ange först en enda text.|Introduce primero un único texto.
Bitte ein transparentes PNG bis 3 MB auswählen.|Use a transparent PNG up to 3 MB.|Utilisez un PNG transparent de 3 Mo maximum.|Använd en genomskinlig PNG på högst 3 MB.|Usa un PNG transparente de hasta 3 MB.
Der Entwurf wurde geändert. Bitte den Schriftzug erneut auswählen.|Draft changed. Select the lettering again.|Brouillon modifié. Sélectionnez à nouveau le lettrage.|Utkastet ändrades. Välj textbilden igen.|El borrador cambió. Selecciona de nuevo el rótulo.
Bitte ein Bild mit höchstens 20 MB auswählen.|Choose an image up to 20 MB.|Choisissez une image de 20 Mo maximum.|Välj en bild på högst 20 MB.|Elige una imagen de hasta 20 MB.
Die Projektdatei ist zu groß.|Project file too large.|Fichier de projet trop volumineux.|Projektfilen är för stor.|Archivo de proyecto demasiado grande.
Dieses Projekt verwendet einen nicht verfügbaren Designstil.|This design is unavailable.|Ce motif est indisponible.|Motivet är inte tillgängligt.|Este diseño no está disponible.
Designbibliothek nicht verfügbar|Library unavailable|Collection indisponible|Arkivet är inte tillgängligt|Galería no disponible
Bitte 1 bis 100 Namen angeben.|Enter 1 to 100 names.|Saisissez de 1 à 100 noms.|Ange 1 till 100 namn.|Introduce de 1 a 100 nombres.
Namen dürfen höchstens 120 Zeichen und keine Steuerzeichen enthalten.|Names may contain up to 120 characters. Remove control characters.|Noms de 120 caractères maximum, sans caractères de contrôle.|Namn får ha högst 120 tecken och inga styrtecken.|Máximo 120 caracteres por nombre, sin caracteres de control.
Die Namensliste enthält einen doppelten Eintrag.|The list contains a duplicate name.|La liste contient un nom en double.|Ett namn finns flera gånger i listan.|Hay un nombre duplicado en la lista.
Ungültige Nummerierungsangaben.|Invalid numbering.|Numérotation invalide.|Ogiltig numrering.|Numeración no válida.
Startnummer|Starting number|Premier numéro|Startnummer|Número inicial
Maximal 100 beschriftete Keys pro Export.|Maximum 100 labels per export.|100 textes par export au maximum.|Högst 100 texter per export.|Máximo 100 textos por exportación.
Die Nummernfolge ist zu groß.|Number sequence exceeds the limit.|Suite de numéros trop grande.|Nummerföljden är för stor.|La secuencia supera el límite.
Ein Name enthält bereits eine Nummer. Nummerierung ausschalten oder nur den Grundnamen eingeben.|A name already contains a number. Turn off numbering or remove the suffix.|Un nom contient déjà un numéro. Désactivez la numérotation ou retirez le suffixe.|Ett namn har redan ett nummer. Stäng av numrering eller ta bort numret.|Un nombre ya contiene un número. Desactiva la numeración o quita el sufijo.
Modell|Model|Modèle|Modell|Modelo
Geometrieprofil|Geometry profile|Profil géométrique|Geometriprofil|Perfil geométrico
Das Bio-Profil benötigt die Geometrie scan-v2.|Bio requires scan-v2.|Le Bio nécessite scan-v2.|Bio kräver scan-v2.|Bio requiere scan-v2.
Als eigenes Bild sind PNG, JPEG oder WebP bis etwa 20 MB zulässig.|Use PNG, JPEG or WebP up to 20 MB.|Utilisez un PNG, JPEG ou WebP de 20 Mo maximum.|Använd PNG, JPEG eller WebP på högst 20 MB.|Usa PNG, JPEG o WebP de hasta 20 MB.
Bitte eine der lokalen Schriftfamilien auswählen.|Choose a local font.|Choisissez une police locale.|Välj ett lokalt typsnitt.|Elige una fuente local.
Die Textfarbe muss als #RRGGBB angegeben werden.|Use #RRGGBB for text color.|Utilisez #RRGGBB pour la couleur du texte.|Ange textfärgen som #RRGGBB.|Usa #RRGGBB para el color del texto.
Ungültige Ebenen- oder Bildangaben.|Invalid layer or image settings.|Réglages de calque ou d’image invalides.|Ogiltiga lager- eller bildinställningar.|Ajustes de capas o imagen no válidos.
Ausgabe|Output|Sortie|Utdata|Salida
Bildzoom|Image zoom|Zoom de l’image|Bildzoom|Zoom de imagen
Bildposition X|Image position X|Position X|Bildläge X|Posición X
Bildposition Y|Image position Y|Position Y|Bildläge Y|Posición Y
Lack|Varnish|Vernis|Lack|Barniz
Schwellwert|Threshold|Seuil|Tröskelvärde|Umbral
Rasterung|Dithering|Tramage|Rastrering|Tramado
Der Schriftzug braucht eine einzige, exakt passende Beschriftung.|Lettering requires a single exact label match.|Le lettrage exige un texte unique parfaitement identique.|Textbilden kräver en enda text som stämmer exakt.|El rótulo requiere un único texto que coincida exactamente.
Die vollständige Beschriftung mit Nummer darf höchstens 120 Zeichen haben.|Maximum 120 characters including the number.|120 caractères maximum, numéro compris.|Högst 120 tecken inklusive numret.|Máximo 120 caracteres, incluido el número.
Browser- und Skill-Geometrie stimmen nicht überein. Export abgebrochen.|Geometry mismatch. Export cancelled.|Géométrie incohérente. Export annulé.|Geometrin stämmer inte. Exporten avbröts.|La geometría no coincide. Exportación cancelada.
Designkatalog oder Geometrie konnte nicht geladen werden.|Cannot load the library or geometry.|Chargement du catalogue ou de la géométrie impossible.|Kunde inte läsa in arkivet eller geometrin.|No se puede cargar el catálogo o la geometría.
Ungültiger Designkatalog.|Invalid catalog data.|Données du catalogue invalides.|Ogiltiga katalogdata.|Datos de catálogo no válidos.
Ungültige Rastergröße.|Invalid raster size.|Dimensions du raster invalides.|Ogiltig rasterstorlek.|Dimensiones de trama no válidas.
Die Vorschau benötigt einen Browser.|Preview requires a browser.|L’aperçu nécessite un navigateur.|Förhandsvisning kräver en webbläsare.|La vista previa requiere un navegador.
Der Schriftzug darf höchstens 6 Megapixel haben.|Lettering may be up to 6 MP.|Lettrage de 6 Mpx maximum.|Textbilden får ha högst 6 megapixlar.|Rótulo de hasta 6 MP.
Das Bild ist leer oder größer als 40 Megapixel.|Empty image or over 40 MP.|Image vide ou supérieure à 40 Mpx.|Tom bild eller över 40 megapixlar.|Imagen vacía o de más de 40 MP.
Exportformat muss PNG, SVG oder ZIP sein.|Export as PNG, SVG or ZIP.|Exportez en PNG, SVG ou ZIP.|Exportera som PNG, SVG eller ZIP.|Exporta como PNG, SVG o ZIP.
Für mehrere Namen oder Nummern bitte ZIP exportieren.|Export a ZIP for multiple labels.|Exportez un ZIP pour plusieurs textes.|Exportera en ZIP-fil för flera texter.|Exporta un ZIP para varios textos.
Die angeforderte Druckebene ist nicht aktiviert.|Requested print layer is disabled.|Le calque demandé est désactivé.|Det begärda trycklagret är avstängt.|La capa solicitada está desactivada.
Passschablonen können als SVG oder PNG exportiert werden.|Export fit templates as SVG or PNG.|Exportez les gabarits en SVG ou PNG.|Exportera passningsmallar som SVG eller PNG.|Exporta las plantillas como SVG o PNG.
Die Datei enthält kein gültiges JSON-Projekt.|Invalid project JSON file.|Fichier de projet JSON invalide.|Ogiltig JSON-projektfil.|Archivo JSON de proyecto no válido.
Unbekanntes Projektformat.|Unknown project format.|Format de projet inconnu.|Okänt projektformat.|Formato de proyecto desconocido.
Der Schriftzug braucht sichtbare Buchstaben auf transparentem Grund.|Use visible lettering on a transparent background.|Utilisez des lettres visibles sur fond transparent.|Använd synliga bokstäver på genomskinlig bakgrund.|Usa letras visibles sobre fondo transparente.
Ungültige PNG-Datei.|Invalid PNG data.|Données PNG invalides.|Ogiltiga PNG-data.|Datos PNG no válidos.
Ungültiger Archiv-Dateiname.|Invalid archive filename.|Nom de fichier d’archive invalide.|Ogiltigt filnamn i arkivet.|Nombre de archivo no válido en el ZIP.
Archiv ist zu groß.|Archive exceeds limits.|Archive trop volumineuse.|Arkivet är för stort.|El archivo ZIP supera los límites.
{0}: Ganzzahl von {1} bis {2} erforderlich.|{0} requires an integer from {1} to {2}.|{0} doit être un entier entre {1} et {2}.|{0} kräver ett heltal mellan {1} och {2}.|{0} requiere un entero entre {1} y {2}.
{0}: Wert von {1} bis {2} erforderlich.|{0} must be between {1} and {2}.|{0} doit être compris entre {1} et {2}.|{0} ska vara mellan {1} och {2}.|{0} debe estar entre {1} y {2}.
{0}: unbekannte Auswahl.|Unknown option for {0}.|Option inconnue pour {0}.|Okänt val för {0}.|Opción desconocida para {0}.
„{0}“ wird kleiner als 1,15 mm. Bitte Beschriftung kürzen oder eine schmalere Schrift wählen.|“{0}” would be smaller than 1.15 mm. Shorten the label or use a narrower font.|« {0} » mesurerait moins de 1,15 mm. Raccourcissez le texte ou choisissez une police plus étroite.|”{0}” blir mindre än 1,15 mm. Korta texten eller välj ett smalare typsnitt.|«{0}» mediría menos de 1,15 mm. Acorta el texto o elige una fuente más estrecha.
Öffne die App über GitHub Pages oder den lokalen Dienst.|Open the app via GitHub Pages or the local service.|Ouvrez l’application via GitHub Pages ou le service local.|Öppna appen via GitHub Pages eller den lokala tjänsten.|Abre la aplicación desde GitHub Pages o el servicio local.
NICHT DRUCKEN|DO NOT PRINT|NE PAS IMPRIMER|TRYCK INTE|NO IMPRIMIR
Nur zur Ausrichtung.|For alignment only.|Uniquement pour l’alignement.|Endast för inpassning.|Solo para alinear.
Nutze $keytatou. Antworte auf Deutsch und nutze die integrierte Bilderzeugung, falls verfügbar.|Use $keytatou. Reply in English and use built-in image generation if available.|Utilisez $keytatou. Répondez en français et utilisez la génération d’images intégrée si disponible.|Använd $keytatou. Svara på svenska och använd inbyggd bildgenerering om den finns.|Usa $keytatou. Responde en español y utiliza la generación de imágenes integrada si está disponible.
Entwirf eine eigenständige Variante von „{0}“.|Design an original variation on “{0}”.|Créez une variation originale de « {0} ».|Skapa en egen tolkning av ”{0}”.|Crea una variante original de «{0}».
Zeichne eine schwarze Silhouette auf Weiß. Nutze kräftige Formen und halte die Schriftzone frei.|Draw a black silhouette on white. Use bold shapes and keep the text area clear.|Dessinez une silhouette noire sur blanc. Utilisez des formes marquées et dégagez la zone de texte.|Teckna en svart silhuett på vitt. Använd tydliga former och håll textytan fri.|Dibuja una silueta negra sobre blanco. Usa formas marcadas y deja libre la zona de texto.
Male eine randfüllende Illustration mit ruhiger Schriftzone. Ohne Text im Hintergrund.|Paint an edge-to-edge illustration with a quiet text area. Keep the background free of lettering.|Créez une illustration à fond perdu avec une zone calme pour le texte. Laissez le fond sans lettres.|Skapa en utfallande illustration med en lugn textyta. Lämna bakgrunden utan bokstäver.|Crea una ilustración a sangre con una zona despejada para el texto. Deja el fondo sin letras.
Format 32 × 17 mm. Lochmitte links bei ({0} / 8,5) mm, Radius 3 mm. Halte Gesichter und Details von Loch und Schrift frei. Male kein Loch ins Bild.|Size 32 × 17 mm. Ring hole at ({0}, 8.5) mm on the left, radius 3 mm. Keep faces and details clear of the hole and text. Leave masking to the renderer.|Format 32 × 17 mm. Trou à gauche centré en ({0} / 8,5) mm, rayon de 3 mm. Éloignez visages et détails du trou et du texte. Le moteur applique la découpe.|Format 32 × 17 mm. Hålets mitt till vänster är ({0} / 8,5) mm, radie 3 mm. Håll ansikten och detaljer borta från hålet och texten. Rita inget hål i bilden.|Formato de 32 × 17 mm. Centro del orificio a la izquierda en ({0} / 8,5) mm, radio de 3 mm. Aleja caras y detalles del orificio y del texto. No dibujes el orificio.
Halte den Kontakt vorn bei (17,8 / 8,5) mm mit Radius {0} mm frei. Setze die Schrift in die vertikale Zone.|Keep the front contact at (17.8, 8.5) mm clear within a radius of {0} mm. Use the vertical text area.|Dégagez le contact au recto en (17,8 / 8,5) mm sur un rayon de {0} mm. Utilisez la zone de texte verticale.|Lämna kontaktytan på framsidan vid (17,8 / 8,5) mm fri inom en radie på {0} mm. Använd den lodräta textytan.|Deja libre el contacto del anverso en (17,8 / 8,5) mm con radio de {0} mm. Usa la zona de texto vertical.
Halte auch das LED-Fenster frei.|Keep the LED window clear too.|Dégagez aussi la fenêtre des LED.|Håll även lysdiodernas fönster fritt.|Deja libre también la ventana de los LED.
Setze die Schrift rechts vom Ringloch.|Place the text to the right of the ring hole.|Placez le texte à droite du trou de l’anneau.|Placera texten till höger om hålet för nyckelringen.|Coloca el texto a la derecha del orificio de la anilla.
Keine religiösen Motive, Marken oder Geräteabbildung.|Omit religious imagery, branding and pictures of the device.|Évitez les motifs religieux, les marques et les représentations de la clé.|Undvik religiösa motiv, varumärken och bilder av enheten.|Evita los motivos religiosos, las marcas y las imágenes del dispositivo.
Beschriftungen exakt übernehmen.|Reproduce the exact labels.|Reproduisez les textes à l’identique.|Återge texterna exakt.|Reproduce los textos exactos.
Nur die angegebene Nummernfolge.|Use only the specified number sequence.|Respectez la suite de numéros indiquée.|Använd endast den angivna nummerföljden.|Usa solo la secuencia indicada.
Keine Nummer hinzufügen.|Do not add a number.|N’ajoutez aucun numéro.|Lägg inte till något nummer.|No añadas ningún número.
Gestalte besondere Schriftzüge separat als transparentes PNG. Prüfe jeden Buchstaben und binde die Maske an genau dieses Label.|Create special lettering as a separate transparent PNG. Check every letter and bind the mask to this exact label.|Créez le lettrage personnalisé dans un PNG transparent séparé. Vérifiez chaque lettre et associez le masque à ce texte précis.|Skapa särskild dekorativ text i en separat genomskinlig PNG. Kontrollera varje bokstav och knyt masken till exakt denna text.|Crea el rótulo especial en un PNG transparente aparte. Comprueba cada letra y vincula la máscara a este texto exacto.
Verwende für Serien editierbare Schriftkonturen. Leere Namen bleiben leer.|Use editable lettering for batches. Keep empty labels blank.|Utilisez un lettrage modifiable pour les séries. Laissez les noms vides tels quels.|Använd redigerbar text i serier. Låt tomma namn förbli tomma.|Usa letras editables para las series. Mantén vacíos los nombres en blanco.
Liefere ein Studio-Projekt mit scripts/studio-project.mjs und eine maskierte Vorschau. Die Passprüfung bleibt offen. Ohne Dateiausführung liefere die Bilder einzeln als ungeprüfte Entwürfe.|Return a studio project using scripts/studio-project.mjs and a masked preview. Leave fit unconfirmed. Without file execution, return separate images marked as unchecked drafts.|Fournissez un projet via scripts/studio-project.mjs et un aperçu avec découpes. Laissez l’ajustement à vérifier. Sans exécution de fichiers, fournissez des images séparées comme brouillons non vérifiés.|Leverera ett studioprojekt med scripts/studio-project.mjs och en maskerad förhandsvisning. Lämna passformen obekräftad. Utan filkörning levererar du separata bilder som okontrollerade utkast.|Entrega un proyecto con scripts/studio-project.mjs y una vista previa con recortes. Deja el ajuste pendiente. Sin ejecución de archivos, entrega imágenes separadas como borradores sin verificar.
`;
export const messages=Object.create(null);
for(const line of source.trim().split('\n')){
  const row=line.split('|');
  if(row.length!==5||messages[row[0]])throw Error('Invalid localization entry '+row[0]);
  messages[row[0]]=row;
}
const equivalents={
  'Das Projekt muss ein JSON-Objekt sein.':'Die Datei enthält kein gültiges JSON-Projekt.',
  'Der Schriftzug muss ein transparentes PNG bis 3 MB sein.':'Bitte ein transparentes PNG bis 3 MB auswählen.',
  'Die feste Druckgröße wurde verändert. Export abgebrochen.':'Browser- und Skill-Geometrie stimmen nicht überein. Export abgebrochen.',
  'Ungültige Illustration.':'Ungültiger Designkatalog.',
  'Ungültiges Katalogbild.':'Ungültiger Designkatalog.',
  'Der Katalog enthält eine nicht erlaubte externe Grafik.':'Ungültiger Designkatalog.',
  'Ungültige Laser-Rastergröße.':'Ungültige Rastergröße.',
  'Pixel- und Maskengröße stimmen nicht überein.':'Ungültige Rastergröße.',
  'Das Bild konnte nicht gelesen werden.':'Dieses Bild konnte nicht geöffnet werden.',
  'Der ausgewählte Designstil ist nicht im Katalog.':'Dieses Projekt verwendet einen nicht verfügbaren Designstil.',
  'Ungültiger Designstil.':'Dieses Projekt verwendet einen nicht verfügbaren Designstil.',
  'Ungültige Größe des Schriftzugs.':'Ungültige Rastergröße.',
  'Unvollständige PNG-Datei.':'Ungültige PNG-Datei.',
  'PNG-Struktur konnte nicht geprüft werden.':'Ungültige PNG-Datei.',
  'Doppelter Archiv-Dateiname.':'Ungültiger Archiv-Dateiname.',
  'Zu viele Archiv-Dateien.':'Archiv ist zu groß.'
};
for(const [key,from] of Object.entries(equivalents))messages[key]=[key,...messages[from].slice(1)];
let language='de';
export function currentLanguage(){return language;}
export function selectLanguage(tag){
  language=Object.hasOwn(LANGUAGES,tag)?tag:'de';
  return language;
}
export function identifyLanguage(query,saved,list=[]){
  for(const value of [query,saved,...list]){
    if(typeof value!=='string')continue;
    const tag=value.toLowerCase().split('-')[0];
    if(Object.hasOwn(LANGUAGES,tag))return tag;
  }
  return 'de';
}
export function t(key,...args){
  const val=messages[key]?.[order.indexOf(language)] ?? key;
  return args.length?val.replace(/\{(\d+)\}/g,(raw,index)=>args[index]??raw):val;
}
export function localNumber(n){
  return new Intl.NumberFormat(language,{useGrouping:false}).format(n);
}
export function initialLanguage(){
  let saved;
  try{saved=localStorage.getItem(storageKey) ?? localStorage.getItem('keychromatic-studio-language')}catch{}
  return identifyLanguage(new URL(location.href).searchParams.get('lang'),saved,navigator.languages);
}
export function rememberLanguage(next){
  selectLanguage(next);
  try{localStorage.setItem(storageKey,language)}catch{}
  // Only update an explicit language link. Keep unrelated URL state intact.
  try{
    const url=new URL(location.href);
    if(url.searchParams.has('lang')){
      url.searchParams.set('lang',language);
      history.replaceState(history.state,'',url.href);
    }
  }catch{}
}
// Bind only text and attributes present in the static shell at startup.
// Rendered content, user input and filenames bypass this translation layer.
export function bindLanguage(onChange){
  const places=[];
  const lookup=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(lookup.nextNode()){
    const node=lookup.currentNode;
    if(node.parentElement.closest('script,style,textarea,svg,#language-select'))continue;
    const raw=node.nodeValue,key=raw.trim();
    if(!messages[key])continue;
    places.push(()=>{if(node.isConnected)node.nodeValue=raw.replace(key,()=>t(key));});
  }
  for(const attr of ['aria-label','title','placeholder','alt']){
    for(const node of document.querySelectorAll('['+attr+']')){
      const key=node.getAttribute(attr);
      if(messages[key])places.push(()=>node.setAttribute(attr,t(key)));
    }
  }
  const picker=document.getElementById('language-select');
  const render=()=>{
    document.documentElement.lang=language;
    document.title='KeyTatou Studio · '+t('Tattoostudio für Keys');
    for(const apply of places)apply();
    picker.value=language;
    document.getElementById('language-abbr').textContent=language.toUpperCase();
    for(const link of document.querySelectorAll('a[data-help]')){
      const url=new URL(link.href);url.searchParams.set('lang',language);link.href=url.href;
    }
  };
  selectLanguage(initialLanguage());render();
  picker.addEventListener('change',()=>{
    rememberLanguage(picker.value);render();onChange();
  });
}
const topicTags={
  bat:['atelier-fledermaus','atelier-nachtflug','druck-flug'],
  teeth:['atelier-biss','atelier-graefin','druck-fang'],
  blood:['atelier-biss','atelier-nachtflug','atelier-karmin','druck-tropfen','druck-fang'],
  skull:['atelier-chrom','druck-schadel','heavy-metal'],
  chain:['atelier-kette','druck-kette'],
};
const synonyms={
  bat:'fledermaus fledermäuse bat bats chauve-souris chauve souris fladdermus fladdermöss murciélago',
  teeth:'fangzahn fangzähne fang croc huggtand huggtänder colmillo',
  blood:'blut blood sang blod sangre',
  skull:'schädel skull crâne tête de mort skalle dödskalle cráneo calavera',
  chain:'kette chain chaîne kedja kätting cadena',
};
export function searchTerms(id,category){
  const words=Object.entries(topicTags).filter(([,ids])=>ids.includes(id)).map(([word])=>synonyms[word]);
  if(category==='Florales')words.push('blume flower floral fleur blomma blommor flor flores');
  if(category==='Vampir & Goth')words.push('vampir vampire vampyr vampiro gothic gothique gótico');
  return words.join(' ');
}

const CATEGORY_LABELS = { seasonal: 'Halloween', metal: 'Metal', electronic: 'Rave', digital: 'Digital', fantasy: 'Fantasy', chase: 'Verfolgung', nature: 'Natur', floral: 'Florales', botanical: 'Florales', technical: 'Technisch', landscape: 'Landschaften', material: 'Materialien', playful: 'Verspielt', geometric: 'Geometrisch', atmospheric: 'Atmosphäre', abstract: 'Abstrakt', minimal: 'Minimal', space: 'Kosmos', retro: 'Retro' };
export function categoryOf(style) { return categoryLabel(style.category || style.group || 'Weitere'); }
function categoryLabel(category) { return CATEGORY_LABELS[category] || category; }
export function catalogSearchText(style){
  return [style.id, style.label, t(style.label), style.mood, categoryOf(style), t(categoryOf(style)),searchTerms(style.id,categoryOf(style)), ...(style.tags || [])].join(' ');
}

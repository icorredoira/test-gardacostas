// Temas: [id, título, ámbito] ámbito: c=común, u=UE (agentes), f=solo FOL, e=específica agentes
const T=[
["g1","Constitución","c"],["g2","Estatuto de Galicia","c"],["g3","Ley 39/2015, procedimiento","c"],["g4","Empleo público de Galicia","c"],["g5","Protección de datos","c"],["g6","Igualdad en Galicia","c"],["g7","Discapacidad","c"],["g8","Transparencia","c"],["g9","Prevención de riesgos","c"],
["u1","Derecho derivado de la UE","u"],["u2","Fuentes del derecho europeo","u"],["u3","Instituciones de la UE","u"],["u4","Competencias de la UE","u"],
["f1","Administración digital de Galicia","f"],["f2","Ley 40/2015","f"],["f3","Ley 16/2010","f"],["f4","Violencia de género","f"]];
["Consellería do Mar","Servizo de Gardacostas","Desembarco y primera venta","Tallas mínimas","Planes de explotación","Permisos de explotación","Acuicultura","Cofradías y OPP","Anzuelo, enmalle y cerco","Arrastre","Nasas y artes de mano","Bivalvos, equinodermos y crustáceos","Pesca recreativa","Infracciones y sanciones","Control pesquero","Buques y potencia","Despacho de buques","Puertos","Espacios marítimos","Salvamento y supervivencia","Abanderamiento y registros","Diario de pesca","Lonjas","Caladero Cantábrico-Noroeste","Ley de pesca de Galicia","Ley de pesca del Estado","Medio marino y mareas rojas","Dominio marítimo-terrestre","Trazabilidad","Inspección pesquera","Política pesquera de la UE","Contaminación y Camgal"].forEach((t,i)=>T.push(["e"+(i+1),t,"e"]));

// Preguntas: tema|enunciado|CORRECTA|mal|mal|mal|referencia
const Q=`
g1|Valores superiores del ordenamiento:|Libertad, justicia, igualdad y pluralismo político|Libertad, igualdad y fraternidad|Justicia, seguridad y jerarquía|Dignidad, paz y solidaridad|CE art. 1.1
g1|La competencia sobre legislación básica de ordenación del sector pesquero es:|Del Estado, sin perjuicio de las competencias autonómicas|Exclusiva de los ayuntamientos|Exclusiva de las diputaciones|Solo de las cofradías|CE art. 149.1.19
g1|El derecho a la igualdad ante la ley está en el artículo:|14|10|23|27|CE art. 14
g2|¿Cómo define a Galicia el Estatuto?|Nacionalidad histórica|Región foral|Comunidad uniprovincial|Territorio histórico foral|EAG art. 1
g2|La pesca en rías y aguas interiores, el marisqueo y la acuicultura son competencia:|Exclusiva de Galicia|Exclusiva del Estado|Municipal|De la UE solo para marisqueo|EAG art. 27.15
g3|Si la norma no fija plazo para resolver, es de:|3 meses|1 mes|6 meses|10 días|Ley 39/2015 art. 21.3
g3|Al contar plazos en días hábiles se excluyen:|Sábados, domingos y festivos|Solo domingos|Solo domingos y festivos|Ningún día|art. 30.2
g3|Plazo para subsanar una solicitud:|10 días|5 días|15 días|1 mes|art. 68.1
g3|Plazo del recurso de alzada contra un acto expreso:|1 mes|2 meses|10 días|3 meses|art. 122.1
g4|¿Cuál es una clase de personal empleado público?|Personal eventual|Personal mercantil|Personal honorario|Personal voluntario|Ley 2/2015
g4|Para acceder al subgrupo C1 se exige:|Título de bachiller o técnico|Título de grado|Título de ESO|Ninguno|TREBEP art. 76
g5|Edad mínima para consentir por sí mismo el tratamiento de datos:|14 años|13 años|16 años|18 años|LO 3/2018 art. 7
g5|¿Quién está sujeto al deber de confidencialidad?|Responsables, encargados y quienes intervengan en el tratamiento|Solo el responsable|Solo el delegado de protección de datos|Nadie si el dato es interno|LO 3/2018 art. 5
g6|Una norma aparentemente neutra que perjudica en particular a un sexo, sin justificación, es:|Discriminación indirecta|Discriminación directa|Acción positiva|Acoso sexual|Concepto general de igualdad
g6|Las medidas temporales para corregir desigualdades de hecho son:|Acciones positivas|Discriminación directa|Sanciones|Exenciones fiscales|Concepto general de igualdad
g7|Se reconoce discapacidad a efectos legales con un grado igual o superior al:|33 %|25 %|50 %|65 %|RDL 1/2013 art. 4
g7|La condición de entornos y servicios para ser usados por todas las personas es:|Accesibilidad universal|Ajuste razonable|Vida independiente|Normalización|RDL 1/2013 art. 2
g8|La Comisión de la Transparencia de Galicia está adscrita al:|Consello Consultivo de Galicia|Valedor do Pobo|Consello de Contas|TSXG|Ley 1/2016 art. 33.1
g8|Publicar información de oficio, sin que nadie la pida, es:|Publicidad activa|Derecho de acceso|Silencio positivo|Notificación|Ley 1/2016
g9|El primer principio de la acción preventiva es:|Evitar los riesgos|Dar equipos de protección|Evaluar lo evitable|Formar al personal|LPRL art. 15
g9|Los equipos de protección individual se usan:|Cuando el riesgo no se puede evitar o limitar de otro modo|Como primera medida siempre|Solo si lo pide el trabajador|Solo en la mar|Concepto, RD 773/1997
g9|Ante un riesgo grave e inminente, la persona trabajadora puede:|Interrumpir la actividad y abandonar el puesto|Seguir hasta acabar el turno|Irse solo con permiso escrito|Sancionar a la empresa|LPRL art. 21
u1|El acto obligatorio en todos sus elementos y directamente aplicable es:|El reglamento|La directiva|La recomendación|El dictamen|TFUE art. 288
u1|La directiva obliga al Estado destinatario en cuanto a:|El resultado a conseguir|La forma y los medios|Todos sus elementos|Nada|TFUE art. 288
u1|¿Cuáles no son vinculantes?|Recomendaciones y dictámenes|Reglamentos y decisiones|Directivas|Decisiones y directivas|TFUE art. 288
u2|El procedimiento legislativo ordinario adopta actos conjuntamente por:|Parlamento Europeo y Consejo|Comisión y Tribunal de Justicia|Consejo Europeo y BCE|Comisión y Consejo Europeo|TFUE art. 289
u2|La incorporación de una directiva al derecho interno se llama:|Transposición|Ratificación|Codificación|Delegación|Concepto
u3|¿Quién tiene con carácter general la iniciativa legislativa?|La Comisión|El Parlamento Europeo|El Consejo Europeo|El Tribunal de Cuentas|TUE art. 17
u3|¿Cuál NO es institución de la UE?|El Comité de las Regiones|El Tribunal de Cuentas|El BCE|El Consejo Europeo|TUE art. 13
u4|La conservación de los recursos biológicos marinos en la política pesquera común es competencia:|Exclusiva de la Unión|Compartida|De apoyo|Exclusiva de los Estados|TFUE art. 3
u4|La delimitación de las competencias de la Unión se rige por el principio de:|Atribución|Jerarquía|Desconcentración|Tutela|TUE art. 5
f1|La Ley 4/2019 de Galicia regula:|La administración digital|El empleo público|La transparencia|Las cajas de ahorro|Ley 4/2019
f2|La competencia de un órgano administrativo es:|Irrenunciable|Libremente renunciable|Negociable|Transferible por contrato|Ley 40/2015 art. 8
f2|¿Cuál es un principio de la potestad sancionadora?|Tipicidad|Oportunidad|Retroactividad desfavorable|Libertad de forma|Ley 40/2015 arts. 25-31
f3|En la Xunta, son órganos superiores de una consellería:|La persona titular de la consellería|Las jefaturas de sección|Las subdirecciones generales|Los servicios|Ley 16/2010
f4|La LO 1/2004 actúa contra la violencia ejercida sobre las mujeres por:|Cónyuges o parejas, actuales o pasadas, aun sin convivencia|Cualquier persona desconocida|Solo cónyuges actuales|Solo parejas convivientes|LO 1/2004 art. 1
e1|La consellería con competencia en pesca, marisqueo y acuicultura es:|La del Mar|La de Medio Ambiente|La de Sanidad|La de Economía|Organización de la Xunta
e2|El Servizo de Gardacostas se creó por:|Ley 2/2004|Ley 11/2008|Ley 2/2015|Ley 5/2023|DOG 23/4/2004
e2|En el desempeño de sus funciones, sus miembros son:|Agentes de la autoridad|Personal militar|Vigilantes privados|Policía judicial militar|Ley 2/2004 art. 2
e3|La primera venta de productos pesqueros frescos se hace, con carácter general, en:|Lonjas y centros autorizados|Cualquier comercio minorista|El propio barco|Restaurantes|Normativa de primera venta
e3|El documento que recoge la primera venta es:|La nota de venta|El rol|El certificado de navegabilidad|La patente|Reg. (CE) 1224/2009
e4|Peso mínimo del pulpo en Galicia:|1 kg|500 g|750 g|2 kg|Normativa de tallas
e4|La talla de un pez se mide, en general:|Desde la punta del morro hasta el extremo de la aleta caudal|Del ojo a la cola|Sin contar la cabeza|Por su altura máxima|Reg. (UE) 2019/1241
e4|Talla mínima de la merluza en el Atlántico:|27 cm|20 cm|35 cm|40 cm|Reg. (UE) 2019/1241
e5|El instrumento que ordena la actividad marisquera de una entidad es:|El plan de explotación|El rol de despacho|La nota de venta|El plan de emergencia|Ley 11/2008
e6|Para ejercer el marisqueo o la pesca profesional con un buque en Galicia se necesita:|Permiso de explotación|Solo DNI|Licencia deportiva|Autorización municipal|Ley 11/2008
e7|El cultivo de mejillón en Galicia se hace sobre todo en:|Bateas|Jaulas en tierra|Estanques de agua dulce|Nasas|Acuicultura
e7|La fase de engorde de rodaballo suele hacerse en:|Instalaciones en tierra con agua de mar bombeada|Bateas de cuerdas|Ríos|Rastros|Acuicultura
e8|Las cofradías de pescadores son:|Corporaciones de derecho público|Sociedades anónimas|Sindicatos|Fundaciones privadas|Normativa de cofradías
e8|El máximo cargo representativo de una cofradía es:|El patrón mayor|El alcalde de mar estatal|El director de lonja|El capitán marítimo|Normativa de cofradías
e9|El palangre es un arte de:|Anzuelo|Enmalle|Cerco|Arrastre|Artes de pesca
e9|El trasmallo se caracteriza por tener:|Tres paños de red superpuestos|Un solo anzuelo|Puertas|Un saco remolcado|Artes de pesca
e9|La jareta, que cierra la red por debajo, es propia del:|Cerco|Palangre|Rastro|Trasmallo|Artes de pesca
e10|En el arrastre de fondo, la abertura horizontal de la red la dan:|Las puertas|Los plomos|La jareta|Los anzuelos|Artes de pesca
e10|La parte final de la red de arrastre donde se acumula la captura es:|El copo|La relinga|La tralla|El calamento|Artes de pesca
e11|La nasa es un arte:|De trampa|De arrastre|De cerco|De anzuelo|Artes de pesca
e12|Para extraer bivalvos enterrados desde embarcación se usa:|El rastro|El palangre|El cerco|La deriva|Artes de marisqueo
e13|Las capturas de la pesca recreativa:|No se pueden vender|Se venden en lonja|Se venden a restaurantes|Se venden con factura|Ley 11/2008
e14|La ley gallega clasifica las infracciones pesqueras en:|Leves, graves y muy graves|Simples y agravadas|Faltas y delitos|Primera y segunda clase|Ley 11/2008
e14|La responsabilidad sancionadora exige que la conducta esté:|Tipificada como infracción|Recogida en una circular interna|Denunciada por un particular|Publicada en prensa|Principio de tipicidad
e15|El reglamento europeo de control de la política pesquera es el:|1224/2009|1005/2008|1379/2013|2019/1241|Reg. (CE) 1224/2009
e15|El sistema de localización de buques vía satélite se conoce como:|SLB / VMS («caja azul»)|EPIRB|NAVTEX|GMDSS|Control pesquero
e16|La potencia de los motores se expresa oficialmente en:|Kilovatios (kW)|Toneladas (GT)|Nudos|Newtons|Censo de flota
e17|El despacho de un buque lo autoriza:|La Capitanía Marítima|La cofradía|La lonja|El ayuntamiento|Despacho de buques
e18|La entidad que gestiona los puertos de competencia autonómica es:|Portos de Galicia|Puertos del Estado|Salvamento Marítimo|El ISM|Ley de puertos de Galicia
e19|Anchura máxima del mar territorial:|12 millas náuticas|24 millas|200 millas|6 millas|CNUDM art. 3
e19|La zona económica exclusiva llega hasta:|200 millas náuticas|12 millas|24 millas|350 millas|CNUDM art. 57
e19|Las aguas situadas hacia tierra de las líneas de base son:|Aguas interiores|Mar territorial|Zona contigua|Alta mar|CNUDM art. 8
e20|El canal VHF de socorro, urgencia y llamada en fonía es el:|16|6|9|72|GMDSS
e20|La señal radiotelefónica de socorro es:|MAYDAY|PAN PAN|SÉCURITÉ|OVER|Reglamento de radiocomunicaciones
e20|Al abandonar el buque, la radiobaliza (EPIRB) sirve para:|Dar la alerta y la posición|Achicar agua|Hablar con tierra|Inflar la balsa|GMDSS
e21|La inscripción que permite a un buque enarbolar pabellón español es:|El abanderamiento, matrícula y registro|La nota de venta|El permiso de explotación|El rol de tripulantes|Normativa de abanderamiento
e22|El diario de pesca electrónico es obligatorio en la UE, como regla, desde una eslora de:|12 metros|6 metros|24 metros|40 metros|Reg. (CE) 1224/2009 art. 15
e23|La función principal de una lonja es:|La primera venta de los productos pesqueros|Despachar buques|Expedir títulos|Vigilar la costa|Lonjas
e24|Las aguas de Galicia corresponden a las divisiones CIEM:|8c y 9a|4a y 4b|7a y 7b|10 y 12|CIEM
e25|La ley de pesca de Galicia es la:|11/2008|2/2004|5/2023|3/2001|Ley 11/2008
e26|La ley estatal de pesca sostenible e investigación pesquera es la:|5/2023|3/2001|11/2008|22/1988|Ley 5/2023
e27|El organismo gallego que controla las biotoxinas y la calidad del medio marino es:|INTECMAR|INEGA|IGAPE|IGVS|Control de mareas rojas
e27|Las mareas rojas tóxicas se deben sobre todo a:|Proliferaciones de microalgas|Vertidos de hidrocarburos|Falta de sal|Medusas|Oceanografía
e28|La ley que regula el dominio público marítimo-terrestre es la de:|Costas (22/1988)|Puertos de Galicia|Pesca de Galicia|Aguas|Ley 22/1988
e28|¿Forman parte del dominio público marítimo-terrestre las playas?|Sí|No, son privadas|Solo las urbanas|Solo en verano|Ley de Costas art. 3
e29|¿Qué dato debe figurar en la etiqueta de un pescado fresco al consumidor?|Nombre comercial y científico|Nombre del patrón|Precio en lonja|Matrícula del camión|Reg. (UE) 1379/2013 art. 35
e30|El documento en que la inspección hace constar los hechos es:|El acta|La nota de venta|El rol|El diario de pesca|Inspección
e30|Los hechos constatados por funcionarios con condición de autoridad:|Hacen prueba salvo que se acredite lo contrario|No tienen valor|Son prueba irrefutable|Solo valen con dos testigos|Ley 39/2015 art. 77.5
e31|El reglamento base de la política pesquera común es el:|1380/2013|1224/2009|1005/2008|852/2004|Reg. (UE) 1380/2013
e31|La pesca INDNR es la pesca:|Ilegal, no declarada y no reglamentada|Industrial de nueva regulación|Interior no deportiva|Internacional con red|Reg. (CE) 1005/2008
e31|Galicia está en la zona FAO:|27, Atlántico nordeste|34, Atlántico centro-este|37, Mediterráneo|21, Atlántico noroeste|FAO
e32|El convenio internacional contra la contaminación por los buques es:|MARPOL|SOLAS|STCW|SAR|Convenio MARPOL
e32|El plan CAMGAL trata sobre:|La contingencia por contaminación marina accidental en Galicia|Las cuotas de pesca|Las tallas mínimas|La formación náutica|Plan CAMGAL
`.trim().split("\n").map((l,i)=>{const p=l.split("|");return{id:p[0]+"-"+p[1].slice(0,30),t:p[0],q:p[1],o:p.slice(2,6),r:p[6]}});

// Casos: [título, situación, [preguntas en el mismo formato sin tema]]
const C=[
["Pulpo en el muelle","En una inspección al desembarco encuentras pulpos de 700 g en las cajas de un buque.",["¿Qué ocurre con esos ejemplares?|No alcanzan el peso mínimo de 1 kg|Son legales si se venden en el día|Son legales si son menos de diez|Solo importa la longitud|Tallas mínimas","¿Qué haces primero?|Identificar, pesar y hacer constar los hechos en acta|Dejarlo en un aviso verbal|Comprarlos como muestra|Esperar a que se vendan|Inspección"]],
["Venta desde el coche","Un pescador con licencia recreativa ofrece lubinas a un restaurante.",["La venta es:|Prohibida: la pesca recreativa no se comercializa|Legal con factura|Legal por debajo de 10 kg|Legal si es local|Ley 11/2008","Para el restaurante, la partida:|Carece de trazabilidad legal|Vale con anotar el nombre del pescador|Vale si está fresca|No requiere ningún documento|Trazabilidad"]],
["Socorro por VHF","Un pesquero con vía de agua pide ayuda cerca de la costa.",["Ante peligro grave e inminente, la llamada empieza por:|MAYDAY|PAN PAN|SÉCURITÉ|ROGER|Radiocomunicaciones","Canal de voz que debe usarse:|VHF 16|VHF 72|VHF 9|VHF 6|GMDSS"]],
["Mancha en la ría","Durante una patrulla observas una mancha de hidrocarburo junto a un polígono de bateas.",["El plan autonómico de referencia es:|CAMGAL|Un plan de explotación|El plan de pesca de cerco|El plan de estudios náutico|Contaminación","La actuación inicial correcta es:|Comunicarlo al centro de coordinación y registrar posición y extensión|Esperar a que se disperse|Avisar solo a la prensa|Echar detergente sin autorización|Protocolo general"]],
["Sin diario","Un buque de 15 m desembarca sin haber transmitido datos en el diario electrónico.",["¿Estaba obligado a llevarlo?|Sí, por superar los 12 m de eslora|No, solo desde 24 m|No, solo en alta mar|Solo si lleva arrastre|Reg. (CE) 1224/2009","Tu actuación:|Hacer constar en acta el posible incumplimiento|Rellenar el diario por el patrón|Ignorarlo si las capturas son pocas|Imponer tú la multa en el muelle|Procedimiento sancionador"]]];

// Especies: nombre|científico|grupo|clave para reconocerla
const ALT={"Venerupis aurea": "pirulo, ameixa bicuda", "Merluccius merluccius": "pescada", "Micromesistius poutassou": "lirio", "Pollachius pollachius": "abadexo", "Pollachius virens": "fogonero, fogoneiro", "Sardina pilchardus": "sardiña, parrocha (pequeña)", "Engraulis encrasicolus": "anchoa, bocarte", "Scomber scombrus": "xarda", "Scomber colias": "xarda pintada, caballa del sur", "Trachurus trachurus": "xurelo, chicharro", "Dicentrarchus labrax": "róbalo, robaliza", "Sparus aurata": "dourada", "Pagellus bogaraveo": "ollomol", "Conger conger": "congro", "Lophius piscatorius": "peixe sapo", "Lophius budegassa": "peixe sapo", "Lepidorhombus boscii": "rapante", "Solea solea": "linguado", "Scophthalmus rhombus": "coruxo", "Labrus bergylta": "pinto", "Thunnus thynnus": "atún vermello", "Scyliorhinus canicula": "melgacho", "Raja clavata": "raia", "Sepia officinalis": "jibia, xiba", "Loligo vulgaris": "chipirón, lura", "Mytilus galloprovincialis": "mexillón", "Ruditapes decussatus": "ameixa fina", "Venerupis corrugata": "chocha, ameixa babosa", "Ruditapes philippinarum": "ameixa xaponesa", "Maja brachydactyla": "centola", "Cancer pagurus": "boi", "Homarus gammarus": "lumbrigante", "Palinurus elephas": "lagosta", "Paracentrotus lividus": "ourizo", "Pagrus pagrus": "prago", "Pagellus acarne": "pancho bicudo", "Spondyliosoma cantharus": "choupa", "Trisopterus minutus": "fodón", "Phycis spp.": "bertorella", "Zeus faber": "sanmartiño", "Platichthys flesus": "solla (en gallego; no confundir con la solla)", "Trigla spp.": "escacho", "Scorpaena spp.": "escarapote", "Squalus acanthias": "melga", "Donax spp.": "cadelucha", "Littorina littorea": "caramuxo", "Haliotis tuberculata": "orella de mar", "Ciliata mustela": "madreanguila, madrela", "Belone belone": "agulla", "Atherina presbyter": "piarda", "Chelon labrosus": "muxe, múgil", "Coris julis": "doncela", "Anguilla anguilla": "anguía; angula (cría)", "Brama brama": "palometa, castañeta", "Spisula solida": "clica", "Venerupis rhomboides": "almeja rubia"};
const S=`
Merluza|Merluccius merluccius|Peces|Cuerpo alargado, interior de la boca oscuro, dos aletas dorsales
Bacaladilla|Micromesistius poutassou|Peces|Pequeña, tres dorsales muy separadas
Faneca|Trisopterus luscus|Peces|Cuerpo alto, bandas y mancha oscura en la base pectoral
Abadejo|Pollachius pollachius|Peces|Mandíbula inferior saliente, línea lateral curvada
Carbonero|Pollachius virens|Peces|Línea lateral clara y casi recta
Sardina|Sardina pilchardus|Peces|Opérculo con estrías, fila de manchas
Boquerón|Engraulis encrasicolus|Peces|Boca muy grande que pasa del ojo
Caballa|Scomber scombrus|Peces|Bandas onduladas en el dorso, vientre sin manchas
Estornino|Scomber colias|Peces|Ojo grande, vientre con motas
Jurel|Trachurus trachurus|Peces|Fila de escudetes en la línea lateral
Lubina|Dicentrarchus labrax|Peces|Plateada, dos dorsales, mancha en el opérculo
Dorada|Sparus aurata|Peces|Banda dorada entre los ojos
Besugo|Pagellus bogaraveo|Peces|Ojo grande y mancha negra tras la cabeza
Sargo|Diplodus sargus|Peces|Bandas verticales y mancha en la cola
Salmonete de roca|Mullus surmuletus|Peces|Dos barbillones, primera dorsal con bandas
Congrio|Conger conger|Peces|Serpentiforme, sin escamas
Rape blanco|Lophius piscatorius|Peces|Cabeza enorme y aplanada; peritoneo claro
Rape negro|Lophius budegassa|Peces|Como el blanco, con peritoneo oscuro
Gallo|Lepidorhombus boscii|Peces|Plano, ojos a la izquierda, manchas negras en aletas
Lenguado|Solea solea|Peces|Ovalado, ojos a la derecha
Rodaballo|Scophthalmus maximus|Peces|Romboidal, con tubérculos óseos
Rémol|Scophthalmus rhombus|Peces|Ovalado y liso, sin tubérculos
Maragota|Labrus bergylta|Peces|Labios gruesos, escamas grandes
Bonito del norte|Thunnus alalunga|Peces|Aleta pectoral muy larga
Atún rojo|Thunnus thynnus|Peces|Gran tamaño, pectoral corta
Pez espada|Xiphias gladius|Peces|Prolongación plana en forma de espada
Raya de clavos|Raja clavata|Peces|Espinas con base ancha en el dorso
Pintarroja|Scyliorhinus canicula|Peces|Pequeño tiburón con muchas motas
Pulpo|Octopus vulgaris|Cefalópodos|Dos filas de ventosas por brazo
Pulpo blanco|Eledone cirrhosa|Cefalópodos|Una sola fila de ventosas
Choco|Sepia officinalis|Cefalópodos|Cuerpo ancho con jibión calcáreo
Calamar|Loligo vulgaris|Cefalópodos|Aletas en rombo que pasan la mitad del manto
Pota|Illex coindetii|Cefalópodos|Aletas cortas, al final del manto
Mejillón|Mytilus galloprovincialis|Bivalvos|Concha negra azulada, triangular
Ostra plana|Ostrea edulis|Bivalvos|Concha redondeada y escamosa
Almeja fina|Ruditapes decussatus|Bivalvos|Retícula marcada; sifones separados
Almeja babosa|Venerupis corrugata|Bivalvos|Concha fina de estrías concéntricas
Almeja japonesa|Ruditapes philippinarum|Bivalvos|Sifones unidos en parte, colores variados
Berberecho|Cerastoderma edule|Bivalvos|Costillas radiales marcadas
Navaja|Ensis magnus|Bivalvos|Concha alargada, algo curva
Muergo|Ensis siliqua|Bivalvos|Concha alargada y recta
Vieira|Pecten maximus|Bivalvos|Grande, una valva plana y otra cóncava
Zamburiña|Mimachlamys varia|Bivalvos|Pequeña, orejuelas muy desiguales
Volandeira|Aequipecten opercularis|Bivalvos|Dos valvas convexas, orejuelas parecidas
Percebe|Pollicipes pollicipes|Crustáceos|Pedúnculo y uña de placas
Centolla|Maja brachydactyla|Crustáceos|Caparazón espinoso y patas largas
Buey de mar|Cancer pagurus|Crustáceos|Caparazón liso con borde de empanada
Nécora|Necora puber|Crustáceos|Aterciopelada, ojos rojos, quintas patas en paleta
Bogavante|Homarus gammarus|Crustáceos|Dos grandes pinzas desiguales
Langosta|Palinurus elephas|Crustáceos|Sin grandes pinzas, antenas muy largas
Cigala|Nephrops norvegicus|Crustáceos|Anaranjada, pinzas largas y finas
Camarón|Palaemon serratus|Crustáceos|Rostro largo, curvado y dentado
Platija|Platichthys flesus|Peces|Pez plano pardo verdoso, manchas anaranjadas apagadas
Solla|Pleuronectes platessa|Peces|Pez plano con manchas naranjas bien marcadas
Acedía|Dicologlossa cuneata|Peces|Parecida al lenguado, pequeña y alargada, color claro
Rubios|Trigla spp.|Peces|Cabeza grande y ósea, radios libres bajo la aleta pectoral
Cabracho|Scorpaena spp.|Peces|Rojo, cabeza con espinas y apéndices en la piel
Mielga|Squalus acanthias|Peces|Tiburón pequeño, manchas blancas y espina ante cada dorsal
Longueirón|Solen marginatus|Bivalvos|Concha recta con un surco cerca de un extremo
Chirla|Chamelea gallina|Bivalvos|Pequeña, triangular, costillas concéntricas
Coquina|Donax spp.|Bivalvos|Pequeña, en forma de cuña, lisa y brillante
Pargo|Pagrus pagrus|Peces|Rosado con puntos azules, perfil de la cabeza curvo
Breca|Pagellus erythrinus|Peces|Rosada plateada, hocico puntiagudo
Aligote|Pagellus acarne|Peces|Mancha oscura en la base de la aleta pectoral
Boga|Boops boops|Peces|Cuerpo alargado, ojo grande, líneas doradas longitudinales
Capellán|Trisopterus minutus|Peces|Pequeño, tres dorsales y barbilla en el mentón
Merlán|Merlangius merlangus|Peces|Tres dorsales, mandíbula superior saliente
Maruca|Molva molva|Peces|Muy alargada, barbilla y dos dorsales, la segunda larga
Brótola|Phycis spp.|Peces|Barbilla y aletas pélvicas en forma de largos filamentos
Pez de San Pedro|Zeus faber|Peces|Cuerpo comprimido, mancha redonda en el costado
Lapa|Patella spp.|Gasterópodos|Concha cónica con costillas radiales, pegada a la roca
Oreja de mar|Haliotis tuberculata|Gasterópodos|Concha plana con una fila de orificios
Bígaro|Littorina littorea|Gasterópodos|Caracol pequeño, concha globosa acabada en punta
Santiaguiño|Scyllarus arctus|Crustáceos|Cuerpo aplanado, antenas en forma de placas
Puntilla|Alloteuthis spp.|Cefalópodos|Pequeña, manto alargado acabado en punta
Almejón|Callista chione|Bivalvos|Grande, lisa y brillante, bandas radiales rojizas
Reloj|Dosinia exoleta|Bivalvos|Casi circular, estrías concéntricas finas
Carneiro|Acanthocardia echinata|Bivalvos|Costillas radiales con espinas o tubérculos
Ostra japonesa|Crassostrea gigas|Bivalvos|Concha alargada e irregular, con láminas onduladas
Escupiña grabada|Venus verrucosa|Bivalvos|Gruesa, costillas concéntricas con verrugas
Chopa|Spondyliosoma cantharus|Peces|Cuerpo ovalado, dorsal larga y espinosa, líneas amarillentas
Mero|Epinephelus marginatus|Peces|Robusto, labios gruesos, pardo con manchas claras
Paparda|Scomberesox saurus|Peces|Mandíbulas largas y aletillas tras la dorsal y la anal
Peón|Argentina sphyraena|Peces|Pequeño, alargado, ojo muy grande
Pión|Hyperoplus lanceolatus|Peces|Muy alargado, mandíbula inferior saliente, dorsal larga
Porredana|Symphodus spp.|Peces|Labios carnosos, colores vivos, vive entre algas
Abichón|Atherina presbyter|Peces|Pequeño, ojo grande, banda plateada en el costado
Aguja|Belone belone|Peces|Cuerpo muy largo y fino, pico largo
Aitán|Scyliorhinus stellaris|Peces|Tiburón pequeño con manchas oscuras grandes
Anguila|Anguilla anguilla|Peces|Serpentiforme, aletas dorsal y anal unidas a la cola
Barbada / Madreanguía|Ciliata mustela|Peces|Alargada, varias barbillas en el hocico y el mentón
Cabrilla|Serranus cabrilla|Peces|Bandas verticales oscuras y líneas anaranjadas
Cherna|Polyprion americanus|Peces|Grande, robusta, mandíbula inferior saliente
Espadín|Sprattus sprattus|Peces|Parecido a la sardina, pequeño y plateado
Gallano|Labrus mixtus|Peces|Alargado; la hembra es anaranjada con manchas negras en el dorso
Gallineta|Helicolenus dactylopterus|Peces|Rojiza con bandas, ojo grande, cabeza espinosa
Japuta|Brama brama|Peces|Cuerpo alto y comprimido, cola muy ahorquillada
Julia|Coris julis|Peces|Pequeña, muy alargada, banda lateral clara y colores vivos
Lisa|Chelon labrosus|Peces|Cuerpo cilíndrico, labio superior grueso, líneas longitudinales
Locha|Gaidropsarus spp.|Peces|Alargada, tres barbillas
Almeja blanca|Spisula solida|Bivalvos|Triangular, gruesa, clara, con anillos concéntricos
Almeja roja|Venerupis rhomboides|Bivalvos|Ovalada, lisa, tonos rojizos
Almendra de mar|Glycymeris glycymeris|Bivalvos|Casi circular, borde interior dentado
Berberecho dentado|Laevicardium crassum|Bivalvos|Grande, costillas radiales muy suaves
Corruco|Acanthocardia tuberculata|Bivalvos|Costillas marcadas con bandas pardas
Cangrejo rey|Chaceon affinis|Crustáceos|Grande, anaranjado, patas largas, aguas profundas
Cangrejo de arrugas|Liocarcinus corrugatus|Crustáceos|Caparazón rugoso, con pelos
Salema|Sarpa salpa|Peces|Líneas longitudinales doradas
Pez palo|Molva dypterygia|Peces|Muy alargado, ojo grande, mandíbula inferior saliente
Almeja dorada|Venerupis aurea|Bivalvos|Algo triangular, estrías concéntricas y radiales muy finas
Arola|Lutraria lutraria|Bivalvos|Grande, ovalada y alargada, con las valvas abiertas en un extremo
Erizo europeo|Echinus esculentus|Equinodermos|Grande y globoso, rojizo o rosado, púas cortas
Choquito|Sepia elegans|Cefalópodos|Pequeño, cuerpo estrecho y alargado, pardo rojizo
Erizo de mar|Paracentrotus lividus|Equinodermos|Espinas cortas, verdoso a violáceo
`.trim().split("\n").map(l=>{const p=l.split("|");return{n:p[0],s:p[1],g:p[2],k:p[3],a:ALT[p[1]]||""}});
// Ampliación del banco. #tema y después: enunciado|CORRECTA|mal|mal|mal|referencia
(`
#g1
España se constituye en:|Un Estado social y democrático de Derecho|Un Estado federal|Una república parlamentaria|Un Estado confesional|CE art. 1.1
La forma política del Estado español es:|La monarquía parlamentaria|La monarquía absoluta|La república|La monarquía federal|art. 1.3
La soberanía nacional reside en:|El pueblo español|El Rey|Las Cortes|El Gobierno|art. 1.2
La detención preventiva no puede superar:|72 horas|24 horas|48 horas|5 días|art. 17.2
El Título VIII trata de:|La organización territorial del Estado|La Corona|Las Cortes|El Tribunal Constitucional|CE título VIII
El Estado se organiza territorialmente en:|Municipios, provincias y comunidades autónomas|Regiones y cantones|Provincias y comarcas solo|Comunidades y parroquias|art. 137
El alto comisionado de las Cortes para defender los derechos del Título I es:|El Defensor del Pueblo|El Fiscal General|El Tribunal de Cuentas|El Consejo de Estado|art. 54
La dignidad de la persona es fundamento del orden político según el artículo:|10.1|1.1|14|53|art. 10.1
#g2
El gallego es, según el Estatuto:|La lengua propia de Galicia|La única lengua oficial|Una modalidad protegida|Lengua cooficial solo en la Administración|EAG art. 5
El territorio de Galicia comprende:|Las provincias de A Coruña, Lugo, Ourense y Pontevedra|Tres provincias y una comarca|Solo municipios costeros|Las provincias y El Bierzo|art. 2
El Parlamento de Galicia se elige por un plazo de:|4 años|5 años|6 años|2 años|art. 11
El número de diputados del Parlamento de Galicia está entre:|60 y 80|40 y 50|90 y 110|100 y 135|art. 11
El presidente de la Xunta es elegido por:|El Parlamento de Galicia de entre sus miembros|El voto directo|El Gobierno central|Las diputaciones|art. 15
El presidente de la Xunta es nombrado por:|El Rey|El presidente del Gobierno|El Senado|El TSXG|art. 15
El Parlamento de Galicia ejerce:|La potestad legislativa|La potestad judicial|La jefatura del Estado|El mando militar|art. 10
La competencia del art. 27 del Estatuto es:|Exclusiva|Delegada|Municipal|Compartida con la UE|art. 27
#g3
El acto dictado prescindiendo total y absolutamente del procedimiento es:|Nulo de pleno derecho|Anulable|Válido|Una irregularidad no invalidante|Ley 39/2015 art. 47
Una infracción del ordenamiento que no sea causa de nulidad hace el acto:|Anulable|Nulo|Inexistente|Firme|art. 48
La notificación debe cursarse desde que se dicta el acto en:|10 días|5 días|1 mes|20 días|art. 40.2
Una notificación electrónica se entiende rechazada si no se accede en:|10 días naturales|5 días hábiles|1 mes|15 días naturales|art. 43.2
¿Quién está obligado a relacionarse electrónicamente?|Las personas jurídicas|Cualquier persona física|Los menores|Nadie|art. 14.2
Los procedimientos pueden iniciarse:|De oficio o a solicitud del interesado|Solo de oficio|Solo a solicitud|Solo por denuncia|art. 54
La tramitación simplificada debe resolverse, como regla, en:|30 días|10 días|3 meses|6 meses|art. 96.6
Plazo máximo para resolver un recurso de reposición:|1 mes|3 meses|6 meses|10 días|art. 124.2
Plazo máximo para resolver un recurso de alzada:|3 meses|1 mes|6 meses|15 días|art. 122.2
#g4
El acceso al empleo público se rige por los principios de:|Igualdad, mérito y capacidad|Antigüedad y confianza|Libre designación|Sorteo|TREBEP art. 55
Quien desempeña funciones permanentes con nombramiento legal y relación estatutaria es:|Personal funcionario de carrera|Personal eventual|Personal laboral temporal|Un contratista|TREBEP art. 9
El personal eventual realiza funciones de:|Confianza o asesoramiento especial|Inspección|Recaudación|Autoridad pública|TREBEP art. 12
Las faltas disciplinarias muy graves prescriben a los:|3 años|2 años|6 meses|5 años|TREBEP art. 97
Las faltas disciplinarias leves prescriben a los:|6 meses|1 año|2 años|3 meses|TREBEP art. 97
No es causa de pérdida de la condición de funcionario:|Una excedencia voluntaria|La renuncia|La separación del servicio|La jubilación total|TREBEP art. 63
El sistema selectivo que solo valora méritos es:|El concurso|La oposición|El concurso-oposición|La libre designación|TREBEP art. 61
#g5
La autoridad estatal de control en protección de datos es:|La AEPD|El INCIBE|La CNMC|El Defensor del Pueblo|LO 3/2018
Recoger solo los datos necesarios es el principio de:|Minimización|Exactitud|Portabilidad|Integridad|RGPD art. 5
Los datos de salud son:|Categorías especiales de datos|Datos anónimos|Datos públicos|Datos no protegidos|RGPD art. 9
Plazo general para responder a un ejercicio de derechos:|1 mes|10 días|3 meses|6 meses|RGPD art. 12.3
Una brecha de seguridad se notifica a la autoridad, si es posible, en:|72 horas|24 horas|10 días|1 mes|RGPD art. 33
En las autoridades públicas, el delegado de protección de datos es:|Obligatorio|Voluntario|Solo para municipios grandes|Inexistente|RGPD art. 37
La desconexión digital es un derecho reconocido a:|Trabajadores y empleados públicos fuera de su tiempo de trabajo|Solo menores|Solo jubilados|Las empresas|LO 3/2018 art. 88
#g6
Un comportamiento de naturaleza sexual que atenta contra la dignidad es:|Acoso sexual|Acoso por razón de sexo|Discriminación indirecta|Acción positiva|LO 3/2007 art. 7
El trato desfavorable por embarazo o maternidad es:|Discriminación directa por razón de sexo|Discriminación indirecta|Trato justificado|Acción positiva|LO 3/2007 art. 8
La composición equilibrada supone que cada sexo no supere el ni baje del:|60 % y 40 %|70 % y 30 %|55 % y 45 %|80 % y 20 %|LO 3/2007 disp. adic. 1
La norma gallega de 2023 sobre igualdad es la:|Ley 7/2023|Ley 7/2004|Ley 2/2015|Ley 1/2016|Ley 7/2023
Integrar la perspectiva de género en todas las políticas se llama:|Transversalidad|Paridad|Conciliación|Segregación|Concepto
#g7
El diseño de productos y entornos utilizable por todas las personas desde el origen es:|Diseño universal|Ajuste razonable|Adaptación individual|Normalización|RDL 1/2013 art. 2
La adaptación para un caso concreto que no impone carga desproporcionada es:|Un ajuste razonable|El diseño universal|La vida independiente|Una sanción|art. 2
La cuota de reserva en empresas de 50 o más trabajadores es al menos del:|2 %|1 %|5 %|10 %|art. 42
El poder de la persona para decidir sobre su propia existencia es:|Vida independiente|Tutela|Institucionalización|Accesibilidad|art. 2
#g8
Para pedir acceso a información pública, motivar la solicitud es:|No obligatorio|Obligatorio|Obligatorio con abogado|Requisito de admisión|Ley 19/2013 art. 17.3
Plazo general para resolver una solicitud de acceso:|1 mes|10 días|3 meses|6 meses|Ley 19/2013 art. 20
El silencio ante una solicitud de acceso se considera, en la ley estatal:|Desestimatorio|Estimatorio|Suspensivo|Nulo|Ley 19/2013 art. 20.4
La ley gallega de transparencia y buen gobierno es la:|1/2016|2/2015|7/2023|4/2019|Ley 1/2016
Puede limitar el derecho de acceso:|La protección de la seguridad pública|La incomodidad del órgano|La falta de motivo del solicitante|La antigüedad del cargo|Ley 19/2013 art. 14
#g9
La posibilidad de que un trabajador sufra un daño derivado del trabajo es:|Riesgo laboral|Daño derivado|Enfermedad común|Siniestro|LPRL art. 4
El coste de las medidas de seguridad:|No puede recaer sobre los trabajadores|Se reparte a medias|Lo paga el trabajador|Se descuenta del salario|art. 14.5
La vigilancia de la salud es, como regla:|Voluntaria, con excepciones|Siempre obligatoria|Prohibida|Solo al jubilarse|art. 22
La representación de los trabajadores en prevención la ejercen:|Los delegados de prevención|Los inspectores|Los mandos|La mutua|art. 35
El Comité de Seguridad y Salud se constituye a partir de:|50 trabajadores|6 trabajadores|100 trabajadores|250 trabajadores|art. 38
El instrumento inicial para planificar la prevención es:|La evaluación de riesgos|El parte de baja|El convenio|La memoria anual|art. 16
La formación preventiva debe impartirse:|En tiempo de trabajo o con descuento de ese tiempo, sin coste|En vacaciones|A cargo del trabajador|Solo tras un accidente|art. 19
#u1
La decisión que designa destinatarios es obligatoria:|Solo para ellos|Para todos los Estados|Para nadie|Solo para la Comisión|TFUE art. 288
Los actos legislativos se publican en:|El Diario Oficial de la Unión Europea|El BOE solamente|El DOG|La web de cada ministerio|TFUE art. 297
Sin fecha fijada, un reglamento entra en vigor:|A los 20 días de su publicación|El mismo día|A los 3 meses|Al año|TFUE art. 297
El reglamento, para aplicarse en España:|No necesita transposición|Necesita una ley orgánica|Necesita decreto autonómico|Necesita referéndum|TFUE art. 288
Los actos de alcance general que completan elementos no esenciales son:|Actos delegados|Dictámenes|Tratados|Sentencias|TFUE art. 290
#u2
Son derecho originario:|Los Tratados|Las directivas|Las decisiones|Las recomendaciones|Fuentes
La Carta de Derechos Fundamentales tiene:|El mismo valor jurídico que los Tratados|Valor de recomendación|Rango de directiva|Ningún efecto|TUE art. 6
El principio de primacía implica que el derecho de la UE:|Prevalece sobre la norma nacional contraria|Cede ante la ley nacional|Solo orienta|Requiere ratificación anual|Sentencia Costa/ENEL
El efecto directo permite a los particulares:|Invocar normas de la UE ante los jueces nacionales|Aprobar directivas|Vetar reglamentos|Elegir la Comisión|Sentencia Van Gend en Loos
La cuestión prejudicial la plantea:|Un órgano judicial nacional al Tribunal de Justicia|Un particular a la Comisión|El Parlamento al BCE|Un Estado al Consejo|TFUE art. 267
El artículo de la Constitución que permitió la adhesión es el:|93|9|143|155|CE art. 93
#u3
El Parlamento Europeo se elige:|Por sufragio universal directo cada 5 años|Por los gobiernos cada 4 años|Por los parlamentos nacionales|Por sorteo|TUE art. 14
El mandato de la Comisión es de:|5 años|4 años|6 años|2 años y medio|TUE art. 17
El presidente del Consejo Europeo tiene un mandato de:|2 años y medio|5 años|6 meses|4 años|TUE art. 15
La presidencia del Consejo de la UE rota cada:|6 meses|1 año|2 años|5 años|TUE art. 16
El Tribunal de Justicia tiene su sede en:|Luxemburgo|La Haya|Estrasburgo|Bruselas|Instituciones
El BCE tiene su sede en:|Fráncfort|Bruselas|Luxemburgo|París|Instituciones
El control de las cuentas de la Unión corresponde a:|El Tribunal de Cuentas|El BCE|La Comisión|El Defensor del Pueblo Europeo|TFUE art. 287
#u4
La pesca, salvo la conservación de recursos biológicos marinos, es competencia:|Compartida|Exclusiva de la Unión|Exclusiva de los Estados|De mero apoyo|TFUE art. 4
La política comercial común es competencia:|Exclusiva|Compartida|De apoyo|Municipal|TFUE art. 3
El turismo es un ámbito de competencia:|De apoyo, coordinación o complemento|Exclusiva|Compartida|Prohibida|TFUE art. 6
La Unión solo actúa si los Estados no pueden lograr bien el objetivo: es el principio de:|Subsidiariedad|Primacía|Atribución|Cooperación leal|TUE art. 5
Las competencias no atribuidas a la Unión corresponden a:|Los Estados miembros|La Comisión|El Parlamento Europeo|El Tribunal de Justicia|TUE art. 4
La acción de la Unión no debe exceder lo necesario: principio de:|Proporcionalidad|Subsidiariedad|Atribución|Efecto directo|TUE art. 5
#f1
La Ley 4/2019 se aplica principalmente a:|La Administración general y el sector público autonómico de Galicia|Las empresas pesqueras|La Unión Europea|Los juzgados|Ley 4/2019
El acceso electrónico a servicios se canaliza a través de:|La sede electrónica|El tablón en papel|El registro civil|La prensa|Ley 4/2019 y Ley 40/2015
La firma electrónica sirve para:|Acreditar identidad y voluntad del firmante|Sustituir la motivación|Ampliar plazos|Publicar en el DOG|Ley 39/2015 art. 10
#f2
La avocación consiste en que un órgano superior:|Asume el conocimiento de un asunto de un órgano dependiente|Delega la firma|Crea un órgano|Recusa a un funcionario|Ley 40/2015 art. 10
No puede delegarse:|La resolución de recursos por el órgano que dictó el acto recurrido|La firma de un oficio|Un trámite material|La gestión ordinaria|art. 9.2
La delegación de firma:|No altera la competencia|Transfiere la competencia|Crea un nuevo órgano|Requiere ley|art. 12
Tener interés personal en un asunto es causa de:|Abstención|Avocación|Encomienda|Caducidad|art. 23
Las infracciones muy graves prescriben, si la ley no dice otra cosa, a los:|3 años|2 años|6 meses|5 años|art. 30
La responsabilidad patrimonial de la Administración exige daño:|Efectivo, evaluable e individualizado|Hipotético|Moral genérico|Futuro e incierto|art. 32
#f3
La Ley 16/2010 regula:|La organización y funcionamiento de la Administración autonómica gallega|El procedimiento común estatal|La pesca de Galicia|La transparencia|Ley 16/2010
Las direcciones generales son órganos:|De dirección|Superiores|Consultivos|Judiciales|Ley 16/2010
Las consellerías se crean o suprimen por:|Decreto del presidente de la Xunta|Orden de un director general|Acuerdo municipal|Resolución judicial|Ley 1/1983 de la Xunta
#f4
La violencia de género de la LO 1/2004 incluye:|La violencia física y psicológica, con agresiones sexuales, amenazas y coacciones|Solo lesiones físicas|Solo insultos|Solo daños económicos|art. 1.3
El Título I de la LO 1/2004 trata de:|Sensibilización, prevención y detección|Penas|Organización judicial|Presupuestos|LO 1/2004 título I
La publicidad que usa la imagen de la mujer de forma vejatoria es:|Ilícita|Libre|Sujeta solo a horario|Recomendable|art. 10
Las medidas de sensibilización alcanzan a los ámbitos:|Educativo, sanitario y de la publicidad|Solo penal|Solo laboral|Solo militar|título I
#e1
Las competencias autonómicas sobre marisqueo en Galicia las gestiona:|La consellería competente en materia de mar|El ayuntamiento|La Capitanía Marítima|Puertos del Estado|Organización de la Xunta
La estructura orgánica de una consellería se aprueba por:|Decreto de la Xunta|Ley orgánica|Orden ministerial|Bando|Ley 16/2010
El máximo responsable de la Consellería do Mar es:|La persona titular de la consellería|El patrón mayor|El capitán marítimo|El delegado del Gobierno|Organización
#e2
Las escalas del Servizo de Gardacostas incluyen:|Técnica, ejecutiva, operativa y de agentes|Solo de agentes|Militar y civil|Superior y auxiliar|Ley 2/2004 art. 1
La escala operativa tiene las especialidades de:|Patrón y mecánico|Buceador y piloto|Radio y cocina|Inspector y veterinario|Ley 2/2004 art. 6 bis
Entre las funciones del Servizo está:|El salvamento marítimo|El control de aduanas|La extranjería|El tráfico urbano|Ley 2/2004
#e3
Los moluscos bivalvos vivos se transportan acompañados de:|Documento de registro que acredita su origen|Solo un albarán sin origen|El rol del buque|Nada|Reg. (CE) 853/2004
Antes de ir a consumo, un bivalvo de zona B debe:|Depurarse o reinstalarse|Venderse directamente|Congelarse 1 día|Lavarse con agua dulce|Reg. (UE) 2019/627
De una zona A los bivalvos pueden:|Destinarse directamente al consumo humano|Usarse solo como cebo|Destruirse|Exportarse solo en conserva|Clasificación de zonas
Liberar en el medio especies marinas foráneas requiere:|Autorización previa|Nada|Aviso al puerto|Permiso municipal|Ley 11/2008
#e4
Talla mínima de la sardina en el Atlántico:|11 cm|8 cm|15 cm|18 cm|Reg. (UE) 2019/1241
Talla mínima de la caballa en el Atlántico:|20 cm|15 cm|25 cm|30 cm|Reg. (UE) 2019/1241
Talla mínima del jurel en el Atlántico, como regla:|15 cm|11 cm|20 cm|27 cm|Reg. (UE) 2019/1241
Un ejemplar por debajo de talla mínima:|No puede destinarse a consumo humano directo|Se vende más barato|Puede venderse en lonja|Es libre si está muerto|Reg. (UE) 1380/2013 art. 15
La finalidad principal de las tallas mínimas es:|Proteger a los juveniles|Fijar precios|Facilitar el transporte|Medir el motor|Conservación
#e5
Un banco natural es:|Una zona donde un recurso marisquero se cría de forma natural|Un parque de cultivo privado|Una lonja|Un puerto seco|Marisqueo
Un plan experimental se usa para:|Probar un recurso, arte o zona antes de explotarlo de forma regular|Sancionar|Cerrar una lonja|Matricular buques|Ordenación
El plan de explotación suele fijar:|Cupos, días, zonas y puntos de control|El precio del gasóleo|El sueldo de los inspectores|La potencia de los faros|Ordenación
La resiembra consiste en:|Trasladar o sembrar semilla para recuperar el banco|Volver a pesar la captura|Cambiar de puerto|Revisar el permiso|Marisqueo
#e6
La alternancia de artes es:|Usar distintas artes autorizadas en distintos periodos|Usar dos artes prohibidas|Cambiar de tripulación|Cambiar de pabellón|Permex
El puerto base de un buque es:|Aquel desde el que ejerce habitualmente su actividad|El astillero|El puerto más lejano|La capital de provincia|Flota
Un cambio temporal de modalidad requiere:|Autorización administrativa|Solo decisión del patrón|Aviso verbal en lonja|Nada|Ordenación
#e7
La «mejilla» es:|La semilla de mejillón|Una red de arrastre|Una enfermedad|Un tipo de nasa|Acuicultura
El desdoble en mitilicultura sirve para:|Repartir el mejillón en más cuerdas al crecer|Vender la batea|Depurar el agua|Matar depredadores|Acuicultura
Una depuradora de moluscos sirve para:|Eliminar contaminación microbiológica en agua limpia|Engordar peces|Congelar marisco|Fabricar pienso|Establecimientos auxiliares
Para instalar un cultivo en dominio público se necesita:|Título administrativo habilitante|Solo comprar la estructura|Permiso de la cofradía únicamente|Nada|Acuicultura
#e8
El órgano máximo de gobierno de una cofradía es:|La junta general|La lonja|El secretario|La asamblea de compradores|Normativa de cofradías
El órgano de gestión y administración de una cofradía es:|El cabildo|El claustro|El consistorio|El rol|Normativa de cofradías
Las cofradías pueden agruparse en:|Federaciones|Ayuntamientos|Capitanías|Consulados|Normativa de cofradías
Las organizaciones de productores pesqueros tienen como fin:|Ordenar la producción y la comercialización de sus miembros|Inspeccionar buques|Expedir títulos|Gestionar puertos|Reg. (UE) 1379/2013
#e9
Un arte de enmalle captura porque el pez:|Queda atrapado en la malla|Muerde un anzuelo|Entra en una jaula|Es aspirado|Artes
La línea madre y las brazoladas son partes del:|Palangre|Cerco|Arrastre|Rastro|Artes
El cerco se dirige sobre todo a especies:|Pelágicas que forman cardúmenes|Enterradas|Sésiles|De río|Artes
La relinga con flotadores es la:|Superior (de corchos)|Inferior (de plomos)|Lateral|De popa|Armado de redes
Las redes de enmalle a la deriva:|Tienen fuertes restricciones en la UE|Son libres|Solo se usan en tierra|Son obligatorias|Reg. (UE) 2019/1241
#e10
La luz de malla influye en:|La selectividad del arte|La potencia del motor|El arqueo|El calado del puerto|Selectividad
El arrastre en pareja emplea:|Dos buques que remolcan una misma red|Un buque con dos redes de cerco|Dos buzos|Dos nasas|Artes
En el arrastre de Cantábrico-Noroeste, pescar a menos profundidad de la autorizada es:|Una infracción|Libre de noche|Obligatorio|Indiferente|Regulación del caladero
El elemento inferior de la boca que toca el fondo es:|El burlón o relinga de plomos|El copo|La corchera|El calón superior|Armado
#e11
La nasa de pulpo se cala normalmente:|En el fondo, unida a un aparejo con boyas|A la deriva en superficie|Desde helicóptero|En ríos|Artes
El cebo en una nasa sirve para:|Atraer a la presa al interior|Hundir el arte|Señalizar|Cerrar el copo|Artes
La identificación de las artes caladas se hace con:|Boyas o balizas marcadas con los datos del buque|Pintura en el agua|Nada|Banderas nacionales solo|Reg. (UE) 404/2011
#e12
El marisqueo a pie de almeja usa normalmente:|Rastrillos o sachos|Palangre|Cerco|Curricán|Artes de marisqueo
La extracción de erizo y navaja en Galicia se hace a menudo mediante:|Buceo autorizado|Arrastre de fondo|Enmalle|Palangre|Marisqueo
El percebe se extrae con:|Una raspa o ferrada|Una nasa|Un rastro remolcado|Un anzuelo|Marisqueo
Para ejercer como mariscador a pie se necesita:|Permiso de explotación|Licencia de armas|Título de capitán|Nada|Ley 11/2008
#e13
La pesca recreativa en Galicia requiere:|Licencia|Ser cofrade|Buque mercante|Nada|Ordenación
La pesca recreativa tiene como finalidad:|Ocio o deporte, sin ánimo de lucro|La venta|El abastecimiento industrial|La investigación oficial|Ley 11/2008
La pesca recreativa está sujeta a:|Cupos, tallas mínimas y vedas|Ningún límite|Solo horario de lonja|Cuotas de arrastre|Ordenación
#e14
Pescar con explosivos o sustancias tóxicas es:|Una conducta prohibida y sancionable|Legal con licencia|Legal en alta mar|Una falta sin sanción|Ley 11/2008
La prescripción supone:|La pérdida de la potestad por el paso del tiempo|Doblar la multa|Publicar la sanción|Suspender el buque|Ley 40/2015 art. 30
Además de multa, puede imponerse como sanción accesoria:|Decomiso de artes o capturas|Pena de prisión|Pérdida de nacionalidad|Trabajo a bordo|Ley 11/2008
Antes de sancionar es obligatorio:|Tramitar procedimiento con audiencia|Cobrar en el muelle|Publicar en prensa|Avisar a la cofradía|Ley 39/2015
#e15
El sistema de puntos por infracciones graves se aplica a:|Licencias de pesca y capitanes|Lonjas|Compradores minoristas|Puertos|Reg. (CE) 1224/2009 art. 92
El margen de tolerancia general en las estimaciones del diario es del:|10 %|1 %|25 %|50 %|Reg. (CE) 1224/2009 art. 14
El documento que autoriza a un buque a ejercer la pesca comercial en la UE es:|La licencia de pesca|La nota de venta|El certificado sanitario|El manifiesto|Reg. (CE) 1224/2009
La agencia europea que coordina el control pesquero es:|La AECP (EFCA)|Frontex|La EMA|Europol|Control UE
#e16
El arqueo de un buque mide:|Su volumen|Su velocidad|Su peso en anzuelos|La potencia|GT
La eslora es:|La longitud del buque|La anchura|La altura de casco|La profundidad sumergida|Nomenclatura
La manga es:|La anchura del buque|La longitud|El calado|La arboladura|Nomenclatura
La potencia del motor se limita para:|Controlar la capacidad pesquera|Ahorrar pintura|Fijar tripulación mínima solo|Medir tallas|Gestión de flota
#e17
El rol de despacho recoge:|Los datos del buque y su tripulación|Los precios de lonja|Las tallas mínimas|El plan de estudios|Despacho
Antes de salir a la mar, los certificados del buque deben estar:|En vigor y a bordo|En casa del armador|Caducados pero solicitados|En la cofradía|Despacho
El cuaderno de bitácora o diario de navegación registra:|Los acontecimientos de la navegación|Las ventas|Las multas|Los impuestos|Documentación
El documento de la tripulación que acredita embarques es:|La libreta marítima|El pasaporte sanitario animal|El libro de familia|La nota de venta|Personal marítimo
#e18
La utilización de instalaciones portuarias suele conllevar el pago de:|Tasas|Propinas|Cuotas de pesca|Aranceles de aduana|Ley de puertos
La ocupación privativa del dominio portuario exige:|Autorización o concesión|Solo presencia física|Acuerdo verbal|Nada|Ley de puertos
Los puertos de interés general son competencia:|Del Estado|De la Xunta|Del ayuntamiento|De la cofradía|CE art. 149.1.20
#e19
La zona contigua se extiende hasta:|24 millas desde las líneas de base|12 millas|200 millas|3 millas|CNUDM art. 33
Una milla náutica equivale a:|1.852 metros|1.609 metros|1.000 metros|2.000 metros|Unidades
En la ZEE el Estado ribereño tiene:|Derechos de soberanía sobre los recursos|Soberanía plena como en tierra|Ningún derecho|Solo derecho de paso|CNUDM art. 56
En el mar territorial los buques extranjeros gozan de:|Paso inocente|Libertad de pesca|Ningún paso|Inmunidad total|CNUDM art. 17
La plataforma continental se refiere a:|El lecho y subsuelo marinos|La columna de agua|El espacio aéreo|La playa|CNUDM art. 76
#e20
La radiobaliza por satélite transmite en:|406 MHz|27 MHz|88 MHz|2,4 GHz|GMDSS
El respondedor SART facilita la localización mediante:|El radar|El sonar|La radio FM|Señales de humo|GMDSS
La banda de estribor lleva de noche luz:|Verde|Roja|Blanca|Amarilla|Reglamento de abordajes
Un arrastrero faenando exhibe luces todo horizonte:|Verde sobre blanca|Roja sobre blanca|Roja sobre roja|Blanca sobre roja|Abordajes, regla 26
Un pesquero no arrastrero faenando exhibe:|Roja sobre blanca|Verde sobre blanca|Verde sobre verde|Amarilla sola|Abordajes, regla 26
La orden de abandono del buque la da:|El capitán o patrón|Cualquier pasajero|El cocinero|La lonja|Seguridad marítima
El principal riesgo para un náufrago en aguas frías es:|La hipotermia|La insolación|El mareo leve|El ruido|Supervivencia
#e21
El abanderamiento otorga al buque:|La nacionalidad y el derecho a usar el pabellón|Una cuota de pesca ilimitada|La propiedad de un muelle|La exención de control|Normativa marítima
El registro de buques pesqueros sirve para:|Inscribir los buques y sus características|Vender pescado|Titular patrones|Fijar mareas|Censo
El censo de flota pesquera operativa incluye:|Los buques autorizados para faenar por modalidad|Los compradores|Las playas|Los mariscadores jubilados|Censo
Los nombres y matrícula del buque deben:|Ir visibles en el casco|Ocultarse en puerto|Figurar solo en papel|Cambiarse cada marea|Identificación
#e22
La declaración de desembarque indica:|Las cantidades desembarcadas por especie|El sueldo de la tripulación|El consumo de agua|La ruta del camión|Reg. (CE) 1224/2009 art. 23
El transbordo es:|Pasar productos de un buque a otro|Cambiar de patrón|Descargar en camión|Matricular de nuevo|Control
El diario de pesca lo cumplimenta:|El capitán o patrón|El comprador|El inspector|El alcalde|art. 14
En el diario figura:|Las capturas por especie, zona y arte|La nómina|El precio de venta final|El censo municipal|art. 14
#e23
El sistema de venta tradicional en lonja es:|La subasta, habitualmente a la baja|El sorteo|El trueque|El precio fijado por el inspector|Lonjas
En la lonja, antes de la venta el producto debe:|Pesarse y clasificarse|Cocinarse|Envasarse al vacío|Exportarse|Control de primera venta
El comprador en lonja obtiene un documento que sirve para:|Acreditar el origen legal en la cadena|Pescar|Matricular|Bucear|Trazabilidad
#e24
Para faenar en el caladero Cantábrico-Noroeste un buque necesita:|Estar incluido en el censo de la modalidad|Solo combustible|Licencia recreativa|Permiso municipal|Regulación del caladero
Entre las modalidades del caladero están:|Artes menores, cerco, palangre, enmalle y arrastre|Solo almadraba|Solo arrastre de vara|Pesca eléctrica|Regulación del caladero
Las aguas exteriores son las situadas:|Fuera de las líneas de base|Dentro de las rías|En ríos|En los puertos|Delimitación
La competencia sobre pesca en aguas exteriores es:|Del Estado|Exclusiva de la Xunta|Municipal|De las cofradías|CE art. 149.1.19
#e25
La Ley 11/2008 se refiere a:|La pesca de Galicia|El empleo público|La costa|La igualdad|Ley 11/2008
Sus principios incluyen:|El aprovechamiento sostenible de los recursos|La explotación sin límites|La privatización de la ría|La supresión de vedas|Ley 11/2008
La veda es:|El periodo o zona en que se prohíbe la captura|La tasa portuaria|La talla mínima|El precio de salida|Conservación
#e26
La Ley 5/2023 sustituyó principalmente a la:|Ley 3/2001 de Pesca Marítima del Estado|Ley 11/2008 de Galicia|Ley 22/1988 de Costas|Ley 2/2004|Ley 5/2023
La ley estatal de pesca regula sobre todo:|La pesca en aguas exteriores y la ordenación básica|El marisqueo en las rías|Los puertos deportivos|El empleo de la Xunta|Ley 5/2023
La ley estatal de 2023 pone el acento en:|Sostenibilidad e investigación pesquera|Aumento sin límite de capturas|Turismo|Defensa militar|Ley 5/2023
#e27
La toxina PSP produce intoxicación:|Paralizante|Diarreica|Amnésica|Alérgica|Biotoxinas
La toxina DSP produce intoxicación:|Diarreica|Paralizante|Amnésica|Cutánea|Biotoxinas
La toxina ASP (ácido domoico) produce:|Intoxicación amnésica|Parálisis leve solo|Fiebre tifoidea|Anisakiosis|Biotoxinas
Cocer el marisco contaminado con biotoxinas:|No elimina el riesgo|Lo elimina siempre|Basta con 5 minutos|Depende de la sal|Seguridad alimentaria
El afloramiento en las rías gallegas aporta:|Aguas profundas ricas en nutrientes|Agua dulce cálida|Hidrocarburos|Arena desértica|Oceanografía
#e28
La servidumbre de protección mide, como regla:|100 metros|6 metros|500 metros|20 metros|Ley 22/1988 art. 23
La servidumbre de tránsito es, como regla, de:|6 metros|100 metros|50 metros|200 metros|art. 27
La zona de influencia tiene una anchura mínima de:|500 metros|100 metros|6 metros|1 milla|art. 30
El uso común de la playa es:|Libre, público y gratuito|De pago|Exclusivo de propietarios|Prohibido sin licencia|art. 31
#e29
La trazabilidad permite:|Seguir un producto en todas las fases de la cadena|Fijar el precio|Medir la malla|Calcular la potencia|Reg. (CE) 178/2002
En la etiqueta al consumidor debe indicarse si el producto es:|Capturado o de acuicultura|Caro o barato|De primera o segunda marea|De patrón titulado|Reg. (UE) 1379/2013 art. 35
También debe indicarse la:|Zona de captura o país de producción|Matrícula del inspector|Edad del patrón|Hora de la subasta|art. 35
Para pescado capturado se informa además de:|La categoría de arte de pesca|La potencia del motor|El puerto de matrícula del camión|El precio del cebo|art. 35
Cada operador debe poder identificar:|A quién compró y a quién suministró|Solo al consumidor final|Solo al pescador|A nadie|Reg. (CE) 178/2002 art. 18
#e30
Un acta de inspección debe recoger:|Fecha, lugar, intervinientes y hechos observados|Opiniones personales|Solo la sanción|Rumores|Procedimiento
Si el inspeccionado se niega a firmar el acta:|Se hace constar y el acta sigue siendo válida|El acta es nula|Se rompe|No hay inspección|Procedimiento
La luz de malla se mide con:|Un calibrador homologado|La mano|Una regla de costura|A ojo|Reg. (CE) 517/2008
Al tomar muestras es esencial:|Identificarlas, precintarlas y documentarlas|Consumirlas|Mezclarlas|Devolverlas sin anotar|Cadena de custodia
#e31
TAC significa:|Total admisible de capturas|Talla autorizada de captura|Tasa de actividad costera|Tonelaje de arqueo y carga|Reg. (UE) 1380/2013
El reparto de un TAC entre Estados sigue el principio de:|Estabilidad relativa|Sorteo|Orden de llegada|Población|art. 16
La obligación de desembarque exige:|Llevar a puerto las capturas de especies reguladas|Devolver todo al mar|Vender en el mar|Desembarcar solo de día|art. 15
El objetivo de explotación de la PPC es:|El rendimiento máximo sostenible|La máxima captura anual|La eliminación de la flota|El precio mínimo|art. 2
En las 12 millas los Estados pueden:|Reservar el acceso a ciertos buques tradicionales|Prohibir la navegación|Ignorar la PPC|Vender licencias a terceros sin norma|art. 5
La comisión de pesca del Atlántico nordeste es:|NEAFC|NAFO|ICCAT|CGPM|Organizaciones regionales
La organización que gestiona los túnidos atlánticos es:|CICAA (ICCAT)|NAFO|CCRVMA|IWC|Organizaciones regionales
#e32
El anexo I de MARPOL trata de:|Hidrocarburos|Basuras|Aguas sucias|Emisiones al aire|MARPOL
El anexo V de MARPOL trata de:|Basuras|Hidrocarburos|Líquidos nocivos|Emisiones|MARPOL
El anexo IV de MARPOL trata de:|Aguas sucias|Basuras|Bultos peligrosos|Hidrocarburos|MARPOL
Arrojar plásticos al mar desde un buque está:|Prohibido|Permitido a más de 12 millas|Permitido de noche|Permitido si se trituran|MARPOL anexo V
Las barreras de contención sirven para:|Limitar la extensión de una mancha|Disolver el vertido|Medir la marea|Capturar peces|Lucha contra la contaminación
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-"+p[0].slice(0,60),t,q:p[0],o:p.slice(1,5),r:p[5]});return t},"");
// Preguntas comprobadas contra los PDF consolidados del BOE (14/12/2026)
(`
#g1
Según el art. 2, la Constitución reconoce y garantiza:|La autonomía de nacionalidades y regiones y la solidaridad entre ellas|La federación de comunidades|El derecho de secesión|La soberanía de las regiones|CE art. 2
La capital del Estado es:|La villa de Madrid|La ciudad de Toledo|Fijada por ley ordinaria|Rotatoria|CE art. 5
Los partidos políticos expresan:|El pluralismo político|La soberanía militar|La unidad de mercado|La jerarquía normativa|CE art. 6
El art. 9.3 garantiza, entre otros:|La interdicción de la arbitrariedad de los poderes públicos|La retroactividad de las sanciones|La gratuidad de la justicia|La objeción fiscal|CE art. 9.3
La mayoría de edad se fija en:|18 años|16 años|21 años|14 años|CE art. 12
La pena de muerte queda abolida:|Salvo lo que dispongan las leyes penales militares para tiempos de guerra|En todo caso sin excepción|Salvo en delitos de terrorismo|Salvo por ley orgánica en paz|CE art. 15
Entrar en un domicilio sin consentimiento ni resolución judicial solo cabe:|En caso de flagrante delito|Por orden administrativa|Por orden del alcalde|Nunca|CE art. 18.2
El derecho de reunión pacífica y sin armas:|No necesita autorización previa|Necesita autorización previa|Solo se reconoce en locales cerrados|Requiere registro|CE art. 21
En las manifestaciones en lugares de tránsito público se exige:|Comunicación previa a la autoridad|Autorización judicial|Licencia municipal de pago|Nada|CE art. 21.2
Las asociaciones solo pueden ser disueltas por:|Resolución judicial motivada|Decisión del Gobierno|Acuerdo del Defensor del Pueblo|Orden policial|CE art. 22.4
El derecho de sindicarse libremente está en el artículo:|28|7|22|37|CE art. 28
La educación que la Constitución declara obligatoria y gratuita es:|La básica|La infantil|El bachillerato|La universitaria|CE art. 27.4
Las normas sobre derechos fundamentales se interpretan conforme a:|La Declaración Universal de Derechos Humanos y tratados ratificados|Los reglamentos del Gobierno|La costumbre local|El Código Civil|CE art. 10.2
¿Quién designa al Defensor del Pueblo?|Las Cortes Generales|El Rey|El Gobierno|El Tribunal Constitucional|CE art. 54
La suspensión de ciertos derechos es posible al declararse:|El estado de excepción o de sitio|Una huelga general|Unas elecciones|Una moción de censura|CE art. 55.1
La federación de Comunidades Autónomas:|No se admite en ningún caso|Requiere ley orgánica|Requiere referéndum|Es libre|CE art. 145.1
La norma institucional básica de cada Comunidad Autónoma es:|Su Estatuto de autonomía|Su reglamento parlamentario|La ley de presupuestos|La Constitución autonómica|CE art. 147.1
La reforma de un Estatuto requiere en todo caso:|Aprobación por las Cortes Generales mediante ley orgánica|Solo decreto del Gobierno|Aprobación del Senado por mayoría simple|Sentencia del Constitucional|CE art. 147.3
La Administración del Estado en una Comunidad Autónoma la dirige:|Un Delegado nombrado por el Gobierno|El presidente autonómico|El presidente del TSJ|Un senador|CE art. 154
Las medidas del art. 155 requieren aprobación por:|Mayoría absoluta del Senado|Mayoría simple del Congreso|Dos tercios de las Cortes|El Tribunal Constitucional|CE art. 155.1
El control económico y presupuestario de las Comunidades Autónomas corresponde al:|Tribunal de Cuentas|Tribunal Constitucional|Consejo de Estado|Senado|CE art. 153
La provincia es:|Entidad local con personalidad jurídica propia|Un órgano de la Comunidad sin personalidad|Una circunscripción solo judicial|Una mancomunidad voluntaria|CE art. 141.1
Las diferencias entre Estatutos no pueden implicar:|Privilegios económicos o sociales|Competencias distintas|Lenguas propias|Instituciones diferentes|CE art. 138.2
El Fondo de Compensación interterritorial se destina a:|Gastos de inversión|Gastos de personal|Pago de deuda|Pensiones|CE art. 158.2
#g2
Los poderes de la Comunidad Autónoma de Galicia emanan:|De la Constitución, el Estatuto y el pueblo|Solo del Parlamento|Del Gobierno central|De las diputaciones|EAG art. 1.3
Gozan de la condición política de gallegos los españoles que tengan:|Vecindad administrativa en cualquier municipio de Galicia|Nacimiento en Galicia únicamente|Conocimiento del gallego|Diez años de residencia|EAG art. 3
La bandera de Galicia es:|Blanca con una banda diagonal azul|Azul con cruz blanca|Blanca y verde horizontal|Azul con banda amarilla|EAG art. 6
La sede de las instituciones autonómicas se fija por ley aprobada por:|Dos tercios del Parlamento de Galicia|Mayoría simple|Decreto de la Xunta|Las Cortes Generales|EAG art. 8
Los poderes de la Comunidad se ejercen a través de:|El Parlamento, la Xunta y su Presidente|El Parlamento y las diputaciones|La Xunta y los ayuntamientos|El Valedor y el Parlamento|EAG art. 9
El Reglamento del Parlamento de Galicia debe aprobarse por:|Mayoría absoluta|Mayoría simple|Tres quintos|Decreto|EAG art. 12
No tiene iniciativa legislativa en Galicia según el art. 13:|El Valedor do Pobo|Los diputados|El Parlamento|La Xunta|EAG art. 13
Las leyes de Galicia las promulga:|El presidente de la Xunta en nombre del Rey|El Rey directamente|El presidente del Parlamento|El Delegado del Gobierno|EAG art. 13.2
Para la entrada en vigor de una ley gallega rige la publicación en:|El DOG|El BOE|El boletín provincial|El Diario de Sesiones|EAG art. 13.2
En la primera votación de investidura el candidato necesita:|Mayoría absoluta|Mayoría simple|Dos tercios|Tres quintos|EAG art. 15.3
La segunda votación de investidura se celebra:|24 horas después|48 horas después|Una semana después|El mismo día|EAG art. 15.3
La Xunta de Galicia es:|El órgano colegiado de gobierno de Galicia|El poder legislativo|Un órgano judicial|La asamblea de ayuntamientos|EAG art. 16
Los conselleiros son nombrados y cesados por:|El presidente de la Xunta|El Parlamento|El Rey|El Delegado del Gobierno|EAG art. 16.3
La Xunta responde políticamente ante:|El Parlamento de Galicia|El Senado|El TSXG|El Gobierno central|EAG art. 17
La ordenación del sector pesquero es para Galicia competencia de:|Desarrollo legislativo y ejecución|Exclusiva|Solo ejecución|Ninguna|EAG art. 28.5
Los puertos pesqueros figuran en el artículo del Estatuto sobre:|Desarrollo legislativo y ejecución (art. 28)|Competencias exclusivas (art. 27)|Solo ejecución (art. 29)|Competencias del Estado|EAG art. 28.6
El salvamento marítimo es para Galicia competencia de:|Ejecución de la legislación del Estado|Exclusiva|Desarrollo legislativo|Municipal|EAG art. 29.3
A falta de Derecho propio de Galicia se aplica:|El Derecho del Estado, como supletorio|El Derecho europeo solamente|La costumbre|Nada|EAG art. 38.2
La reforma del Estatuto requiere en el Parlamento gallego mayoría de:|Dos tercios|Simple|Absoluta|Tres quintos|EAG art. 56.1
Además, la reforma del Estatuto exige finalmente:|Referéndum positivo de los electores|Dictamen del Consejo de Estado vinculante|Voto de las diputaciones|Sanción del TSXG|EAG art. 56.1
#g3
El objeto de la Ley 39/2015 incluye:|El procedimiento común, también el sancionador y el de responsabilidad|Solo los contratos públicos|El empleo público|La organización del Gobierno|art. 1.1
Trámites adicionales a los de la Ley solo pueden incluirse:|Mediante ley, de manera motivada|Por orden de un director general|Por instrucción interna|Por acuerdo municipal|art. 1.2
La representación se presume para:|Los actos y gestiones de mero trámite|Interponer recursos|Desistir|Renunciar a derechos|art. 5.3
Las personas físicas, como regla:|Pueden elegir si se relacionan o no por medios electrónicos|Están obligadas a la vía electrónica|Solo pueden usar papel|Necesitan abogado|art. 14.1
En los procedimientos a solicitud del interesado, el silencio es como regla:|Estimatorio|Desestimatorio|Nulo|Suspensivo sin efectos|art. 24.1
La ampliación de plazos no puede exceder de:|La mitad del plazo|El doble del plazo|Un mes siempre|Un tercio|art. 32.1
Contra el acuerdo sobre ampliación del plazo máximo para resolver:|No cabe recurso|Cabe alzada|Cabe reposición|Cabe revisión|art. 23.2
Los actos administrativos se presumen:|Válidos y eficaces desde que se dictan, salvo que dispongan otra cosa|Nulos hasta notificarse|Válidos solo si son firmes|Eficaces a los 20 días|art. 39.1
Puede recoger la notificación en el domicilio cualquier persona:|Mayor de 14 años que haga constar su identidad|Mayor de 18 solamente|Que sea familiar directo|Con poder notarial|art. 42.2
Los actos que lesionan derechos susceptibles de amparo son:|Nulos de pleno derecho|Anulables|Meras irregularidades|Válidos|art. 47.1.a
La desviación de poder determina:|La anulabilidad|La nulidad de pleno derecho|La inexistencia|Nada|art. 48.1
El defecto de forma anula el acto cuando:|Impide alcanzar su fin o causa indefensión|Siempre|Lo pide cualquier persona|Hay retraso|art. 48.2
Las medidas provisionales deben respetar, entre otros, el principio de:|Proporcionalidad|Antigüedad|Oralidad|Gratuidad|art. 56.1
El plazo general para cumplimentar trámites es de:|10 días|5 días|15 días|1 mes|art. 73.1
El período de prueba tiene una duración:|Entre 10 y 30 días|Entre 5 y 10 días|De un mes fijo|De hasta 3 meses|art. 77.2
El trámite de audiencia dura:|Entre 10 y 15 días|Entre 5 y 10 días|30 días|Entre 15 y 20 días|art. 82.2
Se realiza el trámite de audiencia:|Justo antes de redactar la propuesta de resolución|Al iniciar el procedimiento|Después de resolver|Tras el recurso|art. 82.1
La caducidad por paralización imputable al interesado se produce a los:|3 meses desde la advertencia|1 mes|6 meses|10 días|art. 95.1
La declaración de lesividad no puede adoptarse pasados:|4 años desde que se dictó el acto|1 año|6 meses|10 años|art. 107.2
Los errores materiales o aritméticos pueden rectificarse:|En cualquier momento|Solo en 1 mes|Solo mediante recurso|En 4 años|art. 109.2
La interposición de un recurso, como regla:|No suspende la ejecución del acto|Suspende siempre|Anula el acto|Suspende un mes|art. 117.1
El recurso de alzada se resuelve por:|El órgano superior jerárquico del que dictó el acto|El mismo órgano|Un juez|El Consejo de Estado|art. 121.1
Ponen fin a la vía administrativa:|Las resoluciones de los recursos de alzada|Todos los actos de trámite|Las propuestas de resolución|Las solicitudes|art. 114.1
El recurso de reposición es:|Potestativo y ante el mismo órgano que dictó el acto|Obligatorio y ante el superior|Judicial|Solo contra actos no firmes de trámite|art. 123.1
El recurso extraordinario de revisión cabe contra:|Actos firmes en vía administrativa|Actos de trámite|Disposiciones generales|Actos no dictados|art. 125.1
No es causa de inadmisión de un recurso:|Calificarlo erróneamente|Carecer de legitimación|Haber pasado el plazo|Acto no susceptible de recurso|arts. 115.2 y 116
#g4
La Ley 2/2015 regula:|La función pública gallega y el personal al servicio de sus administraciones|Solo el personal docente|El procedimiento común|La contratación pública|Ley 2/2015 art. 1
No es una clase de empleado público en la Ley 2/2015:|Personal becario|Funcionario interino|Personal laboral|Personal eventual|art. 20.2
El funcionario interino se nombra por razones de:|Necesidad y urgencia expresamente justificadas|Confianza política|Antigüedad|Libre designación|art. 23.1
Las funciones que implican ejercicio de potestades públicas corresponden:|Exclusivamente al personal funcionario|Al personal laboral|Al personal eventual|A empresas contratadas|art. 22.1
La condición de personal laboral se adquiere por:|La firma del contrato de trabajo|La toma de posesión|El juramento|La publicación en el BOE|art. 63
Los cuerpos y escalas de funcionarios se crean, modifican y suprimen por:|Ley|Orden|Decreto|Resolución|art. 40.2
La oferta de empleo público debe ejecutarse en un plazo improrrogable de:|3 años|1 año|2 años|5 años|art. 48
El sistema ordinario de selección de funcionarios de carrera es:|Oposición o concurso-oposición|Concurso|Libre designación|Entrevista|art. 57.1
El concurso como sistema selectivo de funcionarios solo cabe:|Excepcionalmente y por norma con rango de ley|Siempre que se quiera|Por orden de la consellería|Nunca|art. 57.1
Es causa de pérdida de la condición de funcionario:|La jubilación total|La comisión de servicios|El permiso por asuntos propios|La adscripción provisional|art. 64
La carrera horizontal consiste en:|Ascender de grado y categoría sin cambiar de puesto|Cambiar de cuerpo|Ascender de puesto en la estructura|Pasar a otra Administración|art. 75
El puesto obtenido por libre designación permite:|Remover discrecionalmente al funcionario|No cesarlo nunca|Cesarlo solo con expediente|Cesarlo solo por jubilación|art. 95.1
La comisión de servicios voluntaria es una forma de provisión:|Excepcional y temporal|Definitiva|Disciplinaria|Obligatoria|art. 96.1
La permuta de puestos se da entre:|Personal funcionario de carrera|Personal eventual|Opositores|Personal jubilado|art. 99
Los permisos por asuntos particulares:|No necesitan justificación y dependen de las necesidades del servicio|Requieren certificado|Son ilimitados|No existen|art. 118
La falta injustificada de asistencia de un día es:|Falta leve|Falta grave|Falta muy grave|No es falta|art. 187
El abuso de autoridad en el desempeño de funciones es:|Falta grave|Falta leve|Infracción penal siempre|Falta muy grave|art. 186
El incumplimiento del respeto a la Constitución y al Estatuto en la función pública es:|Falta muy grave|Falta grave|Falta leve|Mera incorrección|art. 185
La separación del servicio puede imponerse por faltas:|Muy graves|Graves|Leves|De cualquier tipo|art. 188
La suspensión firme de funciones por falta grave va de:|15 días a 3 años|1 a 15 días|3 a 6 años|1 mes a 1 año|art. 189
El apercibimiento es una sanción propia de faltas:|Leves|Graves|Muy graves|Penales|art. 190
Las faltas disciplinarias graves prescriben, en Galicia, a los:|2 años|6 meses|3 años|4 años|art. 198
#g5
La LO 3/2018 adapta el ordenamiento español al:|Reglamento (UE) 2016/679|Reglamento (CE) 1224/2009|Tratado de Lisboa|Reglamento (UE) 2019/1241|LO 3/2018 art. 1
El derecho a la protección de datos está amparado por el artículo de la Constitución:|18.4|20.1|23.2|105|art. 1.a
El tratamiento de datos de menores de 14 años basado en consentimiento exige:|El del titular de la patria potestad o tutela|Solo el del menor|El de un juez|No es posible nunca|art. 7.2
El consentimiento es una manifestación de voluntad:|Libre, específica, informada e inequívoca|Tácita y genérica|Presunta por silencio|Siempre escrita ante notario|art. 6.1
El deber de confidencialidad, terminada la relación:|Se mantiene|Se extingue|Dura 1 mes|Pasa al afectado|art. 5.3
Para tratar datos cuya finalidad principal es identificar la ideología:|No basta el solo consentimiento del afectado|Basta el consentimiento verbal|No hace falta nada|Basta el interés comercial|art. 9.1
Los derechos pueden ejercerse:|Directamente o por representante legal o voluntario|Solo personalmente|Solo con abogado|Solo ante un juez|art. 12.1
Bloquear los datos consiste en:|Identificarlos y reservarlos para impedir su tratamiento|Borrarlos sin copia|Publicarlos|Cederlos a terceros|art. 32.2
El responsable está obligado a bloquear los datos cuando:|Proceda su rectificación o supresión|Lo pida cualquier persona|Pase un año|Cambie de sede|art. 32.1
La Agencia Española de Protección de Datos es:|Una autoridad administrativa independiente de ámbito estatal|Un juzgado especializado|Una dirección general|Una empresa pública|art. 44.1
Antes de reclamar ante la AEPD, el afectado puede dirigirse:|Al delegado de protección de datos de la entidad|Al Defensor del Pueblo obligatoriamente|Al juez de paz|Al registro mercantil|art. 37.1
Las infracciones muy graves de protección de datos prescriben a los:|3 años|2 años|1 año|5 años|art. 72
Las infracciones graves de protección de datos prescriben a los:|2 años|3 años|1 año|6 meses|art. 73
Las infracciones leves de protección de datos prescriben:|Al año|A los 6 meses|A los 2 años|A los 3 años|art. 74
El régimen sancionador de la LO 3/2018 no se aplica al:|Delegado de protección de datos|Responsable del tratamiento|Encargado del tratamiento|Organismo de certificación|art. 70.2
Deben designar en todo caso delegado de protección de datos:|Los centros docentes|Cualquier autónomo|Las comunidades de montes|Los particulares|art. 34.1
La LO 3/2018 permite a familiares y herederos acceder a datos de fallecidos:|Salvo que el fallecido lo hubiera prohibido expresamente o lo diga una ley|En ningún caso|Solo con sentencia|Solo pasados 50 años|art. 3.1
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,60),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF del BOE"});return t},"");
// Segunda tanda comprobada contra los PDF (14/12/2026)
(`
#g5
El RGPD es el Reglamento (UE):|2016/679|2016/680|2019/1241|1224/2009|RGPD
El RGPD no se aplica al tratamiento:|Efectuado por una persona física en actividades exclusivamente personales o domésticas|Automatizado por una empresa|Contenido en ficheros manuales de una Administración|De datos de salud|RGPD art. 2.2.c
El interesado puede retirar su consentimiento:|En cualquier momento|Solo en 14 días|Nunca una vez dado|Solo con causa justificada|RGPD art. 7.3
En servicios de la sociedad de la información, el RGPD fija para consentir un niño, salvo norma nacional:|16 años|14 años|13 años|18 años|RGPD art. 8.1
Los Estados miembros pueden rebajar esa edad, pero nunca por debajo de:|13 años|12 años|14 años|15 años|RGPD art. 8.1
El derecho de supresión se conoce también como:|Derecho al olvido|Derecho de portabilidad|Derecho de oposición|Derecho de limitación|RGPD art. 17
Recibir los datos en formato estructurado y de lectura mecánica es el derecho a:|La portabilidad|El acceso|La rectificación|La limitación|RGPD art. 20
Si la brecha entraña un alto riesgo para los derechos, además de a la autoridad se comunica:|Al interesado sin dilación indebida|Al juez de guardia|A la Comisión Europea|A nadie más|RGPD art. 34.1
El encargado del tratamiento que conoce una brecha la notifica:|Al responsable sin dilación indebida|Al interesado en 1 mes|Solo a la policía|A la Comisión Europea|RGPD art. 33.2
Están exceptuados de designar delegado de protección de datos:|Los tribunales en su función judicial|Los ayuntamientos|Las consellerías|Los organismos públicos|RGPD art. 37.1.a
Todo interesado puede reclamar ante una autoridad de control, en particular la del Estado de:|Su residencia habitual, trabajo o lugar de la infracción|Sede central de la UE solamente|Nacionalidad exclusivamente|Cualquier país tercero|RGPD art. 77.1
#g6
El objeto de la Ley 7/2023 es:|Reforzar la eliminación de la discriminación de las mujeres y promover la igualdad|Regular el empleo público|Regular la violencia en el deporte|Regular la dependencia|Ley 7/2023 art. 1
En la Ley 7/2023, el acoso sexual es un comportamiento:|Verbal, no verbal o físico de naturaleza sexual que atenta contra la dignidad|Solo físico y reiterado|Solo verbal|Solo entre superior y subordinado|art. 6.1.a
Condicionar un derecho a la aceptación de una situación de acoso es:|Un acto de discriminación|Una mera falta de cortesía|Legal si es voluntario|Discriminación indirecta por error|art. 6.3
El trato desfavorable a un hombre por razón de su paternidad:|Es discriminación prohibida por la ley|No está contemplado|Es una acción positiva|Es lícito en el acceso al empleo|art. 7
Discriminar a alguien por el embarazo de otra persona con la que se relaciona es discriminación:|Por asociación|Por error|Múltiple|Indirecta|art. 9
La discriminación fundada en una apreciación incorrecta del agente es:|Discriminación por error|Discriminación por asociación|Acoso ambiental|Acción positiva|art. 10
Cuando el sexo interactúa con otras causas generando una forma específica de discriminación se llama:|Interseccional|Indirecta|Por asociación|Estructural simple|art. 11
El plan estratégico de igualdad de oportunidades lo aprueba:|El Consello de la Xunta|El Parlamento de Galicia|El Valedor do Pobo|Cada ayuntamiento|art. 26.1
El uso no sexista del lenguaje busca, entre otras cosas:|Evitar expresiones que invisibilizan el femenino|Suprimir el masculino de la ley|Usar solo abreviaturas|Imponer una lengua|art. 31
#g7
La discapacidad se define como resultado de la interacción entre:|Deficiencias previsiblemente permanentes y barreras|Enfermedad temporal y edad|Baja laboral y puesto|Renta y dependencia|RDL 1/2013 art. 2.a
La situación de dependencia en grado I se considera equivalente a una discapacidad del:|33 %|25 %|50 %|65 %|art. 4.2
La dependencia en grado II o III se asimila a una discapacidad del:|65 %|33 %|45 %|75 %|art. 4.2
La discriminación que sufre alguien por su relación con una persona con discapacidad es:|Por asociación|Directa|Indirecta|Acoso|art. 2.e
Es uno de los principios del RDL 1/2013:|La vida independiente|La institucionalización preferente|La tutela obligatoria|La segregación educativa|art. 3.b
La obligación de reserva del 2 % se aplica a empresas que empleen:|50 o más trabajadores|25 o más|100 o más|250 o más|art. 42.1
El reconocimiento del grado de discapacidad tiene validez:|En todo el territorio nacional|Solo en la comunidad que lo emite|Solo en la provincia|Un año|art. 4.3
#g8
Según la Ley 1/2016, publicar por iniciativa propia información relevante es:|Publicidad activa|Derecho de acceso|Buen gobierno|Silencio positivo|Ley 1/2016 art. 6.1
En Galicia, el plazo máximo para resolver una solicitud de acceso es de:|1 mes|15 días|3 meses|20 días|Ley 1/2016 art. 27.4
En Galicia, si vence el plazo sin resolver una solicitud de acceso, se entiende:|Desestimada|Estimada|Caducada|Archivada sin efectos|Ley 1/2016 art. 27.5
El plazo de alegaciones a terceros afectados por una solicitud de acceso en Galicia es de:|15 días|5 días|10 días|1 mes|Ley 1/2016 art. 27.2
La reclamación en materia de acceso en Galicia se presenta ante:|La Comisión de la Transparencia|El Consello de Contas|El Parlamento|La Agencia de Protección de Datos|Ley 1/2016 art. 28.1
Esa reclamación ante la Comisión de la Transparencia es:|Potestativa y sustitutiva de los recursos administrativos|Obligatoria antes de ir al juzgado|Un recurso de alzada|Irrecurrible|Ley 1/2016 art. 28.2
Las funciones del Comisionado de la Transparencia se atribuyen a:|La Presidencia del Consello Consultivo de Galicia|El Valedor do Pobo|El presidente de la Xunta|El Conselleiro de Facenda|Ley 1/2016 art. 32.1
La Ley 19/2013 reconoce el derecho de acceso a la información pública a:|Todas las personas|Solo ciudadanos españoles|Solo interesados en un procedimiento|Solo periodistas|Ley 19/2013 art. 12
El derecho de acceso desarrolla el artículo de la Constitución:|105 b)|20.4|18.4|9.1|Ley 19/2013 art. 12
El plazo de resolución de acceso puede ampliarse:|Otro mes, por volumen o complejidad y previa notificación|Tres meses sin avisar|No puede ampliarse|Diez días|Ley 19/2013 art. 20.1
Una solicitud de información en curso de elaboración:|Se inadmite motivadamente|Se estima automáticamente|Se envía al juzgado|Se ignora|Ley 19/2013 art. 18.1.a
#g9
La Ley de Prevención se aplica también al personal:|Funcionario y estatutario de las Administraciones, con peculiaridades|Solo laboral privado|Solo de la industria|Solo autónomo|LPRL art. 3.1
Para valorar la gravedad de un riesgo se consideran conjuntamente:|La probabilidad del daño y su severidad|El coste y la antigüedad|El salario y el horario|La edad y el sexo|LPRL art. 4.2
Las enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo son:|Daños derivados del trabajo|Riesgos potenciales|Condiciones de trabajo|Equipos de trabajo|LPRL art. 4.3
La formación preventiva debe darse:|Al contratar y cuando cambien funciones o equipos|Solo al jubilarse|Solo tras un accidente|Cada diez años|LPRL art. 19.1
En empresas de hasta 30 trabajadores, el Delegado de Prevención es:|El Delegado de Personal|El empresario|Un técnico externo|No existe nunca|LPRL art. 35.2
De 50 a 100 trabajadores corresponden:|2 Delegados de Prevención|1|3|5|LPRL art. 35.2
El Comité de Seguridad y Salud es un órgano:|Paritario y colegiado|Unipersonal|Solo de la empresa|Judicial|LPRL art. 38.1
El Comité de Seguridad y Salud se reúne, como mínimo:|Trimestralmente|Mensualmente|Anualmente|Cada dos años|LPRL art. 38.3
Ante una situación de riesgo, el trabajador debe informar de inmediato:|A su superior jerárquico directo y a los encargados de prevención|Solo a un juez|A la prensa|A nadie hasta acabar la jornada|LPRL art. 29.2
El acceso a la información médica de la vigilancia de la salud se limita a:|Personal médico y autoridades sanitarias|Cualquier compañero|El departamento comercial|Todo el Comité de Empresa|LPRL art. 22.4
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,60),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Preguntas anteriores ya cotejadas o corregidas
for(const q of Q) if(q.q==="La Comisión de la Transparencia de Galicia está adscrita al:") q.r+=" · comprobada con el PDF";
// Tanda del temario específico (14/12/2026)
(`
#e1
Según el Decreto 50/2021, quedan adscritos a la Consellería do Mar Puertos de Galicia y:|El Instituto Tecnológico para el Control del Medio Marino|El Instituto Social de la Marina|La Capitanía Marítima|El Instituto Español de Oceanografía|Decreto 50/2021 art. 2
La elaboración del plan de contingencias por contaminación marina accidental corresponde a:|La Subdirección General de Guardacostas de Galicia|La Secretaría General Técnica|Puertos de Galicia|La Capitanía Marítima|Decreto 50/2021 art. 5
La Subdirección General de Guardacostas cuenta, entre otros, con el servicio de:|Busca, Salvamento Marítimo y Lucha contra la Contaminación|Obras portuarias|Fondos europeos|Cofradías|Decreto 50/2021 art. 5
Tras el Decreto 149/2024, la Consellería do Mar tiene departamentos territoriales con sede en:|A Coruña, Celeiro y Vigo|A Coruña, Lugo, Ourense y Pontevedra|Ferrol, Vigo y Ribeira|Santiago, Burela y Marín|Decreto 149/2024
El Departamento Territorial de Celeiro incluye la provincia de Lugo y la costa coruñesa desde:|Cedeira, incluido|Ferrol|Ortegal únicamente|Malpica|Decreto 149/2024
#e2
La Ley que crea el Servicio de Gardacostas establece que sus miembros dependen funcionalmente de:|La consellería competente en materia de pesca|La Delegación del Gobierno|La Capitanía Marítima|La consellería de Presidencia|Ley 2/2004 art. 1.2
No es una escala del Servicio de Gardacostas:|La escala auxiliar|La escala técnica|La escala ejecutiva|La escala de agentes|Ley 2/2004 art. 1.3
El acceso a la escala de agentes se hace por:|Oposición libre|Concurso|Libre designación|Promoción desde la escala operativa|Ley 2/2004 art. 7.3
El acceso a la escala operativa se hace por:|Promoción interna desde agentes u oposición libre|Solo concurso|Solo libre designación|Promoción desde la escala técnica|Ley 2/2004 art. 6 bis
La escala operativa pertenece al subgrupo:|C1|C2|A2|A1|Ley 2/2004 art. 6 bis
No es principio de actuación del Servicio de Gardacostas:|La libre iniciativa en el uso de la fuerza|La neutralidad e imparcialidad|El secreto sobre lo conocido por sus funciones|La proporcionalidad|Ley 2/2004 art. 2
Las actuaciones de salvamento y lucha contra la contaminación son funciones:|Paliativas|Inspectoras|Sancionadoras|Consultivas|Ley 2/2004 art. 4
El pase a la segunda actividad en la escala de agentes requiere solicitud y haber cumplido:|55 años|50 años|58 años|60 años|Ley 2/2004 art. 10
En la escala técnica, la segunda actividad puede pedirse a partir de los:|58 años|55 años|60 años|65 años|Ley 2/2004 art. 10
En el régimen disciplinario de Gardacostas, las faltas leves prescriben:|Al mes|A los 6 meses|Al año|A los 2 años|Ley 2/2004 art. 12.3
En el régimen disciplinario de Gardacostas, las faltas muy graves prescriben a los:|6 años|3 años|4 años|10 años|Ley 2/2004 art. 12.3
Para Gardacostas es falta muy grave haber sido sancionado en un año por:|Tres o más faltas graves|Dos faltas leves|Una falta grave|Cinco faltas leves|Ley 2/2004 art. 12.4
Para levantar actas, el personal contratado habilitado que tripula las embarcaciones tiene la consideración de:|Auxiliar de la autoridad pública|Agente de la autoridad|Funcionario de carrera|Testigo|Ley 2/2004 disp. adic. 1
#e4
Según la Orden gallega de tallas, el tamaño mínimo del pulpo es:|1.000 gramos|750 gramos|1.200 gramos|500 gramos|Orden 27/07/2012 anexo I-B
Según la Orden gallega, la talla mínima de la lubina es:|36 cm|42 cm|30 cm|27 cm|Orden 27/07/2012 anexo I-A
La talla mínima del lenguado en la Orden gallega es:|24 cm|20 cm|27 cm|30 cm|Orden 27/07/2012 anexo I-A
La talla mínima del rodaballo es:|30 cm|25 cm|35 cm|40 cm|Orden 27/07/2012 anexo I-A
La talla mínima del congrio es:|58 cm|40 cm|50 cm|75 cm|Orden 27/07/2012 anexo I-A
La talla mínima de la faneca es:|20 cm|15 cm|23 cm|27 cm|Orden 27/07/2012 anexo I-A
La talla mínima de la almeja fina es:|40 mm|35 mm|38 mm|25 mm|Orden 27/07/2012 anexo I-B
La talla mínima de la almeja japonesa es:|35 mm|40 mm|38 mm|30 mm|Orden 27/07/2012 anexo I-B
La talla mínima del berberecho es:|25 mm|20 mm|30 mm|35 mm|Orden 27/07/2012 anexo I-B
La talla mínima de la vieira es:|100 mm|80 mm|60 mm|40 mm|Orden 27/07/2012 anexo I-B
La talla mínima de la zamburiña es:|40 mm|60 mm|30 mm|100 mm|Orden 27/07/2012 anexo I-B
La talla mínima de la centolla (longitud del cefalotórax) es:|12 cm|10 cm|13 cm|9 cm|Orden 27/07/2012 anexo I-C
La talla mínima de la nécora es:|5,5 cm|4,5 cm|6,5 cm|3,5 cm|Orden 27/07/2012 anexo I-C
El buey de mar (mínimo 13 cm) se mide por:|La anchura máxima del cefalotórax|La longitud del cefalotórax|El largo de la pinza|El peso|Orden 27/07/2012 art. 7
La talla mínima del percebe (diámetro de la base del capítulo) es:|1,5 cm|1 cm|2 cm|3 cm|Orden 27/07/2012 anexo I-C
En el percebe en piñas, debe alcanzar la talla al menos:|El 60 % del peso de la piña|El 90 % de las unidades|El 50 % del peso|La totalidad|Orden 27/07/2012 art. 7.2
En bivalvos y gasterópodos se permite por lote, por debajo de talla, hasta:|El 10 % del peso total|El 5 %|El 15 %|Nada|Orden 27/07/2012 art. 6.3
No está prohibido retener hembras ovadas de:|Camarón|Centolla|Bogavante|Nécora|Orden 27/07/2012 art. 7.3
El erizo de mar se mide por el diámetro del caparazón sin púas y su mínimo es:|5,5 cm|4 cm|7 cm|6 cm|Orden 27/07/2012 anexo I-D
La talla mínima de la navaja (Ensis arcuatus) es:|100 mm|80 mm|120 mm|60 mm|Orden 27/07/2012 anexo I-B
#e8
La Ley 9/1993 define las cofradías de pescadores como:|Corporaciones de derecho público|Asociaciones privadas|Sociedades mercantiles|Organismos autónomos|Ley 9/1993 art. 1.1
La afiliación a las cofradías de pescadores es:|Libre|Obligatoria para armadores|Obligatoria para mariscadores|Restringida por cupo|Ley 9/1993 art. 5.1
Un profesional del sector puede pertenecer simultáneamente a:|Una sola cofradía|Dos cofradías|Tantas como puertos use|Tres como máximo|Ley 9/1993 art. 5.5
Cuando realizan comercialización, las cofradías pueden estructurarse en las secciones de:|Orientación y Organización de la Producción|Armadores y marineros|Pesca y marisqueo|Gestión y control|Ley 9/1993 art. 4.1
Las cofradías están sujetas a la tutela de:|La Administración pública gallega|El Ministerio de Trabajo|La Comisión Europea|Los ayuntamientos|Ley 9/1993 art. 1.2
Los estatutos de una cofradía los aprueba la propia cofradía y después:|Los ratifica la consellería competente|Los aprueba el Parlamento|Los visa un juez|No necesitan nada más|Ley 9/1993 art. 2.2
Sobre el ámbito territorial de las cofradías:|No pueden coincidir varias en un mismo ámbito|Pueden solaparse libremente|Puede salir de Galicia|Lo fija cada ayuntamiento|Ley 9/1993 art. 6.1
#e9
El Decreto 15/2011 prohíbe calar artes a menos de 250 m de playas balizadas:|Del 1 de junio al 30 de septiembre|Todo el año|Del 1 de julio al 31 de agosto|Solo en fin de semana|Decreto 15/2011 art. 10.2
Las artes de enmalle y los aparejos de anzuelo deben levantarse al menos cada:|48 horas|24 horas|72 horas|12 horas|Decreto 15/2011 art. 9.2
El balizamiento de artes fijas exige señal intermedia cada, como máximo:|Una milla|Media milla|Dos millas|500 metros|Decreto 15/2011 art. 11.1
El diámetro mínimo de las boyas de balizamiento es:|350 mm|250 mm|500 mm|200 mm|Decreto 15/2011 art. 11.1
En la boya de un palangre de fondo figuran las iniciales:|PF|P|F|PL|Decreto 15/2011 art. 11.2
El palangre de fondo tiene una longitud máxima de:|7.000 m|4.000 m|12.000 m|20.000 m|Decreto 15/2011 art. 20.1
La longitud máxima del palangrillo es:|4.000 m|7.000 m|2.000 m|5.000 m|Decreto 15/2011 art. 23.1
La malla mínima del rasco es:|280 mm|90 mm|220 mm|500 mm|Decreto 15/2011 art. 29.1
El rasco no puede usarse en fondos de menos de:|50 metros|10 metros|25 metros|100 metros|Decreto 15/2011 art. 31.4
La malla mínima de la volanta es:|90 mm|60 mm|80 mm|110 mm|Decreto 15/2011 art. 33.1
La malla mínima de la beta, como regla, es:|60 mm|40 mm|90 mm|110 mm|Decreto 15/2011 art. 36.1
El volantín se utiliza en horario:|Nocturno|Diurno|Indistinto|Solo al amanecer|Decreto 15/2011 art. 45
La malla mínima del miño en los paños exteriores es:|500 mm|400 mm|280 mm|90 mm|Decreto 15/2011 art. 52.1
La malla del xeito está comprendida entre:|23 y 40 mm|14 y 23 mm|40 y 60 mm|60 y 90 mm|Decreto 15/2011 art. 60.1
La longitud máxima del xeito por buque y día es:|1.000 m|2.000 m|600 m|3.000 m|Decreto 15/2011 art. 60.4
La malla mínima del cerco es:|14 mm|10 mm|23 mm|25 mm|Decreto 15/2011 art. 65.1
La altura máxima del cerco armado es:|130 m|100 m|150 m|80 m|Decreto 15/2011 art. 65.2
La longitud máxima del cerco, sin puños, es:|600 m|400 m|800 m|1.000 m|Decreto 15/2011 art. 65.3
El racú y la piobardeira solo pueden usarlos embarcaciones de tipo:|III y IV|I y II|V y VI|VII|Decreto 15/2011 art. 71.1
La eslora máxima total en artes menores es:|18 m|15 m|12 m|24 m|Decreto 15/2011 art. 6.3
La potencia máxima para artes menores es:|270 CV|200 CV|350 CV|500 CV|Decreto 15/2011 art. 6.4
El descanso semanal mínimo en la actividad pesquera es de:|48 horas continuadas|36 horas|24 horas|72 horas|Decreto 15/2011 art. 8.1
#e10
En las aguas interiores de Galicia el arrastre está:|Prohibido, salvo fines científicos autorizados|Permitido de día|Permitido fuera de las rías|Permitido con licencia especial de pesca|Decreto 15/2011 art. 102
El arrastre que se realiza en contacto con el fondo para especies bentónicas y demersales es:|De fondo|Pelágico|De cerco|De deriva|Decreto 15/2011 art. 100
El bou de vara solo está autorizado en:|La ría de Arousa|La ría de Vigo|Todas las rías|La ría de Ferrol|Decreto 15/2011 art. 109.2
La potencia máxima de las embarcaciones que usan bou de vara es:|50 CV|100 CV|20 CV|270 CV|Decreto 15/2011 art. 109.6
La rapeta o bou de mano está autorizada en las rías de:|Arousa, Vigo y Pontevedra|Ferrol y A Coruña|Muros y Noia|Todas|Decreto 15/2011 art. 113.2
El boliche o chinchorro puede usarse:|De julio a octubre, de día y de lunes a viernes|Todo el año|De noviembre a marzo|Solo de noche|Decreto 15/2011 art. 116
#e11
La longitud total máxima de las nasas de pulpo por embarcación es:|5.000 m|2.500 m|3.000 m|7.000 m|Decreto 15/2011 art. 125.2
El número máximo de nasas para peces es:|48|80|100|150|Decreto 15/2011 art. 85
Las nasas para peces solo se autorizan en fondos superiores a:|30 m|10 m|50 m|5 m|Decreto 15/2011 art. 87.2
La nasa butrón solo se autoriza, con plan de gestión, en las rías de:|Ferrol, Arousa y Vigo|Muros, Noia y Corcubión|Pontevedra y Aldán|Ribadeo y Viveiro|Decreto 15/2011 art. 92.1
La malla mínima de la nasa de nécora recubierta de red es:|16 mm|12 mm|30 mm|70 mm|Decreto 15/2011 art. 126
La boca de la nasa de langosta y bogavante tiene como máximo:|230 mm|160 mm|300 mm|100 mm|Decreto 15/2011 art. 130
En la nasa para choco está prohibido:|El uso de cebo|Dejarla calada el fin de semana|Usarla de noche|Emplear ramas|Decreto 15/2011 art. 142
El número máximo de nasas para choco es:|100|48|80|250|Decreto 15/2011 art. 143
La boca de la nasa de centolla, en su eje mayor, será como mínimo de:|250 mm|160 mm|200 mm|300 mm|Decreto 15/2011 art. 134
#e12
El horario de marisqueo a pie es desde dos horas y media antes hasta dos y media después de:|La bajamar diurna|La pleamar|El orto|El ocaso|Decreto 15/2011 art. 147
En la extracción del percebe está prohibido:|Utilizar equipos de buceo|Trabajar desde embarcación|Usar raspa|Trabajar a pie|Decreto 15/2011 art. 159.1
La anchura máxima de la rasqueta para percebe es:|5 cm|10 cm|3 cm|15 cm|Decreto 15/2011 art. 159.2
Para el percebe, las embarcaciones deben tener menos de:|3 TRB o 2,6 GT|10 TRB o 10 GT|20 GT|1,5 TRB|Decreto 15/2011 art. 159.4
El erizo con bichero u horquilla desde embarcación se limita a fondos de hasta:|5 m|10 m|15 m|2 m|Decreto 15/2011 art. 160.2
Para extraer navajas se puede utilizar:|La mano o sal marina|Rastro remolcado|Draga hidráulica|Lejía|Decreto 15/2011 art. 161.2
Los rastros remolcados solo pueden faenar con embarcaciones de menos de:|10 TRB o 10 GT|3 TRB|20 GT|50 GT|Decreto 15/2011 art. 154.1
Ningún rastro remolcado puede usarse en fondos inferiores a:|5 metros|10 metros|15 metros|2 metros|Decreto 15/2011 art. 155.2
La «femieira» es una técnica para capturar:|Choco|Pulpo|Centolla|Camarón|Decreto 15/2011 art. 156
El marisqueo a flote con vara exige embarcaciones de menos de:|3 TRB o 2,6 GT|10 GT|5 GT|1 GT|Decreto 15/2011 art. 150
#e6
Según la Orden de alternancia de artes, el permiso de explotación admite como máximo:|5 artes|3 artes|7 artes|Sin límite|Orden 26/10/2004 art. 2.1
En un mismo día se puede pescar con:|Un solo arte o aparejo|Dos artes|Las que quepan a bordo|Tres si son menores|Orden 26/10/2004 art. 5.1
El cambio de arte se anota en:|El libro de registro de actividad pesquera|El rol de despacho|El certificado de navegabilidad|La libreta marítima|Orden 26/10/2004 art. 7.1
La inscripción del cambio de arte se solicita, con carácter general, a:|La cofradía de pescadores|La Capitanía Marítima|Portos de Galicia|El ayuntamiento|Orden 26/10/2004 art. 7.1
Sin cambio de arte, el armador debe anotar el mantenimiento de la actividad cada:|Tres meses|Mes|Seis meses|Año|Orden 26/10/2004 art. 7.5
#e25
La Ley de pesca de Galicia vigente es de:|2008|1993|2004|2014|Ley 11/2008
Las áreas marinas pesqueras protegidas pueden ser de acondicionamiento, de repoblación o:|Reservas marinas|Parques nacionales|Zonas portuarias|Zonas de baño|Ley 11/2008 art. 9
El puerto base de un buque es aquel desde el que:|Desarrolla la mayor parte de inicios de marea, despacho y comercialización|Se construyó|Reside el armador|Se matriculó por primera vez|Ley 11/2008 art. 75
Para la pesca profesional solo pueden usarse embarcaciones del censo de flota operativa y del:|Registro de Buques Pesqueros de Galicia|Registro Mercantil|Registro de la Propiedad|Registro de recreo|Ley 11/2008 art. 16
El cambio temporal de modalidad lo puede autorizar:|La consejería competente en materia de pesca|La Capitanía Marítima|La cofradía|El patrón mayor|Ley 11/2008 art. 21
El Consejo Gallego de Pesca es un órgano:|Colegiado, consultivo y asesor|Sancionador|Judicial|Unipersonal ejecutivo|Ley 11/2008 art. 95
La acuicultura marina requiere:|Un título administrativo habilitante previo|Solo una comunicación|Licencia municipal únicamente|Ningún título en propiedad privada|Ley 11/2008 art. 47
Una concesión experimental de acuicultura no puede superar:|5 años|1 año|10 años|30 años|Ley 11/2008 art. 56
#e13
Es una modalidad de pesca recreativa según la Ley 11/2008:|La submarina a pulmón libre|La submarina con botella|El arrastre ligero|El cerco deportivo|Ley 11/2008 art. 23
La pesca marítima de recreo requiere:|Estar en posesión de licencia|Solo ser mayor de edad|Permiso de explotación|Nada desde tierra|Ley 11/2008 art. 24.1
Las licencias de recreo de otras comunidades autónomas en aguas de Galicia:|Tienen plena vigencia|No sirven|Valen solo un mes|Exigen examen|Ley 11/2008 art. 25
Las multas graves en pesca recreativa van de:|151 a 3.000 euros|30 a 150 euros|151 a 30.000 euros|3.001 a 18.000 euros|Ley 11/2008 art. 145
#e14
Las multas leves en pesca profesional y marisqueo van de:|30 a 150 euros, o apercibimiento|60 a 600 euros|151 a 3.000 euros|10 a 60 euros|Ley 11/2008 art. 143
Las multas graves en pesca profesional y marisqueo van de:|151 a 30.000 euros|301 a 60.000 euros|151 a 3.000 euros|30.001 a 150.000 euros|Ley 11/2008 art. 143
Las multas muy graves en pesca profesional y marisqueo van de:|30.001 a 150.000 euros|60.001 a 300.000 euros|18.001 a 60.000 euros|150.001 a 600.000 euros|Ley 11/2008 art. 143
Las multas muy graves en acuicultura llegan hasta:|300.000 euros|150.000 euros|60.000 euros|600.000 euros|Ley 11/2008 art. 144
La obstrucción de las labores de inspección es infracción:|Grave|Leve|Muy grave|No es infracción|Ley 11/2008 art. 137
La violencia contra los agentes de inspección es infracción:|Muy grave|Grave|Leve|Solo penal, nunca administrativa|Ley 11/2008 art. 138
No llevar el título habilitante exime de responsabilidad si se presenta en:|24 horas|48 horas|10 días|1 mes|Ley 11/2008 art. 136
No balizar reglamentariamente las artes es infracción:|Leve|Grave|Muy grave|No sancionable|Ley 11/2008 art. 136
Capturar especies de talla inferior o en época de veda es infracción:|Grave|Leve|Muy grave|Falta penal siempre|Ley 11/2008 art. 137
Explotar un banco natural sin autorización es infracción:|Muy grave|Grave|Leve|Administrativa sin sanción|Ley 11/2008 art. 138
La tercera infracción leve en pesca dentro de dos años es:|Grave|Leve|Muy grave|Sin efecto|Ley 11/2008 art. 137
Existe reincidencia al cometer otra infracción del mismo tipo en:|Un año, con resolución firme|Dos años, sin resolución|Seis meses|Cinco años|Ley 11/2008 art. 141
#e30
Las actas del Servicio de Gardacostas tienen la condición de:|Documento público con eficacia probatoria|Simple denuncia sin valor|Informe interno|Sentencia|Ley 11/2008 art. 155.1
La copia del acta se entrega a la persona infractora:|En el mismo acto de levantarla|Solo con la resolución|A los tres meses|Nunca|Ley 11/2008 art. 155.3
No es una medida cautelar de la Ley 11/2008:|La pena de arresto|La incautación de artes|El cierre temporal de instalaciones|La constitución de fianza|Ley 11/2008 art. 156
Las especies incautadas con posibilidades de sobrevivir:|Se devuelven al medio|Se subastan|Se entregan a un centro benéfico|Se destruyen|Ley 11/2008 art. 157
Las artes antirreglamentarias incautadas:|Se destruyen|Se devuelven con fianza|Se subastan|Se donan|Ley 11/2008 art. 157.2
#e3
Según el Decreto 101/2006, la pesca fresca y el marisqueo desembarcados en Galicia se venden obligatoriamente en:|Lonjas o centros de venta autorizados|Cualquier establecimiento|El propio buque|Mercados municipales|Decreto 101/2006 (art. 7 del D. 419/1993)
Desde 2006, la venta en lonja puede hacerse:|Mediante cualquier modalidad de venta|Solo por subasta a la baja|Solo por subasta al alza|Solo a precio fijo|Decreto 101/2006
Un particular puede comprar directamente en lonja, con autorización, hasta:|3 kg|1 kg|5 kg|10 kg|Decreto 101/2006 (art. 14.3)
El control de descargas y primera venta lo lleva a cabo:|La entidad de la que dependa la lonja o centro autorizado|La Capitanía Marítima|El comprador|El patrón|Decreto 101/2006 (art. 7)
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
Q.find(q=>q.q==="El sistema de venta tradicional en lonja es:").o[0]="La subasta (desde 2006 se admiten también otras modalidades)";
// Tanda FOL (14/12/2026)
(`
#f1
La Ley 4/2019 regula el modelo de:|Administración digital en el sector público autonómico|Protección de datos|Contratación pública|Función pública|Ley 4/2019 art. 1
El principio de que la ciudadanía aporte una misma información una sola vez se llama:|Suministro único de datos|Silencio positivo|Ventanilla física|Doble registro|Ley 4/2019 art. 11
En los contenidos y servicios digitales, la lengua de contacto inicial es:|El gallego|El castellano|El inglés|La que elija el funcionario|Ley 4/2019 art. 13
La Carpeta ciudadana reúne:|Información y documentos de las relaciones administrativas de cada interesado|Solo las multas|El historial laboral privado|Los datos fiscales estatales únicamente|Ley 4/2019 art. 20
La Sede electrónica de la Xunta abarca:|Todo el sector público autonómico|Solo las consellerías|Solo la Presidencia|También los ayuntamientos obligatoriamente|Ley 4/2019 art. 16
El asiento de todo documento presentado o recibido se hace en:|El Registro Electrónico General|El Registro Mercantil|El DOG|El Portal de transparencia|Ley 4/2019 art. 27
El acceso a la Carpeta ciudadana requiere:|Identificación electrónica admitida por la sede|Cita presencial|Ser funcionario|Ningún control|Ley 4/2019 art. 23
#f2
No es un principio general de actuación del art. 3 de la Ley 40/2015:|La discrecionalidad sin control|La eficacia|La jerarquía|La coordinación|Ley 40/2015 art. 3.1
La delegación de competencias y la suplencia:|No alteran la titularidad de la competencia|Transfieren la titularidad|Extinguen la competencia|Requieren ley orgánica|Ley 40/2015 art. 8.1
La encomienda de gestión se refiere a actividades:|De carácter material o técnico|De resolución de recursos|Sancionadoras|Normativas|Ley 40/2015 art. 11.1
El órgano que se estima incompetente:|Remite directamente las actuaciones al competente|Archiva el asunto|Devuelve el escrito sin más|Resuelve igualmente|Ley 40/2015 art. 14.1
De cada sesión de un órgano colegiado levanta acta:|El Secretario|El Presidente|El vocal más antiguo|Un notario|Ley 40/2015 art. 18.1
Los órganos colegiados pueden reunirse:|De forma presencial o a distancia|Solo presencialmente|Solo a distancia|Solo por escrito|Ley 40/2015 art. 17.1
Las infracciones leves, si la ley no fija plazo, prescriben a los:|6 meses|1 año|2 años|3 meses|Ley 40/2015 art. 30.1
No son indemnizables los daños:|Imprevisibles según el estado de la ciencia al producirse|Causados por funcionamiento anormal|Evaluables económicamente|Individualizados|Ley 40/2015 art. 34.1
Los particulares no son indemnizados en los casos de:|Fuerza mayor|Funcionamiento normal del servicio|Funcionamiento anormal|Daño en sus derechos|Ley 40/2015 art. 32.1
Si varias Administraciones actúan conjuntamente y causan daño, responden frente al particular:|De forma solidaria|Cada una solo de su parte, sin excepción|Solo la estatal|No responden|Ley 40/2015 art. 33.1
Las decisiones del Gobierno que aprueban normas de los arts. 82 y 86 CE son:|Reales Decretos Legislativos y Reales Decretos-leyes|Órdenes ministeriales|Acuerdos|Instrucciones|Ley 40/2015 art. 24
#f3
La Ley 16/2010 regula la organización de la Administración general y:|El sector público autonómico y la potestad reglamentaria|Las diputaciones|El Parlamento|La justicia en Galicia|Ley 16/2010 art. 1
La Administración general de la Comunidad se organiza en consellerías según el principio de:|División material de competencias|Antigüedad|Territorialidad exclusiva|Jerarquía entre consellerías|Ley 16/2010 art. 23.1
La creación o supresión de consellerías se aprueba por:|Decreto de la Presidencia de la Xunta|Ley|Orden de conselleiro|Acuerdo del Parlamento|Ley 16/2010 art. 23.2
Es órgano superior según la Ley 16/2010:|La secretaría general|La dirección general|La secretaría general técnica|La subdirección general|Ley 16/2010 art. 25.1
Es órgano de dirección:|La dirección general|La consellería|La vicepresidencia|La Presidencia de la Xunta|Ley 16/2010 art. 25.2
En cada consellería habrá necesariamente:|Una secretaría general técnica|Una vicepresidencia|Una delegación del Gobierno|Una agencia|Ley 16/2010 art. 29.1
Los directores generales son nombrados libremente por:|Decreto del Consello de la Xunta|Orden del conselleiro|El Parlamento|Concurso-oposición|Ley 16/2010 art. 28.1
Los departamentos territoriales dependen orgánica y funcionalmente de:|La consellería que corresponda por la materia|El ayuntamiento|La diputación|La Delegación del Gobierno|Ley 16/2010 art. 35.1
Los reglamentos autonómicos, salvo previsión distinta, entran en vigor:|A los 20 días naturales de su publicación en el DOG|Al día siguiente|A los 3 meses|Al aprobarse|Ley 16/2010 art. 44
La titularidad de la potestad reglamentaria en Galicia corresponde a:|La Xunta de Galicia|El Parlamento|Las delegaciones territoriales|Las direcciones generales|Ley 16/2010 art. 37.1
#f4
La LO 1/2004 ordena un plan permanente de ámbito estatal de:|Sensibilización y prevención de la violencia de género|Empleo juvenil|Seguridad vial|Conciliación exclusivamente|LO 1/2004 art. 3
La publicidad que usa la imagen de la mujer con carácter vejatorio o discriminatorio es:|Ilícita|Permitida en horario nocturno|Solo desaconsejada|Lícita con aviso|LO 1/2004 art. 10
Las víctimas de violencia de género tienen derecho a:|Asesoramiento jurídico gratuito antes de denunciar|Asistencia solo tras sentencia|Ayuda solo si trabajan|Defensa siempre de pago|LO 1/2004 art. 20
La trabajadora víctima de violencia de género tiene derecho, entre otros, a:|Reducción o reordenación del tiempo de trabajo y movilidad|Jubilación inmediata|Ascenso automático|Exención de cotizar|LO 1/2004 art. 21
La situación de violencia de género se acredita, entre otros medios, con:|Sentencia condenatoria u orden de protección|Declaración de un vecino|El DNI|Un certificado de empadronamiento|LO 1/2004 art. 23
La Macroencuesta de Violencia contra las Mujeres la elabora:|La Delegación del Gobierno contra la Violencia de Género|El INE en exclusiva|Cada ayuntamiento|El Tribunal Supremo|LO 1/2004 art. 29
La ayuda de pago único del art. 27 exige rentas no superiores al:|75 % del salario mínimo interprofesional|100 % del IPREM|50 % del salario medio|150 % del SMI|LO 1/2004 art. 27
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Tanda UE (14/12/2026)
(`
#u1
La delegación de poderes a la Comisión para actos delegados la puede hacer:|Un acto legislativo|Cualquier circular|El Tribunal de Justicia|Un Estado miembro|TFUE art. 290
#u2
El órgano nacional de última instancia, ante una duda de interpretación del Derecho de la UE:|Está obligado a plantear cuestión prejudicial|Puede resolver siempre sin consultar|Debe consultar a la Comisión|Remite el asunto al Parlamento Europeo|TFUE art. 267
La iniciativa ciudadana europea requiere al menos:|Un millón de ciudadanos de un número significativo de Estados|100.000 firmas de un Estado|500.000 ciudadanos|Cinco millones|TUE art. 11.4
Un Estado miembro que quiera retirarse de la Unión:|Puede hacerlo según sus normas constitucionales|No puede|Necesita ser expulsado|Debe reformar antes los Tratados|TUE art. 50
#u3
Según el art. 13 TUE, NO es institución de la Unión:|El Comité Económico y Social|El Banco Central Europeo|El Tribunal de Cuentas|El Consejo Europeo|TUE art. 13
El Parlamento Europeo no puede exceder de:|750 miembros más el Presidente|500 miembros|705 más dos vicepresidentes|1.000 miembros|TUE art. 14.2
La representación en el Parlamento Europeo es decrecientemente proporcional, con un mínimo por Estado de:|6 diputados|2 diputados|10 diputados|96 diputados|TUE art. 14.2
La mayoría cualificada ordinaria en el Consejo exige, además del 55 % de los miembros, Estados que reúnan al menos:|El 65 % de la población|El 50 % de la población|El 75 % de la población|El 72 % de la población|TUE art. 16.4
El Defensor del Pueblo Europeo recibe reclamaciones sobre:|Mala administración de instituciones y organismos de la Unión|Sentencias de jueces nacionales|Conflictos entre particulares|Actos de los ayuntamientos|TFUE art. 228
#u4
La unión aduanera es competencia:|Exclusiva de la Unión|Compartida|De apoyo|De los Estados|TFUE art. 3
El medio ambiente es competencia:|Compartida|Exclusiva de la Unión|De apoyo|Exclusiva de los Estados|TFUE art. 4
#e31
El objetivo de la PPC es que la pesca y la acuicultura sean:|Sostenibles ambientalmente a largo plazo, con beneficios económicos, sociales y de empleo|Lo más productivas posible a corto plazo|Exclusivamente artesanales|Gestionadas solo por cada Estado|Reg. (UE) 1380/2013 art. 2.1
El criterio que la PPC aplica a la gestión pesquera es el de:|Precaución|Antigüedad|Libre competencia sin límites|Silencio positivo|Reg. (UE) 1380/2013 art. 2.2
La PPC busca mantener las poblaciones por encima de los niveles que puedan producir:|El rendimiento máximo sostenible|El máximo de capturas anual|El mínimo biológico aceptable|La talla comercial|Reg. (UE) 1380/2013 art. 2.2
Los consejos consultivos de la PPC se crean para:|Cada zona geográfica o ámbito de competencia del anexo III|Cada puerto|Cada cofradía|Cada buque de más de 24 m|Reg. (UE) 1380/2013 art. 43
Está prohibido importar en la Unión productos obtenidos mediante:|Pesca INDNR|Acuicultura|Pesca artesanal|Marisqueo a pie|Reg. (CE) 1005/2008 art. 12.1
Los productos pesqueros importados deben ir acompañados de un:|Certificado de captura|Certificado de navegabilidad|Rol de despacho|Permiso de explotación gallego|Reg. (CE) 1005/2008 art. 12.2
El certificado de captura lo valida:|El Estado de abanderamiento del buque|El importador|El comprador final|La cofradía de destino|Reg. (CE) 1005/2008 art. 12.3
#e29
Para pesca capturada en el mar, la zona de captura en la etiqueta se indica con la:|Denominación de la subzona o división FAO, en el Atlántico nordeste|Matrícula del buque|Coordenada exacta del lance|Cofradía del armador|Reg. (UE) 1379/2013 art. 38
La información obligatoria al consumidor incluye si el producto:|Ha sido descongelado|Fue capturado de día|Viene de un buque de más de 12 m|Se vendió por subasta a la baja|Reg. (UE) 1379/2013 art. 35
En la venta al por menor, la información obligatoria puede darse:|Con tablones o carteles|Solo en la factura|Solo de palabra|Solo en la web|Reg. (UE) 1379/2013 art. 35
El control de la comercialización abarca:|Desde la primera venta hasta la venta al por menor, incluido el transporte|Solo la lonja|Solo el desembarque|Solo las importaciones|Reg. (CE) 1224/2009 art. 56
#e4
La talla mínima europea del pulpo en las aguas suroccidentales es 750 g; en Galicia:|Se exige 1 kg, más estricto|Se admiten 500 g|No hay talla|Se exigen 750 g sin excepción|Reg. (UE) 2019/1241 anexo VII y orden gallega de tallas
La talla mínima de la merluza en aguas suroccidentales es:|27 cm|24 cm|36 cm|20 cm|Reg. (UE) 2019/1241 anexo VII
#e9
Está prohibido llevar o desplegar redes de enmalle de deriva de longitud superior a:|2,5 km|5 km|500 m|10 km|Reg. (UE) 2019/1241 art. 9
Es un método de pesca prohibido en la UE:|Sustancias tóxicas, explosivos o martillos neumáticos|El palangre|El cerco con jareta|La nasa|Reg. (UE) 2019/1241 art. 7
Si se captura accidentalmente un mamífero o reptil marino protegido, debe:|Liberarse inmediatamente sin dañarlo|Desembarcarse para venta|Entregarse en la lonja|Descartarse tras sacrificarlo|Reg. (UE) 2019/1241 art. 11
#e15
El buque pesquero solo puede explotar comercialmente recursos marinos si tiene:|Licencia de pesca válida|Solo certificado de navegabilidad|Seguro de embarcación de recreo|Carné de mariscador|Reg. (CE) 1224/2009 art. 6
Para las actividades específicas en pesquerías sujetas a régimen especial se necesita además:|Autorización de pesca|Permiso municipal|Certificado de captura|Nota de venta|Reg. (CE) 1224/2009 art. 7
Si el titular acumula puntos hasta el número fijado, la licencia:|Queda suspendida automáticamente|Se mantiene siempre|Pasa a la cofradía|Solo recibe aviso|Reg. (CE) 1224/2009 art. 92.3
Si se vende el buque, los puntos asignados a la licencia:|Se transfieren al nuevo titular|Se borran|Se quedan con el patrón|Se reducen a la mitad|Reg. (CE) 1224/2009 art. 92.2
El operador inspeccionado debe:|Facilitar acceso seguro y no obstaculizar a los agentes|Cobrar la inspección|Exigir aviso previo siempre|Negar el acceso a la bodega|Reg. (CE) 1224/2009 art. 75
Tras la reforma de control, pueden eximirse del sistema de localización hasta 2029, bajo condiciones, buques de eslora inferior a:|9 metros|12 metros|15 metros|24 metros|Reg. (CE) 1224/2009 art. 9, modificado por Reg. (UE) 2023/2842
#e22
Desde el 10 de enero de 2026, el diario de pesca electrónico lo llevan los capitanes de:|Todos los buques de captura de la Unión, con sistema adaptado posible por debajo de 12 m|Solo los de 24 m o más|Solo los de arrastre|Solo los de 15 m o más|Reg. (CE) 1224/2009 art. 14, modificado por Reg. (UE) 2023/2842
Como regla, el diario electrónico se transmite a la autoridad del pabellón:|Al menos una vez al día|Una vez al mes|Solo al fin de año|Solo si hay inspección|Reg. (CE) 1224/2009 art. 15, modificado
Los buques de menos de 12 m transmiten los datos del diario:|Tras la última operación de pesca y antes de desembarcar|A la semana siguiente|Nunca|Solo al vender en lonja|Reg. (CE) 1224/2009 art. 15.2, modificado
El margen de tolerancia del diario para especies de las que se lleven 100 kg o menos es del:|20 %|10 %|5 %|50 %|Reg. (CE) 1224/2009 art. 14.3, modificado
La notificación previa de llegada a puerto de los buques de 12 m o más se envía, como regla, al menos:|4 horas antes|24 horas antes|30 minutos antes|48 horas antes|Reg. (CE) 1224/2009 art. 17, modificado
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Preguntas anteriores ya cotejadas con TUE/TFUE (2016)
Q.forEach(q=>{if(/^u/.test(q.t)&&/^(TFUE art\. (3|4|267|288|289|290|297)|TUE art\. (4|5|6|13|14|15))$/.test(q.r))q.r+=" · comprobada con el PDF"});
// Desfasada desde 2026 (umbral de 12 m del diario electrónico)
for(let i=Q.length;i--;)if(Q[i].q.startsWith("El diario de pesca electrónico es obligatorio en la UE, como regla"))Q.splice(i,1);
C.forEach(c=>{const s=JSON.stringify(c);if(s.includes("Sin diario"))(function f(a){a.forEach((x,i)=>{if(Array.isArray(x))f(x);else if(typeof x==="string"&&x.startsWith("¿Estaba obligado a llevarlo?"))a[i]="¿Estaba obligado a llevarlo?|Sí: desde 2026 todos los buques de captura llevan diario electrónico|No, solo desde 24 m|No, solo en alta mar|Solo si lleva arrastre|Reg. (CE) 1224/2009 art. 14, modificado por Reg. (UE) 2023/2842"})})(Array.isArray(c)?c:Object.values(c))});
// EPI (RD 773/1997)
(`
#g9
Según el RD 773/1997, NO es un equipo de protección individual:|La ropa de trabajo corriente no destinada específicamente a proteger|Un arnés contra caídas|Unas gafas contra proyecciones|Un protector auditivo|RD 773/1997 art. 2.2
Los EPI deben utilizarse cuando los riesgos:|No hayan podido evitarse o limitarse suficientemente con protección colectiva u organización|Existan, antes de cualquier otra medida|Sean solo muy graves|Los pida el trabajador|RD 773/1997 art. 4
En caso de riesgos múltiples que exijan varios EPI a la vez, estos deben:|Ser compatibles y mantener su eficacia|Usarse por turnos|Sustituirse por uno solo|Elegirlos cada trabajador|RD 773/1997 art. 5.2
La utilización, limpieza y reparación de los EPI se hacen según:|Las instrucciones del fabricante|El criterio de cada trabajador|El convenio colectivo en exclusiva|La costumbre del puerto|RD 773/1997 art. 7.1
Antes de usar un EPI, el empresario debe informar al trabajador de:|Los riesgos contra los que protege y cuándo usarlo|Su precio|El proveedor|El plazo de la compra|RD 773/1997 art. 8.2
Si aprecia un defecto en su EPI, el trabajador debe:|Informar de inmediato a su superior jerárquico directo|Repararlo por su cuenta|Seguir usándolo hasta la revisión|Desecharlo sin avisar|RD 773/1997 art. 10
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Tanda del 14/12 (tarde): puertos, costas, mar, abordajes, MARPOL, higiene, Ley 5/2023
(`
#e26
La Ley 5/2023 regula:|La pesca sostenible e investigación pesquera|Solo la acuicultura|Los puertos del Estado|La marina de recreo|Ley 5/2023 art. 1
Los preceptos de la Ley 5/2023 sobre aguas de soberanía o jurisdicción española NO se aplican a:|Las aguas interiores|El mar territorial|La zona económica exclusiva|La zona de protección pesquera del Mediterráneo|Ley 5/2023 art. 2
La licencia de pesca de la Ley 5/2023 se vincula a:|Un buque de alta en la Sección 1 del Registro de la Flota o a una almadraba|El patrón, a título personal|Una cofradía|Un puerto base exclusivamente|Ley 5/2023 art. 8
La licencia de pesca es una autorización:|De carácter temporal, expedida por medios electrónicos|Perpetua y en papel|Verbal|Otorgada por el ayuntamiento|Ley 5/2023 art. 8
Las zonas de repoblación marina se declaran por:|Orden del titular del Ministerio de Agricultura, Pesca y Alimentación|Ley|Acuerdo de cada cofradía|Resolución del capitán marítimo|Ley 5/2023 art. 24
La autorización de vertidos en aguas exteriores requiere:|Informe preceptivo de la dirección general competente en pesca|Solo comunicación al puerto|Ningún informe|Autorización de la cofradía|Ley 5/2023 art. 30
Las infracciones de la Ley 5/2023 se sancionan conforme a:|El título V de la Ley 3/2001|La Ley 40/2015 exclusivamente|El Código Penal|La Ley 11/2008 de Galicia|Ley 5/2023 art. 55
#e18
La Ley 6/2017 establece:|La organización portuaria de Galicia y el régimen de sus puertos|El régimen de los puertos de interés general|La ordenación de las lonjas estatales|El registro de buques|Ley 6/2017 art. 1
Son competencia de Galicia los puertos de su territorio:|No calificados de interés general|Todos sin excepción|Solo los pesqueros|Solo los deportivos|Ley 6/2017 art. 3
Puertos de Galicia es:|Una entidad pública empresarial|Una dirección general|Una sociedad privada|Un organismo de la Unión|Ley 6/2017 art. 7
Por su origen, los puertos se clasifican en:|Naturales y artificiales|Grandes y pequeños|Pesqueros y militares|Fijos y flotantes|Ley 6/2017 art. 5
Las infracciones de la Ley de puertos de Galicia se clasifican en:|Leves, graves y muy graves|Solo graves y muy graves|Simples y agravadas|De primer y segundo grado|Ley 6/2017 art. 130
El control de las mercancías peligrosas en el ámbito portuario corresponde a:|Puertos de Galicia|La cofradía|El ayuntamiento|El armador|Ley 6/2017 art. 49
#e28
La Ley 22/1988 tiene por objeto el dominio público marítimo-terrestre y especialmente:|La ribera del mar|La plataforma continental|Los montes|Las aguas continentales|Ley 22/1988 art. 1
Los bienes de dominio público marítimo-terrestre son:|Inalienables, imprescriptibles e inembargables|Enajenables tras 30 años|Embargables|Susceptibles de usucapión|Ley 22/1988 art. 7
La zona marítimo-terrestre empieza en:|La línea de bajamar escorada o máxima viva equinoccial|La línea de pleamar media|El paseo marítimo|La isóbata de 10 m|Ley 22/1988 art. 3.1
La servidumbre de protección recae, como regla, sobre una zona de:|100 metros|6 metros|20 metros|500 metros|Ley 22/1988 art. 23.1
La servidumbre de protección puede ampliarse hasta:|Otros 100 metros|Otros 500 metros|1 km|No puede ampliarse|Ley 22/1988 art. 23.2
La servidumbre de tránsito es, como regla, una franja de:|6 metros|3 metros|20 metros|100 metros|Ley 22/1988 art. 27.1
En la zona de servidumbre de protección están prohibidas:|Las edificaciones destinadas a residencia o habitación|Todas las actividades|El paso de peatones|Las obras de salvamento|Ley 22/1988 art. 25.1
El plazo de las concesiones no puede exceder de:|75 años|99 años|30 años|10 años|Ley 22/1988 art. 66
En la Ley de Costas, las infracciones graves prescriben a los:|2 años|6 meses|5 años|1 año|Ley 22/1988 art. 92
#e19
La anchura máxima del mar territorial es de:|12 millas marinas desde las líneas de base|3 millas|24 millas|200 millas|CONVEMAR art. 3
La línea de base normal es:|La línea de bajamar a lo largo de la costa|La de pleamar|El veril de 50 m|El límite del puerto|CONVEMAR art. 5
Las aguas situadas en el interior de la línea de base son:|Aguas interiores|Mar territorial|Zona contigua|Alta mar|CONVEMAR art. 8
En el mar territorial, los buques de todos los Estados gozan de:|Derecho de paso inocente|Libertad de pesca|Libertad de investigación|Ningún derecho|CONVEMAR art. 17
El paso es inocente mientras:|No sea perjudicial para la paz, el buen orden o la seguridad del ribereño|El buque no sea extranjero|Se avise con un mes|Se navegue de día|CONVEMAR art. 19
La zona económica exclusiva no se extiende más allá de:|200 millas desde las líneas de base|12 millas|100 millas|350 millas|CONVEMAR art. 57
La captura permisible de recursos vivos en la ZEE la determina:|El Estado ribereño|La ONU|Cada armador|El Estado de pabellón|CONVEMAR art. 61
Si el ribereño no puede explotar toda la captura permisible en su ZEE:|Dará acceso al excedente a otros Estados|La pesca queda prohibida|La pesca es libre|Pierde la ZEE|CONVEMAR art. 62
#e20
Según la Regla 5, todo buque mantendrá en todo momento:|Una eficaz vigilancia visual y auditiva|La máxima velocidad|El radar apagado de día|El ancla preparada|RIPA regla 5
Si hay duda sobre la existencia de riesgo de abordaje:|Se considera que el riesgo existe|Se considera que no existe|Se mantiene rumbo y velocidad|Se espera a verlo claro|RIPA regla 7
En situación de vuelta encontrada entre dos buques de propulsión mecánica:|Ambos caen a estribor|Ambos caen a babor|Solo maniobra el menor|Ambos paran siempre|RIPA regla 14
En un cruce de dos buques de propulsión mecánica, maniobra el que:|Tiene al otro por su costado de estribor|Tiene al otro por babor|Es más grande|Va más despacio|RIPA regla 15
Un buque de propulsión mecánica se mantendrá apartado de:|Un buque sin gobierno o dedicado a la pesca|Ningún otro buque|Solo de buques mayores|Solo de buques de guerra|RIPA regla 18
La luz de tope es:|Blanca y visible en un arco de 225°|Verde, 112,5°|Roja, 112,5°|Amarilla, 360°|RIPA regla 21
Las luces de costado son:|Verde a estribor y roja a babor|Roja a estribor y verde a babor|Ambas blancas|Ambas amarillas|RIPA regla 21
Las reglas de luces deben cumplirse:|Desde la puesta del sol hasta su salida|Solo con niebla|Solo en puerto|Solo de 22 a 6 horas|RIPA regla 20
Un buque de propulsión mecánica con arrancada, en visibilidad reducida, emite:|Una pitada larga a intervalos de no más de 2 minutos|Dos pitadas largas cada 5 minutos|Cinco pitadas cortas|Un repique de campana cada hora|RIPA regla 35
#e32
Fuera de las zonas especiales, los desechos de alimentos sin triturar solo pueden echarse al mar, en ruta, a no menos de:|12 millas|3 millas|1 milla|50 millas|MARPOL Anexo V regla 4
Los desechos de alimentos desmenuzados (cribas de 25 mm) pueden echarse, en ruta, a no menos de:|3 millas|12 millas|500 m|24 millas|MARPOL Anexo V regla 4
Deben llevar rótulos sobre la descarga de basuras los buques de eslora igual o superior a:|12 metros|24 metros|6 metros|50 metros|MARPOL Anexo V regla 10
Las aguas sucias desmenuzadas y desinfectadas pueden descargarse, cumpliendo las condiciones, a más de:|3 millas de la tierra más próxima|200 metros|1 milla|50 millas|MARPOL Anexo IV regla 11
Necesitan plan de emergencia por hidrocarburos los petroleros de 150 GT o más y los demás buques de:|400 GT o más|100 GT o más|1.000 GT o más|3.000 GT o más|MARPOL Anexo I regla 37
#e29
Según el Reglamento 178/2002, no se comercializarán los alimentos que:|No sean seguros|Sean importados|No sean ecológicos|Se vendan a granel|Reg. (CE) 178/2002 art. 14
El análisis del riesgo comprende:|Determinación, gestión y comunicación del riesgo|Solo inspección|Muestreo y sanción|Etiquetado y venta|Reg. (CE) 178/2002 art. 3
El principio que permite medidas provisionales ante incertidumbre científica es el de:|Cautela|Proporcionalidad exclusiva|Reconocimiento mutuo|Estabilidad relativa|Reg. (CE) 178/2002 art. 7
El sistema de alerta rápida notifica:|Riesgos para la salud derivados de alimentos o piensos|Temporales en la mar|Capturas fuera de cuota|Vertidos de hidrocarburos|Reg. (CE) 178/2002 art. 50
Si un operador cree que un alimento suyo no es seguro y ya salió de su control inmediato, debe:|Retirarlo del mercado e informar a las autoridades|Esperar una inspección|Rebajar el precio|Cambiar la etiqueta|Reg. (CE) 178/2002 art. 19
#e3
En el desembarco y después, los productos frescos de la pesca deben mantenerse:|A una temperatura próxima a la de fusión del hielo|A 10 °C|A temperatura ambiente|Por debajo de -40 °C|Reg. (CE) 853/2004 anexo III sección VIII
Los productos de la pesca claramente contaminados con parásitos:|No se pondrán en el mercado para consumo humano|Se venden con descuento|Se venden tras lavarlos|Solo van a restaurantes|Reg. (CE) 853/2004 anexo III sección VIII
Los bivalvos vivos de zonas de clase C solo pueden ponerse en el mercado:|Tras una reinstalación durante un periodo prolongado|Directamente|Tras un lavado|Si son grandes|Reg. (CE) 853/2004 anexo III sección VII
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Ley 19/2013 consolidada (modificada a 09/07/2022)
Q.forEach(q=>{if(/^Ley 19\/2013 art\. (17\.3|20|20\.4|14)$/.test(q.r))q.r+=" · comprobada con el PDF"});
(`
#g8
Frente a la resolución sobre acceso, la reclamación ante el Consejo de Transparencia se interpone en el plazo de:|Un mes|15 días|Dos meses|Tres meses|Ley 19/2013 art. 24.2
El plazo máximo para resolver esa reclamación es de:|Tres meses|Un mes|Seis meses|20 días|Ley 19/2013 art. 24.4
Si la solicitud no identifica bien la información, se pide concretarla en un plazo de:|10 días|5 días|15 días|Un mes|Ley 19/2013 art. 19.2
A los terceros afectados se les da para alegar un plazo de:|15 días|10 días|20 días|Un mes|Ley 19/2013 art. 19.3
Las entidades privadas deben cumplir la publicidad activa si en un año reciben ayudas públicas superiores a:|100.000 euros|50.000 euros|5.000 euros en todo caso|500.000 euros|Ley 19/2013 art. 3.b
Las infracciones muy graves de buen gobierno prescriben a los:|5 años|3 años|1 año|10 años|Ley 19/2013 art. 32.1
Las infracciones leves de buen gobierno se sancionan con:|Amonestación|Destitución|Suspensión de sueldo|Multa de 6.000 euros|Ley 19/2013 art. 30.1
El Presidente del Consejo de Transparencia y Buen Gobierno tiene un mandato de:|5 años no renovable|4 años renovable|6 años renovable|3 años no renovable|Ley 19/2013 art. 37.1
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Tabla de anzuelos (Decreto 15/2011 art. 16.2), tomada de noticias.juridicas.com e iustel.com
(`
#e9
Tamaño mínimo del anzuelo para pez espada y marrajo (largo · abertura, en cm):|11,25 ± 4,25 · 4,80 ± 1,20|6,00 ± 1,50 · 2,30 ± 0,50|3,85 ± 1,15 · 1,60 ± 0,40|2,70 ± 0,07 · 1,05 ± 0,15
Tamaño mínimo del anzuelo para congrio grande, cherna y mero (largo · abertura, en cm):|6,00 ± 1,50 · 2,30 ± 0,50|11,25 ± 4,25 · 4,80 ± 1,20|3,85 ± 1,15 · 1,60 ± 0,40|2,05 ± 0,05 · 0,80 ± 0,10
Tamaño mínimo del anzuelo para merluza y besugo (largo · abertura, en cm):|3,85 ± 1,15 · 1,60 ± 0,40|6,00 ± 1,50 · 2,30 ± 0,50|2,70 ± 0,07 · 1,05 ± 0,15|2,05 ± 0,05 · 0,80 ± 0,10
Tamaño mínimo del anzuelo para lubina, sargo y pargo (largo · abertura, en cm):|2,70 ± 0,07 · 1,05 ± 0,15|3,85 ± 1,15 · 1,60 ± 0,40|2,05 ± 0,05 · 0,80 ± 0,10|6,00 ± 1,50 · 2,30 ± 0,50
Tamaño mínimo del anzuelo para faneca y maragota (largo · abertura, en cm):|2,05 ± 0,05 · 0,80 ± 0,10|2,70 ± 0,07 · 1,05 ± 0,15|3,85 ± 1,15 · 1,60 ± 0,40|1,00 ± 0,05 · 0,50 ± 0,10
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:"Decreto 15/2011 art. 16.2 · tabla contrastada en dos webs jurídicas"});return t},"");
// Decreto 135/2016 (Plan Camgal), PDF del DOG
(`
#e32
Los niveles de respuesta del Plan Camgal empiezan por la:|Alerta (situación 0)|Preemergencia (situación 1)|Vigilancia (situación 3)|Emergencia general (situación 0)|Decreto 135/2016 art. 16.1.a
En el Plan Camgal, la situación 2 corresponde a una emergencia de nivel:|Medio|Mínimo|Máximo|De alerta|Decreto 135/2016 art. 16.1.b
Cuando la emergencia supere la capacidad de respuesta de la Comunidad Autónoma se declara la:|Situación 3|Situación 0|Situación 1|Situación 2|Decreto 135/2016 art. 16.1.b
La presidencia del Plan Camgal corresponde a:|La persona titular de la consellería competente en lucha contra la contaminación marina|El delegado del Gobierno|El presidente de la Xunta|El capitán marítimo|Decreto 135/2016 art. 7.1
Una vez aprobado, el Plan Camgal tiene una vigencia de:|Cinco años|Tres años|Cuatro años|Diez años|Decreto 135/2016 art. 6.1
¿Cuál de estos es un órgano de respuesta del Plan Camgal?|El Centro de Coordinación Operativa|La Comisión Gallega de Protección Civil|El Consello Galego de Pesca|La Capitanía Marítima|Decreto 135/2016 art. 8.1
¿Cuántas personas coordinadoras de operaciones designa el Plan Camgal?|Dos: una para mar y otra para tierra|Una para mar y tierra|Tres: mar, aire y tierra|Una por cada provincia costera|Decreto 135/2016 art. 12.1
¿Quién activa el Plan Camgal?|La persona titular de la dirección del Plan|La persona titular de la presidencia del Plan|El Comité Técnico Asesor|La Delegación del Gobierno|Decreto 135/2016 art. 18.1
La base logística de lucha contra la contaminación marina está en el puerto de:|Tragove|Celeiro|Burela|Marín|Decreto 135/2016 art. 23.1
¿Cuál de estas forma parte de las unidades de apoyo del Plan Camgal?|La Unidad de Observación Próxima|El grupo de respuesta en tierra|El Comité de Dirección|El centro de mando avanzado|Decreto 135/2016 art. 14.2
¿Qué norma derogó el Decreto 135/2016?|El Decreto 155/2012|El Decreto 438/2003|El Real decreto 1695/2012|El Decreto 15/2011|Decreto 135/2016 disposición derogatoria
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// 404/2011 está derogado
Q.filter(q=>q.r==="Reg. (UE) 404/2011").forEach(q=>q.r="Marcado de artes");
// Plan Camgal (versión 2), PDF
Q.filter(q=>q.q==="En el Plan Camgal, la situación 2 corresponde a una emergencia de nivel:").forEach(q=>q.o=q.o.map(x=>x==="Máximo"?"Cero":x));
(`
#e32
La dirección del Plan Camgal corresponde al titular de:|La Subdirección General de Guardacostas de Galicia|El INTECMAR|La Capitanía Marítima|Portos de Galicia|Plan Camgal cap. III, 1.2
¿Quién coordina las operaciones en el mar en el Plan Camgal?|El titular del Servicio de Busca, Salvamento Marítimo y Lucha contra la Contaminación|El titular de la Subdirección de Coordinación Ambiental|El capitán marítimo de la zona|El director técnico del INTECMAR|Plan Camgal cap. III, 3.5
¿A quién corresponde la coordinación de operaciones en tierra?|Al titular de la Subdirección de Coordinación Ambiental|Al alcalde del municipio afectado|Al titular del Servicio de Busca y Salvamento|Al subdelegado del Gobierno|Plan Camgal cap. III, 3.4
El centro de mando avanzado en el mar lo dirige, en principio:|El jefe de sección de Seguridad Marítima|El presidente del Plan|El jefe del Servicio de Intervención Ambiental|El capitán marítimo|Plan Camgal cap. III, 5.4
La Unidad de Observación Próxima, que predice la deriva del vertido, depende técnicamente de:|INTECMAR|Meteogalicia|Sasemar|CETMAR|Plan Camgal cap. III, 6.2
¿Qué unidad de apoyo del Plan Camgal tiene carácter permanente?|La Unidad de Documentación y Apoyo Científico|El Gabinete de comunicación|La Unidad de Observación Próxima|La Unidad de logística|Plan Camgal cap. III, 6.3
¿En cuántas zonas divide el litoral el Plan Camgal?|Cinco|Tres|Cuatro|Siete|Plan Camgal cap. I, 3.1
En las zonas del Plan Camgal, la zona 4 corresponde a:|La ría de Arousa|Las rías de Pontevedra y Vigo|Las rías de Ferrol y A Coruña|La ría de Muros-Noia|Plan Camgal cap. I, 3.1
El teléfono de la Sala de Operaciones de Guardacostas de Galicia que recoge el Plan Camgal es:|981 54 40 70|981 76 73 20|900 202 202|986 29 21 11|Plan Camgal cap. IV, 5.1
La fase de alerta del Plan Camgal se activa cuando se da la:|Situación 0|Situación 1|Situación 2|Situación 3|Plan Camgal cap. IV, 2
El modelo para el aviso inicial de un suceso de contaminación es el:|POLREP|SCAT|NEBA|EPI|Plan Camgal cap. IV, 5.1
La técnica SCAT sirve para:|Evaluar la línea de costa afectada|Predecir la deriva en mar abierto|Gestionar las compensaciones económicas|Identificar al buque contaminador|Plan Camgal cap. V, 5.2
El análisis NEBA se utiliza para:|Elegir la técnica de respuesta según los beneficios ambientales netos|Calcular las multas|Predecir el viento|Registrar las comunicaciones|Plan Camgal cap. V, 2.3
En el análisis de riesgos del Plan Camgal se estudian dos factores:|Peligro y vulnerabilidad|Coste y beneficio|Viento y marea|Magnitud y duración|Plan Camgal cap. II, 2
Los ejercicios de notificación del Plan Camgal no superan las:|Dos horas|Cuatro horas|Ocho horas|Doce horas|Plan Camgal cap. VI, 3.1.1
El programa de entrenamiento del Plan Camgal se elabora:|Anualmente|Cada dos años|Cada cinco años|Solo tras una emergencia|Plan Camgal cap. VI, 3.2
Los planes locales de contingencia los elabora y aprueba:|La administración local|La Capitanía Marítima|Portos de Galicia|La Delegación del Gobierno|Plan Camgal cap. VII, 2
Los planes interiores marítimos de los puertos autonómicos los elabora:|Portos de Galicia|La autoridad portuaria estatal|Cada ayuntamiento|La Capitanía Marítima|Plan Camgal cap. VII, 2
El texto revisado del Plan Camgal se aprueba por:|Acuerdo del Consello de la Xunta|Orden de la Consellería|Resolución de la Delegación del Gobierno|Ley del Parlamento de Galicia|Plan Camgal cap. VIII, 2.2
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Reg 1224/2009 consolidado a 10/01/2026
Q.filter(q=>q.r==="Reg. (CE) 1224/2009"||q.r==="Reg. (CE) 1224/2009 art. 92"||q.r==="Reg. (CE) 1224/2009 art. 14"||q.r==="Reg. (CE) 1224/2009 art. 23").forEach(q=>q.r+=" · comprobada con el PDF");
(`
#e23
La nota de venta se envía a la autoridad competente en las:|48 horas siguientes a la primera venta|24 horas siguientes|72 horas siguientes|2 semanas siguientes|Reg. (CE) 1224/2009 art. 62.1
Según el reglamento de control, los productos de la pesca se registran o venden por primera vez en:|Una lonja, o a compradores autorizados u organizaciones de productores|Cualquier establecimiento minorista|Solo en una lonja, sin excepciones|El propio buque a particulares|Reg. (CE) 1224/2009 art. 59.1
Sin registrarse como comprador, un consumidor puede adquirir en primera venta, para consumo privado, hasta:|10 kg por consumidor y día|5 kg por día|30 kg por día|50 kg por semana|Reg. (CE) 1224/2009 art. 59.3
¿Quién responde de la exactitud de la nota de venta?|El comprador registrado, la lonja o la organización de productores|El armador en todo caso|El transportista|La cofradía del puerto base|Reg. (CE) 1224/2009 art. 62.1
#e3
La declaración de desembarque se envía, como regla, en un plazo de:|24 horas desde que finaliza el desembarque|48 horas desde que se atraca|4 horas antes de llegar|7 días desde la venta|Reg. (CE) 1224/2009 art. 24.1
Si el producto desembarcado se almacena para venderlo más tarde, debe presentarse:|Una declaración de recogida, en las 24 horas siguientes al desembarque|Solo la nota de venta, al vender|Un certificado de captura|Una declaración de transbordo|Reg. (CE) 1224/2009 art. 66.1
Los productos transportados antes de su primera venta deben ir acompañados de:|Un documento de transporte|La licencia de pesca original|El rol del buque|Un certificado de navegabilidad|Reg. (CE) 1224/2009 art. 68.1
#e15
La licencia o el derecho a ejercer de capitán se suspende automáticamente al alcanzar:|18 puntos|12 puntos|9 puntos|36 puntos|Reg. (CE) 1224/2009 art. 92.6
La primera suspensión por acumulación de puntos dura como mínimo:|Dos meses|Un mes|Cuatro meses|Un año|Reg. (CE) 1224/2009 art. 92.6
En una misma inspección, por varias infracciones graves se asignan como máximo:|12 puntos|18 puntos|6 puntos|36 puntos|Reg. (CE) 1224/2009 art. 92.5
Se suprimen todos los puntos si no se comete otra infracción grave en:|Tres años|Un año|Dos años|Cinco años|Reg. (CE) 1224/2009 art. 92.8
#e29
Los productos de la pesca y la acuicultura deben ser trazables:|Desde la captura o recolección hasta la venta al por menor|Solo desde la primera venta|Solo hasta la lonja|Solo si se exportan|Reg. (CE) 1224/2009 art. 58.1
A efectos de trazabilidad, los operadores disponen los productos en:|Lotes|Mareas|Cuotas|Palés homologados|Reg. (CE) 1224/2009 art. 58.1
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Consolidados: 1005/2008, 1380/2013, 1379/2013, 178/2002, 853/2004
Q.filter(q=>q.r&&/(1005\/2008|1380\/2013|1379\/2013|178\/2002|853\/2004)/.test(q.r)&&!q.r.includes("comprobada")).forEach(q=>q.r+=" · comprobada con el PDF");
(`
#e31
Los buques de terceros países deben notificar su llegada a un puerto designado de la UE con una antelación mínima de:|Tres días hábiles|24 horas|4 horas|Siete días naturales|Reg. (CE) 1005/2008 art. 6.1
La Lista de la Unión de buques de pesca INDNR la elabora:|La Comisión Europea|Cada Estado de abanderamiento|El Consejo de Ministros español|La Agencia Europea de Seguridad Alimentaria|Reg. (CE) 1005/2008 art. 27.1
Hasta el 31 de diciembre de 2032, los Estados pueden restringir la pesca a las flotas tradicionales en las aguas situadas hasta:|12 millas desde las líneas de base|6 millas|24 millas|200 millas|Reg. (UE) 1380/2013 art. 5.2
Si un Estado establece concesiones de pesca transferibles, debe:|Mantener un registro de esas concesiones|Suprimir la licencia de pesca|Ceder su cuota a la Comisión|Prohibir la venta de buques|Reg. (UE) 1380/2013 art. 21
#e8
Toda organización de productores debe presentar a la autoridad competente:|Un plan de producción y comercialización|Un plan de salvamento|Un plan de contingencia por contaminación|Un plan marisquero anual|Reg. (UE) 1379/2013 art. 28.1
¿Cuál es un objetivo de las organizaciones de productores pesqueros?|Evitar y reducir las capturas no deseadas|Fijar los TAC|Sancionar la pesca ilegal|Expedir licencias de pesca|Reg. (UE) 1379/2013 art. 7.1
#e29
¿Cuál de estos datos es voluntario, y no obligatorio, en la etiqueta de un pescado?|La fecha de captura|La denominación comercial y el nombre científico|El método de producción|La categoría de arte de pesca|Reg. (UE) 1379/2013 arts. 35 y 39
La Autoridad creada por el Reglamento 178/2002 es la:|Autoridad Europea de Seguridad Alimentaria|Agencia Europea de Control de la Pesca|Agencia Europea de Seguridad Marítima|Autoridad Europea de Medio Ambiente|Reg. (CE) 178/2002 art. 22
Se considera que un alimento no es seguro cuando es nocivo para la salud o:|No apto para el consumo humano|No lleva precio|Es importado|Ha sido congelado|Reg. (CE) 178/2002 art. 14.2
#e27
El límite de toxinas paralizantes (PSP) en bivalvos vivos es, por kilogramo, de:|800 microgramos equivalentes de saxitoxina|160 microgramos|20 miligramos|3,75 miligramos|Reg. (CE) 853/2004 anexo III sección VII cap. V
El límite de toxinas amnésicas (ASP) en bivalvos vivos es, por kilogramo, de:|20 miligramos de ácido domoico|800 microgramos|160 microgramos|3,75 miligramos|Reg. (CE) 853/2004 anexo III sección VII cap. V
El límite de ácido ocadaico y dinofisistoxinas en bivalvos vivos es, por kilogramo, de:|160 microgramos de equivalentes|800 microgramos|20 miligramos|3,75 miligramos|Reg. (CE) 853/2004 anexo III sección VII cap. V
#e3
Los productos de la pesca congelados deben mantenerse, como regla, a una temperatura no superior a:|−18 °C|−9 °C|−12 °C|0 °C|Reg. (CE) 853/2004 anexo III sección VIII cap. VII
Para matar parásitos distintos de los trematodos, se congela todo el producto a −20 °C como mínimo durante:|24 horas|12 horas|15 horas|48 horas|Reg. (CE) 853/2004 anexo III sección VIII cap. III
Antes de ponerse en el mercado, los productos de la pesca deben someterse, para detectar parásitos visibles, a:|Un examen visual|Un análisis genético|Una irradiación|Una cocción previa|Reg. (CE) 853/2004 anexo III sección VIII cap. V
Los pescados de la familia Tetraodontidae (pez globo):|No pueden ponerse en el mercado|Se venden solo congelados|Se venden con etiqueta de aviso|Solo pueden venderse en lonja|Reg. (CE) 853/2004 anexo III sección VIII cap. V
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,70),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");
// Consolidado 2019/1241 (01.01.2026) y Reg. de Ejecución 2025/2196
Q.filter(q=>q.r&&/2019\/1241/.test(q.r)&&!q.r.includes("comprobada")).forEach(q=>q.r+=" · comprobada con el PDF");
(`
#e9
Las redes de enmalle de fondo y trasmallos no pueden calarse, como regla, en fondos de más de:|200 metros|50 metros|500 metros|1.000 metros|Reg. (UE) 2019/1241 art. 9.6
¿Para cuál de estas especies está prohibido usar redes de enmalle de fondo y trasmallos?|Atún blanco (bonito del norte)|Merluza|Rape|Salmonete|Reg. (UE) 2019/1241 art. 9.4
En las divisiones CIEM 8c y 9, la malla mínima de referencia de las redes fijas es de:|80 mm|60 mm|120 mm|220 mm|Reg. (UE) 2019/1241 anexo VII parte B
En las redes de enmalle de fondo para merluza en aguas de menos de 600 m, el tiempo máximo de inmersión es de:|24 horas|12 horas|48 horas|72 horas|Reg. (UE) 2019/1241 anexo VII parte C punto 4
#e10
En las aguas suroccidentales, la malla mínima de referencia de las artes de arrastre es, como regla, de:|70 mm|40 mm|100 mm|120 mm|Reg. (UE) 2019/1241 anexo VII parte B
En la división CIEM 8c está prohibida la pesca dirigida a la anchoa con:|Redes de arrastre pelágico|Redes de cerco con jareta|Cualquier arte|Líneas de mano|Reg. (UE) 2019/1241 anexo VII parte C punto 3
#e4
Los bogavantes, langostas, moluscos bivalvos y gasterópodos con talla mínima deben desembarcarse:|Enteros|Sin cabeza|Solo las colas o la carne|Cocidos|Reg. (UE) 2019/1241 art. 13.4
Si una especie puede medirse de varias formas, el ejemplar cumple la talla cuando:|Cualquiera de las medidas alcanza el mínimo|Todas las medidas alcanzan el mínimo|La media alcanza el mínimo|Lo decide el comprador|Reg. (UE) 2019/1241 art. 13.3
En las aguas suroccidentales, la talla mínima de la cigala en longitud total es de:|70 mm|85 mm|120 mm|37 mm|Reg. (UE) 2019/1241 anexo VII parte A
La talla mínima de la anchoa en las aguas suroccidentales, fuera de la subzona 9 y zona CPACO 34.1.2, es de:|12 cm|9 cm|11 cm|15 cm|Reg. (UE) 2019/1241 anexo VII parte A
#e13
La pesca submarina recreativa con fusil solo se permite:|Sin escafandra autónoma y entre el alba y el ocaso|Con botella y de día|Sin botella y también de noche|Con botella y con foco|Reg. (UE) 2019/1241 art. 7.1.g
#e16
En un buque pesquero de la UE de 17 metros o más, la altura mínima de las letras y números de matrícula en el casco es de:|45 cm|25 cm|15 cm|60 cm|Reg. de Ejecución (UE) 2025/2196 art. 7.1
En un buque pesquero de más de 10 y menos de 17 metros, la altura mínima de las letras y números de matrícula es de:|25 cm|45 cm|10 cm|35 cm|Reg. de Ejecución (UE) 2025/2196 art. 7.1
Los colores de contraste para el marcado exterior de los buques pesqueros son:|Blanco y negro|Rojo y blanco|Amarillo y negro|Azul y blanco|Reg. de Ejecución (UE) 2025/2196 art. 7.1
#e9
En los artes pasivos de más de una milla náutica, las etiquetas de identificación se repiten a intervalos de no más de:|Una milla náutica|500 metros|Cinco millas náuticas|100 metros|Reg. de Ejecución (UE) 2025/2196 art. 12.2
Las boyas de señalización de los extremos de un arte pasivo (fuera de 12 millas) no pueden ser de color:|Rojo ni verde|Amarillo ni naranja|Blanco ni negro|Azul ni amarillo|Reg. de Ejecución (UE) 2025/2196 art. 16.3
Las luces de las boyas de señalización de los extremos de un arte pasivo (fuera de 12 millas) son:|Amarillas, con un destello cada cinco segundos|Rojas fijas|Verdes, con un destello cada segundo|Blancas fijas|Reg. de Ejecución (UE) 2025/2196 art. 16.4
En un arte pasivo calado fuera de 12 millas, la boya de extremo del sector oeste lleva:|Dos banderas y dos luces|Una bandera y una luz|Tres banderas sin luces|Solo un reflector radar|Reg. de Ejecución (UE) 2025/2196 art. 17
Los cabos que unen las boyas al arte pasivo (fuera de 12 millas) deben:|Mantenerse hundidos, sin llegar a la superficie|Flotar para verse bien|Ser de color rojo|Medir al menos una milla|Reg. de Ejecución (UE) 2025/2196 art. 15.1
#e15
Entre el 10 de enero de 2026 y el 10 de julio de 2027, el dispositivo de localización transmite la posición, como regla, al menos cada:|Dos horas|Diez minutos|Seis horas|Veinticuatro horas|Reg. de Ejecución (UE) 2025/2196 art. 23.1
A partir del 10 de julio de 2027, el dispositivo de localización transmitirá la posición, como regla, al menos cada:|30 minutos|Dos horas|Cuatro horas|24 horas|Reg. de Ejecución (UE) 2025/2196 art. 23.1
El capitán puede apagar el dispositivo de localización:|En puerto o lugar de desembarque, avisando antes al centro de seguimiento|En cualquier momento sin avisar|Mientras está faenando|Durante el regreso a puerto sin más|Reg. de Ejecución (UE) 2025/2196 art. 22.2
El reglamento de ejecución que sustituyó al 404/2011 sobre control pesquero es el:|2025/2196|2019/1241|2023/2842|1005/2008|Reg. de Ejecución (UE) 2025/2196
#e22
Antes de abandonar el puerto, el capitán de un buque de captura de 12 metros o más debe enviar al centro de seguimiento:|Un informe de salida|Una nota de venta|Una declaración de desembarque|Un certificado de captura|Reg. de Ejecución (UE) 2025/2196 art. 27.2 y 27.5
#e30
La firma del informe de inspección por el operador inspeccionado:|Equivale a reconocer el informe, no a aceptar su contenido|Supone admitir la infracción|Impide recurrir|No puede pedirse nunca|Reg. de Ejecución (UE) 2025/2196 art. 37.3
Si el operador inspeccionado se niega a firmar el informe, el inspector:|Lo anota en las observaciones del informe|Anula la inspección|Firma en su nombre|Retiene el buque hasta que firme|Reg. de Ejecución (UE) 2025/2196 art. 37.2
Los datos de los informes de vigilancia e inspección se conservan en la base de datos al menos:|Tres años|Seis meses|Un año|Diez años|Reg. de Ejecución (UE) 2025/2196 art. 35.4
Los inspectores de la Unión remiten el informe de inspección completo a las autoridades en un plazo de:|Siete días|24 horas|Un mes|Tres meses|Reg. de Ejecución (UE) 2025/2196 art. 42.3
#e14
Si se vende un buque o una licencia con puntos por infracciones graves, el titular debe:|Informar al futuro titular de los puntos que siguen asignados|Borrar los puntos antes de la venta|Callarlos, porque son personales|Pagar una multa para anularlos|Reg. de Ejecución (UE) 2025/2196 art. 45
`).trim().split("\n").reduce((t,l)=>{if(l[0]==="#")return l.slice(1);const p=l.split("|");Q.push({id:t+"-v-"+p[0].slice(0,110),t,q:p[0],o:p.slice(1,5),r:p[5]+" · comprobada con el PDF"});return t},"");

/* Revisión 14-12-2026: contrastadas con los textos legales */
(function(){
const FIX={
 ["e5-El instrumento que ordena la a"]:{q:"El instrumento que ordena la actividad marisquera de una entidad es:",ok:"El plan de gestión",r:"Ley 11/2008 arts. 4.13 y 42 (antes «plan de explotación»)"},
 ["e5-El plan de explotaci\u00f3n suele fijar:"]:{q:"Un plan de gestión incluye, según la ley gallega:",ok:"Medidas técnicas, horarios y, en su caso, límites de capturas y esfuerzo",r:"Ley 11/2008 art. 4.13"}
};
const V=new Set(["g1-Valores superiores del ordenam", "g1-La competencia sobre legislaci", "g1-El derecho a la igualdad ante ", "g2-\u00bfC\u00f3mo define a Galicia el Esta", "g2-La pesca en r\u00edas y aguas inter", "g3-Si la norma no fija plazo para", "g3-Al contar plazos en d\u00edas h\u00e1bil", "g3-Plazo para subsanar una solici", "g3-Plazo del recurso de alzada co", "g4-\u00bfCu\u00e1l es una clase de personal", "g4-Para acceder al subgrupo C1 se", "g5-Edad m\u00ednima para consentir por", "g5-\u00bfQui\u00e9n est\u00e1 sujeto al deber de", "g6-Una norma aparentemente neutra", "g6-Las medidas temporales para co", "g7-Se reconoce discapacidad a efe", "g7-La condici\u00f3n de entornos y ser", "g8-Publicar informaci\u00f3n de oficio", "g9-El primer principio de la acci", "g9-Los equipos de protecci\u00f3n indi", "g9-Ante un riesgo grave e inminen", "u3-\u00bfQui\u00e9n tiene con car\u00e1cter gene", "f1-La Ley 4/2019 de Galicia regul", "f2-La competencia de un \u00f3rgano ad", "f2-\u00bfCu\u00e1l es un principio de la po", "f3-En la Xunta, son \u00f3rganos super", "f4-La LO 1/2004 act\u00faa contra la v", "e1-La conseller\u00eda con competencia", "e2-El Servizo de Gardacostas se c", "e2-En el desempe\u00f1o de sus funcion", "e3-La primera venta de productos ", "e4-Peso m\u00ednimo del pulpo en Galic", "e5-El instrumento que ordena la a", "e6-Para ejercer el marisqueo o la", "e8-Las cofrad\u00edas de pescadores so", "e9-El palangre es un arte de:", "e9-El trasmallo se caracteriza po", "e9-La jareta, que cierra la red p", "e10-La parte final de la red de ar", "e11-La nasa es un arte:", "e13-Las capturas de la pesca recre", "e14-La ley gallega clasifica las i", "e14-La responsabilidad sancionador", "e16-La potencia de los motores se ", "e18-La entidad que gestiona los pu", "e19-Anchura m\u00e1xima del mar territo", "e19-La zona econ\u00f3mica exclusiva ll", "e19-Las aguas situadas hacia tierr", "e23-La funci\u00f3n principal de una lo", "e25-La ley de pesca de Galicia es ", "e26-La ley estatal de pesca sosten", "e28-La ley que regula el dominio p", "e28-\u00bfForman parte del dominio p\u00fabl", "e30-Los hechos constatados por fun", "e32-El convenio internacional cont", "e32-El plan CAMGAL trata sobre:", "g1-Espa\u00f1a se constituye en:", "g1-La forma pol\u00edtica del Estado espa\u00f1ol es:", "g1-La soberan\u00eda nacional reside en:", "g1-La detenci\u00f3n preventiva no puede superar:", "g1-El T\u00edtulo VIII trata de:", "g1-El Estado se organiza territorialmente en:", "g1-El alto comisionado de las Cortes para defender los derechos", "g1-La dignidad de la persona es fundamento del orden pol\u00edtico s", "g2-El gallego es, seg\u00fan el Estatuto:", "g2-El territorio de Galicia comprende:", "g2-El Parlamento de Galicia se elige por un plazo de:", "g2-El n\u00famero de diputados del Parlamento de Galicia est\u00e1 entre:", "g2-El presidente de la Xunta es elegido por:", "g2-El presidente de la Xunta es nombrado por:", "g2-El Parlamento de Galicia ejerce:", "g2-La competencia del art. 27 del Estatuto es:", "g3-El acto dictado prescindiendo total y absolutamente del proc", "g3-Una infracci\u00f3n del ordenamiento que no sea causa de nulidad ", "g3-La notificaci\u00f3n debe cursarse desde que se dicta el acto en:", "g3-Una notificaci\u00f3n electr\u00f3nica se entiende rechazada si no se ", "g3-\u00bfQui\u00e9n est\u00e1 obligado a relacionarse electr\u00f3nicamente?", "g3-Los procedimientos pueden iniciarse:", "g3-La tramitaci\u00f3n simplificada debe resolverse, como regla, en:", "g3-Plazo m\u00e1ximo para resolver un recurso de reposici\u00f3n:", "g3-Plazo m\u00e1ximo para resolver un recurso de alzada:", "g4-El acceso al empleo p\u00fablico se rige por los principios de:", "g4-Quien desempe\u00f1a funciones permanentes con nombramiento legal", "g4-El personal eventual realiza funciones de:", "g4-Las faltas disciplinarias muy graves prescriben a los:", "g4-Las faltas disciplinarias leves prescriben a los:", "g4-No es causa de p\u00e9rdida de la condici\u00f3n de funcionario:", "g4-El sistema selectivo que solo valora m\u00e9ritos es:", "g5-La autoridad estatal de control en protecci\u00f3n de datos es:", "g5-Recoger solo los datos necesarios es el principio de:", "g5-Los datos de salud son:", "g5-Plazo general para responder a un ejercicio de derechos:", "g5-Una brecha de seguridad se notifica a la autoridad, si es po", "g5-En las autoridades p\u00fablicas, el delegado de protecci\u00f3n de da", "g5-La desconexi\u00f3n digital es un derecho reconocido a:", "g6-Un comportamiento de naturaleza sexual que atenta contra la ", "g6-El trato desfavorable por embarazo o maternidad es:", "g6-La composici\u00f3n equilibrada supone que cada sexo no supere el", "g6-La norma gallega de 2023 sobre igualdad es la:", "g6-Integrar la perspectiva de g\u00e9nero en todas las pol\u00edticas se ", "g7-El dise\u00f1o de productos y entornos utilizable por todas las p", "g7-La adaptaci\u00f3n para un caso concreto que no impone carga desp", "g7-La cuota de reserva en empresas de 50 o m\u00e1s trabajadores es ", "g7-El poder de la persona para decidir sobre su propia existenc", "g8-La ley gallega de transparencia y buen gobierno es la:", "g9-La posibilidad de que un trabajador sufra un da\u00f1o derivado d", "g9-El coste de las medidas de seguridad:", "g9-La vigilancia de la salud es, como regla:", "g9-La representaci\u00f3n de los trabajadores en prevenci\u00f3n la ejerc", "g9-El Comit\u00e9 de Seguridad y Salud se constituye a partir de:", "g9-El instrumento inicial para planificar la prevenci\u00f3n es:", "g9-La formaci\u00f3n preventiva debe impartirse:", "u2-El principio de primac\u00eda implica que el derecho de la UE:", "u2-El art\u00edculo de la Constituci\u00f3n que permiti\u00f3 la adhesi\u00f3n es e", "u3-El mandato de la Comisi\u00f3n es de:", "u3-La presidencia del Consejo de la UE rota cada:", "u3-El Tribunal de Justicia tiene su sede en:", "u3-El BCE tiene su sede en:", "u3-El control de las cuentas de la Uni\u00f3n corresponde a:", "u4-El turismo es un \u00e1mbito de competencia:", "f1-La Ley 4/2019 se aplica principalmente a:", "f1-El acceso electr\u00f3nico a servicios se canaliza a trav\u00e9s de:", "f1-La firma electr\u00f3nica sirve para:", "f2-La avocaci\u00f3n consiste en que un \u00f3rgano superior:", "f2-No puede delegarse:", "f2-La delegaci\u00f3n de firma:", "f2-Tener inter\u00e9s personal en un asunto es causa de:", "f2-Las infracciones muy graves prescriben, si la ley no dice ot", "f2-La responsabilidad patrimonial de la Administraci\u00f3n exige da", "f3-La Ley 16/2010 regula:", "f3-Las direcciones generales son \u00f3rganos:", "f4-La violencia de g\u00e9nero de la LO 1/2004 incluye:", "f4-El T\u00edtulo I de la LO 1/2004 trata de:", "f4-La publicidad que usa la imagen de la mujer de forma vejator", "f4-Las medidas de sensibilizaci\u00f3n alcanzan a los \u00e1mbitos:", "e1-Las competencias auton\u00f3micas sobre marisqueo en Galicia las ", "e1-La estructura org\u00e1nica de una conseller\u00eda se aprueba por:", "e1-El m\u00e1ximo responsable de la Conseller\u00eda do Mar es:", "e2-Las escalas del Servizo de Gardacostas incluyen:", "e2-La escala operativa tiene las especialidades de:", "e2-Entre las funciones del Servizo est\u00e1:", "e3-Antes de ir a consumo, un bivalvo de zona B debe:", "e4-La finalidad principal de las tallas m\u00ednimas es:", "e5-Un banco natural es:", "e5-El plan de explotaci\u00f3n suele fijar:", "e7-Para instalar un cultivo en dominio p\u00fablico se necesita:", "e8-Las cofrad\u00edas pueden agruparse en:", "e9-Un arte de enmalle captura porque el pez:", "e9-La l\u00ednea madre y las brazoladas son partes del:", "e11-El cebo en una nasa sirve para:", "e12-Para ejercer como mariscador a pie se necesita:", "e13-La pesca recreativa en Galicia requiere:", "e13-La pesca recreativa tiene como finalidad:", "e14-Pescar con explosivos o sustancias t\u00f3xicas es:", "e14-La prescripci\u00f3n supone:", "e14-Adem\u00e1s de multa, puede imponerse como sanci\u00f3n accesoria:", "e14-Antes de sancionar es obligatorio:", "e15-La agencia europea que coordina el control pesquero es:", "e16-La potencia del motor se limita para:", "e18-Los puertos de inter\u00e9s general son competencia:", "e19-La zona contigua se extiende hasta:", "e19-En la ZEE el Estado ribere\u00f1o tiene:", "e19-En el mar territorial los buques extranjeros gozan de:", "e19-La plataforma continental se refiere a:", "e20-La banda de estribor lleva de noche luz:", "e20-Un arrastrero faenando exhibe luces todo horizonte:", "e20-Un pesquero no arrastrero faenando exhibe:", "e22-El transbordo es:", "e22-El diario de pesca lo cumplimenta:", "e22-En el diario figura:", "e24-Las aguas exteriores son las situadas:", "e24-La competencia sobre pesca en aguas exteriores es:", "e25-La Ley 11/2008 se refiere a:", "e25-Sus principios incluyen:", "e25-La veda es:", "e26-La Ley 5/2023 sustituy\u00f3 principalmente a la:", "e26-La ley estatal de pesca regula sobre todo:", "e26-La ley estatal de 2023 pone el acento en:", "e27-La toxina PSP produce intoxicaci\u00f3n:", "e27-La toxina ASP (\u00e1cido domoico) produce:", "e28-La servidumbre de protecci\u00f3n mide, como regla:", "e28-La servidumbre de tr\u00e1nsito es, como regla, de:", "e28-La zona de influencia tiene una anchura m\u00ednima de:", "e28-El uso com\u00fan de la playa es:", "e29-Tambi\u00e9n debe indicarse la:", "e29-Para pescado capturado se informa adem\u00e1s de:", "e31-El reparto de un TAC entre Estados sigue el principio de:", "e31-La obligaci\u00f3n de desembarque exige:", "e31-El objetivo de explotaci\u00f3n de la PPC es:", "e31-En las 12 millas los Estados pueden:", "e32-El anexo I de MARPOL trata de:", "e32-El anexo V de MARPOL trata de:", "e32-El anexo IV de MARPOL trata de:", "e32-Arrojar pl\u00e1sticos al mar desde un buque est\u00e1:"]), IG=new Set(["g6-El trato desfavorable por embarazo o maternidad es:", "g6-Integrar la perspectiva de g\u00e9nero en todas las pol\u00edticas se ", "g6-La composici\u00f3n equilibrada supone que cada sexo no supere el", "g6-Las medidas temporales para co", "g6-Un comportamiento de naturaleza sexual que atenta contra la ", "g6-Una norma aparentemente neutra"]);
Q.forEach(x=>{const f=FIX[x.id];if(f){x.q=f.q;x.o[0]=f.ok;x.r=f.r}
 if(V.has(x.id)&&!/comprobada|contrastad/.test(x.r))x.r+=IG.has(x.id)?" · contrastada con la Ley 7/2023":" · comprobada con el PDF"});
})();

/* Segunda revisión: Decreto 8/2014, Ley 1/1983 y Reglamento 2019/627 */
(function(){const V=new Set(["e8-El m\u00e1ximo cargo representativo", "f3-Las conseller\u00edas se crean o suprimen por:", "e3-De una zona A los bivalvos pueden:", "e8-El \u00f3rgano m\u00e1ximo de gobierno de una cofrad\u00eda es:", "e8-El \u00f3rgano de gesti\u00f3n y administraci\u00f3n de una cofrad\u00eda es:"]);
Q.forEach(x=>{if(V.has(x.id)&&!/comprobada|contrastad/.test(x.r))x.r+=" · comprobada con el PDF"})})();

/* Tercera revisión: radio y socorro (Operador Restringido SMSSM, temario PY, Manual de Formación a bordo) */
(function(){const V=new Set(["e20-El canal VHF de socorro, urgen", "e20-La señal radiotelefónica de so", "e20-Al abandonar el buque, la radi", "e20-La radiobaliza por satélite transmite en:", "e20-El respondedor SART facilita la localización mediante:", "e20-La orden de abandono del buque la da:", "e20-El principal riesgo para un náufrago en aguas frías es:"]);
Q.forEach(x=>{if(V.has(x.id)&&!/comprobada|contrastad/.test(x.r))x.r+=" · comprobada con el manual de SMSSM"})})();

/* Preguntas nuevas de radio y socorro (Operador Restringido SMSSM + temario PY) */
(function(){const N=[{"id":"e20-r-La señal de urgencia en radiotelefonía es:","t":"e20","q":"La señal de urgencia en radiotelefonía es:","o":["PAN PAN","MAYDAY","SÉCURITÉ","SILENCE"],"r":"Manual SMSSM; temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-La señal de seguridad en radiotelefonía es:","t":"e20","q":"La señal de seguridad en radiotelefonía es:","o":["SÉCURITÉ","PAN PAN","MAYDAY","PRUDENCE"],"r":"Manual SMSSM; temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-La señal de socorro se pronuncia:","t":"e20","q":"La señal de socorro se pronuncia:","o":["Tres veces seguidas","Una vez","Dos veces","Cinco veces"],"r":"Manual SMSSM (llamada de socorro) · comprobada con el manual de SMSSM"},{"id":"e20-r-El orden de prioridad de las comunicaciones, de ma","t":"e20","q":"El orden de prioridad de las comunicaciones, de mayor a menor, es:","o":["Socorro, urgencia y seguridad","Seguridad, urgencia y socorro","Urgencia, socorro y seguridad","Socorro, seguridad y urgencia"],"r":"Temario PY 4.4 · comprobada con el manual de SMSSM"},{"id":"e20-r-Un buque que oye un socorro sin respuesta y retran","t":"e20","q":"Un buque que oye un socorro sin respuesta y retransmite la llamada usa:","o":["MAYDAY RELAY","MAYDAY MAYDAY MAYDAY solo","PAN PAN RELAY","SÉCURITÉ RELAY"],"r":"Manual SMSSM (Mayday Relay) · comprobada con el manual de SMSSM"},{"id":"e20-r-El fin del tráfico de socorro se anuncia con:","t":"e20","q":"El fin del tráfico de socorro se anuncia con:","o":["SILENCE FINI","SILENCE MAYDAY","PRUDENCE","VA"],"r":"Manual SMSSM · comprobada con el manual de SMSSM"},{"id":"e20-r-Para reanudar el tráfico de forma restringida se e","t":"e20","q":"Para reanudar el tráfico de forma restringida se emplea:","o":["PRUDENCE","SILENCE FINI","MAYDAY","ROMEO"],"r":"Manual SMSSM · comprobada con el manual de SMSSM"},{"id":"e20-r-El canal 70 de VHF se reserva para:","t":"e20","q":"El canal 70 de VHF se reserva para:","o":["La llamada selectiva digital (LSD)","Hablar en fonía","La pesca profesional","Los boletines meteorológicos"],"r":"Temario PY 4.2 · comprobada con el manual de SMSSM"},{"id":"e20-r-La frecuencia del canal 16 es:","t":"e20","q":"La frecuencia del canal 16 es:","o":["156,800 MHz","156,525 MHz","156,300 MHz","156,650 MHz"],"r":"Manual SMSSM; temario PY · comprobada con el manual de SMSSM"},{"id":"e20-r-La frecuencia de socorro en fonía en ondas medias ","t":"e20","q":"La frecuencia de socorro en fonía en ondas medias es:","o":["2.182 kHz","2.187,5 kHz","518 kHz","406 MHz"],"r":"Temario PY 4.2 · comprobada con el manual de SMSSM"},{"id":"e20-r-El NAVTEX internacional emite en:","t":"e20","q":"El NAVTEX internacional emite en:","o":["518 kHz","2.182 kHz","156,8 MHz","406 MHz"],"r":"Manual SMSSM (NAVTEX) · comprobada con el manual de SMSSM"},{"id":"e20-r-El canal 13 de VHF se destina a:","t":"e20","q":"El canal 13 de VHF se destina a:","o":["Seguridad de la navegación entre barcos","Correspondencia pública","Pesca profesional","Llamada selectiva digital"],"r":"Manual SMSSM; temario PY · comprobada con el manual de SMSSM"},{"id":"e20-r-La zona marítima A1 es la cubierta por:","t":"e20","q":"La zona marítima A1 es la cubierta por:","o":["Al menos una estación costera de VHF con alerta LSD continua","Un satélite geoestacionario","Las ondas cortas (HF)","Cualquier estación de ondas medias"],"r":"Temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-La zona marítima A3 es la cubierta por:","t":"e20","q":"La zona marítima A3 es la cubierta por:","o":["Un satélite geoestacionario de Inmarsat, excluidas A1 y A2","Una estación costera de VHF","Una estación costera de MF","Ningún sistema"],"r":"Temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-La zona marítima A2 es la cubierta por:","t":"e20","q":"La zona marítima A2 es la cubierta por:","o":["Estaciones costeras de ondas medias (MF), excluida la A1","Estaciones de VHF","Satélites Inmarsat","Satélites polares"],"r":"Temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-El MMSI está formado por:","t":"e20","q":"El MMSI está formado por:","o":["Nueve dígitos","Seis dígitos","Doce dígitos","Tres dígitos"],"r":"Temario PY 4.3 · comprobada con el manual de SMSSM"},{"id":"e20-r-Las tres primeras cifras del MMSI de un buque iden","t":"e20","q":"Las tres primeras cifras del MMSI de un buque identifican:","o":["El país de abanderamiento (MID)","El armador","El tipo de buque","El puerto base"],"r":"Temario PY 4.3 · comprobada con el manual de SMSSM"},{"id":"e20-r-El MID asignado a España es:","t":"e20","q":"El MID asignado a España es:","o":["224","232","247","205"],"r":"Temario PY 4.3 · comprobada con el manual de SMSSM"},{"id":"e20-r-Las señales de prueba de un transmisor no deben du","t":"e20","q":"Las señales de prueba de un transmisor no deben durar más de:","o":["10 segundos","1 minuto","30 segundos","5 minutos"],"r":"Manual SMSSM; temario PY 4.3 · comprobada con el manual de SMSSM"},{"id":"e20-r-Si se envía por error una alerta de socorro, hay q","t":"e20","q":"Si se envía por error una alerta de socorro, hay que:","o":["Cancelarla y avisar enseguida a una costera o al centro de salvamento","Apagar el equipo y no decir nada","Esperar a que alguien responda","Repetir la alerta"],"r":"Temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-La potencia máxima de un transmisor de VHF a bordo","t":"e20","q":"La potencia máxima de un transmisor de VHF a bordo es de:","o":["25 vatios","5 vatios","100 vatios","400 vatios"],"r":"Temario PY 4.3 · comprobada con el manual de SMSSM"},{"id":"e20-r-Una llamada en el canal 16 no debe superar:","t":"e20","q":"Una llamada en el canal 16 no debe superar:","o":["Un minuto","Diez minutos","Cinco minutos","Treinta segundos"],"r":"Temario PY 4.4 · comprobada con el manual de SMSSM"},{"id":"e20-r-Un respondedor SART permanece en espera al menos:","t":"e20","q":"Un respondedor SART permanece en espera al menos:","o":["96 horas","12 horas","24 horas","48 horas"],"r":"Manual SMSSM (SART) · comprobada con el manual de SMSSM"},{"id":"e20-r-La radiobaliza de 406 MHz se activa automáticament","t":"e20","q":"La radiobaliza de 406 MHz se activa automáticamente:","o":["Al liberarse y contactar con el agua","Cuando el patrón pulsa el botón del puente","Cuando pasa un satélite","Al apagarse el motor"],"r":"Temario PY 4.7 · comprobada con el manual de SMSSM"},{"id":"e20-r-Las radiobalizas de 406 MHz de buques españoles se","t":"e20","q":"Las radiobalizas de 406 MHz de buques españoles se registran en:","o":["La Dirección General de la Marina Mercante","La cofradía","La lonja","El Ministerio de Pesca"],"r":"Temario PY 4.7 · comprobada con el manual de SMSSM"},{"id":"e20-r-El teléfono gratuito de emergencias de Salvamento ","t":"e20","q":"El teléfono gratuito de emergencias de Salvamento Marítimo es:","o":["900 202 202","112 de tráfico","061","016"],"r":"Temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-En fonía, para pedir auxilio se dice:","t":"e20","q":"En fonía, para pedir auxilio se dice:","o":["MAYDAY y no S.O.S.","S.O.S. tres veces","Auxilio","Ayuda marítima"],"r":"Temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-El servicio radiomédico para buques lo presta:","t":"e20","q":"El servicio radiomédico para buques lo presta:","o":["El Instituto Social de la Marina","Cruz Roja","La lonja","Las cofradías"],"r":"Temario PY 4.8 · comprobada con el manual de SMSSM"},{"id":"e20-r-Las comunicaciones de socorro, urgencia y segurida","t":"e20","q":"Las comunicaciones de socorro, urgencia y seguridad se transmiten por orden de:","o":["El capitán o patrón","Cualquier tripulante","El armador","La cofradía"],"r":"Temario PY 4.5 · comprobada con el manual de SMSSM"},{"id":"e20-r-Un VHF portátil, frente al fijo, normalmente:","t":"e20","q":"Un VHF portátil, frente al fijo, normalmente:","o":["No lleva controlador LSD","Tiene más potencia","Tiene más alcance","Lleva GPS integrado"],"r":"Temario PY 4.7 · comprobada con el manual de SMSSM"}];N.forEach(x=>Q.push(x))})();

/* Seguridad y supervivencia: Manual de Formación a bordo (FEGAPESCA) */
(function(){const N=[{"id":"e20-s-Tras una demostración, un chaleco salvavidas debe ","t":"e20","q":"Tras una demostración, un chaleco salvavidas debe poder ponerse sin ayuda en como máximo:","o":["1 minuto","5 minutos","10 minutos","30 segundos"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Un chaleco salvavidas debe permitir saltar al agua","t":"e20","q":"Un chaleco salvavidas debe permitir saltar al agua sin lesiones desde, al menos:","o":["4,5 metros","1,5 metros","10 metros","30 metros"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-El chaleco salvavidas de 100 N está pensado para:","t":"e20","q":"El chaleco salvavidas de 100 N está pensado para:","o":["Aguas protegidas y calmas","Alta mar con mal tiempo","Condiciones extremas con ropa pesada","Buceo profesional"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-El chaleco salvavidas de 150 N está pensado para:","t":"e20","q":"El chaleco salvavidas de 150 N está pensado para:","o":["Uso general o alta mar con ropa de mal tiempo","Solo aguas calmas","Solo puertos","Solo regatas"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-El chaleco de 275 N se usa en:","t":"e20","q":"El chaleco de 275 N se usa en:","o":["Alta mar en condiciones extremas con ropa de protección pesada","Aguas protegidas","Piscinas","Ríos"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-En los chalecos, la N de «150 N» significa:","t":"e20","q":"En los chalecos, la N de «150 N» significa:","o":["Newton, el empuje que ejerce para mantener a flote","Nudos","Norma","Nivel náutico"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Todo chaleco salvavidas lleva:","t":"e20","q":"Todo chaleco salvavidas lleva:","o":["Silbato, luz con batería y cintas reflectantes","Solo un silbato","Una bengala","Un cuchillo"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-El número de cintas reflectantes de un chaleco sal","t":"e20","q":"El número de cintas reflectantes de un chaleco salvavidas es de:","o":["6","2","4","10"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Un chaleco de inflado automático solo es válido pa","t":"e20","q":"Un chaleco de inflado automático solo es válido para:","o":["Trabajar sobre cubierta","El abandono del buque","Navegar en balsa","Bucear"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Para abandonar el buque se debe usar el chaleco:","t":"e20","q":"Para abandonar el buque se debe usar el chaleco:","o":["De flotabilidad inherente","Inflable automático","Cualquiera","Ninguno"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-No se debe poner el chaleco inherente encima del i","t":"e20","q":"No se debe poner el chaleco inherente encima del inflable porque:","o":["Al hincharse el inflable puede causar lesiones graves","Pesa demasiado","Se rompe el silbato","Se apaga la luz"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Los chalecos inflables de los tripulantes de cubie","t":"e20","q":"Los chalecos inflables de los tripulantes de cubierta llevan:","o":["Una radiobaliza personal","Un ancla flotante","Un cohete","Un cuchillo"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Un chaleco debe mantener la boca de una persona in","t":"e20","q":"Un chaleco debe mantener la boca de una persona inconsciente sobre el agua, como mínimo:","o":["120 mm","12 mm","1 metro","50 centímetros"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Un chaleco debe girar a una persona inconsciente, ","t":"e20","q":"Un chaleco debe girar a una persona inconsciente, boca arriba, en no más de:","o":["5 segundos","30 segundos","1 minuto","10 segundos"],"r":"Manual de Formación a bordo, CH. II · comprobada con el manual"},{"id":"e20-s-Un traje de inmersión protege sobre todo contra:","t":"e20","q":"Un traje de inmersión protege sobre todo contra:","o":["La hipotermia","El fuego","El ruido","La sed"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-Un traje de inmersión debe poder ponerse sin ayuda","t":"e20","q":"Un traje de inmersión debe poder ponerse sin ayuda en un máximo de:","o":["2 minutos","30 segundos","10 minutos","1 hora"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-Un traje de inmersión cubre todo el cuerpo salvo:","t":"e20","q":"Un traje de inmersión cubre todo el cuerpo salvo:","o":["La cara","Los pies","La espalda","Las piernas"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-La flotabilidad intrínseca mínima de un traje de i","t":"e20","q":"La flotabilidad intrínseca mínima de un traje de inmersión es de:","o":["70 N","7 N","700 N","150 N"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-En la prueba térmica del traje (1 hora a 5 °C), la","t":"e20","q":"En la prueba térmica del traje (1 hora a 5 °C), la temperatura interna no debe bajar más de:","o":["2 °C","10 °C","5 °C","0,5 °C"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-Si el traje de inmersión se usa con chaleco, este ","t":"e20","q":"Si el traje de inmersión se usa con chaleco, este se coloca:","o":["Por encima del traje","Por debajo del traje","Solo en la balsa","No se usa"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-La posición de flotación recomendada con traje de ","t":"e20","q":"La posición de flotación recomendada con traje de supervivencia es:","o":["Sobre la espalda, como tumbado en un sofá","Boca abajo","De pie, vertical","Nadando continuamente"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-La cabeza pierde aproximadamente:","t":"e20","q":"La cabeza pierde aproximadamente:","o":["El 50 % del calor del cuerpo","El 5 %","El 90 %","El 1 %"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-Con un traje de inmersión se debe entrar al agua:","t":"e20","q":"Con un traje de inmersión se debe entrar al agua:","o":["Con los pies primero","De cabeza","De espaldas","Rodando"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-Los trajes de supervivencia se revisan, al menos:","t":"e20","q":"Los trajes de supervivencia se revisan, al menos:","o":["Una vez al mes","Cada cinco años","Nunca","Solo antes de la ITB"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-Con el traje puesto se debe poder nadar, como míni","t":"e20","q":"Con el traje puesto se debe poder nadar, como mínimo:","o":["25 metros","2 metros","100 metros","1 kilómetro"],"r":"Manual de Formación a bordo, CH. III · comprobada con el manual"},{"id":"e20-s-El aro salvavidas debe ser de un color que:","t":"e20","q":"El aro salvavidas debe ser de un color que:","o":["Contraste con el mar","Sea igual al casco","Sea negro","No se vea de noche"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-Los aros salvavidas:","t":"e20","q":"Los aros salvavidas:","o":["No van sujetos de forma permanente","Van soldados a cubierta","Van atados al mástil","Van guardados bajo llave"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-La señal fumígena de un aro salvavidas dura, como ","t":"e20","q":"La señal fumígena de un aro salvavidas dura, como mínimo:","o":["15 minutos","15 segundos","3 horas","1 minuto"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-La rabiza flotante de un aro salvavidas mide:","t":"e20","q":"La rabiza flotante de un aro salvavidas mide:","o":["27,5 metros","2,5 metros","100 metros","10 metros"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-La guirnalda salvavidas de un aro tiene una longit","t":"e20","q":"La guirnalda salvavidas de un aro tiene una longitud al menos igual a:","o":["Cuatro veces el diámetro exterior del aro","El diámetro del aro","Diez metros","Dos metros"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-Con el buque en marcha, a un hombre al agua se le ","t":"e20","q":"Con el buque en marcha, a un hombre al agua se le lanza:","o":["El aro con señal fumígena y luz","Solo el bote","Una balsa","Una red"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-Con el buque parado se puede lanzar:","t":"e20","q":"Con el buque parado se puede lanzar:","o":["El aro con rabiza","Solo una bengala","El ancla","La balsa"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-Los dispositivos de salvamento se inspeccionan:","t":"e20","q":"Los dispositivos de salvamento se inspeccionan:","o":["Mensualmente, anotándolo en el diario de navegación","Cada cinco años","Solo en el astillero","Nunca"],"r":"Manual de Formación a bordo, CH. IV · comprobada con el manual"},{"id":"e20-s-Un cohete lanzabengalas con paracaídas alcanza una","t":"e20","q":"Un cohete lanzabengalas con paracaídas alcanza una altura mínima de:","o":["300 metros","30 metros","3 metros","3.000 metros"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-La bengala con paracaídas del cohete arde al menos","t":"e20","q":"La bengala con paracaídas del cohete arde al menos:","o":["40 segundos","4 segundos","10 minutos","1 minuto"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-La intensidad media de la bengala con paracaídas e","t":"e20","q":"La intensidad media de la bengala con paracaídas es de al menos:","o":["30.000 candelas","300 candelas","3 candelas","3 millones de candelas"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-La bengala de mano es de color:","t":"e20","q":"La bengala de mano es de color:","o":["Rojo brillante","Verde","Azul","Blanco"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-Las señales fumígenas flotantes emiten humo de col","t":"e20","q":"Las señales fumígenas flotantes emiten humo de color muy visible durante:","o":["3 minutos","3 segundos","30 minutos","3 horas"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-Una balsa salvavidas lleva (pirotecnia):","t":"e20","q":"Una balsa salvavidas lleva (pirotecnia):","o":["Cuatro cohetes con paracaídas","Un cohete","Veinte cohetes","Ninguno"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-Cohetes y bengalas se emplean, sobre todo:","t":"e20","q":"Cohetes y bengalas se emplean, sobre todo:","o":["De noche o con visibilidad reducida","A mediodía con sol","Siempre al amanecer","Solo en puerto"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-La bengala o cohete caducado:","t":"e20","q":"La bengala o cohete caducado:","o":["No debe guardarse ni reutilizarse","Funciona igual de bien","Se usa para prácticas","Se regala"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-Tras disparar una bengala de mano, el tubo ardiend","t":"e20","q":"Tras disparar una bengala de mano, el tubo ardiendo:","o":["Se lanza al mar","Se guarda","Se deja en cubierta","Se entrega al patrón"],"r":"Manual de Formación a bordo, CH. V · comprobada con el manual"},{"id":"e20-s-Para inflar la balsa salvavidas se tira con fuerza","t":"e20","q":"Para inflar la balsa salvavidas se tira con fuerza de:","o":["La boza","El ancla flotante","La capota","El cuchillo"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-La zafa hidrostática sirve para:","t":"e20","q":"La zafa hidrostática sirve para:","o":["Liberar la balsa automáticamente si el buque se hunde","Inflar el chaleco","Disparar el cohete","Cerrar la capota"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-La balsa salvavidas se estiba con su boza:","t":"e20","q":"La balsa salvavidas se estiba con su boza:","o":["Amarrada permanentemente al buque","Suelta","Atada a un tripulante","Dentro de la balsa"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-La ración de alimentos de la balsa es, como mínimo","t":"e20","q":"La ración de alimentos de la balsa es, como mínimo, de:","o":["10.000 kJ por persona","100 kJ por persona","1 kg por persona","Una galleta"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-El agua dulce de la balsa es de:","t":"e20","q":"El agua dulce de la balsa es de:","o":["1,5 litros por persona","10 litros en total","0,1 litros por persona","Ninguna"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-Balsa anclas","t":"e20","q":"Una balsa salvavidas lleva (anclas):","o":["Dos anclas flotantes","Un ancla de hierro","Cuatro anclas de hierro","Ninguna"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-La balsa lleva medicación contra el mareo para:","t":"e20","q":"La balsa lleva medicación contra el mareo para:","o":["48 horas como mínimo","1 hora","Un mes","Ninguna"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-La balsa lleva un cuchillo:","t":"e20","q":"La balsa lleva un cuchillo:","o":["De hoja fija y mango flotante","Plegable de bolsillo","De sierra sin mango","Eléctrico"],"r":"Manual de Formación a bordo, CH. VI · comprobada con el manual"},{"id":"e20-s-Tras abandonar el buque, conviene:","t":"e20","q":"Tras abandonar el buque, conviene:","o":["Permanecer cerca del lugar del naufragio","Alejarse lo más rápido posible","Dispersarse","Remar hacia otro rumbo"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Las embarcaciones de supervivencia deben:","t":"e20","q":"Las embarcaciones de supervivencia deben:","o":["Mantenerse juntas","Separarse","Navegar en fila a 1 milla","Apagar sus luces"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-En un náufrago, nunca se debe beber:","t":"e20","q":"En un náufrago, nunca se debe beber:","o":["Agua de mar","Agua de lluvia","Agua dulce racionada","Agua del depósito de la balsa"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Un náufrago debe beber unos:","t":"e20","q":"Un náufrago debe beber unos:","o":["Medio litro de agua al día","Cinco litros al día","Nada durante una semana","Dos gotas al día"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Lo primero y principal para un superviviente es:","t":"e20","q":"Lo primero y principal para un superviviente es:","o":["Protegerse contra los peligros del medio ambiente","Pescar","Remar","Buscar tierra"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Saltar al agua desde una altura mayor de 6 metros:","t":"e20","q":"Saltar al agua desde una altura mayor de 6 metros:","o":["Debe evitarse","Es lo normal","Siempre es obligatorio","No tiene riesgo"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Un fuego de clase A se caracteriza porque:","t":"e20","q":"Un fuego de clase A se caracteriza porque:","o":["Deja brasas que pueden reavivarlo","No deja brasas","Es de metales","Es de gases"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-En los fuegos de clase B el agua no sirve porque:","t":"e20","q":"En los fuegos de clase B el agua no sirve porque:","o":["El combustible es menos denso que el agua","Es muy caliente","Es un gas","No hay oxígeno"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-Un fuego de clase C solo debe extinguirse si:","t":"e20","q":"Un fuego de clase C solo debe extinguirse si:","o":["Se puede cortar el aporte de combustible","Hay agua","Hay viento","Es de noche"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-En los fuegos de clase D:","t":"e20","q":"En los fuegos de clase D:","o":["Los agentes extintores comunes no son adecuados","El agua es lo mejor","Basta una manta","Siempre se usa espuma"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-Un extintor de polvo o de CO2 tiene una capacidad ","t":"e20","q":"Un extintor de polvo o de CO2 tiene una capacidad mínima de:","o":["5 kg","50 g","500 g","50 kg"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-Un extintor de espuma tiene una capacidad mínima d","t":"e20","q":"Un extintor de espuma tiene una capacidad mínima de:","o":["9 litros","90 litros","0,9 litros","900 litros"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-La masa máxima de un extintor portátil es de:","t":"e20","q":"La masa máxima de un extintor portátil es de:","o":["23 kg","2,3 kg","230 kg","3 kg"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-Si el fuego es pequeño, se intenta apagar primero ","t":"e20","q":"Si el fuego es pequeño, se intenta apagar primero con:","o":["Extintores portátiles","Instalaciones fijas","El bote de rescate","Abandono"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-Quien lucha contra el incendio:","t":"e20","q":"Quien lucha contra el incendio:","o":["Nunca lo hace solo","Va sin protección","Se pone de pie","Lo hace sin avisar"],"r":"Manual de Formación a bordo, CH. X · comprobada con el manual"},{"id":"e20-s-El nivel mínimo de la alarma general de emergencia","t":"e20","q":"El nivel mínimo de la alarma general de emergencia es de:","o":["80 dB(A)","8 dB(A)","180 dB(A)","20 dB(A)"],"r":"Manual de Formación a bordo, CH. I · comprobada con el manual"},{"id":"e20-s-La señal de emergencia general:","t":"e20","q":"La señal de emergencia general:","o":["No es la señal de abandono del buque","Es la orden de abandono","Es la señal de hombre al agua","Es la señal de niebla"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-La orden de abandonar el buque se da:","t":"e20","q":"La orden de abandonar el buque se da:","o":["Solo cuando el capitán lo considera necesario","Cuando se oye la alarma general","Cuando lo pide cualquier tripulante","Siempre al primer incendio"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Si el abandono se debe a un incendio, los botes:","t":"e20","q":"Si el abandono se debe a un incendio, los botes:","o":["No deben alejarse del buque, que les sirve de señal","Deben alejarse a toda máquina","Deben apagar las luces","Deben ir a puerto"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Ante un hombre al agua se dan con la sirena:","t":"e20","q":"Ante un hombre al agua se dan con la sirena:","o":["Tres pitadas largas","Una pitada corta","Cinco pitadas cortas","Ninguna"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Ante un hombre al agua, lo primero es arrojar:","t":"e20","q":"Ante un hombre al agua, lo primero es arrojar:","o":["Un aro salvavidas con humo y luz","La balsa","El ancla","Un cabo de amarre"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-La bandera del Código Internacional de Señales que","t":"e20","q":"La bandera del Código Internacional de Señales que indica hombre al agua es:","o":["La O (Oscar)","La A (Alfa)","La N (November)","La Q (Quebec)"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-Ante un hombre al agua se radia por el canal 16:","t":"e20","q":"Ante un hombre al agua se radia por el canal 16:","o":["PAN PAN PAN","SÉCURITÉ","SILENCE","ROMEO"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-El giro Williamson se usa sobre todo cuando:","t":"e20","q":"El giro Williamson se usa sobre todo cuando:","o":["Hay visibilidad reducida","Hay mucho viento por la popa","Se va a fondear","Se está varado"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-El giro simple o Anderson es:","t":"e20","q":"El giro simple o Anderson es:","o":["El método de recogida más rápido","El más lento","El más largo","Un giro de 360° por la estela"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-En general, la recogida de un náufrago se hace por","t":"e20","q":"En general, la recogida de un náufrago se hace por la banda de:","o":["Barlovento","Sotavento","Proa","Popa"],"r":"Manual de Formación a bordo, CH. XI · comprobada con el manual"},{"id":"e20-s-El manual de formación a bordo debe estar disponib","t":"e20","q":"El manual de formación a bordo debe estar disponible:","o":["En cada comedor y sala de recreo, o en cada camarote","Solo en el puente","En la lonja","En la cofradía"],"r":"Manual de Formación a bordo, Introducción · comprobada con el manual"}];N.forEach(x=>Q.push(x))})();

export const languages = [
  { code: 'EN', name: 'Simple English', short: 'EN' },
  { code: 'IG', name: 'Igbo', short: 'IG' },
  { code: 'HA', name: 'Hausa', short: 'HA' },
  { code: 'YO', name: 'Yorùbá', short: 'YO' },
  { code: 'SW', name: 'Swahili', short: 'SW' },
]

const tr = (EN, IG, HA, YO, SW) => ({ EN, IG, HA, YO, SW })

export const courses = [
  {
    id: 'market-math', title: 'Everyday Market Math', subject: 'Numeracy', gradeLevel: 'Primary 1-3', minutes: 8, icon: 'sun', color: 'amber',
    description: tr('Count, share, and check change through village market stories.', 'Gụọ, kerịta, wee lelee ego mgbanwe site n’akụkọ ahịa obodo.', 'Kidaya, raba, kuma bincika canji ta labaran kasuwar kauye.', 'Ka, pin, ki o saya owo pada nipa aroso oju oja abule.', 'Hesabu, gawanya, na hakikisha pesa ya kurudisha kupitia stori za sokoni.')
  },
  {
    id: 'story-words', title: 'Reading and Stories', subject: 'Literacy', gradeLevel: 'Primary 1-3', minutes: 10, icon: 'book', color: 'green',
    description: tr('Build words and follow kind stories from home and school.', 'Mutụ mkpụrụokwu ma soro akụkọ oma site n’ụlọ na ụlọ akwụkwọ.', 'Koyi kalmomi kuma bi labarai masu kyau daga gida da makaranta.', 'Ko awon oro ki o tele awon itan rere lati ile ati ile-eko.', 'Jifunze maneno na ufuate hadithi nzuri za nyumbani na shuleni.')
  },
  {
    id: 'phone-smart', title: 'Safe Phone and Digital Skills', subject: 'Digital Safety', gradeLevel: 'Primary 4-6', minutes: 12, icon: 'shield', color: 'blue',
    description: tr('Use a shared family phone safely and make wise choices online.', 'Jiri ekwentị ezinụlọ e-kerela n’uzo nchekwa ma mee nhọrọ ziri ezi.', 'Yi amfani da wayar gida cikin aminci kuma yi zabe mai kyau a kan layi.', 'Lo fonu idile ti a pin ni aabo ki o yan imo to tọ lori intaneti.', 'Tumia simu ya familia kwa usalama na ufanye maamuzi mazuri mtandaoni.')
  },
  {
    id: 'clean-water', title: 'Clean Water and Nature', subject: 'Everyday Science', gradeLevel: 'Primary 4-6', minutes: 9, icon: 'drop', color: 'teal',
    description: tr('Measure water, keep it clean, and notice nature around you.', 'Tụọrọ mmiri, debe ya dị ọcha, wee mara ọdịdị gbara gị gburugburu.', 'Auna ruwa, kiyaye shi cikin tsabta, ka lura da yanayi a kusa da kai.', 'Won omi, je ki o mo, ki o saka aye to yi o ka.', 'Pima maji, yaweke safi, na uchunguze mazingira yanayokuzunguka.')
  }
]

export const lessons = [
  {
    id: 'sharing-mangoes', courseId: 'market-math',
    title: tr('Share Mangoes Fairly', 'Kekọrịta Mangoro N’usoro Kwe', 'Raba Mangwaro da Daidaito', 'Pin Mango Loona To Dogba', 'Gawanya Maembe Sawasawa'),
    story: tr('Ayo brings 12 mangoes home and shares them equally with 3 friends. He counts each mango one by one.', 'Ayo wetara mangoro 12 n’ụlọ ma kekọta ha n’usoro n’etiti ezigbo ndị enyi atọ. Ọ na-agụta mangoro ọbụla otu n’otu.', 'Ayo ya kawo mangwaro 12 gida. Yana raba su daidai tsakanin abokai uku. Yana kidaya kowace mangwaro daya bayan daya.', 'Ayo mu mango merinla wa sile. O fe pin won dogba laarin awon ore meta.', 'Ayo analeta maembe 12 nyumbani. Anayagawanya sawasawa kwa marafiki watatu. Anahesabu kila embe moja moja.'),
    steps: tr(['Count all 12 mangoes.', 'Make 3 equal small piles.', 'Put 4 mangoes in each pile.'], ['Gụọ mangoro 12 niile.', 'Mee mkpọmkpọ 3 nha n’ha.', 'Tinye mangoro 4 n’ime mkpọmkpọ ọbụla.'], ['Kada duk mangwaro 12.', 'Yi taru 3 daidai.', 'Sa mangwaro 4 a kowace taru.'], ['Ka gbogbo mango merinla.', 'Se akojopo meta to dogba.', 'Fi mango merin si akojopo kookan.'], ['Hesabu maembe yote 12.', 'Tengeneza rundo 3 sawa.', 'Weka maembe 4 katika kila rundo.']),
    example: tr('12 mangoes divided by 3 friends equals 4 mangoes for each friend.', 'Mangoro 12 kewara n’etiti ezigbo ndị enyi 3 equals mangoro 4 maka ezigbo enyi ọbụla.', 'Mangwaro 12 tsakanin abokai 3 = mangwaro 4 ga kowace aboki.', 'Mangó 12 pin laarin ore 3 = mango merin fun ore kookan.', 'Maembe 12 gawanywa kwa marafiki 3 = maembe 4 kwa kila rafiki.'),
    minutes: 5
  },
  {
    id: 'market-change', courseId: 'market-math',
    title: tr('Count Market Change', 'Gụta Ego Mgbanwe Ahịa', 'Kididdigar Canji a Kasuwa', 'Ka Owo Pada Ni Oja', 'Hesabu Pesa ya Kurudisha'),
    story: tr('Mama buys tomatoes for 350 and pays 500. The seller counts the change back carefully.', 'Nne zụrụ tomato maka 350 ma jiri 500 kwụọ ụgwọ. Onye na-ere ahịa na-agụta ego mgbanwe nke ọma.', 'Mama ta sayi tumatur da 350 sannan ta biyan da 500. Mai sayarwa yana kidaya canji a hankali.', 'Mama ra tomate fun 350 o si san 500. Olutaja ka owo pada daradara.', 'Mama ananunua nyanya kwa 350 na alipa 500. Muuzaji anahesabu pesa ya kurudisha kwa uangalifu.'),
    steps: tr(['Start with the 350 cost.', 'Add 50, then 100.', 'The change is 150.'], ['Malite na ọnụ ahịa 350.', 'Tinye 50, wee tinye 100.', 'Ego mgbanwe bụ 150.'], ['Fara da kudin 350.', 'Kara 50, sannan 100.', 'Canjin shine 150.'], ['Bere pelu iye 350.', 'Safikun 50, leyin naa 100.', 'Owo pada je 150.'], ['Anza na gharama ya 350.', 'Ongeza 50, kisha 100.', 'Pesa ya kurudisha ni 150.']),
    example: tr('500 minus 350 equals 150 change.', '500 wepụ 350 bụ ego mgbanwe 150.', '500 cire 350 = canji 150.', '500 yo 350 kuro = owo pada 150.', '500 toa 350 = pesa ya kurudisha 150.'),
    minutes: 5
  },
  {
    id: 'friend-letter', courseId: 'story-words',
    title: tr('Read a Friend’s Note', 'Gụọ Okwu Enyi', 'Karanta Rubutun Aboki', 'Ka Iwe Ore', 'Soma Ujumbe wa Rafiki'),
    story: tr('Nora writes: “Come under the mango tree. I saved you a sweet mango.”', 'Nora dere: Bịa n’okpuru osisi mangoro. Etọrọ m mangoro dị ụtọ maka gị.', 'Nora ta rubuta: Zo a karkashin bishiyar mangwaro. Na ajiye maka mangwaro mai dadi.', 'Nora ko: Wa labẹ igi mango. Mo tọju mango dun-un fun ọ.', 'Nora anaandika: Njoo chini ya mti wa maembe. Nimekuwekea embe tamu.'),
    steps: tr(['Read the note slowly.', 'Find who is speaking.', 'Find where they want to meet.'], ['Gụọ ozi ahụ nwayọọ.', 'Chọpụta onye na-ekwu okwu.', 'Chọpụta ebe ha chọrọ izute.'], ['Karanta rubutun a hankali.', 'Nemo wanda yake magana.', 'Nemo inda suke son saduwa.'], ['Ka iwe naa die-die.', 'Mo eni to sooro.', 'Mo ibi ti won fe pade.'], ['Soma ujumbe polepole.', 'Gundua anayezungumza.', 'Gundua mahali wanapotaka kukutana.']),
    example: tr('The note is about meeting under the mango tree.', 'Ozi ahụ bụ maka izute n’okpuru osisi mangoro.', 'Rubutun yana game da saduwa a karkashin bishiyar mangwaro.', 'Iwe naa ni nipa pade labẹ igi mango.', 'Ujumbe ni kuhusu kukutana chini ya mti wa maembe.'),
    minutes: 6
  },
  {
    id: 'phone-safety', courseId: 'phone-smart',
    title: tr('A Safe Shared Phone', 'Ekwentị Ezinụlọ Dị Nche', 'Wayar Hannun Gida Mai Tsaro', 'Foonu Idile To Daabo Bo', 'Simu Salama ya Familia'),
    story: tr('Sade gets a call asking for the family password. She does not share it and asks a trusted adult for help.', 'Sade nụrụ ekwentị na-arịọ paswọọdụ ezinụlọ. Ọ naghị enyefe ya ma jụọ onye okenye ọ tụkwasịrị obi.', 'Wani ya kira Sade ya tambayi kalmar sirrin iyali. Ta ki bayarwa kuma ta nemi babba da ta amince da shi.', 'Enikan pe Sade, o si bere fun oro ipamo idile. Ko fun won, o si bere fun agba to daradara.', 'Sade anapigiwa simu na mtu anauliza nenosiri la familia. Hashiriki na kumuuliza mtu mzima anayeamini.'),
    steps: tr(['Do not give passwords to strangers.', 'Ask a trusted adult.', 'Keep family details private.'], ['Ewepụ paswọọdụ nye ndị ọbịa.', 'Jụọ onye okenye ị tụkwasịrị obi.', 'Debe ozi ezinụlọ dị nzuzo.'], ['Kada ka ba baki kalmar sirri.', 'Tambayi babba da ka amince.', 'Ka boye bayanan iyali.'], ['Ma fi oro ipamo fun alejo.', 'Bere fun agba to da.', 'Toju alaye idile ni asiiri.'], ['Usimpe nenosiri mtu usiyemjua.', 'Muulize mtu mzima unayemwamini.', 'Weka taarifa za familia kwa faragha.']),
    example: tr('When a stranger asks for a password, stop and tell a trusted adult.', 'Mgbe onye ọbịa jụrụ paswọọdụ, kwụsị ma gwa onye okenye a tụkwasịrị obi.', 'Idan baki ya tambayi kalmar sirri, tsaya ka fada wa babba.', 'Ti alejo ba bere fun oro ipamo, duro ki o so fun agba to da.', 'Mtu usiyemjua akiuliza nenosiri, simama na umwambie mtu mzima unayemwamini.'),
    minutes: 7
  },
  {
    id: 'clean-water', courseId: 'clean-water',
    title: tr('Clean Water at Home', 'Mmiri Dị Ọcha n’Ụlọ', 'Ruwan Tsabta a Gida', 'Omi To Mo Ni Ile', 'Maji Safi Nyumbani'),
    story: tr('Ada keeps drinking water in a clean bucket. She covers it and uses a clean cup.', 'Ada na-edebe mmiri ọṅụṅụ n’ịwụ dị ọcha. Ọ na-ekpuchi ya ma jiri iko dị ọcha.', 'Ada tana rike ruwan sha a cikin kwano mai tsabta. Tana rufe shi kuma tana amfani da kofi mai tsabta.', 'Ada mu omi to mo sinu agolo to mo. O bo oju re ki o lo ago to mo.', 'Ada anaweka maji ya kunywa kwenye ndoo safi. Anafunika na kutumia kikombe safi.'),
    steps: tr(['Wash the bucket.', 'Keep the water covered.', 'Use a clean cup.'], ['Saa ịwụ mmiri.', 'Kpuchie mmiri.', 'Jiri iko dị ọcha.'], ['Wanke kwano.', 'Rufe ruwa.', 'Yi amfani da kofi mai tsabta.'], ['Fo agolo.', 'Bo omi.', 'Lo ago to mo.'], ['Osha ndoo.', 'Funika maji.', 'Tumia kikombe safi.']),
    example: tr('A covered clean bucket keeps dust and flies away from drinking water.', 'Ịwụ dị ọcha ekpuchiri na-egbochi uzuzu na ijiji.', 'Kwano mai tsabta da rufewa yana hana kura da kudaje shiga ruwan sha.', 'Agolo to mo ti a bo ma na erupẹ ati fifẹ kuro ninu omi.', 'Ndoo safi iliyofunikwa huzuia mavumbi na nzi kuingia katika maji ya kunywa.'),
    minutes: 5
  }
]

export const quizByLesson = {
  'sharing-mangoes': [{
    id: 'q1',
    prompt: tr('Ayo has 12 mangoes and 3 friends. How many does each friend get?', 'Ayo nwere mangoro 12 na ndị enyi 3. Ole ka onye ọbụla ga-enweta?', 'Ayo yana da mangwaro 12 da abokai 3. Kowace aboki zai samu nawa?', 'Ayo ni mango 12 ati ore 3. Mango melo ni ore kookan yio gba?', 'Ayo ana maembe 12 na marafiki 3. Kila rafiki atapata maembe mangapi?'),
    options: tr(['3', '4', '6'], ['3', '4', '6'], ['3', '4', '6'], ['3', '4', '6'], ['3', '4', '6']),
    correct: 1,
    hint: tr(['Step 1: Count all 12 mangoes.', 'Step 2: Make 3 equal piles.', 'Step 3: There are 4 mangoes in each pile.'], ['Izu 1: Gụta mangoro 12 niile.', 'Izu 2: Mee mkpọmkpọ 3 nha nhatanha.', 'Izu 3: Mangoro 4 nọ n’ime mkpọmkpọ ọbụla.'], ['Mataki 1: Kada mangwaro 12.', 'Mataki 2: Yi taru 3 daidai.', 'Mataki 3: Akwai mangwaro 4 a kowace taru.'], ['Igbese 1: Ka mango 12.', 'Igbese 2: Se akojopo meta.', 'Igbese 3: Mango merin wa ninu akojopo kookan.'], ['Hatua 1: Hesabu maembe 12.', 'Hatua 2: Tengeneza rundo 3 sawa.', 'Hatua 3: Kuna maembe 4 katika kila rundo.'])
  }],
  'market-change': [{
    id: 'q1',
    prompt: tr('Musa buys corn for 200 and pays 500. How much change?', 'Musa zụrụ ọka maka 200 ma jiri 500 kwụọ ụgwọ. Ego ole ka ọ ga-enweta?', 'Musa ya sayi masara da 200 kuma ya biyan 500. Nawa ya kamata ya karba?', 'Musa ra oka fun 200 o si san 500. Owo pada melo?', 'Musa anununua mahindi kwa 200 na alipa 500. Atapata pesa ya kurudisha ngapi?'),
    options: tr(['200', '300', '500'], ['200', '300', '500'], ['200', '300', '500'], ['200', '300', '500'], ['200', '300', '500']),
    correct: 1,
    hint: tr(['Step 1: Start at 500.', 'Step 2: Take away 200.', 'Step 3: 300 remains.'], ['Izu 1: Malite na 500.', 'Izu 2: Wepụ 200.', 'Izu 3: 300 fodụrụ.'], ['Mataki 1: Fara da 500.', 'Mataki 2: Cire 200.', 'Mataki 3: 300 sun saura.'], ['Igbese 1: Bere ni 500.', 'Igbese 2: Yo 200 kuro.', 'Igbese 3: 300 se.'], ['Hatua 1: Anza na 500.', 'Hatua 2: Ondoa 200.', 'Hatua 3: Zinasalia 300.'])
  }],
  'friend-letter': [{
    id: 'q1',
    prompt: tr('Where does Nora ask her friend to meet?', 'Ebee ka Nora jụrụ ka ezigbo enyi ya zute?', 'Ina Nora ta ce abokinta ya same ta?', 'Nibọ Nora ni ki ore re pade?', 'Nora anamwambia rafiki akutane wapi?'),
    options: tr(['At the market', 'Under the mango tree', 'At the river'], ['N’ahịa', 'N’okpuru osisi mangoro', 'N’akụkụ osimiri'], ['A kasuwa', 'A karkashin bishiyar mangwaro', 'A bakin kogi'], ['Ni oja', 'Labẹ igi mango', 'Lebà odo'], ['Sokoni', 'Chini ya mti wa maembe', 'Kando ya mto']),
    correct: 1,
    hint: tr(['Step 1: Read the last sentence.', 'Step 2: Look for mango tree.', 'Step 3: That is the meeting place.'], ['Izu 1: Gụọ ahịrị ikpeazụ.', 'Izu 2: Chọọ osisi mangoro.', 'Izu 3: Nke ahụ bụ ebe nzute.'], ['Mataki 1: Karanta jumla na karshe.', 'Mataki 2: Nemo bishiyar mangwaro.', 'Mataki 3: A can za a sadu.'], ['Igbese 1: Ka gbolohun igbeyin.', 'Igbese 2: Wa igi mango.', 'Igbese 3: Ibe ni ibi pade.'], ['Hatua 1: Soma sentensi ya mwisho.', 'Hatua 2: Tafuta mti wa maembe.', 'Hatua 3: Hapo ndipo watakutana.'])
  }],
  'phone-safety': [{
    id: 'q1',
    prompt: tr('A stranger asks for a family password. What should Sade do?', 'Onye ọbịa jụrụ paswọọdụ ezinụlọ. Kedu ihe Sade kwesịrị ime?', 'Baki ya tambayi kalmar sirrin iyali. Me Sade za ta yi?', 'Alejo bere fun oro ipamo idile. Kini Sade yẹ kọ ṣe?', 'Mtu usiyemjua anauliza nenosiri la familia. Sade anapaswa kufanya nini?'),
    options: tr(['Share it', 'Ignore only', 'Keep private and tell a trusted adult'], ['Nyefee ya', 'Lelee ya nanị', 'Debe ya nzuzo ma gwa onye okenye a tụkwasịrị obi'], ['Ba shi', 'Kada ka ma yi komai', 'Ka boye ka fada wa babba'], ['Fun wọn', 'Maṣe ohun kan', 'Toju re ni asiiri ki o so fun agba to da'], ['Upe', 'Kusikiliza tu', 'Usipe na umwambie mtu mzima unayemwamini']),
    correct: 2,
    hint: tr(['Step 1: A password protects family information.', 'Step 2: Do not share it with a stranger.', 'Step 3: Tell a trusted adult.'], ['Izu 1: Paswọọdụ na-echekwa ozi ezinụlọ.', 'Izu 2: Etinyekwala ya nye onye ọbịa.', 'Izu 3: Gwa onye okenye ị tụkwasịrị obi.'], ['Mataki 1: Kalmar sirri tana kare bayanan iyali.', 'Mataki 2: Kada ka ba baki.', 'Mataki 3: Fada wa babba.'], ['Igbese 1: Oro ipamo daabo bo alaye idile.', 'Igbese 2: Ma fun alejo.', 'Igbese 3: So fun agba to da.'], ['Hatua 1: Nenosiri hulinda taarifa za familia.', 'Hatua 2: Usimpe mtu usiyemjua.', 'Hatua 3: Mwambie mtu mzima unayemwamini.'])
  }],
  'clean-water': [{
    id: 'q1',
    prompt: tr('Ada keeps drinking water covered. Why?', 'Gịnị mere Ada ji ekpuchi mmiri ọṅụṅụ?', 'Me yasa Ada ta rufe ruwan sha?', 'Kini lo de ti Ada fi bo omi fifa?', 'Ada anaweka maji ya kunywa chini ya kifuniko. Kwa nini?'),
    options: tr(['To keep dust and flies out', 'To make it disappear', 'To add salt'], ['Iji gbochie uzuzu na ijiji', 'Iji mee ka ọ pụọ', 'Iji tinye nnu'], ['Don hana kura da kudaje', 'Don ka bace', 'Don saka gishiri'], ['Lati dina erupe ati fifẹ', 'Lati mu uná pare', 'Lati fi iyo si'], ['Kuzuia mavumbi na nzi', 'Kufanya yafie', 'Kuongeza chumvi']),
    correct: 0,
    hint: tr(['Step 1: Dust and flies can touch open water.', 'Step 2: A cover is a simple wall.', 'Step 3: Keeping it covered helps it stay clean.'], ['Izu 1: Uzuzu na ijiji nwere ike ịmetụ mmiri mepere emepe.', 'Izu 2: Ihe mkpuchi bụ mgbidi dị mfe.', 'Izu 3: Ịkpuchi ya na-enyere ya ka ọ dị ọcha.'], ['Mataki 1: Kura da kudaje na iya taba ruwan bude.', 'Mataki 2: Rufewa kamar bango ne.', 'Mataki 3: Rufe ruwa yana taimakawa ya zama mai tsafta.'], ['Igbese 1: Erupe ati fifẹ le wo omi ti o si.', 'Igbese 2: Ibo je odi rọrun.', 'Igbese 3: Bi a ba bo o, o je ki o mo.'], ['Hatua 1: Mavumbi na nzi wanaweza kugusa maji wazi.', 'Hatua 2: Kifuniko ni ukuta rahisi.', 'Hatua 3: Kuifunika husaidia maji kubaki safi.'])
  }]
}

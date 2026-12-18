const $ = id => document.getElementById(id);
const STORAGE_KEY = "orenzo_inventory_true_records_v2";
const SEED_PRODUCTS = [{"name":"angel all purpose","category":"Baking & Cooking","unit":"boxes","quantity":44},{"name":"Dole","category":"Beverages","unit":"pc","quantity":83},{"name":"MOTTS APPLE","category":"Beverages","unit":"pcs","quantity":93},{"name":"oatside coffee","category":"Beverages","unit":"bottle","quantity":4},{"name":"ovaltine","category":"Beverages","unit":"box","quantity":0},{"name":"ovaltine","category":"Beverages","unit":"pc","quantity":5},{"name":"ritter milk","category":"Beverages","unit":"pc","quantity":5},{"name":"ritter white","category":"Beverages","unit":"pc","quantity":3},{"name":"royal","category":"Beverages","unit":"pc","quantity":24},{"name":"tall","category":"Beverages","unit":"box","quantity":80},{"name":"biscoff biscuit","category":"Biscuits & Cookies","unit":"pcs","quantity":31},{"name":"biscoff biscuit small","category":"Biscuits & Cookies","unit":"pc","quantity":187},{"name":"crunchy wafer","category":"Biscuits & Cookies","unit":"pcs","quantity":51},{"name":"danish big","category":"Biscuits & Cookies","unit":"pc","quantity":2},{"name":"danish big","category":"Biscuits & Cookies","unit":"box","quantity":1},{"name":"hersey hazelnut","category":"Biscuits & Cookies","unit":"packs","quantity":5},{"name":"oreo monster","category":"Biscuits & Cookies","unit":"packs","quantity":32},{"name":"oreo orig","category":"Biscuits & Cookies","unit":"packs","quantity":7},{"name":"speculos","category":"Biscuits & Cookies","unit":"pc","quantity":2725},{"name":"blueberry muffins","category":"Bread & Pastries","unit":"pc","quantity":5},{"name":"butter bundle 10kg","category":"Butter","unit":"bundle","quantity":0},{"name":"butter tubs","category":"Butter","unit":"tubs","quantity":79},{"name":"FLECHARD","category":"Butter","unit":"Pcs","quantity":40},{"name":"altoids","category":"Candy","unit":"pcs","quantity":46},{"name":"chewy candy litchi","category":"Candy","unit":"box","quantity":2},{"name":"chewy candy orange","category":"Candy","unit":"box","quantity":2},{"name":"pran chewy","category":"Candy","unit":"pcs","quantity":6},{"name":"555 sardines","category":"Canned Goods","unit":"pcs","quantity":111},{"name":"555 sardines chilli","category":"Canned Goods","unit":"pcs","quantity":12},{"name":"chicken teriyaki","category":"Canned Goods","unit":"box","quantity":5},{"name":"chicken teriyaki","category":"Canned Goods","unit":"pc","quantity":51},{"name":"dak luncheon pork","category":"Canned Goods","unit":"box","quantity":3},{"name":"dak luncheon pork","category":"Canned Goods","unit":"pc","quantity":10},{"name":"hansung cheese","category":"Canned Goods","unit":"pc","quantity":33},{"name":"hansung cheese","category":"Canned Goods","unit":"box","quantity":214},{"name":"hansung chicken","category":"Canned Goods","unit":"box","quantity":3},{"name":"hansung pork","category":"Canned Goods","unit":"box","quantity":5},{"name":"hansung pork","category":"Canned Goods","unit":"pcs","quantity":12},{"name":"luncheon meat chicken","category":"Canned Goods","unit":"box","quantity":1},{"name":"luncheon meat small","category":"Canned Goods","unit":"pcs","quantity":19},{"name":"mega tuna","category":"Canned Goods","unit":"pc","quantity":53},{"name":"mega tuna","category":"Canned Goods","unit":"box","quantity":1},{"name":"prime cocktail","category":"Canned Goods","unit":"Pcs","quantity":118},{"name":"Prime Cocktail","category":"Canned Goods","unit":"pc","quantity":12},{"name":"vienna loaf","category":"Canned Goods","unit":"pc","quantity":34},{"name":"anchor cc","category":"Cheese","unit":"pack","quantity":219},{"name":"ARLA SLICED 1kg","category":"Cheese","unit":"Paks","quantity":40},{"name":"Cheddar 2kg","category":"Cheese","unit":"Bar","quantity":114},{"name":"cheese sauce bucket","category":"Cheese","unit":"pcs","quantity":5},{"name":"D.E cheese sauce 1kg","category":"Cheese","unit":"box","quantity":8},{"name":"D.E cheese sauce 1kg","category":"Cheese","unit":"pc","quantity":28},{"name":"DAIRYMONT CREAMCHEESE","category":"Cheese","unit":"Bar","quantity":3},{"name":"easymelt slice","category":"Cheese","unit":"box","quantity":9},{"name":"easymelt slice","category":"Cheese","unit":"pcs","quantity":17},{"name":"emborg parmesan shreded","category":"Cheese","unit":"pack","quantity":13},{"name":"himalayan salt 750grms","category":"Cheese","unit":"pcs","quantity":240},{"name":"jersey print","category":"Cheese","unit":"bar","quantity":1899},{"name":"katinko","category":"Cheese","unit":"pcs","quantity":8},{"name":"keso debola 300g","category":"Cheese","unit":"pcs","quantity":8},{"name":"keso debola 600g","category":"Cheese","unit":"pcs","quantity":11},{"name":"kesomelt","category":"Cheese","unit":"pcs","quantity":1260},{"name":"kraft singles","category":"Cheese","unit":"pack","quantity":33},{"name":"kraft small","category":"Cheese","unit":"pc","quantity":0},{"name":"magnolia 430grms","category":"Cheese","unit":"box","quantity":0},{"name":"magnolia qm 1.9kg","category":"Cheese","unit":"pc","quantity":95},{"name":"marca pato","category":"Cheese","unit":"pcs","quantity":16},{"name":"ohwee cheese","category":"Cheese","unit":"box","quantity":22},{"name":"ohwee cheese","category":"Cheese","unit":"pcs","quantity":46},{"name":"premium bar 1kg","category":"Cheese","unit":"bar","quantity":585},{"name":"premium bar 2kg","category":"Cheese","unit":"pcs","quantity":144},{"name":"premium cheesetub","category":"Cheese","unit":"box","quantity":7},{"name":"premium cheesetub","category":"Cheese","unit":"pcs","quantity":38},{"name":"premium slice 1kg","category":"Cheese","unit":"pack","quantity":360},{"name":"Quickmelt 2kg","category":"Cheese","unit":"Pcs","quantity":72},{"name":"quickmelt cheddar bar unbox 2kg","category":"Cheese","unit":"pcs","quantity":0},{"name":"quickmelt cheesetub","category":"Cheese","unit":"pcs","quantity":162},{"name":"ram","category":"Cheese","unit":"pcs","quantity":6},{"name":"regular cheestub","category":"Cheese","unit":"pcs","quantity":290},{"name":"sulit cheese","category":"Cheese","unit":"box","quantity":2},{"name":"sulit cheese","category":"Cheese","unit":"pc","quantity":22},{"name":"swak 500g","category":"Cheese","unit":"bar","quantity":512},{"name":"top chees","category":"Cheese","unit":"pack","quantity":42},{"name":"BUTTER SCOTH KISSES","category":"Chocolate","unit":"pack","quantity":35},{"name":"cadbury celebration","category":"Chocolate","unit":"box","quantity":3},{"name":"cadbury dairymilk 11g","category":"Chocolate","unit":"innerbox","quantity":103},{"name":"ferrero t3","category":"Chocolate","unit":"pcs","quantity":38},{"name":"ferrero triangle","category":"Chocolate","unit":"pcs","quantity":5},{"name":"hershey cockies and cream","category":"Chocolate","unit":"innerbox","quantity":8},{"name":"hershey cookies and cream","category":"Chocolate","unit":"box","quantity":2},{"name":"hershey exotic","category":"Chocolate","unit":"Pcs","quantity":26},{"name":"hershey exotic","category":"Chocolate","unit":"box","quantity":2},{"name":"horry potter kisses","category":"Chocolate","unit":"pcs","quantity":49},{"name":"KINDER BUENO","category":"Chocolate","unit":"Ib","quantity":11},{"name":"kisses chocolate","category":"Chocolate","unit":"packs","quantity":49},{"name":"mix choco muffins","category":"Chocolate","unit":"pcs","quantity":9},{"name":"mix chocolate moist","category":"Chocolate","unit":"pcs","quantity":9},{"name":"pistacio","category":"Chocolate","unit":"pcs","quantity":6},{"name":"pretzel","category":"Chocolate","unit":"pcs","quantity":14},{"name":"PRETZEL","category":"Chocolate","unit":"pack","quantity":9},{"name":"snickers","category":"Chocolate","unit":"innerbox","quantity":14},{"name":"tiny tobleron bosbos","category":"Chocolate","unit":"pcs","quantity":776},{"name":"tiny white toblerone","category":"Chocolate","unit":"pack","quantity":13},{"name":"toblerone in jar","category":"Chocolate","unit":"pcs","quantity":45},{"name":"TRINGLE TOBLERON","category":"Chocolate","unit":"Can","quantity":25},{"name":"capino capucino","category":"Coffee","unit":"pc","quantity":44},{"name":"capino mocha","category":"Coffee","unit":"pc","quantity":46},{"name":"choco latte","category":"Coffee","unit":"box","quantity":13},{"name":"choco latte","category":"Coffee","unit":"pcs","quantity":4},{"name":"jims coffee","category":"Coffee","unit":"pack","quantity":22},{"name":"luyan","category":"Coffee","unit":"pcs","quantity":2},{"name":"macha latte","category":"Coffee","unit":"box","quantity":13},{"name":"macha latte","category":"Coffee","unit":"pcs","quantity":25},{"name":"nescafe creamywhite","category":"Coffee","unit":"set","quantity":10},{"name":"nescafe cremylate","category":"Coffee","unit":"set","quantity":9},{"name":"nescafe orig","category":"Coffee","unit":"set","quantity":9},{"name":"nescafe orig","category":"Coffee","unit":"pcs","quantity":8},{"name":"oatside coffee","category":"Coffee","unit":"case","quantity":71},{"name":"old town coffee creamer","category":"Coffee","unit":"box","quantity":1},{"name":"old town coffee creamer","category":"Coffee","unit":"pcs","quantity":19},{"name":"old town less sugar","category":"Coffee","unit":"pcs","quantity":19},{"name":"old town less sugar","category":"Coffee","unit":"box","quantity":1},{"name":"old town salted caramel","category":"Coffee","unit":"box","quantity":1},{"name":"old town salted caramel","category":"Coffee","unit":"pcs","quantity":2},{"name":"ovo creamer","category":"Coffee","unit":"packs","quantity":366},{"name":"top capucino","category":"Coffee","unit":"box","quantity":1},{"name":"top capucino","category":"Coffee","unit":"set","quantity":19},{"name":"top mochachino","category":"Coffee","unit":"pcs","quantity":24},{"name":"worker blend","category":"Coffee","unit":"pcs","quantity":64},{"name":"inasal oil","category":"Condiments","unit":"pc","quantity":20},{"name":"inasal oil","category":"Condiments","unit":"box","quantity":6},{"name":"carbonell","category":"Cooking Oil","unit":"pcs","quantity":7},{"name":"arla whipping cream","category":"Dairy & Cream","unit":"pc","quantity":0},{"name":"jersey all purpose cream","category":"Dairy & Cream","unit":"box","quantity":14},{"name":"amore butter","category":"Frozen Main","unit":"pcs","quantity":62},{"name":"amore orange cheddar","category":"Frozen Main","unit":"pcs","quantity":1},{"name":"amore unsalted","category":"Frozen Main","unit":"box","quantity":5},{"name":"bacon 500g","category":"Frozen Main","unit":"packs","quantity":7},{"name":"bagnet","category":"Frozen Main","unit":"packs","quantity":28},{"name":"beef trimming 1kg","category":"Frozen Main","unit":"packs","quantity":12},{"name":"beef trimming 500g","category":"Frozen Main","unit":"packs","quantity":6},{"name":"big siomai","category":"Frozen Main","unit":"packs","quantity":78},{"name":"bunty nuggets","category":"Frozen Main","unit":"packs","quantity":4},{"name":"butter","category":"Frozen Main","unit":"pcs","quantity":8},{"name":"cheezy hungarian","category":"Frozen Main","unit":"packs","quantity":23},{"name":"chicken nuggets","category":"Frozen Main","unit":"packs","quantity":11},{"name":"crab stick","category":"Frozen Main","unit":"packs","quantity":24},{"name":"emborg shredded 2kg","category":"Frozen Main","unit":"packs","quantity":0},{"name":"fishball san jose","category":"Frozen Main","unit":"packs","quantity":9},{"name":"fried fish fillet","category":"Frozen Main","unit":"packs","quantity":34},{"name":"fries","category":"Frozen Main","unit":"pcs","quantity":21},{"name":"hash brown","category":"Frozen Main","unit":"packs","quantity":1},{"name":"indong fish","category":"Frozen Main","unit":"pcs","quantity":75},{"name":"isda repack","category":"Frozen Main","unit":"packs","quantity":18},{"name":"jumbo hotdog","category":"Frozen Main","unit":"packs","quantity":10},{"name":"labster siomai","category":"Frozen Main","unit":"packs","quantity":85},{"name":"liempo","category":"Frozen Main","unit":"pcs","quantity":4},{"name":"longganisa","category":"Frozen Main","unit":"packs","quantity":13},{"name":"mixed berries","category":"Frozen Main","unit":"packs","quantity":2},{"name":"neck chicken","category":"Frozen Main","unit":"packs","quantity":4},{"name":"peperoni beats","category":"Frozen Main","unit":"packs","quantity":13},{"name":"pork chop","category":"Frozen Main","unit":"pcs","quantity":38},{"name":"pure foods","category":"Frozen Main","unit":"pack","quantity":5},{"name":"salmon","category":"Frozen Main","unit":"packs","quantity":27},{"name":"shabu-shabu","category":"Frozen Main","unit":"packs","quantity":110},{"name":"shredded 1kg","category":"Frozen Main","unit":"packs","quantity":5},{"name":"skinless garlic","category":"Frozen Main","unit":"pcs","quantity":10},{"name":"skinless pula","category":"Frozen Main","unit":"pcs","quantity":18},{"name":"smoke bacon 1kg","category":"Frozen Main","unit":"packs","quantity":37},{"name":"strawberry","category":"Frozen Main","unit":"packs","quantity":23},{"name":"super stretchy mozza 250g","category":"Frozen Main","unit":"packs","quantity":194},{"name":"swift hotdog","category":"Frozen Main","unit":"packs","quantity":0},{"name":"wagyo beef","category":"Frozen Main","unit":"packs","quantity":8},{"name":"amore butter","category":"frozen store","unit":"pcs","quantity":71},{"name":"bagnet","category":"frozen store","unit":"packs","quantity":2},{"name":"breakfast ham","category":"frozen store","unit":"pcs","quantity":2},{"name":"cheezy hunggarian","category":"frozen store","unit":"packs","quantity":5},{"name":"chicken nuggets","category":"frozen store","unit":"packs","quantity":4},{"name":"crab stick","category":"frozen store","unit":"packs","quantity":3},{"name":"fishball","category":"frozen store","unit":"packs","quantity":2},{"name":"fries","category":"frozen store","unit":"packs","quantity":1},{"name":"isdang siomai","category":"frozen store","unit":"packs","quantity":6},{"name":"jumbo hotdog","category":"frozen store","unit":"packs","quantity":2},{"name":"kikiam","category":"frozen store","unit":"packs","quantity":0},{"name":"liempo","category":"frozen store","unit":"packs","quantity":7},{"name":"longganisa","category":"frozen store","unit":"packs","quantity":7},{"name":"pork chop","category":"frozen store","unit":"packs","quantity":9},{"name":"pure food","category":"frozen store","unit":"packs","quantity":2},{"name":"red I","category":"frozen store","unit":"packs","quantity":4},{"name":"shabu-shabu","category":"frozen store","unit":"pcs","quantity":4},{"name":"squidball","category":"frozen store","unit":"packs","quantity":2},{"name":"swift hotdog","category":"frozen store","unit":"packs","quantity":5},{"name":"tender juicy hotdog","category":"frozen store","unit":"bag","quantity":3},{"name":"wagyu beef","category":"frozen store","unit":"packs","quantity":9},{"name":"magic booba squizy","category":"Gifts","unit":"pcs","quantity":1726},{"name":"rose gift","category":"Gifts","unit":"pc","quantity":106},{"name":"sacks gift","category":"Gifts","unit":"packs","quantity":4},{"name":"banana milk","category":"Milk & Dairy","unit":"box","quantity":49},{"name":"bearbrand","category":"Milk & Dairy","unit":"pcs","quantity":87},{"name":"jersey full cream milk","category":"Milk & Dairy","unit":"pc","quantity":686},{"name":"oatside milk","category":"Milk & Dairy","unit":"pcs","quantity":699},{"name":"buldak","category":"Noodles","unit":"set","quantity":51},{"name":"buldak carboanara","category":"Noodles","unit":"pcs","quantity":3},{"name":"buldak carbonara","category":"Noodles","unit":"set","quantity":1},{"name":"buldak cheese","category":"Noodles","unit":"packs","quantity":2},{"name":"buldak cream","category":"Noodles","unit":"packs","quantity":3},{"name":"buldak rose","category":"Noodles","unit":"pcs","quantity":2},{"name":"buldak rose","category":"Noodles","unit":"pack","quantity":1},{"name":"bull ramen","category":"Noodles","unit":"pcs","quantity":23},{"name":"cheese ramen","category":"Noodles","unit":"set","quantity":32},{"name":"jin ramen","category":"Noodles","unit":"set","quantity":18},{"name":"angel kremdensada","category":"Pantry","unit":"pcs","quantity":12},{"name":"apple cider","category":"Pantry","unit":"Pcs","quantity":549},{"name":"assorted bottle drages green pink silver","category":"Pantry","unit":"pcs","quantity":10},{"name":"assorted bottles drages goldsilver","category":"Pantry","unit":"pcs","quantity":9},{"name":"assorted dragges","category":"Pantry","unit":"pcs","quantity":36},{"name":"biscoff crunchy","category":"Pantry","unit":"pcs","quantity":233},{"name":"biscoff smooth","category":"Pantry","unit":"pcs","quantity":243},{"name":"bonne maman","category":"Pantry","unit":"pcs","quantity":23},{"name":"bread crumbs","category":"Pantry","unit":"pc","quantity":49},{"name":"brownies powder","category":"Pantry","unit":"pc","quantity":6},{"name":"chef magic","category":"Pantry","unit":"box","quantity":3},{"name":"chiffon mix","category":"Pantry","unit":"pcs","quantity":5},{"name":"chiffon powder","category":"Pantry","unit":"pc","quantity":4},{"name":"chilli crunchy","category":"Pantry","unit":"pcs","quantity":47},{"name":"chilli garlic","category":"Pantry","unit":"pcs","quantity":14},{"name":"cocoa tub","category":"Pantry","unit":"pcs","quantity":11},{"name":"coctails","category":"Pantry","unit":"pcs","quantity":0},{"name":"cookies butter","category":"Pantry","unit":"pcs","quantity":10},{"name":"corn chicken","category":"Pantry","unit":"pc","quantity":48},{"name":"dragees bottle silver 200g","category":"Pantry","unit":"pcs","quantity":6},{"name":"dragees pouch","category":"Pantry","unit":"sets","quantity":116},{"name":"drages bottle gold","category":"Pantry","unit":"pcs","quantity":8},{"name":"dried apple","category":"Pantry","unit":"packs","quantity":9},{"name":"equal sugar","category":"Pantry","unit":"pcs","quantity":0},{"name":"kaong green","category":"Pantry","unit":"pc","quantity":0},{"name":"kaong red","category":"Pantry","unit":"pc","quantity":0},{"name":"kaong red","category":"Pantry","unit":"box","quantity":0},{"name":"kaong white","category":"Pantry","unit":"pc","quantity":0},{"name":"kaong white","category":"Pantry","unit":"Pcs","quantity":0},{"name":"knorr soup","category":"Pantry","unit":"pcs","quantity":32},{"name":"knorr soup chicken","category":"Pantry","unit":"box","quantity":6},{"name":"ladys choice original","category":"Pantry","unit":"box","quantity":3},{"name":"ladys choice real mayo","category":"Pantry","unit":"box","quantity":2},{"name":"ladys choice w/ coffee","category":"Pantry","unit":"box","quantity":4},{"name":"lipton","category":"Pantry","unit":"box","quantity":1},{"name":"lipton","category":"Pantry","unit":"IB","quantity":7},{"name":"luyan turmeric","category":"Pantry","unit":"box","quantity":1},{"name":"luyan turmeric","category":"Pantry","unit":"pcs","quantity":48},{"name":"luyang kape","category":"Pantry","unit":"pcs","quantity":18},{"name":"luyang kape","category":"Pantry","unit":"box","quantity":7},{"name":"mega prime","category":"Pantry","unit":"pcs","quantity":6},{"name":"merry ladywhip toppings","category":"Pantry","unit":"pcs","quantity":437},{"name":"michael coco jam","category":"Pantry","unit":"pcs","quantity":12},{"name":"mix muffin","category":"Pantry","unit":"pcs","quantity":5},{"name":"muesle almond","category":"Pantry","unit":"pc","quantity":4},{"name":"muesle banana apple","category":"Pantry","unit":"pc","quantity":20},{"name":"nata green","category":"Pantry","unit":"box","quantity":5},{"name":"nata green","category":"Pantry","unit":"pc","quantity":20},{"name":"nata red","category":"Pantry","unit":"box","quantity":2},{"name":"nata red","category":"Pantry","unit":"pc","quantity":14},{"name":"nata white","category":"Pantry","unit":"pc","quantity":7},{"name":"nata white","category":"Pantry","unit":"box","quantity":0},{"name":"nutela","category":"Pantry","unit":"pc","quantity":1},{"name":"paleta blueberry","category":"Pantry","unit":"pc","quantity":74},{"name":"paleta strawberry","category":"Pantry","unit":"pc","quantity":181},{"name":"pearly condenced","category":"Pantry","unit":"pcs","quantity":10},{"name":"prunes","category":"Pantry","unit":"pack","quantity":1},{"name":"prunes tub","category":"Pantry","unit":"tubs","quantity":24},{"name":"pure honey 30g","category":"Pantry","unit":"pc","quantity":27},{"name":"pure honey 30g","category":"Pantry","unit":"box","quantity":3},{"name":"ritters whole hazel","category":"Pantry","unit":"pcs","quantity":3},{"name":"royal miller honey","category":"Pantry","unit":"pcs","quantity":11},{"name":"sante almond","category":"Pantry","unit":"pcs","quantity":2},{"name":"sante banana choco","category":"Pantry","unit":"pcs","quantity":4},{"name":"siddab chilli","category":"Pantry","unit":"pcs","quantity":398},{"name":"skippy","category":"Pantry","unit":"pc","quantity":1},{"name":"speculos crumbs","category":"Pantry","unit":"packs","quantity":49},{"name":"sriracha mayo","category":"Pantry","unit":"pcs","quantity":9},{"name":"tall","category":"Pantry","unit":"pcs","quantity":5},{"name":"tostitos","category":"Pantry","unit":"pcs","quantity":174},{"name":"yema spread","category":"Pantry","unit":"pcs","quantity":8},{"name":"alcohol 500ml","category":"Personal Care","unit":"pc","quantity":8},{"name":"aloe vera","category":"Personal Care","unit":"pcs","quantity":2},{"name":"assorted perfume","category":"Personal Care","unit":"pc","quantity":100},{"name":"baby lotion","category":"Personal Care","unit":"pc","quantity":16},{"name":"baby powder blue","category":"Personal Care","unit":"set","quantity":414},{"name":"baby powder blue 50g","category":"Personal Care","unit":"pcs","quantity":14},{"name":"baby powder orange","category":"Personal Care","unit":"set","quantity":2},{"name":"baby powder pink","category":"Personal Care","unit":"set","quantity":31},{"name":"baby powder pink 50g","category":"Personal Care","unit":"pcs","quantity":14},{"name":"baby shampoo green 750ml","category":"Personal Care","unit":"pcs","quantity":4},{"name":"baby shampoo green 900ml","category":"Personal Care","unit":"pcs","quantity":5},{"name":"baby towel","category":"Personal Care","unit":"pcs","quantity":36},{"name":"baby wash","category":"Personal Care","unit":"pc","quantity":13},{"name":"body butter (almond milk)","category":"Personal Care","unit":"pcs","quantity":2},{"name":"body butter (peach papaya)","category":"Personal Care","unit":"pcs","quantity":3},{"name":"catol holder","category":"Personal Care","unit":"box","quantity":6},{"name":"cetaphil","category":"Personal Care","unit":"pcs","quantity":384},{"name":"charcoal absorber","category":"Personal Care","unit":"set","quantity":28},{"name":"christmass gift","category":"Personal Care","unit":"sets","quantity":109},{"name":"eco pal","category":"Personal Care","unit":"pcs","quantity":3},{"name":"enchanteur","category":"Personal Care","unit":"set","quantity":15},{"name":"enchanteur","category":"Personal Care","unit":"box","quantity":2},{"name":"ethyl alcohol 1L","category":"Personal Care","unit":"pc","quantity":1},{"name":"ethyl alcohol 1L","category":"Personal Care","unit":"pc","quantity":1},{"name":"Fan","category":"Personal Care","unit":"pcs","quantity":39},{"name":"Fan","category":"Personal Care","unit":"pcs","quantity":39},{"name":"foodtray stainless","category":"Personal Care","unit":"pc","quantity":122},{"name":"forever glow","category":"Personal Care","unit":"set","quantity":27},{"name":"glass set","category":"Personal Care","unit":"sets","quantity":105},{"name":"green cross","category":"Personal Care","unit":"box","quantity":44},{"name":"green cross","category":"Personal Care","unit":"set","quantity":19},{"name":"hair clip","category":"Personal Care","unit":"pcs","quantity":39},{"name":"hana conditioner","category":"Personal Care","unit":"set","quantity":58},{"name":"Jabee Baso","category":"Personal Care","unit":"set","quantity":52},{"name":"kids off lotion","category":"Personal Care","unit":"set","quantity":0},{"name":"laba set","category":"Personal Care","unit":"set","quantity":26},{"name":"Lavender Absorber","category":"Personal Care","unit":"box","quantity":14},{"name":"Lavender Absorber","category":"Personal Care","unit":"set","quantity":14},{"name":"lunch box","category":"Personal Care","unit":"pc","quantity":224},{"name":"make up cotton","category":"Personal Care","unit":"packs","quantity":5},{"name":"mugs car","category":"Personal Care","unit":"pc","quantity":23},{"name":"Myra lotion","category":"Personal Care","unit":"pcs","quantity":106},{"name":"nappy bag","category":"Personal Care","unit":"pc","quantity":60},{"name":"nivea","category":"Personal Care","unit":"box","quantity":24},{"name":"nivea","category":"Personal Care","unit":"pcs","quantity":4},{"name":"palmolive","category":"Personal Care","unit":"pcs","quantity":6},{"name":"ph care","category":"Personal Care","unit":"pc","quantity":1},{"name":"Ph care pink","category":"Personal Care","unit":"pcs","quantity":140},{"name":"ponytail","category":"Personal Care","unit":"pcs","quantity":96},{"name":"sister","category":"Personal Care","unit":"set","quantity":8},{"name":"sister","category":"Personal Care","unit":"box","quantity":8},{"name":"Sleeper indoor","category":"Personal Care","unit":"pcs","quantity":22},{"name":"soft tissue","category":"Personal Care","unit":"pcs","quantity":4},{"name":"st ives","category":"Personal Care","unit":"pcs","quantity":223},{"name":"suave soap","category":"Personal Care","unit":"box","quantity":2},{"name":"suave soap","category":"Personal Care","unit":"set","quantity":39},{"name":"sweetpea","category":"Personal Care","unit":"pc","quantity":20},{"name":"sweetpea","category":"Personal Care","unit":"box","quantity":7},{"name":"toothbrush kids","category":"Personal Care","unit":"packs","quantity":10},{"name":"toothpaste alert","category":"Personal Care","unit":"pcs","quantity":12},{"name":"towel blue","category":"Personal Care","unit":"pcs","quantity":17},{"name":"towel gray","category":"Personal Care","unit":"pcs","quantity":26},{"name":"tuff","category":"Personal Care","unit":"pc","quantity":12},{"name":"vaseline 200ml","category":"Personal Care","unit":"pc","quantity":1},{"name":"vaseline 400ml","category":"Personal Care","unit":"pcs","quantity":18},{"name":"white dove baby powder","category":"Personal Care","unit":"pc","quantity":41},{"name":"wine glass","category":"Personal Care","unit":"sets","quantity":66},{"name":"burger sauce 3.5kg","category":"Sauces","unit":"pc","quantity":0},{"name":"catsup sauce","category":"Sauces","unit":"pc","quantity":1},{"name":"cheese sauce 2.5kg","category":"Sauces","unit":"pc","quantity":1},{"name":"cream cheese spread 500g","category":"Sauces","unit":"pack","quantity":440},{"name":"D.E cheese sauce 500g","category":"Sauces","unit":"pc","quantity":130},{"name":"dee thai chilli sauce","category":"Sauces","unit":"pcs","quantity":118},{"name":"easypro","category":"Sauces","unit":"pc","quantity":26},{"name":"kewpie mayonaise 130g","category":"Sauces","unit":"pc","quantity":86},{"name":"KEWPIE ROASTED 1LTR","category":"Sauces","unit":"pcs","quantity":867},{"name":"kewpie roasted 210ml","category":"Sauces","unit":"pcs","quantity":0},{"name":"kewpie roasted 500ml","category":"Sauces","unit":"pc","quantity":369},{"name":"sriracha","category":"Sauces","unit":"Pcs","quantity":175},{"name":"thousand island","category":"Sauces","unit":"pc","quantity":20},{"name":"thousand island","category":"Sauces","unit":"box","quantity":14},{"name":"black forest","category":"Snacks","unit":"pc","quantity":37},{"name":"crunchy banana","category":"Snacks","unit":"pc","quantity":3},{"name":"crunchy classic","category":"Snacks","unit":"pc","quantity":59},{"name":"crunchy fruit","category":"Snacks","unit":"pc","quantity":63},{"name":"doritos","category":"Snacks","unit":"pcs","quantity":3},{"name":"doritos","category":"Snacks","unit":"Pcs","quantity":79},{"name":"loacker","category":"Snacks","unit":"pc","quantity":320},{"name":"nova","category":"Snacks","unit":"pcs","quantity":3},{"name":"seasoned laver","category":"Snacks","unit":"box","quantity":2},{"name":"american mayo","category":"Spreads","unit":"pcs","quantity":524},{"name":"arla spread 140grms","category":"Spreads","unit":"pcs","quantity":922},{"name":"arla spread 240grms","category":"Spreads","unit":"pcs","quantity":30},{"name":"finetti hazelnut 1kg","category":"Spreads","unit":"pcs","quantity":63},{"name":"finetti hazelnut 200g","category":"Spreads","unit":"pcs","quantity":158},{"name":"Goya hazelnut","category":"Spreads","unit":"pcs","quantity":119},{"name":"nutela","category":"Spreads","unit":"Pcs","quantity":128},{"name":"basahan","category":"Store Supplies","unit":"pcs","quantity":60},{"name":"burger sauce","category":"Store Supplies","unit":"pcs","quantity":4}];
let products = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
if (!Array.isArray(products)) {
  products = SEED_PRODUCTS.map((p,i)=>({...p,id:"xlsx-"+String(i+1).padStart(4,"0"),barcode:"",reorder:0,expiry:"",notes:""}));
  localStorage.setItem(STORAGE_KEY,JSON.stringify(products));
}
const today=()=>new Date(new Date().toDateString());
const dateDiff=d=>Math.ceil((new Date(d+"T00:00:00")-today())/86400000);

let cloudClient=null,currentCloudUser=null,cloudSyncBusy=false;
const ALLOWED_EMAIL="orenzoinventory@gmail.com";
document.body.classList.add("auth-locked");
function lockApp(){document.body.classList.add("auth-locked");}
function unlockApp(){document.body.classList.remove("auth-locked");}
function rejectUnauthorized(){currentCloudUser=null;lockApp();cloudStatus("Sign in required");cloudClient.auth.signOut();}
const cloudStatus=(message,connected=false)=>{const el=$("cloudStatus");if(el){el.textContent=message;el.classList.toggle("connected",connected);}};
const cloudRow=p=>({id:String(p.id),user_id:currentCloudUser.id,name:p.name,category:p.category||"",unit:p.unit||"pcs",quantity:Number(p.quantity)||0,reorder:Number(p.reorder)||0,barcode:p.barcode||"",expiry:p.expiry||null,notes:p.notes||"",purchase_cost:p.purchase_cost===""||p.purchase_cost==null?null:Number(p.purchase_cost),selling_price:p.selling_price===""||p.selling_price==null?null:Number(p.selling_price)});
async function loadCloudInventory(user){
 if((user?.email||"").toLowerCase()!==ALLOWED_EMAIL){alert("Access denied. Tanging "+ALLOWED_EMAIL+" lang ang pinapayagang gumamit ng Orenzo Inventory Pro.");rejectUnauthorized();return;}
 unlockApp();
 currentCloudUser=user;loadAccountAvatarFromCloud(user);$("cloudLoginBtn").hidden=true;$("cloudSignOutBtn").hidden=false;cloudStatus("Loading cloud…");
 const {data,error}=await cloudClient.from("products").select("*").eq("user_id",user.id).order("created_at",{ascending:true});
 if(error){cloudStatus("Cloud error");alert("Hindi mabasa ang cloud inventory: "+error.message);return;}
 if(data.length){
  products=data.map(r=>({id:r.id,name:r.name,category:r.category,unit:r.unit,quantity:Number(r.quantity),reorder:Number(r.reorder),barcode:r.barcode||"",expiry:r.expiry||"",notes:r.notes||"",purchase_cost:r.purchase_cost==null?"":Number(r.purchase_cost),selling_price:r.selling_price==null?"":Number(r.selling_price)}));
  localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();refreshExecutiveAnalytics();cloudStatus("Cloud connected · "+products.length+" products",true);
 }else if(products.length){
  cloudStatus("Migrating local products…");
  const {error:uploadError}=await cloudClient.from("products").upsert(products.map(cloudRow),{onConflict:"user_id,id"});
  if(uploadError){cloudStatus("Sync error");alert("Hindi na-upload ang local inventory: "+uploadError.message);return;}
  cloudStatus("Cloud connected · "+products.length+" products",true);refreshExecutiveAnalytics();
 }else {cloudStatus("Cloud connected · 0 products",true);refreshExecutiveAnalytics();}
}
async function syncCloudInventory(){
 if(!cloudClient||!currentCloudUser){cloudStatus("Cloud not connected");alert("Hindi pa connected sa cloud. Hindi ise-save ang product changes. Mag-login at hintaying maging Cloud connected.");return false;}
 if(cloudSyncBusy){alert("May ongoing cloud save. Maghintay muna bago mag-edit ulit.");return false;}
 localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();
 cloudSyncBusy=true;cloudStatus("Saving cloud…");
 try{
  const rows=products.map(cloudRow);
  const {error}=rows.length?await cloudClient.from("products").upsert(rows,{onConflict:"user_id,id"}):{error:null};
  if(error){
   cloudStatus("Sync error");console.error(error);
   alert("Na-save locally pero pumalya ang cloud sync: "+error.message+"\n\nI-check ang internet/cloud connection. I-verify muna ang stock bago ulitin ang import.");
   return false;
  }
  cloudStatus("Cloud synced · "+products.length+" products",true);return true;
 }catch(error){
  cloudStatus("Cloud connection failed");console.error("Cloud inventory sync failed:",error);
  alert("Na-save locally pero pumalya ang cloud sync: "+(error?.message||"Network request failed")+
   "\n\nHindi makumpirma kung natanggap ng cloud ang request. I-refresh ang cloud inventory at i-verify muna ang stock bago ulitin ang import.");
  return false;
 }finally{
  cloudSyncBusy=false;
 }
}
const save=()=>syncCloudInventory();
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function statusOf(p){
 if(p.expiry && dateDiff(p.expiry)<0)return ["Expired","expired"];
 if(p.expiry && dateDiff(p.expiry)<=30)return ["Expiring soon","soon"];
 if(Number(p.quantity)===0)return ["Out of stock","low"];
 if(Number(p.reorder)>0 && Number(p.quantity)<=Number(p.reorder))return ["Low stock","low"];
 return ["In stock","good"];
}
function render(){
 $("totalProducts").textContent=products.length;
 $("totalUnits").textContent=products.reduce((n,p)=>n+Number(p.quantity||0),0).toLocaleString();
 $("lowCount").textContent=products.filter(p=>Number(p.quantity)===0 || (Number(p.reorder)>0 && Number(p.quantity)<=Number(p.reorder))).length;
 $("expiredCount").textContent=products.filter(p=>p.expiry && dateDiff(p.expiry)<0).length;
 const categories=[...new Set(products.map(p=>p.category).filter(Boolean))].sort();
 const current=$("categoryFilter").value;
 $("categoryFilter").innerHTML='<option value="">All categories</option>'+categories.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("");
 $("categoryFilter").value=categories.includes(current)?current:"";
 const q=$("searchInput").value.trim().toLowerCase(),cat=$("categoryFilter").value,f=$("statusFilter").value;
 const filtered=products.filter(p=>{
  const st=statusOf(p)[1];
  return (!q||`${p.name} ${p.barcode||""} ${p.category} ${p.unit}`.toLowerCase().includes(q))&&(!cat||p.category===cat)&&
  (f==="all"||(f==="low"&&(Number(p.quantity)===0||(Number(p.reorder)>0&&Number(p.quantity)<=Number(p.reorder))))||(f==="expired"&&st==="expired")||(f==="expiring"&&st==="soon"));
 });
 $("productRows").innerHTML=filtered.map(p=>{
  const [st,cls]=statusOf(p);
  return `<tr class="product-row">
  <td data-label="Product" class="product-cell"><div class="product-cell-main"><span class="product-mark">P</span><div class="product-copy"><div class="product-name">${esc(p.name)}</div><div class="product-meta">${p.barcode?'<span class="meta-label">Barcode</span> '+esc(p.barcode):'<span class="meta-muted">No barcode recorded</span>'}</div></div></div></td>
  <td data-label="Category"><span class="category-tag">${esc(p.category||"Uncategorized")}</span></td>
  <td data-label="On hand"><div class="stock-cell"><strong class="qty">${Number(p.quantity).toLocaleString()}</strong><span class="stock-unit">${esc(p.unit)}</span></div></td>
  <td data-label="Reorder level"><span class="detail-value">${Number(p.reorder)>0?Number(p.reorder).toLocaleString()+" "+esc(p.unit):"—"}</span><span class="detail-hint">${Number(p.reorder)>0?"Reorder threshold":"No threshold set"}</span></td>
  <td data-label="Expiry"><span class="detail-value">${p.expiry?new Date(p.expiry+"T00:00:00").toLocaleDateString():"—"}</span><span class="detail-hint">${p.expiry?"Expiry date":"No expiry recorded"}</span></td>
  <td data-label="Status"><span class="pill ${cls}">${st}</span></td>
  <td data-label="Actions"><div class="actions"><button class="mini-btn icon-action" data-edit="${p.id}" aria-label="Edit product" title="Edit product"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 16-.8 4.8L8 20l11-11-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/></svg></button><button class="mini-btn icon-action danger-action" data-delete="${p.id}" aria-label="Delete product" title="Delete product"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/></svg></button></div></td></tr>`;
 }).join("");
 $("emptyState").hidden=filtered.length>0;
 $("productRows").parentElement.style.display=filtered.length?"":"none";
 $("alertStrip").hidden=products.length===0;
 $("alertText").textContent=`${$("lowCount").textContent} product(s) with zero/low stock · ${$("expiredCount").textContent} expired product(s).`;
}
const LAST_CATEGORY_KEY="orenzo_inventory_last_category_v1";
function refreshProductCategoryOptions(selected=""){
 const select=$("category");
 const categories=[...new Set(products.map(p=>String(p.category||"").trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 if(selected&&!categories.includes(selected))categories.push(selected);
 select.innerHTML=categories.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join("");
 if(!categories.length)select.innerHTML='<option value="Others">Others</option>';
 if(selected)select.value=selected;
}
function openProduct(p=null){
 $("productForm").reset();$("productId").value=p?.id||"";
 $("dialogTitle").textContent=p?"Edit Product":"Add Product";
 const lastCategory=localStorage.getItem(LAST_CATEGORY_KEY)||"";
 const preferred=p?.category||(lastCategory||"Cheese");
 refreshProductCategoryOptions(preferred);
 $("name").value=p?.name||"";$("category").value=preferred;$("barcode").value=p?.barcode||"";
 $("quantity").value=p?.quantity??0;$("reorder").value=p?.reorder??0;$("unit").value=p?.unit||"pcs";
 $("expiry").value=p?.expiry||"";$("notes").value=p?.notes||"";$("purchaseCost").value=p?.purchase_cost??"";$("sellingPrice").value=p?.selling_price??"";$("productDialog").showModal();
 $("name").focus();
}
function openMovement(id,type){
 const p=products.find(x=>x.id===id);if(!p)return;
 $("movementTitle").textContent=type==="in"?"Stock In":"Stock Out";$("movementProductId").value=id;
 $("movementProductName").textContent=`${p.name} · Current stock: ${p.quantity} ${p.unit}`;
 $("movementQty").value=1;$("movementNote").value="";$("movementDialog").showModal();
}
let movementType="in";
$("addProductBtn").onclick=()=>openProduct();$("emptyAddBtn").onclick=()=>openProduct();
document.addEventListener("keydown",e=>{
 const key=e.key.toLowerCase();
 const typing=e.target.matches("input,textarea,select,[contenteditable='true']");
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&key==="i"){
  if(typing)return;
  e.preventDefault();
  if(products.length)openQuickMovement("in");else alert("Wala pang product records.");
  return;
 }
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&key==="o"){
  if(typing)return;
  e.preventDefault();
  if(products.length)openQuickMovement("out");else alert("Wala pang product records.");
  return;
 }
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&key==="a"&&!$("productDialog").open){
  if(typing)return;
  e.preventDefault();openProduct();return;
 }
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&key==="q"&&$("productDialog").open){
  e.preventDefault();$("quantity").focus();$("quantity").select();return;
 }
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&key==="s"&&$("productDialog").open){
  e.preventDefault();
  const form=$("productForm");
  if(form.requestSubmit)form.requestSubmit();
  else form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
 }
});
$("closeDialog").onclick=$("cancelDialog").onclick=()=>$("productDialog").close();
$("closeMovement").onclick=$("cancelMovement").onclick=()=>$("movementDialog").close();
$("productForm").onsubmit=async e=>{
 e.preventDefault();
 if(!currentCloudUser||!cloudClient){alert("Hindi connected sa cloud. Mag-login at hintaying lumabas ang Cloud connected bago mag-save.");return;}
 if(cloudSyncBusy){alert("May ongoing cloud save. Maghintay muna.");return;}
 const id=$("productId").value||crypto.randomUUID();
 const selectedCategory=$("category").value;
 const p={id,name:$("name").value.trim(),category:selectedCategory,barcode:$("barcode").value.trim(),quantity:Number($("quantity").value),reorder:Number($("reorder").value),unit:$("unit").value,expiry:$("expiry").value,notes:$("notes").value.trim(),purchase_cost:$("purchaseCost").value===""?"":Number($("purchaseCost").value),selling_price:$("sellingPrice").value===""?"":Number($("sellingPrice").value)};
 const index=products.findIndex(x=>String(x.id)===String(id));
 const previous=index>=0?{...products[index]}:null;
 localStorage.setItem(LAST_CATEGORY_KEY,selectedCategory);
 cloudSyncBusy=true;cloudStatus("Saving product…");
 try{
  let result;
  if(previous){
   const row=cloudRow(p);
   const {id:recordId,user_id,...changes}=row;
   result=await cloudClient.from("products").update(changes)
    .eq("user_id",currentCloudUser.id).eq("id",String(id))
    .select("id,name").maybeSingle();
  }else{
   result=await cloudClient.from("products").insert(cloudRow(p))
    .select("id,name").single();
  }
  if(result.error)throw result.error;
  if(!result.data||String(result.data.id)!==String(id)||result.data.name!==p.name){
   throw new Error("Hindi na-verify ang updated product record sa cloud. Walang local change na ia-apply.");
  }
  if(index>=0)products[index]=p;else products.push(p);
  localStorage.setItem(STORAGE_KEY,JSON.stringify(products));
  render();refreshExecutiveAnalytics();cloudStatus("Cloud synced · "+products.length+" products",true);
  $("productDialog").close();
 }catch(error){
  cloudStatus("Product save failed");
  console.error("Product record save failed:",error);
  alert("Hindi nakumpirma ang product save sa cloud: "+(error?.message||"Unknown error")+
   "\n\nWalang local update na ise-save. I-check ang internet at subukan ulit.");
 }finally{
  cloudSyncBusy=false;
 }
};
$("movementForm").onsubmit=async e=>{
 e.preventDefault();const p=products.find(x=>x.id===$("movementProductId").value);if(!p)return;
 const qty=Number($("movementQty").value);const btn=$("movementTitle").textContent;
 if(!Number.isFinite(qty)||qty<=0){alert("Enter a valid quantity.");return;}
 if(btn==="Stock Out"&&qty>Number(p.quantity)){alert("Insufficient stock. Available: "+p.quantity);return;}
 const previous=Number(p.quantity)||0,delta=btn==="Stock In"?qty:-qty;
 p.quantity=previous+delta;
 const ok=await save();
 if(!ok){p.quantity=previous;localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();return;}
 await recordStockMovements([{product_id:p.id,product_name:p.name,movement_type:btn==="Stock In"?"stock_in":"stock_out",quantity:qty,previous_quantity:previous,new_quantity:p.quantity,unit:p.unit,reference:$("movementNote").value.trim(),notes:"Manual movement"}]);
 $("movementDialog").close();
};
$("productRows").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.move){movementType=b.dataset.move;openMovement(b.dataset.id,b.dataset.move);}
 if(b.dataset.edit)openProduct(products.find(p=>p.id===b.dataset.edit));
 if(b.dataset.delete&&confirm("Delete this product record?")){const deletedId=b.dataset.delete;products=products.filter(p=>p.id!==deletedId);if(currentCloudUser){cloudClient.from("products").delete().eq("user_id",currentCloudUser.id).eq("id",deletedId).then(({error})=>{if(error)alert("Cloud delete failed: "+error.message);});}save();}
});
["searchInput","categoryFilter","statusFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",render));
$("showLowBtn").onclick=()=>{$("statusFilter").value="low";render();};
$("exportProductsFullBtn").onclick=async()=>{
 if(!products.length){alert("Walang product records na ie-export.");return;}
 if(!window.ExcelJS){alert("Hindi pa available ang Excel exporter. I-refresh ang page at subukan ulit.");return;}
 const workbook=new ExcelJS.Workbook();
 workbook.creator="Orenzo Inventory Pro";
 workbook.created=new Date();
 const ws=workbook.addWorksheet("Products", {views:[{state:"frozen",ySplit:1}]});
 // Export every field present on the live product objects so recovery keeps IDs and all available metadata.
 const preferred=["id","name","category","barcode","quantity","unit","reorder","expiry","notes","purchase_cost","selling_price"];
 const keys=[...new Set([...preferred.filter(k=>products.some(p=>Object.prototype.hasOwnProperty.call(p,k))),...products.flatMap(p=>Object.keys(p||{}))])];
 ws.columns=keys.map(key=>({key,width:Math.min(36,Math.max(14,key.length+4))}));
 ws.addRow(keys.map(k=>k.replace(/_/g," ").replace(/\\b\\w/g,c=>c.toUpperCase())));
 ws.getRow(1).height=24;
 ws.getRow(1).font={bold:true,color:{argb:"FFFFFFFF"}};
 ws.getRow(1).fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF9A4D16"}};
 ws.getRow(1).alignment={vertical:"middle",wrapText:true};
 products.slice().sort((a,b)=>String(a.category||"").localeCompare(String(b.category||""))||String(a.name||"").localeCompare(String(b.name||""))).forEach(p=>{
  ws.addRow(keys.map(k=>{
   const v=p?.[k];
   if(v===undefined||v===null)return "";
   if(typeof v==="object")return JSON.stringify(v);
   return v;
  }));
 });
 ws.autoFilter={from:{row:1,column:1},to:{row:Math.max(1,ws.rowCount),column:keys.length}};
 ws.eachRow((row,n)=>{if(n>1)row.alignment={vertical:"middle",wrapText:true};});
 try{
  const buffer=await workbook.xlsx.writeBuffer();
  const blob=new Blob([buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="orenzo-products-full-export-"+new Date().toISOString().slice(0,10)+".xlsx";
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }catch(err){console.error(err);alert("Hindi nagawa ang Products Excel export: "+err.message);}
};
$("exportBtn").onclick=async()=>{
 if(!window.ExcelJS){alert("Hindi pa available ang Excel exporter. I-refresh ang page at subukan ulit.");return;}
 const workbook=new ExcelJS.Workbook();workbook.creator="Orenzo Inventory Pro";workbook.created=new Date();
 const grouped=new Map();
 products.slice().sort((a,b)=>String(a.category||"Uncategorized").localeCompare(String(b.category||"Uncategorized"))||String(a.name||"").localeCompare(String(b.name||""))).forEach(p=>{const c=String(p.category||"Uncategorized").trim()||"Uncategorized";if(!grouped.has(c))grouped.set(c,[]);grouped.get(c).push(p);});
 const sections=[...grouped.entries()].flatMap(([category,items])=>{const parts=[];for(let i=0;i<items.length;i+=21)parts.push({category,items:items.slice(i,i+21)});return parts;});
 let sheetNo=1,ws,rowNo=1;
 const newSheet=()=>{ws=workbook.addWorksheet("Stock "+String(sheetNo++).padStart(2,"0"));ws.columns=[{key:"name",width:42.83},{key:"unit",width:16.83},{key:"stock",width:14.83}];rowNo=1;};
 newSheet();
 sections.forEach(section=>{
  if(rowNo+section.items.length+1>25)newSheet();
  const title=ws.addRow([section.category]);ws.mergeCells(rowNo,1,rowNo,3);title.height=24;
  title.getCell(1).font={bold:true,color:{argb:"FF713F12"}};title.getCell(1).fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF4B183"}};title.getCell(1).alignment={horizontal:"left",vertical:"middle"};rowNo++;
  const header=ws.addRow(["Name","Unit","Stock"]);header.height=20;
  header.eachCell(cell=>{cell.font={bold:true,color:{argb:"FF7C2D12"}};cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFFCE4D6"}};cell.alignment={horizontal:"center",vertical:"middle"};cell.border={bottom:{style:"thin",color:{argb:"FFD9A078"}}};});rowNo++;
  section.items.forEach(p=>{const row=ws.addRow([p.name||"",p.unit||"",Number(p.quantity)||0]);row.height=22;row.getCell(1).alignment={horizontal:"left",vertical:"middle"};row.getCell(2).alignment={horizontal:"left",vertical:"middle"};row.getCell(3).alignment={horizontal:"center",vertical:"middle"};rowNo++;});
 });
 try{const buffer=await workbook.xlsx.writeBuffer();const blob=new Blob([buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="orenzo-inventory-stock.xlsx";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(err){console.error(err);alert("Hindi nagawa ang Excel export: "+err.message);}
};
$("exportLowStockBtn").onclick=async()=>{
 const lowStock=products.filter(p=>Number(p.quantity)===0||(Number(p.reorder)>0&&Number(p.quantity)<=Number(p.reorder))).slice().sort((a,b)=>String(a.category||"").localeCompare(String(b.category||""))||String(a.name||"").localeCompare(String(b.name||"")));
 if(!lowStock.length){alert("Walang low-stock products sa inventory ngayon.");return;}
 if(!window.ExcelJS){alert("Hindi pa available ang Excel exporter. I-refresh ang page at subukan ulit.");return;}
 const workbook=new ExcelJS.Workbook();workbook.creator="Orenzo Inventory Pro";workbook.created=new Date();
 const ws=workbook.addWorksheet("Low Stock",{views:[{state:"frozen",ySplit:4}]});
 ws.columns=[{key:"no",width:7},{key:"name",width:36},{key:"category",width:22},{key:"stock",width:14},{key:"reorder",width:16},{key:"unit",width:12},{key:"status",width:18}];
 ws.mergeCells("A1:G1");ws.getCell("A1").value="ORENZO INVENTORY PRO";ws.getCell("A1").font={bold:true,size:16,color:{argb:"FFFFFFFF"}};ws.getCell("A1").fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF9A4D16"}};ws.getCell("A1").alignment={horizontal:"center",vertical:"middle"};ws.getRow(1).height=28;
 ws.mergeCells("A2:G2");ws.getCell("A2").value="LOW STOCK PRODUCTS REPORT";ws.getCell("A2").font={bold:true,size:13,color:{argb:"FF7C2D12"}};ws.getCell("A2").alignment={horizontal:"center",vertical:"middle"};ws.getRow(2).height=23;
 ws.mergeCells("A3:G3");ws.getCell("A3").value="Generated: "+new Date().toLocaleString()+"    |    Total low-stock records: "+lowStock.length;ws.getCell("A3").font={italic:true,size:10,color:{argb:"FF666666"}};ws.getCell("A3").alignment={horizontal:"center"};ws.getRow(3).height=20;
 const header=ws.addRow(["No.","Product Name","Category","Current Stock","Reorder Level","Unit","Status"]);
 header.height=24;header.eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFB96524"}};c.alignment={horizontal:"center",vertical:"middle",wrapText:true};c.border={bottom:{style:"thin",color:{argb:"FF8A4B20"}}};});
 lowStock.forEach((p,i)=>{
  const qty=Number(p.quantity)||0,reorder=Number(p.reorder)||0;
  const row=ws.addRow([i+1,p.name||"",p.category||"",qty,reorder||"Not set",p.unit||"",qty===0?"OUT OF STOCK":"LOW STOCK"]);
  row.height=22;row.eachCell(c=>{c.alignment={vertical:"middle",horizontal:[1,4,5,6,7].includes(c.col)?"center":"left"};c.border={bottom:{style:"hair",color:{argb:"FFE5D5C8"}}};});
  row.getCell(7).font={bold:true,color:{argb:qty===0?"FFC00000":"FF9A4D16"}};
  if(i%2===1)row.eachCell(c=>c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFFFF8F2"}});
 });
 ws.autoFilter={from:"A4",to:"G"+(4+lowStock.length)};
 ws.pageSetup={orientation:"landscape",paperSize:ws.PAPER_LETTER,fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:0.25,right:0.25,top:0.5,bottom:0.5,header:0.2,footer:0.2}};
 ws.pageSetup.printTitlesRow="1:4";ws.pageSetup.horizontalCentered=true;
 ws.footer=[{text:"Orenzo Inventory Pro · Low Stock Report",alignment:"center"}];
 try{const buffer=await workbook.xlsx.writeBuffer();const blob=new Blob([buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="orenzo-low-stock-products.xlsx";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(err){console.error(err);alert("Hindi nagawa ang Low Stock Excel: "+err.message);}
};
function download(content,name,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}
$("importBtn").onclick=()=>$("csvFile").click();
$("csvFile").onchange=async e=>{
 const file=e.target.files[0];if(!file)return;const rows=parseCSV(await file.text());
 if(rows.length<2){alert("CSV file has no product rows.");return;}
 const headers=rows[0].map(x=>x.trim().toLowerCase());
 if(!["name","category","quantity"].every(k=>headers.includes(k))){alert("CSV needs name, category, quantity columns.");e.target.value="";return;}
 let added=0;rows.slice(1).filter(r=>r.some(Boolean)).forEach(row=>{
  const o={};headers.forEach((h,i)=>o[h]=row[i]??"");
  products.push({id:crypto.randomUUID(),name:o.name,category:o.category||"Uncategorized",unit:o.unit||"pcs",quantity:Number(o.quantity)||0,reorder:Number(o.reorder)||0,barcode:o.barcode||"",expiry:o.expiry||"",notes:o.notes||""});added++;
 });
 save();alert(`${added} product(s) imported.`);e.target.value="";
};

const WAYBILL_IMPORTS_KEY="orenzo_waybill_imports_v1";
let waybillRows=[],waybillFingerprint="";
const normalizeWaybillName=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
const WAYBILL_ALIASES={
 "regularcheesetub":"regularcheestub",
 "palettablueberry":"paletablueberry",
 "easymeltsliced":"easymeltslice",
 "cadburrycelebrations":"cadburycelebration",
 "kewpieroasted1l":"kewpieroasted1ltr",
 "speculoos":"speculos",
 "jerseyprinted":"jerseyprint",
 "tobleronejar":"tobleroneinjar",
 "magicbobasquishy":"magicboobasquizy",
 "premiumsliced":"premiumslice1kg",
 "jimmscoffee":"jimscoffee",
 "hersheycookiesncreme":"hersheycookiesandcream",
 "arlaspread140g":"arlaspread140grms",
 "arlaspreadsmall":"arlaspread140grms",
 "arlaspreadbig":"arlaspread240grms",
 "babypowder":"babypowderblue",
 "mybabypowder350g":"babypowderblue",
 "bega":"begaslicedcheese1kg",
 "tobleronetriangle":"tringletobleron",
 "topchiz":"topchees",
 "finetti":"finettihazelnut200g",
 "anchor":"anchorcc",
 "pistachio":"pistacio",
 "cocoapowder":"cocoatub",
 "creamcheesespread":"creamcheesespread500g",
 "burgersauce":"burgersauce35kg",
 "biscoffspreadcrunchy":"biscoffcrunchy",
 "biscoffspreadsmooth":"biscoffsmooth",
 "swakcheese500g":"swak500g",
 "merryladywhipyellow":"merryladywhiptoppings",
 "palettastrawberry":"paletastrawberry",
 "crumbsspeculoos":"speculoscrumbs",
 "tobleronetiny":"tobleroneinjar",
 "pranmaltmilkbiscuits":"pranmaltmilk",
 "oatsidecoffeebox":"oatsidecoffee",
 "magnoliaquickmelt19kg":"magnoliaqm19kg",
 "hersheysexoticdark":"hersheyexotic",
 "cheesesauce500g":"decheesesauce500g",
 "11gdairymilkinnerbox":"cadburydairymilk11g",
 "cadburyinnerbox":"cadburydairymilk11g",
 "blestcharcoal":"charcoalabsorber",
 "enchanteurpowder":"enchanteur",
 "magnoliaquickmelt":"magnoliaqm19kg",
 "pizzamozarellashredded1kg":"shredded1kg",
 "bananamilkpercase":"bananamilk",
 "easyprocheesesauce":"easypro",
 "250gmozzarepacked":"superstretchymozza250g",
 "pizzamozzarellashredded1kg":"shredded1kg",
 "250gsuperstretchymozzarella":"superstretchymozza250g",
 "americangardenmayo":"americanmayo",
 "american":"americanmayo",
 "quickmelttub":"quickmeltcheesetub",
 "milkjersey":"jerseyfullcreammilk",
 "drageesgold":"dragesbottlegold",
 "goyaspread":"goyahazelnut",
 "goyahazelnut":"goyahazelnut",
 "lavender":"lavenderabsorber",
 "apc":"angelallpurpose",
 "teriyaki":"chickenteriyaki",
 "jimmcoffee":"jimscoffee",
 "myrahydrating":"myralotion",
 "motsapple":"mottsapple",
 "speculosbiscuit":"speculos"
,
 "americangardenvegetarianmayonnaise":"americanmayo",
 "angelapcbox":"angelallpurpose",
 "arlacheesyspreadbig":"arlaspread240grms",
 "arlacheesyspreadsmall":"arlaspread140grms",
 "bearbrandpowderedmilk":"bearbrand",
 "begasliced":"begaslicedcheese1kg",
 "finetispread200g":"finettihazelnut200g",
 "goyadoublehazelnutspread":"goyahazelnut",
 "mottsapplejuice254l":"mottsapple",
 "myrahydratingglowvitaminlotion":"myralotion",
 "pistachiodubaichocolate":"pistacio",
 "stivesgentlesmoothingscrub50g":"stives",
 "sweetpeafoaminghandwash":"sweetpea",
 "teriyakican":"chickenteriyaki",
 "topchizcheddar250g":"topchees"
};
const WAYBILL_TARGET_FILTERS={
 "sweetpea":p=>String(p.category||"").trim().toLowerCase()==="personal care"&&String(p.unit||"").trim().toLowerCase()==="pc",
 "easymeltsliced":p=>String(p.unit||"").trim().toLowerCase()==="pcs",
 "hansungpork":p=>String(p.category||"").trim().toLowerCase()==="canned goods"&&Number(p.quantity)===Math.max(...products.filter(x=>normalizeWaybillName(x.name)==="hansungpork"&&String(x.category||"").trim().toLowerCase()==="canned goods").map(x=>Number(x.quantity)||0)),
 "suavesoap":p=>String(p.unit||"").trim().toLowerCase()==="pcs",
 "magnoliaquickmelt":p=>normalizeWaybillName(p.name)==="magnoliaqm19kg"&&String(p.category||"").trim().toLowerCase()==="cheese"&&String(p.unit||"").trim().toLowerCase()==="pcs",
 "magnoliaquickmelt19kg":p=>normalizeWaybillName(p.name)==="magnoliaqm19kg"&&String(p.category||"").trim().toLowerCase()==="cheese"&&String(p.unit||"").trim().toLowerCase()==="pcs",
 "inasaloil":p=>String(p.unit||"").trim().toLowerCase()==="pc",
 "hersheysexoticdark":p=>String(p.unit||"").trim().toLowerCase()==="pcs",
 "premiumcheesetub":p=>String(p.unit||"").trim().toLowerCase()==="pcs",
 "oatsidecoffeebox":p=>String(p.unit||"").trim().toLowerCase()==="case",
 "ovaltine":p=>String(p.unit||"").trim().toLowerCase()==="pc",
 "danishbig":p=>String(p.unit||"").trim().toLowerCase()==="pc",
 "suavesoap":p=>String(p.unit||"").trim().toLowerCase()==="pcs"
};
const WAYBILL_SKIP_NAMES=new Set(["coonly"]);
const WAYBILL_ZERO_STOCK_NAMES=new Set(["regularcheestub","arlamozza23kg"]);
const waybillMatchKey=s=>{const key=normalizeWaybillName(s);return WAYBILL_ALIASES[key]||key;};
const excludedWaybillCategory=c=>["store supplies","frozen store"].includes(String(c||"").trim().toLowerCase());
$("waybillImportBtn").onclick=()=>{$("waybillFile").value="";$("waybillRows").innerHTML="";$("waybillSummary").textContent="Pumili ng CSV file para simulan."; $("waybillApply").disabled=true;waybillRows=[];waybillFingerprint="";$("waybillDialog").showModal();};
$("waybillClose").onclick=$("waybillCancel").onclick=()=>$("waybillDialog").close();
$("waybillFile").onchange=async e=>{
 const files=[...(e.target.files||[])];if(!files.length)return;
 if(!currentCloudUser){alert("Mag-login muna at tiyaking Cloud synced bago mag-import.");e.target.value="";return;}
 const prior=JSON.parse(localStorage.getItem(WAYBILL_IMPORTS_KEY)||"[]");
 const grouped=new Map(),fileHashes=[];
 for(const file of files){
  const ext=(file.name.split(".").pop()||"").toLowerCase();
  if(!["csv","xlsx","xls"].includes(ext)){alert("CSV at Excel .xls/.xlsx files lang ang supported.");e.target.value="";return;}
  const bytes=await file.arrayBuffer();
  const digest=await crypto.subtle.digest("SHA-256",bytes);
  const hash=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
  fileHashes.push({name:file.name,hash});
  if(prior.includes(hash)){alert("May file sa napili mo na na-process na dati sa browser na ito: "+file.name+". Hindi ito isasama para maiwasan ang duplicate Stock Out.");e.target.value="";return;}
  let raw=[];
  const fileText=ext==="xls"?new TextDecoder("utf-8").decode(bytes).replace(/^(?:\\uFEFF|\uFEFF)/,""):"";
  const htmlProbe=fileText.slice(0,4096).replace(/\\uFEFF/gi,"").trimStart().toLowerCase();
  const isHtmlExcel=ext==="xls"&&(htmlProbe.includes("<html")||htmlProbe.includes("<table")||htmlProbe.includes("<!doctype html"));
  if(ext==="csv"){
   raw=parseCSV(new TextDecoder().decode(bytes));
  }else if(isHtmlExcel){
   // Some inventory exports are HTML tables saved with an .xls extension.
   // Read the actual table cells so the user's original file imports directly.
   const doc=new DOMParser().parseFromString(fileText.replace(/^\uFEFF/,""),"text/html");
   const tables=[...doc.querySelectorAll("table")];
   let found=false;
   for(const table of tables){
    const rows=[...table.querySelectorAll("tr")].map(tr=>[...tr.querySelectorAll("th,td")].map(cell=>(cell.innerText||cell.textContent||"").replace(/\s+/g," ").trim()));
    const headerIndex=rows.findIndex(row=>{
     const heads=row.map(v=>String(v??"").trim().toLowerCase());
     return heads.includes("item")&&heads.includes("qty");
    });
    if(headerIndex>=0){
     raw=rows.slice(headerIndex).filter(row=>row.some(v=>String(v||"").trim()));
     found=true;break;
    }
   }
   if(!found){alert("Hindi makita ang Item at Qty columns sa HTML-based .xls file: "+file.name);e.target.value="";return;}
  }else if(ext==="xls"){
   if(!window.XLSX){alert("Hindi ma-load ang legacy Excel reader. I-refresh ang page at subukan ulit.");e.target.value="";return;}
   try{
    const workbook=window.XLSX.read(bytes,{type:"array",cellDates:false});
    let found=false;
    for(const sheetName of workbook.SheetNames){
     const sheet=workbook.Sheets[sheetName];
     const rows=window.XLSX.utils.sheet_to_json(sheet,{header:1,defval:"",raw:false});
     const headerIndex=rows.findIndex(row=>{
      const heads=row.map(v=>String(v??"").trim().toLowerCase());
      return heads.includes("item")&&heads.includes("qty");
     });
     if(headerIndex>=0){
      raw=rows.slice(headerIndex).map(row=>row.map(v=>String(v??"").trim())).filter(row=>row.some(Boolean));
      found=true;break;
     }
    }
    if(!found){alert("Hindi makita ang Item at Qty columns sa original .xls file: "+file.name);e.target.value="";return;}
   }catch(parseError){
    console.error("Legacy XLS parse failed:",parseError);
    alert("Hindi mabasa ang .xls file: "+file.name+". Siguraduhing valid Excel/HTML XLS file ito.");e.target.value="";return;
   }
  }else{
   if(!window.ExcelJS){alert("Hindi ma-load ang .xlsx reader. I-refresh ang page at subukan ulit.");e.target.value="";return;}
   try{
    const workbook=new ExcelJS.Workbook();await workbook.xlsx.load(bytes);
    let found=false;
    for(const ws of workbook.worksheets){
     for(let rn=1;rn<=Math.min(ws.rowCount,30);rn++){
      const vals=ws.getRow(rn).values.slice(1).map(v=>String(v??"").trim());
      const heads=vals.map(v=>v.toLowerCase());
      const itemCol=heads.indexOf("item"),qtyCol=heads.indexOf("qty");
      if(itemCol<0||qtyCol<0)continue;
      raw.push(vals);
      for(let r=rn+1;r<=ws.rowCount;r++){
       const row=ws.getRow(r).values.slice(1).map(v=>v==null?"":(typeof v==="object"&&"text" in v?v.text:String(v)));
       if(row.some(v=>String(v??"").trim()))raw.push(row);
      }
      found=true;break;
     }
     if(found)break;
    }
    if(!found){alert("Hindi makita ang header na Item at Qty sa Excel file: "+file.name);e.target.value="";return;}
   }catch(parseError){
    console.error("XLSX parse failed:",parseError);
    alert("Hindi mabasa ang .xlsx file: "+file.name+". I-check kung valid Excel workbook ito.");e.target.value="";return;
   }
  }
  if(raw.length<2){alert("Walang item rows sa file: "+file.name);return;}
  const headers=raw[0].map(x=>String(x??"").trim().toLowerCase());
  const itemCol=headers.indexOf("item"),qtyCol=headers.indexOf("qty");
  if(itemCol<0||qtyCol<0){alert("Kailangan ang Item at Qty columns sa file: "+file.name);return;}
  raw.slice(1).filter(r=>r.some(x=>String(x||"").trim())).forEach(r=>{
   const name=String(r[itemCol]||"").trim(),qty=Number(String(r[qtyCol]||"").replace(/,/g,""));
   if(!name||!Number.isFinite(qty)||qty<=0)return;
   const key=normalizeWaybillName(name);if(!key)return;
   const old=grouped.get(key)||{name,qty:0};old.qty+=qty;grouped.set(key,old);
  });
 }
 fileHashes.sort((a,b)=>a.hash.localeCompare(b.hash));
 waybillFingerprint=[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(fileHashes.map(x=>x.hash).join("|"))))].map(x=>x.toString(16).padStart(2,"0")).join("");
 if(prior.includes(waybillFingerprint)){alert("Ang pinagsamang set ng files na ito ay na-process na dati. Duplicate import blocked.");$("waybillSummary").textContent="Duplicate import blocked.";return;}
 if(!grouped.size){alert("Walang valid na Item at Qty rows sa mga napiling file.");return;}
 waybillRows=[...grouped.values()].map(row=>{
  const targetFilter=WAYBILL_TARGET_FILTERS[normalizeWaybillName(row.name)];
  const eligible=WAYBILL_SKIP_NAMES.has(normalizeWaybillName(row.name))?[]:products.filter(p=>waybillMatchKey(p.name)===waybillMatchKey(row.name)&&!excludedWaybillCategory(p.category)&&(!targetFilter||targetFilter(p)));
  const allNamed=products.filter(p=>normalizeWaybillName(p.name)===normalizeWaybillName(row.name));
  let status="No exact match",product=null;
  if(eligible.length===1){product=eligible[0];const available=Number(product.quantity)||0;const shortage=Math.max(0,row.qty-available);status=shortage?`Insufficient — will deduct ${available} and set stock to 0 (short ${shortage})`:"Ready";}
  else if(eligible.length>1)status="Multiple eligible records";
  else if(allNamed.some(p=>excludedWaybillCategory(p.category)))status="Excluded category only";
  const approvedZeroStock=!!product&&WAYBILL_ZERO_STOCK_NAMES.has(normalizeWaybillName(product.name));
  return {...row,productId:product?.id||"",category:product?.category||"",unit:product?.unit||"",onHand:product?Number(product.quantity):null,status,selected:!!product};
 });
 const ready=waybillRows.filter(r=>r.selected).length,qty=waybillRows.filter(r=>r.selected).reduce((n,r)=>n+r.qty,0);
 $("waybillSummary").textContent=`${files.length} file(s) loaded · ${waybillRows.length} unique items combined · ${ready} safe exact matches · ${qty.toLocaleString()} units ready · ${waybillRows.filter(r=>!r.selected).length} need review`;
 $("waybillNote").textContent="Files: "+files.map(f=>f.name).join(", ")+". Quantities from all selected files are combined before matching. Exact unique matches and approved aliases only; Store Supplies and Frozen Store are protected.";
 $("waybillRows").innerHTML=waybillRows.map(r=>`<tr><td>${esc(r.name)}</td><td>${r.qty.toLocaleString()}</td><td>${r.productId?esc(products.find(p=>p.id===r.productId)?.name):"—"}</td><td>${esc(r.category||"—")}</td><td>${r.onHand===null?"—":r.onHand.toLocaleString()+" "+esc(r.unit)}</td><td>${esc(r.status)}</td></tr>`).join("");
 $("waybillApply").disabled=ready===0;
};
$("waybillApply").onclick=async()=>{
 if(!currentCloudUser||!waybillFingerprint)return;
 const prior=JSON.parse(localStorage.getItem(WAYBILL_IMPORTS_KEY)||"[]");
 if(prior.includes(waybillFingerprint)){alert("Duplicate import blocked.");return;}
 const selected=waybillRows.filter(r=>r.selected);
 if(!selected.length)return;
 for(const r of selected){const p=products.find(x=>x.id===r.productId);if(!p||excludedWaybillCategory(p.category)){alert("Nagbago ang stock o matching. I-refresh ang preview bago mag-apply.");return;}}
 // A previous request may have reached Supabase even if the browser lost its response.
 // Check the cloud-loaded product notes for this file fingerprint before allowing a retry.
 const importTag="Waybill CSV "+waybillFingerprint.slice(0,12);
 const possiblyApplied=selected.filter(r=>String(products.find(p=>p.id===r.productId)?.notes||"").includes(importTag));
 if(possiblyApplied.length){
  alert("May cloud record na para sa Waybill file na ito ("+possiblyApplied.length+" matched item(s)). Na-block ang retry para maiwasan ang dobleng stock deduction. I-verify muna ang quantities at Stock History.");
  return;
 }
 const requested=selected.reduce((n,r)=>n+r.qty,0);
 const actual=selected.reduce((n,r)=>{const p=products.find(x=>x.id===r.productId);return n+Math.min(Number(p.quantity)||0,r.qty);},0);
 const shortageCount=selected.filter(r=>r.qty>(Number(products.find(p=>p.id===r.productId)?.quantity)||0)).length;
 if(!confirm(`I-Stock Out ang ${selected.length} matched products? Actual stock na mababawas: ${actual.toLocaleString()} units. ${shortageCount} item(s) na kulang ang stock ay ibababa sa 0. Hindi gagalawin ang Store Supplies at Frozen Store.`))return;
 const before=selected.map(r=>({id:r.productId,quantity:Number(products.find(p=>p.id===r.productId).quantity)}));
 const auditRows=[];
 selected.forEach(r=>{const p=products.find(x=>x.id===r.productId);const available=Number(p.quantity)||0;const deducted=Math.min(available,r.qty);const shortage=Math.max(0,r.qty-available);p.quantity=Math.max(0,available-r.qty);if(deducted>0)auditRows.push({product_id:p.id,product_name:p.name,movement_type:"stock_out",quantity:deducted,previous_quantity:available,new_quantity:p.quantity,unit:p.unit,reference:waybillFingerprint.slice(0,12),notes:"Waybill import"+(shortage?" · shortage "+shortage:"")});p.notes=[p.notes||"",`Waybill CSV ${waybillFingerprint.slice(0,12)} · Stock Out ${deducted}${shortage?` · requested ${r.qty}; shortage ${shortage}; set stock to 0`:""}`].filter(Boolean).join(" | ");});
 $("waybillApply").disabled=true;
 const ok=await syncCloudInventory();
 if(!ok){before.forEach(b=>{const p=products.find(x=>x.id===b.id);if(p)p.quantity=b.quantity;});localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();$("waybillApply").disabled=false;return;}
 await recordStockMovements(auditRows);
 prior.push(waybillFingerprint);localStorage.setItem(WAYBILL_IMPORTS_KEY,JSON.stringify(prior));
 alert(`Stock Out saved to cloud: ${selected.length} products, ${actual.toLocaleString()} units actually deducted. ${shortageCount} item(s) with insufficient stock were set to 0. Skipped ${waybillRows.length-selected.length} unmatched or ambiguous item(s) for review.`);
 $("waybillDialog").close();
};


// BULK STOCK IN IMPORT — review and confirm before cloud update.
let stockInRows=[],stockInFingerprint="";
const STOCK_IN_IMPORTS_KEY="orenzo_stock_in_imports_v1";
const stockInNorm=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
$("stockInImportBtn").onclick=()=>{
 $("stockInFile").value="";$("stockInRows").innerHTML="";
 $("stockInSummary").textContent="Pumili ng CSV o Excel file para simulan.";
 $("stockInApply").disabled=true;stockInRows=[];stockInFingerprint="";
 $("stockInImportDialog").showModal();
};
$("stockInClose").onclick=$("stockInCancel").onclick=()=>$("stockInImportDialog").close();
$("stockInFile").onchange=async e=>{
 const file=e.target.files?.[0];if(!file)return;
 if(!currentCloudUser){alert("Mag-login muna at tiyaking Cloud synced bago mag-import.");e.target.value="";return;}
 const ext=(file.name.split(".").pop()||"").toLowerCase();
 if(!["csv","xlsx"].includes(ext)){alert("CSV at Excel .xlsx files lang ang supported.");return;}
 const bytes=await file.arrayBuffer();
 const digest=await crypto.subtle.digest("SHA-256",bytes);
 stockInFingerprint=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
 const prior=JSON.parse(localStorage.getItem(STOCK_IN_IMPORTS_KEY)||"[]");
 if(prior.includes(stockInFingerprint)){alert("Na-import na ang file na ito sa browser na ito. Duplicate Stock In blocked.");return;}
 let raw=[];
 if(ext==="csv") raw=parseCSV(new TextDecoder().decode(bytes));
 else{
  if(!window.ExcelJS){alert("Hindi ma-load ang Excel reader. I-refresh ang page at subukan ulit.");return;}
  const workbook=new ExcelJS.Workbook();await workbook.xlsx.load(bytes);
  let found=false;
  for(const sheet of workbook.worksheets){
   for(let rn=1;rn<=Math.min(sheet.rowCount,40);rn++){
    const vals=sheet.getRow(rn).values.slice(1).map(v=>String(v??"").trim());
    const heads=vals.map(v=>v.toLowerCase());
    if(heads.includes("item")&&heads.includes("qty")){
     raw.push(vals);
     for(let n=rn+1;n<=sheet.rowCount;n++){
      const row=sheet.getRow(n).values.slice(1).map(v=>v==null?"":(typeof v==="object"&&"text" in v?v.text:String(v)));
      if(row.some(v=>String(v??"").trim()))raw.push(row);
     }
     found=true;break;
    }
   }
   if(found)break;
  }
  if(!found){alert("Hindi makita ang Item at Qty columns sa Excel file.");return;}
 }
 if(raw.length<2){alert("Walang valid na item rows.");return;}
 const headers=raw[0].map(v=>String(v??"").trim().toLowerCase());
 const itemCol=headers.indexOf("item"),qtyCol=headers.indexOf("qty"),dateCol=headers.indexOf("date"),unitCol=headers.indexOf("unit");
 if(itemCol<0||qtyCol<0){alert("Kailangan ang Item at Qty columns.");return;}
 const grouped=new Map();
 raw.slice(1).forEach(row=>{
  const name=String(row[itemCol]||"").trim(),qty=Number(String(row[qtyCol]||"").replace(/,/g,""));
  if(!name||!Number.isFinite(qty)||qty<=0)return;
  const date=dateCol>=0?String(row[dateCol]||"").trim():"";
  const unit=unitCol>=0?String(row[unitCol]||"").trim():"";
  const key=[date,name,unit].join("|");
  const old=grouped.get(key)||{name,qty:0,date,unit};old.qty+=qty;grouped.set(key,old);
 });
 stockInRows=[...grouped.values()].map((r,index)=>{
  const key=stockInNorm(r.name);
  let matches=products.filter(p=>waybillMatchKey(p.name)===waybillMatchKey(r.name)||stockInNorm(p.name)===key);
  if(r.unit)matches=matches.filter(p=>String(p.unit||"").toLowerCase()===r.unit.toLowerCase());
  return {...r,index,matchIds:matches.map(p=>p.id),productId:matches.length===1?matches[0].id:"",status:matches.length===1?"Ready":matches.length>1?"Choose product/unit":"No exact match"};
 });
 renderStockInImport();
};
function renderStockInImport(){
 const ready=stockInRows.filter(r=>r.productId).length;
 const total=stockInRows.filter(r=>r.productId).reduce((n,r)=>n+r.qty,0);
 $("stockInSummary").textContent=`${stockInRows.length} file rows · ${ready} matched · ${total.toLocaleString()} units ready · ${stockInRows.length-ready} need review`;
 $("stockInRows").innerHTML=stockInRows.map(r=>{
  const options=products.filter(p=>r.matchIds.includes(p.id));
  const select=options.length?'<select data-stockin-row="'+r.index+'" aria-label="Choose inventory product"><option value="">Choose product…</option>'+options.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===r.productId?'selected':'')+'>'+esc(p.name)+' · '+esc(p.unit)+' · on hand '+Number(p.quantity).toLocaleString()+'</option>').join("")+'</select>':'—';
  const p=products.find(x=>x.id===r.productId);
  return '<tr><td>'+esc(r.date||"—")+'</td><td>'+esc(r.name)+'</td><td>'+r.qty.toLocaleString()+'</td><td>'+select+'</td><td>'+(p?Number(p.quantity).toLocaleString()+" "+esc(p.unit):"—")+'</td><td>'+esc(r.status)+'</td></tr>';
 }).join("");
 $("stockInRows").querySelectorAll("select[data-stockin-row]").forEach(sel=>sel.onchange=()=>{
  const row=stockInRows.find(x=>x.index===Number(sel.dataset.stockinRow));if(!row)return;
  row.productId=sel.value;row.status=sel.value?"Ready":"Choose product/unit";renderStockInImport();
 });
 $("stockInApply").disabled=ready===0||!stockInFingerprint;
}
$("stockInApply").onclick=async()=>{
 if(!currentCloudUser||!stockInFingerprint)return;
 const prior=JSON.parse(localStorage.getItem(STOCK_IN_IMPORTS_KEY)||"[]");
 if(prior.includes(stockInFingerprint)){alert("Duplicate import blocked.");return;}
 const selected=stockInRows.filter(r=>r.productId);
 if(!selected.length)return;
 const changes=selected.map(r=>({row:r,p:products.find(p=>p.id===r.productId)}));
 if(changes.some(x=>!x.p)){alert("May nagbago sa product matching. I-refresh ang preview.");return;}
 const total=selected.reduce((n,r)=>n+r.qty,0);
 if(!confirm(`I-Stock In ang ${selected.length} products na may kabuuang ${total.toLocaleString()} units? Hindi isasama ang ${stockInRows.length-selected.length} unmatched o hindi pa napipiling rows.`))return;
 const before=changes.map(x=>({id:x.p.id,quantity:Number(x.p.quantity)||0,notes:x.p.notes||""}));
 const auditRows=[];
 changes.forEach(({row,p})=>{
  const previous=Number(p.quantity)||0;
  p.quantity=previous+row.qty;
  auditRows.push({product_id:p.id,product_name:p.name,movement_type:"stock_in",quantity:row.qty,previous_quantity:previous,new_quantity:p.quantity,unit:p.unit,reference:stockInFingerprint.slice(0,12),notes:"Bulk Stock In "+(row.date||"file import")});
  p.notes=[p.notes||"",`Bulk Stock In ${row.date||"file import"} · ${row.qty} ${p.unit} · ${stockInFingerprint.slice(0,12)}`].filter(Boolean).join(" | ");
 });
 $("stockInApply").disabled=true;
 const ok=await syncCloudInventory();
 if(!ok){
  before.forEach(b=>{const p=products.find(x=>x.id===b.id);if(p){p.quantity=b.quantity;p.notes=b.notes;}});
  localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();
  $("stockInApply").disabled=false;return;
 }
 await recordStockMovements(auditRows);
 prior.push(stockInFingerprint);localStorage.setItem(STOCK_IN_IMPORTS_KEY,JSON.stringify(prior));
 alert(`Stock In saved to cloud: ${selected.length} products, ${total.toLocaleString()} units added. Skipped ${stockInRows.length-selected.length} unmatched or unselected rows.`);
 $("stockInImportDialog").close();
};

function parseCSV(s){const rows=[];let row=[],field="",quoted=false;for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];if(c==='"'&&quoted&&n==='"'){field+='"';i++;}else if(c==='"')quoted=!quoted;else if(c===","&&!quoted){row.push(field);field="";}else if((c==="\n"||c==="\r")&&!quoted){if(c==="\r"&&n==="\n")i++;row.push(field);rows.push(row);row=[];field="";}else field+=c;}if(field.length||row.length){row.push(field);rows.push(row);}return rows;}

const SUPABASE_URL="https://ndkczlqytrlifllhviuw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_f1Zyc666UANVU4ekOb86sQ_PuqPKeUg";
cloudClient=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
$("cloudLoginBtn").onclick=()=>$("cloudAuthDialog").showModal();
$("cloudAuthClose").onclick=$("cloudAuthCancel").onclick=()=>$("cloudAuthDialog").close();
$("cloudCreateBtn").onclick=async()=>{
 const email=$("cloudEmail").value.trim().toLowerCase(),password=$("cloudPassword").value;
 if(email!==ALLOWED_EMAIL){alert("Tanging "+ALLOWED_EMAIL+" lang ang maaaring gumawa ng account.");return;}
 if(!password||password.length<6){alert("Gumamit ng password na hindi bababa sa 6 characters.");return;}
 cloudStatus("Creating account…");
 const {data,error}=await cloudClient.auth.signUp({email,password});
 if(error){cloudStatus("Not connected");alert("Hindi nagawa ang account: "+error.message);return;}
 if(data.session?.user){
  $("cloudAuthDialog").close();
  await loadCloudInventory(data.session.user);
 }else{
  cloudStatus("Check email confirmation");
  alert("Naisumite ang account registration. Tingnan ang inbox ng "+email+" at i-confirm ang email bago mag-sign in. Kung mayroon nang account, gamitin ang Sign In.");
 }
};
$("cloudSignInBtn").onclick=async()=>{
 const email=$("cloudEmail").value.trim().toLowerCase(),password=$("cloudPassword").value;
 if(email!==ALLOWED_EMAIL){alert("Tanging "+ALLOWED_EMAIL+" lang ang maaaring mag-sign in.");return;}
 if(!email||!password){alert("Ilagay ang email at password.");return;}
 cloudStatus("Signing in…");
 const {data,error}=await cloudClient.auth.signInWithPassword({email,password});
 if(error){cloudStatus("Not connected");alert(error.message);return;}
 $("cloudAuthDialog").close();await loadCloudInventory(data.user);
};
$("cloudSignOutBtn").onclick=async()=>{await cloudClient.auth.signOut();currentCloudUser=null;$("cloudSignOutBtn").hidden=true;$("cloudLoginBtn").hidden=false;lockApp();cloudStatus("Sign in required");$("cloudAuthDialog").showModal();};
cloudClient.auth.getSession().then(({data})=>{if(data.session?.user)loadCloudInventory(data.session.user);else{$("cloudAuthDialog").showModal();cloudStatus("Sign in required");}});
cloudClient.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_IN"&&session?.user&&currentCloudUser?.id!==session.user.id)loadCloudInventory(session.user);if(event==="SIGNED_OUT"){currentCloudUser=null;$("cloudSignOutBtn").hidden=true;$("cloudLoginBtn").hidden=false;lockApp();cloudStatus("Sign in required");if(!$("cloudAuthDialog").open)$("cloudAuthDialog").showModal();}});


function renderQuickMovementOptions(){
 const query=($("quickMovementSearch").value||"").trim().toLowerCase();
 const select=$("quickMovementProduct");
 const previous=select.value;
 const matches=products.filter(p=>{
  const haystack=[p.name,p.category,p.barcode,p.unit].map(v=>String(v||"").toLowerCase()).join(" ");
  return !query||haystack.includes(query);
 });
 select.innerHTML=matches.map(p=>`<option value="${esc(p.id)}">${esc(p.name)} · ${Number(p.quantity).toLocaleString()} ${esc(p.unit)}</option>`).join("");
 if(matches.some(p=>String(p.id)===previous))select.value=previous;
 $("quickMovementCurrent").textContent=matches.length
  ? `${matches.length} product(s) found. Select the correct item to continue.`
  : "Walang product na tumugma sa iyong search.";
 select.disabled=matches.length===0;
}
$("quickMovementSearch").addEventListener("input",renderQuickMovementOptions);
function openQuickMovement(type){
 $("quickMovementSearch").value="";
 renderQuickMovementOptions();
 $("quickMovementTitle").textContent=type==="in"?"Stock In":"Stock Out";
 $("quickMovementDialog").dataset.type=type;
 $("quickMovementDialog").showModal();
 setTimeout(()=>$("quickMovementSearch").focus(),50);
}
$("quickMovementClose").onclick=$("quickMovementCancel").onclick=()=>$("quickMovementDialog").close();
$("quickMovementForm").onsubmit=e=>{
 e.preventDefault();
 const id=$("quickMovementProduct").value,type=$("quickMovementDialog").dataset.type;
 $("quickMovementDialog").close();
 if(id)openMovement(id,type);
};

function openTopAccount(){
 if(!currentCloudUser){$("cloudAuthDialog").showModal();return;}
 const email=currentCloudUser.email||"Connected account";
 $("accountEmail").textContent=email;
 $("accountEmailDetail").textContent=email;
 $("accountProducts").textContent=products.length.toLocaleString();
 $("accountSync").textContent="Active";
 $("accountRole").textContent="Premium account · Cloud connected";
 $("accountDialog").showModal();
}
$("accountTopBtn").onclick=openTopAccount;
$("toolsMenu")?.addEventListener("click",event=>{
 if(event.target.closest("button")) $("toolsMenu").open=false;
});
document.addEventListener("click",event=>{
 const menu=$("toolsMenu");
 if(menu?.open&&!menu.contains(event.target))menu.open=false;
});

document.querySelectorAll("[data-nav]").forEach(button=>button.addEventListener("click",()=>{
 const action=button.dataset.nav;
 document.querySelectorAll(".bottom-nav-item").forEach(item=>item.classList.toggle("active",item===button));
 if(action==="products"){
  $("statusFilter").value="all";render();$("searchInput").focus({preventScroll:true});
  $("productRows").closest(".panel").scrollIntoView({behavior:"smooth",block:"start"});
 }else if(action==="stock-in"||action==="stock-out"){
  if(!products.length){alert("Wala pang product records.");return;}
  openQuickMovement(action==="stock-in"?"in":"out");
 }else if(action==="expiry"){
  $("statusFilter").value="expired";render();
  $("productRows").closest(".panel").scrollIntoView({behavior:"smooth",block:"start"});
 }else if(action==="account"){
  if(!currentCloudUser){$("cloudAuthDialog").showModal();return;}
  const email=currentCloudUser.email||"Connected account";
  $("accountEmail").textContent=email;
  $("accountEmailDetail").textContent=email;
  $("accountProducts").textContent=products.length.toLocaleString();
  $("accountSync").textContent="Active";
  $("accountRole").textContent="Premium account · Cloud connected";
  $("accountDialog").showModal();
 }
}));



// ENTERPRISE MODULE: stock movement audit trail + cloud backup center.
async function recordStockMovements(entries){
 if(!currentCloudUser||!entries.length)return false;
 const rows=entries.filter(x=>Number(x.quantity)>0).map(x=>({
  user_id:currentCloudUser.id,product_id:String(x.product_id),product_name:String(x.product_name||"Unknown product"),
  movement_type:x.movement_type,quantity:Number(x.quantity),previous_quantity:Number(x.previous_quantity),
  new_quantity:Number(x.new_quantity),unit:x.unit||"",reference:x.reference||"",notes:x.notes||"",
  created_by:currentCloudUser.id
 }));
 if(!rows.length)return true;
 const {error}=await cloudClient.from("stock_movements").insert(rows);
 if(error){console.error("Stock audit insert failed:",error);alert("Stock quantity was saved, but audit history could not be recorded: "+error.message);return false;}
 return true;
}
async function loadStockHistory(){
 if(!currentCloudUser)return;
 $("historyRows").innerHTML='<tr><td colspan="7">Loading movement history…</td></tr>';
 $("historyDialog").showModal();
 const {data,error}=await cloudClient.from("stock_movements").select("*").eq("user_id",currentCloudUser.id).order("created_at",{ascending:false}).limit(500);
 if(error){$("historyRows").innerHTML='<tr><td colspan="7">Could not load history: '+esc(error.message)+'</td></tr>';return;}
 const rows=data||[];
 $("historySummary").textContent=rows.length+" recent movement record(s) · newest first";
 $("historyRows").innerHTML=rows.length?rows.map(r=>'<tr><td>'+esc(new Date(r.created_at).toLocaleString())+'</td><td>'+esc(r.product_name)+'</td><td>'+esc(r.movement_type.replaceAll("_"," ").toUpperCase())+'</td><td>'+Number(r.quantity).toLocaleString()+' '+esc(r.unit||"")+'</td><td>'+Number(r.previous_quantity??0).toLocaleString()+'</td><td>'+Number(r.new_quantity??0).toLocaleString()+'</td><td>'+esc([r.reference,r.notes].filter(Boolean).join(" · ")||"—")+'</td></tr>').join(""):'<tr><td colspan="7">No movements recorded yet. New stock movements will appear here.</td></tr>';
}
async function loadCloudBackups(){
 if(!currentCloudUser)return;
 $("backupRows").innerHTML='<tr><td colspan="4">Loading backups…</td></tr>';
 const {data,error}=await cloudClient.from("backup_snapshots").select("id,label,record_count,created_at").eq("user_id",currentCloudUser.id).order("created_at",{ascending:false}).limit(50);
 if(error){$("backupRows").innerHTML='<tr><td colspan="4">Could not load backups: '+esc(error.message)+'</td></tr>';return;}
 const rows=data||[];
 $("backupRows").innerHTML=rows.length?rows.map(b=>'<tr><td>'+esc(new Date(b.created_at).toLocaleString())+'</td><td>'+esc(b.label)+'</td><td>'+Number(b.record_count).toLocaleString()+'</td><td><button class="btn btn-outline backup-restore-btn" data-backup="'+esc(b.id)+'" type="button">Preview restore</button></td></tr>').join(""):'<tr><td colspan="4">No cloud backups yet.</td></tr>';
}
$("historyOpenBtn").onclick=loadStockHistory;
$("historyClose").onclick=()=>$("historyDialog").close();
$("backupOpenBtn").onclick=()=>{$("backupDialog").showModal();loadCloudBackups();};
$("backupClose").onclick=()=>$("backupDialog").close();
$("backupCreateBtn").onclick=async()=>{
 if(!currentCloudUser){alert("Mag-login muna sa cloud.");return;}
 if(!confirm("Gumawa ng cloud backup ng kasalukuyang "+products.length+" product records? Walang babaguhin sa inventory."))return;
 $("backupCreateBtn").disabled=true;$("backupCreateBtn").textContent="Creating…";
 const payload={schema_version:1,created_at:new Date().toISOString(),products:products.map(p=>({...p}))};
 const {error}=await cloudClient.from("backup_snapshots").insert({user_id:currentCloudUser.id,label:"Manual backup",payload,record_count:products.length});
 $("backupCreateBtn").disabled=false;$("backupCreateBtn").textContent="Create Cloud Backup";
 if(error){alert("Backup failed: "+error.message);return;}
 alert("Cloud backup created successfully. "+products.length+" product records saved.");
 loadCloudBackups();
};
$("backupRows").addEventListener("click",async e=>{
 const b=e.target.closest("[data-backup]");if(!b)return;
 const {data,error}=await cloudClient.from("backup_snapshots").select("id,label,payload,record_count,created_at").eq("user_id",currentCloudUser.id).eq("id",b.dataset.backup).single();
 if(error){alert("Hindi mabuksan ang backup: "+error.message);return;}
 const saved=Array.isArray(data.payload?.products)?data.payload.products:[];
 if(!saved.length){alert("Walang product data sa napiling backup.");return;}
 const preview="Backup: "+data.label+"\nDate: "+new Date(data.created_at).toLocaleString()+"\nRecords: "+saved.length+"\n\nRestore preview lang muna. Kapag nagpatuloy, ia-update ang matching product IDs at idaragdag ang nawawalang IDs. Hindi buburahin ang kasalukuyang extra products.";
 if(!confirm(preview+"\n\nContinue with restore?"))return;
 const before=products.map(p=>({...p}));
 const map=new Map(products.map(p=>[String(p.id),p]));
 saved.forEach(p=>{const existing=map.get(String(p.id));if(existing)Object.assign(existing,p);else products.push({...p});});
 const ok=await syncCloudInventory();
 if(!ok){products=before;localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();alert("Restore failed during cloud sync. Current local data was rolled back.");return;}
 alert("Restore completed. Existing matching product IDs were restored and missing IDs were added. No other product records were deleted.");
 $("backupDialog").close();
});
$("backupExportBtn").onclick=()=>{
 const payload={app:"Orenzo Inventory Pro",exported_at:new Date().toISOString(),products:products.map(p=>({...p}))};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="orenzo-inventory-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(url);
};



// ENTERPRISE MODULE: executive inventory valuation and recorded sales.
const money=value=>"₱"+Number(value||0).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});
async function refreshExecutiveAnalytics(){
 const costValue=products.reduce((n,p)=>n+(Number(p.purchase_cost)>0?Number(p.quantity||0)*Number(p.purchase_cost):0),0);
 const retailValue=products.reduce((n,p)=>n+(Number(p.selling_price)>0?Number(p.quantity||0)*Number(p.selling_price):0),0);
 const priced=products.filter(p=>Number(p.purchase_cost)>0&&Number(p.selling_price)>=0&&p.selling_price!=="").length;
 $("inventoryCostValue").textContent=money(costValue);
 $("inventoryRetailValue").textContent=money(retailValue);
 $("inventoryPotentialMargin").textContent=money(retailValue-costValue);
 $("pricedProductCount").textContent=priced.toLocaleString();
 if(!currentCloudUser){$("analyticsNote").textContent="Mag-login sa cloud para makita ang recorded sales. Maglagay ng purchase cost at selling price para sa inventory valuation.";return;}
 const {data:orders,error}=await cloudClient.from("sales_orders").select("id,total,sold_at,status").eq("user_id",currentCloudUser.id).eq("status","completed").order("sold_at",{ascending:false}).limit(1000);
 if(error){$("analyticsNote").textContent="Sales data unavailable: "+error.message;return;}
 const orderRows=orders||[],ids=orderRows.map(o=>o.id);
 let items=[];
 if(ids.length){
  const {data,error:itemError}=await cloudClient.from("sales_order_items").select("order_id,quantity,unit_cost,unit_price,line_total").eq("user_id",currentCloudUser.id).in("order_id",ids);
  if(itemError){$("analyticsNote").textContent="Sales item data unavailable: "+itemError.message;return;}
  items=itemError?[]:(data||[]);
 }
 const revenue=orderRows.reduce((n,o)=>n+Number(o.total||0),0);
 const profit=items.reduce((n,x)=>n+(Number(x.line_total||0)-Number(x.quantity||0)*Number(x.unit_cost||0)),0);
 const todayKey=new Date().toLocaleDateString("en-CA");
 const todayOrders=orderRows.filter(o=>new Date(o.sold_at).toLocaleDateString("en-CA")===todayKey);
 $("salesRevenue").textContent=money(revenue);
 $("salesProfit").textContent=money(profit);
 $("salesCount").textContent=orderRows.length+" transactions loaded";
 $("salesToday").textContent=money(todayOrders.reduce((n,o)=>n+Number(o.total||0),0));
 $("salesTodayCount").textContent=todayOrders.length+" transactions today";
 $("analyticsNote").textContent="Inventory valuation uses only entered product prices. Sales analytics use saved completed transactions (latest 1,000). No historical sales are estimated.";
}
let salesHistoryOrders=[],salesHistoryItems=[];
const salesDateKey=value=>value?new Date(value).toLocaleDateString("en-CA"):"";
function filteredSalesHistory(){
 const from=$("salesDateFrom").value,to=$("salesDateTo").value,status=$("salesStatusFilter").value,q=$("salesHistorySearch").value.trim().toLowerCase();
 return salesHistoryOrders.filter(o=>{
  const day=salesDateKey(o.sold_at);
  if(from&&day<from)return false;
  if(to&&day>to)return false;
  if(status!=="all"&&o.status!==status)return false;
  if(q){
   const items=salesHistoryItems.filter(x=>x.order_id===o.id);
   const hay=[o.order_number,o.notes,...items.map(x=>x.product_name)].join(" ").toLowerCase();
   if(!hay.includes(q))return false;
  }
  return true;
 });
}
function renderSalesHistory(){
 const rows=filteredSalesHistory();
 const total=rows.reduce((n,o)=>n+Number(o.total||0),0);
 $("salesHistoryCount").textContent=rows.length+" transaction(s)";
 $("salesHistoryTotal").textContent=money(total);
 $("salesHistoryRows").innerHTML=rows.length?rows.map(o=>{
  const items=salesHistoryItems.filter(x=>x.order_id===o.id);
  const itemText=items.map(x=>esc(x.product_name)+" × "+Number(x.quantity).toLocaleString()+" "+esc(x.unit||"")).join("<br>")||"—";
  const stamp=o.sold_at?new Date(o.sold_at).toLocaleString():"—";
  return '<tr><td>'+esc(stamp)+'</td><td>'+esc(o.order_number||o.notes||("SALE-"+String(o.id).slice(0,8)))+'</td><td>'+itemText+'</td><td>'+money(o.total)+'</td><td><span class="po-status">'+esc(String(o.status||"unknown").toUpperCase())+'</span></td></tr>';
 }).join(""):'<tr><td colspan="5">No sales match the selected filters.</td></tr>';
 $("salesHistoryNote").textContent="Showing "+rows.length+" of "+salesHistoryOrders.length+" saved transaction(s). This is a read-only view.";
}
async function loadSalesHistory(){
 if(!currentCloudUser){$("salesHistoryRows").innerHTML='<tr><td colspan="5">Mag-login muna sa cloud para makita ang sales history.</td></tr>';return;}
 $("salesHistoryRows").innerHTML='<tr><td colspan="5">Loading sales history…</td></tr>';
 $("salesHistoryRefreshBtn").disabled=true;
 const {data:orders,error}=await cloudClient.from("sales_orders").select("id,order_number,total,sold_at,status,notes").eq("user_id",currentCloudUser.id).order("sold_at",{ascending:false}).limit(1000);
 if(error){$("salesHistoryRows").innerHTML='<tr><td colspan="5">Sales history unavailable: '+esc(error.message)+'</td></tr>';$("salesHistoryRefreshBtn").disabled=false;return;}
 salesHistoryOrders=orders||[];
 const ids=salesHistoryOrders.map(o=>o.id);
 salesHistoryItems=[];
 if(ids.length){
  const {data,error:itemError}=await cloudClient.from("sales_order_items").select("order_id,product_name,quantity,unit,line_total").eq("user_id",currentCloudUser.id).in("order_id",ids);
  if(itemError){$("salesHistoryRows").innerHTML='<tr><td colspan="5">Sales item details unavailable: '+esc(itemError.message)+'</td></tr>';$("salesHistoryRefreshBtn").disabled=false;return;}
  salesHistoryItems=data||[];
 }
 renderSalesHistory();
 $("salesHistoryRefreshBtn").disabled=false;
}
["salesDateFrom","salesDateTo","salesStatusFilter","salesHistorySearch"].forEach(id=>$(id).addEventListener("input",renderSalesHistory));
$("salesHistoryRefreshBtn").onclick=loadSalesHistory;
$("salesHistoryExportBtn").onclick=()=>{
 const rows=filteredSalesHistory();
 if(!rows.length){alert("Walang sales records na ie-export sa kasalukuyang filter.");return;}
 const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
 const csv=[["Date / Time","Reference","Products","Total","Status"],...rows.map(o=>[
  o.sold_at||"",o.order_number||o.notes||o.id,
  salesHistoryItems.filter(x=>x.order_id===o.id).map(x=>x.product_name+" x "+x.quantity+" "+(x.unit||"")).join("; "),
  Number(o.total||0),o.status||""
 ])].map(row=>row.map(quote).join(",")).join("\r\n");
 const blob=new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"});
 const url=URL.createObjectURL(blob),link=document.createElement("a");
 link.href=url;link.download="orenzo-sales-history-"+new Date().toISOString().slice(0,10)+".csv";link.click();URL.revokeObjectURL(url);
};
function updateSalePreview(){
 const p=products.find(x=>String(x.id)===$("saleProduct").value);
 const qty=Math.max(0,Number($("saleQty").value)||0),price=Math.max(0,Number($("salePrice").value)||0),cost=Math.max(0,Number($("saleCost").value)||0);
 $("saleTotalPreview").textContent=money(qty*price);
 $("saleProfitPreview").textContent=money(qty*(price-cost));
 $("saleStockPreview").textContent=p?"Available stock: "+Number(p.quantity).toLocaleString()+" "+p.unit:"No product selected";
}
function openRecordSale(){
 if(!currentCloudUser){alert("Mag-login muna sa cloud para makapag-record ng sale.");return;}
 const available=products.filter(p=>Number(p.quantity)>0);
 $("saleProduct").innerHTML=available.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' · '+Number(p.quantity).toLocaleString()+' '+esc(p.unit)+'</option>').join("");
 if(!available.length){alert("Walang product na may available stock.");return;}
 const p=available[0];
 $("saleQty").value=1;$("salePrice").value=p.selling_price??"";
 $("saleCost").value=p.purchase_cost??"";
 $("saleReference").value="";
 updateSalePreview();$("recordSaleDialog").showModal();
}
function setWorkspaceTab(tab){
 const sales=tab==="sales";
 $("productsTabPanel").hidden=sales;
 $("salesTabPanel").hidden=!sales;
 $("productsTabBtn").classList.toggle("active",!sales);
 $("salesTabBtn").classList.toggle("active",sales);
 $("productsTabBtn").setAttribute("aria-selected",String(!sales));
 $("salesTabBtn").setAttribute("aria-selected",String(sales));
}
$("productsTabBtn").onclick=()=>setWorkspaceTab("products");
$("salesTabBtn").onclick=()=>{setWorkspaceTab("sales");loadSalesHistory();};
$("recordSaleOpenBtn").onclick=openRecordSale;
$("recordSaleClose").onclick=$("recordSaleCancel").onclick=()=>$("recordSaleDialog").close();
$("saleProduct").onchange=()=>{const p=products.find(x=>String(x.id)===$("saleProduct").value);if(p){$("salePrice").value=p.selling_price??"";$("saleCost").value=p.purchase_cost??"";}updateSalePreview();};
["saleQty","salePrice","saleCost"].forEach(id=>$(id).addEventListener("input",updateSalePreview));
$("analyticsRefreshBtn").onclick=refreshExecutiveAnalytics;
$("recordSaleForm").onsubmit=async e=>{
 e.preventDefault();
 if(!currentCloudUser){alert("Cloud login required.");return;}
 const p=products.find(x=>String(x.id)===$("saleProduct").value);
 const qty=Number($("saleQty").value),price=Number($("salePrice").value),cost=Number($("saleCost").value);
 if(!p||!Number.isFinite(qty)||qty<=0||!Number.isFinite(price)||price<0||!Number.isFinite(cost)||cost<0){alert("Check product, quantity, selling price and purchase cost.");return;}
 if(qty>Number(p.quantity)){alert("Insufficient stock. Available: "+p.quantity+" "+p.unit);return;}
 if(!confirm("Confirm sale?\nProduct: "+p.name+"\nQuantity: "+qty+" "+p.unit+"\nTotal: "+money(qty*price)+"\nEstimated gross profit: "+money(qty*(price-cost))+"\n\nThis will deduct stock and save a sales record."))return;
 const previous=Number(p.quantity)||0,subtotal=qty*price,reference=$("saleReference").value.trim();
 $("recordSaleSubmit").disabled=true;$("recordSaleSubmit").textContent="Saving sale…";
 const {data:order,error:orderError}=await cloudClient.from("sales_orders").insert({user_id:currentCloudUser.id,order_number:reference||null,status:"completed",subtotal,discount:0,total:subtotal,notes:reference,sold_at:new Date().toISOString(),created_by:currentCloudUser.id}).select("id").single();
 if(orderError){alert("Hindi na-save ang sale: "+orderError.message);$("recordSaleSubmit").disabled=false;$("recordSaleSubmit").textContent="Confirm Sale & Deduct Stock";return;}
 const {error:itemError}=await cloudClient.from("sales_order_items").insert({user_id:currentCloudUser.id,order_id:order.id,product_id:String(p.id),product_name:p.name,quantity:qty,unit:p.unit,unit_cost:cost,unit_price:price,line_total:subtotal});
 if(itemError){await cloudClient.from("sales_orders").delete().eq("user_id",currentCloudUser.id).eq("id",order.id);alert("Hindi na-save ang sale item: "+itemError.message);$("recordSaleSubmit").disabled=false;$("recordSaleSubmit").textContent="Confirm Sale & Deduct Stock";return;}
 p.quantity=previous-qty;
 const ok=await syncCloudInventory();
 if(!ok){
  p.quantity=previous;localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();
  await cloudClient.from("sales_order_items").delete().eq("user_id",currentCloudUser.id).eq("order_id",order.id);
  await cloudClient.from("sales_orders").delete().eq("user_id",currentCloudUser.id).eq("id",order.id);
  alert("Stock sync failed. Sale record was rolled back; inventory quantity restored.");
  $("recordSaleSubmit").disabled=false;$("recordSaleSubmit").textContent="Confirm Sale & Deduct Stock";return;
 }
 await recordStockMovements([{product_id:p.id,product_name:p.name,movement_type:"stock_out",quantity:qty,previous_quantity:previous,new_quantity:p.quantity,unit:p.unit,reference:reference||("Sale "+order.id.slice(0,8)),notes:"Recorded sale"}]);
 $("recordSaleDialog").close();$("recordSaleSubmit").disabled=false;$("recordSaleSubmit").textContent="Confirm Sale & Deduct Stock";
 await refreshExecutiveAnalytics();await loadSalesHistory();
 alert("Sale recorded and inventory updated successfully.");
};



// ENTERPRISE MODULE: barcode scanner and printable product labels.
let barcodeStream=null,barcodeScanActive=false,barcodeDetector=null,barcodeFrame=null;
function stopBarcodeCamera(){
 barcodeScanActive=false;
 if(barcodeFrame)cancelAnimationFrame(barcodeFrame);
 barcodeFrame=null;
 if(barcodeStream){barcodeStream.getTracks().forEach(t=>t.stop());barcodeStream=null;}
 $("barcodeVideo").srcObject=null;
 $("barcodeCameraStatus").textContent="Camera stopped.";
 $("barcodeCameraStart").disabled=false;
}
async function startBarcodeCamera(){
 if(!navigator.mediaDevices?.getUserMedia){$("barcodeCameraStatus").textContent="Camera API unavailable. Use manual / USB scanner input.";return;}
 if(!("BarcodeDetector" in window)){ $("barcodeCameraStatus").textContent="Native barcode detection is not supported in this browser. Use a USB scanner or manual input.";return;}
 try{
  const formats=await BarcodeDetector.getSupportedFormats();
  const preferred=["ean_13","ean_8","upc_a","upc_e","code_128","code_39","qr_code"].filter(x=>formats.includes(x));
  barcodeDetector=new BarcodeDetector({formats:preferred.length?preferred:formats});
  barcodeStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
  $("barcodeVideo").srcObject=barcodeStream;await $("barcodeVideo").play();
  barcodeScanActive=true;$("barcodeCameraStart").disabled=true;$("barcodeCameraStatus").textContent="Camera active · point at a product barcode.";
  const scan=async()=>{
   if(!barcodeScanActive)return;
   try{
    const codes=await barcodeDetector.detect($("barcodeVideo"));
    if(codes.length&&codes[0].rawValue){$("barcodeManualInput").value=codes[0].rawValue;stopBarcodeCamera();handleBarcodeValue(codes[0].rawValue);return;}
   }catch(err){console.warn("Barcode scan frame failed",err);}
   if(barcodeScanActive)barcodeFrame=requestAnimationFrame(scan);
  };
  scan();
 }catch(err){$("barcodeCameraStatus").textContent="Camera error: "+err.message+" · Check browser permission or use manual input.";}
}
function handleBarcodeValue(raw){
 const value=String(raw||"").trim();
 if(!value){$("barcodeScanResult").textContent="Enter a barcode first.";return;}
 const p=products.find(x=>String(x.barcode||"").trim().toLowerCase()===value.toLowerCase());
 if(p){
  $("barcodeScanResult").textContent="Found: "+p.name+" · "+Number(p.quantity).toLocaleString()+" "+p.unit;
  $("barcodeScannerDialog").close();stopBarcodeCamera();openProduct(p);
 }else{
  $("barcodeScanResult").textContent="No product uses barcode "+value+". A new product form will open with this barcode prefilled.";
  $("barcodeScannerDialog").close();stopBarcodeCamera();openProduct();$("barcode").value=value;$("name").focus();
 }
}
$("barcodeScannerOpenBtn").onclick=()=>{$("barcodeManualInput").value="";$("barcodeScanResult").textContent="Ready to scan."; $("barcodeScannerDialog").showModal();};
$("barcodeScannerClose").onclick=()=>{$("barcodeScannerDialog").close();stopBarcodeCamera();};
$("barcodeScannerDialog").addEventListener("close",stopBarcodeCamera);
$("barcodeCameraStart").onclick=startBarcodeCamera;
$("barcodeManualFind").onclick=()=>handleBarcodeValue($("barcodeManualInput").value);
$("barcodeManualInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();handleBarcodeValue(e.target.value);}});
$("barcodeLabelsBtn").onclick=()=>{
 const eligible=products.filter(p=>String(p.barcode||"").trim());
 if(!eligible.length){alert("Walang product na may barcode. Maglagay muna ng barcode sa product record o gumamit ng Barcode Scanner para mag-register.");return;}
 const printWindow=window.open("","_blank","width=1000,height=750");
 if(!printWindow){alert("Na-block ang print window. Payagan ang pop-ups para sa Orenzo Inventory Pro.");return;}
 const labels=eligible.map(p=>'<article class="label"><strong>'+esc(p.name)+'</strong><div class="barcode-value">'+esc(p.barcode)+'</div><div class="barcode-text">'+esc(p.barcode)+'</div><small>ORENZO INVENTORY PRO</small></article>').join("");
 printWindow.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Orenzo Barcode Labels</title><style>*{box-sizing:border-box}body{font-family:Arial,sans-serif;margin:0;padding:8mm;color:#111}.sheet{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.label{height:34mm;border:1px dashed #aaa;border-radius:3mm;padding:3mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden;break-inside:avoid}.label strong{font-size:10pt;max-height:2.5em;overflow:hidden}.barcode-value{font-family:monospace;font-size:12pt;font-weight:bold;letter-spacing:1px;margin-top:2mm}.barcode-text{font-size:8pt;letter-spacing:1px}.label small{font-size:6pt;letter-spacing:1px;color:#777;margin-top:1mm}@page{size:A4;margin:8mm}@media print{body{padding:0}.label{border:1px dashed #bbb}}</style></head><body><main class="sheet">'+labels+'</main><script>window.onload=()=>window.print();<\/script></body></html>');
 printWindow.document.close();
};



// ENTERPRISE MODULE: suppliers, warehouse locations, and purchase order drafts.
let procurementSuppliers=[],procurementWarehouses=[];
const peso=v=>"₱"+Number(v||0).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});
async function loadProcurementData(){
 if(!currentCloudUser)return;
 $("supplierList").textContent="Loading suppliers…";$("warehouseList").textContent="Loading locations…";
 const [s,w]=await Promise.all([
  cloudClient.from("suppliers").select("*").eq("user_id",currentCloudUser.id).eq("is_active",true).order("name"),
  cloudClient.from("warehouses").select("*").eq("user_id",currentCloudUser.id).eq("is_active",true).order("name")
 ]);
 if(s.error){$("supplierList").textContent="Supplier load error: "+s.error.message;return;}
 if(w.error){$("warehouseList").textContent="Location load error: "+w.error.message;return;}
 procurementSuppliers=s.data||[];procurementWarehouses=w.data||[];
 $("supplierList").innerHTML=procurementSuppliers.length?procurementSuppliers.map(x=>'<div class="procurement-list-item"><strong>'+esc(x.name)+'</strong><span>'+esc([x.contact_person,x.phone,x.email].filter(Boolean).join(" · ")||"No contact details")+'</span></div>').join(""):'<p class="muted">No suppliers yet.</p>';
 $("warehouseList").innerHTML=procurementWarehouses.length?procurementWarehouses.map(x=>'<div class="procurement-list-item"><strong>'+esc(x.name)+(x.is_default?' · Default':'')+'</strong><span>'+esc([x.code,x.address].filter(Boolean).join(" · ")||"No address")+'</span></div>').join(""):'<p class="muted">No locations yet.</p>';
 $("poSupplier").innerHTML=procurementSuppliers.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join("");
 $("poWarehouse").innerHTML=procurementWarehouses.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join("");
 $("poProduct").innerHTML=products.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+' · '+esc(x.unit||"")+'</option>').join("");
 if(!procurementSuppliers.length)$("poSupplier").innerHTML='<option value="">Add a supplier first</option>';
 if(!procurementWarehouses.length)$("poWarehouse").innerHTML='<option value="">Add a location first</option>';
 if(!products.length)$("poProduct").innerHTML='<option value="">No products available</option>';
 await loadPurchaseOrders();
 updatePoTotal();
}
async function loadPurchaseOrders(){
 const {data,error}=await cloudClient.from("purchase_orders").select("id,po_number,order_date,expected_date,status,subtotal,supplier_id,warehouse_id").eq("user_id",currentCloudUser.id).order("created_at",{ascending:false}).limit(50);
 if(error){$("poRows").innerHTML='<tr><td colspan="8">Purchase orders unavailable: '+esc(error.message)+'</td></tr>';return;}
 const orders=data||[];
 const ids=orders.map(x=>x.id);
 let items=[];
 if(ids.length){const result=await cloudClient.from("purchase_order_items").select("purchase_order_id,product_name,quantity,unit").eq("user_id",currentCloudUser.id).in("purchase_order_id",ids);if(result.error){$("poRows").innerHTML='<tr><td colspan="8">Order items unavailable: '+esc(result.error.message)+'</td></tr>';return;}items=result.data||[];}
 $("poRows").innerHTML=orders.length?orders.map(o=>{
  const supplier=procurementSuppliers.find(x=>x.id===o.supplier_id)?.name||"—",warehouse=procurementWarehouses.find(x=>x.id===o.warehouse_id)?.name||"—",item=items.find(x=>x.purchase_order_id===o.id);
  return '<tr><td>'+esc(o.po_number)+'</td><td>'+esc(o.order_date||"—")+'</td><td>'+esc(supplier)+'</td><td>'+esc(warehouse)+'</td><td>'+esc(item?.product_name||"—")+'</td><td>'+Number(item?.quantity||0).toLocaleString()+' '+esc(item?.unit||"")+'</td><td>'+peso(o.subtotal)+'</td><td><span class="po-status">'+esc(o.status.toUpperCase())+'</span></td></tr>';
 }).join(""):'<tr><td colspan="8">No purchase orders created yet.</td></tr>';
}
function updatePoTotal(){
 const qty=Number($("poQty").value)||0,cost=Number($("poCost").value)||0;
 $("poTotal").textContent=peso(qty*cost);
}
$("procurementOpenBtn").onclick=()=>{
 if(!currentCloudUser){$("cloudAuthDialog").showModal();return;}
 $("procurementDialog").showModal();loadProcurementData();
};
$("procurementClose").onclick=()=>$("procurementDialog").close();
$("supplierForm").onsubmit=async e=>{
 e.preventDefault();if(!currentCloudUser)return;
 const name=$("supplierName").value.trim();
 const {error}=await cloudClient.from("suppliers").insert({user_id:currentCloudUser.id,name,contact_person:$("supplierContact").value.trim(),phone:$("supplierPhone").value.trim(),email:$("supplierEmail").value.trim(),address:$("supplierAddress").value.trim()});
 if(error){alert("Hindi na-save ang supplier: "+error.message);return;}
 $("supplierForm").reset();await loadProcurementData();alert("Supplier added successfully.");
};
$("warehouseForm").onsubmit=async e=>{
 e.preventDefault();if(!currentCloudUser)return;
 const name=$("warehouseName").value.trim();
 const {error}=await cloudClient.from("warehouses").insert({user_id:currentCloudUser.id,name,code:$("warehouseCode").value.trim(),address:$("warehouseAddress").value.trim(),is_default:procurementWarehouses.length===0});
 if(error){alert("Hindi na-save ang location: "+error.message);return;}
 $("warehouseForm").reset();await loadProcurementData();alert("Warehouse / location added successfully.");
};
["poQty","poCost"].forEach(id=>$(id).addEventListener("input",updatePoTotal));
$("poProduct").onchange=()=>{const p=products.find(x=>String(x.id)===$("poProduct").value);if(p&&p.purchase_cost!=null)$("poCost").value=p.purchase_cost;updatePoTotal();};
$("purchaseOrderForm").onsubmit=async e=>{
 e.preventDefault();if(!currentCloudUser)return;
 const supplier=procurementSuppliers.find(x=>x.id===$("poSupplier").value),warehouse=procurementWarehouses.find(x=>x.id===$("poWarehouse").value),p=products.find(x=>String(x.id)===$("poProduct").value);
 const qty=Number($("poQty").value),cost=Number($("poCost").value);
 if(!supplier||!warehouse||!p||!Number.isFinite(qty)||qty<=0||!Number.isFinite(cost)||cost<0){alert("Complete the supplier, location, product, quantity, and cost fields.");return;}
 const poNumber="PO-"+new Date().toISOString().slice(0,10).replaceAll("-","")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
 const subtotal=qty*cost;
 if(!confirm("Create this purchase order?\n"+poNumber+"\nSupplier: "+supplier.name+"\nDeliver to: "+warehouse.name+"\nProduct: "+p.name+"\nQuantity: "+qty+" "+p.unit+"\nTotal: "+peso(subtotal)+"\n\nNo stock quantity will change."))return;
 $("poCreateBtn").disabled=true;$("poCreateBtn").textContent="Saving…";
 const {data:order,error}=await cloudClient.from("purchase_orders").insert({user_id:currentCloudUser.id,po_number:poNumber,supplier_id:supplier.id,warehouse_id:warehouse.id,status:"draft",order_date:new Date().toISOString().slice(0,10),expected_date:$("poExpected").value||null,subtotal,notes:$("poNotes").value.trim()}).select("id").single();
 if(error){alert("Purchase order failed: "+error.message);$("poCreateBtn").disabled=false;$("poCreateBtn").textContent="Create Purchase Order";return;}
 const {error:itemError}=await cloudClient.from("purchase_order_items").insert({user_id:currentCloudUser.id,purchase_order_id:order.id,product_id:String(p.id),product_name:p.name,quantity:qty,unit:p.unit||"",unit_cost:cost,line_total:subtotal});
 if(itemError){await cloudClient.from("purchase_orders").delete().eq("user_id",currentCloudUser.id).eq("id",order.id);alert("PO item failed: "+itemError.message);$("poCreateBtn").disabled=false;$("poCreateBtn").textContent="Create Purchase Order";return;}
 $("purchaseOrderForm").reset();$("poQty").value=1;$("poCost").value=0;updatePoTotal();await loadPurchaseOrders();
 $("poCreateBtn").disabled=false;$("poCreateBtn").textContent="Create Purchase Order";
 alert("Purchase order "+poNumber+" saved as DRAFT. Inventory quantities were not changed.");
};


 
// ENTERPRISE MODULE: expiry batches and FEFO recommendation queue.
let expiryBatches=[];
function batchDaysLeft(date){
 const today=new Date();today.setHours(0,0,0,0);
 const expiry=new Date(date+"T00:00:00");
 return Math.ceil((expiry-today)/86400000);
}
function batchStatus(days){
 if(days<0)return ["EXPIRED","expired"];
 if(days<=7)return ["URGENT · 7 DAYS","urgent"];
 if(days<=30)return ["EXPIRING SOON","soon"];
 if(days<=90)return ["UPCOMING","upcoming"];
 return ["OK","ok"];
}
async function loadExpiryBatches(){
 if(!currentCloudUser)return;
 $("batchRows").innerHTML='<tr><td colspan="7">Loading batches…</td></tr>';
 const {data,error}=await cloudClient.from("product_batches").select("*").eq("user_id",currentCloudUser.id).order("expiry_date",{ascending:true,nullsFirst:false}).limit(1000);
 if(error){$("batchRows").innerHTML='<tr><td colspan="7">Unable to load batches: '+esc(error.message)+'</td></tr>';return;}
 expiryBatches=data||[];
 const todayRows=expiryBatches.filter(b=>b.expiry_date);
 const expired=todayRows.filter(b=>batchDaysLeft(b.expiry_date)<0).length;
 const soon=todayRows.filter(b=>batchDaysLeft(b.expiry_date)>=0&&batchDaysLeft(b.expiry_date)<=30).length;
 $("batchExpiredCount").textContent=expired;
 $("batchSoonCount").textContent=soon;
 $("batchTotalCount").textContent=expiryBatches.length;
 const sorted=[...todayRows].sort((x,y)=>String(x.expiry_date).localeCompare(String(y.expiry_date)));
 $("batchRows").innerHTML=sorted.length?sorted.map((b,i)=>{
  const p=products.find(x=>String(x.id)===String(b.product_id));
  const days=batchDaysLeft(b.expiry_date),st=batchStatus(days);
  return '<tr><td>#'+(i+1)+'</td><td>'+esc(p?.name||b.product_id)+'</td><td>'+esc(b.batch_number||"—")+'</td><td>'+esc(new Date(b.expiry_date+"T00:00:00").toLocaleDateString())+'</td><td>'+days+'</td><td>'+Number(b.quantity).toLocaleString()+' '+esc(b.unit||p?.unit||"")+'</td><td><span class="batch-status '+st[1]+'">'+st[0]+'</span></td></tr>';
 }).join(""):'<tr><td colspan="7">No expiry batches yet. Add your first batch above.</td></tr>';
}
$("expiryIntelOpenBtn").onclick=()=>{
 if(!currentCloudUser){$("cloudAuthDialog").showModal();return;}
 $("batchProduct").innerHTML=products.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' · '+esc(p.unit||"")+'</option>').join("");
 $("batchUnit").value=products[0]?.unit||"";
 $("expiryIntelDialog").showModal();loadExpiryBatches();
};
$("expiryIntelClose").onclick=()=>$("expiryIntelDialog").close();
$("batchRefreshBtn").onclick=loadExpiryBatches;
$("batchProduct").onchange=()=>{
 const p=products.find(x=>String(x.id)===$("batchProduct").value);
 $("batchUnit").value=p?.unit||"";
};
$("batchForm").onsubmit=async e=>{
 e.preventDefault();if(!currentCloudUser)return;
 const p=products.find(x=>String(x.id)===$("batchProduct").value);
 const expiry=$("batchExpiry").value,qty=Number($("batchQty").value);
 if(!p||!expiry||!Number.isFinite(qty)||qty<=0){alert("Pumili ng product, expiry date, at valid batch quantity.");return;}
 if(!confirm("Save expiry batch?\nProduct: "+p.name+"\nBatch: "+($("batchNumber").value.trim()||"—")+"\nExpiry: "+expiry+"\nBatch quantity: "+qty+" "+($("batchUnit").value||p.unit)+"\n\nThis will NOT change the main inventory quantity."))return;
 $("batchSaveBtn").disabled=true;$("batchSaveBtn").textContent="Saving…";
 const {error}=await cloudClient.from("product_batches").insert({user_id:currentCloudUser.id,product_id:String(p.id),batch_number:$("batchNumber").value.trim()||null,expiry_date:expiry,quantity:qty,unit:$("batchUnit").value.trim()||p.unit||"",notes:$("batchNotes").value.trim()||null});
 $("batchSaveBtn").disabled=false;$("batchSaveBtn").textContent="Save Expiry Batch";
 if(error){alert("Hindi na-save ang expiry batch: "+error.message);return;}
 $("batchForm").reset();$("batchUnit").value=p.unit||"";
 await loadExpiryBatches();
 alert("Expiry batch saved. Main stock quantity was not changed.");
};

render();

const navDock=document.querySelector(".bottom-nav");
const navToggle=$("navToggle");
if(navDock&&navToggle){
 navToggle.addEventListener("click",()=>{
  const collapsed=navDock.classList.toggle("nav-collapsed");
  navToggle.setAttribute("aria-label",collapsed?"Show navigation":"Hide navigation");
  navToggle.title=collapsed?"Show navigation":"Hide navigation";
  navToggle.querySelector(".nav-toggle-icon").textContent=collapsed?"›":"‹";
 });
}


// Premium account panel controls
$("accountClose").onclick=$("accountDone").onclick=()=> $("accountDialog").close();
$("accountSignOut").onclick=()=>{ $("accountDialog").close(); $("cloudSignOutBtn").click(); };


// Cloud-synced account avatar stored in the signed-in Supabase user's metadata.
const ACCOUNT_AVATAR_KEY="orenzo_avatar_data_url";
function setAccountAvatar(dataUrl){
 const img=$("accountAvatarPreview"),fallback=$("accountAvatarFallback");
 if(dataUrl){img.src=dataUrl;img.hidden=false;fallback.hidden=true;}
 else{img.removeAttribute("src");img.hidden=true;fallback.hidden=false;}
}
function loadAccountAvatarFromCloud(user=currentCloudUser){
 const cloudAvatar=user?.user_metadata?.[ACCOUNT_AVATAR_KEY]||"";
 setAccountAvatar(cloudAvatar);
 try{if(cloudAvatar)localStorage.setItem("orenzo_account_avatar_v1",cloudAvatar);else localStorage.removeItem("orenzo_account_avatar_v1");}catch(e){}
}
try{setAccountAvatar(localStorage.getItem("orenzo_account_avatar_v1")||"");}catch(e){setAccountAvatar("");}
const avatarInput=$("accountAvatarFile");
const chooseAvatar=()=>avatarInput.click();
$("accountAvatarEdit").onclick=$("accountAvatarChange").onclick=chooseAvatar;
avatarInput.addEventListener("change",()=>{
 const file=avatarInput.files&&avatarInput.files[0];
 if(!file)return;
 if(!/^image\/(png|jpeg|webp)$/.test(file.type)){alert("Pumili ng JPG, PNG, o WEBP na larawan.");avatarInput.value="";return;}
 if(!currentCloudUser){alert("Mag-login muna para ma-cloud sync ang profile photo.");avatarInput.value="";return;}
 const reader=new FileReader();
 reader.onload=()=>{
  const source=new Image();
  source.onload=async()=>{
   const canvas=document.createElement("canvas"),size=128;
   canvas.width=size;canvas.height=size;
   const ctx=canvas.getContext("2d");
   const scale=Math.max(size/source.width,size/source.height);
   const w=source.width*scale,h=source.height*scale;
   ctx.drawImage(source,(size-w)/2,(size-h)/2,w,h);
   const data=canvas.toDataURL("image/jpeg",.68);
   const button=$("accountAvatarChange");
   button.disabled=true;button.textContent="Syncing…";
   try{
    const metadata={...(currentCloudUser.user_metadata||{}),[ACCOUNT_AVATAR_KEY]:data};
    const {data:result,error}=await cloudClient.auth.updateUser({data:metadata});
    if(error)throw error;
    currentCloudUser=result.user||currentCloudUser;
    setAccountAvatar(data);
    try{localStorage.setItem("orenzo_account_avatar_v1",data);}catch(e){}
    button.textContent="Synced ✓";
    $("accountRole").textContent="Premium account · Cloud connected";
   }catch(error){
    alert("Hindi na-cloud sync ang profile photo: "+(error.message||"Unknown error"));
    button.textContent="Change photo";
   }finally{button.disabled=false;setTimeout(()=>{button.textContent="Change photo";},1800);}
  };
  source.onerror=()=>alert("Hindi mabuksan ang napiling larawan.");
  source.src=reader.result;
 };
 reader.readAsDataURL(file);
 avatarInput.value="";
});


// ORENZO SMART STOCK COUNT RECONCILIATION — preview first, apply only confirmed variances.
let stockCountSnapshot = [];
function stockCountRows(){
 const q=String($("stockCountSearch").value||"").trim().toLowerCase();
 return stockCountSnapshot.filter(row=>[row.name,row.category,row.unit].some(v=>String(v||"").toLowerCase().includes(q)));
}
function stockCountRead(){
 return stockCountSnapshot.map(row=>{
  const counted=row.count===undefined?row.system:row.count;
  return {...row,counted,variance:counted===null?null:counted-row.system};
 });
}
function stockCountUpdateSummary(){
 const rows=stockCountRead();
 const entered=rows.filter(r=>r.counted!==null&&Number.isFinite(r.counted));
 const changed=entered.filter(r=>r.variance!==0);
 const net=changed.reduce((sum,r)=>sum+r.variance,0);
 $("stockCountTouched").textContent=entered.length+" / "+stockCountSnapshot.length;
 $("stockCountVariance").textContent=changed.length.toLocaleString();
 $("stockCountNet").textContent=(net>0?"+":"")+net.toLocaleString();
 $("stockCountApply").disabled=!changed.length||!currentCloudUser;
 $("stockCountFooter").textContent=changed.length
  ? changed.length+" product(s) have count variances · "+Math.abs(changed.reduce((sum,r)=>sum+Math.abs(r.variance),0)).toLocaleString()+" total units difference"
  : "No stock changes have been applied.";
 document.querySelectorAll("[data-stock-count]").forEach(input=>{
  const row=rows.find(r=>String(r.id)===String(input.dataset.stockCount));
  const cell=input.closest("tr")?.querySelector("[data-variance]");
  if(cell&&row){
   cell.textContent=row.counted===null?"—":(row.variance>0?"+" :"")+row.variance.toLocaleString();
   cell.className=row.variance>0?"variance-positive":row.variance<0?"variance-negative":"variance-neutral";
  }
 });
}
function stockCountRender(){
 const rows=stockCountRows();
 $("stockCountRows").innerHTML=rows.length?rows.map(row=>'<tr><td><strong>'+esc(row.name)+'</strong><small class="stock-count-category">'+esc(row.category||"Uncategorized")+'</small></td><td>'+esc(row.unit||"")+'</td><td>'+Number(row.system).toLocaleString()+'</td><td><input class="stock-count-input" type="number" min="0" step="1" inputmode="numeric" data-stock-count="'+esc(row.id)+'" value="'+(row.count===undefined?Number(row.system):row.count===null?"":Number(row.count))+'" aria-label="Physical count for '+esc(row.name)+'"></td><td data-variance class="variance-neutral">0</td></tr>').join(""):'<tr><td colspan="5">No matching products.</td></tr>';
 $("stockCountRows").querySelectorAll("[data-stock-count]").forEach(input=>input.addEventListener("input",()=>{const row=stockCountSnapshot.find(r=>String(r.id)===String(input.dataset.stockCount));if(row)row.count=input.value===""?null:Number(input.value);stockCountUpdateSummary();}));
 stockCountUpdateSummary();
}
function stockCountOpen(){
 if(!currentCloudUser){alert("Mag-login muna sa cloud bago mag-apply ng stock reconciliation.");return;}
 stockCountSnapshot=products.map(p=>({id:p.id,name:p.name,category:p.category,unit:p.unit,system:Number(p.quantity)||0}));
 $("stockCountSearch").value="";
 stockCountRender();
 $("stockCountDialog").showModal();
}
$("stockCountOpenBtn").onclick=stockCountOpen;
$("stockCountClose").onclick=$("stockCountCancel").onclick=()=>$("stockCountDialog").close();
$("stockCountSearch").addEventListener("input",stockCountRender);
$("stockCountExportBtn").onclick=()=>{
 const rows=stockCountRead();
 const csv=[["Product ID","Product","Category","Unit","System Quantity","Physical Count","Variance"],
  ...rows.map(r=>[r.id,r.name,r.category,r.unit,r.system,r.counted===null?"":r.counted,r.counted===null?"":r.variance])];
 const content=csv.map(row=>row.map(value=>'"'+String(value??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
 const blob=new Blob(["\uFEFF",content],{type:"text/csv;charset=utf-8"});
 const url=URL.createObjectURL(blob),link=document.createElement("a");
 link.href=url;link.download="orenzo-stock-count-"+new Date().toISOString().slice(0,10)+".csv";
 document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
};
$("stockCountApply").onclick=async()=>{
 if(!currentCloudUser){alert("Cloud login required.");return;}
 const rows=stockCountRead().filter(r=>r.counted!==null&&Number.isFinite(r.counted));
 if(rows.some(r=>r.counted<0||!Number.isInteger(r.counted))){alert("Physical counts must be whole numbers of zero or greater.");return;}
 const changed=rows.filter(r=>r.variance!==0);
 if(!changed.length){alert("Walang stock variance na kailangang i-apply.");return;}
 const totalDiff=changed.reduce((sum,r)=>sum+Math.abs(r.variance),0);
 const ref="COUNT-"+new Date().toISOString().replace(/[-:T.Z]/g,"").slice(0,14);
 if(!confirm("Apply stock count reconciliation?\n\nProducts to adjust: "+changed.length+"\nTotal units difference: "+totalDiff+"\n\nOnly products with variances will be updated. This action will be recorded in Stock History."))return;
 const before=changed.map(r=>({id:r.id,quantity:products.find(p=>String(p.id)===String(r.id))?.quantity}));
 changed.forEach(r=>{const p=products.find(x=>String(x.id)===String(r.id));if(p)p.quantity=r.counted;});
 $("stockCountApply").disabled=true;$("stockCountApply").textContent="Saving…";
 const ok=await syncCloudInventory();
 if(!ok){
  before.forEach(b=>{const p=products.find(x=>String(x.id)===String(b.id));if(p)p.quantity=b.quantity;});
  localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();
  $("stockCountApply").disabled=false;$("stockCountApply").textContent="Apply Reconciliation";return;
 }
 const audit=changed.map(r=>({product_id:r.id,product_name:r.name,movement_type:"stock_adjustment",quantity:Math.abs(r.variance),previous_quantity:r.system,new_quantity:r.counted,unit:r.unit,reference:ref,notes:"Physical stock count reconciliation"}));
 const auditOk=await recordStockMovements(audit);
 $("stockCountApply").textContent="Apply Reconciliation";
 $("stockCountDialog").close();
 alert("Stock reconciliation saved. "+changed.length+" product(s) adjusted; "+totalDiff+" total units difference."+(!auditOk?"\nNote: stock was saved, but one or more audit records could not be written.":""));
 await loadStockHistory();
};

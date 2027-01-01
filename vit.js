// Vitamins per 100 g raw, in this order: A C D E K B1 B2 B3 B5 B6 B9 B12. Source: USDA National Nutrient Database, release 28.
// Vegetables (veg) are the average of carrot, tomato, courgette and green beans.
export const VK=['A','C','D','E','K','B1','B2','B3','B5','B6','B9','B12'];
export const VU=['µg','mg','µg','mg','µg','mg','mg','mg','mg','mg','µg','µg'];
// FDA Daily Values for adults
export const DV=[900,90,20,15,120,1.2,1.3,16,5,1.7,400,2.4];
export const VIT={egg:[160,0,2,1.05,.3,.04,.457,.075,1.53,.17,47,.89],oat:[0,0,0,.42,2,.46,.155,1.12,1.12,.1,32,0],rice:[0,0,0,.11,.1,.07,.049,1.6,1.01,.164,8,0],potato:[0,19.7,0,.01,2,.081,.032,1.06,.295,.298,15,0],chicken:[9,0,0,.56,0,.094,.177,9.6,1.5,.811,9,.21],veg:[230,12.4,0,.432,17.1,.0575,.0688,.691,.198,.131,22.8,0],oil:[0,0,0,14.3,60.2,0,0,0,0,0,0,0],banana:[3,8.7,0,.1,.5,.031,.073,.665,.334,.367,20,0],yogurt:[2,0,0,.01,0,.023,.278,.208,.331,.063,5,.75],laban:[14,1,0,.05,.1,.034,.154,.058,.275,.034,5,.22],almond:[0,0,0,25.6,0,.205,1.14,3.62,.471,.137,44,0],
carrot:[835,5.9,0,.66,13.2,.066,.058,.983,.273,.138,19,0],tomato:[42,13.7,0,.54,7.9,.037,.019,.594,.089,.08,15,0],courgette:[10,17.9,0,.12,4.3,.045,.094,.451,.204,.163,24,0],bean:[35,12.2,0,.41,43,.082,.104,.734,.225,.141,33,0],pepper:[157,128,0,1.58,4.9,.054,.085,.979,.317,.291,46,0],spinach:[469,28.1,0,2.03,483,.078,.189,.724,.065,.195,194,0],orange:[11,53.2,0,.18,0,.087,.04,.282,.25,.06,30,0],lentil:[2,4.5,0,.49,5,.873,.211,2.6,2.14,.54,479,0],seed:[3,1.4,0,35.2,0,1.48,.355,8.34,1.13,1.34,227,0],mushroom:[0,2.1,.2,.01,0,.081,.402,3.61,1.5,.104,17,.04],sardine:[32,0,4.8,2.04,2.6,.08,.227,5.25,.642,.167,10,8.94],parsley:[421,133,0,.75,1640,.086,.098,1.31,.4,.09,152,0],
pasta:[0,0,0,.11,.1,.09,.06,1.7,.431,.142,18,0],
couscous:[0,0,0,0,0,.163,.078,3.49,1.24,.11,20,0],
bulgur:[0,0,0,.06,1.9,.232,.115,5.11,1.04,.342,27,0],
sweetpot:[709,2.4,0,.26,1.8,.078,.061,.557,.8,.209,11,0],
bread:[0,0,0,2.66,7.8,.394,.167,4.44,.646,.215,42,0],
chickpea:[3,4,0,.82,9,.477,.212,1.54,1.59,.535,557,0],
wbean:[0,0,0,.21,5.6,.437,.146,.479,.732,.318,388,0],
turkey:[6,0,.1,.06,0,.042,.145,9.92,.775,.813,7,.63],
beef:[4,0,.1,.17,.3,.041,.151,5.49,.652,.392,5,2.24],
tuna:[17,0,1.2,.33,.2,.03,.084,10.1,.148,.319,4,2.55],
whitefish:[30,0,1.4,.3,.1,.056,.046,1.3,.216,.156,13,2.3],
shrimp:[54,0,.1,1.32,.3,.02,.015,1.78,.31,.161,19,1.11],
salmon:[58,3.9,11,3.55,.5,.207,.155,8.67,1.55,.636,26,3.23],
milk:[28,.2,0,.03,.2,.039,.185,.092,.356,.038,5,.53],
cottage:[68,0,0,.08,0,.02,.251,.103,.524,.057,8,.47],
apple:[3,4.6,0,.18,2.2,.017,.026,.091,.061,.041,3,0],
pear:[1,4.3,0,.12,4.4,.012,.026,.161,.049,.029,7,0],
dates:[0,.4,0,.05,2.7,.052,.066,1.27,.589,.165,19,0],
strawb:[1,58.8,0,.29,2.2,.024,.022,.386,.125,.047,24,0],
grape:[3,3.2,0,.19,14.6,.069,.07,.188,.05,.086,2,0],
melon:[28,8.1,0,.05,.1,.033,.021,.178,.221,.045,3,0],
kiwi:[4,92.7,0,1.46,40.3,.027,.025,.341,.183,.063,25,0],
walnut:[1,1.3,0,.7,2.7,.341,.15,1.12,.57,.537,98,0],
peanut:[0,0,0,8.33,0,.64,.135,12.1,1.77,.348,240,0],
pbutter:[0,0,0,9.1,.3,.15,.192,13.1,1.14,.441,87,0],
avocado:[7,10,0,2.07,21,.067,.13,1.74,1.39,.257,81,0],
broccoli:[31,89.2,0,.78,102,.071,.117,.639,.573,.175,63,0],
cauli:[0,48.2,0,.08,15.5,.05,.06,.507,.667,.184,57,0],
eggplant:[1,2.2,0,.3,3.5,.039,.037,.649,.281,.084,22,0],
cabbage:[5,36.6,0,.15,76,.061,.04,.234,.212,.124,43,0],
cucumber:[5,2.8,0,.03,16.4,.027,.033,.098,.259,.04,7,0],
peas:[38,40,0,.13,24.8,.266,.132,2.09,.104,.169,65,0]};
// every other food: [name, protein, carbs, fat per 100 g, group, usual portion in grams]
export const MORE={carrot:[['Carrot','Carotte','جزر'],.9,9.6,.2,'veg',100],tomato:[['Tomato','Tomate','طماطم'],.9,3.9,.2,'veg',100],courgette:[['Courgette','Courgette','كوسة'],1.2,3.1,.3,'veg',100],bean:[['Green beans','Haricots verts','فاصوليا خضراء'],1.8,7,.2,'veg',100],pepper:[['Red pepper','Poivron rouge','فلفل أحمر'],1,6,.3,'veg',100],spinach:[['Spinach','Épinards','سبانخ'],2.9,3.6,.4,'veg',100],orange:[['Orange','Orange','برتقال'],.9,11.8,.1,'fruit',150],lentil:[['Lentils, dry','Lentilles crues','عدس جاف'],24.6,63.4,1.1,'carb',60],seed:[['Sunflower seeds','Graines de tournesol','بذور عباد الشمس'],20.8,20,51.5,'nut',20],mushroom:[['Mushrooms','Champignons','فطر'],3.1,3.3,.3,'veg',100],sardine:[['Sardines','Sardines','سردين'],24.6,0,11.4,'prot',100],parsley:[['Parsley','Persil','بقدونس'],3,6.3,.8,'veg',10],
pasta:[['Pasta, dry','Pâtes crues','معكرونة جافة'],13,74.7,1.5,'carb',100],
couscous:[['Couscous, dry','Couscous sec','كسكس جاف'],12.8,77.4,.6,'carb',80],
bulgur:[['Bulgur, dry','Boulgour sec','برغل جاف'],12.3,75.9,1.3,'carb',80],
sweetpot:[['Sweet potato, raw','Patate douce crue','بطاطا حلوة نيئة'],1.6,20.1,.1,'carb',200],
bread:[['Wholemeal bread','Pain complet','خبز كامل'],12.4,42.7,3.5,'carb',80],
chickpea:[['Chickpeas, dry','Pois chiches secs','حمص جاف'],20.5,63,6,'carb',60],
wbean:[['White beans, dry','Haricots blancs secs','فاصوليا بيضاء جافة'],23.4,60.3,.8,'carb',60],
turkey:[['Turkey breast, raw','Blanc de dinde cru','صدر ديك رومي نيء'],23.7,.1,1.5,'prot',150],
beef:[['Lean beef mince, raw','Bœuf haché maigre cru','لحم بقري مفروم قليل الدهن'],21.4,0,5,'prot',150],
tuna:[['Tuna in water, drained','Thon au naturel égoutté','تونة في الماء مصفاة'],19.4,0,1,'prot',120],
whitefish:[['White fish, raw','Poisson blanc cru','سمك أبيض نيء'],18.3,0,1.3,'prot',180],
shrimp:[['Shrimps, raw','Crevettes crues','جمبري نيء'],13.6,.9,1,'prot',150],
salmon:[['Salmon, raw','Saumon cru','سلمون نيء'],20.4,0,13.4,'prot',150],
milk:[['Semi-skimmed milk','Lait demi-écrémé','حليب نصف دسم'],3.3,4.8,2,'dairy',200],
cottage:[['Cottage cheese','Cottage cheese','جبن قريش'],10.4,4.8,2.3,'dairy',150],
apple:[['Apple','Pomme','تفاح'],.3,13.8,.2,'fruit',150],
pear:[['Pear','Poire','إجاص'],.4,15.2,.1,'fruit',150],
dates:[['Dates, pitted','Dattes dénoyautées','تمر منزوع النواة'],2.5,75,.4,'fruit',30],
strawb:[['Strawberries','Fraises','فراولة'],.7,7.7,.3,'fruit',200],
grape:[['Grapes','Raisin','عنب'],.7,18.1,.2,'fruit',120],
melon:[['Watermelon','Pastèque','بطيخ أحمر'],.6,7.5,.1,'fruit',300],
kiwi:[['Kiwi','Kiwi','كيوي'],1.1,14.7,.5,'fruit',150],
walnut:[['Walnuts','Noix','جوز'],15.2,13.7,65.2,'nut',20],
peanut:[['Peanuts','Cacahuètes','فول سوداني'],25.8,16.1,49.2,'nut',20],
pbutter:[['Peanut butter','Beurre de cacahuète','زبدة الفول السوداني'],22.2,22.3,51.4,'nut',20],
avocado:[['Avocado','Avocat','أفوكادو'],2,8.5,14.7,'fat',100],
broccoli:[['Broccoli','Brocoli','بروكلي'],2.8,6.6,.4,'veg',150],
cauli:[['Cauliflower','Chou-fleur','قرنبيط'],1.9,5,.3,'veg',150],
eggplant:[['Aubergine','Aubergine','باذنجان'],1,5.9,.2,'veg',150],
cabbage:[['Cabbage','Chou','ملفوف'],1.3,5.8,.1,'veg',150],
cucumber:[['Cucumber','Concombre','خيار'],.7,3.6,.1,'veg',150],
peas:[['Green peas','Petits pois','بازلاء'],5.4,14.4,.4,'veg',100]};
export const VDO=[['Good for your eyes, skin and defences.','Pour tes yeux, ta peau et tes défenses.','مفيد للعينين والبشرة والمناعة.'],['Supports your defences and helps you absorb iron.','Soutient tes défenses et aide à absorber le fer.','يدعم المناعة ويساعد على امتصاص الحديد.'],['For your bones, muscles and defences.','Pour tes os, tes muscles et tes défenses.','للعظام والعضلات والمناعة.'],['Protects your cells.','Protège tes cellules.','يحمي الخلايا.'],['For normal blood clotting and bones.','Pour la coagulation du sang et les os.','لتخثر الدم الطبيعي والعظام.'],['Helps turn carbs into energy.','Aide à transformer les glucides en énergie.','يساعد على تحويل الكربوهيدرات إلى طاقة.'],['Helps your body make energy.','Aide ton corps à produire de l’énergie.','يساعد الجسم على إنتاج الطاقة.'],['For energy, skin and nerves.','Pour l’énergie, la peau et les nerfs.','للطاقة والبشرة والأعصاب.'],['Helps your body use food for energy.','Aide ton corps à utiliser les aliments.','يساعد الجسم على استعمال الطعام كطاقة.'],['Helps your body use protein.','Aide ton corps à utiliser les protéines.','يساعد الجسم على استعمال البروتين.'],['Helps make new blood cells.','Aide à former les cellules du sang.','يساعد على تكوين خلايا الدم.'],['For your nerves and red blood cells.','Pour tes nerfs et tes globules rouges.','للأعصاب وكريات الدم الحمراء.']];
const green=['Steam it or cook it in little water, and stop while it is still firm.','Cuis à la vapeur ou dans peu d’eau, et arrête quand c’est encore ferme.','اطبخه على البخار أو في ماء قليل، وأوقف الطهي وهو ما زال متماسكا.'];
export const PREP={egg:['Boil or cook in a pan with little oil until the white and the yolk are set.','Durs ou à la poêle avec peu d’huile, jusqu’à ce que le blanc et le jaune soient pris.','اسلقه أو اطبخه في مقلاة بقليل من الزيت حتى يتماسك البياض والصفار.'],oat:['Cook 5 minutes in water or milk, or leave it in yogurt overnight in the fridge.','Cuis 5 minutes dans l’eau ou le lait, ou laisse une nuit au frais dans du yaourt.','اطبخه 5 دقائق في الماء أو الحليب، أو اتركه ليلة في الثلاجة مع الياغورت.'],rice:['Cook it in just the water it absorbs. Put leftovers in the fridge quickly.','Cuis-le dans la quantité d’eau qu’il absorbe. Mets vite les restes au frais.','اطبخه في كمية الماء التي يمتصها فقط. ضع الباقي بسرعة في الثلاجة.'],potato:['Boil it whole with the skin, or bake it. It keeps more vitamin C.','Cuis-la entière avec la peau, ou au four. Elle garde plus de vitamine C.','اسلقها كاملة بقشرتها أو اطبخها في الفرن، فتحتفظ بفيتامين C أكثر.'],chicken:['Grill, bake or pan-cook until no pink is left inside.','Grille, au four ou à la poêle, jusqu’à ce que l’intérieur ne soit plus rose.','اشوه أو اطبخه في الفرن أو المقلاة حتى يختفي اللون الوردي من الداخل.'],veg:['Change colours during the week: carrot, tomato, courgette, green beans. Steam them or cook in little water.','Change de couleurs dans la semaine : carotte, tomate, courgette, haricots verts. Vapeur ou peu d’eau.','نوّع الألوان خلال الأسبوع: جزر، طماطم، كوسة، فاصوليا خضراء. اطبخها على البخار أو في ماء قليل.'],oil:['Measure it with a spoon. Add part of it after cooking.','Mesure-la à la cuillère. Ajoutes-en une partie après la cuisson.','قسه بالملعقة، وأضف جزءا منه بعد الطبخ.'],banana:['Eat it as it is, or slice it on your yogurt.','Mange-la telle quelle, ou en rondelles dans ton yaourt.','كله كما هو، أو قطعه فوق الياغورت.'],yogurt:['Choose it plain, with no added sugar.','Choisis-le nature, sans sucre ajouté.','اختره طبيعيا دون سكر مضاف.'],laban:['Choose it pasteurised and with no sugar. Keep it cold.','Choisis-le pasteurisé et sans sucre. Garde-le au frais.','اختره مبسترا ودون سكر، واحفظه باردا.'],almond:['Plain, with no salt or sugar. Weigh it, it is rich in calories.','Nature, sans sel ni sucre. Pèse-les, elles sont riches en calories.','طبيعي دون ملح أو سكر. زنه لأنه غني بالسعرات.'],
carrot:['Raw or cooked, with a little oil. Oil helps you absorb vitamin A.','Crue ou cuite, avec un peu d’huile. L’huile aide à absorber la vitamine A.','نيئا أو مطبوخا مع قليل من الزيت، فالزيت يساعد على امتصاص فيتامين A.'],tomato:['Raw in a salad or cooked in a sauce without sugar.','Crue en salade ou cuite en sauce sans sucre.','نيئة في السلطة أو مطبوخة في صلصة دون سكر.'],courgette:green,bean:green,pepper:['Raw in a salad keeps the most vitamin C.','Cru en salade, il garde le plus de vitamine C.','نيئا في السلطة يحتفظ بأكبر قدر من فيتامين C.'],spinach:['Wash it well. Raw, or cooked for 2 minutes.','Lave-les bien. Crus, ou cuits 2 minutes.','اغسلها جيدا. كلها نيئة أو اطبخها دقيقتين.'],orange:['Eat the whole fruit: you keep the fibre.','Mange le fruit entier : tu gardes les fibres.','كل الفاكهة كاملة لتحتفظ بالألياف.'],lentil:['Rinse, then boil 20 to 30 minutes until soft.','Rince, puis cuis 20 à 30 minutes jusqu’à ce qu’elles soient tendres.','اغسله ثم اطبخه من 20 إلى 30 دقيقة حتى يلين.'],seed:['Plain, with no salt. Put them on a salad or yogurt.','Nature, sans sel. Sur une salade ou un yaourt.','طبيعية دون ملح، فوق السلطة أو الياغورت.'],mushroom:['Cook in a hot pan for 5 minutes.','Cuis à la poêle chaude 5 minutes.','اطبخه في مقلاة ساخنة 5 دقائق.'],sardine:['Fresh in the oven or on the grill, or from a can, drained.','Fraîches au four ou grillées, ou en boîte, égouttées.','طازجا في الفرن أو مشويا، أو معلبا بعد تصفيته من الزيت.'],parsley:['Fresh, chopped on the food at the end.','Frais, haché sur le plat à la fin.','طازجا ومفروما فوق الطعام في النهاية.']};
// shown in "foods rich in vitamins"
export const RICH=['carrot','tomato','pepper','spinach','broccoli','orange','kiwi','sardine','salmon','lentil','chickpea','seed','mushroom','parsley'];
// a short way to prepare the foods that have no text of their own
export const PREPG={carb:['Cook it in water until soft. Weigh it before cooking.','Cuis dans l’eau jusqu’à ce que ce soit tendre. Pèse avant la cuisson.','اطبخه في الماء حتى يلين. زنه قبل الطبخ.'],prot:['Cook it fully in a pan, in the oven or on the grill. Weigh it raw.','Cuis à cœur à la poêle, au four ou au gril. Pèse cru.','اطبخه جيدا في المقلاة أو الفرن أو الشواية. زنه نيئا.'],veg:green,fruit:['Wash it and eat the whole fruit.','Lave et mange le fruit entier.','اغسل الفاكهة وكلها كاملة.'],nut:['Plain, with no salt or sugar. Weigh it, it is rich in calories.','Nature, sans sel ni sucre. Pèse, c’est riche en calories.','طبيعي دون ملح أو سكر. زنه لأنه غني بالسعرات.'],dairy:['Choose it pasteurised, with no added sugar.','Choisis-le pasteurisé, sans sucre ajouté.','اختره مبسترا ودون سكر مضاف.'],fat:['Weigh it, it is rich in calories.','Pèse, c’est riche en calories.','زنه لأنه غني بالسعرات.']};
Object.assign(PREP,{bread:['Choose bread with no added sugar. Weigh it as you eat it.','Choisis un pain sans sucre ajouté. Pèse-le tel quel.','اختر خبزا دون سكر مضاف، وزنه كما تأكله.'],tuna:['Drain the can, then weigh it. It is ready to eat.','Égoutte la boîte, puis pèse. C’est prêt à manger.','صف العلبة ثم زنها. جاهزة للأكل.'],chickpea:['Soak overnight, then boil until soft. Weigh them dry.','Trempe une nuit, puis cuis jusqu’à ce que ce soit tendre. Pèse sec.','انقعه ليلة ثم اطبخه حتى يلين. زنه جافا.'],wbean:['Soak overnight, then boil hard for 10 minutes and cook until soft. Weigh them dry.','Trempe une nuit, fais bouillir fort 10 minutes, puis cuis jusqu’à ce que ce soit tendre. Pèse sec.','انقعها ليلة، ثم اغلها بقوة 10 دقائق واطبخها حتى تلين. زنها جافة.']});

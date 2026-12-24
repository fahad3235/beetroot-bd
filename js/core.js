"use strict";
/* Beetroot BD core data + calculators. Facts verified 2026-12-24; source on every card. */
const FACTS=[
{id:"identity",en:{t:"Beetroot (বিট/বিটরুট): a rabi winter root",b:"Beetroot is Beta vulgaris, grown in Bangladesh as a rabi (winter) root crop. Sow from mid-October to November and finish harvesting by February, before March heat toughens the roots. Do not try it in monsoon-wet soil: the seed clusters rot and seedlings die from damping-off in waterlogged ground.",s:"Standard beetroot agronomy; Bangladeshi winter trial calendars (BAU 2023-24, HSTU 2025-26)"},bn:{t:"বিটরুট (বিট): শীতের রবি মূল",b:"বিটরুট হলো Beta vulgaris, বাংলাদেশে রবি (শীত) মৌসুমের মূলজ ফসল। অক্টোবরের মাঝামাঝি থেকে নভেম্বরে বপন করুন এবং ফেব্রুয়ারির মধ্যে তোলা শেষ করুন — মার্চের গরমে মূল শক্ত হয়ে যায়। বর্ষার ভেজা মাটিতে চেষ্টা করবেন না: জলাবদ্ধ জমিতে বীজের গুচ্ছ পচে যায় আর চারা ড্যাম্পিং-অফে মরে।",s:"বিটরুটের প্রচলিত কৃষি-জ্ঞান; বাংলাদেশি শীতকালীন পরীক্ষার ক্যালেন্ডার (BAU ২০২৩-২৪, HSTU ২০২৫-২৬)"}},
{id:"seed",en:{t:"One “seed” is a cluster — thinning is essential",b:"What looks like one beetroot seed is a multigerm cluster that sprouts several seedlings from a single spot, so thinning to one strong plant per station is essential, not optional. Grow in loose, fertile soil at pH 6.0–7.0 so roots swell round instead of forking. Harvest when roots are 1.5–3 inches across, typically 50–70 days after sowing; the green tops are edible too, so thinnings and leaves need not be wasted.",s:"Standard beetroot agronomy (multigerm seed cluster, soil pH, harvest size and timing)"},bn:{t:"একটি ‘বীজ’ আসলে গুচ্ছ — পাতলা করা জরুরি",b:"যেটিকে একটি বিটরুট বীজ মনে হয়, সেটি আসলে বহু-ভ্রূণ (মাল্টিজার্ম) গুচ্ছ — এক জায়গা থেকে কয়েকটি চারা ওঠে। তাই প্রতি জায়গায় একটি শক্ত গাছ রেখে বাকিগুলো পাতলা করা জরুরি, ঐচ্ছিক নয়। ঝুরঝুরে উর্বর মাটিতে, pH ৬.০–৭.০-এ চাষ করুন, যাতে মূল গোল হয়ে ফোলে, শাখা না ছড়ায়। মূল ১.৫–৩ ইঞ্চি চওড়া হলে তুলুন, সাধারণত বপনের ৫০–৭০ দিনে; সবুজ পাতাও খাওয়া যায়, তাই পাতলা করা চারা ও পাতা ফেলতে হয় না।",s:"বিটরুটের প্রচলিত কৃষি-জ্ঞান (বহু-ভ্রূণ বীজগুচ্ছ, মাটির pH, তোলার আকার ও সময়)"}},
{id:"bau-variety",en:{t:"BAU trial: Red Baby topped, Boltardy lowest",b:"In a 2025 variety × mulch trial at Bangladesh Agricultural University (BAU), Mymensingh, Red Baby gave the highest root yield at about 24.35 t/ha and Boltardy the lowest at about 16.30 t/ha; Heart Beet was the third variety tested. Red Baby combined with rice-straw mulch was the best treatment. These are trial yields under research management, not a promise for any one field.",s:"Akter et al., Res. Agric. Livest. Fish. 12(3):419-430 (2025), BAU Mymensingh variety × mulch trial"},bn:{t:"BAU পরীক্ষা: রেড বেবি শীর্ষে, বোল্টার্ডি সবচেয়ে কম",b:"বাংলাদেশ কৃষি বিশ্ববিদ্যালয় (BAU), ময়মনসিংহে ২০২৫ সালের জাত × মালচ পরীক্ষায় রেড বেবি সবচেয়ে বেশি মূল ফলন দিয়েছে, হেক্টরে প্রায় ২৪.৩৫ টন; বোল্টার্ডি সবচেয়ে কম, প্রায় ১৬.৩০ টন/হেক্টর; তৃতীয় জাত ছিল হার্ট বিট। রেড বেবির সঙ্গে ধানের খড়ের মালচ ছিল সেরা ট্রিটমেন্ট। এগুলো গবেষণা-ব্যবস্থাপনার পরীক্ষার ফলন, কোনো নির্দিষ্ট জমির প্রতিশ্রুতি নয়।",s:"Akter et al., Res. Agric. Livest. Fish. 12(3):419-430 (২০২৫), BAU ময়মনসিংহ জাত × মালচ পরীক্ষা"}},
{id:"bau-inm",en:{t:"Half fertilizer + cow dung matched full dose (BAU)",b:"In a BAU integrated nutrient management trial (November 2023 – February 2024), the full recommended fertilizer dose (RDF) yielded 25.02 t/ha, while 50% RDF plus cow dung at 5 t/ha yielded 24.73 t/ha — statistically similar — and gave the best benefit-cost ratio, 7.57. Half the chemical fertilizer plus cow dung held the yield and won on economics in that trial.",s:"Roy et al., J. Central Eur. Agric. (2026), BAU INM trial Nov 2023–Feb 2024"},bn:{t:"অর্ধেক সার + গোবর পূর্ণ মাত্রার সমান (BAU)",b:"BAU-এর সমন্বিত পুষ্টি ব্যবস্থাপনা পরীক্ষায় (নভেম্বর ২০২৩ – ফেব্রুয়ারি ২০২৪) পূর্ণ সুপারিশকৃত সার মাত্রা (RDF) দিয়েছে ২৫.০২ টন/হেক্টর; আর ৫০% RDF-এর সঙ্গে হেক্টরে ৫ টন গোবর দিয়েছে ২৪.৭৩ টন/হেক্টর — পরিসংখ্যানগতভাবে সমান — এবং সেরা লাভ-খরচ অনুপাত ৭.৫৭। ওই পরীক্ষায় অর্ধেক রাসায়নিক সার ও গোবরে ফলন ধরে রেখে অর্থনীতিতে এগিয়ে ছিল।",s:"Roy et al., J. Central Eur. Agric. (২০২৬), BAU INM পরীক্ষা নভেম্বর ২০২৩–ফেব্রুয়ারি ২০২৪"}},
{id:"hstu",en:{t:"HSTU: trichocompost cut 14 days to first harvest",b:"At Hajee Mohammad Danesh Science and Technology University (HSTU), Dinajpur, in winter 2025–26, 75% RDF plus trichocompost at 1.25 t/ha gave 28.90 t/ha marketable yield (32.30 t/ha total) and first harvest at 65.0 days, against 78.7 days for the control. The trial's economics were estimated at BDT 50 per kg — that is a trial assumption used for the calculation, not a live market price.",s:"Khan & Sultana, Asian J. Agric. Hortic. Res. (2026), HSTU Dinajpur winter 2025–26; BDT 50/kg is the trial's stated assumption"},bn:{t:"HSTU: ট্রাইকোকম্পোস্টে প্রথম তোলা ১৪ দিন এগিয়ে",b:"হাজী মোহাম্মদ দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (HSTU), দিনাজপুরে ২০২৫–২৬ শীতে ৭৫% RDF-এর সঙ্গে হেক্টরে ১.২৫ টন ট্রাইকোকম্পোস্টে বাজারযোগ্য ফলন হয়েছে ২৮.৯০ টন/হেক্টর (মোট ৩২.৩০ টন/হেক্টর) এবং প্রথম তোলা হয়েছে ৬৫.০ দিনে, যেখানে নিয়ন্ত্রণ (কন্ট্রোল) প্লটে লেগেছে ৭৮.৭ দিন। পরীক্ষার অর্থনীতি হিসাব করা হয়েছে কেজিপ্রতি ৫০ টাকা ধরে — এটি হিসাবের জন্য পরীক্ষার অনুমান, লাইভ বাজারদর নয়।",s:"Khan & Sultana, Asian J. Agric. Hortic. Res. (২০২৬), HSTU দিনাজপুর শীত ২০২৫–২৬; কেজি ৫০ টাকা পরীক্ষার ঘোষিত অনুমান"}},
{id:"no-bari",en:{t:"No named BARI beetroot release found — honestly",b:"Unlike spinach or pui shak, no named BARI beetroot variety release was found when this app was checked. Red Baby, Boltardy and Heart Beet are market/research varieties used in Bangladeshi trials, not BARI releases. Seed quality therefore depends on the packet: check the variety name, germination percentage and expiry date before buying, and ask your local DAE office what is actually available.",s:"Checked 2026-12-24: BAU/HSTU trial papers name market varieties; no BARI beetroot release found"},bn:{t:"নামকরা বারি বিটরুট জাত পাওয়া যায়নি — সৎভাবে",b:"পালং বা পুঁই শাকের মতো নয় — এই অ্যাপ যাচাইয়ের সময় নামকরা কোনো বারি বিটরুট জাতের মুক্তি পাওয়া যায়নি। রেড বেবি, বোল্টার্ডি ও হার্ট বিট হলো বাংলাদেশি পরীক্ষায় ব্যবহৃত বাজার/গবেষণার জাত, বারির মুক্ত জাত নয়। তাই বীজের মান প্যাকেটের ওপর নির্ভর করে: কেনার আগে জাতের নাম, অঙ্কুরোদগমের হার ও মেয়াদ শেষের তারিখ দেখুন, আর স্থানীয় কৃষি অফিসে খোঁজ নিন আসলে কী পাওয়া যায়।",s:"যাচাই ২০২৬-১২-২৪: BAU/HSTU পরীক্ষার গবেষণাপত্রে বাজার-জাতের নাম; বারি বিটরুট জাত পাওয়া যায়নি"}},
{id:"nutrition",en:{t:"43 kcal, 109 µg folate per 100 g (USDA)",b:"Raw beetroot per 100 g (USDA FDC 169145): 43 kcal, protein 1.61 g, fat 0.17 g, carbohydrate 9.56 g, sugars 6.76 g, fibre 2.8 g, calcium 16 mg, iron 0.8 mg, magnesium 23 mg, phosphorus 40 mg, potassium 325 mg, sodium 78 mg, folate 109 µg DFE, manganese 0.329 mg, vitamin C 4.9 mg, vitamin K 0.2 µg, water 87.58 g. Nutrient contents only — no medical claims.",s:"USDA FoodData Central, Beets, raw (FDC 169145)"},bn:{t:"প্রতি ১০০ গ্রামে ৪৩ কিলোক্যালরি, ফোলেট ১০৯ µg (USDA)",b:"কাঁচা বিটরুট প্রতি ১০০ গ্রামে (USDA FDC 169145): ৪৩ কিলোক্যালরি, প্রোটিন ১.৬১ গ্রাম, চর্বি ০.১৭ গ্রাম, শর্করা ৯.৫৬ গ্রাম, চিনি ৬.৭৬ গ্রাম, আঁশ ২.৮ গ্রাম, ক্যালসিয়াম ১৬ মিগ্রা, আয়রন ০.৮ মিগ্রা, ম্যাগনেসিয়াম ২৩ মিগ্রা, ফসফরাস ৪০ মিগ্রা, পটাশিয়াম ৩২৫ মিগ্রা, সোডিয়াম ৭৮ মিগ্রা, ফোলেট ১০৯ µg DFE, ম্যাঙ্গানিজ ০.৩২৯ মিগ্রা, ভিটামিন C ৪.৯ মিগ্রা, ভিটামিন K ০.২ µg, পানি ৮৭.৫৮ গ্রাম। শুধু পুষ্টির পরিমাণ — চিকিৎসার দাবি নয়।",s:"USDA FoodData Central, Beets, raw (FDC 169145)"}},
{id:"pigment",en:{t:"Betalain makes it red — and sometimes your urine",b:"The deep red colour is betalain pigment (betanin). In some people it passes through unchanged and harmlessly turns urine or stool red — called beeturia — which can look alarming but is a known, harmless effect of the pigment. Beetroot also contains oxalate, so people prone to kidney stones are generally advised to be moderate (general information, not medical advice), and it naturally contains dietary nitrate. This app makes no disease-cure claims.",s:"Standard food-science references on betalain/betanin, beeturia, oxalate and dietary nitrate in beetroot"},bn:{t:"বেটালেইনেই লাল রং — কখনো প্রস্রাবও লাল হয়",b:"গাঢ় লাল রং আসে বেটালেইন রঞ্জক (বেটানিন) থেকে। কারো কারো শরীরে এটি অপরিবর্তিত বেরিয়ে যায় এবং ক্ষতিহীনভাবে প্রস্রাব বা মল লাল করে — একে বলে বিটুরিয়া — দেখতে ভয় লাগলেও এটি রঞ্জকের পরিচিত, ক্ষতিহীন প্রভাব। বিটরুটে অক্সালেটও আছে, তাই কিডনির পাথরের প্রবণতা থাকলে সাধারণত পরিমিত খাওয়ার পরামর্শ দেওয়া হয় (সাধারণ তথ্য, চিকিৎসা পরামর্শ নয়), আর এতে প্রাকৃতিকভাবে খাদ্য-নাইট্রেট থাকে। এই অ্যাপ কোনো রোগ সারানোর দাবি করে না।",s:"বিটরুটের বেটালেইন/বেটানিন, বিটুরিয়া, অক্সালেট ও খাদ্য-নাইট্রেট নিয়ে প্রচলিত খাদ্যবিজ্ঞান সূত্র"}}
];
const TYPES=[
{id:"red-baby",kind:"variety",en:{n:"Red Baby",d:"Market/research variety tested at BAU Mymensingh (2025): highest root yield in that trial, about 24.35 t/ha, and best of all combined with rice-straw mulch. Not a BARI release — check the seed packet for germination and expiry."},bn:{n:"রেড বেবি (Red Baby)",d:"BAU ময়মনসিংহে (২০২৫) পরীক্ষিত বাজার/গবেষণার জাত: ওই পরীক্ষায় সবচেয়ে বেশি মূল ফলন, প্রায় ২৪.৩৫ টন/হেক্টর, আর ধানের খড়ের মালচের সঙ্গে সবচেয়ে ভালো। বারির মুক্ত জাত নয় — বীজের প্যাকেটে অঙ্কুরোদগম ও মেয়াদ দেখুন।"}},
{id:"boltardy",kind:"variety",en:{n:"Boltardy",d:"Market/research variety tested at BAU Mymensingh (2025): lowest root yield in that trial, about 16.30 t/ha. The name hints at bolt-resistance, but this app shows only the verified trial figure, not unverified trait claims."},bn:{n:"বোল্টার্ডি (Boltardy)",d:"BAU ময়মনসিংহে (২০২৫) পরীক্ষিত বাজার/গবেষণার জাত: ওই পরীক্ষায় সবচেয়ে কম মূল ফলন, প্রায় ১৬.৩০ টন/হেক্টর। নামে বোল্ট-প্রতিরোধের ইঙ্গিত থাকলেও এখানে শুধু যাচাই করা পরীক্ষার সংখ্যাই দেখানো হয়েছে, অযাচাই বৈশিষ্ট্যের দাবি নয়।"}},
{id:"heart-beet",kind:"variety",en:{n:"Heart Beet",d:"Third market/research variety in the BAU Mymensingh variety × mulch trial (2025), tested alongside Red Baby and Boltardy. Its individual yield figure was not verified for this app, so none is shown — inventing one would be a fabricated claim."},bn:{n:"হার্ট বিট (Heart Beet)",d:"BAU ময়মনসিংহ জাত × মালচ পরীক্ষার (২০২৫) তৃতীয় বাজার/গবেষণার জাত, রেড বেবি ও বোল্টার্ডির পাশাপাশি পরীক্ষিত। এর আলাদা ফলনের সংখ্যা এই অ্যাপের জন্য যাচাই হয়নি, তাই দেখানো হয়নি — বানিয়ে লেখা হবে মিথ্যা দাবি।"}},
{id:"lal-shak",kind:"lookalike",en:{n:"Lal shak (red amaranth) — NOT beetroot",d:"Look-alike warning: lal shak is red amaranth, a leafy vegetable sold beside beetroot in winter bazaars. It is all red leaf and stem with no swollen root at all. If there is no round red root, it is not beetroot, however red the leaves look."},bn:{n:"লাল শাক — বিটরুট নয়",d:"মিল-ভুলের সতর্কতা: লাল শাক হলো লাল আমরান্থ, শীতের বাজারে বিটরুটের পাশে বিক্রি হওয়া পাতার শাক। এটি পুরোটাই লাল পাতা ও ডাঁটা, ফোলা মূল একদমই নেই। গোল লাল মূল না থাকলে সেটি বিটরুট নয়, পাতা যত লালই দেখাক।"}},
{id:"red-radish",kind:"lookalike",en:{n:"Red radish — NOT beetroot",d:"Look-alike warning: red radish has red skin but crisp white flesh inside and a pungent, peppery bite. Beetroot flesh is deep red all the way through and tastes earthy-sweet. Cut one open: white inside means radish."},bn:{n:"লাল মূলা — বিটরুট নয়",d:"মিল-ভুলের সতর্কতা: লাল মূলার খোসা লাল, কিন্তু ভেতরের শাঁস সাদা ও কচকচে, স্বাদ ঝাঁঝালো। বিটরুটের শাঁস পুরোপুরি গাঢ় লাল, স্বাদ মাটির মতো মিষ্টি। একটি কেটে দেখুন: ভেতরে সাদা মানেই মূলা।"}},
{id:"turnip",kind:"lookalike",en:{n:"Turnip (shalgam) — NOT beetroot",d:"Look-alike warning: turnip (shalgam) is a pale white-to-cream root, sometimes with a purple blush on the shoulder, but never red through the flesh. It belongs to the cabbage family, not the beet family."},bn:{n:"শালগম — বিটরুট নয়",d:"মিল-ভুলের সতর্কতা: শালগম ফ্যাকাশে সাদা থেকে ক্রিম রঙের মূল, কখনো কাঁধে বেগুনি আভা থাকে, কিন্তু শাঁস কখনো লাল নয়। এটি বাঁধাকপি পরিবারের, বিট পরিবারের নয়।"}},
{id:"sugar-beet",kind:"lookalike",en:{n:"Sugar beet — same species, NOT table beetroot",d:"Close relative warning: sugar beet is the same species, Beta vulgaris, bred for white, sugar-rich industrial roots processed in factories. It is not the red table beetroot sold for the kitchen, and its seed is not a substitute in a home plot."},bn:{n:"সুগার বিট — একই প্রজাতি, খাওয়ার বিটরুট নয়",d:"ঘনিষ্ঠ আত্মীয়ের সতর্কতা: সুগার বিট একই প্রজাতি, Beta vulgaris, কিন্তু সাদা, চিনি-সমৃদ্ধ শিল্প-মূলের জন্য তৈরি, কারখানায় প্রক্রিয়াজাত হয়। এটি রান্নাঘরের লাল বিটরুট নয়, আর এর বীজ বাড়ির প্লটে বিকল্প নয়।"}},
{id:"chard",kind:"lookalike",en:{n:"Chard (leaf beet) — NOT beetroot",d:"Close relative warning: chard is leaf beet, also Beta vulgaris, bred for big leaves and thick stems. It never forms a swollen root. Leafy beet tops with no root bulb mean chard, not a failed beetroot."},bn:{n:"চার্ড (পাতা বিট) — বিটরুট নয়",d:"ঘনিষ্ঠ আত্মীয়ের সতর্কতা: চার্ড হলো পাতা বিট, এটিও Beta vulgaris, বড় পাতা ও মোটা ডাঁটার জন্য তৈরি। এতে কখনো ফোলা মূল হয় না। মূলের গোলা ছাড়া পাতাওয়ালা বিট মানেই চার্ড, ব্যর্থ বিটরুট নয়।"}}
];
const QUIZ=[
{answer:1,en:{q:"Beetroot (বিটরুট) has which scientific name?",o:["Spinacia oleracea","Beta vulgaris","Raphanus sativus","Brassica rapa"],why:"Beta vulgaris — the same species as sugar beet and chard."},bn:{q:"বিটরুটের বৈজ্ঞানিক নাম কোনটি?",o:["Spinacia oleracea","Beta vulgaris","Raphanus sativus","Brassica rapa"],why:"Beta vulgaris — সুগার বিট ও চার্ডের একই প্রজাতি।"}},
{answer:2,en:{q:"In Bangladesh beetroot is sown in which window?",o:["March-April","June-July (monsoon)","Mid-October to November","All year"],why:"A rabi winter crop; harvest by February before March heat toughens roots, and monsoon-wet soil rots the seed clusters."},bn:{q:"বাংলাদেশে বিটরুট কোন সময়ে বপন হয়?",o:["মার্চ-এপ্রিল","জুন-জুলাই (বর্ষা)","অক্টোবরের মাঝামাঝি–নভেম্বর","সারা বছর"],why:"রবি শীতের ফসল; মার্চের গরমে মূল শক্ত হওয়ার আগে ফেব্রুয়ারির মধ্যে তুলুন, বর্ষার ভেজা মাটিতে বীজগুচ্ছ পচে।"}},
{answer:0,en:{q:"Why is thinning beetroot seedlings essential?",o:["Each “seed” is a multigerm cluster sprouting several seedlings","Seedlings poison each other","Roots only grow in pairs","Thinning is never needed"],why:"One cluster sprouts several seedlings in one spot; thin to one strong plant per station."},bn:{q:"বিটরুট চারা পাতলা করা জরুরি কেন?",o:["প্রতিটি ‘বীজ’ বহু-ভ্রূণ গুচ্ছ, কয়েকটি চারা ওঠে","চারাগুলো একে অপরকে বিষ দেয়","মূল শুধু জোড়ায় হয়","পাতলা করা কখনো লাগে না"],why:"এক গুচ্ছ থেকে এক জায়গায় কয়েকটি চারা ওঠে; প্রতি জায়গায় একটি শক্ত গাছ রাখুন।"}},
{answer:3,en:{q:"Which variety topped the BAU Mymensingh 2025 trial, at about 24.35 t/ha?",o:["Boltardy","Heart Beet","BARI Beet-1","Red Baby"],why:"Red Baby, best with rice-straw mulch; Boltardy was lowest at about 16.30 t/ha. No BARI beetroot release was found."},bn:{q:"BAU ময়মনসিংহ ২০২৫ পরীক্ষায় প্রায় ২৪.৩৫ টন/হেক্টরে শীর্ষ জাত কোনটি?",o:["বোল্টার্ডি","হার্ট বিট","বারি বিট-১","রেড বেবি"],why:"রেড বেবি, ধানের খড়ের মালচে সেরা; বোল্টার্ডি সবচেয়ে কম, প্রায় ১৬.৩০ টন/হেক্টর। বারি বিটরুট জাত পাওয়া যায়নি।"}},
{answer:1,en:{q:"In the BAU INM trial, 50% RDF + cow dung 5 t/ha yielded…",o:["Half of the full dose","24.73 t/ha, statistically similar to full RDF 25.02 t/ha","Nothing","50 t/ha"],why:"24.73 vs 25.02 t/ha, with the best benefit-cost ratio, 7.57."},bn:{q:"BAU INM পরীক্ষায় ৫০% RDF + হেক্টরে ৫ টন গোবরে ফলন…",o:["পূর্ণ মাত্রার অর্ধেক","২৪.৭৩ টন/হেক্টর, পূর্ণ RDF ২৫.০২ টন/হেক্টরের পরিসংখ্যানগত সমান","কিছুই নয়","৫০ টন/হেক্টর"],why:"২৪.৭৩ বনাম ২৫.০২ টন/হেক্টর, সেরা লাভ-খরচ অনুপাত ৭.৫৭।"}},
{answer:2,en:{q:"Beetroot is typically harvested at what size and age?",o:["5-6 inches, 120 days","Any size, 20 days","1.5–3 inches across, 50–70 days after sowing","Only after flowering"],why:"1.5–3 inches across, typically 50–70 days; HSTU first harvest was 65.0 days with trichocompost vs 78.7 control."},bn:{q:"বিটরুট সাধারণত কোন আকার ও বয়সে তোলা হয়?",o:["৫-৬ ইঞ্চি, ১২০ দিন","যেকোনো আকার, ২০ দিন","১.৫–৩ ইঞ্চি চওড়া, বপনের ৫০–৭০ দিনে","শুধু ফুল ফোটার পর"],why:"১.৫–৩ ইঞ্চি চওড়া, সাধারণত ৫০–৭০ দিনে; HSTU-তে ট্রাইকোকম্পোস্টে প্রথম তোলা ৬৫.০ দিনে, নিয়ন্ত্রণে ৭৮.৭ দিনে।"}},
{answer:0,en:{q:"Red urine after eating beetroot (beeturia) is…",o:["Harmless betalain pigment passing through in some people","Always a kidney emergency","A sign the beetroot was poisonous","Caused by red radish"],why:"Betalain (betanin) pigment can pass through unchanged; it is a known harmless effect."},bn:{q:"বিটরুট খাওয়ার পর লাল প্রস্রাব (বিটুরিয়া) হলো…",o:["কারো কারো শরীরে ক্ষতিহীন বেটালেইন রঞ্জক বেরিয়ে যাওয়া","সবসময় কিডনির জরুরি অবস্থা","বিটরুট বিষাক্ত ছিল তার লক্ষণ","লাল মূলার কারণে হয়"],why:"বেটালেইন (বেটানিন) রঞ্জক অপরিবর্তিত বেরিয়ে যেতে পারে; এটি পরিচিত ক্ষতিহীন প্রভাব।"}},
{answer:3,en:{q:"Which of these is the same species as beetroot but NOT table beetroot?",o:["Lal shak","Red radish","Turnip (shalgam)","Sugar beet (and chard)"],why:"Sugar beet and chard are also Beta vulgaris — white industrial root and leaf beet, neither forms a red table root."},bn:{q:"কোনটি বিটরুটের একই প্রজাতি কিন্তু খাওয়ার বিটরুট নয়?",o:["লাল শাক","লাল মূলা","শালগম","সুগার বিট (ও চার্ড)"],why:"সুগার বিট ও চার্ডও Beta vulgaris — সাদা শিল্প-মূল ও পাতা বিট, কোনোটিতেই লাল খাওয়ার মূল হয় না।"}}
];
/* Conversions: 1 decimal = 40.4686 m2; 1 ha = 247.105 decimal. */
const DECIMAL_M2=40.4686,DECIMAL_PER_HA=247.105;
/* USDA FoodData Central, Beets, raw (FDC 169145), per 100 g. */
const NUTRIENTS=[
{key:"kcal",per100:43,unit:"kcal",en:"Energy",bn:"শক্তি"},
{key:"protein",per100:1.61,unit:"g",en:"Protein",bn:"প্রোটিন"},
{key:"fat",per100:0.17,unit:"g",en:"Fat",bn:"চর্বি"},
{key:"carbs",per100:9.56,unit:"g",en:"Carbohydrate",bn:"শর্করা"},
{key:"sugars",per100:6.76,unit:"g",en:"Sugars",bn:"চিনি"},
{key:"fibre",per100:2.8,unit:"g",en:"Fibre",bn:"আঁশ"},
{key:"calcium",per100:16,unit:"mg",en:"Calcium",bn:"ক্যালসিয়াম"},
{key:"iron",per100:0.8,unit:"mg",en:"Iron",bn:"আয়রন"},
{key:"magnesium",per100:23,unit:"mg",en:"Magnesium",bn:"ম্যাগনেসিয়াম"},
{key:"phosphorus",per100:40,unit:"mg",en:"Phosphorus",bn:"ফসফরাস"},
{key:"potassium",per100:325,unit:"mg",en:"Potassium",bn:"পটাশিয়াম"},
{key:"sodium",per100:78,unit:"mg",en:"Sodium",bn:"সোডিয়াম"},
{key:"folate",per100:109,unit:"µg DFE",en:"Folate",bn:"ফোলেট"},
{key:"manganese",per100:0.329,unit:"mg",en:"Manganese",bn:"ম্যাঙ্গানিজ"},
{key:"vitC",per100:4.9,unit:"mg",en:"Vitamin C",bn:"ভিটামিন C"},
{key:"vitK",per100:0.2,unit:"µg",en:"Vitamin K",bn:"ভিটামিন K"},
{key:"water",per100:87.58,unit:"g",en:"Water",bn:"পানি"}
];
function bnNum(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function round2(x){return Math.round(x*100)/100;}
function parseISO(s){
  if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;
  const[y,m,d]=s.split("-").map(Number);
  const dt=new Date(Date.UTC(y,m-1,d));
  if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d)return null;
  return dt;
}
function planner(decimal){
  if(!(decimal>0)||decimal>100000)return{error:"decimal"};
  const ha=decimal/DECIMAL_PER_HA;
  /* Seed band is a labelled estimate: 40-60 g/decimal, derived from
     ~10-15 kg/ha general guidance (10,000-15,000 g / 247.105 decimal). */
  return{
    decimal,ha:round2(ha*10000)/10000,m2:round2(decimal*DECIMAL_M2),
    seedLowG:round2(decimal*40),seedHighG:round2(decimal*60),
    cowDungKg:round2(decimal*5000/DECIMAL_PER_HA),
    trichoKg:round2(decimal*1250/DECIMAL_PER_HA),
    yieldBoltardyKg:Math.round(ha*16300),
    yieldRedBabyKg:Math.round(ha*24350),
    yieldRdfKg:Math.round(ha*25020),
    yieldHstuKg:Math.round(ha*28900)
  };
}
function sowingHelper(sowISO){
  const d=parseISO(sowISO);
  if(!d)return{error:"date"};
  const fmt=n=>new Date(d.getTime()+n*864e5).toISOString().slice(0,10);
  const month=d.getUTCMonth()+1;
  return{harvestWindow:[fmt(50),fmt(70)],inWindow:month===10||month===11};
}
function nutrition(grams){
  if(!(grams>0)||grams>5000)return{error:"grams"};
  const rows=NUTRIENTS.map(n=>({key:n.key,unit:n.unit,en:n.en,bn:n.bn,amount:round2(n.per100*grams/100)}));
  return{grams,rows};
}
function validateLog(e,todayISO){
  if(!e||typeof e!=="object"||Array.isArray(e))return{error:"entry"};
  const d=parseISO(e.date);
  if(!d)return{error:"date"};
  const today=todayISO?parseISO(todayISO):parseISO(new Date().toISOString().slice(0,10));
  if(today&&d>today)return{error:"future"};
  if(typeof e.kg!=="number"||!(e.kg>0)||e.kg>100000)return{error:"kg"};
  if(e.note!==undefined&&e.note!==null&&(typeof e.note!=="string"||e.note.length>120))return{error:"note"};
  return{ok:true};
}
function validateImport(arr,todayISO){
  if(!Array.isArray(arr))return{error:"array"};
  if(arr.length>1000)return{error:"size"};
  for(const e of arr){
    if(!e||typeof e!=="object"||Array.isArray(e))return{error:"entry"};
    if(Object.keys(e).some(k=>!["date","kg","note"].includes(k)))return{error:"keys"};
    const v=validateLog(e,todayISO);
    if(v.error)return v;
  }
  return{ok:true};
}
function logTotals(list){
  const kg=list.reduce((a,e)=>a+Number(e.kg||0),0);
  return{count:list.length,kg:round2(kg)};
}
const api={FACTS,TYPES,QUIZ,NUTRIENTS,DECIMAL_M2,DECIMAL_PER_HA,bnNum,parseISO,planner,sowingHelper,nutrition,validateLog,validateImport,logTotals};
if(typeof module!=="undefined")module.exports=api;
if(typeof window!=="undefined")window.BEETROOT=api;

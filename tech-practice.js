try{var t=localStorage.getItem("thanawi-theme");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light")}catch(e){}

/* تدريبات عملية لكل المواد — تجريبي فقط، كتابة وتنفيذ وتصحيح خطوة بخطوة، دون اختيار من متعدد. */
var SRC107={name:"مذكرة الامتحان النهائي لمقرر تقن107 (نموذج 1)",url:"https://drive.google.com/file/d/1A09NklJqVy2jOkGfe_YOjryMvR7SXZ3J/view?usp=drive_web"};
var SRC107S={name:"ملخص تقن 107",url:"https://drive.google.com/file/d/1ZNITPSREUgOTwB45nriEkCanv_fTnwpk/view?usp=drive_web"};
var SRC108A={name:"تقن108 — 1-الجملة الشرطية البسيطة",url:"https://drive.google.com/file/d/1f1pc8zMGXul24oqFPPethF5JmlRgVdoj/view?usp=drive_web"};
var SRC108B={name:"تقن108 — 2-الجملة الشرطية المركبة",url:"https://drive.google.com/file/d/1YewmofhyIlxxBfSUvcKsFedCv53Pgfq6/view?usp=drive_web"};
var SRC108C={name:"تقن108 — 3-الجملة الشرطية متعددة الشروط",url:"https://drive.google.com/file/d/1S8L8GI1my92dylLmLWEDiaCNy1UTShi1/view?usp=drive_web"};
var SRC108D={name:"تقن108 — 4-مكتبات البايثون",url:"https://drive.google.com/file/d/1QljjywRjlBZNwZAUh_o5ul1CYSwRTcNT/view?usp=drive_web"};

function exact(subject,title,prompt,accept,why,source,code,qtype){var step={kind:"exact",prompt:prompt,accept:accept,why:why,code:code||""};if(qtype)step.qtype=qtype;return{subject:subject,title:title,source:source,steps:[step]}}
var EXACT=[
 exact("تقن107","نفّذ واحسب الناتج","تتبّع الكود بنفسك واكتب الناتج النهائي فقط.",["0.5"],"11//2 تساوي 5 و11/2 تساوي 5.5، الفرق -0.5 وقيمته المطلقة 0.5.",SRC107,"c = 11//2 - 11/2\nprint(abs(c))"),
 exact("تقن107","نفّذ واحسب الناتج","تتبّع الكود بنفسك واكتب الناتج النهائي فقط.",["20"],"round(10.1) تساوي 10، زائد 10 تساوي 20.",SRC107,"c = round(10.1) + 10\nprint(c)"),
 exact("تقن107","نفّذ عملية القائمة","اكتب القيمة التي يطبعها البرنامج.",["9.9"],"pop() بدون رقم تحذف آخر عنصر وترجّعه، وآخر عنصر 9.9.",SRC107,"x = [6.6, 7.7, 8.8, 9.9]\ny = x.pop()\nprint(y)"),
 exact("تقن107","عدّل القائمة واكتبها","اكتب القائمة النهائية كاملة كما يطبعها البرنامج.",["[2, 4, 6, 8, 10]","[2,4,6,8,10]"],"الفهرس -3 هو العنصر الثالث من النهاية وقيمته 5، فتصير 6.",SRC107,"y = [2, 4, 5, 8, 10]\ny[-3] = 6\nprint(y)"),
 exact("تقن107","نفّذ الشرط","اكتب الناتج الذي يطبع فعليًا.",["12"],"الشرط x>11 غير متحقق، فيتنفذ else ويطبع 12.",SRC107,"x = 10\nif x > 11:\n    print(x*2)\nelse:\n    print(x+2)"),
 exact("تقن107","احسب باقي القسمة","اكتب الناتج النهائي.",["4"],"باقي قسمة 11 على 3 هو 2، زائد 2 يساوي 4.",SRC107,"A = 11 % 3\nprint(A + 2)"),
 {subject:"تقن107",title:"تتبّع الحلقة خطوة بخطوة",source:SRC107,steps:[
  {kind:"exact",prompt:"الخطوة 1: كم عنصرًا صار في mylst بعد الحلقة؟ اكتب العدد.",accept:["10"],why:"range(10) يعطي 10 قيم من 0 إلى 9، وكلها تنضاف.",code:"mylst = []\nfor x in range(10):\n    mylst.append(x)\nw = len(mylst)\nif w > 10:\n    z = True"},
  {kind:"exact",prompt:"الخطوة 2: اكتب قيمة w بعد التنفيذ.",accept:["10"],why:"w هي طول القائمة len(mylst) وتساوي 10."},
  {kind:"exact",prompt:"الخطوة 3: هل يتنفذ سطر z = True؟ اكتب نعم أو لا.",accept:["لا","no"],why:"الشرط w>10 غير متحقق لأن w تساوي 10، فلا يتنفذ."}]},
 exact("تقن107","أكمل الكود بنفسك","البرنامج يتحقق هل العنصر الثاني من القائمة عدد موجب. اكتب ما يوضع مكان الفراغ لحفظ العنصر الثاني في element.",["mylist[1]"],"العنصر الثاني فهرسه 1، فيُكتب mylist[1].",SRC107,"mylist = [1, 3, 4, 5, 6]\nelement = ______"),
 exact("تقن107","حدّد نوع المتغير","اكتب نوع المتغير txt كما في بايثون.",["str","string","نص"],"النص بين علامتي تنصيص نوعه str.",SRC107,"txt = 'This is a training for the finals'"),
 exact("تقن107","اكتشف الخطأ واكتبه","اكتب سبب الخطأ في الكود بجملة قصيرة.",["قسمة نص على عدد","z نص ولا يقسم على عدد","لا يمكن قسمة نص على عدد","typeerror"],"z نص لأنه بين علامتي تنصيص، ولا يُقسم النص على عدد.",SRC107,"z = \"200\"\nprint(z/3)"),
 exact("تقن107","صحّح الكود","اكتب سطر الحلقة الصحيح كاملًا.",["for a in range(10):"],"الصح for بحروف صغيرة وrange، وبايثون حساسة لحالة الأحرف.",SRC107,"For a in rang(10):\n    print(a)"),
 exact("تقن107","اكتشف الخطأ واكتبه","اكتب سبب الخطأ في الكود بجملة قصيرة.",["القسمة على صفر","قسمة على صفر","zerodivisionerror"],"s تساوي صفرًا، والقسمة على صفر خطأ.",SRC107,"i = 1\ns = 0\nprint(i/s)"),
 exact("تقن108","أكمل الشرط بنفسك","برنامج رخصة السياقة: إذا كان العمر أقل من 18 يعرض «الطلب مرفوض». اكتب الشرط الناقص.",["age<18","age < 18"],"الشرط في مثال الدرس: age<18.",SRC108A,"age = int(input(\"age: \"))\nif ______:\n    print(\"الطلب مرفوض\")"),
 exact("تقن108","نفّذ الجملة المركبة","اكتب متى تتنفذ تعليمات else في الجملة الشرطية المركبة.",["إذا لم يتحقق الشرط","عند عدم تحقق الشرط","اذا لم يتحقق الشرط"],"else تحدد تعليمات تُنفذ عندما لا يتحقق الشرط.",SRC108B),
 {subject:"تقن108",title:"تتبّع الشروط خطوة بخطوة",source:SRC108C,steps:[
  {kind:"exact",prompt:"الخطوة 1: هل يتحقق الشرط الأول angle>90؟ اكتب نعم أو لا.",accept:["لا","no"],why:"90 ليست أكبر من 90.",code:"angle = 90\nif angle > 90:\n    print(\"منفرجة\")\nelif angle < 90:\n    print(\"حادة\")\nelse:\n    print(\"قائمة\")"},
  {kind:"exact",prompt:"الخطوة 2: هل يتحقق elif angle<90؟ اكتب نعم أو لا.",accept:["لا","no"],why:"90 ليست أصغر من 90."},
  {kind:"exact",prompt:"الخطوة 3: اكتب ما يطبعه البرنامج.",accept:["قائمة"],why:"لا شرط تحقق، فيتنفذ else ويطبع قائمة."}]},
 exact("تقن108","أكمل شرط الغياب","برنامج أيام الغياب absence: اكتب أول شرط كما في نشاط الدرس لغياب 10 أو أكثر.",["absence>=10","absence >= 10"],"في نشاط الدرس: if absence >= 10 ثم elif absence >= 5 ثم elif absence < 5.",SRC108C,"absence = int(input(\"ادخال عدد أيام الغياب للطالب\"))\nif ______:"),
 exact("تقن108","نفّذ مكتبة random","اكتب نوع القيم التي يمكن أن ترجعها randint(10, 20) ومداها.",["عدد صحيح من 10 إلى 20","عدد صحيح من 10 الى 20","integer from 10 to 20","10 إلى 20"],"randint(10,20) ترجّع عددًا صحيحًا عشوائيًا من 10 إلى 20 شاملًا الطرفين.",SRC108D,"import random\nx = random.randint(10, 20)"),
 exact("تقن108","تتبّع randrange","اكتب أول ثلاث قيم ممكنة بالترتيب.",["5, 7, 9","5,7,9","5 7 9"],"البداية 5 والخطوة 2، فالقيم الممكنة فردية: 5،7،9... إلى قبل 30.",SRC108D,"import random\nx = random.randrange(5, 30, 2)"),
 exact("تقن108","أكمل استدعاء التاريخ","للتعامل مع التاريخ في بايثون، اكتب ما يوضع مكان الفراغ.",["date"],"في الدرس: from datetime import date للتاريخ، وfrom datetime import datetime للتاريخ والوقت.",SRC108D,"from datetime import ______")
];
var KB_EXACT=[{"subject": "ادر111", "prompt": "يحتاج المدير إلى الفواتير وكشوف الرواتب والتقارير مُقدَّمة بالشكل الذي يخدم هدفه بأفضل صورة. اكتب اسم وظيفة المكتب المناسبة.", "accept": ["Arranging Information", "ترتيب المعلومات", "تنظيم المعلومات"], "why": "لأن ترتيب أو تنظيم المعلومات هو تزويد الإدارة بالمعلومات بالشكل الذي يخدم هدفها، ومن أمثلته الفواتير وكشوف الرواتب والتقارير.", "source": {"name": "Chapter 1 summary.pdf", "url": "https://thanawi-bh.web.app/group-files/adr111-chapter1-summary.pdf"}}, {"subject": "ادر111", "prompt": "يؤدي المرؤوسون مهام معقدة. اكتب بالإنجليزية، في كلمة واحدة، وصف نطاق الإشراف المناسب.", "accept": ["narrow"], "why": "لأن نطاق الإشراف يكون ضيقًا عندما يؤدي المرؤوسون مهام معقدة.", "source": {"name": "Chapter 1 summary.pdf", "url": "https://thanawi-bh.web.app/group-files/adr111-chapter1-summary.pdf"}}, {"subject": "ادر111", "prompt": "قسم يبحث عن الموظفين ويوظّفهم ويدرّبهم ويحفظ سجلاتهم الوظيفية. اكتب اسم هذا القسم.", "accept": ["Personnel/HR Department", "Personnel Department", "HR Department", "قسم الموارد البشرية"], "why": "لأن البحث عن الموظفين وتوظيفهم وتدريبهم وحفظ سجلاتهم من وظائف قسم الموارد البشرية.", "source": {"name": "Chapter 1 summary.pdf", "url": "https://thanawi-bh.web.app/group-files/adr111-chapter1-summary.pdf"}}, {"subject": "ادر111", "prompt": "في عملية التخطيط، ما الخطوة التي تأتي مباشرة بعد تحديد الأهداف؟ اكتب اسمها بالإنجليزية.", "accept": ["Developing premises"], "why": "لأن ترتيب خطوات التخطيط يبدأ بتحديد الأهداف، ثم تطوير الفرضيات بوضع افتراضات عن المستقبل.", "source": {"name": "Chapter 2 summary.pdf", "url": "https://thanawi-bh.web.app/group-files/adr111-chapter2-summary.pdf"}}, {"subject": "ادر111", "prompt": "قائد يشاور الموظفين ويشركهم في حل المشكلات واتخاذ القرار، والتواصل معه ثنائي الاتجاه. اكتب اسم أسلوب القيادة.", "accept": ["Democratic", "Democratic leader", "القيادة الديمقراطية", "قائد ديمقراطي"], "why": "لأن القائد الديمقراطي يشاور الموظفين ويشركهم في حل المشكلات واتخاذ القرار، ويكون التواصل ثنائي الاتجاه.", "source": {"name": "Chapter 2 summary.pdf", "url": "https://thanawi-bh.web.app/group-files/adr111-chapter2-summary.pdf"}}, {"subject": "ادر111", "prompt": "هدف الإنتاج الأسبوعي 1,000 وحدة، والإنتاج الفعلي 850 وحدة. احسب مقدار الانحراف واكتبه مع الوحدة.", "accept": ["150 units", "150 unit", "150 وحدة", "150"], "why": "لأن الانحراف هو الفرق بين المعيار والإنتاج الفعلي: 1,000 ناقص 850 يساوي 150 وحدة.", "source": {"name": "Chapter 2 summary.pdf", "url": "https://thanawi-bh.web.app/group-files/adr111-chapter2-summary.pdf"}}, {"subject": "انج101", "prompt": "أكمل بالصيغة الصحيحة من الفعل بين القوسين: Do you want ___ a new game? (play)", "accept": ["to play"], "why": "لأن الفعل want يتبعه المصدر بصيغة to + base verb.", "source": {"name": "english 101 final.pdf", "url": "https://thanawi-bh.web.app/group-files/eng101-final-revision.pdf"}}, {"subject": "انج101", "prompt": "أكمل بالصيغة الصحيحة من الفعل بين القوسين: If she ___ us, she will get experience. (teach)", "accept": ["teaches"], "why": "لأن جملة الشرط في المضارع البسيط، ومع she يُضاف es إلى الفعل المنتهي بـ ch.", "source": {"name": "english 101 final.pdf", "url": "https://thanawi-bh.web.app/group-files/eng101-final-revision.pdf"}}, {"subject": "انج101", "prompt": "أكمل بالصيغة الصحيحة من الفعل بين القوسين: While I ___ to work, I got a flat tyre. (drive)", "accept": ["was driving"], "why": "لأن الحدث المستمر في الماضي بعد While يُعبَّر عنه بالماضي المستمر was/were + verb-ing، بينما got حدث ماضٍ بسيط قاطعه.", "source": {"name": "english 101 final.pdf", "url": "https://thanawi-bh.web.app/group-files/eng101-final-revision.pdf"}}, {"subject": "انج101", "prompt": "أكمل الجملة بكلمة وصل مناسبة: That is the book ___ I need for school.", "accept": ["that", "which"], "why": "لأن الكلام عن غير العاقل book، وجملة الصفة لغير العاقل تبدأ بـ that أو which.", "source": {"name": "english 101 final.pdf", "url": "https://thanawi-bh.web.app/group-files/eng101-final-revision.pdf"}}, {"subject": "انج101", "prompt": "أكمل الجملة بكلمة الربط المناسبة لبيان السبب: She passed the exam ___ she studied hard.", "accept": ["because"], "why": "لأن الجزء الثاني يوضح سبب النجاح، وكلمة الربط المستعملة للتعليل وبيان السبب هي because.", "source": {"name": "english 101 final.pdf", "url": "https://thanawi-bh.web.app/group-files/eng101-final-revision.pdf"}}, {"subject": "انج101", "prompt": "أكمل بالمضارع التام: Sales ___ in the last few years. (increase)", "accept": ["have increased"], "why": "لأن المضارع التام يتكون من has/have + past participle، ومع Sales نستعمل have، وتصريف increase هو increased.", "source": {"name": "english 101 final.pdf", "url": "https://thanawi-bh.web.app/group-files/eng101-final-revision.pdf"}}, {"subject": "انج217", "prompt": "اكتب بالإنجليزية مكان Central Park كما ورد في النص.", "accept": ["In Manhattan, New York", "Manhattan, New York", "In Manhattan", "Manhattan", "In New York", "New York"], "why": "لأن النص يذكر أن Central Park يقع في Manhattan في New York.", "source": {"name": "Eng.217.pdf", "url": "https://thanawi-bh.web.app/group-files/eng217-booklet.pdf"}}, {"subject": "انج217", "prompt": "لماذا لم يرغب الناس في الذهاب إلى Central Park في السبعينيات؟ اكتب السبب بالإنجليزية.", "accept": ["The park became dirty and dangerous", "It became dirty and dangerous", "dirty and dangerous", "Because the park became dirty and dangerous"], "why": "لأن النص يذكر أن الحديقة أصبحت قذرة وخطرة في السبعينيات، فلم يرغب الناس في الذهاب إليها.", "source": {"name": "Eng.217.pdf", "url": "https://thanawi-bh.web.app/group-files/eng217-booklet.pdf"}}, {"subject": "انج217", "prompt": "اكتب مضاد كلمة expensive بالإنجليزية.", "accept": ["cheap"], "why": "لأن جدول المضادات في النص يقابل expensive بـ cheap.", "source": {"name": "Eng.217.pdf", "url": "https://thanawi-bh.web.app/group-files/eng217-booklet.pdf"}}, {"subject": "انج217", "prompt": "لماذا لم يستطع Anansi رفض مشاركة طعامه مع السلحفاة؟ اكتب السبب بالإنجليزية.", "accept": ["It was a custom to share food with visitors", "It was the custom to share food with visitors", "A meal must be shared with guests at meal time", "Food had to be shared with visitors during lunch or dinner"], "why": "لأن العادة في بلده كانت مشاركة الطعام مع الزوار الذين يأتون في وقت الغداء أو العشاء.", "source": {"name": "Eng.217.pdf", "url": "https://thanawi-bh.web.app/group-files/eng217-booklet.pdf"}}, {"subject": "انج217", "prompt": "اكتب معنى كلمة humiliated بالإنجليزية كما ورد في النص.", "accept": ["feeling embarrassed and ashamed", "embarrassed and ashamed"], "why": "لأن النص يعرّف humiliated بأنها الشعور بالإحراج والخجل.", "source": {"name": "Eng.217.pdf", "url": "https://thanawi-bh.web.app/group-files/eng217-booklet.pdf"}}, {"subject": "انج217", "prompt": "أكمل من النص: The illness had left Helen both ___ and ___.", "accept": ["blind and deaf", "deaf and blind"], "why": "لأن النص يذكر أن المرض ترك Helen Keller عمياء وصمّاء.", "source": {"name": "Eng.217.pdf", "url": "https://thanawi-bh.web.app/group-files/eng217-booklet.pdf"}}, {"subject": "انج218", "prompt": "أكمل الجملة من فقرة وصف المكان بكلمة واحدة: The City Centre is a big mall in _____.", "accept": ["Manama"], "why": "النموذج يصف City Centre بأنه مول كبير في المنامة.", "source": {"name": "Eng_218 للنهائي.pdf", "url": "https://thanawi-bh.web.app/group-files/eng218-final.pdf"}}, {"subject": "انج218", "prompt": "أكمل الجملة من فقرة وصف المكان: The indoor water park is the biggest in _____.", "accept": ["the Middle East", "Middle East"], "why": "النموذج يقول إن الحديقة المائية الداخلية هي الأكبر في الشرق الأوسط.", "source": {"name": "Eng_218 للنهائي.pdf", "url": "https://thanawi-bh.web.app/group-files/eng218-final.pdf"}}, {"subject": "انج218", "prompt": "أكمل الجملة من فقرة وصف الشخص بكلمة واحدة: Ahmed joined a _____ that cares about the poor people.", "accept": ["charity"], "why": "النموذج يذكر أن أحمد انضم إلى جمعية خيرية تعتني بالفقراء.", "source": {"name": "Eng_218 للنهائي.pdf", "url": "https://thanawi-bh.web.app/group-files/eng218-final.pdf"}}, {"subject": "انج218", "prompt": "أكمل خطوة الاستعداد للامتحان بكلمة واحدة: First of all, check the _____ for the exam.", "accept": ["requirements"], "why": "أول خطوة في النموذج هي التحقق من متطلبات الامتحان.", "source": {"name": "Eng_218 للنهائي.pdf", "url": "https://thanawi-bh.web.app/group-files/eng218-final.pdf"}}, {"subject": "انج218", "prompt": "أكمل خطوة تطوير اللغة الإنجليزية بكلمة واحدة: Prepare your own _____ of words.", "accept": ["dictionary"], "why": "النموذج ينصح بإعداد قاموس خاص بالكلمات الجديدة ومراجعته أسبوعيًا.", "source": {"name": "Eng_218 للنهائي.pdf", "url": "https://thanawi-bh.web.app/group-files/eng218-final.pdf"}}, {"subject": "انج218", "prompt": "أكمل جملة الرأي بكلمة واحدة: I think the positives _____ the negatives.", "accept": ["outweigh"], "why": "هذه هي خلاصة الرأي الواردة في نماذج فقرات الرأي بالمصدر.", "source": {"name": "Eng_218 للنهائي.pdf", "url": "https://thanawi-bh.web.app/group-files/eng218-final.pdf"}}, {"subject": "ريض362", "prompt": "في جدول، 40 طالبًا جيدون ويستخدمون حاسوبًا من أصل 50 طالبًا يستخدمون حاسوبًا. اكتب احتمال أن يكون الطالب جيدًا علمًا بأنه يستخدم حاسوبًا.", "accept": ["0.8", "80%", "4/5", "40/50"], "why": "في الاحتمال المشروط نقسم العدد المشترك على مجموع شرط الحاسوب: 40÷50=0.8.", "source": {"name": "ملخص مراجعة الامتحان النهائي - ريض362.pdf", "url": "https://thanawi-bh.web.app/group-files/math362-final-summary.pdf"}}, {"subject": "ريض362", "prompt": "توزيع احتمالي قيم احتمالاته: a، 0.15، 0.35، 0.25، 0.2. اكتب قيمة a.", "accept": ["0.05", ".05", "5%"], "why": "مجموع احتمالات التوزيع يساوي 1، إذن a=1-(0.15+0.35+0.25+0.2)=0.05.", "source": {"name": "ملخص مراجعة الامتحان النهائي - ريض362.pdf", "url": "https://thanawi-bh.web.app/group-files/math362-final-summary.pdf"}}, {"subject": "ريض362", "prompt": "مجسم بأربعة أوجه مرقمة 1، 2، 3، 4 واحتمال كل وجه 1/4. اكتب القيمة المتوقعة عند إلقائه مرة واحدة.", "accept": ["2.5", "5/2", "2.50"], "why": "القيمة المتوقعة مجموع كل قيمة في احتمالها: (1+2+3+4)÷4=2.5.", "source": {"name": "ملخص مراجعة الامتحان النهائي - ريض362.pdf", "url": "https://thanawi-bh.web.app/group-files/math362-final-summary.pdf"}}, {"subject": "ريض362", "prompt": "اكتب صيغة الحد النوني للمتتابعة الحسابية: 9، 2، -5، -12، ...", "accept": ["an = 16 - 7n", "an=16-7n", "16 - 7n", "16-7n", "an = -7n + 16", "an=-7n+16", "-7n + 16", "-7n+16", "a_n = 16 - 7n", "a_n=16-7n"], "why": "الأساس d=2-9=-7، وبالتعويض في an=a1+(n-1)d نحصل على an=16-7n.", "source": {"name": "ملخص مراجعة الامتحان النهائي - ريض362.pdf", "url": "https://thanawi-bh.web.app/group-files/math362-final-summary.pdf"}}, {"subject": "ريض362", "prompt": "اكتب الوسطين الهندسيين بين العددين 3 و24 بالترتيب.", "accept": ["6, 12", "6,12", "6 و12", "6 و 12", "(6, 12)", "6 ، 12"], "why": "عدد الحدود 4 والأساس r يحقق r³=24÷3=8، إذن r=2 والوسطان 6 ثم 12.", "source": {"name": "ملخص مراجعة الامتحان النهائي - ريض362.pdf", "url": "https://thanawi-bh.web.app/group-files/math362-final-summary.pdf"}}, {"subject": "ريض362", "prompt": "صنّف المتتابعة 1، 3، 9، ... بكتابة نوعها فقط.", "accept": ["هندسية", "متتابعة هندسية"], "why": "النسبة بين كل حدين متتاليين ثابتة وتساوي 3.", "source": {"name": "ملخص مراجعة الامتحان النهائي - ريض362.pdf", "url": "https://thanawi-bh.web.app/group-files/math362-final-summary.pdf"}}, {"subject": "ريض365", "prompt": "اكتب طول المتجه AB الذي نقطة بدايته A(-2,-7) ونقطة نهايته B(6,1).", "accept": ["8√2", "8 sqrt(2)", "√128", "11.31", "11.3"], "why": "الصورة الإحداثية هي ⟨8,8⟩، والطول √(8²+8²)=√128=8√2.", "source": {"name": "-365-2025_compress.pdf", "url": "https://thanawi-bh.web.app/group-files/math365-2025.pdf"}}, {"subject": "ريض365", "prompt": "إذا كان u=⟨9,-3⟩ وv=⟨1,3⟩، فاكتب ناتج الضرب الداخلي u·v ثم صنّف المتجهين من حيث التعامد.", "accept": ["0، متعامدان", "0 متعامدان", "0، المتجهان متعامدان", "0 - متعامدان"], "why": "u·v=9(1)+(-3)(3)=0، والضرب الداخلي الصفري يعني أن المتجهين متعامدان.", "source": {"name": "-365-2025_compress.pdf", "url": "https://thanawi-bh.web.app/group-files/math365-2025.pdf"}}, {"subject": "ريض365", "prompt": "اكتب متجه الوحدة الذي له اتجاه المتجه w=⟨6,-8⟩ نفسه.", "accept": ["⟨3/5,-4/5⟩", "<3/5,-4/5>", "(3/5,-4/5)", "⟨0.6,-0.8⟩", "<0.6,-0.8>", "(0.6,-0.8)"], "why": "طول w يساوي 10، ومتجه الوحدة هو w مقسومًا على طوله: ⟨6/10,-8/10⟩.", "source": {"name": "بوربوينت ريض365 كاملًا.pdf", "url": "https://thanawi-bh.web.app/group-files/math365-powerpoint.pdf"}}, {"subject": "ريض365", "prompt": "إحداثيات موقعي قاربين بالمستوى القطبي هي (3,165°) و(8,150°)، حيث r بالأميال. اكتب المسافة بين القاربين مقربة إلى أقرب جزء من مئة.", "accept": ["5.16", "5.16 ميل", "5.16 أميال", "5.16 mi"], "why": "بقانون المسافة بين نقطتين قطبيتين: √(3²+8²-2(3)(8)cos15°)≈5.16.", "source": {"name": "-365-2025_compress.pdf", "url": "https://thanawi-bh.web.app/group-files/math365-2025.pdf"}}, {"subject": "ريض365", "prompt": "اكتب العدد المركب z=2+2√3i بالصورة القطبية.", "accept": ["4(cos60°+i sin60°)", "4(cos 60° + i sin 60°)", "4(cos60+i sin60)", "4 cis60°", "4cis60°", "4(cos(π/3)+i sin(π/3))"], "why": "المقياس √(2²+(2√3)²)=4، والسعة 60° لأن العدد في الربع الأول ونسبة الجزء التخيلي إلى الحقيقي √3.", "source": {"name": "بوربوينت ريض365 كاملًا.pdf", "url": "https://thanawi-bh.web.app/group-files/math365-powerpoint.pdf"}}, {"subject": "ريض365", "prompt": "اكتب سعة العدد المركب z=-6+8i بالراديان مقربة إلى أقرب جزء من مئة.", "accept": ["2.21", "2.21 rad", "2.21 راديان"], "why": "العدد في الربع الثاني، وسعته تساوي تقريبًا 2.21 راديان، ومقياسه 10.", "source": {"name": "بوربوينت ريض365 كاملًا.pdf", "url": "https://thanawi-bh.web.app/group-files/math365-powerpoint.pdf"}}];
KB_EXACT.forEach(function(x){EXACT.push(exact(x.subject,"تدريب كتابي من المصدر",x.prompt,x.accept,x.why,x.source,x.code||""))});
/* أسئلة معادلات من مصادرها نفسها بأرقام متغيرة: نفس فكرة سؤال المصدر وطريقته، والأرقام والجواب وطريقة الحل محسوبة هنا. */
var SRC362={name:"ملخص مراجعة الامتحان النهائي - ريض362.pdf",url:"https://thanawi-bh.web.app/group-files/math362-final-summary.pdf"};
var SRC365={name:"-365-2025_compress.pdf",url:"https://thanawi-bh.web.app/group-files/math365-2025.pdf"};
var SRC365P={name:"بوربوينت ريض365 كاملًا.pdf",url:"https://thanawi-bh.web.app/group-files/math365-powerpoint.pdf"};
var SRC111={name:"Chapter 2 summary.pdf",url:"https://thanawi-bh.web.app/group-files/adr111-chapter2-summary.pdf"};
function fmtNum(n){return String(Math.round(n*10000)/10000)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
(function(){
 var T="نفس سؤال المصدر بأرقام متغيرة";
 /* ريض362: احتمال مشروط */
 [[36,48],[27,45],[42,60],[18,24],[33,55]].forEach(function(p){
  var a=p[0],b=p[1],g=gcd(a,b),v=a/b;
  EXACT.push(exact("ريض362",T,"في جدول، "+a+" طالبًا جيدون ويستخدمون حاسوبًا من أصل "+b+" طالبًا يستخدمون حاسوبًا. اكتب احتمال أن يكون الطالب جيدًا علمًا بأنه يستخدم حاسوبًا.",[fmtNum(v),Math.round(v*100)+"%",(a/g)+"/"+(b/g),a+"/"+b],"طريقة الحل: في الاحتمال المشروط نقسم العدد المشترك على مجموع شرط الحاسوب: "+a+"÷"+b+"="+fmtNum(v)+".",SRC362,"","solve"));
 });
 /* ريض362: قيمة ناقصة في توزيع احتمالي */
 [[0.2,0.3,0.25,0.15],[0.1,0.4,0.2,0.2],[0.35,0.15,0.3,0.1],[0.25,0.25,0.2,0.2],[0.05,0.45,0.3,0.1]].forEach(function(p){
  var sum=p.reduce(function(x,y){return x+y},0),a=Math.round((1-sum)*100)/100;
  EXACT.push(exact("ريض362",T,"توزيع احتمالي قيم احتمالاته: a، "+p.join("، ")+". اكتب قيمة a.",[fmtNum(a),Math.round(a*100)+"%"],"طريقة الحل: مجموع احتمالات التوزيع يساوي 1، إذن a=1-("+p.join("+")+")=1-"+fmtNum(sum)+"="+fmtNum(a)+".",SRC362,"","solve"));
 });
 /* ريض362: قيمة متوقعة لمجسم */
 [[2,4,6,8],[1,3,5,7],[5,10,15,20],[0,2,4,6],[3,6,9,12]].forEach(function(f){
  var sum=f.reduce(function(x,y){return x+y},0),v=sum/4;
  EXACT.push(exact("ريض362",T,"مجسم بأربعة أوجه مرقمة "+f.join("، ")+" واحتمال كل وجه 1/4. اكتب القيمة المتوقعة عند إلقائه مرة واحدة.",[fmtNum(v)],"طريقة الحل: القيمة المتوقعة مجموع كل قيمة في احتمالها: ("+f.join("+")+")÷4="+sum+"÷4="+fmtNum(v)+".",SRC362,"","solve"));
 });
 /* ريض362: صيغة الحد النوني لمتتابعة حسابية */
 [[5,3],[12,-4],[-2,5],[20,-6],[7,-3]].forEach(function(p){
  var a1=p[0],d=p[1],c=a1-d,terms=[a1,a1+d,a1+2*d,a1+3*d];
  var formula=(d<0?fmtNum(c)+" - "+Math.abs(d)+"n":fmtNum(d)+"n + "+fmtNum(c));
  var alt=(d<0?"-"+Math.abs(d)+"n + "+fmtNum(c):fmtNum(c)+" + "+fmtNum(d)+"n");
  EXACT.push(exact("ريض362",T,"اكتب صيغة الحد النوني للمتتابعة الحسابية: "+terms.join("، ")+"، ...",["an = "+formula,"an="+formula.replace(/\s+/g,""),formula,formula.replace(/\s+/g,""),"an = "+alt,alt],"طريقة الحل: الأساس d="+terms[1]+"-"+terms[0]+"="+d+"، وبالتعويض في an=a1+(n-1)d نحصل على an="+formula+".",SRC362,"","solve"));
 });
 /* ريض362: الوسطان الهندسيان */
 [[2,54,3],[5,135,3],[1,64,4],[4,32,2],[2,16,2]].forEach(function(p){
  var a=p[0],r=p[2],b=a*r*r*r,m1=a*r,m2=a*r*r;
  EXACT.push(exact("ريض362",T,"اكتب الوسطين الهندسيين بين العددين "+a+" و"+b+" بالترتيب.",[m1+", "+m2,m1+","+m2,m1+" و"+m2,m1+" و "+m2,"("+m1+", "+m2+")"],"طريقة الحل: عدد الحدود 4 والأساس r يحقق r³="+b+"÷"+a+"="+(b/a)+"، إذن r="+r+" والوسطان "+m1+" ثم "+m2+".",SRC362,"","solve"));
 });
 /* ريض365: طول متجه */
 [[[0,0],[3,4]],[[1,2],[7,10]],[[-3,-4],[2,8]],[[2,-1],[10,5]],[[-5,3],[4,15]]].forEach(function(p){
  var dx=p[1][0]-p[0][0],dy=p[1][1]-p[0][1],len=Math.sqrt(dx*dx+dy*dy);
  EXACT.push(exact("ريض365",T,"اكتب طول المتجه AB الذي نقطة بدايته A("+p[0][0]+","+p[0][1]+") ونقطة نهايته B("+p[1][0]+","+p[1][1]+").",[fmtNum(len)],"طريقة الحل: الصورة الإحداثية هي ⟨"+dx+","+dy+"⟩، والطول √("+dx+"²+"+dy+"²)=√"+(dx*dx+dy*dy)+"="+fmtNum(len)+".",SRC365,"","solve"));
 });
 /* ريض365: ضرب داخلي */
 [[[2,3],[4,-1]],[[5,-2],[1,4]],[[-3,6],[2,1]],[[7,1],[2,-3]],[[4,4],[1,-2]]].forEach(function(p){
  var v=p[0][0]*p[1][0]+p[0][1]*p[1][1];
  EXACT.push(exact("ريض365",T,"إذا كان u=⟨"+p[0][0]+","+p[0][1]+"⟩ وv=⟨"+p[1][0]+","+p[1][1]+"⟩، فاكتب ناتج الضرب الداخلي u·v.",[String(v)],"طريقة الحل: u·v="+p[0][0]+"("+p[1][0]+")+"+p[0][1]+"("+p[1][1]+")="+v+".",SRC365,"","solve"));
 });
 /* ريض365: متجه وحدة */
 [[3,4],[-5,12],[8,6],[-9,12],[7,24]].forEach(function(p){
  var len=Math.sqrt(p[0]*p[0]+p[1]*p[1]),gx=gcd(p[0],len),gy=gcd(p[1],len);
  var fx=(p[0]/gx)+"/"+(len/gx),fy=(p[1]/gy)+"/"+(len/gy);
  EXACT.push(exact("ريض365",T,"اكتب متجه الوحدة الذي له اتجاه المتجه w=⟨"+p[0]+","+p[1]+"⟩ نفسه.",["⟨"+fx+","+fy+"⟩","<"+fx+","+fy+">","("+fx+","+fy+")","⟨"+fmtNum(p[0]/len)+","+fmtNum(p[1]/len)+"⟩"],"طريقة الحل: طول w يساوي √("+p[0]+"²+"+p[1]+"²)="+len+"، ومتجه الوحدة هو w مقسومًا على طوله: ⟨"+p[0]+"/"+len+","+p[1]+"/"+len+"⟩.",SRC365P,"","solve"));
 });
 /* ادر111: انحراف الإنتاج */
 [[1200,950],[800,640],[1500,1325],[600,510],[2000,1750]].forEach(function(p){
  EXACT.push(exact("ادر111",T,"هدف الإنتاج الأسبوعي "+p[0].toLocaleString("en-US")+" وحدة، والإنتاج الفعلي "+p[1].toLocaleString("en-US")+" وحدة. احسب مقدار الانحراف واكتبه مع الوحدة.",[(p[0]-p[1])+" units",(p[0]-p[1])+" وحدة",String(p[0]-p[1])],"طريقة الحل: الانحراف هو الفرق بين المعيار والإنتاج الفعلي: "+p[0]+" ناقص "+p[1]+" يساوي "+(p[0]-p[1])+" وحدة.",SRC111,"","solve"));
 });
 /* تقن107: كود بأرقام متغيرة */
 [[13,2],[17,3],[25,4],[10,3],[19,5]].forEach(function(p){
  var v=Math.abs(Math.floor(p[0]/p[1])-p[0]/p[1]);
  EXACT.push(exact("تقن107",T,"تتبّع الكود بنفسك واكتب الناتج النهائي فقط.",[fmtNum(v)],"طريقة الحل: "+p[0]+"//"+p[1]+" تساوي "+Math.floor(p[0]/p[1])+" و"+p[0]+"/"+p[1]+" تساوي "+fmtNum(p[0]/p[1])+"، الفرق "+fmtNum(Math.floor(p[0]/p[1])-p[0]/p[1])+" وقيمته المطلقة "+fmtNum(v)+".",SRC107,"c = "+p[0]+"//"+p[1]+" - "+p[0]+"/"+p[1]+"\nprint(abs(c))","solve"));
 });
 [[7.4,5],[12.6,8],[3.2,15],[20.8,4],[9.5,6]].forEach(function(p){
  var v=Math.round(p[0])+p[1];
  EXACT.push(exact("تقن107",T,"تتبّع الكود بنفسك واكتب الناتج النهائي فقط.",[String(v)],"طريقة الحل: round("+p[0]+") تساوي "+Math.round(p[0])+"، زائد "+p[1]+" تساوي "+v+".",SRC107,"c = round("+p[0]+") + "+p[1]+"\nprint(c)","solve"));
 });
 [[14,4,3],[23,5,2],[31,6,4],[18,7,5],[27,4,6]].forEach(function(p){
  var v=(p[0]%p[1])+p[2];
  EXACT.push(exact("تقن107",T,"اكتب الناتج النهائي.",[String(v)],"طريقة الحل: باقي قسمة "+p[0]+" على "+p[1]+" هو "+(p[0]%p[1])+"، زائد "+p[2]+" يساوي "+v+".",SRC107,"A = "+p[0]+" % "+p[1]+"\nprint(A + "+p[2]+")","solve"));
 });
 [[15,11],[8,20],[30,25],[12,12],[7,3]].forEach(function(p){
  var v=p[0]>p[1]?p[0]*2:p[0]+2;
  EXACT.push(exact("تقن107",T,"اكتب الناتج الذي يطبع فعليًا.",[String(v)],"طريقة الحل: الشرط x>"+p[1]+" "+(p[0]>p[1]?"متحقق، فيطبع x*2":"غير متحقق، فيتنفذ else ويطبع x+2")+" = "+v+".",SRC107,"x = "+p[0]+"\nif x > "+p[1]+":\n    print(x*2)\nelse:\n    print(x+2)","solve"));
 });
})();


var STOP={"في":1,"من":1,"إلى":1,"الى":1,"على":1,"عن":1,"ما":1,"لا":1,"هو":1,"هي":1,"the":1,"and":1,"for":1,"with":1,"lesson":1,"unit":1,"chapter":1,"reading":1,"listening":1,"writing":1,"grammar":1,"review":1,"assessment":1,"video":1,"تقويم":1,"الفصل":1,"الدرس":1,"الوحدة":1};
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function norm(s){return String(s==null?"":s).toLowerCase().replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[\u064B-\u065F\u0670]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[،,؛;:!?؟.。'"“”‘’()[\]{}]/g," ").replace(/\s+/g," ").trim()}
function normCode(s){return String(s==null?"":s).trim().toLowerCase().replace(/\s+/g,"")}
var QTYPE_LABELS={circle:"ضع دائرة = خيار متعدد",truefalse:"صح وخطأ",match:"وصّل التعريفات",write:"اكتب",complete:"أكمل",enumerate:"عدّد",explain:"اشرح / علّل",solve:"حلّ خطوة بخطوة"};
var SYNONYMS={"نعم":"نعم","صح":"نعم","صحيح":"نعم","yes":"نعم","true":"نعم","لا":"لا","خطا":"لا","خطأ":"لا","no":"لا","false":"لا","هندسيه":"هندسيه","متتابعه هندسيه":"هندسيه","حسابيه":"حسابيه","متتابعه حسابيه":"حسابيه"};
function arabicDigits(s){return String(s).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
function numericValue(s){
 var t=String(s==null?"":s).trim().replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/,/g,".").replace(/٪/g,"%");
 var pct=t.match(/^(-?\d+(?:\.\d+)?)\s*%$/);if(pct)return parseFloat(pct[1])/100;
 var frac=t.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);if(frac&&+frac[2]!==0)return +frac[1]/+frac[2];
 var num=t.match(/^-?\d+(?:\.\d+)?$/);if(num)return parseFloat(t);
 return null;
}
function normAnswer(s){
 var t=norm(s).replace(/(^|\s)ال(?=[\u0600-\u06FF]{3,})/g,"$1").replace(/\s+/g," ").trim();
 if(SYNONYMS[t])return SYNONYMS[t];
 return t;
}
function answerTokens(s){return normAnswer(s).split(/\s+(?:و|and)\s+|\s+/).filter(Boolean).sort().join(" ")}
var ANSWER_FRAMING={"الجواب":1,"جواب":1,"الاجابه":1,"اجابه":1,"الناتج":1,"ناتج":1,"هو":1,"هي":1,"يساوي":1,"تعني":1,"يعني":1,"اي":1,"answer":1,"result":1,"is":1,"are":1,"was":1,"were":1,"equals":1,"equal":1};
var ANSWER_CONTEXT_FILLER={"في":1,"من":1,"الي":1,"على":1,"عن":1,"عند":1,"لدي":1,"بين":1,"مع":1,"the":1,"a":1,"an":1,"in":1,"on":1,"at":1,"of":1,"to":1,"for":1,"with":1};
var ANSWER_NEGATION={"لا":1,"ليس":1,"ليست":1,"غير":1,"ما":1,"لم":1,"لن":1,"not":1,"no":1,"never":1};
function canonicalAnswerToken(token){
 var t=norm(token);
 if(!t||t==="ال")return "";
 t=t.replace(/^(?:و|ف)?(?:في|من|الي|على)ال(?=[\u0600-\u06FF]{3,})/,"");
 t=t.replace(/^(?:و|ف)?(?:ب|ل|ك)ال(?=[\u0600-\u06FF]{3,})/,"");
 t=t.replace(/^لل(?=[\u0600-\u06FF]{3,})/,"");
 t=t.replace(/^(?:و|ف)ال(?=[\u0600-\u06FF]{3,})/,"");
 t=t.replace(/^ال(?=[\u0600-\u06FF]{3,})/,"");
 return t;
}
function answerCoreTokens(s){
 var phrase=normAnswer(s);
 if(SYNONYMS[phrase])return [SYNONYMS[phrase]];
 return norm(s).split(/\s+/).map(canonicalAnswerToken).filter(Boolean);
}
function equivalentTextAnswer(step,accepted,value){
 var coreA=answerCoreTokens(accepted),coreV=answerCoreTokens(value);
 if(!coreA.length||!coreV.length)return false;
 var stripFraming=function(tokens){return tokens.filter(function(t){return !ANSWER_FRAMING[t]})};
 var a=stripFraming(coreA),v=stripFraming(coreV);
 if(!a.length||!v.length)return false;
 if(a.join(" ")===v.join(" "))return true;
 if(a.slice().sort().join(" ")===v.slice().sort().join(" "))return true;
 var remaining=v.slice(),missing=false;
 a.forEach(function(token){
  var idx=remaining.indexOf(token);
  if(idx<0)missing=true;else remaining.splice(idx,1);
 });
 if(missing)return false;
 if(remaining.some(function(t){return ANSWER_NEGATION[t]}))return false;
 var promptTokens={};
 answerCoreTokens((step&&step.prompt||"")+" "+(step&&step.contextTitle||"")+" "+(step&&step.contextKind||"")).forEach(function(t){promptTokens[t]=1});
 return remaining.every(function(t){return ANSWER_FRAMING[t]||ANSWER_CONTEXT_FILLER[t]||promptTokens[t]});
}
function acceptedForms(step){
 if(!step||step.kind!=="exact")return [];
 var out=[],seen={};
 function add(x){x=String(x==null?"":x).trim();if(x&&!seen[x]){seen[x]=1;out.push(x)}}
 (step.accept||[]).forEach(add);
 (step.accept||[]).forEach(function(a){
  add(arabicDigits(a));
  var n=numericValue(a);
  if(n!==null){
   add(String(Math.round(n*10000)/10000));
   if(Math.abs(n)<=1)add(Math.round(n*100)+"%");
   if(Math.abs(n*2-Math.round(n*2))<1e-9&&Math.abs(n%1)>1e-9)add(Math.round(n*2)+"/2");
   if(Math.abs(n*4-Math.round(n*4))<1e-9&&Math.abs(n%1)>1e-9)add(Math.round(n*4)+"/4");
   if(Math.abs(n*5-Math.round(n*5))<1e-9&&Math.abs(n%1)>1e-9)add(Math.round(n*5)+"/5");
   if(Math.abs(n*10-Math.round(n*10))<1e-9&&Math.abs(n%1)>1e-9)add(Math.round(n*10)+"/10");
  }
  add(String(a).replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[إأآ]/g,"ا"));
  var text=String(a).trim();
  if(/^ال[\u0600-\u06FF]{3,}/.test(text))add(text.replace(/^ال/,""));
  else if(/^[\u0600-\u06FF]/.test(text))add("ال"+text);
  add("الجواب: "+text);
  var context=norm((step.prompt||"")+" "+(step.contextTitle||""));
  if(/(^|\s)في(\s|$)/.test(context)&&!/^في\s/.test(text))add("في "+text);
  add(text.replace(/\s+/g,""));
 });
 return out.slice(0,10);
}
function hashText(s){var h=0;s=String(s||"");for(var i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return Math.abs(h)}
function shuffledDeterministic(items,seed){
 return items.slice().sort(function(a,b){return hashText(seed+"|"+a)-hashText(seed+"|"+b)});
}
function wordsOf(text){return String(text||"").replace(/[^\u0600-\u06FFa-zA-Z0-9 ]/g," ").split(/\s+/).filter(function(w){return w.length>=3&&!STOP[norm(w)]&&!/^\d+$/.test(w)})}
function keywords(text){var seen={},out=[];wordsOf(text).forEach(function(w){var n=norm(w);if(!seen[n]){seen[n]=1;out.push(w)}});return out.slice(0,6)}
function cloze(title){
 var parts=String(title||"").split(/(\s+)/),candidates=[];
 parts.forEach(function(p,i){var clean=p.replace(/[^\u0600-\u06FFa-zA-Z]/g,"");if(clean.length>=4&&!STOP[norm(clean)])candidates.push({i:i,word:clean})});
 if(!candidates.length)return null;
 var pick=candidates[candidates.length-1];parts[pick.i]=parts[pick.i].replace(pick.word,"______");
 return{masked:parts.join(""),answer:pick.word};
}
function writeStep(prompt,keys,min,needExample,why){return{kind:"write",prompt:prompt,keywords:keys||[],min:min||45,needExample:!!needExample,why:why}}

function taskStep(qtype,difficulty,prompt,keys,min,needExample,why){
 var step=writeStep(prompt,keys,min,needExample,why);step.qtype=qtype;step.difficulty=difficulty;return step;
}
function sourceTaskTemplates(title,place){
 var t="«"+title+"»",p=place?" من "+place:" من المصدر المسجل";
 return {
 easy:[
  ["write","عرّف أهم مصطلح أو مفهوم في "+t+p+" تعريفًا دقيقًا كما ورد في المصدر.",35,false],
  ["enumerate","عدّد أهم العناصر أو النقاط الأساسية في "+t+p+" مرتبة كما تظهر في المصدر.",45,false],
  ["write","اكتب الفكرة الرئيسة في "+t+p+" بجملتين أو ثلاث دون نسخ العنوان فقط.",40,false],
  ["enumerate","عدّد خطوات أو مراحل أو أجزاء "+t+p+" بالترتيب الصحيح.",45,true],
  ["explain","اشرح مثالًا مباشرًا من "+t+p+" وبيّن ما يوضحه المثال.",55,true],
  ["write","اكتب أهم قاعدة أو قانون أو حقيقة أساسية في "+t+p+"، واذكر متى تُستخدم أو على ماذا تنطبق.",45,false],
  ["enumerate","عدّد ما يجب أن تتذكره للامتحان من "+t+p+" في نقاط قصيرة.",45,false],
  ["write","طبّق فكرة أساسية من "+t+p+" على مثال بسيط من عندك، واكتب النتيجة.",55,true],
  ["explain","علّل: لماذا تُعد الفكرة الأساسية في "+t+" مهمة داخل المادة؟ استند إلى "+(place||"المصدر")+".",45,false],
  ["write","اكتب سؤالًا قصيرًا بأسلوب الامتحانات السابقة على "+t+" ثم اكتب جوابه النموذجي تحته.",55,false],
  ["enumerate","عدّد المصطلحات أو الرموز أو الأسماء الأساسية في "+t+p+" واكتب معنى كل واحد باختصار.",55,false],
  ["write","لخّص "+t+p+" في فقرة منظمة تبدأ بالفكرة العامة وتنتهي بأهم نتيجة.",55,false]
 ],
 normal:[
  ["explain","اشرح العلاقة بين فكرتين أساسيتين في "+t+p+"، وادعم شرحك بمثال.",65,true],
  ["solve","حلّ مثالًا أو سؤالًا من "+t+p+" خطوة بخطوة، واكتب المعطيات أو الفكرة ثم الخطوات ثم النتيجة.",75,true],
  ["enumerate","عدّد الأسباب أو النتائج أو الخصائص المرتبطة بـ"+t+p+" كما يعرضها المصدر، واشرح نقطة واحدة منها.",65,false],
  ["write","قارن بين مفهومين أو حالتين من "+t+p+" من حيث أوجه الشبه والاختلاف.",65,false],
  ["solve","طبّق طريقة أو فكرة "+t+" على مثال جديد مشابه لأمثلة المصدر، وبيّن خطواتك والنتيجة.",75,true],
  ["explain","علّل نتيجة أو حكمًا أو خطوة أساسية في "+t+p+" تعليلًا علميًا واضحًا.",55,false],
  ["enumerate","عدّد خطوات حل أو تنفيذ مهمة من "+t+p+"، ثم نفّذ الخطوات على مثال.",75,true],
  ["write","اكتب إجابة امتحان منظمة عن أهم فكرة في "+t+p+"، بحيث تشمل التعريف أو الفكرة والمثال والنتيجة.",70,true],
  ["solve","اختر سؤالًا من "+t+p+" وحلّه كاملًا، ثم اكتب كيف تحققت من صحة جوابك.",80,true],
  ["explain","بيّن خطأً محتملًا عند حل أو فهم "+t+"، ثم اكتب تصحيحه مستندًا إلى "+(place||"المصدر")+".",60,false],
  ["write","اربط "+t+" بموضوع آخر من المادة نفسها، واشرح وجه الارتباط بمثال.",65,true],
  ["enumerate","عدّد الأدلة أو الأمثلة أو الشواهد التي يقدمها المصدر على الفكرة الأساسية في "+t+".",60,false]
 ],
 hard:[
  ["solve","حلّ سؤالًا مركبًا من "+t+p+" يجمع أكثر من فكرة، واكتب كل خطوة وسببها والنتيجة النهائية.",95,true],
  ["explain","حلّل "+t+p+": بيّن الفكرة، وعلاقتها ببقية الموضوع، وأثرها أو نتيجتها، مع مثال.",85,true],
  ["enumerate","عدّد أخطاء أو خلطًا محتملًا في "+t+"، واكتب تصحيح كل واحد منها من المصدر.",80,false],
  ["write","اكتب سؤال امتحان صعبًا على "+t+" بأسلوب الامتحانات السابقة، ثم اكتب جوابه النموذجي كاملًا.",90,true],
  ["solve","نفّذ تطبيقًا متعدد الخطوات على "+t+p+"، وفسّر اختيارك لكل خطوة حتى النتيجة.",95,true],
  ["explain","قارن مقارنة عميقة بين حالتين أو مفهومين في "+t+p+"، وحدّد متى يصلح كل واحد منهما.",85,false],
  ["enumerate","عدّد الاستنتاجات التي يمكن الوصول إليها من "+t+p+"، واربط كل استنتاج بدليله أو مثاله.",80,false],
  ["write","قيّم حلًا أو إجابة من "+t+p+": اذكر ما هو صحيح، وما يحتاج تصحيحًا، ثم اكتب الصورة الصحيحة.",85,false],
  ["solve","أعد حل مثال أو سؤال من "+t+" بطريقة أخرى إن أمكن، وقارن النتيجتين وبيّن أي الطريقتين أوضح ولماذا.",90,true],
  ["explain","اشرح علاقة السبب بالنتيجة في "+t+p+" شرحًا متسلسلًا، وادعمه بمثال من المصدر.",80,true],
  ["write","ضع خطة إجابة كاملة لسؤال امتحان عن "+t+"، ثم نفّذ الخطة وكتب الإجابة النهائية.",90,true],
  ["enumerate","عدّد نقاط التميّز التي تجعل إجابة "+t+" كاملة في الامتحان، ثم طبّقها في إجابة قصيرة.",85,true]
 ]};
}
function generatedSourceSteps(subject,title,place,keys,count){
 var templates=sourceTaskTemplates(title,place),levels=["easy","normal","hard"],out=[];
 levels.forEach(function(level,levelIndex){
  var perLevel=Math.floor(count/3)+(levelIndex<count%3?1:0);
  var list=templates[level],take=Math.min(perLevel,list.length);
  for(var i=0;i<take;i++){
   var idx=Math.floor((i+0.5)*list.length/take),tpl=list[idx];
   out.push(taskStep(tpl[0],level,tpl[1],keys,tpl[2],tpl[3],"التصحيح يفحص اكتمال التنفيذ وارتباطه بموضوع «"+title+"» ووجود مثال أو خطوات عند الحاجة؛ قارن إجابتك بالمصدر المسجل وصحّح أي نقص. مكان المعلومة: "+(place||title)+"."));
  }
 });
 return out.slice(0,count);
}
function variantCountFor(subject){
 var units=subject.lessons.length+subject.files.length+subject.almanahj.length+(subject.book?1:0);
 if(units>=18)return 12;
 if(units>=12)return 18;
 if(units>=9)return 24;
 return 36;
}
function sourceKindOfFile(file){
 var text=(file.group||"")+" "+(file.name||"");
 if(/workbook|كراس|نشاط/i.test(text))return "كراسة";
 if(/امتحان|اختبار|exam|final/i.test(text))return "امتحانات سابقة";
 return "ملف";
}
function fileMission(subject,file,index,kind){
 var clean=file.name.replace(/\.[a-z0-9]+$/i,"").replace(/[_-]+/g," "),keys=keywords(clean).filter(function(w){return norm(w)!==norm(subject.code)});
 if(!keys.length)keys=keywords(subject.code+" "+(file.group||kind));
 var place;
 if(kind==="امتحانات سابقة")place="الامتحان السابق المسجل «"+file.name+"» — افتحه وحل أسئلته كما هي بأسلوبها";
 else if(kind==="كراسة")place="كراسة المادة المسجلة «"+file.name+"» — افتحها وحل تمارينها كما هي";
 else place=(file.group?file.group+" — ":"")+"المصدر المسجل «"+file.name+"»";
 return{id:subject.code+"|"+kind+"|"+index,subject:subject.code,kind:kind,title:file.name,source:{name:file.name+(file.group?" — "+file.group:""),url:file.url},steps:generatedSourceSteps(subject,clean,place,keys,variantCountFor(subject))};
}
function bookMission(subject){
 var b=subject.book,keys=keywords(b.name);
 return{id:subject.code+"|book",subject:subject.code,kind:"كتاب",title:"الكتاب: "+b.name,source:{name:b.name+" — الكتاب المقرر",url:b.url},steps:generatedSourceSteps(subject,b.name,"الكتاب المقرر للمادة «"+b.name+"» — أسئلة الكتاب وتمارينه",keys,variantCountFor(subject))};
}
function workbookMission(subject){
 var b=subject.book;if(!b||!b.workbook)return null;
 var keys=keywords(b.name+" كراسة");
 return{id:subject.code+"|workbook",subject:subject.code,kind:"كراسة",title:"كراسة المادة: "+b.name,source:{name:"كراسة "+b.name,url:b.workbook},steps:generatedSourceSteps(subject,"كراسة "+b.name,"كراسة المادة المقررة — افتحها وحل تمارينها وأنشطتها كما هي",keys,variantCountFor(subject))};
}
function matchingMission(subject,id,title,source,pairs,extra){
 if(!pairs||pairs.length<3)return null;
 var rights=pairs.map(function(x){return x.right});
 if(new Set(rights.map(normAnswer)).size!==rights.length)return null;
 extra=extra||{};
 var step={kind:"match",qtype:"match",prompt:extra.prompt||"وصّل كل بند في العمود الأول بما يناسبه في العمود الثاني، كما في الاختبارات السابقة.",pairs:pairs,accept:[pairs.map(function(x,i){return (i+1)+") "+x.right}).join("؛ ")],why:"التوصيل الصحيح: "+pairs.map(function(x){return x.left+" ← "+x.right}).join("؛ ")+"."};
 ["difficulty","origin","page","category","baseKey","contentKey"].forEach(function(k){if(extra[k])step[k]=extra[k]});
 return{id:id,subject:subject.code,kind:extra.kind||"وصّل",title:title,source:source,steps:[step]};
}
function harderDifficulty(diff){return diff==="easy"?"normal":"hard"}
function definitionPair(q){
 var answer=String(q.answer||"").trim(),prompt=String(q.prompt||"").trim(),why=String(q.why||"").trim();
 if(!answer||answer.length>64||/^(صح|خطأ|جميع ما سبق|كل ما ذكر)/.test(answer))return null;
 var left="";
 if(why.length>=24&&why.length<=220&&!/نموذج إجابة|الإجابة الموثقة|هذا تعريف|نص الكتاب|الفكرة العامة/.test(why)){
  left=why.replace(/^لأن\s*/,"").replace(/\.$/,"");
  if(left.indexOf(answer)>=0)left=left.split(answer).join("______");
 }
 if((!left||left.length<24)&&(/[:：]\s*$/.test(prompt)||/يسمى|تسمى|هو\s*[:：]?$|هي\s*[:：]?$/.test(prompt))&&prompt.length<=180)left=prompt.replace(/[:：]\s*$/,"");
 if(!left||left.length<18||norm(left)===norm(answer))return null;
 return{left:left,right:answer,contentKey:norm(prompt),page:q.page,category:q.category,source:{name:q.sourceName,url:q.sourceUrl}};
}
function enrichStepTypes(subject,missions){
 var exactAnswers=[];
 EXACT.filter(function(x){return x.subject===subject.code}).forEach(function(x){x.steps.forEach(function(st){if(st.accept&&st.accept[0])exactAnswers.push(st.accept[0])})});
 missions.forEach(function(mission){
  mission.steps.forEach(function(step,index){
   if(step.qtype)return;
   if(step.kind==="match"){step.qtype="match";return}
   if(step.kind==="exact"){
    if(/______|الناقصة|أكمل|اكمل/.test(step.prompt)){step.qtype="complete";return}
    var correct=step.accept&&step.accept[0]||"";
    var distractors=[];
    if(/^(نعم|لا)$/.test(normAnswer(correct)))distractors=[normAnswer(correct)==="نعم"?"لا":"نعم"];
    else{
     var pool=exactAnswers.filter(function(a){return normAnswer(a)!==normAnswer(correct)&&String(a).length<=42});
     pool=shuffledDeterministic(pool,subject.code+"|"+step.prompt);
     pool.forEach(function(a){if(distractors.length<3&&!distractors.some(function(d){return normAnswer(d)===normAnswer(a)}))distractors.push(a)});
    }
    step.qtype=isEquationStep(step)?"solve":"write";
    return;
   }
   if(index===2||/عدّد|عدد|نقطة واحدة/.test(step.prompt))step.qtype="enumerate";
   else if(/حلّ|حل |خطوة بخطوة|مثالًا|مثالا/.test(step.prompt))step.qtype="solve";
   else step.qtype="explain";
  });
 });
 return missions;
}

/* امتحان الإنجليزي: السؤال والخيارات والإجابة بالإنجليزي، لا تعليمات عربية */
function isEnglishSubject(code){return /^انج/.test(String(code||""))}
function englishPromptText(text){
 var t=String(text||"").trim();
 var map=[
  ["تدريب كتابي من المصدر — ",""],
  ["أكمل بالصيغة الصحيحة من الفعل بين القوسين: ","Complete with the correct form of the verb in brackets: "],
  ["أكمل الجملة بكلمة وصل مناسبة: ","Complete the sentence with a suitable relative pronoun: "],
  ["أكمل الجملة بكلمة الربط المناسبة لبيان السبب: ","Complete the sentence with a suitable linking word showing reason: "],
  ["أكمل بالمضارع التام: ","Complete using the present perfect: "],
  ["اكتب بالإنجليزية مكان Central Park كما ورد في النص.","Where is Central Park, according to the text?"],
  ["لماذا لم يرغب الناس في الذهاب إلى Central Park في السبعينيات؟ اكتب السبب بالإنجليزية.","Why didn't people want to go to Central Park in the 1970s?"],
  ["اكتب مضاد كلمة expensive بالإنجليزية.","Write the opposite of \"expensive\"."],
  ["لماذا لم يستطع Anansi رفض مشاركة طعامه مع السلحفاة؟ اكتب السبب بالإنجليزية.","Why couldn't Anansi refuse to share his food with the tortoise?"],
  ["اكتب معنى كلمة humiliated بالإنجليزية كما ورد في النص.","What does \"humiliated\" mean in the text?"],
  ["أكمل من النص: ","Complete from the text: "],
  ["أكمل الجملة من فقرة وصف المكان بكلمة واحدة: ","Complete the sentence from the place-description paragraph with one word: "],
  ["أكمل الجملة من فقرة وصف المكان: ","Complete the sentence from the place-description paragraph: "],
  ["أكمل الجملة من فقرة وصف الشخص بكلمة واحدة: ","Complete the sentence from the person-description paragraph with one word: "],
  ["أكمل خطوة الاستعداد للامتحان بكلمة واحدة: ","Complete the exam-preparation step with one word: "],
  ["أكمل خطوة تطوير اللغة الإنجليزية بكلمة واحدة: ","Complete the step for improving your English with one word: "],
  ["أكمل جملة الرأي بكلمة واحدة: ","Complete the opinion sentence with one word: "],
  ["وصّل كل تعريف في العمود الأول بالمصطلح أو الإجابة التي تناسبه في العمود الثاني.","Match each definition in the first column with the term or answer that suits it in the second column."],
  ["وصّل كل بند في العمود الأول بما يناسبه في العمود الثاني، كما في الاختبارات السابقة.","Match each item in the first column with what suits it in the second column."],
  ["صح أم خطأ: ","True or false: "],
  ["صح او خطأ: ","True or false: "]
 ];
 map.forEach(function(pair){t=t.split(pair[0]).join(pair[1])});
 return t;
}
function englishAnswerText(text){
 var t=String(text||"").trim();
 if(t==="صح")return "True";
 if(t==="خطأ"||t==="خطا")return "False";
 return t.split("؛").join(";");
}
function englishWhyText(why){
 var t=String(why||"");
 t=t.replace(/^العبارة خطأ\. الصح: /,"False. Correct: ").replace(/^العبارة صح\. /,"True. ");
 t=t.replace(/^التوصيل الصحيح: /,"Correct matching: ");
 t=t.replace(/الإجابة الموثقة في نموذج إجابة الامتحان السابق هي «([^»]*)»[^.]*\./,"The documented answer in the past-exam answer key is \"$1\".");
 return t.split("؛").join(";");
}
function normalizeEnglishStep(step){
 step.prompt=englishPromptText(step.prompt);
 if(Array.isArray(step.options))step.options=step.options.map(englishAnswerText);
 if(Array.isArray(step.accept))step.accept=step.accept.map(englishAnswerText);
 if(Array.isArray(step.pairs))step.pairs=step.pairs.map(function(pair){return{left:englishPromptText(pair.left),right:englishAnswerText(pair.right)}});
 if(step.why)step.why=englishWhyText(step.why);
 return step;
}
function isInstructionAnswer(q){
 var bad=/decide whether the following statements|match the words in bold/i;
 return bad.test(String(q&&q.answer||""))||(Array.isArray(q&&q.options)&&q.options.some(function(o){return bad.test(String(o||""))}));
}
/* استبدال الكتابي بضع دائرة: نفس سؤال المحتوى بصيغة «العبارة الصحيحة»، والخيارات عبارات كاملة من السؤال وخياراته الأصلية. */
function statementVariant(q){
 var prompt=String(q.prompt||"").trim();
 if(!prompt||/[؟?]\s*$/.test(prompt))return null;
 if(/^(صح أم خطأ|صح او خطأ|أي |اي |ما |ماذا|من هو|من هي|متى|أين|كيف|لماذا|هل )/.test(prompt))return null;
 if(!q.options||q.options.length<2)return null;
 function statement(opt){
  opt=String(opt||"").trim();if(!opt)return "";
  var blanks=prompt.match(/_{2,}|\.{3,}|-{3,}/g);
  if(blanks&&blanks.length>1)return ""; /* أكثر من فراغ: العبارة ما تكتمل بجواب واحد */
  if(blanks)return prompt.replace(/_{2,}|\.{3,}|-{3,}/,opt);
  return prompt.replace(/[:：]\s*$/,"")+" "+opt;
 }
 var options=q.options.map(statement);
 if(options.some(function(x){return !x}))return null;
 var seen={};for(var i=0;i<options.length;i++){var k=normAnswer(options[i]);if(seen[k])return null;seen[k]=1}
 var answer=statement(q.answer);
 if(options.indexOf(answer)<0)return null;
 return{answer:answer,options:options,wrongOptions:options.filter(function(x){return normAnswer(x)!==normAnswer(answer)})};
}
function graphMission(subject){
 if(!/^ريض/.test(subject.code)||!subject.book)return null;
 var src={name:subject.book.name+" — الكتاب المقرر",url:subject.book.url};
 var contents=[];
 function add(prompt,answer,options,why,graph,difficulty,statement){
  contents.push({prompt:prompt,answer:String(answer),options:options.map(String),why:why,graph:graph,difficulty:difficulty,statement:statement});
 }
 function linePoints(m,b){var pts=[];for(var x=-2;x<=3;x++)pts.push([x,m*x+b]);return pts}
 [[2,1],[-1,3],[3,-2]].forEach(function(p,i){
  var m=p[0],b=p[1],g={kind:"line",points:linePoints(m,b),xLabel:"x",yLabel:"y"};
  if(i===0)add("من الرسم البياني للدالة الخطية، ما ميل الخط المستقيم؟",m,[m,m+1,-m,b],"الميل هو مقدار تغير y عند زيادة x بمقدار 1، ومن الرسم يساوي "+m+".",g,"easy","ميل الخط المستقيم في الرسم البياني يساوي "+m);
  else if(i===1)add("من الرسم البياني للدالة الخطية، ما المقطع الصادي؟",b,[b,m,0,-b],"المقطع الصادي هو قيمة y عند x=0، ومن الرسم يساوي "+b+".",g,"normal","المقطع الصادي في الرسم البياني يساوي "+b);
  else add("من الرسم البياني للدالة الخطية، ما قيمة الدالة عند x=2؟",2*m+b,[2*m+b,m+b,b,2*m],"عند x=2 نقرأ من الرسم y="+(2*m+b)+"، ويتحقق من المعادلة y="+m+"x"+(b<0?b:"+"+b)+".",g,"normal","قيمة الدالة في الرسم البياني عند x=2 تساوي "+(2*m+b));
 });
 [[1,-2],[2,1]].forEach(function(p,i){
  var h=p[0],k=p[1],pts=[];for(var x=h-3;x<=h+3;x++)pts.push([x,(x-h)*(x-h)+k]);
  var g={kind:"line",points:pts,xLabel:"x",yLabel:"y"};
  if(i===0)add("من الرسم البياني للدالة التربيعية، ما إحداثيات رأس القطع المكافئ؟","("+h+"، "+k+")",["("+h+"، "+k+")","("+k+"، "+h+")","(0، "+k+")","("+h+"، 0)"],"الرأس هو أدنى نقطة في الرسم، وإحداثياته ("+h+"، "+k+").",g,"normal","رأس القطع المكافئ في الرسم البياني هو ("+h+"، "+k+")");
  else add("من الرسم البياني للدالة التربيعية، ما القيمة الصغرى للدالة؟",k,[k,h,0,k+1],"القيمة الصغرى هي إحداثي y لرأس القطع المكافئ، وتساوي "+k+".",g,"hard","القيمة الصغرى للدالة التربيعية في الرسم البياني تساوي "+k);
 });
 [[4,7,5,9],[6,3,8,5]].forEach(function(vals,i){
  var labels=["أ","ب","ج","د"],total=vals.reduce(function(a,b){return a+b},0),max=Math.max.apply(null,vals),mode=labels[vals.indexOf(max)];
  var g={kind:"bar",labels:labels,values:vals,xLabel:"الفئة",yLabel:"التكرار"};
  if(i===0)add("من الرسم البياني بالأعمدة للتكرارات، ما مجموع التكرارات؟",total,[total,total-2,max,total+3],"مجموع التكرارات = "+vals.join(" + ")+" = "+total+".",g,"easy","مجموع التكرارات في الرسم البياني بالأعمدة يساوي "+total);
  else add("من الرسم البياني بالأعمدة للتكرارات، ما الفئة الأكثر تكرارًا؟",mode,labels,"أطول عمود هو الفئة "+mode+" بتكرار "+max+".",g,"normal","الفئة الأكثر تكرارًا في الرسم البياني بالأعمدة هي "+mode);
 });
 [[3,4,7],[5,-2,9]].forEach(function(p,i){
  var a=p[0],d=p[1],pts=[];for(var n=1;n<=5;n++)pts.push([n,a+(n-1)*d]);
  var next=a+5*d,g={kind:"points",points:pts,xLabel:"n",yLabel:"الحد"};
  if(i===0)add("من الرسم البياني لحدود المتتابعة الحسابية، ما الحد التالي بعد الحد الخامس؟",next,[next,next+d,a+4*d,next-d],"الفرق المشترك من الرسم "+d+"، والحد الخامس "+(a+4*d)+"، فيكون التالي "+next+".",g,"normal","الحد التالي في رسم المتتابعة الحسابية يساوي "+next);
  else add("من الرسم البياني لحدود المتتابعة الحسابية، ما الفرق المشترك؟",d,[d,a,-d,d+1],"كل حد يزيد عن سابقه بمقدار ثابت هو "+d+" كما يبين الرسم.",g,"hard","الفرق المشترك في رسم المتتابعة الحسابية يساوي "+d);
 });
 if(subject.code==="ريض365"){
  [[3,4],[-2,5]].forEach(function(p,i){
   var len=Math.sqrt(p[0]*p[0]+p[1]*p[1]),g={kind:"vector",points:[[0,0],p],xLabel:"x",yLabel:"y"};
   if(i===0)add("من الرسم البياني للمتجه في المستوى الإحداثي، ما طول المتجه؟",len,[len,len+1,p[0]+p[1],Math.abs(p[0]-p[1])],"طول المتجه ⟨"+p[0]+"، "+p[1]+"⟩ هو √("+p[0]+"² + "+p[1]+"²) = "+len+".",g,"normal","طول المتجه في الرسم البياني يساوي "+len);
   else add("من الرسم البياني للمتجه في المستوى الإحداثي، ما الصورة الإحداثية للمتجه؟","⟨"+p[0]+"، "+p[1]+"⟩",["⟨"+p[0]+"، "+p[1]+"⟩","⟨"+p[1]+"، "+p[0]+"⟩","⟨"+(-p[0])+"، "+p[1]+"⟩","⟨"+p[0]+"، "+(-p[1])+"⟩"],"نهاية المتجه في الرسم عند ("+p[0]+"، "+p[1]+") وبدايته نقطة الأصل.",g,"easy","الصورة الإحداثية للمتجه في الرسم البياني هي ⟨"+p[0]+"، "+p[1]+"⟩");
  });
 }
 if(subject.code==="ريض253"||subject.code==="ريض364"){
  var pts=[];for(var x=-2;x<=3;x++)pts.push([x,Math.pow(2,x)]);
  add("من الرسم البياني للدالة الأسية، ما قيمة الدالة عند x=3؟",8,[8,6,9,3],"من الرسم عند x=3 تكون y=8، لأن 2³ = 8.",{kind:"line",points:pts,xLabel:"x",yLabel:"y"},"normal","قيمة الدالة الأسية في الرسم البياني عند x=3 تساوي 8");
 }
 var steps=[];
 contents.forEach(function(c,i){
  var contentKey="graph|"+subject.code+"|"+i+"|"+norm(c.prompt);
  var options=[];c.options.forEach(function(o){if(options.map(normAnswer).indexOf(normAnswer(o))<0)options.push(o)});
  steps.push({kind:"exact",qtype:"circle",difficulty:c.difficulty,prompt:c.prompt,accept:[c.answer],options:shuffledDeterministic(options,c.prompt+"|graph-options"),why:c.why,origin:"جديد بأرقام مختلفة",category:"كتاب",source:src,graph:c.graph,baseKey:contentKey+"|circle",contentKey:contentKey});
  steps.push({kind:"exact",qtype:"write",difficulty:harderDifficulty(c.difficulty),prompt:c.prompt,accept:[c.answer],why:c.why,origin:"جديد بأرقام مختلفة",category:"كتاب",source:src,graph:c.graph,baseKey:contentKey+"|written",contentKey:contentKey});
  var makeFalse=hashText(subject.code+"|graph-tf|"+i)%2===1;
  var wrong=options.filter(function(o){return normAnswer(o)!==normAnswer(c.answer)})[0];
  var statement=c.statement;
  if(makeFalse&&wrong)statement=statement.split(c.answer).join(wrong);
  steps.push({kind:"exact",qtype:"truefalse",difficulty:makeFalse?harderDifficulty(c.difficulty):c.difficulty,prompt:"صح أم خطأ: "+statement,accept:[makeFalse?"خطأ":"صح"],options:["صح","خطأ"],why:(makeFalse?"العبارة خطأ. الصح: "+c.statement+". ":"العبارة صح. ")+c.why,origin:"جديد بأرقام مختلفة",category:"كتاب",source:src,graph:c.graph,baseKey:contentKey+"|truefalse|"+(makeFalse?"false":"true"),contentKey:contentKey});
 });
 return{id:subject.code+"|graph",subject:subject.code,kind:"رسم بياني",title:"أسئلة رسم بياني — "+subject.code,source:src,steps:steps};
}
/* المادة لها أسئلة إذا وُجدت فعلًا في بنك المحتوى أو التدريبات الدقيقة،
   حتى لو علم sourced في بيانات المواد قديمًا؛ وإلا يتعطل زر التالي. */
(function(){
 if(typeof PRACTICE_SUBJECTS==="undefined")return;
 var has={};
 (typeof DEEP_MCQ_DATA!=="undefined"?DEEP_MCQ_DATA:[]).forEach(function(q){has[q.subject]=1});
 EXACT.forEach(function(x){has[x.subject]=1});
 PRACTICE_SUBJECTS.forEach(function(s){if(has[s.code])s.sourced=true});
})();
var missionsCache={};
function missionsFor(subject){
 if(missionsCache[subject.code])return missionsCache[subject.code];
 var out=[];
 var exactItems=EXACT.filter(function(x){return x.subject===subject.code});
 exactItems.forEach(function(x,i){out.push({id:subject.code+"|exact|"+i,subject:subject.code,kind:"تدريب دقيق",title:x.title,source:x.source,steps:x.steps})});
 for(var ei=0;ei+2<exactItems.length;ei+=4){
  var chunk=exactItems.slice(ei,ei+4);
  var mm=matchingMission(subject,subject.code+"|match-exact|"+ei,"وصّل السؤال بجوابه — من تدريبات المصدر",chunk[0].source,chunk.map(function(x){return{left:x.title+" — "+x.steps[0].prompt.replace(/\s+/g," ").slice(0,110),right:x.steps[0].accept[0]}}));
  if(mm)out.push(mm);
 }
 /* لا أسئلة من ملف الدروس المطلوبة: المحتوى من الامتحانات السابقة والمذكرات والكتاب. */
 /* أسئلة المحتوى العميق المستخرجة من داخل الامتحانات السابقة والمذكرات والكتاب */
 var deep=(typeof DEEP_MCQ_DATA!=="undefined"?DEEP_MCQ_DATA:(typeof DEEP_MCQ!=="undefined"?DEEP_MCQ:[])).filter(function(q){return q.subject===subject.code&&!isInstructionAnswer(q)});
 var deepByCat={};deep.forEach(function(q){(deepByCat[q.category]=deepByCat[q.category]||[]).push(q)});
 Object.keys(deepByCat).forEach(function(cat){
  var steps=[];
  deepByCat[cat].forEach(function(q){
   var diff=q.difficulty==="صعب"?"hard":q.difficulty==="سهل"?"easy":"normal";
   var src={name:q.sourceName,url:q.sourceUrl};
   var contentKey=norm(q.prompt);
   var isTF=/^صح أم خطأ|^صح او خطأ/.test(q.prompt)||(q.options&&q.options.length===2&&normAnswer(q.options[0])==="صح"&&normAnswer(q.options[1])==="خطا");
   steps.push({kind:"exact",qtype:isTF?"truefalse":"circle",difficulty:diff,prompt:q.prompt,accept:[q.answer],options:q.options,why:q.why,origin:q.origin,page:q.page,category:cat,source:src,baseKey:contentKey+(isTF?"|truefalse":"|circle"),contentKey:contentKey});
   if(!isTF){
    /* نفس محتوى الامتحان السابق/المذكرة/الكتاب بصيغة كتابية، عشان التوزيع 50٪ ضع دائرة و50٪ كتابي وباقي الأنواع. */
    steps.push({kind:"exact",qtype:/____|أكمل|اكمل/.test(q.prompt)?"complete":"write",difficulty:harderDifficulty(diff),prompt:q.prompt,accept:[q.answer],why:q.why,origin:"معاد صياغة",page:q.page,category:cat,source:src,baseKey:contentKey+"|written",contentKey:contentKey});
    var stmt=statementVariant(q);
    if(stmt&&stmt.wrongOptions.length){
     var makeFalse=hashText(subject.code+"|tf|"+q.prompt)%2===1;
     var statement=makeFalse?stmt.wrongOptions[hashText(q.prompt+"|wrong")%stmt.wrongOptions.length]:stmt.answer;
     steps.push({kind:"exact",qtype:"truefalse",difficulty:makeFalse?harderDifficulty(diff):diff,prompt:"صح أم خطأ: "+statement,accept:[makeFalse?"خطأ":"صح"],options:["صح","خطأ"],why:(makeFalse?"العبارة خطأ. الصح: "+stmt.answer+". ":"العبارة صح. ")+(q.why||""),origin:"معاد صياغة",page:q.page,category:cat,source:src,baseKey:contentKey+"|truefalse|"+(makeFalse?"false":"true"),contentKey:contentKey});
    }
   }
  });
  out.push({id:subject.code+"|deep|"+cat,subject:subject.code,kind:cat,title:"أسئلة محتوى — "+cat,source:deepByCat[cat][0]?{name:deepByCat[cat][0].sourceName,url:deepByCat[cat][0].sourceUrl}:null,steps:steps});
  for(var di=0;di+2<deepByCat[cat].length;di+=4){
   var dchunk=deepByCat[cat].slice(di,di+4);
   var dm=matchingMission(subject,subject.code+"|deep-match|"+cat+"|"+di,"وصّل السؤال بجوابه — "+cat,{name:dchunk[0].sourceName,url:dchunk[0].sourceUrl},dchunk.map(function(q){return{left:q.prompt.replace(/\s+/g," ").slice(0,140),right:q.answer}}),{difficulty:["easy","normal","hard"][(di/4)%3],origin:"معاد صياغة",category:cat,page:dchunk[0].page,baseKey:"match|"+cat+"|"+di,contentKey:"match|"+cat+"|"+di});
   if(dm)out.push(dm);
  }
  /* توصيل التعريفات بالمصطلحات/الإجابات من محتوى الامتحانات السابقة والمذكرات والكتاب. */
  var defPairs=[],defSeen={};
  deepByCat[cat].forEach(function(q){
   var pair=definitionPair(q);
   if(pair&&(!isEnglishSubject(subject.code)||!/[\u0600-\u06FF]/.test(pair.left))&&!defSeen[normAnswer(pair.right)]&&!defSeen["left|"+norm(pair.left)]){defSeen[normAnswer(pair.right)]=1;defSeen["left|"+norm(pair.left)]=1;defPairs.push(pair)}
  });
  for(var gi=0;gi+2<defPairs.length;gi+=4){
   var gchunk=defPairs.slice(gi,gi+4);
   var gm=matchingMission(subject,subject.code+"|definition-match|"+cat+"|"+gi,"وصّل التعريفات بالإجابات — "+cat,gchunk[0].source,gchunk.map(function(x){return{left:x.left,right:x.right}}),{kind:"وصّل التعريفات",prompt:"وصّل كل تعريف في العمود الأول بالمصطلح أو الإجابة التي تناسبه في العمود الثاني.",difficulty:["easy","normal","hard"][(gi/4)%3],origin:"معاد صياغة",category:cat,page:gchunk[0].page,baseKey:"definition-match|"+cat+"|"+gi,contentKey:"definition-match|"+cat+"|"+gi});
   if(gm)out.push(gm);
  }
 });
 var graph=graphMission(subject);if(graph)out.push(graph);
 missionsCache[subject.code]=enrichStepTypes(subject,out);
 return missionsCache[subject.code];
}
function allMissions(){var out=[];(typeof PRACTICE_SUBJECTS!=="undefined"?PRACTICE_SUBJECTS:[]).forEach(function(s){out=out.concat(missionsFor(s))});return out}
function checkExact(step,value){
 var v=String(value||"").trim();if(!v)return{ok:false,msg:"اكتب جوابك أولًا."};
 var forms=acceptedForms(step);
 var ok=forms.some(function(a){
  if(normCode(a)===normCode(v))return true;
  if(normAnswer(a)===normAnswer(v))return true;
  if(answerTokens(a)===answerTokens(v))return true;
  if(equivalentTextAnswer(step,a,v))return true;
  var na=numericValue(a),nv=numericValue(v);
  if(na!==null&&nv!==null&&Math.abs(na-nv)<0.005)return true;
  var strippedA=normAnswer(a).replace(/\b(وحده|وحدات|ميل|اميال|راديان|units|unit|mi|rad)\b/g,"").trim();
  var strippedV=normAnswer(v).replace(/\b(وحده|وحدات|ميل|اميال|راديان|units|unit|mi|rad)\b/g,"").trim();
  return !!strippedA&&strippedA===strippedV;
 });
 return{ok:ok,msg:ok?step.why:"مو صح بعد. "+step.why};
}
function checkMatch(step,value){
 var v=String(value||"").trim();if(!v)return{ok:false,msg:"وصّل كل بند أولًا."};
 var lines=v.split(/\n|؛|;/).map(function(x){return x.trim()}).filter(Boolean);
 var ok=step.pairs.every(function(pair,i){
  var line=lines[i]||"";
  var chosen=line.replace(/^\d+\)\s*/,"");
  return normAnswer(chosen)===normAnswer(pair.right);
 });
 return{ok:ok,msg:ok?step.why:"في توصيلات غلط. "+step.why};
}
function checkWrite(step,value){
 var v=String(value||"").trim(),missing=[];
 if(v.length<step.min)missing.push("اكتب تنفيذًا أطول وأكمل (الحالي "+v.length+" حرف، المطلوب على الأقل "+step.min+")");
 var nv=" "+norm(v)+" ",hits=(step.keywords||[]).filter(function(k){return nv.indexOf(norm(k))>=0});
 if(step.keywords&&step.keywords.length&&hits.length<Math.min(2,step.keywords.length))missing.push("اربط كتابتك بالدرس/المصدر واذكر كلماته الأساسية: "+step.keywords.slice(0,4).join("، "));
 if(step.needExample&&!/(مثال|خطوة|اولا|أولا|ثانيا|ثم|النتيجه|النتيجة|الحل|because|example|first|then|result|=|\+|-|\/|\*)/i.test(v))missing.push("أضف مثالًا أو خطوات حل ونتيجة واضحة");
 if(/سؤال/.test(step.prompt)&&!/[؟?]/.test(v)&&!/سؤال|question/i.test(v))missing.push("اكتب السؤال نفسه بعلامة استفهام ثم جوابه");
 return{ok:!missing.length,msg:missing.length?("ناقصك: "+missing.join("؛ ")+". "+step.why):("تنفيذك مكتمل حسب خطوات المهمة. "+step.why),hits:hits};
}
function checkStep(step,value){return step.kind==="match"?checkMatch(step,value):step.kind==="exact"?checkExact(step,value):checkWrite(step,value)}

var isTrialHost=true; /* اختبار سريع للكل من 2026-12-31 بطلب Sayed */
var levelFilter=0,selectedCode="",selectedMissionId="";
var examLevel="mixed",examCount=10,revealMode="end",examType="all",activeExam=null,viewMode="mission";
var selectedUnitsBySubject={};
var currentPage=1;
var WIZARD_PAGES=["المادة","الدروس","الإعدادات","الامتحان"];
var REVEAL_MODES={each:"عند تسليم كل جواب",end:"عند نهاية الامتحان"};
var EXAM_LEVELS={easy:"سهل",normal:"طبيعي",hard:"صعب",mixed:"مخلوط"};
var EXAM_TYPES={all:"جميع الخيارات دائمًا — 50٪ ضع دائرة و50٪ صح وخطأ وتوصيل تعريفات وكتابي، ورسم بياني للريض إذا لازم"};
function storageGet(k,d){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch(e){return d}}
function storageSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function savedAnswers(){return storageGet("thanawi-practice-answers-v3",{})}
function savedAnswer(missionId,stepIndex){var a=savedAnswers()[missionId+"|"+stepIndex];return a&&typeof a.value==="string"?a.value:""}
function saveAnswer(missionId,stepIndex,value){
 var all=savedAnswers();
 all[missionId+"|"+stepIndex]={value:String(value==null?"":value),savedAt:new Date().toISOString()};
 storageSet("thanawi-practice-answers-v3",all);
}
function submissions(){return storageGet("thanawi-practice-submissions-v3",{})}
function revealedAnswers(){return storageGet("thanawi-practice-revealed-v1",{})}
function revealedAnswer(formId,stepIndex){return revealedAnswers()[formId+"|"+stepIndex]||null}
function saveRevealedAnswer(formId,stepIndex,data){var all=revealedAnswers();all[formId+"|"+stepIndex]=data;storageSet("thanawi-practice-revealed-v1",all)}
function questionHistory(){return storageGet("thanawi-practice-question-history-v1",{})}
function saveQuestionHistory(all){storageSet("thanawi-practice-question-history-v1",all)}
function markQuestionsSeen(form){
 if(!form||!form.steps)return;
 var all=questionHistory(),now=new Date().toISOString(),changed=false;
 form.steps.forEach(function(step){
  if(!step.poolId)return;
  var rec=all[step.poolId]||{status:"seen",attempts:0,exams:{}};
  if(rec.status!=="wrong"&&rec.status!=="correct")rec.status="seen";
  rec.lastSeenAt=now;rec.lastExamId=form.id;rec.exams=rec.exams||{};rec.baseKey=step.baseKey||norm(step.prompt||"");
  all[step.poolId]=rec;changed=true;
 });
 if(changed)saveQuestionHistory(all);
}
function recordQuestionResult(form,step,ok){
 if(!form||!step||!step.poolId||isWrittenStep(step))return;
 var all=questionHistory(),rec=all[step.poolId]||{status:"seen",attempts:0,exams:{}};
 rec.exams=rec.exams||{};
 if(rec.exams[form.id]===undefined){rec.attempts=(rec.attempts||0)+1;rec.exams[form.id]=!!ok}
 else if(rec.exams[form.id]!==!!ok){rec.exams[form.id]=!!ok}
 rec.status=ok?"correct":"wrong";rec.baseKey=step.baseKey||norm(step.prompt||"");
 rec.lastResultAt=new Date().toISOString();rec.lastExamId=form.id;
 all[step.poolId]=rec;saveQuestionHistory(all);
}
function isWrittenStep(step){
 return !!step&&step.kind!=="match"&&step.qtype!=="circle"&&step.qtype!=="truefalse"&&step.qtype!=="match";
}
function recordFormResults(form,evaluation){
 if(!form||!evaluation)return;
 evaluation.results.forEach(function(r){if(r.scored)recordQuestionResult(form,form.steps[r.stepIndex],r.ok)});
}
function correctAnswerFor(step){
 if(step.kind==="match")return step.pairs.map(function(x){return x.left+" ← "+x.right}).join(isEnglishSubject(step.subject)?"; ":"؛ ");
 return step.kind==="exact"?(step.accept&&step.accept[0]||""):step.why;
}
function examPrompt(step){
 var prompt=displayPrompt(step.prompt);
 if(isEnglishSubject(step.subject)){
  prompt=englishPromptText(prompt);
  if(step.qtype==="circle")return /^(circle|choose|which of the following)/i.test(prompt)?prompt:"Circle the correct answer: "+prompt;
  if(step.qtype==="truefalse")return /^(true or false|decide whether)/i.test(prompt)?prompt:"True or false: "+prompt.replace(/^صح أم خطأ:\s*/,"");
  if(step.qtype==="match")return prompt;
  if(step.qtype==="complete")return /^complete/i.test(prompt)?prompt:"Complete: "+prompt;
  return /^(write|answer|complete|choose|circle|which|what|why|where|when|who|how)/i.test(prompt)?prompt:"Write your answer: "+prompt;
 }
 var label=QTYPE_LABELS[step.qtype]||"اكتب";
 if(step.qtype==="circle")return /^ضع دائرة/.test(prompt)?prompt:"ضع دائرة حول الإجابة الصحيحة: "+prompt;
 if(step.qtype==="truefalse")return /^صح أم خطأ|^صح او خطأ/.test(prompt)?prompt:"صح أم خطأ: "+prompt;
 if(step.qtype==="match")return prompt;
 if(prompt.indexOf(label+":")===0||prompt.indexOf(label+" ")===0)return prompt;
 if(step.qtype==="complete"&&/^أكمل/.test(prompt))return prompt;
 if(step.qtype==="enumerate"&&/^عدّد/.test(prompt))return prompt;
 if(step.qtype==="explain"&&/^(اشرح|علّل|بيّن|حلّل|قارن)/.test(prompt))return prompt;
 if(step.qtype==="solve"&&/^(حلّ|طبّق|نفّذ|أعد حل)/.test(prompt))return prompt;
 if(step.qtype==="write"&&/^(اكتب|عرّف|لخّص|طبّق|قارن|اربط|قيّم|ضع)/.test(prompt))return prompt;
 return label+": "+prompt;
}
function isEquationStep(step){
 var text=(step.prompt||"")+" "+(step.why||"")+" "+(step.code||"")+" "+(step.accept?step.accept.join(" "):"");
 return /معادلة|احسب|احتمال|متتابعة|وسطين|متجه|ضرب داخلي|قيمة متوقعة|انحراف|صيغة|طول|مسافة|سعة|مقياس|باقي القسمة|ناتج|حلقة|تتبّع|تتبع/.test(text)||/[0-9٠-٩]\s*[+\-×÷*/=<>]\s*[0-9٠-٩]/.test(text)||/√|⟨|÷|×/.test(text);
}
function sourcePlaceHtml(step,form){
 var source=step.source||(form&&form.source);
 var place=[];
 if(step.origin)place.push("نوع السؤال: "+step.origin);
 if(step.category)place.push(step.category);
 if(step.page)place.push("صفحة "+step.page);
 if(!place.length)return '<p><b>مكان المعلومة:</b> المصدر المسجل لهذه المادة في الموقع؛ ما عندنا صفحة محددة مسجلة لهذا السؤال.</p>';
 return '<p><b>مكان المعلومة:</b> '+esc(place.join(" — "))+(source&&source.url?' — <a href="'+esc(source.url)+'" target="_blank" rel="noopener">افتح المصدر</a>':"")+'</p>';
}
function isEnumerateStep(step){
 if(!step)return false;
 if(step.qtype==="enumerate")return true;
 return /^\s*(عدّد|اذكر|عدد)\s/.test(String(step.prompt||""));
}
function enumerateAnswers(step){
 var out=[],seen={};
 function add(x){x=String(x||"").trim();if(x&&!seen[normAnswer(x)]){seen[normAnswer(x)]=1;out.push(x)}}
 if(step.kind==="match"&&step.pairs)step.pairs.forEach(function(x){add(x.left+" ← "+x.right)});
 else if(step.accept&&step.accept.length)step.accept.forEach(add);
 else{
  (step.keywords||[]).forEach(add);
 }
 if(!out.length&&step.why)add(step.why);
 return out;
}
function sourceToggleHtml(step,form,uid){
 var answers=enumerateAnswers(step);
 var id="source-panel-"+String(uid==null?hashText((form&&form.id||"")+"|"+step.prompt):uid).replace(/[^a-zA-Z0-9_-]/g,"-");
 var icon='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
 var html='<button type="button" class="btn ghost source-toggle" data-source-toggle="'+id+'" aria-expanded="false" aria-controls="'+id+'">'+icon+'<span>المصدر</span></button>';
 html+='<div class="source-panel" id="'+id+'" hidden>';
 html+='<p><b>كل الإجابات الصح المسجلة عندنا لهذا السؤال:</b></p><ol class="source-answers">'+answers.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ol>";
 if(step.why)html+='<p><b>معنى الإجابة في الكتاب/المصدر:</b> '+esc(step.why)+'</p>';
 if(!(step.accept&&step.accept.length)&&step.kind!=="match")html+='<p class="saved">ذي كل النقاط الأساسية المسجلة عندنا لهذا السؤال.</p>';
 html+="</div>";
 return html;
}
function matchChosenList(step,answer){
 var raw=String(answer||"");
 var lines=raw.indexOf("\n")>=0?raw.split(/\n/):raw.split(/؛|;/);
 return step.pairs.map(function(pair,i){return String(lines[i]||"").replace(/^\d+\)\s*/,"").trim()});
}
function correctionLinesHtml(step,result){
 var answer=result&&typeof result.answer==="string"?result.answer:"";
 if(step.kind==="match"){
  var chosenList=matchChosenList(step,answer);
  return '<div class="correction-list">'+step.pairs.map(function(pair,i){
   var chosen=chosenList[i],ok=normAnswer(chosen)===normAnswer(pair.right);
   return '<div class="correction-row '+(ok?"is-correct":"is-wrong")+'"><span class="correction-left">'+(i+1)+") "+esc(pair.left)+'</span><span class="correction-student">'+(ok?'<b class="mark-ok" aria-label="صح">✓</b> ':'<b class="mark-x" aria-label="غلط">✗</b> ')+esc(chosen||"(فارغة)")+'</span>'+(ok?"":'<span class="correct-beside"><b aria-hidden="true">✓</b> الصح: '+esc(pair.right)+'</span>')+'</div>';
  }).join("")+'</div>';
 }
 if(isChoiceQuestion(step)){
  var correct=correctAnswerFor(step),okChoice=normAnswer(answer)===normAnswer(correct);
  /* الخيار المتعدد: يكفي تعليم الجواب الصح في خياراته، دون كتابة «الصح: ...» على الغلط. */
  return '<div class="correction-list"><div class="correction-row '+(okChoice?"is-correct":"is-wrong")+'"><span class="correction-left">إجابتك</span><span class="correction-student">'+(okChoice?'<b class="mark-ok" aria-label="صح">✓</b> ':'<b class="mark-x" aria-label="غلط">✗</b> ')+esc(answer||"(فارغة)")+'</span></div></div>';
 }
 return "";
}

/* طريقة الحل بالتفصيل والتعويض: نفكك تعليل السؤال نفسه إلى معطيات وقانون وتعويض وحساب ونتيجة،
   دون اختراع أرقام أو قوانين من برا المصدر. */
function cleanWhyText(why){return String(why||"").trim().replace(/^طريقة الحل:\s*/,"").replace(/^مو صح بعد\.\s*/,"").replace(/\s+/g," ")}
function isDocumentedWhy(why){return /الإجابة الموثقة|نموذج إجابة الامتحان|علامة نموذج الإجابة/.test(String(why||""))}
function solutionGivens(step){
 var p=String(step.prompt||""),why=String(step.why||""),out=[],m;
 function add(label,val){var t=label+" = "+val;if(val&&out.indexOf(t)<0)out.push(t)}
 if(m=p.match(/كتلته\s*([0-9]+(?:\.[0-9]+)?)\s*kg/))add("m (الكتلة)",m[1]+" kg");
 if(m=p.match(/يتسارع بمقدار\s*([0-9]+(?:\.[0-9]+)?)\s*m\/s²/))add("a (التسارع)",m[1]+" m/s²");
 if(m=p.match(/مقاومة مقدارها\s*([0-9]+(?:\.[0-9]+)?)\s*Ω/))add("R (المقاومة)",m[1]+" Ω");
 if(m=p.match(/فرق جهد\s*([0-9]+(?:\.[0-9]+)?)\s*V(?![a-z])/))add("V (فرق الجهد)",m[1]+" V");
 if(m=p.match(/مسافة\s*([0-9]+(?:\.[0-9]+)?)\s*m(?![a-z\/])/))add("d (المسافة)",m[1]+" m");
 if(m=p.match(/زمن\s*([0-9]+(?:\.[0-9]+)?)\s*s(?![a-z])/))add("t (الزمن)",m[1]+" s");
 if(m=p.match(/كتلتها\s*([0-9]+(?:\.[0-9]+)?)\s*g(?![a-z\/])/))add("m (الكتلة)",m[1]+" g");
 if(m=p.match(/كتلتها المولية\s*([0-9]+(?:\.[0-9]+)?)\s*g\/mol/))add("M (الكتلة المولية)",m[1]+" g/mol");
 if(m=p.match(/مبلغ\s*BD\s*([0-9,]+)/))add("الأصل","BD"+m[1]);
 if(m=p.match(/بفائدة بسيطة\s*([0-9]+(?:\.[0-9]+)?)%/))add("المعدل",m[1]+"%");
 if(m=p.match(/لمدة\s*([0-9]+)\s*سنوات/))add("الزمن",m[1]+" سنوات");
 if(m=p.match(/احتمالاهما\s*([0-9]+(?:\.[0-9]+)?)\s*و\s*([0-9]+(?:\.[0-9]+)?)/)){add("P(A)",m[1]);add("P(B)",m[2])}
 if(m=p.match(/حدها الأول\s*([0-9]+(?:\.[0-9]+)?)\s*وأساسها\s*([0-9]+(?:\.[0-9]+)?)/)){add("a1 (الحد الأول)",m[1]);add("d (الأساس)",m[2])}
 if(m=p.match(/وزنه\s*([0-9]+(?:\.[0-9]+)?)\s*كجم/))add("الوزن",m[1]+" كجم");
 if(m=p.match(/طوله\s*([0-9]+(?:\.[0-9]+)?)\s*سم/)){add("الطول",m[1]+" سم");if(/BMI/.test(why))add("الطول بالمتر",(Number(m[1])/100)+" m")}
 if(m=p.match(/نصف قطرها\s*([0-9]+(?:\.[0-9]+)?)/))add("نصف القطر",m[1]);
 if(m=p.match(/π\s*=\s*([0-9]+(?:\.[0-9]+)?)/))add("π",m[1]);
 if(out.length)return out;
 var units=p.match(/[0-9]+(?:\.[0-9]+)?\s*(?:kg|m\/s²|m\/s|g\/mol|mol|Ω|cm|mm|km|BD|%)/g)||[];
 var seen={};units.forEach(function(u){u=u.replace(/\s+/g," ").trim();if(!seen[u]){seen[u]=1;out.push(u)}});
 return out.length>=2?out.slice(0,4):[];
}
function isFormulaPart(t){
 t=String(t||"").trim();if(!t)return false;
 if(/[\u0600-\u06FF]/.test(t))return true;
 if(/[A-Za-zπ]/.test(t)&&!/[0-9]\s*[×÷*\/+\-]\s*[0-9]/.test(t))return true;
 return false;
}
function isArithmeticPart(t){return /[0-9]/.test(String(t||""))&&/[×÷*\/+\-^²³⁴]/.test(String(t||""))}
function splitSolutionClauses(why){
 var out=[];
 String(why||"").replace(/\.$/,"").split(/[.؛]\s+/).forEach(function(part){
  part.replace(/\s+(?=نحصل على)/g,"، ").replace(/\s+(?=فـ[A-Za-z0-9])/g,"، ").split(/،\s*(?=(?:وبالتعويض|وبذلك|إذن|ثم|فيكون|نحصل على|لذلك|فاللوغاريتم|ومشتقة|ونضيف|وكل حد|ومساواتها|و[A-Za-z]|فـ))/).forEach(function(c){
   c=c.trim().replace(/^فـ(?=[A-Za-z0-9])/,"").replace(/^و(?=[A-Za-z])/,"");if(c)out.push(c);
  });
 });
 return out;
}
function integralSolutionSteps(step,why,L,add){
 var p=String(step.prompt||""),sub={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9"};
 var lower="",upper="",integrand="";
 var m=p.match(/∫\s*([₀-₉⁰¹²³⁴-⁹]+)\s*([₀-₉⁰¹²³⁴-⁹]+)\s*\(([^)]+)\)\s*dx/);
 if(m){lower=m[1].split("").map(function(c){return sub[c]||c}).join("");upper=m[2].split("").map(function(c){return sub[c]||c}).join("");integrand=m[3]}
 else if(m=p.match(/∫\s*من\s*([0-9]+)\s*إلى\s*([0-9]+)\s*لـ?\s*([0-9]*x(?:\s*[+\-]\s*[0-9]+)?)/)){lower=m[1];upper=m[2];integrand=m[3]}
 if(!integrand)return false;
 var fm=why.match(/الدالة الأصلية(?: هي)?\s*([^،.]+)/);
 if(!fm)return false;
 var F=fm[1].trim(),ans=correctAnswerFor(step);
 add(L.law,"∫ من "+lower+" إلى "+upper+" لـ ("+integrand+") dx");
 add("الدالة الأصلية","F(x) = "+F);
 add(L.sub,"F("+upper+") − F("+lower+") = ("+F.replace(/x/g,"("+upper+")")+") − ("+F.replace(/x/g,"("+lower+")")+")");
 if(ans)add(L.result,ans);
 return true;
}
function solutionSteps(step){
 if(!step||step.kind==="match")return null;
 var why=cleanWhyText(step.why);
 if(!why||isDocumentedWhy(why))return null;
 var en=isEnglishSubject(step.subject);
 var L=en?{given:"Given",law:"Rule",sub:"Substitute",calc:"Calculate",result:"Answer",idea:"Reasoning"}
         :{given:"المعطيات",law:"القانون",sub:"التعويض",calc:"الحساب",result:"النتيجة",idea:"الفكرة"};
 var steps=[];
 function add(label,text){
  text=String(text||"").trim().replace(/[.،]$/,"");
  if(text&&!steps.some(function(s){return s.label===label&&s.text===text}))steps.push({label:label,text:text});
 }
 var givens=solutionGivens(step);
 if(givens.length)add(L.given,givens.join(en?"; ":"، "));
 if(integralSolutionSteps(step,why,L,add))return steps.length>=3?steps:null;
 var clauses=splitSolutionClauses(why),sawCalc=false;
 clauses.forEach(function(clause){
  var parts=clause.split(/\s*(?:=|≈)\s*/).map(function(x){return x.trim()}).filter(Boolean);
  if(parts.length<2){
   if(clause.length>=8)add(L.idea,clause.replace(/^لأن\s*/,""));
   if(isArithmeticPart(clause))sawCalc=true;
   return;
  }
  sawCalc=true;
  var note="",last=parts[parts.length-1];
  var nm=last.match(/^([^،]+)،\s*(.+)$/);
  if(nm&&/[0-9]/.test(nm[1])&&/[\u0600-\u06FF]/.test(nm[2])){parts[parts.length-1]=nm[1].trim();note=nm[2].trim()}
  else{
   var tm=last.match(/^([0-9]+(?:\.[0-9]+)?(?:\s*(?:[A-Za-z%°²³]+(?:\/[A-Za-z²³]+)?))?)\s+([\u0600-\u06FF].*)$/);
   if(tm&&!(tm[2].indexOf("/")>=0&&!/\s/.test(tm[2]))){parts[parts.length-1]=tm[1].trim();note=tm[2].trim()}
  }
  var first=parts[0],intro="",lhs=first,colon=first.lastIndexOf(":");
  if(colon>0){intro=first.slice(0,colon).trim();lhs=first.slice(colon+1).trim()}
  else{
   var bm=first.match(/^(?:لأن|لان)\s+(.+)$/);
   if(bm)lhs=bm[1].trim();
   else{
    var lm=first.match(/^(.+?)\s+([A-Za-z][A-Za-z0-9_]*(?:\([^)]*\))?|[A-Za-z]\s*[·×]\s*[A-Za-z])$/);
    if(lm&&/[\u0600-\u06FF]/.test(lm[1])){intro=lm[1].trim();lhs=lm[2].trim()}
   }
  }
  var rest=parts.slice(1),formula="",subParts=rest;
  if(rest.length>=2&&isFormulaPart(rest[0])){formula=rest[0];subParts=rest.slice(1)}
  else if(rest.length===1&&isFormulaPart(rest[0])&&!/^[0-9]/.test(rest[0])&&!/^(?:BD|BHD|£|\$)\s*[0-9]/.test(rest[0])&&!/[0-9]\s*[×÷*\/+\-]\s*[0-9]/.test(rest[0])){formula=rest[0];subParts=[]}
  var introPrefix="";
  if(intro&&/نحصل على|فيكون/.test(intro))intro="";
  if(formula)add(L.law,(intro?intro+": ":"")+lhs+" = "+formula);
  else if(intro&&intro.split(/\s+/).length<=2)introPrefix=intro+" ";
  else if(intro)add(L.idea,intro);
  if(formula&&subParts.length===1&&givens.length){
   var derived=formula.replace(/\)\s*\(/g,")×(");
   givens.forEach(function(g){
    var gv=g.split(" = "),sym=gv[0].split(" ")[0];
    if(sym&&gv[1])derived=derived.split(sym).join(gv[1].replace(/\s*(?:سنوات|كجم|سم)$/,""));
   });
   if(derived!==formula&&/[0-9]/.test(derived)){
    add(L.sub,lhs+" = "+derived);
    add(L.calc,derived+" = "+subParts[0]);
   }
  }
  if(subParts.length){
   var result=subParts[subParts.length-1],subs=subParts.slice(0,-1);
   if(subs.length){
    var lhsIsExpr=isArithmeticPart(lhs)&&!/[A-Za-z\u0600-\u06FF]/.test(lhs);
    add(lhsIsExpr?L.calc:L.sub,introPrefix+lhs+" = "+subs[0]);
    subs.forEach(function(expr,i){
     var next=subs[i+1]||result;
     if(expr!==next)add(L.calc,expr+" = "+next);
    });
    add(L.result,lhsIsExpr?result:lhs+" = "+result);
   }else if(isArithmeticPart(lhs)){
    add(L.calc,lhs+" = "+result);
    add(L.result,result);
   }else{
    add(L.result,lhs+" = "+result);
   }
  }
  if(note)add(L.idea,note);
 });
 var ans=correctAnswerFor(step);
 if(/^(صح|خطأ|خطا|True|False)$/.test(String(ans||"").trim()))ans="";
 var ansCore=(String(ans||"").match(/[0-9]+(?:\.[0-9]+)?/)||[])[0];
 var lastText=steps.length?steps[steps.length-1].text:"";
 if(sawCalc&&ans&&steps.length&&normAnswer(lastText).replace(/\s+/g,"").indexOf(normAnswer(ans).replace(/\s+/g,""))<0&&!(ansCore&&steps.some(function(s){return s.label===L.result&&s.text.indexOf(ansCore)>=0})))add(L.result,ans);
 if(steps.length<2)return null;
 if(!sawCalc&&clauses.length<2)return null;
 return steps;
}
function solutionTextHtml(text){
 var t=String(text||"");
 var arabicWords=t.match(/[\u0600-\u06FF]{3,}/g)||[];
 var math=/[=×÷√⟨⟩π^]/.test(t);
 if(math&&arabicWords.length<=2)return '<span class="solution-math">'+esc(t)+'</span>';
 return '<bdi>'+esc(t)+'</bdi>';
}
function detailedSolutionHtml(step,force){
 var steps=solutionSteps(step);
 if(!steps)return "";
 var en=isEnglishSubject(step.subject);
 var hasSub=steps.some(function(s){return s.label==="التعويض"||s.label==="Substitute"});
 var hasCalc=steps.some(function(s){return s.label==="التعويض"||s.label==="الحساب"||s.label==="Substitute"||s.label==="Calculate"});
 if(!force&&!hasCalc)return "";
 var title=en?(hasSub?"Detailed solution with substitution":"Detailed solution"):(hasSub?"طريقة الحل بالتفصيل والتعويض":"طريقة الحل بالتفصيل");
 return '<div class="solution-detail"><p class="solution-title">'+esc(title)+'</p><ol class="solution-steps">'
  +steps.map(function(s){
    var isResult=s.label==="النتيجة"||s.label==="Answer";
    return '<li'+(isResult?' class="is-result"':"")+'><span class="solution-label">'+esc(s.label)+':</span><span class="solution-text">'+solutionTextHtml(s.text)+'</span></li>';
   }).join("")
  +'</ol></div>';
}

function answerRevealHtml(step,form,result,uid){
 var equation=isEquationStep(step);
 if(isEnumerateStep(step)){
  var list='<div class="feedback neutral" style="display:block">';
  list+='<p>إجابات سؤال «عدّد / اذكر» الصح مخفية خلف زر «المصدر» تحت؛ اضغطه عشان تطلع لك كلها.</p>';
  list+=sourceToggleHtml(step,form,uid);
  list+='</div>';
  return list;
 }
 if(isWrittenStep(step)){
  var written='<div class="feedback neutral" style="display:block">';
  written+='<div class="correction-list"><div class="correction-row written-correct"><span class="correction-left">الصح صوب إجابتك</span><span class="correct-beside"><b aria-hidden="true">✓</b> '+esc(correctAnswerFor(step))+'</span></div></div>';
  var detailedWritten=detailedSolutionHtml(step,equation);
  if(detailedWritten)written+=detailedWritten;
  else if(equation&&step.why&&!isDocumentedWhy(step.why))written+='<p><b>طريقة الحل:</b> '+esc(step.why)+'</p>';
  else if(!equation&&step.why&&step.why!==correctAnswerFor(step))written+='<p><b>معنى الإجابة:</b> '+esc(step.why)+'</p>';
  if(step.kind==="exact"){
   var writtenForms=acceptedForms(step);
   if(writtenForms.length>1)written+='<p><b>صيغ كتابة للجواب:</b> '+writtenForms.map(esc).join(" &nbsp;/&nbsp; ")+'</p>';
  }
  written+='</div>';
  return written;
 }
 /* التصحيح فوق على السؤال نفسه يكفي: تحت لا تكرار للترتيب ولا مصدر/مكان معلومة. */
 var extra="";
 var detailedChoice=step.kind!=="match"?detailedSolutionHtml(step,equation):"";
 if(detailedChoice)extra+=detailedChoice;
 else if(equation&&step.kind!=="match"&&step.why&&!isDocumentedWhy(step.why))extra+='<p><b>طريقة الحل:</b> '+esc(step.why)+'</p>';
 else if(step.why&&step.kind!=="match"&&!isChoiceQuestion(step))extra+='<p><b>معنى الإجابة:</b> '+esc(step.why)+'</p>';
 if(!extra)return "";
 return '<div class="feedback '+(result.ok?"ok":"no")+'" style="display:block">'+extra+'</div>';
}
function evaluateMission(mission,answers){
 var results=mission.steps.map(function(step,i){
  var answer=answers&&typeof answers[i]==="string"?answers[i]:"";
  if(isWrittenStep(step)){
   return{stepIndex:i,answer:answer,ok:null,scored:false,msg:step.why,correct:correctAnswerFor(step)};
  }
  var checked=checkStep(step,answer);
  return{stepIndex:i,answer:answer,ok:!!checked.ok,scored:true,msg:checked.msg,correct:correctAnswerFor(step)};
 });
 var scored=results.filter(function(r){return r.scored});
 var correct=scored.filter(function(r){return r.ok}).length;
 var errors=scored.length-correct;
 return{results:results,correct:correct,errors:errors,total:scored.length,writtenTotal:results.length-scored.length,percent:scored.length?Math.round(correct/scored.length*100):0};
}
function mistakes(){var m=storageGet("thanawi-practice-mistakes-v2",[]);var old=storageGet("thanawi-tech-mistakes",[]);old.forEach(function(x){if(!m.some(function(y){return y.key===x.key}))m.push(x)});return m}
function saveSubmittedMistakes(mission,evaluation,submittedAt){
 var m=mistakes();
 evaluation.results.forEach(function(r){
  if(!r.scored||r.ok)return;
  var step=mission.steps[r.stepIndex],key=mission.id+"|"+r.stepIndex+"|"+submittedAt;
  if(m.some(function(x){return x.key===key}))return;
  m.push({key:key,sub:mission.subject,title:mission.title,q:step.prompt,answer:r.answer,correct:r.correct,msg:r.msg,submittedAt:submittedAt});
 });
 storageSet("thanawi-practice-mistakes-v2",m);renderNotebook();
}
function subjectByCode(code){return PRACTICE_SUBJECTS.find(function(s){return s.code===code})}
function displayPrompt(prompt){return String(prompt||"").replace(/^الخطوة\s*\d+\s*[—-]\s*/,"")}
/* السهل: طريقته مبسطة — تذكر مباشر وخطوة واحدة. الصعب: لطالب مختم المنهج من قلب — تطبيق وتحليل وخطوات وتراكيب. */
function difficultyScore(q){
 var prompt=String(q.prompt||""),score=30;
 if(prompt.length>180)score+=18;else if(prompt.length>110)score+=10;else if(prompt.length<55)score-=12;
 if(/استنتج|قارن|علّل|علل|فسّر|فسر|برّر|برر|حلّل|حلل|اكتشف الخطأ|صحّح|صحح|تتبّع|تتبع|ناقش|قيّم|قيم/.test(prompt))score+=22;
 if(/احسب|حلّ|حل |أوجد|اوجد|استخرج|طبّق|طبق/.test(prompt))score+=10;
 if(/إذا|اذا|عندما|بينما|ثم|بعد ذلك|في ضوء/.test(prompt))score+=8;
 if((prompt.match(/[0-9٠-٩]+/g)||[]).length>=3)score+=10;
 if(/____|أكمل|اكمل/.test(prompt))score-=6;
 if(/^(ما|من|متى|أين|عرّف|عرف|اذكر|سمِّ|سم )/.test(prompt.trim()))score-=8;
 if(q.qtype==="write"||q.qtype==="solve"||q.qtype==="explain"||q.qtype==="enumerate")score+=14;
 if(q.qtype==="match")score+=6;
 if(q.qtype==="truefalse"&&q.accept&&normAnswer(q.accept[0])==="خطا")score+=10;
 if(Array.isArray(q.options)&&q.options.length){
  var lens=q.options.map(function(o){return String(o).length});
  if(Math.max.apply(null,lens)>55)score+=8;
 }
 if(q.graph)score+=8;
 if(q.code)score+=8;
 if(q.difficulty==="hard"||q.difficulty==="صعب")score+=12;
 if(q.difficulty==="easy"||q.difficulty==="سهل")score-=12;
 return Math.max(0,Math.min(100,score));
}
function classifyDifficulty(q){
 var s=difficultyScore(q);
 return s<36?"easy":s>=58?"hard":"normal";
}
function difficultyFor(mission,step,index){
 if(step.difficulty)return step.difficulty;
 if(step.kind==="match")return "normal";
 if(mission.kind!=="تدريب دقيق")return index===0?"easy":index===1?"normal":"hard";
 var text=mission.title+" "+step.prompt;
 if(/اكتشف الخطأ|صحّح|صحح|تتبّع|تتبع/.test(text)||mission.steps.length>1||String(step.accept&&step.accept[0]||"").length>28)return "hard";
 if(step.code||/أكمل|اكمل|نفّذ|نفذ|احسب|حدّد|حدد/.test(text))return "normal";
 return "easy";
}
/* دمج الدروس المتشابهة والمكررة: تنظيف العنوان من الترقيم وذيول الخطة،
   ودمج المكرر والمتقارب (مثل «تاريخ التصنيف» و«التصنيف الحديث»)،
   والعناوين الناقصة مثل «الثاني» تُدمج في الدرس الذي بعدها. */
var LESSON_GENERIC={"مدخل":1,"علم":1,"الى":1,"في":1,"من":1,"على":1,"عن":1,"الدرس":1,"الفصل":1,"الوحده":1,"مقدمه":1,"تمهيد":1,"lesson":1,"unit":1,"chapter":1,"part":1};
var LESSON_MODIFIERS={"تاريخ":1,"حديث":1,"قديم":1,"تركيب":1,"تنظيم":1,"مقدمه":1,"مدخل":1,"اساسي":1,"اساسيه":1,"عام":1,"عامه":1,"خاص":1,"اول":1,"ثاني":1,"ثالث":1,"رابع":1,"خامس":1,"سادس":1};
function cleanLessonTitle(title){
 var t=String(title||"").trim();
 /* ذيول خطط الدروس الرسمية وبيانات الطبعة ليست من اسم الدرس المطلوب */
 t=t.replace(/\s*م?20[0-9]{2}[-/]20[0-9]{2}.*$/,"").replace(/\s*وزارة التبية.*$/,"").replace(/\s*الطبعة المعتمدة.*$/,"").replace(/\s*الفصل العلمي المطلوب.*$/,"").replace(/\s*العلمي المطلوب في مقررات.*$/,"").replace(/\s*الما\\+\s*ة.*$/,"").replace(/\s*الما\\+\s*[0-9]*\s*$/,"");
 t=t.replace(/\s*(?:لتعليم|للتعليم)\s+الثانوي.*$/,"").replace(/\s*[-–—]\s*الفصل\s+(?:الأول|الاول|الثاني).*$/,"").replace(/\s*من\s+العام\s+الدراس.*$/,"");
 /* إصلاح تشوهات استخراج عناوين الدروس المطلوبة من خطط edunet */
 var fixes=[[/الواليات/g,"الولايات"],[/املبادالت/g,"المبادلات"],[/املبادئ/g,"المبادئ"],[/التالوة/g,"التلاوة"],[/ملشروعي/g,"لمشروعي"],[/فضيلة الكالم/g,"فضيلة الكلام"],[/البالغية/g,"البلاغية"],[/العالقات/g,"العلاقات"],[/ململكة/g,"لمملكة"],[/الإعالمي/g,"الإعلامي"],[/لالنفتاح/g,"للانفتاح"],[/املسنون/g,"المسنون"],[/التفاعالت/g,"التفاعلات"],[/املركبات/g,"المركبات"],[/موالت/g,"مولات"],[/التمثيالت/g,"التمثيلات"],[/الور اثية/g,"الوراثية"],[/الور اثة/g,"الوراثة"],[/غيراملعدية/g,"غير المعدية"],[/اختبارعملي/g,"اختبار عملي"],[/المخاطرودور/g,"المخاطر ودور"],[/التيارالرومنس ي/g,"التيار الرومانسي"],[/الرومنس ي/g,"الرومانسي"],[/الن ظامون/g,"النظامون"],[/تيارالو اقعية/g,"تيار الواقعية"],[/التأخيرفي/g,"التأخير في"],[/قانونيوتن/g,"قانون نيوتن"],[/الجهازال/g,"الجهاز ال"],[/جهازال/g,"جهاز ال"],[/التكاثرفي/g,"التكاثر في"],[/والوالدة/g,"والولادة"],[/الوالدة/g,"الولادة"],[/عناصرالفن/g,"عناصر الفن"],[/السياس ي/g,"السياسي"],[/الدراس ي/g,"الدراسي"],[/أساس ي/g,"أساسي"],[/التنفس ي/g,"التنفسي"]];
 fixes.forEach(function(f){t=t.replace(f[0],f[1])});
 /* ترقيم أجزاء الدرس: «( )1الخدمات» تصير «(1): الخدمات» */
 t=t.replace(/\(\s*:?\s*\)\s*([0-9٠-٩]+)\s*و\s*\(\s*:?\s*\)\s*([0-9٠-٩]+)/g,"($1) و($2)");
 t=t.replace(/\(\s*:?\s*\)\s*([0-9٠-٩]+)\s*(?=[\u0600-\u06FF])/g,"($1): ");
 t=t.replace(/\(\s*:?\s*\)\s*([0-9٠-٩]+)\s*$/g,"($1)");
 t=t.replace(/\(\s*:?\s*\)/g,"").replace(/\s*:\s*:/g,":").replace(/\s+([،.:؟])/g,"$1");
 t=t.replace(/^\s*(?:الدرس\s*)?[0-9٠-٩]+\s*[-–—.]\s*[0-9٠-٩]*\s*/,"").replace(/^\s*[0-9٠-٩]+\s*[-–—]\s*/,"").replace(/^\s*[0-9٠-٩]+(?=[\u0600-\u06FF])/,"");
 t=t.replace(/\s*[0-9٠-٩]+\s*[–-]\s*[0-9٠-٩]+\s*$/,"").replace(/\s+/g," ").trim();
 return t;
}
function lessonTokens(title){
 var seen={},out=[];
 norm(cleanLessonTitle(title)).split(/\s+/).forEach(function(w){
  w=w.replace(/^ال/,"");
  if(w.length>=3&&!LESSON_GENERIC[w]&&!/^[0-9]+$/.test(w)&&!seen[w]){seen[w]=1;out.push(w)}
 });
 return out;
}
function isFragmentLesson(title){
 var t=norm(cleanLessonTitle(title)).replace(/^ال/,"");
 return /^(اول|ثاني|ثالث|رابع|خامس|سادس|سابع|ثامن|تاسع|عاشر)$/.test(t)||/^(الفصل|الوحده|الجزء|الباب)\s+(اول|ثاني|ثالث|رابع|خامس|سادس)$/.test(norm(cleanLessonTitle(title)));
}
function lessonsSimilar(a,b){
 var ta=lessonTokens(a),tb=lessonTokens(b);
 if(!ta.length||!tb.length)return norm(cleanLessonTitle(a))===norm(cleanLessonTitle(b))&&!!norm(cleanLessonTitle(a));
 var inter=ta.filter(function(x){return tb.indexOf(x)>=0});
 if(!inter.length)return false;
 if(inter.length===Math.min(ta.length,tb.length))return true;
 var restA=ta.filter(function(x){return inter.indexOf(x)<0}),restB=tb.filter(function(x){return inter.indexOf(x)<0});
 return restA.every(function(x){return LESSON_MODIFIERS[x]})&&restB.every(function(x){return LESSON_MODIFIERS[x]});
}
function mergePages(a,b){
 var seen={},out=[];
 String(a||"").split(/[،,]/).concat(String(b||"").split(/[،,]/)).forEach(function(p){
  p=p.trim();if(p&&!seen[p]){seen[p]=1;out.push(p)}
 });
 out.sort(function(x,y){return (parseInt(x,10)||0)-(parseInt(y,10)||0)});
 return out.join("، ");
}
function examUnits(subject){
 /* كل درس بروحه كما في الخطة المطلوبة، دون دمج المتشابه أو الناقص.
    التكرار الحرفي نفسه بالعنوان والصفحات يظهر مرة وحدة. */
 var out=[],seen={};
 (subject.lessons||[]).forEach(function(lesson,i){
  var title=cleanLessonTitle(lesson.title);
  if(!title)return;
  var key=norm(title)+"|"+(lesson.pages||"");
  if(seen[key])return;
  seen[key]=1;
  out.push({id:subject.code+"|lesson|"+i,title:title,pages:lesson.pages||"",unit:lesson.unit||"",aliases:[title],questions:0});
 });
 if(!out.length)out.push({id:subject.code+"|lesson|all",title:"دروس المادة",pages:"",unit:"",aliases:["دروس المادة"],questions:0});
 return out;
}
/* مفاهيم محتوى الدرس: تربط السؤال بدرسه من مضمونه في الامتحانات
   السابقة والمذكرات والكتاب، لا من اسم ملف أو عنوان درس. */
var LESSON_CONCEPTS={
 "احياء":["خصائص الحياة","مستويات التنظيم","نظرية الخلية","اتزان داخلي","تكيف","biology","خلايا","مخلوقات حية"],
 "طبيعه":["فرضية","تجربة","ملاحظة","استقصاء","مجموعة تجريبية","مجموعة ضابطة","متغير","تحليل البيانات","قياس متري","وحدة النظام الدولي","لاحظ"],
 "طرائقه":["فرضية","تجربة","ملاحظة","استقصاء","مجموعة تجريبية","مجموعة ضابطة","متغير","تحليل البيانات","قياس متري","وحدة النظام الدولي","لاحظ"],
 "تصنيف":["تصنيف","يصنف","صنف","مملكة","ممالك","لينيوس","ارسطو","أرسطو","تسمية ثنائية","اسم علمي","الاسم العلمي","النوع","طلائعيات","طالئعيات","فطريات","فوق المملكة","مصنفات","لاتينية"],
 "بكتيريا":["بكتيريا","بوغ","جراثيم داخلية","محفظة","بدائية النوى","ببتيدوجلايكان","ببتيدوجاليكان","عقد جذرية","تثبيت النيتروجين","تثبيت غاز النيتروجين"],
 "فيروسات":["فيروس","بريون","ارتجاعية","نسخ عكسي","ايدز","hiv","زكام","جدري","حصبة"],
 "بريونات":["بريون","فيروس","جنون البقر"],
 "تكاثر":["تكاثر","هرمونات","غدة تناسلية","امشاج","أمشاج","جسم قطبي","جسم اصفر","الجسم الأصفر","خلايا جنسية","صفات ثانوية","بلوغ","بربخ","اخصاب","إخصاب"],
 "جنين":["جنين","مشيمة","حمل","موجات فوق صوتية","ممبار","كوريوني","اغشية","أغشية"],
 "ولاده":["جنين","مشيمة","حمل","ولادة"],
 "هرم":["هرم","شيخوخة"],
 "خلية":["خلية","خلايا","نظرية الخلية"],
 "وراثه":["وراثة","وراثي","زيجوت","dna","كروموسوم","جين"],
 "جهاز":["جهاز"],
 "حركه":["حركة","سرعة","تسارع","مقذوف"],
 "كهربائيه":["كهرباء","تيار","جهد","مقاومة","دائرة"],
 "مغناطيسيه":["مغناطيس","حث"],
 "احماض":["حمض","احماض","قاعدة","قواعد","ph"],
 "قواعد":["قاعدة","قواعد","حمض"],
 "متتابعات":["متتابعة","متتابعات","حد نوني","اساس","فرق مشترك"],
 "متسلسلات":["متسلسلة","مجموع"],
 "احتمال":["احتمال","احتمالات"],
 "لوغاريتمات":["لوغاريتم","لوغاريتمات"],
 "دوال":["دالة","دوال","f(x)"],
 "مشتقه":["مشتقة","اشتقاق","نقطة حرجة"],
 "تكامل":["تكامل","مشتقة عكسية"],
 "مثلثيه":["مثلثية","جا","جتا","ظا","sin","cos","tan"],
 "متجهات":["متجه","متجهات","ضرب داخلي"],
 "سكان":["سكان","سكاني","هجرة","هجرات"],
 "مناخ":["مناخ","حرارة","امطار","أمطار"],
 "زراعه":["زراعة","زراعي","محصول","تربة"],
 "حرب":["حرب","معركة"],
 "اقتصاد":["اقتصاد","سوق","طلب","عرض","تضخم","بطالة"],
 "محاسبه":["محاسبة","قيود","ميزانية","اصول","خصوم"]
};
function lessonIdForQuestion(subject,q,units){
 if(!subject.lessons||!subject.lessons.length)return units[0].id;
 /* صفحة السؤال داخل صفحات الدرس = أقوى ربط، يفتح دروسًا كانت مقفلة */
 if(q.page){
  var byPage=units.filter(function(u){
   var m=String(u.pages||"").match(/(\d+)\D+(\d+)/);
   return m&&q.page>=+m[1]&&q.page<=+m[2];
  });
  if(byPage.length===1)return byPage[0].id;
 }
 var promptText=norm((q.prompt||"")+" "+(q.accept||[]).join(" ")+" "+(q.options||[]).join(" ")+" "+(q.pairs?q.pairs.map(function(p){return p.left+" "+p.right}).join(" "):"")+" "+(q.contextTitle||""));
 var whyText=norm(q.why||"");
 var best="",bestScore=0;
 units.forEach(function(u){
  var score=0,seen={};
  (u.aliases||[u.title]).forEach(function(alias){
   lessonTokens(alias).forEach(function(tok){
    if(seen[tok])return;seen[tok]=1;
    var stem=tok.length>5?tok.slice(0,tok.length-2):tok;
    if(promptText.indexOf(tok)>=0)score+=3;
    else if(stem.length>=4&&promptText.indexOf(stem)>=0)score+=2;
    else if(whyText.indexOf(tok)>=0||(stem.length>=4&&whyText.indexOf(stem)>=0))score+=1;
    (LESSON_CONCEPTS[tok]||[]).forEach(function(concept){
     var c=norm(concept);
     if(promptText.indexOf(c)>=0)score+=2;
     else if(whyText.indexOf(c)>=0)score+=1;
    });
   });
  });
  if(score>bestScore){bestScore=score;best=u.id}
 });
 return best;
}
function selectedUnitIds(subject){
 var units=examUnits(subject);
 var saved=selectedUnitsBySubject[subject.code];
 if(!Array.isArray(saved))return null;
 var valid={};units.forEach(function(u){valid[u.id]=1});
 var kept=saved.filter(function(id){return valid[id]});
 return kept.length?kept:(saved.length?null:[]);
}
function selectedLessonCount(subject){
 if(!subject||!subject.sourced)return 0;
 var unitIds=selectedUnitIds(subject);
 return Array.isArray(unitIds)?unitIds.length:examUnits(subject).length;
}
function canGoPage(page){
 var subject=subjectByCode(selectedCode);
 if(page===1)return true;
 if(!subject||!subject.sourced)return false;
 if(page===2)return true;
 if(page===3)return selectedLessonCount(subject)>0&&bankCounts(subject,selectedUnitIds(subject),"all").mixed>0;
 if(page===4)return !!(activeExam&&activeExam.subject===subject.code);
 return false;
}
function saveWizard(){
 storageSet("thanawi-practice-wizard-v1",{page:currentPage,selectedCode:selectedCode});
}
function updateWizardUI(){
 var title=document.getElementById("wizardTitle"),progress=document.getElementById("wizardProgress"),steps=document.getElementById("wizardSteps");
 if(title)title.textContent=WIZARD_PAGES[currentPage-1];
 if(progress)progress.textContent="خطوة "+currentPage+" من 4";
 if(steps){
  steps.innerHTML=WIZARD_PAGES.map(function(label,i){
   var page=i+1;
   return '<button class="wizard-step'+(page===currentPage?" active":page<currentPage?" done":"")+'" data-wizard-page="'+page+'" '+(canGoPage(page)?"":"disabled")+(page===currentPage?' aria-current="step"':"")+"><b>"+page+"</b>"+label+"</button>";
  }).join("");
  Array.prototype.forEach.call(steps.querySelectorAll("[data-wizard-page]"),function(b){
   b.onclick=function(){setPage(+b.getAttribute("data-wizard-page"))};
  });
 }
 var subject=subjectByCode(selectedCode),choice=document.getElementById("subjectChoice"),next=document.getElementById("toLessons");
 if(choice)choice.innerHTML=subject&&!subject.sourced?"ما لها أسئلة بعد.":"";
 if(next){next.disabled=!canGoPage(2);next.onclick=function(){setPage(2)}}
 var backSettings=document.getElementById("backToSettings"),newSubject=document.getElementById("newExamSubject");
 if(backSettings)backSettings.onclick=function(){setPage(3)};
 if(newSubject)newSubject.onclick=function(){setPage(1)};
 saveWizard();
}
function setPage(page,scroll){
 page=Math.max(1,Math.min(4,Math.floor(+page||1)));
 while(page>1&&!canGoPage(page))page--;
 currentPage=page;
 var show=function(id,visible){var el=document.getElementById(id);if(el)el.hidden=!visible};
 show("stats",page===1);
 show("subjectPage",page===1);
 show("examBuilder",page===2||page===3);
 show("examNav",page===4);
 show("workspace",page===4);
 show("notebook",false);
 var startBar=document.getElementById("settingsStartBar");if(startBar)startBar.classList.toggle("show",page===3);
 if(page===2||page===3)renderExamBuilder();
 if(page===4){renderWorkspace();renderNotebook()}
 updateWizardUI();
 if(scroll!==false){
  var wizard=document.querySelector(".wizard");
  if(wizard)wizard.scrollIntoView({behavior:"smooth",block:"start"});
 }
}
var basePoolCache={};
function baseQuestionPool(subject){
 if(basePoolCache[subject.code])return basePoolCache[subject.code];
 var pool=[],seen={};
 missionsFor(subject).forEach(function(mission){
  mission.steps.forEach(function(step,index){
   var copy={};Object.keys(step).forEach(function(k){copy[k]=step[k]});
   copy.subject=mission.subject;
   if(isEnglishSubject(mission.subject))normalizeEnglishStep(copy);
   copy.difficulty=difficultyFor(mission,step,index);
   copy.contextTitle=mission.title;
   copy.contextKind=mission.kind;
   copy.source=step.source||mission.source;
   copy.poolId=mission.id+"|"+index;
   copy.unitId=mission.id;
   copy.baseKey=copy.baseKey||norm(copy.prompt||"")+"|"+norm(copy.code||"")+(copy.kind==="match"?"|"+norm(copy.accept&&copy.accept[0]||""):"");copy.contentKey=copy.contentKey||copy.baseKey;
   var semantic=norm(copy.contextTitle)+"|"+copy.baseKey+"|"+norm(examPrompt(copy))+"|"+(copy.qtype||copy.kind)+"|"+norm(copy.accept&&copy.accept[0]||"");
   if(seen[semantic])return;
   seen[semantic]=1;copy.semanticKey=semantic;pool.push(copy);
  });
 });
 /* خيار متعدد بجانب الكتابة: نسخة ضع دائرة من كل سؤال دقيق/إكمال/معادلة جوابه معروف من مصدره، والمشتتات أجوبة المادة نفسها أو أرقام قريبة محسوبة. */
 var answerPool=[];
 pool.forEach(function(q){if(q.kind==="exact"&&q.accept&&q.accept[0]&&String(q.accept[0]).length<=42)answerPool.push(q.accept[0])});
 var mcq=[],replacedWritten={};
 pool.forEach(function(q){
  if(q.kind!=="exact"||q.qtype==="circle"||q.origin||!q.accept||!q.accept[0])return;
  var correct=String(q.accept[0]);if(correct.length>42)return;
  var distractors=[];
  if(/^(نعم|لا)$/.test(normAnswer(correct)))distractors=[normAnswer(correct)==="نعم"?"لا":"نعم"];
  else{
   var nv=numericValue(correct);
   if(nv!==null&&/^-?[0-9.]+%?$/.test(correct.trim())){
    var stepSize=Math.abs(nv)<=1?0.1:(Math.abs(nv)>=100?10:1);
    [nv+stepSize,nv-stepSize,nv*2,nv/2,-nv,nv+2*stepSize].forEach(function(c){
     if(distractors.length>=3)return;
     var s=fmtNum(Math.round(c*10000)/10000);
     if(Math.abs(nv)<=1&&(c<0||c>1))return;
     if(Math.abs(c-nv)>1e-9&&distractors.indexOf(s)<0)distractors.push(s);
    });
   }else{
    var cands=shuffledDeterministic(answerPool.filter(function(a){return normAnswer(a)!==normAnswer(correct)}),subject.code+"|mcq|"+q.prompt);
    cands.sort(function(a,b){
     function score(x){var s=0;if(/[0-9]/.test(x)===/[0-9]/.test(correct))s+=2;if(x.indexOf("=")>=0===correct.indexOf("=")>=0)s+=2;if(/[\u0600-\u06FF]/.test(x)===/[\u0600-\u06FF]/.test(correct))s+=1;s-=Math.min(3,Math.abs(x.length-correct.length)/12);return s}
     return score(b)-score(a);
    });
    cands.forEach(function(a){if(distractors.length<3&&!distractors.some(function(d){return normAnswer(d)===normAnswer(a)}))distractors.push(a)});
   }
  }
  if(distractors.length<1)return;
  var copy={};Object.keys(q).forEach(function(k){copy[k]=q[k]});
  copy.qtype="circle";
  copy.options=shuffledDeterministic([correct].concat(distractors),q.prompt+"|mcq-options");
  copy.poolId=q.poolId+"|mcq";
  copy.semanticKey=q.semanticKey+"|mcq";
  copy.baseKey=(q.contentKey||q.baseKey)+"|circle";
  copy.contentKey=q.contentKey||q.baseKey;
  mcq.push(copy);
  /* صح وخطأ من نفس محتوى السؤال: عبارة صحيحة أو خاطئة بمشتت من المصدر نفسه. */
  var stmt2=statementVariant({prompt:q.prompt,answer:correct,options:copy.options});
  var imperative=/^(اكتب|تتبّع|تتبع|احسب|نفّذ|نفذ|حدّد|حدد|اكتشف|صحّح|صحح|أكمل|اكمل)/.test(String(q.prompt||"").trim());
  if(stmt2&&stmt2.wrongOptions.length&&(!imperative||q.code)){
   var makeFalse2=hashText(subject.code+"|tf|"+q.prompt)%2===1;
   var tf={};Object.keys(q).forEach(function(k){tf[k]=q[k]});
   var englishTf=isEnglishSubject(subject.code);
   tf.qtype="truefalse";tf.options=englishTf?["True","False"]:["صح","خطأ"];tf.accept=[englishTf?(makeFalse2?"False":"True"):(makeFalse2?"خطأ":"صح")];
   tf.prompt=(englishTf?"True or false: ":"صح أم خطأ: ")+(q.code?(englishTf?"The output of the code is ":"ناتج الكود هو ")+(makeFalse2?stmt2.wrongOptions[0]:correct):(makeFalse2?stmt2.wrongOptions[0]:stmt2.answer));
   tf.why=englishTf?((makeFalse2?"False. Correct: "+stmt2.answer+". ":"True. ")+(q.why||"")):((makeFalse2?"العبارة خطأ. الصح: "+(q.code?"ناتج الكود هو "+correct:stmt2.answer)+". ":"العبارة صح. ")+(q.why||""));
   tf.difficulty=makeFalse2?harderDifficulty(q.difficulty):q.difficulty;
   tf.origin="معاد صياغة";tf.poolId=q.poolId+"|truefalse";tf.semanticKey=q.semanticKey+"|truefalse";
   tf.baseKey=(q.contentKey||q.baseKey)+"|truefalse|"+(makeFalse2?"false":"true");tf.contentKey=q.contentKey||q.baseKey;
   mcq.push(tf);
  }
 });
 /* ممنوع أسئلة عناوين الدروس وأسماء الملفات والمصادر: الأسئلة من محتوى المادة نفسه فقط.
    الكتابي يبقى لنصف الامتحان، ونسختا ضع دائرة وصح وخطأ من نفس المحتوى للنصف الثاني،
    ولا يطلع نفس المحتوى بصيغتين في امتحان واحد. */
 pool=pool.concat(mcq);
 pool.forEach(function(q){q.difficulty=classifyDifficulty(q)});
 /* ضمان مستويات حقيقية في كل مادة: إن خلا مستوى وبنكها كافٍ، يُرقّى الأقرب لحدّه */
 ["easy","hard"].forEach(function(level){
  if(pool.length<9||pool.some(function(q){return q.difficulty===level}))return;
  var sorted=pool.slice().sort(function(a,b){return difficultyScore(a)-difficultyScore(b)});
  var take=Math.max(1,Math.floor(pool.length/6));
  (level==="easy"?sorted.slice(0,take):sorted.slice(-take)).forEach(function(q){q.difficulty=level});
 });
 var units=examUnits(subject);
 pool.forEach(function(q){q.lessonId=lessonIdForQuestion(subject,q,units);q.unitId=q.lessonId});
 /* كل صيغ نفس المحتوى (ضع دائرة/كتابي/صح وخطأ) تنتمي لدرس السؤال الأصلي نفسه. */
 var lessonByContent={};
 pool.forEach(function(q){
  var k=contentKeyOf(q);
  if(q.lessonId&&(!lessonByContent[k]||q.qtype==="circle"))lessonByContent[k]=q.lessonId;
 });
 pool.forEach(function(q){
  var lesson=lessonByContent[contentKeyOf(q)];
  if(lesson){q.lessonId=lesson;q.unitId=lesson}
 });
 basePoolCache[subject.code]=pool;
 return pool;
}
function questionPool(subject,unitIds,options){
 var allowed=null;
 if(Array.isArray(unitIds)){allowed={};unitIds.forEach(function(id){allowed[id]=1})}
 var allUnits=examUnits(subject),allSelected=!allowed||allUnits.every(function(u){return allowed[u.id]});
 var pool=baseQuestionPool(subject).filter(function(q){return !allowed||allowed[q.unitId]||(allSelected&&!q.unitId)});
 if(options&&options.all)return pool.slice();
 var history=questionHistory(),blockedBase={};
 Object.keys(history).forEach(function(id){var r=history[id];if(r&&r.baseKey&&r.status!=="wrong")blockedBase[r.baseKey]=1});
 return pool.filter(function(q){
  var rec=history[q.poolId];
  if(rec&&rec.status==="wrong")return true;
  if(rec)return false;
  return !(q.baseKey&&blockedBase[q.baseKey]);
 }).map(function(q){
  var copy={};Object.keys(q).forEach(function(k){copy[k]=q[k]});
  var rec=history[q.poolId];
  copy.reviewWrong=!!(rec&&rec.status==="wrong");
  return copy;
 });
}
function isCircleQuestion(q){return !!q&&q.qtype==="circle"&&Array.isArray(q.options)&&q.options.length>1}
function isTrueFalseQuestion(q){return !!q&&q.qtype==="truefalse"&&Array.isArray(q.options)&&q.options.length===2}
function isChoiceQuestion(q){return isCircleQuestion(q)||isTrueFalseQuestion(q)}
function contentKeyOf(q){return q.contentKey||q.baseKey||q.poolId}
function filterPoolByType(pool,type){
 if(type==="circle")return pool.filter(isCircleQuestion);
 if(type==="truefalse")return pool.filter(isTrueFalseQuestion);
 if(type==="match")return pool.filter(function(q){return q.qtype==="match"});
 if(type==="graph")return pool.filter(function(q){return !!q.graph});
 return pool.slice();
}
function distinctCounts(pool){
 var counts={easy:0,normal:0,hard:0,mixed:0},seen={},seenAll={};
 pool.forEach(function(q){
  var k=contentKeyOf(q);
  if(!seen[q.difficulty+"|"+k]){seen[q.difficulty+"|"+k]=1;counts[q.difficulty]++}
  if(!seenAll[k]){seenAll[k]=1;counts.mixed++}
 });
 return counts;
}
function bankCounts(subject,unitIds,type){
 return distinctCounts(filterPoolByType(questionPool(subject,unitIds,{all:true}),type));
}
function poolCounts(subject,unitIds,type){
 return distinctCounts(filterPoolByType(questionPool(subject,unitIds),type));
}
function pickSpread(pool,count){
 if(count>=pool.length)return pool.slice();
 var picked=[],used={},usedPrompt={};
 function promptKey(q){return contentKeyOf(q)}
 for(var i=0;i<count;i++){
  var idx=Math.floor((i+0.5)*pool.length/count),start=idx;
  while(idx<pool.length&&(used[idx]||usedPrompt[promptKey(pool[idx])]))idx++;
  if(idx>=pool.length){idx=start;while(idx>0&&(used[idx]||usedPrompt[promptKey(pool[idx])]))idx--}
  if(used[idx]||usedPrompt[promptKey(pool[idx])])continue;
  used[idx]=1;usedPrompt[promptKey(pool[idx])]=1;picked.push(pool[idx]);
 }
 if(picked.length<count){
  for(var j=0;j<pool.length&&picked.length<count;j++){
   if(used[j])continue;
   used[j]=1;picked.push(pool[j]);
  }
 }
 return picked;
}
function pickEligible(pool,count){
 count=Math.min(count,pool.length);
 var wrong=pool.filter(function(q){return q.reviewWrong});
 var fresh=pool.filter(function(q){return !q.reviewWrong});
 var wrongTake=Math.min(wrong.length,Math.max(0,Math.ceil(count/3)));
 if(fresh.length<count-wrongTake)wrongTake=Math.min(wrong.length,count-fresh.length);
 var selected=pickSpread(wrong,wrongTake).concat(pickSpread(fresh,count-wrongTake));
 if(selected.length<count){
  var used={};selected.forEach(function(q){used[q.poolId]=1});
  selected=selected.concat(pickSpread(wrong.filter(function(q){return !used[q.poolId]}),count-selected.length));
 }
 return selected;
}
/* رندم أسلوب السؤال كل مرة: نفس المحتوى بصياغة وترتيب مختلفين في كل امتحان */
function randomizeExamStyles(selected,english){
 var seed="rnd|"+Date.now()+"|"+Math.random();
 /* امتحان الإنجليزي أسئلته بالإنجليزي كاملة، لا صيغ عربية */
 var circleStyles=english?["","Circle the correct answer: ","Choose the correct answer: ","Which of the following is correct? "]:["","ضع دائرة حول الإجابة الصحيحة: ","اختر الإجابة الصحيحة مما يلي: ","أي مما يلي هو الصحيح؟ "];
 var tfStyles=english?["True or false: ","Decide whether the statement is true or false: "]:["صح أم خطأ: ","حدد صحة العبارة التالية: ","العبارة التالية صحيحة أم خاطئة؟ "];
 var writeStyles=english?["","Write your answer: ","Answer the following question: "]:["","اكتب الإجابة: ","أجب عن السؤال التالي: "];
 var out=selected.map(function(q,i){
  var copy={};Object.keys(q).forEach(function(k){copy[k]=q[k]});
  var pick=function(arr){return arr[hashText(seed+"|"+i+"|"+(q.poolId||q.prompt))%arr.length]};
  if(Array.isArray(copy.options)&&copy.options.length>1&&copy.qtype!=="truefalse")
   copy.options=shuffledDeterministic(copy.options,seed+"|opts|"+i+"|"+(q.poolId||""));
  if(english&&copy.qtype==="truefalse"){
   copy.options=["True","False"];
   copy.accept=(copy.accept||[]).map(function(a){return a==="صح"?"True":a==="خطأ"?"False":a});
   copy.why=String(copy.why||"").replace(/^العبارة خطأ\. الصح: /,"False. Correct: ").replace(/^العبارة صح\. /,"True. ");
  }
  if(copy.qtype==="circle"&&!/^(ضع دائرة|اختر|أي مما|Circle|Choose|Which)/.test(copy.prompt||""))
   copy.prompt=pick(circleStyles)+(copy.prompt||"");
  else if(copy.qtype==="truefalse")
   copy.prompt=pick(tfStyles)+String(copy.prompt||"").replace(/^صح أم خطأ:\s*/,"");
  else if((copy.qtype==="write"||copy.qtype==="complete"||copy.qtype==="solve")&&!/^(اكتب|أجب|أكمل|اكمل|احسب|حل|عدّد|عدد|اشرح|علّل|تتبّع|تتبع|حدّد|حدد|صحّح|صحح)/.test(String(copy.prompt||"").trim()))
   copy.prompt=pick(writeStyles)+(copy.prompt||"");
  if(copy.kind==="match"&&Array.isArray(copy.pairs))
   copy.pairs=shuffledDeterministic(copy.pairs,seed+"|pairs|"+i);
  return copy;
 });
 return shuffledDeterministic(out,seed+"|order");
}
function makeExam(subject,level,reveal,unitIds,selected,type){
 selected=randomizeExamStyles(selected,/^انج/.test(subject.code));
 var signature=selected.map(function(q){return q.poolId}).join(",");
 var hash=0;for(var h=0;h<signature.length;h++)hash=((hash<<5)-hash+signature.charCodeAt(h))|0;
 reveal=REVEAL_MODES[reveal]?reveal:"end";
 type=EXAM_TYPES[type]?type:"all";
 return{
  id:subject.code+"|exam|"+level+"|"+selected.length+"|"+reveal+"|"+(Array.isArray(unitIds)?unitIds.length+"units":"all")+"|"+Math.abs(hash),
  subject:subject.code,
  kind:"اختبار "+EXAM_LEVELS[level],
  title:"اختبار "+subject.code+" — "+EXAM_LEVELS[level]+" — "+selected.length+" سؤال",
  level:level,
  examType:type,
  requestedCount:selected.length,
  revealMode:reveal,
  unitIds:Array.isArray(unitIds)?unitIds.slice():null,
  unitTitles:Array.isArray(unitIds)?examUnits(subject).filter(function(u){return unitIds.indexOf(u.id)>=0}).map(function(u){return u.title}):null,
  source:null,
  steps:selected
 };
}
function selectExamQuestions(pool,level,count,strictLevel){
 var selected=[];
 count=Math.max(0,Math.min(500,Math.floor(+count||0)));
 if(!count||!pool.length)return selected;
 if(level==="mixed"){
  var by={easy:pool.filter(function(q){return q.difficulty==="easy"}),normal:pool.filter(function(q){return q.difficulty==="normal"}),hard:pool.filter(function(q){return q.difficulty==="hard"})};
  var wanted={easy:Math.floor(count/3),normal:Math.floor(count/3),hard:Math.floor(count/3)};
  var order=["normal","easy","hard"],extra=count-wanted.easy-wanted.normal-wanted.hard;
  for(var e=0;e<extra;e++)wanted[order[e%order.length]]++;
  ["easy","normal","hard"].forEach(function(k){wanted[k]=Math.min(wanted[k],by[k].length)});
  var total=wanted.easy+wanted.normal+wanted.hard;
  while(total<count&&total<pool.length){
   var progressed=false;
   for(var o=0;o<order.length&&total<count;o++){
    var k=order[o];
    if(wanted[k]<by[k].length){wanted[k]++;total++;progressed=true}
   }
   if(!progressed)break;
  }
  var chosen={easy:pickEligible(by.easy,wanted.easy),normal:pickEligible(by.normal,wanted.normal),hard:pickEligible(by.hard,wanted.hard)};
  var maxLen=Math.max(chosen.easy.length,chosen.normal.length,chosen.hard.length);
  for(var i=0;i<maxLen;i++)["easy","normal","hard"].forEach(function(k){if(chosen[k][i])selected.push(chosen[k][i])});
 }else{
  selected=pickEligible(pool.filter(function(q){return q.difficulty===level}),count);
  if(selected.length<count&&!strictLevel){
   var usedContent={};selected.forEach(function(q){usedContent[contentKeyOf(q)]=1});
   var fallbackOrder=level==="hard"?["normal","easy"]:level==="easy"?["normal","hard"]:["easy","hard"];
   fallbackOrder.forEach(function(k){
    if(selected.length>=count)return;
    pickEligible(pool.filter(function(q){return q.difficulty===k&&!usedContent[contentKeyOf(q)]}),count-selected.length).forEach(function(q){usedContent[contentKeyOf(q)]=1;selected.push(q)});
   });
  }
 }
 var seen={},unique=[];
 selected.forEach(function(q){var k=contentKeyOf(q);if(!seen[k]){seen[k]=1;unique.push(q)}});
 if(unique.length<count){
  pickEligible(pool.filter(function(q){return !seen[contentKeyOf(q)]}),count-unique.length).forEach(function(q){
   var k=contentKeyOf(q);if(!seen[k]){seen[k]=1;unique.push(q)}
  });
 }
 return unique.slice(0,500);
}
function originGroup(q){
 /* ترتيب المصادر: الاختبارات السابقة أولًا، بعدين الملخصات، بعدين الكتاب المدرسي */
 if(q.category==="امتحانات سابقة")return "original";
 if(q.category==="مذكرات")return "simulated";
 if(q.category==="كتاب")return "derived";
 var o=String(q.origin||"");
 if(o.indexOf("أصلي")>=0)return "original";
 if(o.indexOf("محاك")>=0||o.indexOf("جديد")>=0)return "simulated";
 if(o.indexOf("مستنبط")>=0||o.indexOf("معاد")>=0)return "derived";
 return "other";
}
function selectCircleBalanced(pool,level,count){
 /* الاختبارات السابقة 60٪، بعدين الملخصات 25٪، بعدين الكتاب المدرسي 15٪، وتُملأ الفجوات من المتاح بنفس الترتيب */
 var quotas={original:Math.round(count*0.6),simulated:Math.round(count*0.25),derived:0,other:0};
 quotas.derived=count-quotas.original-quotas.simulated;
 var selected=[],used={},usedBase={};
 function take(q){var k=contentKeyOf(q);if(used[q.poolId]||usedBase[k])return;used[q.poolId]=1;usedBase[k]=1;selected.push(q)}
 ["original","simulated","derived","other"].forEach(function(g){
  if(quotas[g]<=0)return;
  selectExamQuestions(pool.filter(function(q){return originGroup(q)===g&&!usedBase[contentKeyOf(q)]}),level,quotas[g],true).forEach(take);
 });
 if(selected.length<count){
  selectExamQuestions(pool.filter(function(q){return !used[q.poolId]&&!usedBase[contentKeyOf(q)]}),level,count-selected.length,true).forEach(take);
 }
 if(selected.length<count){
  selectExamQuestions(pool.filter(function(q){return !used[q.poolId]&&!usedBase[contentKeyOf(q)]}),level,count-selected.length).forEach(take);
 }
 return selected.slice(0,count);
}
function buildExam(subject,level,count,reveal,unitIds,type){
 var pool=questionPool(subject,unitIds),selected=[];
 type="all"; /* جميع الخيارات دائمًا، بلا اختيار نوع */
 count=Math.max(1,Math.min(500,Math.floor(+count||1)));
 if(type==="circle"){
  selected=selectCircleBalanced(pool.filter(isCircleQuestion),level,count);
 }else if(type==="truefalse"){
  selected=selectExamQuestions(pool.filter(isTrueFalseQuestion),level,count);
 }else if(type==="match"){
  selected=selectExamQuestions(pool.filter(function(q){return q.qtype==="match"}),level,count);
 }else if(type==="graph"){
  selected=selectExamQuestions(pool.filter(function(q){return !!q.graph}),level,count);
 }else{
  /* كل اختبار «كل الأنواع» فيه كل ذي الأشياء: ضع دائرة 50٪، والنصف الثاني
     صح وخطأ وتوصيل تعريفات وكتابي، ورسم بياني واحد للريض إذا لازم داخل حصة ضع دائرة.
     امتحان 10: 5 ضع دائرة + 3 صح وخطأ + 1 توصيل تعريفات + 1 كتابي.
     امتحان 20: 10 ضع دائرة + 5 صح وخطأ + 2 توصيل تعريفات + 3 كتابي. */
  var circleTarget,otherTarget,tfTarget,matchTarget,writtenTarget;
  if(count>=6){
   circleTarget=Math.ceil(count/2);otherTarget=count-circleTarget;
   tfTarget=Math.min(Math.ceil(otherTarget/2),otherTarget-2);
   matchTarget=Math.floor((otherTarget-tfTarget)/2);
   writtenTarget=otherTarget-tfTarget-matchTarget;
  }else if(count>=4){
   /* 4 أو 5 أسئلة ما تستوعب 50٪ وكل الأنواع معًا، فنقدّم حضور كل نوع. */
   circleTarget=count-3;tfTarget=1;matchTarget=1;writtenTarget=1;otherTarget=3;
  }else{
   circleTarget=Math.ceil(count/2);otherTarget=count-circleTarget;
   tfTarget=otherTarget;matchTarget=0;writtenTarget=0;
  }
  var bankPool=questionPool(subject,unitIds,{all:true});
  var usedContent={};
  function take(candidates,wanted,balanced){
   var picked=[];
   if(wanted<=0)return picked;
   [pool,bankPool].forEach(function(source){
    if(picked.length>=wanted)return;
    var cand=candidates(source).filter(function(q){return !usedContent[contentKeyOf(q)]});
    var got=balanced?selectCircleBalanced(cand,level,wanted-picked.length):selectExamQuestions(cand,level,wanted-picked.length);
    got.forEach(function(q){
     var k=contentKeyOf(q);
     if(picked.length<wanted&&!usedContent[k]){usedContent[k]=1;picked.push(q)}
    });
   });
   return picked;
  }
  function isDefMatch(q){return q.qtype==="match"&&/تعريفات/.test(q.contextTitle||"")}
  /* الأنواع الأندر أولًا عشان ما يختفي نوع من الاختبار، والرسم البياني داخل ضع دائرة. */
  var circleSelected=[];
  if(/^ريض/.test(subject.code)&&circleTarget>0){
   circleSelected=take(function(source){return source.filter(function(q){return isCircleQuestion(q)&&q.graph})},1,true);
  }
  var matchSelected=[],tfSelected=[],writtenSelected=[];
  var totalSelected=function(){return circleSelected.length+tfSelected.length+matchSelected.length+writtenSelected.length};
  var targets={circle:circleTarget,tf:tfTarget,match:matchTarget,written:writtenTarget};
  var chosen={circle:circleSelected,tf:tfSelected,match:matchSelected,written:writtenSelected};
  var exhausted={};
  function takeOne(cat){
   if(cat==="circle")return take(function(source){return source.filter(function(q){return isCircleQuestion(q)&&!q.graph})},1,true);
   if(cat==="tf")return take(function(source){return source.filter(function(q){return isTrueFalseQuestion(q)&&!q.graph})},1);
   if(cat==="written")return take(function(source){return source.filter(function(q){return isWrittenStep(q)&&!q.graph})},1);
   var def=take(function(source){return source.filter(isDefMatch)},1);
   return def.length?def:take(function(source){return source.filter(function(q){return q.qtype==="match"&&!q.graph})},1);
  }
  /* نملأ الحصص بالتناوب حسب نسبة النقص، عشان المواد الشحيحة المحتوى يبقى فيها كل نوع
     وتقرب النسبة من 50٪ بدل ما يستهلك نوعٌ محتوى بقية الأنواع. */
  while(totalSelected()<count){
   var cats=["match","tf","written","circle"].filter(function(cat){return !exhausted[cat]&&chosen[cat].length<targets[cat]});
   if(!cats.length)break;
   cats.sort(function(a,b){
    var ra=(targets[a]-chosen[a].length)/Math.max(1,targets[a]);
    var rb=(targets[b]-chosen[b].length)/Math.max(1,targets[b]);
    return rb-ra;
   });
   var cat=cats[0],got=takeOne(cat);
   if(got.length)chosen[cat]=chosen[cat].concat(got);
   else exhausted[cat]=1;
   circleSelected=chosen.circle;tfSelected=chosen.tf;matchSelected=chosen.match;writtenSelected=chosen.written;
  }
  /* إذا نقص نوع لعدم توفر محتوى مميز له في الدروس المحددة، نملأ العدد من الباقي. */
  ["circle","tf","written","match"].forEach(function(cat){
   while(totalSelected()<count){
    var got=takeOne(cat);
    if(!got.length)break;
    chosen[cat]=chosen[cat].concat(got);
    circleSelected=chosen.circle;tfSelected=chosen.tf;matchSelected=chosen.match;writtenSelected=chosen.written;
   }
  });
  /* تناوب ضع دائرة مع باقي الأنواع بالتناوب بينها عشان كل نوع يبين من أول الاختبار. */
  var otherQueues=[tfSelected,matchSelected,writtenSelected],otherSelected=[];
  while(otherQueues.some(function(q){return q.length})){
   otherQueues.forEach(function(q){if(q.length)otherSelected.push(q.shift())});
  }
  var ci=0,oi=0;
  while(ci<circleSelected.length||oi<otherSelected.length){
   if(ci<circleSelected.length)selected.push(circleSelected[ci++]);
   if(oi<otherSelected.length)selected.push(otherSelected[oi++]);
  }
 }
 if(selected.length<count){
  /* إذا خلصت الأسئلة غير المرئية في الدروس المحددة، نرجع لبنك المحتوى بدل ما يطلع صفر. */
  var bank=questionPool(subject,unitIds,{all:true});
  var usedBank={};selected.forEach(function(q){usedBank[contentKeyOf(q)]=1});
  function fillFrom(candidates,wanted){
   if(wanted<=0)return;
   selectExamQuestions(candidates.filter(function(q){return !usedBank[contentKeyOf(q)]}),level,wanted).forEach(function(q){
    var k=contentKeyOf(q);if(!usedBank[k]&&selected.length<count){usedBank[k]=1;selected.push(q)}
   });
  }
  if(type==="circle")fillFrom(bank.filter(isCircleQuestion),count-selected.length);
  else if(type==="truefalse")fillFrom(bank.filter(isTrueFalseQuestion),count-selected.length);
  else if(type==="match")fillFrom(bank.filter(function(q){return q.qtype==="match"}),count-selected.length);
  else if(type==="graph")fillFrom(bank.filter(function(q){return !!q.graph}),count-selected.length);
  else{
   var circleNow=selected.filter(isCircleQuestion).length;
   fillFrom(bank.filter(function(q){return isCircleQuestion(q)&&!q.graph}),Math.ceil(count/2)-circleNow);
   fillFrom(bank.filter(function(q){return !isCircleQuestion(q)&&!q.graph}),count-selected.length);
   fillFrom(bank.filter(isCircleQuestion),count-selected.length);
  }
 }
 return makeExam(subject,level,reveal,unitIds,selected.slice(0,500),type);
}
function buildExamByIds(subject,level,reveal,unitIds,poolIds,type){
 var byId={};baseQuestionPool(subject).forEach(function(q){byId[q.poolId]=q});
 var selected=(poolIds||[]).map(function(id){return byId[id]}).filter(Boolean).slice(0,500);
 return makeExam(subject,level,reveal,unitIds,selected,type);
}
function wrongStepsFor(form,submission){
 if(!form||!submission||!Array.isArray(submission.answers))return [];
 var evaluation=evaluateMission(form,submission.answers);
 return evaluation.results.filter(function(r){return r.scored&&!r.ok}).map(function(r){return form.steps[r.stepIndex]});
}
function buildRetryExam(subject,sourceForm,wrongSteps,attemptId){
 var level=sourceForm.level||examLevel,reveal=sourceForm.revealMode||revealMode,type=sourceForm.examType||examType;
 var unitIds=Array.isArray(sourceForm.unitIds)?sourceForm.unitIds:selectedUnitIds(subject);
 var retry=makeExam(subject,level,reveal,unitIds,wrongSteps,type);
 retry.id=sourceForm.id+"|retry|"+attemptId;
 retry.kind="إعادة أسئلة الغلط";
 retry.title="إعادة اختبار "+subject.code+" — الأسئلة اللي أجبتها غلط فقط — "+wrongSteps.length+" سؤال";
 retry.retryOf=sourceForm.id;
 retry.retryAttempt=attemptId;
 /* اختبار الأغلاط تابع لنفس الاختبار ونفس الطالب: ما يصنع شخصًا جديدًا ولا تقييمًا جديدًا */
 retry.examKey=sourceForm.examKey||sourceForm.sourceExamKey||(sourceForm.subject?examKeyOf(sourceForm):null);
 retry.sourceExamKey=retry.examKey;
 return retry;
}
function startRetryWrongExam(subject,form,submission){
 var wrong=wrongStepsFor(form,submission);
 if(!wrong.length)return false;
 var attemptId=String(Date.now());
 activeExam=buildRetryExam(subject,form,wrong,attemptId);
 examCount=activeExam.steps.length;
 viewMode="exam";
 markQuestionsSeen(activeExam);
 storageSet("thanawi-practice-active-exam",{subject:subject.code,level:activeExam.level,count:examCount,revealMode:activeExam.revealMode,type:activeExam.examType,unitIds:activeExam.unitIds,formId:activeExam.id,poolIds:activeExam.steps.map(function(q){return q.poolId}),retryOf:form.id,retryAttempt:attemptId,retrySteps:wrong,sourceExamKey:examKeyOf(form)});
 setPage(4);
 var active=document.getElementById("active");
 if(active)active.scrollIntoView({behavior:"smooth",block:"start"});
 return true;
}
/* الاسم والصورة والمراكز: محلية على جهاز الطالب فقط، لا أرقام حقيقية من طلاب آخرين */
var PERSON_AVATARS=[
 {id:"sent-1",person:true,img:"avatars/avatar-1.jpg",label:"أفاتار الثعلب"},
 {id:"sent-2",person:true,img:"avatars/avatar-2.jpg",label:"أفاتار بسيط"},
 {id:"sent-3",person:true,img:"avatars/avatar-3.jpg",label:"أفاتار غامبول عند السبورة"},
 {id:"sent-4",person:true,img:"avatars/avatar-4.jpg",label:"أفاتار غامبول والرياضيات"},
 {id:"sent-5",person:true,img:"avatars/avatar-5.jpg",label:"أفاتار غامبول يبكي"},
 {id:"sent-6",person:true,img:"avatars/avatar-6.jpg",label:"أفاتار داروين يصرخ"},
 {id:"sent-7",person:true,img:"avatars/avatar-7.jpg",label:"أفاتار داروين محتار"},
 {id:"sent-8",person:true,img:"avatars/avatar-8.jpg",label:"أفاتار داروين يقرأ رياضيات"},
 {id:"sent-9",person:true,img:"avatars/avatar-9.jpg",label:"أفاتار أناييس تكتب"},
 {id:"sent-10",person:true,img:"avatars/avatar-10.jpg",label:"أفاتار أناييس"}
];
var LEGACY_AVATARS=[
 {id:"cap",label:"قبعة تخرج",bg:"linear-gradient(135deg,#0a8a4d,#0b5fa5)",svg:'<path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>'},
 {id:"book",label:"كتاب",bg:"linear-gradient(135deg,#0b5fa5,#12b76a)",svg:'<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 0 2 2h14"/>'},
 {id:"star",label:"نجمة",bg:"linear-gradient(135deg,#d99a06,#f2c94c)",svg:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z"/>'},
 {id:"pen",label:"قلم",bg:"linear-gradient(135deg,#7b2d8b,#0b5fa5)",svg:'<path d="M17 3l4 4L8 20l-5 1 1-5z"/><path d="M15 5l4 4"/>'},
 {id:"bulb",label:"فكرة",bg:"linear-gradient(135deg,#f2994a,#d99a06)",svg:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>'},
 {id:"trophy",label:"كأس",bg:"linear-gradient(135deg,#0a8a4d,#d99a06)",svg:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4"/><path d="M12 14v4M8 21h8M10 18h4"/>'},
 {id:"atom",label:"ذرة",bg:"linear-gradient(135deg,#0b5fa5,#7b2d8b)",svg:'<circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/>'},
 {id:"rocket",label:"صاروخ",bg:"linear-gradient(135deg,#c62828,#f2994a)",svg:'<path d="M12 2c3 2 5 6 5 10l-5 5-5-5c0-4 2-8 5-10z"/><circle cx="12" cy="9" r="2"/><path d="M7 13l-3 5 4-1M17 13l3 5-4-1M12 17v5"/>'}
];
var AVATARS=PERSON_AVATARS.concat(LEGACY_AVATARS);
function personAvatarSvg(a){
 /* أسلوب كرتوني كامل الجسم مثل صورة بسيط: خط عريض، لمعة، عيون نصف مغمضة، فم كبير مفتوح */
 var o=' stroke="#5b2d2d" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"';
 if(a.style==="sponge")return '<path d="M14 34c-5 2-7 7-5 11M50 34c5 2 7 7 5 11" fill="none" stroke="#e8c832" stroke-width="4" stroke-linecap="round"/>'
  +'<path d="M24 55v5M40 55v5" stroke="#e8c832" stroke-width="4" stroke-linecap="round"/><ellipse cx="22" cy="61" rx="6" ry="2.6" fill="#17202a"/><ellipse cx="42" cy="61" rx="6" ry="2.6" fill="#17202a"/>'
  +'<path d="M15 7c8-2 26-2 34 0l1 40c-11 2-25 2-36 0z" fill="#ffe135"'+o+'/>'
  +'<ellipse cx="21" cy="14" rx="3.4" ry="2.4" fill="#e8c832"/><ellipse cx="45" cy="18" rx="2.6" ry="3.4" fill="#e8c832"/><ellipse cx="19" cy="34" rx="2.4" ry="3" fill="#e8c832"/><path d="M18 10c4-1 9-1 13 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".75" stroke-linecap="round"/>'
  +'<ellipse cx="26" cy="22" rx="6" ry="7.5" fill="#fff"'+o+'/><ellipse cx="39" cy="22" rx="6" ry="7.5" fill="#fff"'+o+'/><path d="M20 18c4-2 8-2 12 0M33 18c4-2 8-2 12 0" fill="#ffe9a8" stroke="#5b2d2d" stroke-width="1.2"/><circle cx="26" cy="24" r="3.1" fill="#4db6e2"/><circle cx="39" cy="24" r="3.1" fill="#4db6e2"/><circle cx="26" cy="24" r="1.5" fill="#17202a"/><circle cx="39" cy="24" r="1.5" fill="#17202a"/><circle cx="25" cy="23" r=".7" fill="#fff"/><circle cx="38" cy="23" r=".7" fill="#fff"/>'
  +'<path d="M32 27c2 3 2 5-1 6" fill="none" stroke="#d9a400" stroke-width="2" stroke-linecap="round"/>'
  +'<path d="M20 35c3 7 21 7 24 0-2 8-6 11-12 11S22 43 20 35z" fill="#7c1d1d"'+o+'/><ellipse cx="32" cy="43" rx="6" ry="2.6" fill="#e63946"/><rect x="27" y="38" width="4.4" height="6" fill="#fff" stroke="#d9c9a8"/><rect x="32.6" y="38" width="4.4" height="6" fill="#fff" stroke="#d9c9a8"/>'
  +'<circle cx="19" cy="33" r="2.8" fill="#ffb3a0" opacity=".85"/><circle cx="46" cy="33" r="2.8" fill="#ffb3a0" opacity=".85"/>'
  +'<path d="M14 47h36v4H14z" fill="#fff"'+o+'/><path d="M32 47l-3.4 3.4L32 56l3.4-5.6z" fill="#d62828"'+o+'/><path d="M14 51h36v6H14z" fill="#8a5a2b"'+o+'/><rect x="18" y="53" width="7" height="2.6" fill="#17202a"/><rect x="39" y="53" width="7" height="2.6" fill="#17202a"/>';
 if(a.style==="patrick")return '<ellipse cx="32" cy="61" rx="17" ry="2.6" fill="rgba(0,0,0,.14)"/>'
  +'<path d="M32 3c3 0 6 8 8 17 2 7 6 10 10 14 5 5 7 11 5 16-1 4-5 6-9 5l-1 4H19l-1-4c-4 1-8-1-9-5-2-5 0-11 5-16 4-4 8-7 10-14 2-9 5-17 8-17z" fill="#ff9e9e"'+o+'/>'
  +'<path d="M29 7c-2 5-3 10-3 15" stroke="#ffd2d2" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/><circle cx="18" cy="42" r="1.3" fill="#e57a7a"/><circle cx="47" cy="40" r="1.3" fill="#e57a7a"/><circle cx="32" cy="52" r="1.6" fill="none" stroke="#d96a6a" stroke-width="1.3"/>'
  +'<ellipse cx="26.5" cy="25" rx="5.4" ry="6.4" fill="#fff"'+o+'/><ellipse cx="37.5" cy="25" rx="5.4" ry="6.4" fill="#fff"'+o+'/><path d="M21 22c3.6-2.4 7.4-2.4 11 0M32 22c3.6-2.4 7.4-2.4 11 0" fill="#f4c7d3" stroke="#5b2d2d" stroke-width="1.1"/><circle cx="27" cy="27" r="1.7" fill="#17202a"/><circle cx="37" cy="27" r="1.7" fill="#17202a"/>'
  +'<path d="M23 17c1.6-1.4 3.4-1.6 5-.6M36 16.4c1.6-1 3.4-.8 5 .6" fill="none" stroke="#5b2d2d" stroke-width="1.7" stroke-linecap="round"/>'
  +'<path d="M17 31c4 3 26 3 30 0-1 8-6 13-15 13S18 39 17 31z" fill="#6d0f16"'+o+'/><ellipse cx="32" cy="41" rx="7" ry="3" fill="#d62828"/><rect x="29" y="33.4" width="6" height="5.4" fill="#fff" stroke="#d9c9a8"/>'
  +'<path d="M24 44c3 2.6 13 2.6 16 0-.6 3-3 4.4-6 4.2l-.8 5c-.2 1.8-2.2 1.8-2.4 0l-.8-5c-3 .2-5.4-1.2-6-4.2z" fill="#dff6ff" opacity=".95"/>'
  +'<path d="M18 55h28l2 8H36l-4-5-4 5H16z" fill="#b8e62e"'+o+'/><path d="M18 58c5-2 8 1 6 5H16zM38 56c6-1 9 2 8 7h-9c-2-3-1-6 1-7zM28 60c3-2 7-1 7 3h-8c-1-1 0-2 1-3z" fill="#9b5de5"/>'
  +'<path d="M22 63h7M35 63h7" stroke="#ff9e9e" stroke-width="3.4" stroke-linecap="round"/>';
 if(a.style==="squid")return '<path d="M20 50l-4 11M28 52l-2 11M36 52l2 11M44 50l4 11" stroke="#7fc8bc" stroke-width="4.4" stroke-linecap="round" fill="none"/>'
  +'<path d="M17 38c-5 3-7 8-6 12M47 38c5 3 7 8 6 12" fill="none" stroke="#7fc8bc" stroke-width="4.4" stroke-linecap="round"/>'
  +'<path d="M32 4c9 0 14 8 14 18 0 7-3 12-7 15l-1 13H26l-1-13c-4-3-7-8-7-15C18 12 23 4 32 4z" fill="#8fd0c5"'+o+'/>'
  +'<path d="M25 8c-3 4-4 9-4 14" stroke="#d9f6ef" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/>'
  +'<ellipse cx="25" cy="21" rx="5.4" ry="7" fill="#fff"'+o+'/><ellipse cx="39" cy="21" rx="5.4" ry="7" fill="#fff"'+o+'/><path d="M19.6 17c3.6-2 7.2-2 10.8 0M33.6 17c3.6-2 7.2-2 10.8 0" fill="#cdeee7" stroke="#5b2d2d" stroke-width="1.1"/><circle cx="25" cy="24" r="1.8" fill="#7c3f35"/><circle cx="39" cy="24" r="1.8" fill="#7c3f35"/>'
  +'<path d="M32 24c-3 7-3 13 1 17 3 3 8 1 8-3" fill="#8fd0c5"'+o+'/>'
  +'<path d="M24 43c5-2 11-2 16 0" fill="none" stroke="#5b2d2d" stroke-width="2" stroke-linecap="round"/>'
  +'<path d="M22 50h20l3 7H19z" fill="#c98a3d"'+o+'/><circle cx="32" cy="53.4" r="1.7" fill="#7c4a12"/>';
 if(a.style==="crab")return '<path d="M25 20V10M39 20V10" stroke="#d62828" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="25" cy="8" rx="5.4" ry="7.4" fill="#fff"'+o+'/><ellipse cx="39" cy="8" rx="5.4" ry="7.4" fill="#fff"'+o+'/><path d="M19.6 5c3.6-2 7.2-2 10.8 0M33.6 5c3.6-2 7.2-2 10.8 0" fill="#ffd9d9" stroke="#5b2d2d" stroke-width="1"/><circle cx="25" cy="10" r="2" fill="#17202a"/><circle cx="39" cy="10" r="2" fill="#17202a"/>'
  +'<path d="M24 54l-3 7M40 54l3 7" stroke="#d62828" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="19" cy="62" rx="6" ry="2.4" fill="#17202a"/><ellipse cx="45" cy="62" rx="6" ry="2.4" fill="#17202a"/>'
  +'<path d="M16 32C9 27 3 31 4 38c1 6 8 8 13 4M48 32c7-5 13-1 12 6-1 6-8 8-13 4" fill="#e63946"'+o+'/><path d="M7 33l6 5-7 1M57 33l-6 5 7 1" fill="none" stroke="#5b2d2d" stroke-width="1.6"/>'
  +'<ellipse cx="32" cy="36" rx="18" ry="17" fill="#e63946"'+o+'/><path d="M22 26c3-3 8-4 12-3" stroke="#ffb3a0" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/>'
  +'<path d="M20 38c4 8 20 8 24 0-2 7-6 10-12 10S22 45 20 38z" fill="#6d0f16"'+o+'/><ellipse cx="32" cy="45" rx="6" ry="2.6" fill="#ff8fab"/><rect x="28" y="40.4" width="8" height="4.6" fill="#fff" stroke="#d9c9a8"/>'
  +'<path d="M18 50h28l3 8H15z" fill="#4db6e2"'+o+'/><path d="M29 50h6l-1 8h-4z" fill="#17202a"/>';
 if(a.style==="snail")return '<path d="M10 56c10-7 34-7 44 0l-3 6H13z" fill="#7fd1e8"'+o+'/>'
  +'<path d="M42 52c5-9 5-19 1-29M52 52c6-9 6-18 3-27" fill="none" stroke="#7fd1e8" stroke-width="5.4" stroke-linecap="round"/>'
  +'<ellipse cx="43" cy="19" rx="5.4" ry="7.4" fill="#fff"'+o+'/><ellipse cx="56" cy="21" rx="5.4" ry="7.4" fill="#fff"'+o+'/><path d="M37.6 15c3.6-2 7.2-2 10.8 0M50.6 17c3.6-2 7.2-2 10.8 0" fill="#dff6ff" stroke="#5b2d2d" stroke-width="1"/><circle cx="43" cy="21" r="2" fill="#17202a"/><circle cx="56" cy="23" r="2" fill="#17202a"/>'
  +'<circle cx="27" cy="35" r="20" fill="#ff9ec6"'+o+'/><path d="M15 24c5-6 15-8 22-3" stroke="#ffd2e2" stroke-width="3.4" fill="none" opacity=".95" stroke-linecap="round"/>'
  +'<path d="M27 20a15 15 0 1 1-13 21 10.5 10.5 0 1 0 11-15 6.5 6.5 0 1 1-7 9" fill="none" stroke="#d94f7a" stroke-width="3.2" stroke-linecap="round"/><circle cx="27" cy="35" r="3.2" fill="#9b5de5"'+o+'/>'
  +'<path d="M42 50c3 3 8 3 11 0-1 4-3 6-5.5 6S43 54 42 50z" fill="#6d0f16"'+o+'/>';
 if(a.style==="squirrel")return '<path d="M50 44c8-2 12-10 9-18 6 8 3 20-6 24z" fill="#c98a3d"'+o+'/>'
  +'<path d="M24 54l-2 7M40 54l2 7" stroke="#fff" stroke-width="5" stroke-linecap="round"/><ellipse cx="20" cy="62" rx="6.4" ry="2.6" fill="#7c4a12"/><ellipse cx="44" cy="62" rx="6.4" ry="2.6" fill="#7c4a12"/>'
  +'<circle cx="32" cy="29" r="26" fill="rgba(255,255,255,.45)" stroke="#9fd8f2" stroke-width="3"/>'
  +'<path d="M20 15l-5-11 12 6M44 15l5-11-12 6" fill="#c98a3d"'+o+'/>'
  +'<ellipse cx="32" cy="30" rx="16" ry="17" fill="#d9a05b"'+o+'/><ellipse cx="32" cy="38" rx="10.5" ry="8.4" fill="#fff3d6"/>'
  +'<ellipse cx="26" cy="26" rx="4.6" ry="6.4" fill="#fff"'+o+'/><ellipse cx="38" cy="26" rx="4.6" ry="6.4" fill="#fff"'+o+'/><circle cx="26" cy="28" r="2.2" fill="#17202a"/><circle cx="38" cy="28" r="2.2" fill="#17202a"/><circle cx="25" cy="27" r=".8" fill="#fff"/><circle cx="37" cy="27" r=".8" fill="#fff"/>'
  +'<ellipse cx="32" cy="34.4" rx="3.6" ry="2.6" fill="#7c3f35"/>'
  +'<path d="M23 40c3 6 15 6 18 0-1.6 6-5 9-9 9s-7.4-3-9-9z" fill="#6d0f16"'+o+'/><rect x="29" y="42" width="6" height="6.4" fill="#fff" stroke="#d9c9a8"/><circle cx="21" cy="36" r="2.8" fill="#ffb3a0" opacity=".85"/><circle cx="43" cy="36" r="2.8" fill="#ffb3a0" opacity=".85"/>'
  +'<path d="M19 56c3-7 8-10 13-10s10 3 13 10z" fill="#fff"'+o+'/><circle cx="32" cy="51" r="3.2" fill="#d94f7a"'+o+'/>';
 if(a.style==="plankton")return '<path d="M27 17C22 8 15 5 9 8M37 17c5-9 12-12 18-9" fill="none" stroke="#2e9e5b" stroke-width="3.4" stroke-linecap="round"/>'
  +'<path d="M24 55l-4 7M40 55l4 7" stroke="#2e9e5b" stroke-width="3.6" stroke-linecap="round"/><path d="M17 40l-8 6M47 40l8 6" stroke="#2e9e5b" stroke-width="3.6" stroke-linecap="round"/>'
  +'<ellipse cx="32" cy="37" rx="16" ry="23" fill="#35b36b"'+o+'/><path d="M24 22c-2 8-2 18 1 27" stroke="#a7e8c3" stroke-width="3.4" fill="none" opacity=".9" stroke-linecap="round"/>'
  +'<ellipse cx="32" cy="30" rx="9.6" ry="11.6" fill="#fff"'+o+'/><path d="M22.4 25c6.4-3.4 12.8-3.4 19.2 0" fill="#d9f6e3" stroke="#5b2d2d" stroke-width="1.1"/><circle cx="32" cy="32" r="4.8" fill="#d62828"/><circle cx="32" cy="32" r="2.1" fill="#17202a"/><circle cx="30.4" cy="29.4" r="1.4" fill="#fff"/>'
  +'<path d="M21 47c4 7 18 7 22 0-2 6-6 9-11 9S23 53 21 47z" fill="#14532d"'+o+'/><ellipse cx="32" cy="53" rx="5.4" ry="2.4" fill="#ff8fab"/><path d="M24 49l3 3 3-3 3 3 3-3 3 3" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>';
 return '<path d="M19 38c-5 8 4 11 0 20M32 40c-5 8 4 11 0 21M45 38c-5 8 4 11 0 20" fill="none" stroke="#ff7fab" stroke-width="5" stroke-linecap="round"/>'
  +'<path d="M13 36c0-16 8-27 19-27s19 11 19 27c-4.4-4.4-8.6 3.4-12.6-1s-8.4 3.4-12.4-1-8.6 5.4-14 1z" fill="#ff9ec6"'+o+'/>'
  +'<path d="M21 16c4-4 10-5 15-3" stroke="#ffd2e2" stroke-width="3.4" fill="none" opacity=".95" stroke-linecap="round"/><circle cx="20" cy="24" r="2.2" fill="#ff7fab"/><circle cx="46" cy="22" r="2.6" fill="#ff7fab"/>'
  +'<ellipse cx="26" cy="26" rx="4.6" ry="6.4" fill="#fff"'+o+'/><ellipse cx="38" cy="26" rx="4.6" ry="6.4" fill="#fff"'+o+'/><path d="M21.4 22c3-1.8 6.2-1.8 9.2 0M33.4 22c3-1.8 6.2-1.8 9.2 0" fill="#ffd2e2" stroke="#5b2d2d" stroke-width="1"/><circle cx="26" cy="28" r="2" fill="#17202a"/><circle cx="38" cy="28" r="2" fill="#17202a"/>'
  +'<path d="M23 34c3 6 15 6 18 0-1.6 5.4-5 8-9 8s-7.4-2.6-9-8z" fill="#6d0f16"'+o+'/><ellipse cx="32" cy="39.4" rx="5" ry="2.2" fill="#ff8fab"/><circle cx="19" cy="33" r="2.8" fill="#ff8fab" opacity=".8"/><circle cx="45" cy="33" r="2.8" fill="#ff8fab" opacity=".8"/>';
}
var IN_ANDROID_APP=/ThanawiBHAndroid/.test(navigator.userAgent||"");
function accountProfile(){
 if(!IN_ANDROID_APP)return null;
 var a=storageGet("thanawi-account-profile",null);
 return a&&(a.name||a.username)?a:null;
}
function studentProfile(){
 var account=accountProfile();
 if(IN_ANDROID_APP){
  return account
   ?{name:account.name||account.username||"",username:account.username||"",avatar:"sent-1",photo:account.photo||"",uid:account.uid||""}
   :{name:"",username:"",avatar:"sent-1",photo:"",uid:""};
 }
 var p=storageGet("thanawi-practice-profile",{name:"",avatar:"sent-1",photo:""});
 if(!p.photo&&!PERSON_AVATARS.some(function(a){return a.id===p.avatar}))p.avatar="sent-1";
 return p;
}
function saveStudentProfile(p){storageSet("thanawi-practice-profile",p)}
function avatarHtml(profile,size){
 size=size||56;
 if(profile&&profile.photo)return '<img class="avatar-img" src="'+profile.photo+'" alt="" style="width:'+size+'px;height:'+size+'px">';
 var a=AVATARS.filter(function(x){return x.id===(profile&&profile.avatar)})[0]||PERSON_AVATARS[0];
 if(a.img)return '<img class="avatar-img" src="'+a.img+'" alt="'+esc(a.label)+'" style="width:'+size+'px;height:'+size+'px">';
 if(a.person)return '<span class="avatar-img" style="width:'+size+'px;height:'+size+'px;background:'+a.bg+'" aria-label="'+esc(a.label)+'"><svg viewBox="0 0 64 64" width="'+size+'" height="'+size+'" aria-hidden="true">'+personAvatarSvg(a)+'</svg></span>';
 return '<span class="avatar-img" style="width:'+size+'px;height:'+size+'px;background:'+a.bg+'" aria-label="'+esc(a.label)+'"><svg viewBox="0 0 24 24" width="'+Math.round(size*.58)+'" height="'+Math.round(size*.58)+'" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+a.svg+'</svg></span>';
}
/* كل اختبار له تقييمه الخاص: المادة والمستوى وعدد الأسئلة والدروس ووقت ظهور الإجابة.
   النتيجة الأولى ثابتة، وإعادة الاختبار تثبّت الأكبر مع رقم محاولتها إذا كانت أكبر.
   اختبار الأغلاط ما ينحسب محاولة ولا يعتبر الطالب شخصًا جديدًا. */
function examKeyOf(form){
 if(!form)return "";
 if(form.examKey)return form.examKey;
 if(form.sourceExamKey)return form.sourceExamKey;
 if(!form.level)return String(form.subject||"")+"|form|"+String(form.id||"");
 var units=Array.isArray(form.unitIds)?form.unitIds.slice().sort().join(","):"all";
 var count=form.requestedCount||(Array.isArray(form.steps)?form.steps.length:0);
 return [form.subject,form.level,count,form.revealMode||"end",units].join("|");
}
function examLabelOf(form){
 if(!form)return "";
 var parts=[form.subject||""];
 if(form.level&&EXAM_LEVELS[form.level])parts.push(EXAM_LEVELS[form.level]);
 var count=form.requestedCount||(Array.isArray(form.steps)?form.steps.length:0);
 if(count)parts.push(count+" سؤال");
 if(Array.isArray(form.unitIds)&&form.unitIds.length)parts.push(form.unitIds.length+" درس");
 return parts.filter(Boolean).join(" — ");
}
function examResultsStore(){return storageGet("thanawi-practice-exam-results-v2",{})}
function studentKeyOf(profile){
 var name=norm(profile&&profile.name||"");
 /* الهوية بالاسم: تغيير الصورة/الأفاتار ما يصنع شخصًا ثانيًا، وبلا اسم طالب واحد على الجهاز */
 return name?"name:"+name:"device:طالب";
}
function examEntryFor(form){
 var key=examKeyOf(form);if(!key)return null;
 var record=examResultsStore()[key];if(!record||!record.students)return null;
 return record.students[studentKeyOf(studentProfile())]||null;
}
function recordLeaderboard(form,evaluation){
 if(!form||!evaluation||!evaluation.total)return null;
 if(form.retryOf)return examEntryFor(form); /* الأغلاط: نفس الطالب ونفس الاختبار، بلا محاولة جديدة */
 var key=examKeyOf(form),store=examResultsStore();
 var record=store[key]||{examKey:key,subject:form.subject,label:examLabelOf(form),students:{}};
 record.subject=form.subject;record.label=examLabelOf(form)||record.label;
 var profile=studentProfile(),studentKey=studentKeyOf(profile);
 var entry=record.students[studentKey]||{studentKey:studentKey,attempts:0,first:null,best:null,last:null};
 entry.attempts=(entry.attempts||0)+1;
 var result={percent:evaluation.percent,correct:evaluation.correct,total:evaluation.total,attempt:entry.attempts,at:new Date().toISOString(),formId:form.id};
 if(!entry.first)entry.first=result; /* الأولى ثابتة ما تتغير */
 if(!entry.best||result.percent>entry.best.percent||(result.percent===entry.best.percent&&result.correct>entry.best.correct))entry.best=result;
 entry.last=result;
 entry.name=profile.name||"طالب";entry.avatar=profile.avatar||"sent-1";entry.photo=profile.photo||"";
 record.students[studentKey]=entry;
 store[key]=record;
 storageSet("thanawi-practice-exam-results-v2",store);
 return entry;
}
function examStandings(form){
 var key=examKeyOf(form);if(!key)return{label:examLabelOf(form),rows:[]};
 var record=examResultsStore()[key];
 if(!record||!record.students)return{label:examLabelOf(form),rows:[]};
 var rows=Object.keys(record.students).map(function(k){return record.students[k]}).filter(function(r){return r&&r.best});
 rows.sort(function(a,b){return b.best.percent-a.best.percent||b.best.correct-a.best.correct||(b.first?b.first.percent:0)-(a.first?a.first.percent:0)||a.attempts-b.attempts});
 return{label:record.label||examLabelOf(form),rows:rows};
}
function podiumHtml(form){
 var standings=examStandings(form),top=standings.rows.slice(0,3);
 if(!top.length)return "";
 var medals=["الأول","الثاني","الثالث"],heights=[92,72,58];
 var order=top.length===3?[1,0,2]:top.map(function(_,i){return i});
 var html='<section class="podium-wrap"><div class="podium-head"><h3>مراكز ذا الاختبار</h3>'+(standings.label?'<span class="podium-exam">'+esc(standings.label)+'</span>':"")+'</div><div class="podium podium-'+top.length+'">';
 order.forEach(function(i){
  var r=top[i];if(!r)return;
  var bestLine=r.best.attempt>1
   ?'<span class="podium-best">الأكبر: '+r.best.percent+'٪ <b>المحاولة '+r.best.attempt+'</b></span>'
   :'<span class="podium-best">الأكبر هي الأولى</span>';
  html+='<div class="podium-col rank-col-'+(i+1)+'"><div class="podium-person"><span class="podium-avatar">'+avatarHtml(r,58)+'</span><b>'+esc(r.name||"طالب")+'</b>'
   +'<span class="podium-percent">'+r.best.percent+'٪</span>'
   +'<small>النتيجة الأولى: '+(r.first?r.first.percent:0)+'٪</small>'
   +bestLine
   +'<small>الإجابات الصحيحة: '+r.best.correct+' من '+r.best.total+(r.attempts>1?' — المحاولات: '+r.attempts:"")+'</small></div>'
   +'<div class="podium-step rank-'+(i+1)+'" style="height:'+heights[i]+'px"><b>'+(i+1)+'</b><span>المركز '+medals[i]+'</span></div></div>';
 });
 html+='</div><p class="saved">كل اختبار له تقييمه الخاص، والمراكز محلية على جهازك من اختباراتك أنت. اختبار الأغلاط ما يغيّر النتيجة ولا يعتبرك شخصًا جديدًا.</p></section>';
 return html;
}
function profileHtml(){
 var p=studentProfile();
 if(IN_ANDROID_APP){
  if(!accountProfile())return '<div class="profile-box compact"><div class="profile-row">'+avatarHtml(p,44)+
   '<span class="profile-name">سجّل حسابك في التطبيق عشان يظهر اسمك وأفاتارك هنا.</span>'+
   '<a class="btn ghost" href="index.html?account=signup">تسجيل الحساب</a></div></div>';
  return '<div class="profile-box compact"><div class="profile-row">'+avatarHtml(p,44)+
   '<span class="profile-name"><b>'+esc(p.name||"طالب")+'</b>'+
   (p.username?'<small style="display:block;color:var(--muted)">@'+esc(p.username)+'</small>':"")+
   '</span></div></div>';
 }
 var html='<div class="profile-box compact"><div class="profile-row">'+avatarHtml(p,44)+
  '<input id="studentName" class="profile-name-input" type="text" maxlength="30" placeholder="اسمك" value="'+esc(p.name||"")+'" aria-label="الاسم">'+
  '<span class="avatar-options">';
 PERSON_AVATARS.forEach(function(a){
  html+='<button type="button" class="avatar-option'+(!p.photo&&p.avatar===a.id?" active":"")+'" data-avatar="'+a.id+'" title="'+esc(a.label)+'" aria-label="'+esc(a.label)+'">'+avatarHtml({avatar:a.id},36)+'</button>';
 });
 html+='<label class="avatar-option avatar-upload" title="ارفع صورتك" aria-label="ارفع صورتك"><span>+</span><input id="studentPhoto" type="file" accept="image/*" hidden></label>';
 html+='</span></div></div>';
 return html;
}
function wireProfile(el){
 var nameInput=el.querySelector("#studentName");
 if(nameInput)nameInput.oninput=function(){var p=studentProfile();p.name=nameInput.value.trim();saveStudentProfile(p)};
 Array.prototype.forEach.call(el.querySelectorAll("[data-avatar]"),function(b){b.onclick=function(){
  var p=studentProfile();p.avatar=b.getAttribute("data-avatar");p.photo="";saveStudentProfile(p);renderExamBuilder();
 }});
 var photoInput=el.querySelector("#studentPhoto");
 if(photoInput)photoInput.onchange=function(){
  var file=photoInput.files&&photoInput.files[0];if(!file)return;
  var reader=new FileReader();
  reader.onload=function(){
   var img=new Image();
   img.onload=function(){
    var canvas=document.createElement("canvas");canvas.width=canvas.height=160;
    var ctx=canvas.getContext("2d"),side=Math.min(img.width,img.height);
    ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,160,160);
    var p=studentProfile();p.photo=canvas.toDataURL("image/jpeg",.82);saveStudentProfile(p);renderExamBuilder();
   };
   img.src=reader.result;
  };
  reader.readAsDataURL(file);
 };
}
function renderExamBuilder(){
 var el=document.getElementById("examBuilder");if(!el)return;
 var subject=subjectByCode(selectedCode);
 if(!subject||!subject.sourced){
  var emptyBar=document.getElementById("settingsStartBar");if(emptyBar)emptyBar.classList.remove("show");
  el.innerHTML="<p class=\"empty\">اختر مادة لها أسئلة.</p>";
  return;
 }
 var units=examUnits(subject),unitIds=selectedUnitIds(subject);
 var counts=bankCounts(subject,unitIds,"all"),bank=counts;
 /* المتاح من بنك المادة كاملًا في الدروس المحددة، لا من مستوى واحد:
    إذا المستوى المختار صفر في ذي الدروس ما يتعطل زر البدء، وبناء الامتحان يملأ من باقي المستويات.
    وإذا الدروس المحددة ما فيها أسئلة والمادة فيها، نرجع لكل دروس المادة بدل متاح 0. */
 var effectiveUnitIds=unitIds;
 if(!counts.mixed&&Array.isArray(unitIds)){
  var allCounts=bankCounts(subject,null,"all");
  if(allCounts.mixed){counts=allCounts;bank=counts;effectiveUnitIds=null}
 }
 var available=Math.min(500,counts.mixed||0);
 var typePool=questionPool(subject,unitIds,{all:true});
 var circleAvailable=distinctCounts(typePool.filter(isCircleQuestion)).mixed;
 var trueFalseAvailable=distinctCounts(typePool.filter(isTrueFalseQuestion)).mixed;
 var matchAvailable=distinctCounts(typePool.filter(function(q){return q.qtype==="match"})).mixed;
 var graphAvailable=distinctCounts(typePool.filter(function(q){return !!q.graph})).mixed;
 var circleInExam=Math.min(circleAvailable,Math.ceil(Math.min(examCount,available||examCount)/2));
 var wrongReview=filterPoolByType(questionPool(subject,unitIds),"all").filter(function(q){return q.reviewWrong}).length;
 if(examCount>available)examCount=Math.max(1,available);
 var levelButtons=Object.keys(EXAM_LEVELS).map(function(k){
  return '<button class="choice level-choice'+(examLevel===k?" active":"")+'" data-exam-level="'+k+'"><span>'+EXAM_LEVELS[k]+'</span><small>'+counts[k]+' سؤال</small></button>';
 }).join("");
 var countButtons=[5,10,15,20,30,50,100,200,500].map(function(n){
  return '<button class="choice count-choice'+(examCount===n?" active":"")+'" data-exam-count="'+n+'" '+(n>available?"disabled":"")+'><b>'+n+'</b><small>سؤال</small></button>';
 }).join("");
 var hasLessons=subject.lessons&&subject.lessons.length;
 var selectedSet=null;if(Array.isArray(unitIds)){selectedSet={};unitIds.forEach(function(id){selectedSet[id]=1})}
 var selectedCount=Array.isArray(unitIds)?unitIds.length:units.length;
 var lessonCounts={};baseQuestionPool(subject).forEach(function(q){if(q.lessonId)lessonCounts[q.lessonId]=(lessonCounts[q.lessonId]||0)+1});
 var lessonItems=units.map(function(u){
  var checked=!selectedSet||selectedSet[u.id],n=lessonCounts[u.id]||0;
  return '<label class="lesson-choice'+(checked?" checked":"")+'"><input type="checkbox" data-exam-unit="'+esc(u.id)+'" '+(checked?"checked":"")+"><span class=\"lesson-check\" aria-hidden=\"true\"></span><span class=\"lesson-text\"><b>"+esc(u.title)+"</b><small>"+(u.unit?esc(u.unit)+" — ":"")+(u.pages?"صفحات "+esc(u.pages)+" — ":"")+(n?n+" سؤال":"أسئلة من المادة")+"</small></span></label>";
 }).join("");
 if(currentPage===2){
  el.innerHTML="<h2>دروس "+esc(subject.code)+"</h2>"+
   "<div class=\"lesson-picker\"><div class=\"lesson-head\"><h3>الدروس</h3><span class=\"saved\">محدد "+selectedCount+" من "+units.length+"</span></div>"+
   "<div class=\"lesson-tools\"><input id=\"lessonSearch\" type=\"search\" placeholder=\"ابحث عن درس...\" autocomplete=\"off\"><button class=\"choice\" id=\"selectAllUnits\">كل الدروس</button><button class=\"choice\" id=\"clearUnits\">إلغاء التحديد</button></div>"+
   "<div class=\"lesson-list\" id=\"lessonList\">"+lessonItems+"</div></div>"+
   "<div class=\"page-nav lesson-nav\"><button class=\"btn ghost\" id=\"backToSubject\">→ رجوع للمادة</button><span class=\"spacer\"></span><button class=\"btn\" id=\"toExamSettings\" "+(canGoPage(3)?"":"disabled")+">التالي: إعدادات الامتحان ←</button></div>";
 }else{
  var levelIcon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 14a8 8 0 1 1 16 0"/><path d="M12 14l4-4"/><circle cx="12" cy="14" r="1.6" fill="currentColor" stroke="none"/></svg>';
  var countIcon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.3" fill="currentColor" stroke="none"/></svg>';
  var revealIcon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  el.innerHTML="<div class=\"settings-head\"><h2>إعدادات امتحان "+esc(subject.code)+"</h2><span class=\"settings-available\">متاح "+available+" سؤال</span></div>"+profileHtml()+
   "<div class=\"builder-grid\">"+
   "<section class=\"setting-card setting-level\"><div class=\"setting-title\"><span class=\"setting-icon\">"+levelIcon+"</span><h3>مستوى الاختبار</h3></div><div class=\"level-grid\">"+levelButtons+"</div></section>"+
   "<section class=\"setting-card setting-reveal\"><div class=\"setting-title\"><span class=\"setting-icon\">"+revealIcon+"</span><h3>متى تطلع الإجابة الصح؟</h3></div><div class=\"reveal-grid\">"+
   '<button class="choice reveal-choice'+(revealMode==="each"?" active":"")+'" data-reveal-mode="each"><span>عند تسليم كل جواب</span><small>تصحيح فوري</small></button>'+
   '<button class="choice reveal-choice'+(revealMode==="end"?" active":"")+'" data-reveal-mode="end"><span>عند نهاية الامتحان</span><small>نتيجة بعد التسليم</small></button></div></section>'+
   "<section class=\"setting-card setting-count\"><div class=\"setting-title\"><span class=\"setting-icon\">"+countIcon+"</span><h3>عدد الأسئلة</h3><span class=\"setting-note\">الحد الأقصى 500</span></div><div class=\"count-grid\">"+countButtons+"</div>"+
   "<div class=\"count-wrap\"><label for=\"examCountInput\"><b>عدد من اختيارك</b></label><input id=\"examCountInput\" type=\"number\" min=\"1\" max=\""+available+"\" value=\""+examCount+"\"><span class=\"saved\">من 1 إلى "+available+"</span></div></section>"+
   "</div>"+
   "<div class=\"settings-summary\"><span>اختيارك</span><b>"+EXAM_LEVELS[examLevel]+"</b><i></i><b>"+examCount+" أسئلة</b><i></i><b>"+(revealMode==="each"?"تصحيح فوري":"عند نهاية الامتحان")+"</b></div>"+
   "<div class=\"page-nav settings-nav\"><button class=\"btn ghost\" id=\"backToLessons\">→ رجوع للدروس</button>"+
   (activeExam&&activeExam.subject===subject.code?"<button class=\"btn ghost\" id=\"returnCurrentExam\">رجوع للامتحان الحالي</button>":"")+
   "<span class=\"spacer\"></span><button class=\"btn\" id=\"startExam\" "+(available?"":"disabled")+">ابدأ الامتحان ←</button></div>";
 }
 wireProfile(el);
 Array.prototype.forEach.call(el.querySelectorAll("[data-exam-level]"),function(b){b.onclick=function(){
  examLevel=b.getAttribute("data-exam-level");
  storageSet("thanawi-practice-exam-choice",{level:examLevel,count:examCount,revealMode:revealMode,type:"all"});
  renderExamBuilder();
 }});
 Array.prototype.forEach.call(el.querySelectorAll("[data-exam-count]"),function(b){b.onclick=function(){
  examCount=+b.getAttribute("data-exam-count");
  storageSet("thanawi-practice-exam-choice",{level:examLevel,count:examCount,revealMode:revealMode,type:"all"});
  renderExamBuilder();
 }});
 Array.prototype.forEach.call(el.querySelectorAll("[data-reveal-mode]"),function(b){b.onclick=function(){
  revealMode=b.getAttribute("data-reveal-mode");
  storageSet("thanawi-practice-exam-choice",{level:examLevel,count:examCount,revealMode:revealMode,type:"all"});
  renderExamBuilder();
 }});
 function saveUnits(ids){
  if(ids===null)delete selectedUnitsBySubject[subject.code];
  else selectedUnitsBySubject[subject.code]=ids;
  storageSet("thanawi-practice-selected-lessons",selectedUnitsBySubject);
 }
 var lessonList=document.getElementById("lessonList");
 Array.prototype.forEach.call(el.querySelectorAll("[data-exam-unit]"),function(box){box.onchange=function(){
  var checked=Array.prototype.filter.call(el.querySelectorAll("[data-exam-unit]"),function(x){return x.checked}).map(function(x){return x.getAttribute("data-exam-unit")});
  saveUnits(checked.length===units.length?null:checked);
  var top=lessonList?lessonList.scrollTop:0;
  renderExamBuilder();
  var list2=document.getElementById("lessonList");if(list2)list2.scrollTop=top;
 }});
 var allBtn=document.getElementById("selectAllUnits");
 if(allBtn)allBtn.onclick=function(){saveUnits(null);renderExamBuilder()};
 var clearBtn=document.getElementById("clearUnits");
 if(clearBtn)clearBtn.onclick=function(){saveUnits([]);renderExamBuilder()};
 var lessonSearch=document.getElementById("lessonSearch");
 if(lessonSearch)lessonSearch.addEventListener("input",function(){
  var q=norm(lessonSearch.value);
  Array.prototype.forEach.call(el.querySelectorAll(".lesson-choice"),function(label){
   label.style.display=!q||norm(label.textContent).indexOf(q)>=0?"":"none";
  });
 });
 var input=document.getElementById("examCountInput");
 if(input)input.addEventListener("change",function(){
  examCount=Math.max(1,Math.min(available,Math.floor(+input.value||1)));
  storageSet("thanawi-practice-exam-choice",{level:examLevel,count:examCount,revealMode:revealMode,type:"all"});
  renderExamBuilder();
 });
 var startBar=document.getElementById("settingsStartBar");
 if(startBar)startBar.classList.toggle("show",currentPage===3);
 var start=document.getElementById("startExam");
 var startFixed=document.getElementById("settingsStartBtn");
 var backFixed=document.getElementById("settingsBackBtn");
 if(backFixed)backFixed.onclick=function(){setPage(2)};
 /* زر البدء الثابت على التلفون يبدأ مباشرة، ما يضغط زرًا مخفيًا */
 function startExamNow(){
  if(!available)return;
  if(input)examCount=Math.max(1,Math.min(available,Math.floor(+input.value||examCount)));
  activeExam=buildExam(subject,examLevel,examCount,revealMode,effectiveUnitIds,"all");
  if(!activeExam.steps.length)activeExam=buildExam(subject,"mixed",examCount,revealMode,null,"all");
  if(!activeExam.steps.length)return;
  examCount=activeExam.steps.length;
  markQuestionsSeen(activeExam);
  viewMode="exam";
  storageSet("thanawi-practice-exam-choice",{level:examLevel,count:examCount,revealMode:revealMode,type:"all"});
  storageSet("thanawi-practice-active-exam",{subject:subject.code,level:examLevel,count:examCount,revealMode:revealMode,type:"all",unitIds:effectiveUnitIds,formId:activeExam.id,poolIds:activeExam.steps.map(function(q){return q.poolId})});
  setPage(4);
 }
 if(start){start.disabled=!available;start.onclick=startExamNow}
 if(startFixed){startFixed.disabled=!available;startFixed.onclick=startExamNow}
 var backSubject=document.getElementById("backToSubject");
 if(backSubject)backSubject.onclick=function(){setPage(1)};
 var toSettings=document.getElementById("toExamSettings");
 if(toSettings)toSettings.onclick=function(){setPage(3)};
 var backLessons=document.getElementById("backToLessons");
 if(backLessons)backLessons.onclick=function(){setPage(2)};
 var returnExam=document.getElementById("returnCurrentExam");
 if(returnExam)returnExam.onclick=function(){viewMode="exam";setPage(4)};
 updateWizardUI();
}
function renderStats(){}
function renderLevels(){
 var levels=[[0,"الكل"],[1,"أول ثانوي"],[2,"ثاني ثانوي"],[3,"ثالث ثانوي"]];
 document.getElementById("levels").innerHTML=levels.map(function(x){return '<button class="level'+(levelFilter===x[0]?" active":"")+'" data-level="'+x[0]+'">'+x[1]+"</button>"}).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-level]"),function(b){b.onclick=function(){levelFilter=+b.getAttribute("data-level");renderLevels();renderSubjects()}});
}
/* عدّادات جاهزة عشان تطلع المواد فورًا دون حساب بنك كل مادة عند الدخول */
var SUBJECT_COUNTS={"اجا102":479,"اسر102":187,"انج101":430,"انج102":287,"بدن101":190,"تقن106":53,"تقن107":368,"تقن108":102,"حيا102":305,"دين101":282,"ريض151":310,"ريض152":241,"عرب101":142,"عرب102":147,"فيز102":239,"قصد101":175,"كيم102":222,"وطن101":299,"بدن201":133,"دين302":91,"ادر111":170,"مال111":139,"اجا210":311,"اجا212":0,"اسر211":80,"انج201":260,"انج217":264,"انر215":0,"انس211":45,"تام211":92,"تقن221":176,"تلم211":0,"جود210":62,"حيا210":0,"حيا211":333,"حيا215":217,"دين201":241,"ريض253":233,"ريض261":199,"عرب201":82,"عرب213":60,"فنو211":80,"فيز210":319,"فيز217":294,"قصد211":98,"كيم211":221,"وطن201":138,"بدن301":158,"سفر324":48,"دين204":52,"عرب202":45,"انج202":51,"اجا203":52,"عرب214":48,"اجا211":34,"دين216":45,"اسر212":45,"حيا217":42,"كيم214":42,"جيو211":42,"فيز218":42,"ريض262":55,"كيم216":41,"فيز219":42,"ريض263":55,"ادر213":42,"محا111":47,"قان322":42,"اجا103":157,"اجا221":78,"ادر215":90,"انج218":77,"بنك211":60,"عرب221":87,"محا212":173,"اجا312":58,"انج301":251,"انس311":42,"بدن313":52,"حيا311":0,"حيا316":291,"دين301":128,"ريض362":347,"ريض364":267,"ريض365":320,"عرب301":81,"فيز311":332,"فيز312":349,"قصد312":123,"كيم315":238,"كيم317":141,"وطن301":181,"عرب302":61,"بدن212":48,"علم202":39,"انج302":47,"عرب222":47,"دين326":48,"اجا213":54,"انس213":48,"عرب311":42,"ريض352":42,"حيا317":42,"كيم318":42,"ريض366":48,"بدن311":48,"فيز313":42,"فيز324":42,"حيا318":42,"مال316":48,"محا213":27,"ريض363":40,"انج225":33};
function renderSubjects(){
 var q=norm(document.getElementById("subjectSearch").value);
 var list=PRACTICE_SUBJECTS.filter(function(s){return(!levelFilter||s.level===levelFilter)&&(!q||norm(s.code).indexOf(q)>=0)});
 document.getElementById("subjects").innerHTML=list.map(function(s){
  var count=SUBJECT_COUNTS[s.code]!=null?SUBJECT_COUNTS[s.code]:baseQuestionPool(s).length;
  var hasQ=s.sourced||count>0;if(hasQ)s.sourced=true;
  return '<button class="subject'+(s.code===selectedCode?" active":"")+(hasQ?"":" no-source")+'" data-subject="'+esc(s.code)+'">'+esc(s.code)+"<small>"+(hasQ?count+" سؤال":"لا أسئلة بعد")+"</small></button>";
 }).join("")||'<p class="empty">ما لقيت مادة بهذا البحث.</p>';
 Array.prototype.forEach.call(document.querySelectorAll("[data-subject]"),function(b){b.onclick=function(){selectSubject(b.getAttribute("data-subject"),true)}});
}
function selectSubject(code,advance){
 selectedCode=code;var missions=missionsFor(subjectByCode(code));
 selectedMissionId=missions.length?missions[0].id:"";
 if(!activeExam||activeExam.subject!==code)viewMode="mission";
 try{history.replaceState(null,"","?subject="+encodeURIComponent(code))}catch(e){}
 renderSubjects();renderExamBuilder();renderWorkspace();renderNotebook();
 if(advance&&canGoPage(2)){setPage(2);return}
 if(currentPage>1&&!canGoPage(currentPage))setPage(currentPage,false);else updateWizardUI();
}
function missionDone(m,subs){return !!(subs||submissions())[m.id]}
function gradeText(evaluation){
 if(!evaluation.total)return "الأسئلة الكتابية للمراجعة بالجواب الصح ومعناه في الكتاب/المصدر، دون حكم على إجابتك.";
 if(evaluation.errors===0)return "ممتاز — ما عندك أخطاء في الأسئلة المقيمة في هذا الفورم.";
 if(evaluation.percent>=85)return "جيد جدًا — راجع أخطاءك تحت وثبّتها.";
 if(evaluation.percent>=70)return "جيد — أخطاؤك محددة تحت، راجعها من المصدر.";
 if(evaluation.percent>=50)return "تحتاج مراجعة — ركّز على الأخطاء تحت ثم أعد دراسة المصدر.";
 return "ابدأ من المصدر من جديد — راجع كل خطأ تحت خطوة بخطوة.";
}
function renderEvaluation(mission,submission){
 var evaluation=(submission.answers&&submission.answers.length===mission.steps.length)?evaluateMission(mission,submission.answers):submission.evaluation;
 var html='<section class="result" id="formResult"><h3>نتيجة الاختبار</h3>';
 if(evaluation.total){
  var entry=examEntryFor(mission);
  html+='<div class="result-hero"><div class="score-ring" style="--pct:'+evaluation.percent+'"><div class="score">'+evaluation.percent+'%</div><small>نتيجتك</small></div>';
  html+='<div class="result-main"><p class="result-grade"><b>'+esc(gradeText(evaluation))+'</b></p>';
  html+='<div class="result-stats"><span><b>'+evaluation.correct+'</b> صح</span><span><b>'+evaluation.errors+'</b> أخطاء</span><span><b>'+evaluation.total+'</b> سؤال مقيّم</span></div>';
  if(mission.retryOf)html+='<div class="result-record"><span>اختبار أغلاط — ما انحسب محاولة جديدة</span>'+(entry&&entry.first?'<span>الأولى ثابتة: '+entry.first.percent+'٪</span>':"")+(entry&&entry.best&&entry.best.attempt>1?'<span>الأكبر: '+entry.best.percent+'٪ — المحاولة '+entry.best.attempt+'</span>':"")+'</div>';
  else if(entry&&entry.first)html+='<div class="result-record"><span>النتيجة الأولى: '+entry.first.percent+'٪</span>'+(entry.best&&entry.best.attempt>1?'<span>الأكبر: '+entry.best.percent+'٪ — المحاولة '+entry.best.attempt+'</span>':'<span>الأكبر هي الأولى</span>')+(entry.attempts>1?'<span>المحاولات: '+entry.attempts+'</span>':"")+'</div>';
  html+='</div></div>';
 }else{
  html+='<p><b>'+esc(gradeText(evaluation))+'</b></p>';
 }
 if(evaluation.writtenTotal)html+='<p class="empty">الأسئلة الكتابية ('+evaluation.writtenTotal+') ما انحسبت صح أو خطأ؛ تحت كل سؤال الجواب الصح ومعنى الإجابة في الكتاب/المصدر عشان تقارن بنفسك.</p>';
 if(evaluation.errors>0)html+='<p><button class="btn" id="retryWrongExam">إعادة الاختبار بالأسئلة اللي أجبتها غلط فقط ('+evaluation.errors+')</button></p><p class="saved">الإعادة فيها أسئلة الغلط من ذا الاختبار بس.</p>';
 else if(evaluation.total)html+='<p class="saved">ما عندك أسئلة غلط في ذا الاختبار، فما فيه إعادة بأسئلة غلط.</p>';
 html+='</section>';
 html+='<h3>مراجعة إجاباتك</h3>';
 evaluation.results.forEach(function(r){
  var step=mission.steps[r.stepIndex],written=isWrittenStep(step);
  html+='<section class="review '+(written?"neutral":r.ok?"ok":"no")+'"><h3>'+(written?"سؤال كتابي للمراجعة":r.ok?"✓ صح":"✗ خطأ")+' — سؤال '+(r.stepIndex+1)+'</h3>';
  html+='<p>'+esc(examPrompt(step))+'</p>';
  if(step.code)html+='<pre>'+esc(step.code)+'</pre>';
  html+='<b>إجابتك:</b><div class="saved-answer">'+esc(r.answer||"(فارغة)")+'</div>';
  html+=answerRevealHtml(step,mission,r,"review-"+r.stepIndex);
  html+='</section>';
 });
 return html;
}
function renderWorkspace(){
 var subject=subjectByCode(selectedCode),missions=missionsFor(subject),subs=submissions();
 var queue=document.getElementById("queue"),active=document.getElementById("active");
 if(!subject.sourced||!missions.length){
  queue.innerHTML="<h2>"+esc(subject.code)+"</h2><p class=\"empty\">لا فورمات عملية بعد.</p>";
  active.innerHTML="<h2>"+esc(subject.code)+"</h2><p class=\"empty\">لا أسئلة بعد.</p>";
  return;
 }
 var groups={};missions.forEach(function(m){(groups[m.kind]=groups[m.kind]||[]).push(m)});
 var html="<h2>فورمات "+esc(subject.code)+"</h2><p class=\"empty\">"+missions.filter(function(m){return missionDone(m,subs)}).length+" من "+missions.length+" فورم مسلّم ومقيّم.</p>";
 Object.keys(groups).forEach(function(kind){
  html+='<div class="group-title">'+esc(kind)+" ("+groups[kind].length+")</div>";
  groups[kind].forEach(function(m){html+='<button class="mission-btn'+(m.id===selectedMissionId?" active":"")+(missionDone(m,subs)?" done":"")+'" data-mission="'+esc(m.id)+'">'+(missionDone(m,subs)?"✓ ":"")+esc(m.title)+"</button>"});
 });
 queue.innerHTML=html;
 Array.prototype.forEach.call(queue.querySelectorAll("[data-mission]"),function(b){b.onclick=function(){selectedMissionId=b.getAttribute("data-mission");viewMode="mission";renderWorkspace()}});
 var mission=missions.find(function(m){return m.id===selectedMissionId})||missions[0];selectedMissionId=mission.id;
 var form=((viewMode==="exam"||viewMode==="result")&&activeExam&&activeExam.subject===subject.code)?activeExam:mission;
 var submission=subs[form.id]||null;
 if(viewMode==="result"&&submission){
  /* صفحة النتيجة بعد ضغط سبمنت: نتيجته وخياراته */
  var evalHtml=renderEvaluation(form,submission);
  var reviewAt=evalHtml.indexOf("<h3>مراجعة إجاباتك</h3>");
  var scoreHtml=reviewAt>=0?evalHtml.slice(0,reviewAt):evalHtml;
  var reviewHtml=reviewAt>=0?evalHtml.slice(reviewAt):"";
  scoreHtml=scoreHtml.replace(/<p><button class="btn" id="retryWrongExam">[\s\S]*?<\/p><p class="saved">الإعادة فيها أسئلة الغلط من ذا الاختبار بس\.<\/p>/,"");
  var wrongCount=wrongStepsFor(form,submission).length;
  active.innerHTML="<h2>نتيجتك</h2>"+scoreHtml+podiumHtml(form)+
   '<div class="result-options">'+
   '<button class="opt-card opt-review" id="showMistakes"><span class="opt-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg></span><b>يشوف أغلاطه</b><small>مراجعة كل سؤال والتصحيح</small></button>'+
   (wrongCount?'<button class="opt-card opt-retry" id="retryWrongOnly"><span class="opt-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg></span><b>يعيد الأغلاط ('+wrongCount+')</b><small>اختبار جديد بأسئلة الغلط بس</small></button>':"")+
   '<button class="opt-card opt-retake" id="retakeExam"><span class="opt-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.3"/><path d="M21 3v6h-6"/></svg></span><b>يعيد الامتحان</b><small>امتحان جديد بنفس الإعدادات</small></button>'+
   '<button class="opt-card opt-home" id="goHome"><span class="opt-icon"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg></span><b>يرجع للصفحة الرئيسية</b></button>'+
   "</div>"+
   '<div id="mistakesReview" hidden>'+reviewHtml+'</div>';
  var showBtn=document.getElementById("showMistakes");
  if(showBtn)showBtn.onclick=function(){
   var box=document.getElementById("mistakesReview");
   if(box){box.hidden=!box.hidden;if(!box.hidden)box.scrollIntoView({behavior:"smooth",block:"start"})}
   renderNotebook();
  };
  var retryBtn2=document.getElementById("retryWrongOnly")||document.getElementById("retryWrongExam");
  if(retryBtn2)retryBtn2.onclick=function(){startRetryWrongExam(subject,form,submission)};
  var retakeBtn=document.getElementById("retakeExam");
  if(retakeBtn)retakeBtn.onclick=function(){
   activeExam=buildExam(subject,form.level||examLevel,form.steps.length,form.revealMode||revealMode,form.unitIds||null,"all");
   if(!activeExam.steps.length)return;
   markQuestionsSeen(activeExam);
   viewMode="exam";
   storageSet("thanawi-practice-active-exam",{subject:subject.code,level:activeExam.level,count:activeExam.steps.length,revealMode:activeExam.revealMode,type:"all",unitIds:activeExam.unitIds,formId:activeExam.id,poolIds:activeExam.steps.map(function(q){return q.poolId})});
   renderWorkspace();renderNotebook();
   window.scrollTo({top:0,behavior:"smooth"});
  };
  var homeBtn=document.getElementById("goHome");
  if(homeBtn)homeBtn.onclick=function(){location.href="index.html"};
  Array.prototype.forEach.call(active.querySelectorAll("[data-source-toggle]"),function(btn){btn.onclick=function(){
   var panel=document.getElementById(btn.getAttribute("data-source-toggle"));
   if(!panel)return;
   panel.hidden=!panel.hidden;
   btn.setAttribute("aria-expanded",panel.hidden?"false":"true");
  }});
  renderNotebook();
  return;
 }
 var answers=form.steps.map(function(_,i){return savedAnswer(form.id,i)});
 var answered=answers.filter(function(v){return v.trim()}).length;
 var formReveal=form.revealMode||revealMode;
 var circleCount=form.steps.filter(isCircleQuestion).length;var trueFalseCount=form.steps.filter(isTrueFalseQuestion).length;var matchCount=form.steps.filter(function(q){return q.qtype==="match"}).length;var graphCount=form.steps.filter(function(q){return !!q.graph}).length;var writtenCount=form.steps.filter(isWrittenStep).length;
 var graphSpan=graphCount?"<span>رسم بياني: "+graphCount+"</span>":"";
 var a="";
 a+="<h2>"+esc(form.title)+"</h2>";
 a+='<div class="progress"><i id="answeredProgress" style="width:'+(form.steps.length?answered/form.steps.length*100:0)+'%"></i></div>';
 a+='<p class="saved" id="answeredCount">جاوبت '+answered+' من '+form.steps.length+'.</p>';
 form.steps.forEach(function(step,i){
  a+='<section class="step"><h3>سؤال '+(i+1)+" من "+form.steps.length+"</h3>"+"<p>"+esc(examPrompt(step))+"</p>"+graphHtml(step);
  if(step.code)a+="<pre>"+esc(step.code)+"</pre>";
  var revealed=revealedAnswer(form.id,i);
  var locked=!!submission||(formReveal==="each"&&!!revealed);
  var correction=locked&&!isWrittenStep(step)?{answer:answers[i],ok:checkStep(step,answers[i]).ok}:null;
  if(isChoiceQuestion(step)){
   a+='<div class="options" id="answer-'+i+'">'+step.options.map(function(opt,oi){
    var selected=normAnswer(answers[i])===normAnswer(opt);
    var isCorrectOpt=normAnswer(opt)===normAnswer(correctAnswerFor(step));
    var mark="";
    if(correction&&selected&&!isCorrectOpt)mark=' <b class="mark-x" aria-label="غلط">✗</b>';
    else if(correction&&selected&&isCorrectOpt)mark=' <b class="mark-ok" aria-label="صح">✓</b>';
    else if(correction&&isCorrectOpt)mark=' <b class="mark-ok" aria-label="الإجابة الصحيحة">✓</b>';
    return '<label class="option-choice'+(correction&&selected&&!isCorrectOpt?" correction-wrong":correction&&isCorrectOpt?" correction-correct":"")+'"><input type="radio" name="answer-'+i+'" data-answer="'+i+'" value="'+esc(opt)+'" '+(selected?"checked":"")+" "+(locked?"disabled":"")+"><span><b>"+["أ","ب","ج","د","هـ","و"][oi]+")</b> "+esc(opt)+mark+"</span></label>";
   }).join("")+"</div>";
  }else if(step.kind==="match"){
   var savedLines=String(answers[i]||"").split(/\n|؛|;/);
   /* خيار إضافي مشتت: إجابة حقيقية من أسئلة المادة نفسها، لا تناسب أي بند في هذا السؤال. */
   var pairRights=step.pairs.map(function(x){return normAnswer(x.right)});
   var distractorPool=[];
   missions.forEach(function(m){m.steps.forEach(function(st){
    if(st.kind==="match"&&st.pairs)st.pairs.forEach(function(p){distractorPool.push(p.right)});
    else if(st.accept&&st.accept[0]&&String(st.accept[0]).length<=64)distractorPool.push(st.accept[0]);
   })});
   var distractor=shuffledDeterministic(distractorPool.filter(function(r,ri,arr){
    var nr=normAnswer(r);
    return r&&String(r).length<=64&&pairRights.indexOf(nr)<0&&!/^(صح|خطأ|جميع ما سبق|كل ما ذكر)/.test(String(r).trim())&&arr.findIndex(function(x){return normAnswer(x)===nr})===ri&&!step.pairs.some(function(p){return norm(p.left).indexOf(norm(r))>=0});
   }),step.prompt+"|"+step.pairs.map(function(x){return x.left}).join("|")+"|distractor")[0];
   var rights=shuffledDeterministic(step.pairs.map(function(x){return x.right}).concat(distractor?[distractor]:[]),step.prompt+"|rights");
   var chosenList=step.pairs.map(function(pair,pi){return String(savedLines[pi]||"").replace(/^\d+\)\s*/,"").trim()});
   var bankRights=rights.slice();
   chosenList.forEach(function(chosen){var at=bankRights.findIndex(function(r){return normAnswer(r)===normAnswer(chosen)});if(at>=0)bankRights.splice(at,1)});
   a+='<div class="match-box" id="answer-'+i+'" data-match-box="'+i+'"'+(locked?' data-match-locked="1"':"")+'>'+
    '<div class="match-bank" data-match-bank="'+i+'" aria-label="خيارات التوصيل"><span class="match-bank-title">'+(correction?"التصحيح: ✗ على الغلط، والصح مكتوب صوبه:":"اسحب كل خيار إلى مكانه الصح:")+'</span>'+
    bankRights.map(function(r){return '<button type="button" class="match-chip" data-match-chip="'+i+'" data-value="'+esc(r)+'" '+(locked?"disabled":"")+">"+esc(r)+"</button>"}).join("")+"</div>"+
    step.pairs.map(function(pair,pi){
     var chosen=chosenList[pi];
     var pairOk=normAnswer(chosen)===normAnswer(pair.right);
     var correctionMark="";
     if(correction&&pairOk)correctionMark='<span class="correction-mark"><b class="mark-ok" aria-label="صح">✓</b></span>';
     else if(correction)correctionMark='<span class="correction-mark"><b class="mark-x" aria-label="غلط">✗</b><span class="correct-beside"><b aria-hidden="true">✓</b> الصح: '+esc(pair.right)+'</span></span>';
     return '<div class="match-row'+(correction?(pairOk?" correction-correct":" correction-wrong"):"")+'"><b>'+(pi+1)+") "+esc(pair.left)+'</b><div class="match-slot'+(chosen?" filled":"")+(correction?" corrected":"")+'" data-match-slot="'+i+'" data-pair="'+pi+'" data-value="'+esc(chosen)+'" role="button" tabindex="'+(locked?"-1":"0")+'" aria-label="مكان إجابة البند '+(pi+1)+'">'+(chosen?'<button type="button" class="match-chip placed'+(correction?(pairOk?" chip-correct":" chip-wrong"):"")+'" data-match-chip="'+i+'" data-value="'+esc(chosen)+'" '+(locked?"disabled":"")+">"+esc(chosen)+"</button>":'<span class="match-placeholder">'+(correction?"(فارغة)":"اسحب الإجابة هنا")+'</span>')+correctionMark+"</div></div>";
    }).join("")+"</div>";
  }else if(step.kind==="exact")a+='<input class="answer'+(/code|كود|شرط|استدعاء/.test(form.title)?" code":"")+'" id="answer-'+i+'" data-answer="'+i+'" placeholder="'+(step.qtype==="complete"?"أكمل الفراغ هنا":"اكتب جوابك هنا — الصيغ المكافئة مقبولة")+'" autocomplete="off" value="'+esc(answers[i])+'" '+(locked?"readonly":"")+">";
  else a+='<textarea id="answer-'+i+'" data-answer="'+i+'" placeholder="'+(step.qtype==="enumerate"?"عدّد هنا: 1) ...\n2) ...\n3) ...":"نفّذ واكتب هنا خطوة بخطوة...")+'" '+(locked?"readonly":"")+">"+esc(answers[i])+"</textarea>";
  if(formReveal==="each"&&!submission){
   if(revealed)a+=answerRevealHtml(step,form,revealed,"each-"+i);
   else a+='<button class="btn ghost" data-submit-answer="'+i+'">سلّم الجواب وورّني الإجابة الصح</button><div id="reveal-'+i+'"></div>';
  }
  a+="</section>";
 });
 if(!submission){
  a+='<div class="form-actions"><div class="feedback" id="formFeedback"></div><button class="btn" id="submitForm">سلّم الاختبار واعرض النتيجة والجواب الصح</button></div>';
 }else a+=renderEvaluation(form,submission);
 active.innerHTML=a;
 var retryBtn=document.getElementById("retryWrongExam");
 if(retryBtn)retryBtn.onclick=function(){startRetryWrongExam(subject,form,submission)};
 Array.prototype.forEach.call(active.querySelectorAll("[data-source-toggle]"),function(btn){btn.onclick=function(){
  var panel=document.getElementById(btn.getAttribute("data-source-toggle"));
  if(!panel)return;
  panel.hidden=!panel.hidden;
  btn.setAttribute("aria-expanded",panel.hidden?"false":"true");
 }});
 function currentAnswerValue(i){
  var step=form.steps[i];
  if(isChoiceQuestion(step)){
   var checked=active.querySelector('input[name="answer-'+i+'"]:checked');
   return checked?checked.value:savedAnswer(form.id,i);
  }
  if(step.kind==="match"){
   var slots=active.querySelectorAll('[data-match-slot="'+i+'"]');
   if(!slots.length)return savedAnswer(form.id,i);
   return Array.prototype.map.call(slots,function(slot,pi){return (pi+1)+") "+(slot.getAttribute("data-value")||"")}).join("\n");
  }
  var field=document.getElementById("answer-"+i);
  return field&&typeof field.value==="string"?field.value:savedAnswer(form.id,i);
 }
 function refreshAnswered(){
  var now=form.steps.map(function(_,j){return savedAnswer(form.id,j)}).filter(function(v){return v.trim()&&!/^\d+\)\s*$/.test(v.trim())}).length;
  var count=document.getElementById("answeredCount"),bar=document.getElementById("answeredProgress");
  if(count)count.textContent="جاوبت "+now+" من "+form.steps.length+".";
  if(bar)bar.style.width=(form.steps.length?now/form.steps.length*100:0)+"%";
 }
 Array.prototype.forEach.call(active.querySelectorAll("[data-match-box]"),function(box){
  if(box.getAttribute("data-match-locked"))return;
  var i=+box.getAttribute("data-match-box"),bank=box.querySelector("[data-match-bank]"),picked=null;
  function makeChip(value,placed){
   var chip=document.createElement("button");
   chip.type="button";chip.className="match-chip"+(placed?" placed":"");
   chip.setAttribute("data-match-chip",i);chip.setAttribute("data-value",value);chip.textContent=value;
   bindChip(chip);return chip;
  }
  function persist(){
   saveAnswer(form.id,i,currentAnswerValue(i));
   refreshAnswered();
  }
  function clearPicked(){
   if(picked)picked.classList.remove("picked");
   picked=null;
   box.querySelectorAll(".match-slot").forEach(function(s){s.classList.remove("ready")});
  }
  function place(chip,slot){
   if(!chip||!slot)return;
   var fromSlot=chip.closest("[data-match-slot]"),value=chip.getAttribute("data-value"),old=slot.getAttribute("data-value")||"";
   if(fromSlot===slot){clearPicked();return}
   chip.remove();
   slot.innerHTML="";slot.setAttribute("data-value",value);slot.classList.add("filled");
   slot.appendChild(makeChip(value,true));
   if(old){
    if(fromSlot){
     fromSlot.innerHTML="";fromSlot.setAttribute("data-value",old);fromSlot.classList.add("filled");
     fromSlot.appendChild(makeChip(old,true));
    }else bank.appendChild(makeChip(old,false));
   }else if(fromSlot){
    fromSlot.setAttribute("data-value","");fromSlot.classList.remove("filled");
    fromSlot.innerHTML='<span class="match-placeholder">اسحب الإجابة هنا</span>';
   }
   clearPicked();persist();
  }
  function returnToBank(chip){
   var fromSlot=chip.closest("[data-match-slot]"),value=chip.getAttribute("data-value");
   if(!fromSlot){clearPicked();return}
   chip.remove();
   fromSlot.setAttribute("data-value","");fromSlot.classList.remove("filled");
   fromSlot.innerHTML='<span class="match-placeholder">اسحب الإجابة هنا</span>';
   bank.appendChild(makeChip(value,false));
   clearPicked();persist();
  }
  function bindChip(chip){
   chip.addEventListener("pointerdown",function(ev){
    if(ev.button!==undefined&&ev.button!==0)return;
    var startX=ev.clientX,startY=ev.clientY,dragging=false,ghost=null;
    function move(e){
     if(!dragging&&Math.hypot(e.clientX-startX,e.clientY-startY)>7){
      dragging=true;clearPicked();
      ghost=chip.cloneNode(true);ghost.className+=" match-ghost";
      ghost.style.width=chip.offsetWidth+"px";document.body.appendChild(ghost);
      chip.classList.add("dragging");
     }
     if(dragging&&ghost){
      e.preventDefault();
      ghost.style.left=(e.clientX-ghost.offsetWidth/2)+"px";
      ghost.style.top=(e.clientY-ghost.offsetHeight/2)+"px";
      box.querySelectorAll(".match-slot,.match-bank").forEach(function(t){t.classList.remove("drop-hover")});
      ghost.style.display="none";
      var under=document.elementFromPoint(e.clientX,e.clientY);
      ghost.style.display="";
      var target=under&&under.closest?under.closest("[data-match-slot],[data-match-bank]"):null;
      if(target&&box.contains(target))target.classList.add("drop-hover");
     }
    }
    function up(e){
     document.removeEventListener("pointermove",move);
     document.removeEventListener("pointerup",up);
     document.removeEventListener("pointercancel",up);
     chip.classList.remove("dragging");
     box.querySelectorAll(".match-slot,.match-bank").forEach(function(t){t.classList.remove("drop-hover")});
     if(ghost)ghost.remove();
     if(dragging){
      var under=document.elementFromPoint(e.clientX,e.clientY);
      var slot=under&&under.closest?under.closest("[data-match-slot]"):null;
      var bankTarget=under&&under.closest?under.closest("[data-match-bank]"):null;
      if(slot&&box.contains(slot))place(chip,slot);
      else if(bankTarget&&box.contains(bankTarget))returnToBank(chip);
     }else{
      if(picked===chip)clearPicked();
      else{
       clearPicked();picked=chip;chip.classList.add("picked");
       box.querySelectorAll(".match-slot").forEach(function(s){s.classList.add("ready")});
      }
     }
    }
    document.addEventListener("pointermove",move,{passive:false});
    document.addEventListener("pointerup",up);
    document.addEventListener("pointercancel",up);
   });
  }
  box.querySelectorAll("[data-match-chip]").forEach(bindChip);
  box.querySelectorAll("[data-match-slot]").forEach(function(slot){
   slot.addEventListener("click",function(ev){
    if(picked&&!ev.target.closest("[data-match-chip]"))place(picked,slot);
   });
   slot.addEventListener("keydown",function(ev){
    if((ev.key==="Enter"||ev.key===" ")&&picked){ev.preventDefault();place(picked,slot)}
   });
  });
  bank.addEventListener("click",function(ev){
   if(picked&&picked.closest("[data-match-slot]")&&!ev.target.closest("[data-match-chip]"))returnToBank(picked);
  });
 });
 Array.prototype.forEach.call(active.querySelectorAll("[data-answer]"),function(field){
  field.addEventListener("input",function(){
   var i=+field.getAttribute("data-answer");
   saveAnswer(form.id,i,field.value);
   var now=form.steps.map(function(_,j){return savedAnswer(form.id,j)}).filter(function(v){return v.trim()}).length;
   var count=document.getElementById("answeredCount"),bar=document.getElementById("answeredProgress");
   if(count)count.textContent="جاوبت "+now+" من "+form.steps.length+".";
   if(bar)bar.style.width=(form.steps.length?now/form.steps.length*100:0)+"%";
  });
 });
 Array.prototype.forEach.call(active.querySelectorAll("[data-submit-answer]"),function(btn){btn.onclick=function(){
  var i=+btn.getAttribute("data-submit-answer"),field=document.getElementById("answer-"+i);
  var value=currentAnswerValue(i);
  saveAnswer(form.id,i,value);
  var box=document.getElementById("reveal-"+i);
  if(!value.trim()){
   if(box)box.innerHTML='<div class="feedback no" style="display:block"><b>اكتب جوابك أولًا</b> ثم سلّمه. ما طلعت الإجابة الصح بعد.</div>';
   if(field)field.focus();
   return;
  }
  var written=isWrittenStep(form.steps[i]);
  var checked=written?{ok:null,msg:form.steps[i].why}:checkStep(form.steps[i],value);
  saveRevealedAnswer(form.id,i,{answer:value,ok:written?null:!!checked.ok,msg:checked.msg,correct:correctAnswerFor(form.steps[i]),revealedAt:new Date().toISOString()});
  if(!written)recordQuestionResult(form,form.steps[i],checked.ok);
  renderWorkspace();
  var target=document.getElementById("answer-"+i);
  if(target)target.scrollIntoView({behavior:"smooth",block:"center"});
 }});
 var submit=document.getElementById("submitForm");
 if(submit)submit.onclick=function(){
  var finalAnswers=form.steps.map(function(_,i){
   var value=currentAnswerValue(i);
   saveAnswer(form.id,i,value);
   return value;
  });
  var missing=finalAnswers.findIndex(function(v){return !v.trim()});
  if(missing<0&&(form.revealMode||revealMode)==="each"){
   missing=finalAnswers.findIndex(function(_,i){return !revealedAnswer(form.id,i)});
   if(missing>=0){
    var fb2=document.getElementById("formFeedback");
    fb2.className="feedback no";
    fb2.innerHTML="<b>لسا ما سلّمت كل جواب.</b> سلّم جواب سؤال "+(missing+1)+" أولًا عشان تطلع إجابته الصح.";
    var field2=document.getElementById("answer-"+missing);if(field2)field2.scrollIntoView({behavior:"smooth",block:"center"});
    return;
   }
  }
  if(missing>=0){
   var fb=document.getElementById("formFeedback");
   fb.className="feedback no";
   fb.innerHTML="<b>لسا ما كملت الفورم.</b> جاوب سؤال "+(missing+1)+" أولًا.";
   var field=document.getElementById("answer-"+missing);if(field)field.focus();
   return;
  }
  var evaluation=evaluateMission(form,finalAnswers);
  var submittedAt=new Date().toISOString();
  var all=submissions();
  all[form.id]={submittedAt:submittedAt,answers:finalAnswers,evaluation:evaluation};
  storageSet("thanawi-practice-submissions-v3",all);
  saveSubmittedMistakes(form,evaluation,submittedAt);
  recordFormResults(form,evaluation);
  recordLeaderboard(form,evaluation);
  viewMode="result";
  renderWorkspace();
  window.scrollTo({top:0,behavior:"smooth"});
  var result=document.getElementById("formResult");
  if(result)result.scrollIntoView({behavior:"smooth",block:"start"});
 };
}
function graphHtml(step){
 if(!step.graph)return "";
 var g=step.graph,W=520,H=300,pad=42;
 var xs=[],ys=[];
 if(g.kind==="bar"){xs=g.labels.map(function(_,i){return i});ys=g.values.concat([0])}
 else{g.points.forEach(function(pt){xs.push(pt[0]);ys.push(pt[1])});xs.push(0);ys.push(0)}
 var minX=Math.min.apply(null,xs),maxX=Math.max.apply(null,xs),minY=Math.min.apply(null,ys),maxY=Math.max.apply(null,ys);
 if(minX===maxX){minX-=1;maxX+=1}if(minY===maxY){minY-=1;maxY+=1}
 var xPad=(maxX-minX)*0.12,yPad=(maxY-minY)*0.15;minX-=xPad;maxX+=xPad;minY-=yPad;maxY+=yPad;
 function X(v){return pad+(v-minX)/(maxX-minX)*(W-pad*1.4)}
 function Y(v){return H-pad-(v-minY)/(maxY-minY)*(H-pad*1.5)}
 var out='<div class="graph-box" role="img" aria-label="رسم بياني للسؤال"><svg viewBox="0 0 '+W+' '+H+'" width="100%" height="auto">';
 for(var gx=Math.ceil(minX);gx<=Math.floor(maxX);gx++)out+='<line x1="'+X(gx)+'" y1="'+pad/2+'" x2="'+X(gx)+'" y2="'+(H-pad)+'" class="graph-grid"/><text x="'+X(gx)+'" y="'+(H-pad+18)+'" class="graph-label" text-anchor="middle">'+gx+'</text>';
 for(var gy=Math.ceil(minY);gy<=Math.floor(maxY);gy++)out+='<line x1="'+pad+'" y1="'+Y(gy)+'" x2="'+(W-pad/2)+'" y2="'+Y(gy)+'" class="graph-grid"/><text x="'+(pad-8)+'" y="'+(Y(gy)+4)+'" class="graph-label" text-anchor="end">'+gy+'</text>';
 if(minX<0&&maxX>0)out+='<line x1="'+X(0)+'" y1="'+pad/2+'" x2="'+X(0)+'" y2="'+(H-pad)+'" class="graph-axis"/>';
 if(minY<0&&maxY>0)out+='<line x1="'+pad+'" y1="'+Y(0)+'" x2="'+(W-pad/2)+'" y2="'+Y(0)+'" class="graph-axis"/>';
 if(g.kind==="bar"){
  var bw=(W-pad*1.4)/g.values.length*0.55;
  g.values.forEach(function(v,i){
   out+='<rect x="'+(X(i)-bw/2)+'" y="'+Y(v)+'" width="'+bw+'" height="'+(Y(0)-Y(v))+'" rx="5" class="graph-bar"/>';
   out+='<text x="'+X(i)+'" y="'+(Y(v)-7)+'" class="graph-value" text-anchor="middle">'+v+'</text>';
   out+='<text x="'+X(i)+'" y="'+(H-pad+18)+'" class="graph-label" text-anchor="middle">'+esc(g.labels[i])+'</text>';
  });
 }else{
  if(g.kind!=="points")out+='<polyline points="'+g.points.map(function(pt){return X(pt[0])+","+Y(pt[1])}).join(" ")+'" class="graph-line"/>';
  g.points.forEach(function(pt){out+='<circle cx="'+X(pt[0])+'" cy="'+Y(pt[1])+'" r="5" class="graph-point"/>'});
 }
 out+='<text x="'+(W-pad/2)+'" y="'+(H-8)+'" class="graph-label" text-anchor="end">'+esc(g.xLabel||"x")+'</text>';
 out+='<text x="12" y="22" class="graph-label">'+esc(g.yLabel||"y")+'</text>';
 return out+"</svg></div>";
}
function renderNotebook(){
 /* دفتر الأخطاء والمراجعة مخفي بطلب Sayed: ما يظهر وقت الاختبار ولا بعد النتيجة.
    مراجعة الأغلاط تبقى من خيار «يشوف أغلاطه» في صفحة النتيجة. */
 var el=document.getElementById("notebook");if(!el)return;
 el.hidden=true;el.innerHTML="";
}
function init(){
 if(!isTrialHost){
  document.getElementById("app").innerHTML='<section class="panel"><h2>اختبار سريع</h2><p><a class="back" href="https://thanawi-bh.web.app/tech-practice.html">افتح اختبار سريع</a></p></section>';
  return;
 }
 renderStats();renderLevels();
 var choice=storageGet("thanawi-practice-exam-choice",{});
 if(EXAM_LEVELS[choice.level])examLevel=choice.level;
 if(+choice.count>0)examCount=Math.floor(+choice.count);
 if(REVEAL_MODES[choice.revealMode])revealMode=choice.revealMode;
 examType="all";
 selectedUnitsBySubject=storageGet("thanawi-practice-selected-lessons",{})||{};
 var wizard=storageGet("thanawi-practice-wizard-v1",{})||{};
 var wanted="";try{wanted=new URLSearchParams(location.search).get("subject")||""}catch(e){}
 selectedCode=subjectByCode(wanted)?wanted:(subjectByCode(wizard.selectedCode)?wizard.selectedCode:"تقن107");
 currentPage=Math.max(1,Math.min(4,Math.floor(+wizard.page||1)));
 var savedExam=storageGet("thanawi-practice-active-exam",null);
 if(savedExam&&savedExam.subject===selectedCode&&EXAM_LEVELS[savedExam.level]){
  examLevel=savedExam.level;examCount=Math.max(1,Math.min(500,Math.floor(+savedExam.count||10)));
  if(REVEAL_MODES[savedExam.revealMode])revealMode=savedExam.revealMode;
  examType="all";
  activeExam=Array.isArray(savedExam.poolIds)&&savedExam.poolIds.length?buildExamByIds(subjectByCode(selectedCode),examLevel,revealMode,Array.isArray(savedExam.unitIds)?savedExam.unitIds:selectedUnitIds(subjectByCode(selectedCode)),savedExam.poolIds,examType):buildExam(subjectByCode(selectedCode),examLevel,examCount,revealMode,Array.isArray(savedExam.unitIds)?savedExam.unitIds:selectedUnitIds(subjectByCode(selectedCode)),examType);
  if(savedExam.retryOf){
   var retrySource={id:savedExam.retryOf,level:examLevel,revealMode:revealMode,examType:examType,examKey:savedExam.sourceExamKey||null,unitIds:Array.isArray(savedExam.unitIds)?savedExam.unitIds:selectedUnitIds(subjectByCode(selectedCode))};
   var retrySteps=Array.isArray(savedExam.retrySteps)&&savedExam.retrySteps.length?savedExam.retrySteps:activeExam.steps;
   activeExam=buildRetryExam(subjectByCode(selectedCode),retrySource,retrySteps,savedExam.retryAttempt||"saved");
  }
  if(activeExam.id===savedExam.formId)viewMode="exam";
 }
 document.getElementById("subjectSearch").addEventListener("input",renderSubjects);
 renderSubjects();selectSubject(selectedCode);renderNotebook();
 setPage(currentPage,false);
 loadDeepBank();
}
/* بنك الأسئلة الكبير يتحمّل بالخلفية بعد ما تطلع المواد جاهزة، مو يحجب الصفحة */
var deepBankLoading=false;
function loadDeepBank(){
 if(deepBankLoading||typeof DEEP_MCQ_DATA!=="undefined")return;
 deepBankLoading=true;
 var sc=document.createElement("script");
 sc.src="deep-mcq-data.js?v=202612302500";
 sc.onload=function(){
  missionsCache={};basePoolCache={};
  var has={};DEEP_MCQ_DATA.forEach(function(q){has[q.subject]=1});
  PRACTICE_SUBJECTS.forEach(function(s){if(has[s.code])s.sourced=true});
  renderSubjects();
  if(selectedCode&&subjectByCode(selectedCode))selectSubject(selectedCode);
  renderNotebook();setPage(currentPage,false);
 };
 document.body.appendChild(sc);
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init()}
if(typeof module!=="undefined"&&module.exports){module.exports={EXACT:EXACT,missionsFor:missionsFor,allMissions:allMissions,checkStep:checkStep,evaluateMission:evaluateMission,questionPool:questionPool,poolCounts:poolCounts,buildExam:buildExam,buildExamByIds:buildExamByIds,bankCounts:bankCounts,baseQuestionPool:baseQuestionPool,questionHistory:questionHistory,markQuestionsSeen:markQuestionsSeen,recordQuestionResult:recordQuestionResult,recordFormResults:recordFormResults,norm:norm,cloze:cloze,examUnits:examUnits,selectedUnitIds:selectedUnitIds,isEquationStep:isEquationStep,correctAnswerFor:correctAnswerFor,answerRevealHtml:answerRevealHtml,solutionSteps:solutionSteps,detailedSolutionHtml:detailedSolutionHtml,sourcePlaceHtml:sourcePlaceHtml,acceptedForms:acceptedForms,isWrittenStep:isWrittenStep,checkExact:checkExact,equivalentTextAnswer:equivalentTextAnswer,canGoPage:canGoPage,setPage:setPage,examPrompt:examPrompt,QTYPE_LABELS:QTYPE_LABELS,EXAM_TYPES:EXAM_TYPES,isCircleQuestion:isCircleQuestion,isTrueFalseQuestion:isTrueFalseQuestion,isChoiceQuestion:isChoiceQuestion,isEnumerateStep:isEnumerateStep,enumerateAnswers:enumerateAnswers,sourceToggleHtml:sourceToggleHtml,wrongStepsFor:wrongStepsFor,buildRetryExam:buildRetryExam,mistakes:mistakes,examKeyOf:examKeyOf,examLabelOf:examLabelOf,recordLeaderboard:recordLeaderboard,examStandings:examStandings,examEntryFor:examEntryFor,podiumHtml:podiumHtml,englishPromptText:englishPromptText,normalizeEnglishStep:normalizeEnglishStep}}

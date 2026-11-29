// =====================================================================
//  أسئلة الاختبار  |  Test questions
//  ده الملف الوحيد اللي محتاج تعدّله علشان تغيّر الأسئلة.
//
//  كل سؤال شكله كده:
//    {
//      q: "نص السؤال",
//      a: [
//        "الاختيار A (أ)",
//        "الاختيار B (ب)",
//        "الاختيار C (ج)",
//        "الاختيار D (د)"
//      ],
//      correct: "A"      // حرف الإجابة الصح: A أو B أو C أو D
//    },
//
//  - بين كل سؤال والتاني لازم فاصلة ,
//  - النص يفضل جوه علامات التنصيص "..."
//  - لو النص نفسه فيه " استخدم « » بدلها
//  - قائمة ar (العربي) وقائمة en (الإنجليزي) لازم يكون فيهم نفس عدد الأسئلة
//    وبنفس الترتيب، لأن النتيجة بتتحسب على رقم السؤال.
// =====================================================================

window.QUESTIONS = {

  ar: [
    // ---------- 1 ----------
    {
      q: "يقول العميل: «غسالتي فيها بخار، أختار أنهي برنامج عشان البخار يشتغل؟» ما الرد الصحيح؟",
      a: [
        "Eco أو Quick أو Auto",
        "Auto أو Quick & Dry أو Eco",
        "Power أو Dual Spray أو Care",
        "البخار يشتغل مع كل البرامج"
      ],
      correct: "C"
    },

    // ---------- 2 ----------
    {
      q: "يقول العميل: « ظهر على الشاشة حرفين ST، هو كده فيه عطل؟» ما الرد الصحيح؟",
      a: [
        "أيوه، ده عطل في حساس المياه وهنعملك بلاغ",
        "ده معناه إن خزان الملح فاضي",
        "لازم تنضّف فلتر الصرف",
        "لا، ده مش عطل؛ ده معناه إن الغسالة بتعمل تعقيم بالأشعة فوق البنفسجية"
      ],
      correct: "D"
    },

    // ---------- 3 ----------
    {
      q: "يقول العميل: «الفني حط ملح في الغسالة، هو الملح ده لازمته إيه؟» ما الرد الصحيح؟",
      a: [
        "بيجفف الأطباق ويديها لمعة",
        "بيشيل الطبقة الدهنية من على الأطباق وبيعالج عسر المياه",
        "بيدّي ريحة حلوة للغسالة",
        "بيقلل صوت الرشاش"
      ],
      correct: "B"
    },

    // ---------- 4 ----------
    {
      q: "يقول العميل: «أنا بستخدم أقراص 3 في 1، أحط ملح وزيت كمان؟ وعلامة الملح منورة على طول!» ما الرد الصحيح؟",
      a: [
        "أيوه حط ملح وزيت مع القرص عشان النتيجة تبقى أحسن",
        "حط القرص في أرضية الغسالة",
        "لا، خلّي خزان الملح والزيت فاضيين، ونور علامتي الملح والزيت طبيعي جداً",
        "حط ملح بس واستغنى عن الزيت"
      ],
      correct: "C"
    },

    // ---------- 5 ----------
    {
      q: "يقول العميل: «الأطباق بتطلع مبلولة ومن غير لمعة، إيه اللي ناقص؟» ما الرد الصحيح؟",
      a: [
        "غالباً الزيت (Rinse Aid) ناقص، لأنه المسؤول عن التجفيف واللمعة",
        "الملح ناقص لأنه المسؤول عن التجفيف",
        "لازم تزوّد كمية المسحوق",
        "فلتر الصرف مسدود"
      ],
      correct: "A"
    },

    // ---------- 6 ----------
    {
      q: "يقول العميل: «اخترت برنامج Auto وظهر حرف F على الشاشة بدل الوقت، ده طبيعي؟» ما الرد الصحيح؟",
      a: [
        "طبيعي؛ البرنامج بيقيس عكارة المياه عشان يحدد نسبة الاتساخ والوقت، وبيظهر حرف F",
        "ده عطل ولازم نعمل بلاغ",
        "معناه إن البرنامج ده للأكواب بس",
        "معناه إن المسحوق خلص"
      ],
      correct: "A"
    },

    // ---------- 7 ----------
    {
      q: "يقول العميل: «الغسالة بتطلع صوت خبط عالي وهي بتغسل.» ما الرد الصحيح؟",
      a: [
        "ده صوت مروحة التجفيف وطبيعي",
        "ده صوت فتح درج المسحوق",
        "ضغط المياه عندك عالي",
        "غالباً فيه طبق أو معلقة أو سكينة بتعيق دوران الرشاش، افتح الباب واتأكد"
      ],
      correct: "D"
    },

    // ---------- 8 ----------
    {
      q: "يقول العميل: «الأطباق مش بتنضف، وأنا دايماً بدوس Half Load مع إن الرفين مليانين.» ما الرد الصحيح؟",
      a: [
        "Half Load بيشغّل رشاش واحد بس، فلازم تلغيه لما الرفين يكونوا مليانين",
        "Half Load بيمنع سحب المسحوق",
        "Half Load بيقلل حرارة المياه",
        "Half Load بيوقف سحب الملح"
      ],
      correct: "A"
    },

    // ---------- 9 ----------
    {
      q: "يقول العميل: «في آخر الدورة ظهر على الشاشة nE، أعمل إيه؟» ما الرد الصحيح؟",
      a: [
        "زوّد مؤشر الزيت درجة",
        "هنعملك بلاغ فوراً، لأن ده معناه تلف في موتور الفايرو",
        "نضّف الرشاش بس",
        "ده طبيعي متقلقش"
      ],
      correct: "B"
    },

    // ---------- 10 ----------
    {
      q: "يقول العميل: «الأطباق بتطلع مجيّرة كل دورة، ولمبة الملح مش منورة، والمشكلة بدأت من ساعة ما حطيت ملح آخر مرة.» ما الرد الصحيح؟",
      a: [
        "زوّد كمية المسحوق",
        "اظبط معدل سحب الملح على H0",
        "اتأكد إن غطاء الملح مقفول كويس والكاوتش بتاعه سليم، ولو فيه تآكل هنعمل بلاغ فوراً",
        "استخدم برنامج Quick"
      ],
      correct: "C"
    },

    // ---------- 11 ----------
    {
      q: "يقول العميل: «يعني إيه LinearCooling؟» ما الرد الأدق؟",
      a: [
        "تقنية بتقلل تذبذب درجة الحرارة جوه الثلاجة لحدود ±0.5 درجة، فالأكل يحافظ على رطوبته وطزاجته مدة أطول",
        "تقنية بتبرّد الثلاجة في خط مستقيم من فوق لتحت بس",
        "تقنية بتخلي الثلاجة توصل لـ 0 درجة في دقيقة",
        "تقنية بتوقف الكمبروسر خالص بالليل"
      ],
      correct: "A"
    },

    // ---------- 12 ----------
    {
      q: "يقول العميل: «لاحظت إن الهوا اللي بيطلع ناحية الباب (DoorCooling+) بيقف أول ما أفتح الباب، هي بايظة؟» ما الرد الصحيح؟",
      a: [
        "أيوه، ده عطل في المروحة ولازم فني",
        "ده معناه إن الفلتر محتاج يتغيّر",
        "ده طبيعي، الخاصية مصممة إنها توقف لما الباب يتفتح وترجع تشتغل لما يتقفل",
        "ده معناه إن الكمبروسر فاصل"
      ],
      correct: "C"
    },

    // ---------- 13 ----------
    {
      q: "يقول العميل: «الثلاجة فيها Hygiene Fresh+، دي بتعمل إيه؟» ما الرد الصحيح؟",
      a: [
        "فلتر هوا بيقلل البكتيريا لحد 99.999% ويقلل الروايح جوه الثلاجة",
        "فلتر بيفلتر مية الديسبنسر بس",
        "لمبة بتعقّم الأكل نفسه",
        "خاصية بتنضف الثلاجة من جوه لوحدها من غير ما تمسحها"
      ],
      correct: "A"
    },

    // ---------- 14 ----------
    {
      q: "يقول العميل: «الكمبروسر شغال تقريبًا على طول بس صوته هادي، هي فيها مشكلة؟» ما الرد الصحيح؟",
      a: [
        "ده طبيعي في الإنفرتر، بيشتغل فترات طويلة على سرعة منخفضة بدل ما يفصل ويشتغل كل شوية",
        "ده عطل في الثرموستات ولازم يتغيّر",
        "ده معناه إن الفريون ناقص",
        "ده معناه إن الباب مفتوح"
      ],
      correct: "A"
    },

    // ---------- 15 ----------
    {
      q: "يقول العميل: «جايب كمية لحمة كبيرة وعاوز أجمّدها بسرعة» إيه الخاصية المناسبة؟",
      a: [
        "Vacation Mode",
        "Express Freeze: بتسرّع التجميد مؤقتًا وبتفصل لوحدها بعد مدة",
        "Door Cooling+",
        "Display Lock"
      ],
      correct: "B"
    },

    // ---------- 16 ----------
    {
      q: "يقول العميل: «درج الخضار فيه مفتاح بيتحرك، ده لإيه؟» ما الرد الصحيح؟",
      a: [
        "ده قفل للدرج",
        "ده لتشغيل لمبة الدرج",
        "ده بيغيّر درجة حرارة الفريزر",
        "ده للتحكم في الرطوبة جوه الدرج حسب نوع الخضار أو الفاكهة اللي فيه"
      ],
      correct: "D"
    },

    // ---------- 17 ----------
    {
      q: "يقول العميل: «مكتوب على الثلاجة 635 لتر، ده معناه إيه؟» ما الرد الصحيح؟",
      a: [
        "أقصى وزن أكل تشيله الثلاجة",
        "السعة التخزينية للثلاجة، أي حجم المساحة الداخلية المتاحة للتخزين",
        "استهلاك الكهربا في السنة",
        "كمية الفريون اللي جوه الثلاجة"
      ],
      correct: "B"
    },

    // ---------- 18 ----------
    {
      q: "يقول العميل: «جناب الثلاجة من برا سخنة، ده خطر؟» ما الرد الصحيح؟",
      a: [
        "أيوه، افصل الثلاجة فورًا",
        "ده تسريب فريون",
        "ده طبيعي لأن فيه مواسير بتطلّع الحرارة وبتعمل اذابة للثلج، بس لازم تسيب مسافة تهوية حوالين الثلاجة",
        "ده معناه إن الكمبروسر هيتحرق"
      ],
      correct: "C"
    },

    // ---------- 19 ----------
    {
      q: "يقول العميل: «الثلاجة بتطلع صوت زي مية بتجري أو طقطقة خفيفة» ما الرد الصحيح؟",
      a: [
        "ده تسريب مية من الديسبنسر",
        "ده طبيعي، صوت سريان سائل التبريد وصوت تمدد وانكماش الأجزاء أثناء التذويب",
        "ده عطل في الموتور",
        "ده معناه إن الباب مش مقفول"
      ],
      correct: "B"
    },

    // ---------- 20 ----------
    {
      q: "يقول العميل: «مية الديسبنسر طعمها اتغيّر ونزولها بقى أبطأ» ما الرد الصحيح؟",
      a: [
        "ده عطل في الكمبروسر",
        "اقفل محبس المية خالص",
        "غالبًا فلتر المية محتاج يتغيّر، ويفضّل تغييره كل حوالي 6 شهور",
        "شغّل Express Freeze"
      ],
      correct: "C"
    },

    // ---------- 21 ----------
    {
      q: "يقول العميل: «البياع قالي إن الغسالة فيها TurboWash، يعني إيه بالظبط؟» ما الرد الأدق؟",
      a: [
        "عصر بسرعة أعلى من العادي عشان الهدوم تنشف أسرع",
        "بخار بيعقّم الهدوم ويقلل الكرمشة",
        "رشاشات بتضخ مية ومنظف بضغط عالي مباشرة على الهدوم، فتقلل وقت الغسيل مع الحفاظ على كفاءة التنظيف",
        "برنامج بيغسل على مية ساقعة بس لتوفير الكهربا"
      ],
      correct: "C"
    },

    // ---------- 22 ----------
    {
      q: "يقول العميل: «شغّلت برنامج الصوف ومحستش إن خاصية AI DD اشتغلت» ما الرد الصحيح؟",
      a: [
        "الخاصية بتشتغل في كل البرامج، يبقى فيه عطل في الحساس",
        "لازم تفعّلها من تطبيق ThinQ الأول",
        "الخاصية بتشتغل بس لو الحمولة أكتر من نص السعة",
        "الخاصية متاحة في برامج معينة زي القطن والأقمشة المختلطة والـ Easy Care، فمش هتشتغل مع كل البرامج"
      ],
      correct: "D"
    },

    // ---------- 23 ----------
    {
      q: "يقول العميل: «إيه ميزة الموتور Inverter Direct Drive عن الموتور العادي؟» ما الرد الصحيح؟",
      a: [
        "إنه بيسخّن المية أسرع",
        "إنه بيشتغل بالبطارية لو الكهربا قطعت",
        "إن الموتور متوصل بالحلة مباشرة من غير سير وبكرة، فده بيقلل الصوت والاهتزاز وعدد الأجزاء المتحركة",
        "إنه بيخلي الغسالة تكمّل البرنامج من غير مية"
      ],
      correct: "C"
    },

    // ---------- 24 ----------
    {
      q: "يقول العميل: «ابني عنده حساسية، إيه البرنامج المناسب لهدومه ومفارشه؟» ما الرد الصحيح؟",
      a: [
        "برنامج Quick Wash عشان الهدوم متقعدش في المية كتير",
        "برنامج الصوف عشان مش بيأثر على القماش",
        "برنامج Tub Clean",
        "برنامج Allergy Care اللي بيستخدم البخار ويقلل حوالي 99.9% من مسببات الحساسية زي حشرة عتة الغبار"
      ],
      correct: "D"
    },

    // ---------- 25 ----------
    {
      q: "يقول العميل: «عندي قميص نضيف بس مكرمش وريحته مكتومة ومش عاوز أغسله غسلة كاملة» إيه الخاصية المناسبة؟",
      a: [
        "Steam Refresh: بخار بينعش الهدوم الناشفة ويقلل الكرمشة والروايح من غير غسلة كاملة",
        "Tub Clean",
        "Rinse + Spin",
        "TurboWash"
      ],
      correct: "A"
    },

    // ---------- 26 ----------
    {
      q: "يقول العميل: «البرنامج اشتغل ونسيت أحط شراب، أقدر أفتح الباب؟» ما الرد الصحيح؟",
      a: [
        "مستحيل تفتح الباب لحد ما البرنامج يخلص",
        "افصل الغسالة من الكهربا والباب هيفتح",
        "اضغط Start/Pause، ولو مستوى المية ودرجة الحرارة يسمحوا الباب هيتفتح وتقدر تضيف القطعة (Add Item)",
        "افتح الباب بالقوة، ده مش هيأثر"
      ],
      correct: "C"
    },

    // ---------- 27 ----------
    {
      q: "يقول العميل: «إيه فايدة تطبيق LG ThinQ مع الغسالة؟» ما الرد الأشمل؟",
      a: [
        "بس بيبعت إشعار لما البرنامج يخلص",
        "بيستخدم عشان تحجز صيانة بس",
        "بيغيّر سرعة الموتور الأقصى",
        "متابعة حالة الغسالة وتشغيلها عن بعد، وتنزيل برامج غسيل جديدة، وعمل Smart Diagnosis للأعطال"
      ],
      correct: "D"
    },

    // ---------- 28 ----------
    {
      q: "يقول العميل: «حاولت أشغّل الغسالة من الموبايل بالتطبيق ومش بتستجيب» ما أول حاجة نتأكد منها؟",
      a: [
        "إن خاصية Remote Start متفعّلة من على الغسالة نفسها والباب مقفول والغسالة متوصلة بالواي فاي",
        "إن الموبايل مشحون أكتر من 50%",
        "إن الغسالة متشغلتش قبل كده خالص",
        "إن فيه برنامج Tub Clean متسجل"
      ],
      correct: "A"
    },

    // ---------- 29 ----------
    {
      q: "يقول العميل: «غسالتي غسالة ومجفف 10.5/7 كيلو، ليه مش بتنشّف الغسلة كلها مرة واحدة؟» ما الرد الصحيح؟",
      a: [
        "الغسالة فيها عطل في السخان",
        "لازم تشغّل التجفيف مرتين دايمًا",
        "الرقم الأول سعة الغسيل والتاني سعة التجفيف، فالتجفيف أقصاه 7 كيلو، ولو الغسلة أكبر لازم تتقسم",
        "المجفف بيشتغل بس على الهدوم القطن"
      ],
      correct: "C"
    },

    // ---------- 30 ----------
    {
      q: "يقول العميل: «مكتوب على الغسالة 1400 RPM، ده معناه إيه؟» ما الرد الصحيح؟",
      a: [
        "إن الغسالة بتخلص الغسلة في 14 دقيقة",
        "أقصى سرعة عصر للحلة في الدقيقة، وكل ما تزيد الهدوم بتطلع أنشف",
        "استهلاك الكهربا بالوات",
        "عدد الغسلات اللي الموتور مضمون فيها"
      ],
      correct: "B"
    },

    // ---------- 31 ----------
    {
      q: "يقول العميل: «إيه الفرق بين WashTower وإني أحط مجفف فوق غسالة عادية؟» ما الرد الصحيح؟",
      a: [
        "مفيش أي فرق غير اللون",
        "WashTower غسالة بس من غير مجفف",
        "WashTower بتغسل وتنشف في نفس الحلة",
        "WashTower وحدة واحدة متكاملة (غسالة ومجفف) بلوحة تحكم في النص بين الاتنين، من غير ما تحتاج كيت تركيب فوق بعض"
      ],
      correct: "D"
    },

    // ---------- 32 ----------
    {
      q: "يقول العميل: «إيه ميزة المجفف الهيت بامب (Heat Pump) عن المجفف العادي؟» ما الرد الصحيح؟",
      a: [
        "بينشّف أسرع بكتير لأنه بيستخدم حرارة أعلى",
        "بيعيد استخدام الحرارة وبيشتغل على درجة حرارة أقل، فيوفر كهربا ويقلل تلف الهدوم",
        "مش محتاج تنظيف فلاتر خالص",
        "بيحتاج خط مية عشان يشتغل"
      ],
      correct: "B"
    },

    // ---------- 33 ----------
    {
      q: "يقول العميل: «المجفف بيقف لوحده قبل الوقت المكتوب على الشاشة» ما التفسير الأرجح؟",
      a: [
        "فيه عطل في التايمر",
        "الكهربا ضعيفة",
        "خاصية Sensor Dry بتحس برطوبة الهدوم وبتقفل لما الهدوم تنشف، فده طبيعي",
        "الباب مش مقفول"
      ],
      correct: "C"
    },

    // ---------- 34 ----------
    {
      q: "يقول العميل: «الغسالة الفرونت لود المية اللي باينة في الحلة قليلة جدًا، هي مش بتسحب مية كفاية؟» ما الرد الصحيح؟",
      a: [
        "أيوه، ده عطل في محبس الدخول",
        "زوّد ضغط المية من المحبس",
        "ده عطل في حساس المستوى ولازم فني",
        "ده طبيعي، الفرونت لود بتستخدم مية أقل وبتعتمد على رفع الهدوم وإسقاطها، والحساسات بتحدد الكمية حسب الحمولة"
      ],
      correct: "D"
    },

    // ---------- 35 ----------
    {
      q: "يقول العميل: «كل ما أغسل البطانية لوحدها الغسالة تعمل UE» ما التفسير الصحيح؟",
      a: [
        "عطل في الموتور ولازم يتغير",
        "القطعة الواحدة التقيلة بتتجمع في جنب واحد من الحلة؛ استخدم برنامج المفارش/الأغطية المناسب أو زوّد قطع مشابهة لتوازن الحمولة",
        "المحبس مقفول",
        "لازم تزوّد المسحوق"
      ],
      correct: "B"
    },

    // ---------- 36 ----------
    {
      q: "العميل قال: «دي تالت مرة أكلمكم!». أنهي رد هو الأكثر احترافية؟",
      a: [
        "بعتذر جدًا إن حضرتك اضطريت تكلمنا 3 مرات. أنا هتابع الشكوى بنفسي وهكلم حضرتك بكرة الساعة 12.",
        "حضرتك معاك حق، بس السيستم كان واقع الأسبوع اللي فات.",
        "بعتذر جدًا يا فندم، هبلّغ القسم المختص وهما هيتواصلوا مع حضرتك.",
        "أنا فاهم زعل حضرتك جدًا ومن حقك، وهنحاول نحلها في أسرع وقت."
      ],
      correct: "A"
    },

    // ---------- 37 ----------
    {
      q: "أنهي جملة فيها دفاع عن النفس، حتى لو شكلها مؤدب؟",
      a: [
        "اللي ظاهر عندي على السيستم إن الزيارة اتحددت يوم الخميس.",
        "خليني أتأكد من التفاصيل علشان أدي حضرتك معلومة دقيقة.",
        "يا فندم أنا مش اللي سجلت الطلب، بس هشوفلك الموضوع.",
        "بعتذر عن اللخبطة، هراجع الطلب حالًا."
      ],
      correct: "C"
    },

    // ---------- 38 ----------
    {
      q: "العميل بيقول «الفني ما جاش خالص»، والسيستم بيقول إن الفني راح. أفضل رد:",
      a: [
        "يا فندم السيستم بيقول إن الفني راح، فأكيد حضرتك ماكنتش موجود.",
        "أنا مقدّر كلام حضرتك، واللي ظاهر عندي إن الفني وصل الساعة 2. خليني أتأكد معاه وأحجزلك معاد يناسبك.",
        "أنا مصدق حضرتك، وهلغي الزيارة اللي على السيستم.",
        "أنا مقدّر كلام حضرتك، بس السيستم مبيغلطش."
      ],
      correct: "B"
    },

    // ---------- 39 ----------
    {
      q: "العميل سكت بعد ما حكى المشكلة. أفضل تصرف:",
      a: [
        "تبدأ فورًا في الحل علشان توفر وقته",
        "تعتذر وتشرح السياسة على طول",
        "تسأله \"في حاجة تانية؟\" وتسجل الشكوى",
        "تستنى لحظة، وتلخّص الوقائع وإحساسه، وتسأل \"صح كده؟\""
      ],
      correct: "D"
    },

    // ---------- 40 ----------
    {
      q: "العميل رغاي ودخل في تفاصيل جانبية كتير. أفضل جملة للسيطرة على المكالمة:",
      a: [
        "يا فندم ممكن تدخل في الموضوع على طول؟",
        "باختصار حضرتك عايز إيه بالظبط؟",
        "النقطة دي مهمة وسجلتها، وخليني نخلّص الأول موضوع التلاجة: الصوت بدأ إمتى؟",
        "تسيبه يتكلم لحد ما يخلّص مهما طوّل"
      ],
      correct: "C"
    },

    // ---------- 41 ----------
    {
      q: "العميل بيقول: «أنا بعتلكم صور وفيديو ومحدش بيرد!». الإحساس الأساسي غالبًا:",
      a: [
        "إحساس إنه متجاهَل ومش مصدّقينه",
        "زعل من سعر التصليح",
        "استعجال على معاد الفني",
        "رغبة إنه يكلم المدير"
      ],
      correct: "A"
    },

    // ---------- 42 ----------
    {
      q: "أنهي جملة تعاطف هي الأقوى؟",
      a: [
        "أنا فاهم إحساس حضرتك.",
        "نعتذر جدًا عن أي إزعاج حصل لحضرتك.",
        "أنا لو مكان حضرتك كنت هتعصب أكتر.",
        "حضرتك من غير غسالة بقالك أسبوع ومعاك أطفال، ومن حقك تتضايق."
      ],
      correct: "D"
    },

    // ---------- 43 ----------
    {
      q: "العميل قال مرة واحدة وهو متعصب من التأخير: «إنتوا شركة نصابين!». الخطوة الصح:",
      a: [
        "تدي له الإنذار الأول فورًا",
        "تتقبّل زعله من غير ما تعيد الكلمة، وتركز على اللي هتعمله",
        "تدافع عن الشركة وتوضح إنها شركة محترمة",
        "تطلب منه يهدى الأول قبل ما تكمل"
      ],
      correct: "B"
    },

    // ---------- 44 ----------
    {
      q: "حسيت إنك ابتديت تتعصب من العميل. أول حاجة تعملها:",
      a: [
        "تاخد 3 ثواني نفس، وتفصل بين كلامه وبين شخصك قبل ما ترد",
        "ترد بسرعة قبل ما تنسى النقطة",
        "تحطه على الانتظار من غير ما تقوله",
        "تقوله إنك بتحاول تساعده وهو مش متعاون"
      ],
      correct: "A"
    },

    // ---------- 45 ----------
    {
      q: "أنهي رد على طلب استبدال مرفوض هو الأفضل؟",
      a: [
        "للأسف ده ضد سياسة الشركة يا فندم.",
        "فاهم إحساس حضرتك، بس السياسة مبتسمحش بالاستبدال.",
        "فاهم إحساس حضرتك. حسب السياسة الاستبدال بيكون بشروط منها ___، وفي حالة حضرتك ___، واللي أقدر أعمله ___. كده واضح؟",
        "الشركة هي اللي بتحدد السياسة، وأنا مقدرش أعمل حاجة."
      ],
      correct: "C"
    },

    // ---------- 46 ----------
    {
      q: "العميل سأل: «ليه الضمان مبيغطيش الجوان؟» ومفيش سبب معتمد عندك. الصح:",
      a: [
        "تقول سبب منطقي من عندك علشان يقتنع",
        "توضح السياسة زي ما هي، وتقوله إنك هتتأكد من السبب المعتمد وترد عليه",
        "تقول إن ده قرار الإدارة ومفيش سبب",
        "تقول إن كل الشركات كده"
      ],
      correct: "B"
    },

    // ---------- 47 ----------
    {
      q: "العميل اعترض للمرة التانية على نفس السياسة. أفضل رد:",
      a: [
        "زي ما قلت لحضرتك، دي السياسة.",
        "خليني أوضحها بطريقة تانية، وتعيد نفس النقطة بكلام مختلف",
        "أنا فاهم، بس مش هقدر أعمل أكتر من كده.",
        "تضيف حاجة جديدة: رقم، مستند، طلب مراجعة، أو اختيار تاني"
      ],
      correct: "D"
    },

    // ---------- 48 ----------
    {
      q: "أنهي وعد مسموح للاستشاري؟",
      a: [
        "هرفع طلب الاستبدال، وإن شاء الله هيتوافق عليه.",
        "الرسوم دي هتتلغي أكيد بعد المراجعة.",
        "هرفع طلب مراجعة الرسوم، وهكلم حضرتك بكرة الساعة 2 بالرد.",
        "هخلّي المدير يكلم حضرتك النهارده."
      ],
      correct: "C"
    },

    // ---------- 49 ----------
    {
      q: "أنهي «لا» احترافية؟",
      a: [
        "فاهم زعل حضرتك. الاستبدال مش متاح لأن ___ (سبب معتمد)، واللي أقدر أعمله إني ___.",
        "للأسف مش هنقدر نستبدل يا فندم.",
        "مش هنقدر نستبدل، بس ممكن تجرب تكلم المدير.",
        "هشوف الموضوع وأرد على حضرتك."
      ],
      correct: "A"
    },

    // ---------- 50 ----------
    {
      q: "العميل هدد إنه هيشتكي لجهاز حماية المستهلك. أفضل رد:",
      a: [
        "براحتك يا فندم، ده حقك.",
        "مفيش داعي، إحنا أكيد هنحل المشكلة.",
        "تحوّله للمدير على طول",
        "ده حق حضرتك طبعًا، وأنا عايز أحل الموضوع معاك دلوقتي: اللي هعمله هو ___، وهكلم حضرتك يوم ___."
      ],
      correct: "D"
    }
  ],

  en: [
    // ---------- 1 ----------
    {
      q: "The customer says: “My dishwasher has steam. Which program do I pick to get the steam working?” What is the correct response?",
      a: [
        "Eco, Quick, or Auto",
        "Auto, Quick & Dry, or Eco",
        "Power, Dual Spray, or Care",
        "Steam works with every program"
      ],
      correct: "C"
    },

    // ---------- 2 ----------
    {
      q: "The customer says: “After I turned on UV, the display shows ST. Is something broken?” What is the correct response?",
      a: [
        "Yes, it’s a water sensor fault; we’ll open a service request",
        "It means the salt tank is empty",
        "You need to clean the drain filter",
        "No, it’s not a fault; it means the dishwasher is performing UV sterilization"
      ],
      correct: "D"
    },

    // ---------- 3 ----------
    {
      q: "The customer says: “The technician put salt in the dishwasher. What is it for?” What is the correct response?",
      a: [
        "It dries the dishes and makes them shine",
        "It removes the grease layer from dishes and treats water hardness",
        "It gives the machine a nice smell",
        "It reduces spray arm noise"
      ],
      correct: "B"
    },

    // ---------- 4 ----------
    {
      q: "The customer says: “I use 3-in-1 tablets. Should I add salt and rinse aid too? And the salt light is always on!” What is the correct response?",
      a: [
        "Yes, add salt and rinse aid with the tablet for better results",
        "Put the tablet on the floor of the tub",
        "No, keep the salt and rinse aid tanks empty; the salt and rinse aid lights staying on is completely normal",
        "Add salt only and skip the rinse aid"
      ],
      correct: "C"
    },

    // ---------- 5 ----------
    {
      q: "The customer says: “My dishes come out wet and without any shine. What’s missing?” What is the correct response?",
      a: [
        "Most likely the rinse aid is low, since it is responsible for drying and shine",
        "The salt is low, since it is responsible for drying",
        "You need to add more detergent",
        "The drain filter is clogged"
      ],
      correct: "A"
    },

    // ---------- 6 ----------
    {
      q: "The customer says: “I chose Auto and the display shows F instead of a time. Is that normal?” What is the correct response?",
      a: [
        "Yes; the program measures water turbidity to determine soil level and time, and shows the letter F",
        "It’s a fault and needs a service request",
        "It means this program is for glasses only",
        "It means you’ve run out of detergent"
      ],
      correct: "A"
    },

    // ---------- 7 ----------
    {
      q: "The customer says: “The dishwasher makes a loud knocking noise while washing.” What is the correct response?",
      a: [
        "That’s the drying fan; it’s normal",
        "That’s the detergent dispenser opening",
        "Your water pressure is too high",
        "A plate, spoon, or knife is probably blocking the spray arm; open the door and check"
      ],
      correct: "D"
    },

    // ---------- 8 ----------
    {
      q: "The customer says: “My dishes aren’t getting clean, and I always press Half Load even though both racks are full.” What is the correct response?",
      a: [
        "Half Load runs only one spray arm, so turn it off when both racks are full",
        "Half Load stops the detergent from being dispensed",
        "Half Load lowers the water temperature",
        "Half Load stops salt regeneration"
      ],
      correct: "A"
    },

    // ---------- 9 ----------
    {
      q: "The customer says: “At the end of the cycle the display showed nE. What should I do?” What is the correct response?",
      a: [
        "Raise the rinse aid setting by one level",
        "We’ll open a service request right away, as it indicates a damaged Vario motor",
        "Just clean the spray arm",
        "It’s normal, don’t worry"
      ],
      correct: "B"
    },

    // ---------- 10 ----------
    {
      q: "The customer says: “My dishes come out with white spots every cycle, the salt light is off, and it started right after I last added salt.” What is the correct response?",
      a: [
        "Increase the amount of detergent",
        "Set the salt regeneration level to H0",
        "Check the salt cap is tightly closed and its rubber gasket is intact; if the gasket is worn, we’ll open a service request immediately",
        "Use the Quick program"
      ],
      correct: "C"
    },

    // ---------- 11 ----------
    {
      q: "The customer says: \"What is LinearCooling?\" What is the most accurate response?",
      a: [
        "A technology that limits temperature fluctuation inside the fridge to about ±0.5°C, so food keeps its moisture and stays fresh longer",
        "A technology that only cools the fridge in a straight line from top to bottom",
        "A technology that brings the fridge to 0°C in one minute",
        "A technology that switches the compressor off completely at night"
      ],
      correct: "A"
    },

    // ---------- 12 ----------
    {
      q: "The customer says: \"I noticed the air toward the door (DoorCooling+) stops as soon as I open the door. Is it broken?\" What is the correct response?",
      a: [
        "Yes, it's a fan fault and needs a technician",
        "It means the filter needs replacing",
        "That's normal; the feature is designed to stop when the door is opened and resume when it's closed",
        "It means the compressor is off"
      ],
      correct: "C"
    },

    // ---------- 13 ----------
    {
      q: "The customer says: \"The fridge has Hygiene Fresh+. What does it do?\" What is the correct response?",
      a: [
        "An air filter that reduces bacteria by up to 99.999% and reduces odors inside the fridge",
        "A filter for the dispenser water only",
        "A light that sterilizes the food itself",
        "A feature that cleans the inside of the fridge by itself without wiping"
      ],
      correct: "A"
    },

    // ---------- 14 ----------
    {
      q: "The customer says: \"The compressor runs almost all the time, but quietly. Is there a problem?\" What is the correct response?",
      a: [
        "That's normal for an inverter; it runs for long periods at low speed instead of switching on and off frequently",
        "It's a thermostat fault and it needs replacing",
        "It means the refrigerant is low",
        "It means the door is open"
      ],
      correct: "A"
    },

    // ---------- 15 ----------
    {
      q: "The customer says: \"I bought a large amount of meat and want to freeze it quickly.\" Which feature fits?",
      a: [
        "Vacation Mode",
        "Express Freeze: it speeds up freezing temporarily and turns off by itself after a while",
        "DoorCooling+",
        "Display Lock"
      ],
      correct: "B"
    },

    // ---------- 16 ----------
    {
      q: "The customer says: \"The vegetable drawer has a sliding lever. What is it for?\" What is the correct response?",
      a: [
        "It's a lock for the drawer",
        "It turns on the drawer light",
        "It changes the freezer temperature",
        "It controls the humidity inside the drawer based on the type of vegetables or fruit stored"
      ],
      correct: "D"
    },

    // ---------- 17 ----------
    {
      q: "The customer says: \"The fridge says 635 L. What does that mean?\" What is the correct response?",
      a: [
        "The maximum weight of food the fridge can hold",
        "The fridge's storage capacity, meaning the internal volume available for storage",
        "Yearly electricity consumption",
        "The amount of refrigerant inside the fridge"
      ],
      correct: "B"
    },

    // ---------- 18 ----------
    {
      q: "The customer says: \"The outer sides of the fridge are warm. Is that dangerous?\" What is the correct response?",
      a: [
        "Yes, unplug the fridge immediately",
        "It's a refrigerant leak",
        "That's normal, because pipes there release heat and melt the ice on the cabinet, but you must leave ventilation space around the fridge",
        "It means the compressor is about to burn out"
      ],
      correct: "C"
    },

    // ---------- 19 ----------
    {
      q: "The customer says: \"The fridge makes a sound like running water or light clicking.\" What is the correct response?",
      a: [
        "It's a water leak from the dispenser",
        "That's normal: it's the sound of refrigerant flowing and parts expanding and contracting during defrost",
        "It's a motor fault",
        "It means the door isn't closed"
      ],
      correct: "B"
    },

    // ---------- 20 ----------
    {
      q: "The customer says: \"The dispenser water tastes different and flows more slowly.\" What is the correct response?",
      a: [
        "It's a compressor fault",
        "Close the water valve completely",
        "The water filter most likely needs replacing; it's recommended to replace it about every 6 months",
        "Turn on Express Freeze"
      ],
      correct: "C"
    },

    // ---------- 21 ----------
    {
      q: "The customer says: \"The salesperson told me the washer has TurboWash. What exactly is that?\" What is the most accurate response?",
      a: [
        "A faster-than-normal spin so clothes dry quicker",
        "Steam that sanitizes clothes and reduces wrinkles",
        "Nozzles that spray water and detergent at high pressure directly onto the clothes, cutting wash time while keeping cleaning performance",
        "A cold-water-only program to save electricity"
      ],
      correct: "C"
    },

    // ---------- 22 ----------
    {
      q: "The customer says: \"I ran the Wool cycle and didn't feel the AI DD feature working.\" What is the correct response?",
      a: [
        "The feature works in every cycle, so there's a sensor fault",
        "They have to enable it from the ThinQ app first",
        "The feature only works if the load is more than half the capacity",
        "The feature is available in specific cycles such as Cotton, Mixed Fabric and Easy Care, so it won't work with every cycle"
      ],
      correct: "D"
    },

    // ---------- 23 ----------
    {
      q: "The customer says: \"What's the advantage of the Inverter Direct Drive motor over a regular motor?\" What is the correct response?",
      a: [
        "It heats the water faster",
        "It runs on a battery if the power goes out",
        "The motor is connected directly to the drum with no belt or pulley, which reduces noise, vibration and moving parts",
        "It lets the washer finish the cycle without water"
      ],
      correct: "C"
    },

    // ---------- 24 ----------
    {
      q: "The customer says: \"My son has allergies. Which program suits his clothes and bedding?\" What is the correct response?",
      a: [
        "Quick Wash, so clothes don't stay in water long",
        "The Wool program, because it doesn't affect fabric",
        "Tub Clean",
        "Allergy Care, which uses steam and reduces about 99.9% of allergens such as house dust mites"
      ],
      correct: "D"
    },

    // ---------- 25 ----------
    {
      q: "The customer says: \"I have a clean shirt that's just wrinkled and smells stale, and I don't want a full wash.\" Which feature fits?",
      a: [
        "Steam Refresh: steam that refreshes dry clothes and reduces wrinkles and odors without a full wash",
        "Tub Clean",
        "Rinse + Spin",
        "TurboWash"
      ],
      correct: "A"
    },

    // ---------- 26 ----------
    {
      q: "The customer says: \"The cycle started and I forgot to add a sock. Can I open the door?\" What is the correct response?",
      a: [
        "You can't open the door until the cycle ends",
        "Unplug the washer and the door will open",
        "Press Start/Pause; if the water level and temperature allow, the door will unlock and you can add the item (Add Item)",
        "Force the door open; it won't cause any harm"
      ],
      correct: "C"
    },

    // ---------- 27 ----------
    {
      q: "The customer says: \"What's the benefit of the LG ThinQ app with my washer?\" What is the most complete response?",
      a: [
        "It only sends a notification when the cycle ends",
        "It's only used to book maintenance",
        "It changes the motor's maximum speed",
        "Monitoring and remotely starting the washer, downloading new wash cycles, and running Smart Diagnosis for faults"
      ],
      correct: "D"
    },

    // ---------- 28 ----------
    {
      q: "The customer says: \"I tried to start the washer from my phone with the app and it doesn't respond.\" What should be checked first?",
      a: [
        "That Remote Start is enabled on the washer itself, the door is closed, and the washer is connected to Wi-Fi",
        "That the phone is charged above 50%",
        "That the washer has never been used before",
        "That a Tub Clean cycle is scheduled"
      ],
      correct: "A"
    },

    // ---------- 29 ----------
    {
      q: "The customer says: \"My washer-dryer is 10.5/7 kg. Why can't it dry the whole wash load at once?\" What is the correct response?",
      a: [
        "The washer has a heater fault",
        "You always have to run drying twice",
        "The first number is the wash capacity and the second is the dry capacity, so drying is limited to 7 kg; a larger load must be split",
        "The dryer only works on cotton clothes"
      ],
      correct: "C"
    },

    // ---------- 30 ----------
    {
      q: "The customer says: \"The washer says 1400 RPM. What does that mean?\" What is the correct response?",
      a: [
        "The washer finishes a load in 14 minutes",
        "The drum's maximum spin speed per minute; the higher it is, the drier the clothes come out",
        "Power consumption in watts",
        "The number of washes the motor is guaranteed for"
      ],
      correct: "B"
    },

    // ---------- 31 ----------
    {
      q: "The customer says: \"What's the difference between a WashTower and putting a dryer on top of a regular washer?\" What is the correct response?",
      a: [
        "No difference except the color",
        "WashTower is a washer only, with no dryer",
        "WashTower washes and dries in the same drum",
        "WashTower is one integrated unit (washer and dryer) with a control panel in the middle between them, with no stacking kit needed"
      ],
      correct: "D"
    },

    // ---------- 32 ----------
    {
      q: "The customer says: \"What's the advantage of a Heat Pump dryer over a regular dryer?\" What is the correct response?",
      a: [
        "It dries much faster because it uses higher heat",
        "It reuses heat and runs at a lower temperature, so it saves electricity and is gentler on clothes",
        "It never needs its filters cleaned",
        "It needs a water line to work"
      ],
      correct: "B"
    },

    // ---------- 33 ----------
    {
      q: "The customer says: \"The dryer stops by itself before the time shown on the display.\" What is the most likely explanation?",
      a: [
        "There's a timer fault",
        "The electricity is weak",
        "Sensor Dry detects the clothes' moisture and stops when they're dry, so this is normal",
        "The door isn't closed"
      ],
      correct: "C"
    },

    // ---------- 34 ----------
    {
      q: "The customer says: \"The water I can see in my front-load drum is very low. Isn't it taking in enough water?\" What is the correct response?",
      a: [
        "Yes, it's a water inlet valve fault",
        "Increase the water pressure at the tap",
        "It's a water level sensor fault and needs a technician",
        "That's normal; front-load washers use less water and rely on lifting and dropping the clothes, and the sensors set the amount based on the load"
      ],
      correct: "D"
    },

    // ---------- 35 ----------
    {
      q: "The customer says: \"Every time I wash a blanket on its own, the washer shows UE.\" What is the correct explanation?",
      a: [
        "It's a motor fault and the motor must be replaced",
        "A single heavy item gathers on one side of the drum; use the suitable bedding/blanket program or add similar items to balance the load",
        "The water tap is closed",
        "You need to add more detergent"
      ],
      correct: "B"
    },

    // ---------- 36 ----------
    {
      q: "The customer says: “This is the third time I’ve called you!” Which response is the most professional?",
      a: [
        "I’m very sorry you’ve had to call us three times. I’ll follow up on the complaint myself and call you tomorrow at 12.",
        "You’re right, but the system was down last week.",
        "I’m very sorry. I’ll notify the relevant department and they’ll contact you.",
        "I completely understand your frustration, and you have every right to it; we’ll try to resolve it as soon as possible."
      ],
      correct: "A"
    },

    // ---------- 37 ----------
    {
      q: "Which sentence is defensive, even if it sounds polite?",
      a: [
        "What I can see on the system is that the visit was scheduled for Thursday.",
        "Let me check the details so I can give you accurate information.",
        "I’m not the one who registered the request, but I’ll look into it for you.",
        "I apologize for the confusion; I’ll review the request right away."
      ],
      correct: "C"
    },

    // ---------- 38 ----------
    {
      q: "The customer says “The technician never came,” but the system shows the technician went. Best response:",
      a: [
        "The system says the technician went, so you must not have been home.",
        "I appreciate what you’re telling me. What I can see is that the technician arrived at 2. Let me check with him and book you an appointment that suits you.",
        "I believe you, and I’ll cancel the visit on the system.",
        "I appreciate what you’re saying, but the system doesn’t make mistakes."
      ],
      correct: "B"
    },

    // ---------- 39 ----------
    {
      q: "The customer went silent after explaining the problem. Best action:",
      a: [
        "Start solving it immediately to save their time",
        "Apologize and explain the policy right away",
        "Ask “Anything else?” and log the complaint",
        "Pause for a moment, summarize the facts and how they feel, and ask “Is that right?”"
      ],
      correct: "D"
    },

    // ---------- 40 ----------
    {
      q: "The customer is talkative and goes into many side details. Best sentence to take control of the call:",
      a: [
        "Could you get straight to the point, please?",
        "In short, what exactly do you want?",
        "That point is important and I’ve noted it. Let’s first finish the fridge issue: when did the noise start?",
        "Let them talk until they finish, however long it takes"
      ],
      correct: "C"
    },

    // ---------- 41 ----------
    {
      q: "The customer says: “I sent you photos and a video and nobody responds!” The main feeling is most likely:",
      a: [
        "Feeling ignored and not believed",
        "Upset about the repair price",
        "In a hurry for the technician appointment",
        "Wanting to speak to the manager"
      ],
      correct: "A"
    },

    // ---------- 42 ----------
    {
      q: "Which empathy statement is the strongest?",
      a: [
        "I understand how you feel.",
        "We sincerely apologize for any inconvenience caused.",
        "If I were in your place, I’d be even angrier.",
        "You’ve been without a washing machine for a week with children at home, and you have every right to be upset."
      ],
      correct: "D"
    },

    // ---------- 43 ----------
    {
      q: "The customer, angry about the delay, said once: “You’re a company of scammers!” The right step:",
      a: [
        "Give the first warning immediately",
        "Accept their frustration without repeating the word, and focus on what you’ll do",
        "Defend the company and explain that it’s a respectable company",
        "Ask them to calm down first before you continue"
      ],
      correct: "B"
    },

    // ---------- 44 ----------
    {
      q: "You feel yourself starting to get angry with the customer. The first thing to do:",
      a: [
        "Take a 3-second breath and separate their words from you personally before you respond",
        "Reply quickly before you forget the point",
        "Put them on hold without telling them",
        "Tell them you’re trying to help and they’re not cooperating"
      ],
      correct: "A"
    },

    // ---------- 45 ----------
    {
      q: "Which response to a rejected replacement request is best?",
      a: [
        "Unfortunately, that’s against company policy.",
        "I understand how you feel, but the policy doesn’t allow replacement.",
        "I understand how you feel. Under the policy, replacement has conditions, including ___; in your case ___, and what I can do is ___. Is that clear?",
        "The company sets the policy, and there’s nothing I can do."
      ],
      correct: "C"
    },

    // ---------- 46 ----------
    {
      q: "The customer asked: “Why doesn’t the warranty cover the gasket?” and you have no approved reason. The right thing:",
      a: [
        "Give a logical reason of your own so they’re convinced",
        "Explain the policy as it is, and tell them you’ll confirm the approved reason and get back to them",
        "Say it’s a management decision and there’s no reason",
        "Say all companies are like that"
      ],
      correct: "B"
    },

    // ---------- 47 ----------
    {
      q: "The customer objected to the same policy for the second time. Best response:",
      a: [
        "As I told you, that’s the policy.",
        "“Let me explain it another way,” then repeat the same point in different words",
        "I understand, but I can’t do more than that.",
        "Add something new: a number, a document, a review request, or another option"
      ],
      correct: "D"
    },

    // ---------- 48 ----------
    {
      q: "Which promise is the consultant allowed to make?",
      a: [
        "I’ll submit the replacement request, and hopefully it will be approved.",
        "These fees will definitely be cancelled after the review.",
        "I’ll submit a request to review the fees, and I’ll call you tomorrow at 2 with the answer.",
        "I’ll have the manager call you today."
      ],
      correct: "C"
    },

    // ---------- 49 ----------
    {
      q: "Which “no” is professional?",
      a: [
        "I understand your frustration. Replacement isn’t available because ___ (approved reason), and what I can do is ___.",
        "Unfortunately, we won’t be able to replace it.",
        "We can’t replace it, but you could try talking to the manager.",
        "I’ll look into it and get back to you."
      ],
      correct: "A"
    },

    // ---------- 50 ----------
    {
      q: "The customer threatened to complain to the Consumer Protection Agency. Best response:",
      a: [
        "As you wish, that’s your right.",
        "There’s no need; we’ll definitely solve the problem.",
        "Transfer them to the manager right away",
        "That’s absolutely your right, and I want to resolve this with you now: what I’ll do is ___, and I’ll call you on ___."
      ],
      correct: "D"
    }
  ]

};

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
      q: "العميل قال: «دي تالت مرة أكلمكم!». أنهي رد هو الأكثر احترافية؟",
      a: [
        "بعتذر جدًا إن حضرتك اضطريت تكلمنا 3 مرات. أنا هتابع الشكوى بنفسي وهكلم حضرتك بكرة الساعة 12.",
        "حضرتك معاك حق، بس السيستم كان واقع الأسبوع اللي فات.",
        "بعتذر جدًا يا فندم، هبلّغ القسم المختص وهما هيتواصلوا مع حضرتك.",
        "أنا فاهم زعل حضرتك جدًا ومن حقك، وهنحاول نحلها في أسرع وقت."
      ],
      correct: "A"
    },

    // ---------- 2 ----------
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

    // ---------- 3 ----------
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

    // ---------- 4 ----------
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

    // ---------- 5 ----------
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

    // ---------- 6 ----------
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

    // ---------- 7 ----------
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

    // ---------- 8 ----------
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

    // ---------- 9 ----------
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

    // ---------- 10 ----------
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

    // ---------- 11 ----------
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

    // ---------- 12 ----------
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

    // ---------- 13 ----------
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

    // ---------- 14 ----------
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

    // ---------- 15 ----------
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
      q: "The customer says: “This is the third time I’ve called you!” Which response is the most professional?",
      a: [
        "I’m very sorry you’ve had to call us three times. I’ll follow up on the complaint myself and call you tomorrow at 12.",
        "You’re right, but the system was down last week.",
        "I’m very sorry. I’ll notify the relevant department and they’ll contact you.",
        "I completely understand your frustration, and you have every right to it; we’ll try to resolve it as soon as possible."
      ],
      correct: "A"
    },

    // ---------- 2 ----------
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

    // ---------- 3 ----------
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

    // ---------- 4 ----------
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

    // ---------- 5 ----------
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

    // ---------- 6 ----------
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

    // ---------- 7 ----------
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

    // ---------- 8 ----------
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

    // ---------- 9 ----------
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

    // ---------- 10 ----------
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

    // ---------- 11 ----------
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

    // ---------- 12 ----------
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

    // ---------- 13 ----------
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

    // ---------- 14 ----------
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

    // ---------- 15 ----------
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

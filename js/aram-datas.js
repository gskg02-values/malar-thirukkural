/* ==========================================================================
   MALAR KURALS — PILLAR 01: ARAM DATABANK (js/aram-datas.js)
   Covers Chapters 1 to 38 (அறத்துப்பால் — 380 Kurals)
   Images 1.jpg through 38.jpg link automatically by chapterNumber.
   MILESTONE LOCKED: 100 / 1,330 Kurals Complete (Chapters 1–10)
   ========================================================================== */

const ARAM_CHAPTERS_DATA = [
    // ======================================================================
    // CHAPTER 1: கடவுள் வாழ்த்து — தாமரை (Kurals 1–10)
    // ======================================================================
    {
        chapterNumber: 1,                       // Automatically loads images/1.jpg -> Pillar 01 -> Iyal 01 (பாயிரவியல்)
        tamilTitle: "கடவுள் வாழ்த்து — தாமரை",
        chapterTitle: "Praise of the Supreme Source – The Sacred Lotus",
        flowerName: "The Sacred Lotus (தாமரை)",
        tamilSummary:
            "சேற்றில் வேரூன்றிப் பிறந்தாலும் மாசுபடாமல் உயர்ந்து, கதிரவனை நோக்கி மலர்ந்து, நீர்த்துளியைப் பற்றாது விலக்கி, இரவில் உள்ஒடுங்கி, கனிந்ததும் பணிந்து, குளிர்நீரிலும் அகச்சூட்டைக் காத்து, ஆயிரம் ஆண்டுகள் கடந்தும் உயிர்த்து, பொற்கருவறை ஒளிர்ந்து, வெள்ளத்திற்கு ஏற்பத் தண்டை நீட்டி வான்நோக்கி நிற்கும் தாமரையின் வாழ்வியல் — பேராற்றலை உணர்ந்து, அகந்தை நீங்கி, மாசற்ற ஒழுக்கத்தோடு நிலைத்திருப்பதே மெய்யான கடவுள் வாழ்த்து என்பதைக் குறள்கள் 1–10 வழியே நிறுவுகிறது.",
        summary:
            "Through ten verified survival mechanisms of the Sacred Lotus, Chapter 1 establishes that reverence for the Supreme Source is not a sectarian ritual, but a lived law of alignment. Nature proves that enduring life requires turning toward the primary source (1), staying uncorrupted by harsh origins (2), practicing detachment amid abundance (3), guarding the inner core through restraint (4), bowing in humility upon maturity (5), sustaining inner warmth against external coldness (6), trusting imperishable continuity (7), unveiling inner wisdom beyond surface layers (8), adapting upward above rising floods (9), and offering one's full radiance back to the Source (10).",
        architecturalArc: [
            {
                range: "1–3",
                phase: "Alignment & Purity",
                traits: "Solar devotion • Spotless rise from mud • Superhydrophobic detachment"
            },
            {
                range: "4–6",
                phase: "Discipline & Inner Core",
                traits: "Nocturnal restraint • Post-bloom humility • Self-generated inner warmth"
            },
            {
                range: "7–9",
                phase: "Continuity & Resilience",
                traits: "1,000-year seed dormancy • Golden center of wisdom • Flood-adapting stem"
            },
            {
                range: "10",
                phase: "Ultimate Surrender",
                traits: "Full upright bloom as a selfless offering to the Supreme"
            }
        ],
        greenThinkingPrinciple:
            "True reverence is structural integrity—staying rooted in reality without absorbing its corruption, adapting upward when conditions turn against you, and returning your ripest harvest humbly to the source.",
        kurals: [
            {
                kuralNumber: 1,
                line1: "பொன்கதிர் காணக் கமலம் விரிந்தெழல்",
                line2: "தொன்மூலன் சீர்காட்டும் சால்பு.",
                tamilPorul:
                    "வானில் பொற்கதிரவன் தோன்றியவுடனே தாமரை இதழ்கள் விரிந்து எழுவது, இவ்வுலகின் தொன்மையான முதற்பொருளின் பெருமையை வெளிப்படுத்தும் பேரியற்கைச் சால்பாகும்.",
                meaning:
                    "Forged within nature's 4.8-billion-year cosmic blueprint, the lotus tracks and opens strictly to the first solar ray without prompt or delay. It teaches humanity that lasting alignment begins by orienting our lives daily toward the primal source of truth and light."
            },
            {
                kuralNumber: 2,
                line1: "சேற்றிடைத் தோன்றினும் தீதின்றி ஓங்குதல்",
                line2: "ஆற்றலான் தூய்மைகொள் பேறு.",
                tamilPorul:
                    "ஆழமான சேற்றிடையே வேரூன்றித் தோன்றினாலும் எவ்விதக் கறையுமின்றித் தூய்மையாக ஓங்கி வளர்வதே, பேராற்றல் கொண்ட இறைவனின் தூய்மையை அடையும் பெரும் பேறாகும்.",
                meaning:
                    "Engineered through deep-time survival design, the lotus emerges completely unblemished from dense, stagnant pond mire. It teaches humanity that corrupted surroundings never excuse a compromised character—true integrity rises spotless from any terrain."
            },
            {
                kuralNumber: 3,
                line1: "பாசடை மேல்நீர் படியாமல் ஓடுதல்",
                line2: "மாசற்றோன் தண்ணருள் மாண்பு.",
                tamilPorul:
                    "பசிய தாமரை இலையின் மீது நீர்த்துளி ஒட்டாமல் முத்துப்போல் உருண்டு ஓடுவது, மாசற்ற இறைவனின் குளிர்ந்த அருளில் நிலைபெற்ற பற்றற்ற மாண்பாகும்.",
                meaning:
                    "Through microscopic superhydrophobic architecture refined across deep time, the lotus leaf lets water and dirt bead and roll away effortlessly. It teaches humanity the discipline of active detachment—engaging fully with the world without allowing greed or sorrow to cling to the self."
            },
            {
                kuralNumber: 4,
                line1: "ஞாயிறு சாய நளினம் குவிந்திடல்",
                line2: "மாயை அகற்றும் தவம்.",
                tamilPorul:
                    "கதிரவன் சாய்ந்து மறையும் மாலையில் தாமரை தன் இதழ்களை உள்ளே குவித்து மூடிக்கொள்வது, புறமாயைகளை அகற்றி அகத்தைக் காக்கும் மெய்த்தவமாகும்.",
                meaning:
                    "Guided by an ancient circadian defense mechanism, the lotus folds its petals inward at dusk to shield its vital core through darkness. It teaches humanity that deliberate restraint and inward withdrawal from external noise are essential to protect inner clarity."
            },
            {
                kuralNumber: 5,
                line1: "கனிந்து முளரி கயம்நோக்கித் தாழ்தல்",
                line2: "தனியோன் கழல்பணியும் பண்பு.",
                tamilPorul:
                    "முழுமையாக மலர்ந்து விதைகள் கனிந்ததும் அகந்தையின்றித் தாமரை குளத்து நீரை நோக்கித் தாழ்ந்து சாய்வது, ஒப்பற்ற இறைவனின் திருவடியைப் பணியும் உயரிய பண்பாகும்.",
                meaning:
                    "Once pollination completes and its seed pod ripens, nature's timeless design bends the heavy lotus receptacle humbly downward to return its seeds to the water. It teaches humanity that genuine wisdom and maturity never breed arrogance—they culminate in gratitude, humility, and service to the source."
            },
            {
                kuralNumber: 6,
                line1: "குளிர்புனல் சூழினும் நெஞ்சம் சுடர்தல்",
                line2: "ஒளியோன் உறைவதன் சான்று.",
                tamilPorul:
                    "குளிர்ந்த நீர் தன்னைச் சூழ்ந்திருந்தாலும் தன் அகத்தே கதகதப்பான வெப்பம் சுடர்ந்து கொண்டிருப்பது, பேரொளி வடிவான இறைவன் உள்ளே உறைவதன் உயிர்ச் சான்றாகும்.",
                meaning:
                    "Powered by rare floral thermoregulation evolved over deep time, the lotus generates its own steady internal warmth (30–35°C) even in icy water to sustain life. It teaches humanity to cultivate an unshakeable inner equilibrium rather than surrendering emotional steadiness to cold external circumstances."
            },
            {
                kuralNumber: 7,
                line1: "பல்லூழி தொல்வித்து துஞ்சி உயிர்பெறல்",
                line2: "வல்லோன் அழியாத் திறம்.",
                tamilPorul:
                    "பல நூற்றாண்டுகள் மண்ணுள் உறங்கிக் கிடந்தாலும் நீர் பட்டவுடன் மீண்டும் உயிர்பெற்று முளைக்கும் தொன்மையான தாமரை விதை, வல்லமை மிக்க இறைவனின் அழியாத பேராற்றலாகும்.",
                meaning:
                    "Carrying one of nature's oldest dormancy mechanisms, a single lotus seed can remain viable in dry earth for over a millennium and germinate the moment water arrives. It teaches humanity that patience, resilience, and purposeful potential never perish when anchored in enduring natural law."
            },
            {
                kuralNumber: 8,
                line1: "புறவிதழ் வாய்விடப் பொற்கரு மின்னல்",
                line2: "நிறைவுணர்வு கூடும் நிலை.",
                tamilPorul:
                    "புறத்தே சூழ்ந்திருக்கும் இதழ்கள் விரிந்து வாய்விடும்போது உள்ளே உள்ள பொற்கரு ஒளிர்ந்து மின்னுவது, மயக்கம் நீங்கி நிறைவான மெய்யுணர்வு கூடும் உயர் நிலையாகும்.",
                meaning:
                    "Designed with precision floral geometry, the lotus unfolds its outer pink petals in sequence to reveal the radiant golden receptacle that holds the future of its lineage. It teaches humanity to look past superficial layers and awaken the luminous core of pure awareness within."
            },
            {
                kuralNumber: 9,
                line1: "வெள்ளம் மிகுகினும் தண்டுடன் நீள்வது",
                line2: "உள்ளம் உயர்த்தும் உரம்.",
                tamilPorul:
                    "குளத்து வெள்ளம் எவ்வளவுதான் மிகுந்து உயர்ந்தாலும் அதற்கேற்பத் தன் தண்டை நீட்டி நீருக்கு மேலேயே நிற்பது, சோதனைகளைக் கடந்து உள்ளத்தை உயர்த்தும் மனஉரமாகும்.",
                meaning:
                    "Built with adaptive stem-elongation mechanics refined over deep time, the lotus dynamically lengthens its stalk to stay above sudden floods without uprooting. It teaches humanity that when crises rise, we must adapt our functional capacity upward while staying firmly rooted in our principles."
            },
            {
                kuralNumber: 10,
                line1: "தாமரை நேர்நிமிர்ந்து வான்போற்றிப் பூப்பதே",
                line2: "ஏமம் விளைத்திடும் வீடு.",
                tamilPorul:
                    "தாமரை நேராக நிமிர்ந்து வானைப் போற்றி முழுமையாகப் பூத்து நிற்பதே, துயரற்ற பேரின்பக் காவலாகிய வீடுபேற்றை விளைவிக்கும் பெருநிலையாகும்.",
                meaning:
                    "Standing upright in full solar radiance before withdrawing quietly into seed formation, the lotus fulfills nature's 4.8-billion-year law of selfless continuity. It teaches humanity that living upright in complete harmony with universal order is the ultimate path to liberation and lasting legacy."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 2: வான் சிறப்பு — மழை அல்லி (Kurals 11–20)
    // ======================================================================
    {
        chapterNumber: 2,                       // Automatically loads images/2.jpg -> Pillar 01 -> Iyal 01 (பாயிரவியல்)
        tamilTitle: "வான் சிறப்பு — மழை அல்லி",
        chapterTitle: "The Blessing of Rain – The Rain Lily",
        flowerName: "The Rain Lily (மழை அல்லி)",
        tamilSummary:
            "மழைத்துளி தீண்டியதும் மறைகுமிழிலிருந்து விழித்தெழுந்து, வண்டுகளுக்கும் சூழலுக்கும் தேன்சுரந்து, வறட்சியில் கலகமின்றிப் பொறுத்து, மழையின்றி வேர்கொள்ளாது அமைந்து, பெயலில் முகைநிமிர்த்தி, பைந்தாள் தழைத்து, கடல்-மேகச் சுழற்சியை உணர்ந்து, அறுவிதழ் விரித்துப் பூவிழா நடத்தி, அகநோன்பையும் பூங்கொடையையும் நிறைவேற்றி மழையாலேயே நிலைக்கும் மழை அல்லியின் வாழ்வியல் — வான்மழையே புவியின் உயிர், வளம், சூழல் மற்றும் அறமுறைமையின் அடிப்படை என்பதைக் குறள்கள் 11–20 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Through ten verified hydrological survival mechanisms of the Rain Lily, Chapter 2 demonstrates that rain is the living constitution behind all earthly abundance and moral order. Nature proves that rainfall is life's irreplaceable elixir (11), the mother-food that feeds whole ecosystems (12), the test that shapes silent endurance without protest (13), the precondition for all soil labor (14), the twin power of humbling contraction and swift resurrection (15), the spark behind every green blade (16), the unbroken covenant linking oceans to land (17), the catalyst of joyful collective celebration (18), the foundation sustaining both inner discipline and outer charity (19), and the ultimate anchor without which universal order collapses (20).",
        architecturalArc: [
            {
                range: "11–13",
                phase: "Elixir & Endurance",
                traits: "Rainwater chemical awakening • Pollinator nectar supply • Silent drought dormancy"
            },
            {
                range: "14–16",
                phase: "Action & Renewal",
                traits: "Moisture-gated sprouting • 48–72 hr bud resurrection • Grass-like green emergence"
            },
            {
                range: "17–19",
                phase: "Cycle & Offering",
                traits: "Barometric sea-cloud sensing • Six-petaled mass festival • Hidden patience & floral charity"
            },
            {
                range: "20",
                phase: "Universal Order",
                traits: "Rain-choreographed lifecycle proving no ecological or moral order stands without rain"
            }
        ],
        greenThinkingPrinciple:
            "Water is not a resource to exploit, but a planetary rhythm to honor—wait with discipline in scarcity, share your harvest freely in abundance, and protect the unbroken sea-to-sky cycle that sustains every living order.",
        kurals: [
            {
                kuralNumber: 11,
                line1: "மாரித் தளியால் மறைகுமிழ் பூத்தெழல்",
                line2: "பாரிடை நன்மருந்தின் சான்று.",
                tamilPorul:
                    "வறண்ட மண்ணுள் அமைதியாகப் பதுங்கியிருக்கும் மழை அல்லியின் மறைகுமிழ், பருவமழையின் முதல் துளிகள் தீண்டியவுடனே பூத்தெழுவது, இப்புவியைக் காக்கும் மெய்யான உயிர்மருந்து மழையே என்பதற்கான நேரடிச் சான்றாகும்.",
                meaning:
                    "Forged within nature's 4.8-billion-year cosmic blueprint, the Rain Lily's dormant underground bulb ignores ordinary watering and awakens specifically to the dissolved atmospheric nitrogen and natural chemistry of rainfall. It teaches humanity to recognize and revere life's primary, irreplaceable elixirs rather than taking our living water cycle for granted."
            },
            {
                kuralNumber: 12,
                line1: "கொண்டல் பருகி நறுந்தாது தேன்சுரக்கும்",
                line2: "வண்டுணவும் தாயுணவும் கார்.",
                tamilPorul:
                    "கார்மேகத்தின் நீரைப் பருகி வண்டுகளுக்கும் பூச்சிகளுக்கும் நறுந்தாதையும் தேனையும் சுரந்து தரும் இந்த மலருக்கும், அதை நம்பி வாழும் உயிரினங்களுக்கும் தாயுணவாக அமைவது மழையே ஆகும்.",
                meaning:
                    "Engineered through deep-time survival design, the Rain Lily rapidly converts rainwater and stored starches into golden pollen and sweet nectar that revive hungry pollinators right after dry spells. It teaches humanity that true nourishment is never hoarded—what sustains us is meant to flow onward and sustain the wider ecosystem."
            },
            {
                kuralNumber: 13,
                line1: "மஞ்சு கரப்பினும் பொங்காது வற்றியே",
                line2: "பஞ்சம் பொறுக்கும் கிழங்கு.",
                tamilPorul:
                    "மழைமேகம் தன்னை மறைத்துக் கொண்டு பொழியாமல் போனாலும், எவ்விதக் கலகமோ எதிர்ப்போ இன்றி அமைதியாகத் தன் உள்ளிருப்பைக் கரைத்து வற்றியபடி, கடும் வறட்சிப் பஞ்சத்தைப் பொறுத்து நிற்பது மழை அல்லியின் கிழங்காகும்.",
                meaning:
                    "Guided by an ancient drought-dormancy protocol, the Rain Lily withdraws its surface foliage during scarcity and quietly draws upon internal reserves without futile protest or wasted energy. It teaches humanity disciplined endurance—conserving strength with quiet dignity during lean seasons instead of panicking or blaming circumstances."
            },
            {
                kuralNumber: 14,
                line1: "பண்செய் நிலத்தும் பெயலில்லேல் வேர்கொளா",
                line2: "மண்தொழில் சோர்ந்திடும் ஆறு.",
                tamilPorul:
                    "எவ்வளவுதான் பண்படுத்தப்பட்ட வளமான நிலமாக இருந்தாலும், மழைப்பெயல் இல்லாவிட்டால் மழை அல்லி வேர்கொண்டு எழாதது போலவே, நீரற்ற நிலத்தில் மனிதரின் மண்தொழிலும் உழைப்பும் சோர்ந்து முடங்கிவிடுவது இயற்கையின் நியதியாகும்.",
                meaning:
                    "Governed by strict moisture-gated sprouting, neither fertile tilled soil nor bright sunlight can force the Rain Lily to root and shoot until deep rainfall arrives. It teaches humanity humility in enterprise—human labor, skill, and capital only bear fruit when aligned with nature's foundational ecological wealth."
            },
            {
                kuralNumber: 15,
                line1: "ஒடுக்கி உலர்த்தி முகைநிமிர்த்திக் காக்கும்",
                line2: "அடக்கி அருளும் முகில்.",
                tamilPorul:
                    "பெய்யாமல் நிறுத்தி இலைகளை உலரச் செய்து மண்ணுள் ஒடுக்குவதும், மீண்டும் பொழிந்து சில நாட்களிலேயே அரும்புகளை வான்நோக்கி நிமிர்த்திக் காப்பதும் ஆகிய இரு ஆற்றல்களும் மழைமுகிலுக்கே உரியன.",
                meaning:
                    "Calibrated over deep time for rapid 48-to-72-hour resurrection, a single downpour reverses months of parched dormancy and sends upright crimson buds surging from bare earth. It teaches humanity that nature's cycles of restraint and renewal are two halves of the same wisdom—times of contraction prepare us to rise swiftly when grace returns."
            },
            {
                kuralNumber: 16,
                line1: "துவலை பொழியாதேல் பைந்தாள் தழைக்கா",
                line2: "புவனத்து வண்பசுமை இல்.",
                tamilPorul:
                    "வானின் மழைத்துளி மண்ணில் பொழியாவிட்டால், புல்லைப் போன்ற மழை அல்லியின் மெல்லிய பைந்தாள் நுனிகூட மண்ணைப் பிளந்து தழைக்காது; இப்புவனம் முழுவதிலும் வளமான பசுமை இல்லாமல் போய்விடும்.",
                meaning:
                    "Hidden beneath dry soil crusts, the Rain Lily's slender, grass-like linear leaves remain completely invisible until raindrops unlock synchronized green emergence across the land. It teaches humanity that planetary greenery and biodiversity hang on the fragile, indispensable thread of regular rainfall."
            },
            {
                kuralNumber: 17,
                line1: "ஆழிப் புனல்சுமக்கும் கொண்மூ சொரியாதேல்",
                line2: "சூழல் மலர்நலம் பாழ்.",
                tamilPorul:
                    "ஆழ்கடலின் நீரைச் சுமந்து செல்லும் மழைமேகம் மீண்டும் மண்ணில் சொரிந்து பெய்யாமல் போனால், புயல் சுழற்சியை உணர்ந்து மலரும் பூவின் நலனும் அதனைச் சார்ந்த முழு இயற்கைச் சூழலும் பாழாகிவிடும்.",
                meaning:
                    "Tuned across deep time to barometric pressure drops and ocean-fed monsoon fronts, the Rain Lily proves how landbound blooms depend directly on the unbroken sea-to-sky hydrological covenant. It teaches humanity systemic thinking—when we disrupt global climate and ocean cycles, every local habitat pays the price."
            },
            {
                kuralNumber: 18,
                line1: "சோனை தவறின் அறுவிதழ் சீரேத்தும்",
                line2: "கானத்துப் பூவிழா அற்று.",
                tamilPorul:
                    "பருவமழை தவறிப் போனால், ஆறு இதழ்களையும் விரித்து வான்நோக்கி இறைச்சீரைப் போற்றி வணங்கும் மழை அல்லியின் கூட்டமலர்ச்சியும், அது மண்ணில் நிகழ்த்தும் இயற்கைப் பூவிழாவும் அற்றுப் போய்விடும்.",
                meaning:
                    "Triggered strictly by monsoon downpours, hundreds of six-petaled blooms erupt together across open ground as a synchronized seasonal offering of beauty and gratitude to the sky. It teaches humanity that celebration, culture, and collective gratitude flourish only when we safeguard the natural abundance that makes them possible."
            },
            {
                kuralNumber: 19,
                line1: "அகநோன்பும் பூங்கொடையும் தண்தாரை நீங்கின்",
                line2: "புகழ்கொள் நிலையும் இல.",
                tamilPorul:
                    "வறட்சியில் அமைதியாகக் காத்திருக்கும் அகநோன்பும், மலர்ந்ததும் உயிர்களுக்குத் தேனும் விதையும் வழங்கும் பூங்கொடையும் ஆகிய இரண்டும், குளிர்ந்த மழைத்தாரை நீங்கிவிட்டால் புகழோடு நிலைபெறாது அழியும்.",
                meaning:
                    "Uniting quiet underground patience with open-petaled nectar and seed generosity, the Rain Lily turns hidden endurance into public charity only when pure rain arrives. It teaches humanity that both inner spiritual discipline and outer social generosity rely upon a healthy, life-sustaining ecological foundation."
            },
            {
                kuralNumber: 20,
                line1: "அல்லி உயிர்ப்பும் பொழிவின்றி மாயுமேல்",
                line2: "எல்லார் முறையும் அறும்.",
                tamilPorul:
                    "எளிய மழை அல்லியின் உயிர்ப்புச் சுழற்சிகூட மழைப்பொழிவு இன்றி மாய்ந்து அழியும் என்றால், இவ்வுலகில் வாழும் எல்லா உயிர்களின் இயற்கை முறைமையும் அறநெறியும் அறுந்துபோகும்.",
                meaning:
                    "From dormancy and sudden budding to solar blooming and seed dispersal, the Rain Lily's entire existence obeys nature's 4.8-billion-year water-choreographed order. It teaches humanity that water is not a mere commodity—it is the supreme guarantor of ecological balance, ethical order, and planetary continuity."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 3: நீத்தார் பெருமை — வெள்ளை எருக்கு (Kurals 21–30)
    // ======================================================================
    {
        chapterNumber: 3,                       // Automatically loads images/3.jpg -> Pillar 01 -> Iyal 01 (பாயிரவியல்)
        tamilTitle: "நீத்தார் பெருமை — வெள்ளை எருக்கு",
        chapterTitle: "The Greatness of Ascetics – The Sacred White Crown Flower",
        flowerName: "The Sacred White Crown Flower (வெள்ளை எருக்கு)",
        tamilSummary:
            "வறண்ட மண்ணில் பராமரிப்பின்றித் தூய்மையாகத் துலங்கி, வெண்பஞ்சு வித்துகளைப் பற்றின்றி வானில் விடுவித்து, தூசி படிந்த புறஇலைகளிடையே மாசற்ற வெண்மை விரித்து, ஐங்கோணப் பூட்டுள் மகரந்தப் பொறிகளை அடக்கி, சுடும் வெயிலிலும் வாடாமல் நிலைத்து, ஆழமான வேரால் பாலைநிலத்தில் பூத்து, தகுதியான வண்டுகளை மட்டுமே நுட்பமாகத் தேர்ந்து, அமைதியான ஐந்திதழ் வடிவத்தால் சாட்சி நின்று, முள்ளின்றித் தற்காத்துப் பல்லுயிர்க்கும் தேனும் புகலிடமும் நல்கும் வெள்ளை எருக்கின் வாழ்வியல் — புலனடக்கம், பற்றின்மை, மனவலிமை மற்றும் எல்லா உயிர்களிடத்தும் கருணை ஆகியவையே நீத்தாரின் மெய்யான பெருமை என்பதைக் குறள்கள் 21–30 வழியே உணர்த்துகிறது.",
        summary:
            "Across ten verified survival designs of the Sacred White Crown Flower, Chapter 3 reveals that true renunciation is not fragile withdrawal—it is supreme self-mastery in action. Enduring stature emerges from spotless purity amid austerity (21), immeasurable reach through total non-clinging (22), separating outer dust from inner truth (23), locking the five senses in disciplined stillness (24), standing unwithered under blazing pressure (25), accomplishing hard feats through deep-rooted strength (26), applying sharp discernment beyond surface appearances (27), letting silent structural perfection speak as timeless truth (28), pairing thornless gentleness with instant moral firmness (29), and crowning every discipline with boundless compassion for all life (30).",
        architecturalArc: [
            {
                range: "21–23",
                phase: "Purity & Detachment",
                traits: "Untended arid bloom • Countless wind-borne silk seeds • Ash-dusted leaf vs. spotless white petal"
            },
            {
                range: "24–26",
                phase: "Mastery & Fortitude",
                traits: "Five-sided crown lock • Unwithered solar endurance • Deep taproot blooming in dryland"
            },
            {
                range: "27–29",
                phase: "Discernment & Force",
                traits: "Precision-slotted pollinator selection • Silent star symmetry • Thornless instant self-sealing sap"
            },
            {
                range: "30",
                phase: "Universal Compassion",
                traits: "Dry-season nectar & butterfly host sanctuary sustaining all life"
            }
        ],
        greenThinkingPrinciple:
            "True restraint is abundant strength under quiet command—draw deeply from within, demand little from the earth, guard your core with precision, and turn your resilience into shelter for every creature around you.",
        kurals: [
            {
                kuralNumber: 21,
                line1: "வறள்மண் துலங்கும் தவமலர் தூய்மை",
                line2: "திறனூல் உரைக்கும் சிறப்பு.",
                tamilPorul:
                    "நீரும் வளமும் அற்ற வறண்ட மண்ணில் எவ்விதப் பராமரிப்புமின்றித் தானே துலங்கிப் பூக்கும் வெள்ளை எருக்கின் மாசற்ற தூய்மையே, அறிவு நூல்கள் போற்றி உரைக்கும் உயர்ந்த சிறப்பாகும்.",
                meaning:
                    "Engineered through deep-time survival design, the White Crown Flower blooms spotless in parched, untended soil and earns its place in sacred garlands without ever demanding pampering. True greatness rests on uncompromised inner discipline rather than comfortable surroundings."
            },
            {
                kuralNumber: 22,
                line1: "காற்றில் மிதக்கும் கணக்கிலா வெண்துய்ப்போல்",
                line2: "சாற்றல் கடந்தது சீர்.",
                tamilPorul:
                    "முதிர்ந்த காய்களிலிருந்து பற்றின்றி விடுபட்டுக் காற்றில் மிதந்து செல்லும் வெள்ளை எருக்கின் கணக்கற்ற வெண்பஞ்சுத் துய்களைப் போல, பற்றற்ற சான்றோரின் சீர்மையை அளவிட்டுச் சொல்ல இயலாது.",
                meaning:
                    "Once its pods ripen, the plant releases countless buoyant silk-plumed seeds freely into the wind to cross vast distances without clinging to a single one. The stature and reach of those who master detachment surpass every human measure."
            },
            {
                kuralNumber: 23,
                line1: "மெய்யும் மருளும் பகுத்த தவளப்பூ",
                line2: "உய்யும் நெறிகொண்டோர் மாண்பு.",
                tamilPorul:
                    "சாம்பல் தூசி படிந்த புறஇலைகளுக்கும் உள்ளே விரியும் மாசற்ற வெண்மை இதழ்களுக்கும் இடையே தெளிவான வேறுபாட்டைக் காட்டும் தவள எருக்குப் பூவே, மெய்யையும் மருளையும் பகுத்தறிந்து உய்யும் நெறி கொண்டோரின் மாண்பாகும்.",
                meaning:
                    "Wrapped in matte, ash-dusted foliage that absorbs harsh outdoor grit while unfolding an immaculate ivory blossom at its tip, the plant separates outward weathering from inner clarity. Lasting nobility belongs to those who distinguish the transient from the enduring and anchor their lives in truth."
            },
            {
                kuralNumber: 24,
                line1: "ஐங்கோணப் பூட்டுள் பொறியடக்கும் திண்மைதான்",
                line2: "ஓங்கும் உயர்கதியின் பேறு.",
                tamilPorul:
                    "தன் மையத்தில் அமைந்த ஐங்கோண மகுடப் பூட்டிற்குள் மகரந்தப் பொறிகளை இறுக்கமாக அடக்கிக் காக்கும் வெள்ளை எருக்கின் உறுதிப்பாடே, உயர்ந்த பேரின்ப நிலையை அடையும் பேறாகும்.",
                meaning:
                    "At the heart of the blossom sits a precision five-sided crown lock that seals and safeguards its five reproductive pollen chambers against casual loss. Mastering the five senses through firm inner restraint is the true foundation of an elevated life."
            },
            {
                kuralNumber: 25,
                line1: "வெங்கதிர் வேந்தனே வாட்டாத வெள்ளெருக்கின்",
                line2: "மங்கா வலிமைக்குச் சான்று.",
                tamilPorul:
                    "கடும் கோடையில் சுட்டெரிக்கும் கதிரவன் என்னும் வான்வேந்தனால்கூட வாட்ட முடியாத வெள்ளை எருக்கின் நிலைத்த பொலிவே, புலனடக்கியோரின் மங்காத மனவலிமைக்கு உயிர்ச் சான்றாகும்.",
                meaning:
                    "Protected by waxy moisture-locking tissues evolved over deep time, the White Crown Flower stands upright and blooms cleanly under relentless tropical heat that wilts ordinary plants. Even the fiercest external pressures become living proof of the invincible steadiness born from self-mastery."
            },
            {
                kuralNumber: 26,
                line1: "நீரற்ற வன்பாலை பூத்துயர்வோர் மேலோரே",
                line2: "வேரற்றோர் ஏற்றல் இலர்.",
                tamilPorul:
                    "நீரற்ற வறண்ட பாலை போன்ற கடின நிலத்திலும் ஆழமாக வேரூன்றிப் பூத்து உயர்வோரே மேலானவர்கள்; ஆழமான வேரும் உறுதியும் அற்றோர் இத்தகைய அரிய சாதனையை ஏற்க இயலாதவர்கள்.",
                meaning:
                    "Driven by a deep, self-reliant taproot that mines hidden moisture beneath arid gravel, the plant achieves effortless flowering where pampered species perish. Noble character is proven by accomplishing what others deem impossible, while the shallow falter before hardship."
            },
            {
                kuralNumber: 27,
                line1: "புலன்மயக்கம் நீக்கித் தகுதியார் தேரும்",
                line2: "அலர்போல் அறிவோர் தலம்.",
                tamilPorul:
                    "மேலோட்டமான புறக்கவர்ச்சிக்கு மயங்காமல் தன் நுட்பமான பூட்டு அமைப்பால் தகுதியான மகரந்தச் சேர்க்கையாளரை மட்டுமே தேர்ந்தெடுக்கும் வெள்ளை எருக்கைப் போல, புலன்களின் மெய்யியல்பை அறிந்தோரின் ஆளுமைக்குள்ளேயே இவ்வுலகம் அடங்கும்.",
                meaning:
                    "Rather than surrendering its pollen to every passing visitor, the flower's precision-slotted crown responds strictly to the exact weight and alignment of disciplined pollinators like native carpenter bees. Complete mastery over the world belongs to those who pierce sensory illusion and act with exact discernment."
            },
            {
                kuralNumber: 28,
                line1: "பேசாமல் நேர்ந்த வடிவமே சீலர்தம்",
                line2: "ஆசற்ற வாய்மையின் ஏடு.",
                tamilPorul:
                    "ஒரு சொல்லும் பேசாமல் ஐந்திதழ் நட்சத்திர அமைப்பும் மைய மகுடமும் கொண்டு இயல்பாக அமைந்த வெள்ளை எருக்கின் நேர்த்தியான வடிவமே, சீலம் நிறைந்த பெரியோர்களின் குற்றமற்ற வாய்மையைக் காட்டும் உயிர் ஏடாகும்.",
                meaning:
                    "Without uttering a sound, the blossom's five-pointed star geometry and crowned symmetry stand as an unmistakable living emblem revered across centuries in sacred garlands. The quiet integrity of fulfilled lives leaves behind timeless truths that speak for themselves."
            },
            {
                kuralNumber: 29,
                line1: "முள்ளற்ற மென்கிளை கீறின் எழும்பால்போல்",
                line2: "தெள்ளியோர் சீற்றம் நெருப்பு.",
                tamilPorul:
                    "முட்களற்ற அமைதியான வெள்ளை எருக்கின் மெல்லிய கிளையை அத்துமீறி கீறிய கணத்திலேயே தன்னியல்பாகப் பொங்கி எழும் வெண்பால் காப்பைப் போல, தெளிந்த உள்ளம் கொண்டோரின் அறச்சீற்றம் எவராலும் தடுக்க முடியாத நெருப்பாகும்.",
                meaning:
                    "Completely thornless and non-aggressive, the plant nevertheless responds the exact instant its stalk is carelessly torn by surging protective white latex to seal the wound without delay. Gentle composure should never be mistaken for weakness—when boundaries of righteousness are violated, the response of the disciplined is swift and unstoppable."
            },
            {
                kuralNumber: 30,
                line1: "பல்லுயிர்க்கும் தேன்நல்கித் தாங்கும் அருக்கமே",
                line2: "நல்லோர் கருணை இயல்பு.",
                tamilPorul:
                    "வறண்ட வெயிலிலும் கருவண்டுகள், வண்ணத்துப்பூச்சிகள் உள்ளிட்ட பல்லுயிர்களுக்கும் தேனும் புகலிடமும் நல்கித் தாங்கும் வெள்ளை எருக்கின் கொடையே, உண்மையான நல்லோரின் எல்லையற்ற கருணை இயல்பாகும்.",
                meaning:
                    "Even through harsh dry seasons, the White Crown Flower sustains native bees with nectar and shelters developing butterfly generations as an essential host sanctuary. Authentic spiritual stature is never defined by title or solitude alone—it is proven by unwavering, universal compassion toward every living being."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 4: அறன் வலியுறுத்தல் — நித்திய கல்யாணி (Kurals 31–40)
    // Completes Iyal 01: பாயிரவியல் (Payiraviyal — 4 Chapters • 40 Kurals)
    // ======================================================================
    {
        chapterNumber: 4,                       // Automatically loads images/4.jpg -> Pillar 01 -> Iyal 01 (பாயிரவியல்)
        tamilTitle: "அறன் வலியுறுத்தல் — நித்திய கல்யாணி",
        chapterTitle: "Assertion of the Strength of Virtue – The Eternal Periwinkle",
        flowerName: "The Eternal Periwinkle (நித்திய கல்யாணி)",
        tamilSummary:
            "மருந்தும் வனப்பும் ஒருங்கே சுரந்து, முப்பொழுதும் தப்பாமல் பூத்து, கற்பிளவிலும் வன்புலத்திலும் வேரூன்றி, ஆரவாரமின்றிச் செங்கண் தூய்மையுடன் ஒளிர்ந்து, முள்ளும் படர்வேட்கையும் இன்றி அமைதியாக வாழ்ந்து, இன்றைய மலரின் கீழேயே நாளைய சுருள்மொட்டை ஆயத்தமாக்கி, வாடாமல் இரட்டைக் காய் தாங்கிக் கண்கூடாக நின்று, ஒருநாளும் அயராமல் புதிய இதழ்களைத் தோற்றுவித்து, நீர்மணி சூடித் திகழ்ந்து, அல்லன தள்ளிப் பசுந்தளிரைக் காக்கும் நித்திய கல்யாணியின் வாழ்வியல் — காலம் தாழ்த்தாமல் இடைவிடாது நன்னெறியைப் பேணுவதே அழியாத வளம், உவப்பு மற்றும் மெய்யான வாழ்வு என்பதைக் குறள்கள் 31–40 வழியே வலியுறுத்துகிறது.",
        summary:
            "Across ten verified survival designs of the Eternal Periwinkle, Chapter 4 establishes virtue not as an abstract sermon, but as an unceasing daily operating system. Enduring strength arises from generating both grace and healing worth (31), keeping unbroken fidelity to right law (32), acting well in every available crevice of life (33), centering purity in a spotless mind free from clamor (34), shedding envy, greed, wrath, and harshness (35), preparing tomorrow's good without delay (36), letting lived vitality stand as its own proof (37), letting no day pass barren (38), drawing true joy exclusively from inner goodness (39), and cleanly rejecting what harms while upholding what sustains life (40).",
        architecturalArc: [
            {
                range: "31–33",
                phase: "Worth & Steadfastness",
                traits: "Medicinal alkaloids & grace • 365-day evergreen rhythm • Blooming in stone cracks & dryland"
            },
            {
                range: "34–36",
                phase: "Purity & Readiness",
                traits: "Spotless crimson eye • Thornless non-invasive peace • Spiraled bud poised beneath today's bloom"
            },
            {
                range: "37–39",
                phase: "Proof & Joy",
                traits: "Self-evident vitality & twin pods • Zero-barren-day succession • Raindrop-crowned inner radiance"
            },
            {
                range: "40",
                phase: "Clear Imperative",
                traits: "Selective defense & clean shedding — shunning harm to guard living virtue"
            }
        ],
        greenThinkingPrinciple:
            "Virtue is unbroken daily maintenance—bloom wherever you are planted, prepare the next seed before today fades, shed what drains life, and let your quiet continuity speak louder than any slogan.",
        kurals: [
            {
                kuralNumber: 31,
                line1: "மருந்தும் வனப்பும் சுரக்கும் மலர்போல்",
                line2: "திருந்திய செந்நெறிப் பேறு.",
                tamilPorul:
                    "உயிர்காக்கும் அரிய மருந்துப் பொருளையும் கண்கவரும் பொலிவான வனப்பையும் ஒருங்கே சுரந்து தரும் நித்திய கல்யாணி மலரைப் போல, சீர்படுத்தப்பட்ட செந்நெறியே வாழ்க்கைக்குப் பெருமையையும் வளத்தையும் ஒருசேர வழங்கும் உயர்ந்த பேறாகும்.",
                meaning:
                    "Engineered through deep-time biochemistry, the Periwinkle synthesizes life-saving medicinal alkaloids inside its tissues while displaying radiant magenta grace. Steadfast virtue is the highest wealth any life can attain, yielding both enduring honor and genuine inner abundance."
            },
            {
                kuralNumber: 32,
                line1: "முப்பொழுதும் தப்பாமல் பூத்தலே வாழ்வெனின்",
                line2: "செப்பம் நெகிழ்தல் அழிவு.",
                tamilPorul:
                    "கோடை, மழை, குளிர் என எக்காலத்திலும் தவறாமல் தொடர்ந்து பூத்துக்கொண்டிருப்பதே நித்திய கல்யாணியின் வாழ்வு என்றால், தன் இயல்பான செம்மை நெறியிலிருந்து நெகிழ்ந்து விலகுதலே எத்தகைய உயிருக்கும் பெரும் அழிவாகும்.",
                meaning:
                    "True to its Tamil name meaning \"eternally auspicious,\" the Periwinkle maintains unbroken flowering across scorching heat, monsoon rain, and cool seasons without ever losing its rhythm. No gain surpasses steadfast alignment with righteous law, and no ruin cuts deeper than neglecting it."
            },
            {
                kuralNumber: 33,
                line1: "கற்பிளவும் வன்புலமும் கூடும் இடமெலாம்",
                line2: "நற்பணி சோராது ஆற்று.",
                tamilPorul:
                    "கடினமான கற்பிளவுகளிலும் வளமற்ற வன்புலத்திலும் தனக்கு இடம் கிடைக்கும் எல்லா இடங்களிலும் வேரூன்றி மலரும் நித்திய கல்யாணியைப் போல, வாய்ப்பு கூடும் இடமெல்லாம் சோர்வின்றி நற்பணியை ஆற்றுக.",
                meaning:
                    "Unbothered by harsh terrain, the Periwinkle germinates and blooms relentlessly in stone cracks, gravel edges, and dry soil wherever a foothold appears. Righteous action must never wait for ideal comfort—practice goodness unceasingly through every channel available."
            },
            {
                kuralNumber: 34,
                line1: "செங்கண் கறையின்றி ஆரவாரம் தீர்ந்தொளிரல்",
                line2: "பங்கமில் நெஞ்சமே மெய்.",
                tamilPorul:
                    "மிகைப்படுத்தப்பட்ட ஆடம்பரமோ ஆரவாரமோ இன்றி, தன் மையத்துச் செங்கண் கறையற்றுத் தூய்மையுடன் ஒளிரும் நித்திய கல்யாணியைப் போல, மாசுபடாத பங்கமற்ற நெஞ்சமே மெய்யான நல்லொழுக்கமாகும்.",
                meaning:
                    "Without loud scent or theatrical display, the blossom centers its entire design around a spotless, precision-ringed crimson eye washed clean by morning rain. Authentic virtue resides completely in an unblemished mind; everything outside that inner clarity is hollow noise."
            },
            {
                kuralNumber: 35,
                line1: "முள்ளற்றுக் காழ்ப்பொழிந்து வேட்கை சினநீத்த",
                line2: "கள்ளமில் பண்பே நலம்.",
                tamilPorul:
                    "பிற செடிகளைப் பற்றிக் கெடுக்கும் படர்வேட்கையோ, காயப்படுத்தும் முற்களோ, பகைமைக் காழ்ப்போ இன்றி அமைதியாக வாழும் நித்திய கல்யாணியின் கள்ளமற்ற பண்பே, பொறாமை, பேராசை, சினம், கடுமை நீங்கிய முழுமையான நலமாகும்.",
                meaning:
                    "Completely thornless, compact, and non-invasive, the Periwinkle shares soil peacefully without choking neighbors or flashing defensive spikes. Living free from envy, restless craving, wrath, and abrasive harshness is the complete definition of a virtuous life."
            },
            {
                kuralNumber: 36,
                line1: "தாழ்த்தாமல் சீர்வினை பூணிடின் மொட்டெனவே",
                line2: "வீழ்காலும் மாயாத சார்பு.",
                tamilPorul:
                    "இன்று மலர்ந்த பூவின் அடியிலேயே நாளைக்கான சுருள்மொட்டைத் தாழ்த்தாமல் உடனுக்குடன் ஆயத்தமாக வைத்திருக்கும் நித்திய கல்யாணியைப் போல, காலம் கடத்தாமல் இன்றே சீரிய நல்வினையைப் பூண்டால் அது வீழும் வேளையிலும் அழியாத சார்பாய் நிற்கும்.",
                meaning:
                    "Even while today's five petals open fully to the light, a tightly spiraled bud already waits directly beneath it so continuity never pauses when the current bloom fades. Never postpone right action for an uncertain tomorrow—virtue practiced today stands as an imperishable companion at life's final hour."
            },
            {
                kuralNumber: 37,
                line1: "கண்கூடாய் வாடாமல் காய்தாங்கும் செவ்வியே",
                line2: "நுண்ணுரை சாற்றல் மிகை.",
                tamilPorul:
                    "பராமரிப்பின்றி வளர்ந்தும் வாடாமல் இரட்டைக் காய்களைத் தாங்கி நிமிர்ந்து நிற்கும் நித்திய கல்யாணியின் கண்கூடான செவ்வியே போதும்; நன்னெறியின் பயனை விளக்க வேறு நுட்பமான உரைகள் சாற்றுவது மிகையாகும்.",
                meaning:
                    "Standing vibrant with morning dewdrops and reliable twin upright seed pods where pampered ornamentals quickly collapse, the plant offers undeniable visual evidence of sound design. The harvest of a righteous life is plainly visible in lived reality and requires no lengthy philosophical debate to prove."
            },
            {
                kuralNumber: 38,
                line1: "அயர்வின்றி நாடோறும் தண்ணிதழ் தோன்றல்",
                line2: "துயர்வாயில் பூட்டும் மதில்.",
                tamilPorul:
                    "ஒருநாளும்கூட வீணாகாமல் சோர்வின்றி நாடோறும் புதிய குளிர்ந்த இதழ்கள் தோன்றிக்கொண்டே இருக்கும் நித்திய கல்யாணியின் இடைவிடா மலர்ச்சியே, துயரத்தின் வாயிலை அடைத்துப் பூட்டும் உறுதியான மதிலாகும்.",
                meaning:
                    "Through continuous daily flower replacement, the Periwinkle allows not a single barren dawn to interrupt its cycle of renewal. Practicing goodness each day without wasting time builds an unbreachable fortress that seals off the path of recurring misery."
            },
            {
                kuralNumber: 39,
                line1: "மென்மடல் நீர்மணி சூடித் திகழ்வதென",
                line2: "நன்மையே நல்கும் உவப்பு.",
                tamilPorul:
                    "தன் மெல்லிய இதழ்களில் மழைத்துளி மணிகளைச் சூடியும் தளராமல் இயல்பாகத் திகழும் நித்திய கல்யாணியைப் போல, உள்ளார்ந்த நன்மையிலிருந்து பிறப்பதே மெய்யான உவப்பும் பெருமையும் ஆகும்; பிற வெற்றுப் பகட்டுகள் நிலைக்காது.",
                meaning:
                    "Carrying heavy raindrops gracefully across delicate magenta petals without bruising or bowing, the bloom draws its brilliance entirely from healthy inner structure. Genuine joy and lasting esteem spring solely from righteous living; all outward substitutes remain hollow and fleeting."
            },
            {
                kuralNumber: 40,
                line1: "அல்லன தள்ளிப் பசுந்தளிர் காப்பதொப்ப",
                line2: "நல்லன பேணல் கடன்.",
                tamilPorul:
                    "தீங்கிழைக்கும் பூச்சிகளையும் உலர்ந்த இதழ்களையும் இயல்பாகத் தள்ளிவிட்டுப் பசுந்தளிர்களைக் காக்கும் நித்திய கல்யாணியின் வாழ்வியல் முறைமைக்கு ஒப்ப, தீயவற்றை விலக்கி நல்லவற்றைப் பேணிச் செய்தலே வாழ்வின் முதற்கடனாகும்.",
                meaning:
                    "Guided by selective inner chemistry and clean petal abscission, the Periwinkle repels destructive pests and sheds spent tissue effortlessly to safeguard vigorous new growth. The sole imperative of a clear life is simple: reject what corrupts and steadfastly uphold what is right."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 5: இல்வாழ்க்கை — வாழைப்பூ (Kurals 41–50)
    // Opens Iyal 02: இல்லறவியல் (Illaraviyal — Chapters 5–24)
    // ======================================================================
    {
        chapterNumber: 5,                       // Automatically loads images/5.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "இல்வாழ்க்கை — வாழைப்பூ",
        chapterTitle: "Domestic Life (Family Life) – The Banana Blossom",
        flowerName: "The Banana Blossom (வாழைப்பூ)",
        tamilSummary:
            "காய்க்குலம், பூத்தொகுதி, வண்டினம் ஆகியவற்றைத் தாய்த்தண்டால் தாங்கி, பசித்த உயிர்களுக்குப் பனித்தேன் நல்கி, வேர்க்கன்று முதல் மடல் வரை ஐவகைக் கூறுகளைச் சீராகப் பேணி, தான் திரள்வதற்கு முன்பே தேனை ஈந்து பகிர்ந்து, மென்மடலால் தளிர்வளர்த்து, அகத்துறு சீப்புகளைப் புரந்து நிறைவு கண்டு, முறைப்படி மடல்விரித்துப் பூத்து, கனத்த குலை தாங்கியும் சாயாது நின்று, உலர்ந்த இதழ்களை நீக்கித் தூய்மை காத்து, வேர் முதல் தார் வரை மண்ணுயிர்களுக்கே ஈந்து வாழும் வாழைப்பூவின் வாழ்வியல் — பகிர்வு, பொறுப்பு, கனிவு மற்றும் குற்றமற்ற ஒழுக்கத்தோடு வாழும் இல்லறமே எல்லா அறங்களுக்கும் தலையாயது என்பதைக் குறள்கள் 41–50 வழியே நிறுவுகிறது.",
        summary:
            "Across ten verified structural and ecological designs of the Banana Blossom, Chapter 5 reveals that domestic life is nature's primary engine of shared continuity. A healthy household serves as the steady pillar supporting every dependent order (41), offers ungrudging refuge and nourishment to the hungry and wandering (42), harmonizes fivefold duties within one unified rhythm (43), shares abundance before consuming so its lineage endures (44), unites tender protection with disciplined order (45), finds complete fulfillment within righteous family stewardship (46), excels all other strivers through measured, natural cadence (47), bears heavy responsibilities with greater fortitude than solitary austerity (48), sheds spent clutter cleanly to stay beyond reproach (49), and elevates earthly existence to sacred stature through total self-giving (50).",
        architecturalArc: [
            {
                range: "41–43",
                phase: "Pillar & Fivefold Duty",
                traits: "Mother stalk bearing all tiers • Cool bract nectar for visitors • Five-part unified ecosystem"
            },
            {
                range: "44–46",
                phase: "Sharing & Inner Grace",
                traits: "Nectar given before fruit swells • Velvet bract shelter & spiral order • Complete fulfillment in place"
            },
            {
                range: "47–49",
                phase: "Cadence & Fortitude",
                traits: "Sequential bract opening • Flexible stalk holding heavy bunches • Clean shedding of spent tips"
            },
            {
                range: "50",
                phase: "Sacred Self-Giving",
                traits: "Root-to-crown generosity earning timeless reverence on earth"
            }
        ],
        greenThinkingPrinciple:
            "A thriving household is a zero-waste ecosystem—anchor those who depend on you, share your nectar before harvesting your fruit, shed what is spent without clutter, and turn daily stewardship into generational continuity.",
        kurals: [
            {
                kuralNumber: 41,
                line1: "காய்க்குலம் பூத்தொகுதி வண்டினம் தாங்கிடும்",
                line2: "தாய்த்தண்டு சான்றோர் கடன்.",
                tamilPorul:
                    "முதிர்ந்து வரும் காய்க்குலங்களையும், மலர்ந்து விரியும் பூத்தொகுதிகளையும், தேன் நாடி வரும் வண்டினங்களையும் ஒருங்கே தாங்கிப் புரக்கும் வாழையின் தாய்த்தண்டைப் போல, சமுதாயத்தின் அனைத்து நிலைகளையும் தாங்கி நிற்பதே சான்றோரின் இல்லறக் கடமையாகும்.",
                meaning:
                    "Engineered across deep time as a multi-tiered inflorescence, the Banana Blossom's central mother stalk simultaneously supports ripening upper fruit hands, opening middle florets, and visiting pollinators. Sound domestic life serves as the steady structural pillar that sustains learners, elders, and vulnerable dependents on the path of virtue."
            },
            {
                kuralNumber: 42,
                line1: "வந்தபசி வண்டிற்கும் வாடும் உயிர்க்கும்",
                line2: "பனிந்ததேன் நல்கும் மடல்.",
                tamilPorul:
                    "தேன் பசி கொண்டு வரும் வண்டுகளுக்கும், வெயிலில் வாடி இளைப்பாற வரும் சிறு உயிர்களுக்கும் தன் இதழ் அடியில் குளிர்ந்த தேனை வஞ்சனையின்றி வழங்கும் வாழை மடலைப் போல, இல்லறத்தாரே பற்றற்றோர்க்கும் வறியோர்க்கும் உற்ற துணையாவர்.",
                meaning:
                    "Beneath every lifting maroon bract, rows of tubular florets secrete abundant, cool nectar that revives wandering bees and hungry insects before later nourishing soil life when spent bracts drop. A well-ordered household stands as an unfailing sanctuary for renunciants, the destitute, and those in need of care."
            },
            {
                kuralNumber: 43,
                line1: "வேர்க்கன்று காய்க்கூட்டம் பூத்தேன் மடலென",
                line2: "சீர்க்கொள் இனம்காக்கும் ஐந்து.",
                tamilPorul:
                    "மண்ணடியில் வளரும் வேர்க்கன்று, மேலே திரளும் காய்க்கூட்டம், நடுவே மலரும் பூக்கள், தேன் அருந்தும் விருந்தினர்கள், அவற்றைச் சூழ்ந்து காக்கும் மடல் என ஐந்து நிலைகளையும் சீராகப் பேணும் வாழையைப் போல, ஐவகைக் கடமைகளையும் தவறாது காப்பதே இல்லறத்தின் தலையாய நெறியாகும்.",
                meaning:
                    "Within one unified living system, the banana plant harmonizes five distinct duties—root suckers securing lineage, ripening fruit hands, nectar-bearing blossoms for guests, protective outer bracts, and self-sustaining sap flow. Fulfilling one's fivefold obligations to heritage, the Divine, guests, kin, and self is the foremost discipline of domestic stewardship."
            },
            {
                kuralNumber: 44,
                line1: "தேன்முதல் ஈந்து காய்திரட்டும் வாழையாம்",
                line2: "தான்பகிர்வோர் தொல்குடி வாழ்வு.",
                tamilPorul:
                    "தான் காயாகத் திரண்டு முதிர்வதற்கு முன்பே மகரந்தச் சேர்க்கைக்கு வரும் உயிர்களுக்குத் தேனை முதலில் ஈந்து பகிரும் வாழையடி வாழைப் பரம்பரையைப் போல, பிறர்க்குப் பகிர்ந்தளித்த பின் உண்போரின் தொல்குடி வாழ்வு எக்காலத்திலும் அழியாது நிலைக்கும்.",
                meaning:
                    "Guided by deep-time pollination logic, the blossom offers its sweet nectar to visiting creatures first before sealing and swelling its own fruit tiers, ensuring unbroken generational shoots below. A household that shuns selfish hoarding and shares nourishment before partaking preserves its lineage and honor without end."
            },
            {
                kuralNumber: 45,
                line1: "மென்மடல் போர்த்தித் தளிர்வளர்க்கும் காவல்தான்",
                line2: "நன்மனை மாண்பும் விளைவு.",
                tamilPorul:
                    "மென்மையான ஊதா மடல்களால் உள்ளிருக்கும் இளம் பூக்களை அன்போடு போர்த்திப் பாதுகாத்து, ஒழுங்கான வரிசையில் காய்களை வளர்த்தெடுக்கும் வாழைப்பூவின் கனிவான காவலே, நல்ல இல்லறத்தின் மாண்பும் பயனும் ஆகும்.",
                meaning:
                    "Wrapped in curved, velvety bracts that shield delicate cream florets from scorching sun and wind while arranging each hand in exact spiral order, the blossom turns protective tenderness into wholesome fruit. When domestic life unites genuine affection with disciplined order, that harmony itself is both its dignity and its reward."
            },
            {
                kuralNumber: 46,
                line1: "அகத்துறு சீப்பும் அரும்பும் புரக்கும்",
                line2: "தகவுடை வாழ்விற்கு வேறு.",
                tamilPorul:
                    "தன் அகத்தே அமைந்த காய்ச்சீப்புகளையும் இளம் அரும்புகளையும் முழுமையாகப் புரந்து நிறைவு காணும் வாழைப்பூவைப் போல, அறநெறியில் நின்று குடும்பத்தைப் பேணும் தகுதி உடைய இல்லற வாழ்விற்கு மேல் வேறென்ன பேறு இருக்க முடியும்?",
                meaning:
                    "Without needing solitary isolation, the Banana Blossom achieves complete biological fulfillment right inside its clustered household—sheltering, feeding, and maturing every tier in place. When domestic life is lived cleanly along the path of righteousness, nothing greater remains to be gained by abandoning it."
            },
            {
                kuralNumber: 47,
                line1: "கூர்மடல் சீருடன் பூத்தலால் வாழைப்பூ",
                line2: "பார்முயல்வோர் யாவருள் மேல்.",
                tamilPorul:
                    "கூர்மையான தன் மடல்களை அவசரமின்றி ஒன்றன்பின் ஒன்றாகச் சீரிய ஒழுங்குடன் விரித்துப் பூப்பதால், உலகில் பலவாறு முயன்று உழைப்போரையெல்லாம் விட இயல்பான இல்லற நெறியில் வாழ்பவரே மேலானவராவர்.",
                meaning:
                    "Unfolding one bract at a time in measured, unhurried cadence so each tier receives light and pollination in proper turn, the Banana Blossom outperforms erratic, uncoordinated bloomers. One who conducts household life in harmony with its true natural order stands foremost among all who strive."
            },
            {
                kuralNumber: 48,
                line1: "தொகுதிகாய் தாங்கியும் சாயாத தண்டின்",
                line2: "மிகுதவம் செய்வாரின் சீர்.",
                tamilPorul:
                    "பல சீப்புகளாகத் திரண்ட கனமான காய்த் தொகுதிகளைத் தாங்கிக்கொண்டும் முறிந்து சாயாமல் வளைந்து கொடுத்து நிற்கும் வாழைத்தண்டின் உறுதிப்பாடே, கடுமையான தவத்தை மேற்கொள்வோரின் மனவலிமையை விட உயர்ந்த சீர்மையாகும்.",
                meaning:
                    "Suspended downward from a fibrous, flexible peduncle engineered to bear the heavy weight of dozens of growing green bananas through fierce winds without snapping, the stalk demonstrates extraordinary structural fortitude. Guiding a household steadily on the right path without swerving from integrity requires greater endurance than solitary austerity."
            },
            {
                kuralNumber: 49,
                line1: "உலர்ந்தமடல் நீக்கி உயர்குலை காக்கும்",
                line2: "நலந்திகழும் குற்றமில் பண்பு.",
                tamilPorul:
                    "ஒவ்வொரு சீப்பும் காயாகப் பிடித்தவுடன் உலர்ந்து போன பூவிதழ்களையும் மடல்களையும் தானே உதிர்த்து நீக்கி, உயரும் குலையைத் தூய்மையாகக் காக்கும் வாழைப்பூவைப் போல, பிறர் பழிக்கும் குற்றமின்றி வாழ்வதே நலம் திகழும் இல்லறப் பண்பாகும்.",
                meaning:
                    "As each upper hand sets fruit, the blossom cleanly sheds withered perianth tips and spent bracts so the developing bunch remains neat, ventilated, and free from decay. Domestic life is itself the definition of virtue, and it shines brightest when kept free from any blemish that invites reproach."
            },
            {
                kuralNumber: 50,
                line1: "வேர்முதல் தார்வரை மண்ணுயிர்க்கு ஈந்தவாழ்வு",
                line2: "பார்மதிக்கும் வானோர் தலம்.",
                tamilPorul:
                    "மண்ணில் புதைந்த வேர்க்கன்று முதல் உச்சியில் தொங்கும் தார் வரை தன் ஒவ்வொரு கூறையும் மண்ணுயிர்களுக்கே முழுமையாக ஈந்து வாழும் வாழையின் வாழ்வியல் போல, உலகில் வாழ வேண்டிய அறநெறிப்படி வாழ்பவர் வானோர் உலகத்துள் வைத்து மதிக்கப்படுவர்.",
                meaning:
                    "From underground shoots and nourishing pith to nectar-rich florets and abundant fruit, every single part of the banana plant is offered back to sustain living beings, earning it sacred reverence at auspicious thresholds. Living on earth in complete alignment with life's highest duties elevates human existence to celestial stature."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 6: வாழ்க்கை துணைநலம் — சங்குப்பூ (Kurals 51–60)
    // ======================================================================
    {
        chapterNumber: 6,                       // Automatically loads images/6.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "வாழ்க்கை துணைநலம் — சங்குப்பூ",
        chapterTitle: "The Worth of a Wife (Life Partner) – The Butterfly Pea",
        flowerName: "The Butterfly Pea (சங்குப்பூ)",
        tamilSummary:
            "பற்றும் கிளையை நெருக்காமல் நலம் பெருக்கி, வேரகத்து உரத்தால் மண்ணை வளப்படுத்தி, வாய்த்த இடத்தில் குறையகற்றி, நீலவிதழ்க்குள் கருவுறுதி காத்து, பிறிதின்றி வைகறை பூத்து நிலம் குளிர்வித்து, தன்னரண் ஓம்பி அயராது சேர்மரத்தையும் நன்பெயரையும் தாங்கி, முள்வேலியின்றி கவிழ்மடல் உள்காவலால் நிலைத்து, தகுங்கொம்போடு கூடி வான்மேன்மை எய்தி, கோட்டிற்குப் பொலிவும் வீரமும் சேர்த்து, மணியொளித் திருவுடன் முதிர்காயால் ஆன்ற மரபுக்கு அணிகலனாகும் சங்குப்பூவின் வாழ்வியல் — ஒத்திசைவு, கற்புறுதி, உள்காவல், சோர்விலாப் பேணல் மற்றும் நன்மக்கட் பேறு ஆகியவையே வாழ்க்கைத் துணைநலத்தின் முழுமை என்பதைக் குறள்கள் 51–60 வழியே நிறுவுகிறது.",
        summary:
            "Across ten verified survival designs of the Butterfly Pea, Chapter 6 establishes partnership not as passive dependence, but as active mutual enrichment. True companionship thrives by harmonizing gently within shared means (51), supplying unseen inner nourishment without which outward wealth is hollow (52), turning scarcity into completeness through worthy presence (53), anchoring the core in unshakeable chastity (54), radiating single-hearted devotion at whose bidding even the rains fall (55), balancing self-integrity, partner care, and reputation untiringly (56), trusting the self-governed inner restraint of chastity over external barriers (57), rising through balanced union to exalted honor (58), lending unshaken poise before detractors (59), and crowning auspicious domestic grace with a noble next generation (60).",
        architecturalArc: [
            {
                range: "51–53",
                phase: "Harmony & Enrichment",
                traits: "Non-strangling gentle twining • Nitrogen-fixing root nodules • Lean-soil fertility & renewal"
            },
            {
                range: "54–56",
                phase: "Chastity & Stewardship",
                traits: "Clasped inner keel petals • Dawn-opening cooling canopy • Fourfold defense & tireless bloom"
            },
            {
                range: "57–59",
                phase: "Restraint & Dignity",
                traits: "Thornless hooded self-guard • Anthocyanin-rich sacred union • Regal blue banner elevating bare twigs"
            },
            {
                range: "60",
                phase: "Auspicious Continuity",
                traits: "Sapphire blossom grace crowned by slender pods maturing vigorous seeds"
            }
        ],
        greenThinkingPrinciple:
            "True partnership enriches the very ground it leans on—never choke your support, build unseen fertility at the roots, rely on inner restraint rather than walls, and let shared harmony ripen into a resilient lineage.",
        kurals: [
            {
                kuralNumber: 51,
                line1: "பற்றும் கிளைநலம் மெல்லப் பெருக்கிடும்",
                line2: "உற்ற மலர்க்கொடி சார்பு.",
                tamilPorul:
                    "தான் பற்றிப் படரும் கிளையை நெருக்கி வருத்தாமல் மெல்லப் பிணைந்து, அதன் சூழலின் நலத்தைப் பெருக்கி வாழும் சங்குப்பூ மலர்க்கொடியைப் போல, இல்லத்தின் இயல்புக்கும் வருவாய்க்கும் பொருந்தி வளம் பெருக்கும் உற்ற இணையே சிறந்த வாழ்க்கைத் துணையாகும்.",
                meaning:
                    "Engineered as a graceful twining legume, the Butterfly Pea climbs its supporting branch softly without strangling it, balancing its own growth cleanly within available sunlight and soil. A worthy life partner embodies household grace while harmonizing life steadily within shared means."
            },
            {
                kuralNumber: 52,
                line1: "வேரகத்து நல்கும் அகவுரம் அற்றக்கால்",
                line2: "பார்பெருமை எத்தனையும் பாழ்.",
                tamilPorul:
                    "மண்ணுள் மறைந்திருக்கும் வேர் முடிச்சுகள் நல்கும் உள்ளார்ந்த உயிர் உரம் இல்லாவிட்டால், வெளிப்புற இலைப்பரப்பும் மண் வளமும் எத்துணை பெரிதாயினும் பயனற்றது போல, உள்ளார்ந்த இல்லற நற்பண்பு இல்லாதபோது உலகப் பெருமைகள் எத்தனை இருந்தாலும் அவை பாழாகும்.",
                meaning:
                    "Beneath the surface, symbiotic root nodules quietly fix atmospheric nitrogen to enrich the soil; without that unseen inner vitality, broad trellises and lush appearances soon turn barren. When domestic excellence is absent in a partnership, outward prestige and abundance amount to emptiness."
            },
            {
                kuralNumber: 53,
                line1: "நறுஞ்சங்கு வாய்ப்பின் குறைவெது வாடின்",
                line2: "உறுபொருள் யாதுளது கூறு.",
                tamilPorul:
                    "வளம் தரும் நறுஞ்சங்குப் பூங்கொடி வேரூன்றி வாய்த்த நிலத்தில் வேறு என்ன குறை இருக்க முடியும்? அது வாடி அற்றுப்போன இடத்தில் நிலைத்த உறுபொருள் எதுதான் இருக்கிறது என்று கூறுக.",
                meaning:
                    "Wherever a thriving Butterfly Pea vine takes hold, even lean village soil turns fertile, vibrant, and alive with pollinators; when it withers away, the ground lapses back into bareness. With a truly worthy life partner, nothing essential is lacking; without that worth, nothing of substance truly endures."
            },
            {
                kuralNumber: 54,
                line1: "நீலவிதழ் சூழும் கருவுறுதி சேர்ந்திடின்",
                line2: "சீலநிலை மிஞ்சல் அரிது.",
                tamilPorul:
                    "ஆழ்ந்த நீல இதழ்களுக்குள் தன் கருவைச் சூழ்ந்து சிதையாமல் காக்கும் சங்குப்பூவின் உள்ளார்ந்த உறுதியை ஒப்ப, மாறாத சீலநிலையாகிய கற்புறுதி வாய்க்கப் பெற்றால் அதனை மிஞ்சும் மேன்மை உலகில் எதுவும் இல்லை.",
                meaning:
                    "Nestled at the center of the broad royal-blue banner, tightly clasped inner keel petals shield the flower's reproductive heart against harsh wind and casual disturbance. Nothing in existence surpasses the stature of a life partner anchored in unshakeable chastity and steadfast inner resolve."
            },
            {
                kuralNumber: 55,
                line1: "பிறிதின்றி வைகறை பூத்தெழும் வல்லி",
                line2: "நெறிநின்றாள் ஏவப் பெயல்.",
                tamilPorul:
                    "வேறு சிதறலின்றி நாள்தோறும் வைகறைப் பொழுதில் தன்னைத் தாங்கும் கிளையை நோக்கி மலர்ந்தெழுந்து நிலத்தைக் குளிரவைக்கும் சங்குப்பூ வல்லியைப் போல, ஒருமுகப்பட்ட அறநெறியில் நின்று துணைவனைப் போற்றுபவள் ஏவியவுடனே வான்மழையும் பொழியும்.",
                meaning:
                    "Awakening faithfully each dawn with single-minded orientation, the Butterfly Pea weaves a dense, cool green canopy that locks dew into parched earth and softens its micro-climate into rain-welcoming fertility. Undivided devotion and steadfast partnership carry a moral harmony at whose bidding even the rains fall."
            },
            {
                kuralNumber: 56,
                line1: "தன்னரண் ஓம்பி அயராது சேர்மரம்",
                line2: "நன்பெயர் தாங்கும் இணை.",
                tamilPorul:
                    "இயற்கைக் காப்பால் தன் அரணை ஓம்பி, சோர்வின்றித் தான் சேர்ந்த மரத்திற்கு வேர் உரம் தந்து, மாசற்ற நீலப் பொலிவால் சூழலுக்கு நன்பெயர் தாங்கும் சங்குப்பூவைப் போல, தன்னைக் காத்துத் துணையைப் பேணி இல்லத்தின் நற்பெயரை அயராது தாங்குபவளே சிறந்த இணையாவாள்.",
                meaning:
                    "Simultaneously protecting its own tissues with natural defense peptides, feeding its host plant's soil with nitrogen, displaying unblemished purity, and blooming untiringly across seasons, the vine sustains four duties without burnout. Guarding personal integrity, cherishing one's partner, and upholding family honor without fatigue define true partnership."
            },
            {
                kuralNumber: 57,
                line1: "முள்வேலி ஆற்றுவது ஏது கவிழ்மடல்",
                line2: "உள்காவல் ஒன்றே முதல்.",
                tamilPorul:
                    "முட்களற்ற சங்குப்பூ வெளிக்கூண்டு எதுவுமின்றித் திறந்த வெளியில் வளர்ந்தும் தன் கவிழ்ந்த மடலால் கருவைக் காப்பது போல, புறத்தே அமைக்கும் முள்வேலிகள் எதைத்தான் காத்துவிட முடியும்? தன்னியல்பான உள்காவல் ஒன்றே எல்லாவற்றிலும் முதலானதாகும்.",
                meaning:
                    "Completely thornless and growing across open hedges without cages or spines, the Butterfly Pea safeguards its pollen entirely from within through its inverted, hooded petal architecture. External walls and forced confinement guard nothing; the self-governed inner restraint of chastity is the supreme protection."
            },
            {
                kuralNumber: 58,
                line1: "தகுங்கொம்பு கூடிக் கருவிளை ஓங்கின்",
                line2: "மிகுமேன்மை வானில் தரும்.",
                tamilPorul:
                    "தகுதியான கொம்போடு இணக்கமாகக் கூடிப் படரும் கருவிளையாகிய சங்குப்பூ செழித்து ஓங்கும்போது அரிய மருத்துவப் பயனும் வழிபாட்டுச் சிறப்பும் பெறுவது போல, தகுதியான துணையோடு ஒத்திசைந்து வாழும் இல்வாழ்வு வானுலகினும் மிகுந்த மேன்மையைத் தரும்.",
                meaning:
                    "When the Karuvilai vine entwines a worthy support in balanced harmony, it rises into luminous indigo blooms prized across healing traditions for their rich anthocyanins and revered in sacred offerings. Devoted mutual union elevates partnership to exalted honor even in the highest realms."
            },
            {
                kuralNumber: 59,
                line1: "காக்கணம் சூடாத கோடொப்பச் சால்பிலார்",
                line2: "தாக்குவார்க்கண் வீரம் கெடும்.",
                tamilPorul:
                    "ஒளிவீசும் காக்கணம் பூக்களைச் சூடாத வெறும் உலர்ந்த மரக்கோடு பொலிவிழந்து நிற்பது போல, இல்லத்தின் பெருமையைக் காக்கும் சால்புடைய துணை இல்லாதவர்க்கு இகழ்ந்து தாக்குவார் முன்னிலையில் அஞ்சா வீரமும் நிமிர்வும் கெட்டுப்போகும்.",
                meaning:
                    "Draped in glowing cobalt conch-banners, even an ordinary hedge branch commands unmistakable poise and admiration, whereas an unpartnered dry twig stands bare and overlooked. Without a partner who safeguards honor and dignity, fearless composure falters before detractors."
            },
            {
                kuralNumber: 60,
                line1: "மணியொளி வீசும் திருவாம் முதிர்காய்",
                line2: "அணிகலன் ஆன்ற மரபு.",
                tamilPorul:
                    "நீலமணி ஒளிவீசும் சங்குப்பூவின் பொலிவே இல்லத்திற்கு மெய்யான திருவாகும்; அதிலிருந்து விளைந்து நெற்றாகத் திரளும் முதிர்காயும் அதனுள் விளையும் வித்துகளும் போல, ஆன்ற நன்மக்களின் மரபே அத்திருவிற்குச் சிறந்த அணிகலனாகும்.",
                meaning:
                    "The serene sapphire-and-ivory radiance of the open blossom stands as living auspiciousness on the vine, while the slender green pods maturing cleanly afterward cradle vigorous seeds that carry the lineage forward. Household grace in a partner is true auspiciousness, and noble offspring are its crowning jewel."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 7: புதல்வரைப்பெறுதல் — மாதுளம்பூ (Kurals 61–70)
    // ======================================================================
    {
        chapterNumber: 7,                       // Automatically loads images/7.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "புதல்வரைப்பெறுதல் — மாதுளம்பூ",
        chapterTitle: "The Wealth of Children – The Pomegranate Blossom",
        flowerName: "The Pomegranate Blossom (மாதுளம்பூ)",
        tamilSummary:
            "செங்குடத்துள் நூறு அருமணி வித்துகளைப் பொதிந்து, வன்றோலால் மாசற்ற தலைமுறையைக் காத்து, ஒவ்வொரு சுளையிலும் தன் சுவைச்சாற்றைத் தானே சுரந்து, எளிய களிமண் நீரை இனிய நறவாக்கி, மென்னிதழ் ஊறும் வண்டிசையும் தந்து, இளம் பூமுகையின் இயல்பான பண்ணால் கவர்ந்து, கொம்பேந்திப் பூமுடி சூட்டி உயர்த்தி, முதிர்கிளையைத் தாண்டிப் பொலியும் கனியாகி, பூத்த நாளைக் காட்டிலும் வெடித்து மின்னும் முதிர்வில் நிறைவு கண்டு, சுவைத்தோர் எல்லாம் தாய்வேரின் தவத்தை வியந்து வாழ்த்தும்படித் திகழும் மாதுளம்பூவின் வாழ்வியல் — அறிவு, நற்செயல், பண்பு மற்றும் உலகம் போற்றும் சான்றாண்மை கொண்ட நன்மக்களே பெற்றோருக்கும் உலகுக்கும் அழியாத பெருஞ்செல்வம் என்பதைக் குறள்கள் 61–70 வழியே நிறுவுகிறது.",
        summary:
            "Across ten verified reproductive and structural designs of the Pomegranate Blossom, Chapter 7 celebrates enlightened offspring as life's supreme inheritance. True wealth shines in raising discerning children (61) whose blameless integrity shields generations from harm (62) and whose lasting worth blossoms from their own righteous deeds (63). Everyday simplicity touched by young hands surpasses celestial nectar (64), a child's embrace and voice delight both body and ear (65), and tender early speech outshines every crafted instrument (66). Parents fulfill their highest calling by crowning their children with wisdom to lead among the learned (67); when the next generation surpasses the previous one, the whole world flourishes (68), a mother's proudest joy outweighs the hour of birth (69), and a child's noble life becomes the world's highest tribute to the unseen roots that raised them (70).",
        architecturalArc: [
            {
                range: "61–63",
                phase: "True Wealth & Lineage",
                traits: "Multi-chambered ruby seed cup • Tannin-rich protective rind • Self-synthesized aril vigor"
            },
            {
                range: "64–66",
                phase: "Tenderness & Grace",
                traits: "Plain water turned sweet nectar • Ruffled petals & bee hum • Living melody of young crimson buds"
            },
            {
                range: "67–69",
                phase: "Elevation & Triumph",
                traits: "Persistent royal sepal crown • Fruit surpassing gnarled parent branch • First bloom vs. radiant ripe harvest"
            },
            {
                range: "70",
                phase: "Tribute to the Roots",
                traits: "Sweet ruby harvest prompting wonder at the unseen root discipline that bore it"
            }
        ],
        greenThinkingPrinciple:
            "The highest legacy of any living system is not guarding its own branch, but crowning the next generation to outshine it—investing unseen root discipline today so tomorrow's seeds nourish the whole earth.",
        kurals: [
            {
                kuralNumber: 61,
                line1: "அருமணி நூறு பொதிந்த குடப்பூ",
                line2: "கருத்துடை மைந்தர் வளம்.",
                tamilPorul:
                    "ஒரு செந்நிறக் குடம்போன்ற மாதுளம்பூ தன் உள்ளே நூற்றுக்கணக்கான அரிய செம்மணி வித்துகளைப் பொதிந்து உருவாக்குவது போல, நுட்பமான அறிவும் தெளிந்த கருத்தும் உடைய நன்மக்களைப் பெறுவதே வாழ்வில் எவற்றினும் உயர்ந்த வளமாகும்.",
                meaning:
                    "Engineered across deep time, a single scarlet urn-shaped pomegranate blossom transforms its swollen floral cup into a multi-chambered treasury holding hundreds of translucent ruby seeds. Among every acquisition life can offer, nothing equals the wealth of wise, discerning children."
            },
            {
                kuralNumber: 62,
                line1: "வன்றோல் புரக்கும் மறுவிலா வித்தென",
                line2: "நன்சீர் வழித்தோன்றல் காப்பு.",
                tamilPorul:
                    "உறுதியான தோல்காப்பு உள்ளிருக்கும் மாசற்ற மாதுளை வித்துகளைப் புழுபூச்சிகளும் சிதைவும் தீண்டாமல் தலைமுறை கடந்தும் காப்பது போல, குற்றமற்ற நற்சீர் கொண்ட வழித்தோன்றல்களைப் பெறுதல் ஏழு தலைமுறைக்கும் தீமை அணுகாத அரணாகும்.",
                meaning:
                    "Wrapped inside a tough, tannin-rich leathery rind evolved to resist rot, pests, and drought, the blossom's unblemished seeds preserve their vitality cleanly across generations. Blameless, virtuous children stand as an enduring shield that keeps calamity far from a family's lineage."
            },
            {
                kuralNumber: 63,
                line1: "முற்றும் சுளையுள் சுரந்திடும் சாறென",
                line2: "நற்செயல் சேயர் திரு.",
                tamilPorul:
                    "கிளையில் தோன்றினாலும் முதிர்ந்து வரும் ஒவ்வொரு மாதுளைச் சுளையின் உள்ளேயே அதன் சுவைமிக்க சாறும் முளைப்புத் திறனும் தனித்துச் சுரப்பது போல, நம் குழந்தைகளே நம் மெய்யான செல்வம்; அவர்களின் சிறப்பு அவரவர் நற்செயலாலேயே உருவாகும்.",
                meaning:
                    "Although nourished on a shared mother branch, each pomegranate aril synthesizes its own translucent sweetness and self-contained embryonic vigor from within. Children are a parent's truest wealth, and the enduring worth of that wealth is forged directly through their own righteous deeds."
            },
            {
                kuralNumber: 64,
                line1: "களிமண் புனலும் நறவாகும் பூப்போல்",
                line2: "தளிர்க்கை துழாவுணவே தேன்.",
                tamilPorul:
                    "சாதாரண களிமண்ணின் எளிய நீரை உறிஞ்சித் தன் மலர் அலகால் இனிய நறவாக மாற்றும் மாதுளம்பூவைப் போல, தம் குழந்தைகளின் மென்மையான தளிர்க்கைகள் தொட்டுத் துழாவிய எளிய உணவே வானத்து அமிழ்தினும் மேலான தேனாகும்.",
                meaning:
                    "Drawing plain rainwater and ordinary earth minerals up through a modest twig, the crinkled vermilion blossom converts humble elements into luminous, sweet drops eagerly gathered by small hands. Simple food touched and stirred by the tender fingers of one's own children tastes far sweeter than celestial nectar."
            },
            {
                kuralNumber: 65,
                line1: "மெல்லிதழ் ஊறும் அளிமுரலும் போல்மகவின்",
                line2: "புல்லல் உரையும் களிப்பு.",
                tamilPorul:
                    "மாதுளம்பூவின் மென்மையான சுருள் இதழ்களைத் தொடுதலால் ஏற்படும் இனிய ஊறும், அதன் தேன்குடத்துள் வண்டுகள் முரலும் மெல்லிசையும் போல, தம் குழந்தையைத் தழுவும் உடலூறும் அதன் இனிய உரையைக் கேட்பதும் உள்ளத்திற்குப் பெருங்களிப்பாகும்.",
                meaning:
                    "The soft, ruffled scarlet petals offer gentle tactile grace, while the quiet hum of bees gathering inside the waxy floral bell fills the garden air with soothing resonance. Embracing one's child brings deep joy to the body, and listening to their voice brings equal joy to the ear."
            },
            {
                kuralNumber: 66,
                line1: "வீணையும் வேயும் நயம்பகர்வர் பூமுகையின்",
                line2: "காணார் இளங்கிளவிப் பண்.",
                tamilPorul:
                    "மாதுளையின் மென்மையான பூமுகை காற்றில் அசைந்து உயிர்பெறும் இயல்பான இசையை அறியாதவர் போல, தம் குழந்தைகளின் கொஞ்சும் இளங்கிளவிப் பண்ணை அனுபவித்திராதவரே வீணையும் மூங்கில் வேய்குழலும் இனிமையானவை என்று புகழ்வர்.",
                meaning:
                    "Before the mature fruit ever forms, the earliest crimson buds trembling open amid morning breezes carry a living, unscripted vitality that outshines every human-crafted ornament. Only those who have never heard the sweet, lisping melody of their own children rank the flute or lute as life's sweetest music."
            },
            {
                kuralNumber: 67,
                line1: "கொம்பேந்திப் பூமுடி சூட்டுதல்போல் கற்றோர்முன்",
                line2: "செம்மலாய்ச் சேர்த்தல் கடன்.",
                tamilPorul:
                    "மாதுளையின் கிளை தன் மலரை உயர்த்திப் பிடித்து அதன் தலையில் அழியாத பூமுடியைச் சூட்டிப் பழமாக்குவது போல, தம் பிள்ளையைக் கற்றறிந்த அறிஞர் அவையில் முதன்மையான செம்மலாக உயர்த்திச் சேர்ப்பதே பெற்றோரின் தலையாய கடமையாகும்.",
                meaning:
                    "Lifting its blossom outward into full sunlight, the parent branch permanently fixes the calyx lobes into a sculpted royal crown atop the ripening fruit's head. The foremost duty a parent owes a child is nurturing their wisdom so they stand crowned and foremost in the assembly of the learned."
            },
            {
                kuralNumber: 68,
                line1: "முதிர்கிளை தாண்டிப் பொலியும் பழம்போல்",
                line2: "மதிமிகல் வையகத்து நன்று.",
                tamilPorul:
                    "கரடுமுரடான முதிர்ந்த முட்கிளையைக் காட்டிலும் ஒளிவீசிப் பொலியும் செம்மாதுளைப் பழம் பறவைகள் முதல் மானுடர் வரை அனைவருக்கும் நலம் சேர்ப்பது போல, பெற்றோரை விடப் பிள்ளைகள் அறிவுமதியில் மிகுந்து வளர்தல் இவ்வுலக உயிர்களுக்கெல்லாம் நலமாகும்.",
                meaning:
                    "Arising from a gnarled, modest, lightly thorned woody shrub, the luminous ruby-packed pomegranate far surpasses its humble branch to nourish birds, pollinators, and communities across the land. When children grow wiser than their parents, that triumph brings joy and benefit to every living being on earth."
            },
            {
                kuralNumber: 69,
                line1: "பூத்தநாள் காட்டிலும் செங்காய் விரிதல்போல்",
                line2: "ஏத்த மிகமகிழும் யாய்.",
                tamilPorul:
                    "மாதுளை முதன்முதலாகச் செந்நிறத்தில் பூத்த நாளைக் காட்டிலும், அது முழுமையாகக் கனிந்து வெடித்து உள்ளிருக்கும் ஒளிமணிகளை உலகுக்குக் காட்டும் நாளே அதன் பேரழகு போல, தம் பிள்ளையைப் பிறர் நற்குணச் சான்றோன் எனப் போற்றி ஏத்தும்போது அன்னை பிறந்த நாளை விட மிகுதியாக மகிழ்வாள்.",
                meaning:
                    "Brilliant as the pomegranate's first scarlet flowering is, the parent plant reaches its true culmination months later when the crowned fruit splits cleanly to unveil radiant, perfected ruby seeds admired far and wide. A mother's heart swells with far deeper joy upon hearing her child acclaimed for noble character than on the very day of birth."
            },
            {
                kuralNumber: 70,
                line1: "மாதுளை தீங்கனி மாந்தியோர் வேர்நோக்கி",
                line2: "யாதுதவம் செய்ததாம் வாழ்த்து.",
                tamilPorul:
                    "இனிமை நிறைந்த மாதுளைக் கனியைச் சுவைத்து மகிழ்ந்தோர், இத்தகைய அருங்கனியை விளைவித்த தாய்மரத்தின் வேரும் மண்ணும் என்ன தவம் செய்தனவோ என வியந்து போற்றுவது போல, \"இவரைப் பெற இவர்தம் பெற்றோர் என்ன தவம் செய்தாரோ\" என உலகம் வாழ்த்தும்படி வாழ்வதே பிள்ளை ஆற்றும் உயர்ந்த கைம்மாறாகும்.",
                meaning:
                    "Whoever tastes a sweet, ruby-laden pomegranate—or watches its scattered seeds raise a thriving new grove—instinctively marvels at the unseen root discipline and fertile ground that shaped it. Living with such luminous excellence that the world asks what great merit one's parents practiced is the highest gratitude a child can ever repay."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 8: அன்புடைமை — செம்பருத்தி (Kurals 71–80)
    // ======================================================================
    {
        chapterNumber: 8,                       // Automatically loads images/8.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "அன்புடைமை — செம்பருத்தி",
        chapterTitle: "The Possession of Love – The Scarlet Hibiscus",
        flowerName: "The Scarlet Hibiscus (செம்பருத்தி)",
        tamilSummary:
            "கதவின்றி அகல விரிந்து தேன்துளியால் உள்ளூற்றைக் காட்டி, கருத்தூணை வெளியே நீட்டிப் பிறர்க்காகப் பகிர்ந்து, சூல்தண்டும் கேசரமும் ஒன்றாய்ப் பிணைந்து, வண்ணத்துப்பூச்சிகளையும் மகரந்தச் சேர்க்கையாளர்களையும் ஈர்த்து அரிய கேண்மை சேர்த்து, நாள்தோறும் கனிவுடன் பூத்துலவி, நன்மைக்கே அன்றி வெம்மைப் புன்மைக்கும் குளிர் மருந்தாகி, உயிர்ப்பசையற்றால் வெயிலில் வாடுவதையும் காய்ந்த கொம்பில் பூவாததையும் உணர்த்தி, உள்ளே தேனற்றால் புறக்கோலம் பயனில என்பதைக் காட்டி, காதலால் பூப்பதே ஆவிநலம் என நிலைநாட்டும் செம்பருத்தியின் வாழ்வியல் — தடையற்ற கனிவு, தன்னலமற்ற பகிர்வு, நட்புப் பிணைப்பு மற்றும் உயிரோட்டமான நேயமே வாழ்வின் மெய்ப்பொருள் என்பதைக் குறள்கள் 71–80 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified floral and ecological designs of the Scarlet Hibiscus, Chapter 8 reveals love not as sentimental softness, but as the vital sap animating all existence. Authentic affection refuses confinement and reveals itself through quiet overflow (71), extends its very core freely for others (72), gives embodied life its true purpose of union (73), draws pollinators into enduring, priceless friendship (74), crowns daily earthly life with serene joy (75), serves both peaceful virtue and the healing transformation of harsh enmity (76), shields life where lovelessness withers under cosmic law (77), makes domestic flourishing possible where barren dryness fails (78), gives meaning to outward splendor that is otherwise empty (79), and marks the dividing line between a truly living soul and a hollow husk (80).",
        architecturalArc: [
            {
                range: "71–73",
                phase: "Openness & Self-Giving",
                traits: "Barrier-free petals & nectar drop • Outstretched staminal pillar • Fused style-stamen union"
            },
            {
                range: "74–76",
                phase: "Attraction & Healing",
                traits: "Butterfly & pollinator magnetism • Daily vibrant bloom renewal • Cooling medicinal mucilage"
            },
            {
                range: "77–79",
                phase: "Vitality vs. Emptiness",
                traits: "Sapless petal scorching in sun • Dry cutting in barren soil • Showy petals without inner nectar"
            },
            {
                range: "80",
                phase: "Essence of Living",
                traits: "Radiant living bloom vs. dusk's pollen-stripped papery husk"
            }
        ],
        greenThinkingPrinciple:
            "Love is nature's primary energy circuit—stay open without thorns, share your vital core to build symbiotic alliances, heal harshness with calm steadiness, and never mistake outward display for living sap within.",
        kurals: [
            {
                kuralNumber: 71,
                line1: "செந்தோடு மூடக் கதவுளதோ மென்மலரின்",
                line2: "சிந்தும் துளிகாட்டும் ஊற்று.",
                tamilPorul:
                    "அகல விரிந்த செம்பருத்தியின் செந்நிற இதழ்களை அடைத்து மூடுவதற்குக் கதவு ஏதேனும் உள்ளதோ? அந்த மென்மலரின் அடியில் சுரந்து சிந்தும் தேன்துளியே உள்ளே பொங்கும் கனிவின் ஊற்றை உலகுக்கு வெளிப்படுத்திக் காட்டிவிடும்.",
                meaning:
                    "Engineered with five wide-open, thornless crimson petals and zero enclosing hood or barrier, the Hibiscus reveals glistening droplets of nectar at its throat the moment it opens. Genuine love can never be locked away behind closed doors—the quiet overflow of tender feeling inevitably reveals the deep spring within."
            },
            {
                kuralNumber: 72,
                line1: "கருத்தூண் வெளியே பகிர்பூப்போல் நேயர்",
                line2: "தருவார் அயலார்க்கும் மெய்.",
                tamilPorul:
                    "தன் உள்ளே ஒளித்து வைக்காமல் நீண்ட கருத்தூணை முழுமையாக வெளியே நீட்டி, மகரந்தத்தையும் தேனையும் பிற உயிர்களுக்குப் பகிர்ந்தளிக்கும் செம்பருத்திப் பூவைப் போல, நேயம் கொண்டோர் தம் மெய்யையே பிறர்க்கு உரியதாகத் தருவர்.",
                meaning:
                    "Rather than guarding its reproductive core inside a sealed cup, the Hibiscus thrusts its entire staminal pillar boldly outward to share golden pollen and nectar freely with bees, butterflies, and sunbirds. While the loveless hoard everything for themselves, those rich in love give even their very essence for the good of others."
            },
            {
                kuralNumber: 73,
                line1: "சூல்தண்டும் கேசரமும் ஒன்றாய்ப் பிணைந்தது",
                line2: "நல்லீரம் வாழும் பொருட்டு.",
                tamilPorul:
                    "செம்பருத்தியின் நடுவே பெண் உறுப்பான சூல்தண்டும் ஆண் உறுப்புகளான கேசரங்களும் பிரிவின்றி ஒன்றாகப் பிணைந்து ஒரே தூணாக எழுந்திருப்பது, இனப்பெருக்கப் பிணைப்பாகிய நல்லீரம் வாழ்வதன் பொருட்டே ஆகும்.",
                meaning:
                    "Through a specialized fused-column architecture refined across deep time, the Hibiscus weaves its central female style and surrounding male filaments into one inseparable living tube. The union of precious consciousness with a physical frame exists for one enduring purpose—to live and flourish in tender affection."
            },
            {
                kuralNumber: 74,
                line1: "செம்பருத்தி வண்ணத்துப் பூச்சிகளை ஈர்த்திடும்",
                line2: "அம்பரிவு கேண்மைசேர் பேறு.",
                tamilPorul:
                    "ஒளிரும் செம்பருத்தி மலர் தன் கவர்ச்சியான நிறத்தாலும் திறந்த தேன்குழலாலும் வண்ணத்துப்பூச்சிகளையும் மகரந்தச் சேர்க்கையாளர்களையும் இயல்பாக ஈர்த்திடும் அழகிய பரிவே, ஒப்பற்ற நட்பாகிய கேண்மையைச் சேர்க்கும் பெரும் பேறாகும்.",
                meaning:
                    "Radiating vivid scarlet wavelengths and displaying an unmistakable golden pollen beacon, the Hibiscus holds extraordinary power to draw butterflies, sunbirds, and native bees into recurring mutualistic partnership. Authentic love awakens warm attraction, and that fondness ripens into the priceless treasure of enduring friendship."
            },
            {
                kuralNumber: 75,
                line1: "கனிவுற்று நாள்தோறும் பூத்துலவும் செம்பூ",
                line2: "தனிமகிழ்வு பார்நல்கும் சீர்.",
                tamilPorul:
                    "அகத்தே கனிவான உயிர்ச்சாற்றோடு நிலைத்து நாள்தோறும் புதிய செம்பூக்களாகப் பூத்துலவும் செம்பருத்தியின் பொலிவே, இப்புவியில் வாழ்ந்து தனிமகிழ்வு எய்துவோர் பெறும் உயர்ந்த சீராகும்.",
                meaning:
                    "Nourished by steady inner vitality, the Hibiscus renews its bright crimson blooms morning after morning, transforming ordinary village courtyards into vibrant havens of life and color. The deepest joy attainable in earthly existence is the natural harvest of a life steadily anchored in love."
            },
            {
                kuralNumber: 76,
                line1: "நன்மைக்கே தண்ணிதழ் ஓதும் மடமையர்",
                line2: "புன்மைக்கும் மாற்றும் மருந்து.",
                tamilPorul:
                    "குளிர்ச்சியான செம்பருத்தி இதழ்கள் அமைதியான நன்மைக்கு மட்டுமே பயன்படும் எனக் கூறுவோர் அறிவற்ற மடமையர்; உடலின் கடும் வெப்பத்தையும் தீய புண் நோயையும் தணித்து மாற்றும் மருந்தாகவும் அதுவே விளங்கும்.",
                meaning:
                    "Rich in cooling mucilage and protective antioxidants, Hibiscus petals do more than grace peaceful health—they also soothe scorching inflammation, calm harsh fever, and heal damaged tissue. Only the unseeing claim love serves goodness alone; compassionate steadiness is equally the supreme remedy that disarms hostility and transforms evil."
            },
            {
                kuralNumber: 77,
                line1: "பசையற்ற பூமடலை வெய்யோன் எரிப்ப",
                line2: "நசையிலரைச் செப்பம் சுடும்.",
                tamilPorul:
                    "உள்ளே உயிர்ப்பசை வற்றிப்போன மென்மையான செம்பருத்திப் பூமடலைச் சுடும் கதிரவன் எளிதில் எரித்து வாட்டுவது போல, உள்ளத்தில் நேயப்பசையற்ற நசையிலரை உலகின் செம்மை நெறியே சுட்டு வருத்தும்.",
                meaning:
                    "Lacking woody armor or thorny shields, a Hibiscus petal stripped of its internal moisture shrivels swiftly under blazing midday sun, whereas a sap-filled bloom holds its radiance intact. Just as fierce sunlight scorches a sapless petal, universal moral law inevitably burns a life devoid of love."
            },
            {
                kuralNumber: 78,
                line1: "உளப்பாசம் நீங்கின் மனைவாழ்வு காய்ந்த",
                line2: "களர்க்கொம்பில் பூத்தெழுதல் நேர்.",
                tamilPorul:
                    "உயிர்ப்பசையுள்ள கிளையால் எளிதில் தழைக்கும் செம்பருத்திக்கு மாறாக, உள்ளத்தில் பாசம் நீங்கிவிட்டால் இல்லற மனைவாழ்வு செழிப்பது என்பது, வறண்ட களர்நிலத்தில் நட்ட காய்ந்த கொம்பில் பூத்தெழுவதற்கு நேராகும்.",
                meaning:
                    "While a fresh, sap-rich Hibiscus cutting roots readily and breaks into scarlet bloom, a bone-dry dead twig planted in barren saline ground can never put forth a single flower. Household life emptied of inner affection has no more chance of flourishing than a withered branch blooming in sterile earth."
            },
            {
                kuralNumber: 79,
                line1: "வெளியிதழ் கோலங்கள் ஆற்றுவதென் உள்ளே",
                line2: "அளிவிரும்பும் தேன்மறந்த கால்.",
                tamilPorul:
                    "வண்டுகளும் பட்டாம்பூச்சிகளும் விரும்பி நாடும் இனிய தேனும் வளமான கருவும் உள்ளே அமையாமல் மறந்துவிட்ட பொழுது, செம்பருத்தியின் புறத்தே விரியும் பெரிய செந்நிற இதழ்க் கோலங்கள் எதைத்தான் ஆற்றிவிட முடியும்?",
                meaning:
                    "Even the grandest, ruffled crimson petals fail their ecological purpose if the flower lacks the sweet inner nectar and fertile core that summon butterflies and bees to sustain continuity. Every outward ornament and physical advantage accomplishes nothing when the inner faculty of love is absent."
            },
            {
                kuralNumber: 80,
                line1: "காதலால் பூத்தலே ஆவிநலம் ஓய்ந்திடின்",
                line2: "தாதற்ற வெற்றலரின் கூடு.",
                tamilPorul:
                    "உள்ளார்ந்த காதலால் உயிர்ப்புடன் பூத்து வாழ்வதே மெய்யான ஆவிநலமாகும்; அந்த உயிரோட்டம் ஓய்ந்துவிட்டால், மாலையில் மகரந்தத் தாது உதிர்ந்து சுருங்கி விழும் செம்பருத்தியின் வெற்றலர்க் கூட்டைப் போல வெறும் உருவமாகவே எஞ்சும்.",
                meaning:
                    "Pulsing with sap, open radiance, and active pollen throughout its living day, the Hibiscus embodies vitality only while its inner current flows; once that current withdraws at dusk, nothing remains but a twisted, pollen-stripped papery husk. Life truly lives only along the path of love—without it, a frame is merely an empty shell."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 9: விருந்தோம்பல் — தும்பைப்பூ (Kurals 81–90)
    // ======================================================================
    {
        chapterNumber: 9,                       // Automatically loads images/9.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "விருந்தோம்பல் — தும்பைப்பூ",
        chapterTitle: "Hospitality – The Sacred Thumbai Blossom",
        flowerName: "The Sacred Thumbai Blossom (தும்பைப்பூ)",
        tamilSummary:
            "எட்டுத்திசையும் நோக்கி வட்டமாய் மலர்ந்து நறவீந்து, வண்டுகள் வெளியே நிற்க வெண்மடலை மூடாது திறந்து, நாள்தோறும் அன்றலர் நல்கி வளங்குன்றாது செழித்து, தூய வெண்மலர் ஒளியால் நலமகளைத் தங்கவைத்து, விதைக்காமலேயே வயல் வரப்புகளில் பம்பிப் பயிரைக் காத்து, அடுக்கடுக்காய்ப் பூத்து வருவோர்க்காகக் காத்திருந்து தேவர்க்கும் உகந்ததாகி, சிறுதுளி தேனாலும் தகுந்த உயிர்களால் பெருமாட்சி பெற்று, தேன்மறைத்து வாடும் அரும்பையும் மதுவொடுக்கும் புன்மையையும் விலக்கி, நுண்ணிதழ் தீண்ட வதங்கும் மென்மையால் கண்மாறா இன்முகத்தின் அருமையை உணர்த்தும் தும்பைப்பூவின் வாழ்வியல் — தடையற்ற வரவேற்பு, தன்னலமற்ற பகிர்வு மற்றும் நுட்பமான கனிவே விருந்தோம்பலின் முழுமை என்பதைக் குறள்கள் 81–90 வழியே நிறுவுகிறது.",
        summary:
            "Across ten verified floral and ecological designs of the Sacred Thumbai Blossom, Chapter 9 reveals hospitality as nature's supreme network of mutual survival. Domestic abundance exists to cherish those who arrive (81); hoarding nourishment alone while a guest waits outside corrupts even immortality's nectar (82); daily generosity keeps a household permanently immune to ruin (83); radiant, cheerful welcome invites prosperity to dwell within (84); sharing before consuming turns the surrounding field self-fertile and protected (85); honoring departing guests while eagerly awaiting incoming ones earns celestial esteem (86); even a tiny offering yields greatness scaled to the guest's worth (87); anxiously withholding what should be shared strips away both wealth and allies (88); refusing hospitality amid plenty is sheer folly (89); and because a guest's spirit is as fragile as a gossamer petal, even a fleeting chill in the host's eyes makes it wilt (90).",
        architecturalArc: [
            {
                range: "81–83",
                phase: "Open Table & Daily Flow",
                traits: "360° radiating nectar whorl • Open white lip vs. closed hoarding • Daily fresh node blooming"
            },
            {
                range: "84–86",
                phase: "Prosperity & Readiness",
                traits: "Luminous sacred white welcome • Self-sown companion pest control • Tiered whorls awaiting visitors"
            },
            {
                range: "87–89",
                phase: "Scale & Hoarding's Cost",
                traits: "Pinpoint drop feeding vast pollination • Unpollinated sealed bud • Lean-ridge giver vs. sap-rich hoarder"
            },
            {
                range: "90",
                phase: "Supreme Sensitivity",
                traits: "Tissue-thin white corolla drooping at a touch — honoring a guest's fragile dignity"
            }
        ],
        greenThinkingPrinciple:
            "No ecosystem thrives behind locked gates—keep your threshold open in every direction, welcome beneficial companions before guarding your harvest, and treat every visitor's dignity with the gentleness owed to a gossamer petal.",
        kurals: [
            {
                kuralNumber: 81,
                line1: "வட்டமாய்த் தும்பை மலர்ந்து நறவீதல்",
                line2: "கிட்டியோர் பேணும் கடன்.",
                tamilPorul:
                    "தன் தண்டைச் சுற்றி முழு வட்டமாய் எட்டுத்திசையும் நோக்கித் தும்பை மலர்ந்து தேனமுது ஈவது போல, இல்லம் அமைத்து வளம் காப்பதன் முழு நோக்கமும் தன்னை அணுகி வந்தோரை அன்போடு பேணி உபசரிக்கும் கடமையை ஆற்றுவதே ஆகும்.",
                meaning:
                    "Engineered as a 360-degree floral ring, the Thumbai opens outward in every direction with wide white landing petals solely to offer sweet nectar to passing bees and butterflies. Maintaining a home and gathering resources find their true purpose in welcoming and sustaining those who arrive at the door."
            },
            {
                kuralNumber: 82,
                line1: "அளிகள் வெளிநிற்க வெண்மடல் மூடி",
                line2: "ஒளித்துணல் வானமுதும் தீது.",
                tamilPorul:
                    "தேன் நாடி வந்த வண்டுகளும் பூச்சிகளும் வெளியே காத்திருக்க, தன் தூய வெண்மடலை மூடிக்கொண்டு உள்ளிருக்கும் உயிர்ச்சாற்றைத் தனியே ஒளித்து வைத்தல் தும்பையின் இயல்பு அன்று; வந்தோர் வெளியே நிற்கத் தனியே உண்பது சாவா வானமுதமாக இருந்தாலும் அது தகாத தீதாகும்.",
                meaning:
                    "Prized in traditional heritage for its pure, restorative essence, the Thumbai never seals its tubular nectar cup shut while pollinators hover outside. Consuming nourishment alone while a guest waits beyond the threshold is unworthy—even if the meal were the very elixir of immortality."
            },
            {
                kuralNumber: 83,
                line1: "அன்றலர் வந்தோர்க்கு நல்கும் நறுந்தும்பை",
                line2: "குன்றல் அறியாத சீர்.",
                tamilPorul:
                    "நாள்தோறும் புதிதாக மலரும் அன்றலர் பூக்களால் வரும் உயிர்களுக்கெல்லாம் தேன் நல்கும் நறுந்தும்பை வறட்சியிலும் வளங்குன்றாமல் செழிப்பது போல, நாடோறும் அணுகும் விருந்தினரை அன்போடு போற்றுவோர் வாழ்வு எப்போதும் வறுமையால் குன்றாத சீர்மை உடையதாகும்.",
                meaning:
                    "Opening fresh white blooms daily along successive stem nodes to feed arriving pollinators, the Thumbai ensures uninterrupted pollination and thrives effortlessly without ever slipping into barrenness. A household that tends arriving guests faithfully day after day will never sink into scarcity or ruin."
            },
            {
                kuralNumber: 84,
                line1: "மலரொளி காட்டிப் புதியோரைப் போற்றின்",
                line2: "நலமகள் தங்கிடும் வீடு.",
                tamilPorul:
                    "எளிமையும் தூய்மையும் நிறைந்த வெண்மலர் ஒளியைக் காட்டி வண்டுகளை வரவேற்கும் தும்பையைப் போல, மலர்ந்த பொலிவுடன் புதியோரை இன்முகத்தோடு போற்றி வரவேற்கும் இல்லமே திருமகளாகிய நலமகள் மகிழ்ந்து தங்கிடும் வீடாகும்.",
                meaning:
                    "Radiating clean, luminous white contrast against deep green leaves, the Thumbai invites friendly insects into thriving companion ecosystems and earns a cherished place in traditional worship. Prosperity dwells gladly inside the home where guests are greeted with genuine, radiant warmth."
            },
            {
                kuralNumber: 85,
                line1: "பம்பிய பூந்தும்பை போலப் பகிர்ந்துண்போன்",
                line2: "செம்பயிர்க்குத் தூவல் எவன்.",
                tamilPorul:
                    "உழவர் விதைக்காமலேயே வயல் வரப்புகளில் தானே செழித்துப் பம்பி வளர்ந்து, மகரந்தச் சேர்க்கையாளர்களை ஈர்த்தும் தீய பூச்சிகளைக் கட்டுப்படுத்தியும் பயிரைக் காக்கும் பூந்தும்பையைப் போல, வந்தோர்க்குப் பகிர்ந்தபின் எஞ்சியதை உண்போனின் வளமான செம்பயிர் நிலத்திற்குத் தனியே விதை தூவுதல் எதற்கு?",
                meaning:
                    "Sprouting unplanted along rural farm ridges, the self-sown Thumbai feeds pollinators first, deters destructive agricultural pests, and naturally multiplies surrounding field vitality. For one who partakes only of what remains after feeding guests, abundance regenerates on its own without anxious effort."
            },
            {
                kuralNumber: 86,
                line1: "போவோரை வாழ்த்தி அடுக்கிதழ்போல் காத்திருப்போர்",
                line2: "தேவர் உவக்கும் துணை.",
                tamilPorul:
                    "ஒரு வட்டத்துப் பூக்களில் தேன் அருந்திச் செல்லும் வண்டுகளை வழியனுப்பியபடி, மேலே அடுத்த அடுக்கில் புதிய இதழ்களை விரித்து வரும் வண்டுகளுக்காகக் காத்திருக்கும் தும்பையைப் போல, விடைபெறும் விருந்தினரை வாழ்த்தி அனுப்பி வரவிருப்போரை ஆர்வமுடன் எதிர்நோக்குவோர் வானத்துத் தேவர்களும் உவந்து ஏற்கும் இனிய துணையாவர்.",
                meaning:
                    "Stacking tiered whorls steadily up its stem, the Thumbai sees off satisfied pollinators from lower rings while opening upper buds in quiet readiness for the next arrivals—becoming a revered white blossom offered in sacred rituals. Honoring departing guests while eagerly awaiting incoming ones earns welcome companionship even among the celestials."
            },
            {
                kuralNumber: 87,
                line1: "சிறுதுளி பெய்யினும் ஈகையின் மாட்சி",
                line2: "உறுவோர் தகுதியின் கூறு.",
                tamilPorul:
                    "அளவில் சிறிய தும்பைப்பூ ஒரு நுண்ணிய துளி தேனை மட்டுமே பெய்து வழங்கினாலும், அதனை நாடி வரும் தேனீக்களும் பயிர்க்காப்புப் பூச்சிகளும் அதனைப் பெருமகசூலாக மாற்றுவது போல, விருந்தளிக்கும் ஈகையின் மாட்சிக்கு நிலையான அளவு இல்லை; அது வந்து சேரும் விருந்தினரின் தகுதிக்கு ஏற்பவே பெருகும் கூறாகும்.",
                meaning:
                    "Though each tiny Thumbai floret holds only a microscopic drop of nectar, that modest gift multiplies into honey, rich pollination, and natural crop defense depending on the beneficial insects it attracts. The true fruit of hospitality cannot be measured by a fixed scale—it rises strictly in proportion to the worth of the guest honored."
            },
            {
                kuralNumber: 88,
                line1: "தேக்கிய தேன்மறைத்து வாடும் அரும்பென",
                line2: "ஆக்கமும் நீங்கிப் புலம்பு.",
                tamilPorul:
                    "உள்ளே தேக்கிய தேனை வெளியே பகிராமல் மறைத்து வைத்துக்கொண்டு மகரந்தச் சேர்க்கையின்றி வாடி விழும் அரும்பைப் போல, விருந்தளிக்கும் அறவேள்வியில் ஈடுபடாமல் பொருளை மட்டும் பூட்டி வைப்போர், இறுதியில் தம் ஆக்கமும் சார்பும் நீங்கிப் புலம்புவர்.",
                meaning:
                    "Any flower bud that hoards its stored nectar inward instead of opening to pollinators withers unfertilized, forfeiting both seed continuity and ecological allies. Those who guard wealth anxiously while withholding hospitality ultimately find both their store and their support vanished, left only to lament."
            },
            {
                kuralNumber: 89,
                line1: "செழுமையுள் ஏழ்மை மதுவொடுக்கும் புன்மை",
                line2: "மழுமதியோர் மாட்டே நிலை.",
                tamilPorul:
                    "வறண்ட வரப்பிலும் தும்பை தாராளமாகப் பூக்கும்போது, உள்ளே செழுமையான உயிர்ச்சாறு நிரம்பியிருந்தும் மதுவை ஒடுக்கிப் பூக்க மறுக்கும் செடி வளத்துள் வறுமையுற்றது போல, செல்வம் இருந்தும் விருந்தோம்பலைத் தவிர்க்கும் புன்மை அறிவு மழுங்கியவரிடத்திலேயே நிலைத்திருக்கும்.",
                meaning:
                    "Flourishing generously even on lean ridges where sap-heavy, non-blooming weeds give nothing back to the habitat, the Thumbai exposes ecological stinginess for what it is. Poverty in the midst of plenty is the petty folly of neglecting hospitality—a blindness found solely among the unwise."
            },
            {
                kuralNumber: 90,
                line1: "நுண்ணிதழ் தீண்ட வதங்கிடும் தும்பைபோல்",
                line2: "கண்மாறக் கூம்பும் உளம்.",
                tamilPorul:
                    "வெண்பட்டு போன்ற மிக மெல்லிய தும்பையின் நுண்ணிதழைக் கைவிரல் லேசாகத் தீண்டிய கணத்திலேயே அது வாடி வதங்கிவிடுவது போல, வரவேற்கும் இல்லத்தாரின் கண்களில் தோன்றும் சிறிய மாற்றத்தாலேயே வந்த விருந்தினரின் உள்ளம் சுருங்கிக் கூம்பிவிடும்.",
                meaning:
                    "Crafted with translucent, tissue-thin white petals that droop the very instant rough hands brush them, the Thumbai mirrors the supreme fragility of human dignity. Just as its delicate petal wilts at the faintest harsh touch, a guest's heart folds shut the moment a host's gaze cools or alters."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 10: இனியவை கூறல் — மகிழம்பூ (Kurals 91–100)
    // MILESTONE: 100 KURALS COMPLETED!
    // ======================================================================
    {
        chapterNumber: 10,                      // Automatically loads images/10.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "இனியவை கூறல் — மகிழம்பூ",
        chapterTitle: "Uttering Pleasant Words – The Sacred Spanish Cherry Blossom",
        flowerName: "The Sacred Spanish Cherry Blossom (மகிழம்பூ)",
        tamilSummary:
            "வஞ்சமில் தண்ணளியோடு பூத்து, பொருட்கொடையினும் மேலான நறுமலர்ச்சியாய் விரிந்து, உள்ளுறைத் தீமணத்தால் கண்மலர வரவேற்று, எவ்வுயிர்க்கும் பாகுபாடின்றி நறைபரப்பி, கிளையில் தாழ்ந்து தொங்கி வாழ்வின் தனிப்பூணாகி, நிறைநலம் தேர்ந்து கறைமாய்க்கும் மருந்தாகி, தகைமை பிறழாது ஆக்கம் அளித்து, பூத்தபோதும் உலர்ந்தபோதும் மணம் மாறாமல் இருமை உவப்பு நல்கி, முள்ளின்றி யாவரையும் ஈர்த்து, பழுத்த செம்பழம் நிற்கத் துவர்ப்பிஞ்சை விலக்கும் மகிழம்பூவின் வாழ்வியல் — வஞ்சமற்ற பணிவும் உள்ளார்ந்த கனிவும் கொண்ட இனிய உரையே வாழ்வின் மெய்யான அணிகலன் மற்றும் அறவளம் என்பதைக் குறள்கள் 91–100 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified floral and fruiting designs of the Sacred Spanish Cherry Blossom, Chapter 10 reveals pleasant speech as the quiet, enduring power of inner refinement. Genuine sweetness flows without deceit from truth-perceiving hearts (91), outranks even lavish material charity when paired with a welcoming face (92), anchors virtue in warm eyes and heartfelt gentleness (93), shields those who speak kindly to all from sorrowful scarcity (94), stands alongside humility as life's only true ornament (95), dissolves harm while multiplying righteousness when guided by good intent (96), yields lasting benefit without ever departing from grace (97), carries unbroken fragrance across both this life and the beyond (98), renders harshness senseless once sweetness's power is witnessed (99), and exposes cruel speech as choosing bitter unripe pods when sweet ripe fruit hangs right within reach (100).",
        architecturalArc: [
            {
                range: "91–93",
                phase: "Source & Warmth",
                traits: "Thornless guileless star bloom • Modest bloom outshining lavish display • Inner-core perfume & welcoming grace"
            },
            {
                range: "94–96",
                phase: "Humility & Healing",
                traits: "Dawn carpet serving all beings • Downward-nodding garland jewel • Purifying oral & ecological medicine"
            },
            {
                range: "97–99",
                phase: "Continuity & Proof",
                traits: "Unwavering bud-to-fruit utility • Fragrance enduring even after drying • Spineless charm winning every heart"
            },
            {
                range: "100",
                phase: "The Choice of Speech",
                traits: "Sweet ripe orange-red Magizham fruit vs. astringent unripe green berry"
            }
        ],
        greenThinkingPrinciple:
            "Gentle strength outlives harsh force—bow your head in humility like the Magizham, leave a fragrance that endures long after the season passes, and never reach for bitter thorns when sweetness is already ripe in your hands.",
        kurals: [
            {
                kuralNumber: 91,
                line1: "வஞ்சமில் தண்ணளி பூத்த மகிழம்போல்",
                line2: "நெஞ்சுணர் சான்றோர் மொழி.",
                tamilPorul:
                    "முட்களோ கபடப் பொறிகளோ இன்றித் தூய குளிர்ந்த நறுமணத்தோடு பூக்கும் மகிழம்பூவைப் போல, வஞ்சனை சிறிதுமின்றி உள்ளத்தில் ஈரமும் தெளிவும் உணர்ந்த சான்றோரின் வாயிலிருந்து பிறப்பதே மெய்யான இனிய மொழியாகும்.",
                meaning:
                    "Engineered without thorns, stinging sap, or deceptive traps, the Magizham opens its tiny creamy star solely to offer pure, gentle fragrance from within. True pleasant speech flows without guile, steeped in genuine tenderness from those who perceive enduring truth in their heart."
            },
            {
                kuralNumber: 92,
                line1: "பலர்க்குக் கொடைபொழியும் சீரினும் மேலாம்",
                line2: "அலர்மகிழ் போன்ற உரை.",
                tamilPorul:
                    "பலருக்கும் பொருட்கொடை பொழிந்து வழங்கும் பெருஞ்சீரைக் காட்டிலும், மலர்ந்து பொலியும் மகிழம்பூவின் குளிர்ந்த நறுமணம் போல இன்முகத்தோடு பிறக்கும் மென்மையான உரையே மிக மேலானதாகும்.",
                meaning:
                    "Modest in size yet unmatched in grace, a single cluster of blooming Magizham delights every passerby effortlessly without the spectacle of heavy showy petals. Greeting others with a cheerful countenance and gentle speech surpasses even the merit of generous material giving."
            },
            {
                kuralNumber: 93,
                line1: "வெண்மகிழ் உள்ளுறைத் தீமணம்போல் கண்மலர்ந்து",
                line2: "தண்கிளவி நல்கலே சால்பு.",
                tamilPorul:
                    "வெண்நிற மகிழம்பூவின் உள்ளே உறைந்து வெளிப்படும் இனிய நறுமணத்தைப் போல, அன்போடு கண்கள் மலரப் பார்த்து உள்ளத்திலிருந்து பிறக்கும் குளிர்ந்த மென்கிளவியை வழங்குவதே மெய்யான அறச்சால்பாகும்.",
                meaning:
                    "Radiating delicate perfume straight from the sheltered heart of its pale, star-ringed corolla rather than from loud external colors, the flower proves that charm begins within. Looking warmly with welcoming eyes and offering soothing words directly from the heart is the living essence of virtue."
            },
            {
                kuralNumber: 94,
                line1: "எவ்வுயிர்க்கும் தேன்வகுளம் போல்களிப்பு சாற்றுவார்க்குக்",
                line2: "கவ்வைசேர் நல்கூர்வு அற்று.",
                tamilPorul:
                    "தேனீக்கள் முதல் வழிப்போக்கர் வரை எல்லா உயிர்களுக்கும் பாகுபாடின்றி நறுமணம் பரப்பும் தேன்வகுளமாகிய மகிழம்பூவைப் போல, யாவரிடத்தும் மகிழ்ச்சி தரும் மென்மொழி சாற்றுவோரைத் துயரம் சேர்க்கும் வறுமை ஒருபோதும் அணுகாது.",
                meaning:
                    "Carpeted evenly beneath its evergreen canopy every dawn so bees, birds, and passersby alike gather its blooms without distinction, the Magizham tree remains perpetually lush and cherished. Sorrow-bringing scarcity never touches those who offer uplifting, joy-giving speech to everyone they meet."
            },
            {
                kuralNumber: 95,
                line1: "தாழ்ந்து மணக்கும் மகிழ்போல் நறுமாற்றம்",
                line2: "வாழ்வுக்கு வேறில்லை பூண்.",
                tamilPorul:
                    "கிளையின் கீழே அடக்கத்தோடு தலைதாழ்ந்து தொங்கியபடி நறுமணம் வீசும் மகிழம்பூவைப் போல, உள்ளார்ந்த பணிவும் இனிய நறுமாற்றமும் மட்டுமே ஒருவரின் வாழ்விற்கு மெய்யான அணிகலன்; அவற்றைத் தவிர வேறு பூண் எதுவும் இல்லை.",
                meaning:
                    "Rather than jutting arrogantly skyward, Magizham blossoms nod humbly downward along slender twigs, earning a revered place in sacred garlands that outshine heavy gold jewelry. Humility paired with sweet speech forms a person's sole authentic ornament; all outward finery counts for nothing beside it."
            },
            {
                kuralNumber: 96,
                line1: "நிறைநலம் தேர்ந்து மகிழ்ப்பூப்போல் ஓதின்",
                line2: "கறைமாய்ந்து செப்பம் மிகும்.",
                tamilPorul:
                    "மாசு நீக்கித் தூய நறுமணமும் வாய்நல மருந்தும் தரும் மகிழம்பூவைப் போல, நிறைவான நன்மைகளைத் தேர்ந்தறிந்து மென்மையாக ஓதினால் தீய கறைகள் மாய்ந்து செம்மையான அறம் மேன்மேலும் மிகும்.",
                meaning:
                    "Celebrated across traditional healing for purifying air, soothing the mouth and throat, and sustaining beneficial pollinators, the flower transforms its immediate surroundings into clean harmony. Seeking what is truly wholesome and speaking with gentle clarity dissolves harm while steadily multiplying virtue."
            },
            {
                kuralNumber: 97,
                line1: "ஆக்கம் அளித்துத் தகைமை பிறழாத",
                line2: "வாக்கே வகுளம்போல் பேறு.",
                tamilPorul:
                    "நறுமணம், மருந்து, நிழல், பழம் எனப் பல ஆக்கங்களையும் அளித்துத் தன் மென்மையான தகைமையிலிருந்து ஒருபோதும் பிறழாத வகுள மலரைப் போல, பயன் விளைவித்து நற்பண்பு பிறழாத வாக்கே நலமும் நன்றியும் தரும் உயர்ந்த பேறாகும்.",
                meaning:
                    "Unwavering in its gentle character from velvety bud to open star to nourishing berry, the Vakulam delivers continuous utility without ever turning invasive or harsh. Speech that creates real value while never departing from gracious integrity generates both righteous delight and lasting good."
            },
            {
                kuralNumber: 98,
                line1: "குற்றமில் தீங்கூற்று பூத்தும் உலர்மகிழ்போல்",
                line2: "முற்றும் இருமை உவப்பு.",
                tamilPorul:
                    "கிளையில் பசுமையாகப் பூத்திருக்கும் போதும், உதிர்ந்து உலர்ந்து போன பின்னரும் தன் நறுமணம் சிறிதும் மாறாத மகிழம்பூவைப் போல, சிறுமையும் குற்றமும் அற்ற இனிய கூற்று இம்மை மறுமை ஆகிய இருமை நிலைகளிலும் முழுமையான உவப்பைத் தரும்.",
                meaning:
                    "Possessing one of botany's rarest traits, the Magizham blossom retains its sweet fragrance long after falling and drying completely—continuing to perfume homes months beyond its living bloom. Pleasant speech purged of pettiness and malice yields unbroken joy both in this life and in the life beyond."
            },
            {
                kuralNumber: 99,
                line1: "முள்ளின்றி மென்மகிழ் ஈர்த்தல் உணர்ந்தபின்",
                line2: "தெள்ளியோன் வெம்பகர்வு ஏன்.",
                tamilPorul:
                    "சிறு முள்கூட இன்றித் தன் மென்மையான நறுமணத்தாலேயே எல்லா உயிர்களையும் எளிதில் ஈர்த்து மகிழ்விக்கும் மகிழம்பூவின் ஆற்றலை உணர்ந்த பின்னும், தெளிந்த அறிவுடையவன் சுடும் கடுஞ்சொற்களைப் பகர்வது ஏன்?",
                meaning:
                    "Without a single spine, prickle, or bitter warning, the soft star-flower wins pollinators, birds, and human affection effortlessly through sheer sweetness alone. Once a discerning mind witnesses how effortlessly gentle words awaken joy, there is no reason left to ever utter scorching speech."
            },
            {
                kuralNumber: 100,
                line1: "அழகிய பேச்சுண்டு தீய நவிலல்",
                line2: "பழம்நிற்கப் பிஞ்சுணல் நேர்.",
                tamilPorul:
                    "இனிமை நிறைந்த அழகிய மென்பேச்சு அருகே எளிதில் இருக்கும்போது பிறரை வருத்தும் தீய கடுமைகளை நவில்வது, மகிழமரத்தில் இனிமையாகப் பழுத்த செம்பழம் நிற்கும்போது துவர்ப்பு மிக்க பச்சைப் பிஞ்சைப் பறித்து உண்பதற்கு நேராகும்.",
                meaning:
                    "While the unripe green berry of the Magizham tree is fiercely astringent and puckering with raw tannins, its fully ripened orange-red fruit is soft, sweet, and nourishing to birds and humans alike. Choosing harsh, wounding speech when pleasant words are right within reach is exactly like passing over sweet ripe fruit to bite into bitter unripe pods."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 11: செய்ந்நன்றியறிதல் — தென்னம்பூ (Kurals 101–110)
    // ======================================================================
    {
        chapterNumber: 11,                      // Automatically loads images/11.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "செய்ந்நன்றியறிதல் — தென்னம்பூ",
        chapterTitle: "Gratitude – The Coconut Blossom",
        flowerName: "The Coconut Blossom (தென்னம்பூ)",
        tamilSummary:
            "முன்பணி நாடாது தானே நற்கொடை ஈந்து, கடும் வேனிலிலும் தக்க பொழுதில் தேன் துளித்து, விலைகருதாமல் ஆயிரக்கணக்கான பூக்களில் மகரந்தம் தூவி, வேர்தீண்டும் சிறுதுளியை வான்குலையாய்ப் பெருக்கி, உவர்ப்புனலைத் தீஞ்சாற்று நீராவாய் மாற்றி, புயலில் காத்த பன்னாடைப் பிணைப்பைப் பேணி, பல பத்தாண்டுகள் திங்கள் தவறாமல் பூத்து, காரத்தை உடனே கழித்து ஈரத்தை உச்சிவரை காத்து, அரிந்த புண்ணிலும் தீமருந்தான சாற்றை ஊற்றி, மடல்சாய்ந்தாலும் வாழ்ந்து குருத்தழிந்தால் மீளாமல் மாயும் தென்னம்பூவின் வாழ்வியல் — செய்த நன்மையை ஒருபோதும் மறவாமல் பெருக்கிப் போற்றுவதும், தீமையை உடனே கழிப்பதுமே வாழ்வின் அழியாத அறக்கடன் என்பதைக் குறள்கள் 101–110 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified floral and physiological designs of the Coconut Blossom, Chapter 11 reveals gratitude as the living circulatory law that keeps ecosystems and civilizations alive. Unprompted generosity outweighs both earth and heaven (101); timely aid in scorching scarcity surpasses the whole globe (102); selfless giving without calculating profit runs deeper than the sea (103); discerning hearts magnify even a tiny drop of care into a towering mountain (104); the true worth of a favor is defined by the noble character of the recipient (105); one must never abandon spotless companions who stood firm in storms (106); noble gratitude endures across decades and generations without faltering (107); refined character discards bitterness immediately while preserving every trace of kindness (108); recalling a single past goodness dissolves even a sharp wound into healing sweetness (109); and just as a palm survives torn fronds yet dies irreversibly when its central crown is severed, betraying gratitude leaves no path back to wholeness (110).",
        architecturalArc: [
            {
                range: "101–103",
                phase: "Measureless Giving",
                traits: "Unassisted coastal bloom • Dry-season timely nectar • Thousands of freely shared pollen florets"
            },
            {
                range: "104–106",
                phase: "Magnification & Bond",
                traits: "Root drop turned sky-high cluster • Brackish water turned sweet neera • Woven fiber sheath bracing storms"
            },
            {
                range: "107–109",
                phase: "Memory & Forgiveness",
                traits: "Monthly blooming for 70+ years • Instant root salt-filtration • Sliced spathe yielding healing neera"
            },
            {
                range: "110",
                phase: "The Sacred Core",
                traits: "Storm-torn fronds regrow vs. severed apical crown — gratitude as life's irreplaceable heart"
            }
        ],
        greenThinkingPrinciple:
            "Gratitude is nature's highest multiplier—take plain care at the roots, filter out every trace of salt and bitterness immediately, return sweetness month after month without tallying debts, and guard the grateful core that keeps life regenerating.",
        kurals: [
            {
                kuralNumber: 101,
                line1: "முன்பணி நாடாது தெங்கீந்த நற்கொடைக்கு",
                line2: "மன்னுலகும் விண்ணுலகும் தாழ்வு.",
                tamilPorul:
                    "தனக்கு முன் எவ்விதப் பணியும் பராமரிப்பும் நாடாமல் தானே முளைத்துப் பூத்து நற்கொடை வழங்கும் தென்னை மரத்தின் ஈகைக்கு, இந்த நிலைத்த மண்ணுலகும் மேலுள்ள விண்ணுலகும் ஈடாகாமல் தாழ்ந்தே நிற்கும்.",
                meaning:
                    "Engineered through deep-time coastal resilience, a fallen coconut germinates unassisted and unfolds its golden inflorescence to shower pollinators and communities with nectar, pollen, and fruit without ever awaiting prior care. Kindness rendered without expecting or receiving any earlier favor outweighs both earth and heaven combined."
            },
            {
                kuralNumber: 102,
                line1: "வேனில் வறட்சியில் பாளை துளித்ததேன்",
                line2: "மாநிலத்தின் மேலாம் உயர்வு.",
                tamilPorul:
                    "மற்ற பூக்களெல்லாம் கருகி மறையும் கடும் கோடை வேனில் வறட்சியிலும் தவறாமல் விரியும் தென்னம்பாளை துளித்த சிறிதளவு தேனும் நீராவும் போல, உற்ற நெருக்கடிப் பொழுதில் செய்த சிறு நன்மையும் இந்தப் பரந்த மாநிலத்தைக் காட்டிலும் மேலான உயர்வாகும்.",
                meaning:
                    "Opening faithfully even through scorching dry-season heat when surrounding blossoms vanish, the coconut spadix offers timely droplets of nectar and refreshing sap to thirsty bees and living beings. Help extended in the exact hour of need, however small in measure, towers far above the entire world."
            },
            {
                kuralNumber: 103,
                line1: "விலைகருதாத் தென்னம்பூத் தூவிடும் தாது",
                line2: "அலையாழி ஆழத்தின் மேல்.",
                tamilPorul:
                    "கைம்மாறாக எவ்வித விலையும் கருதாமல் வண்டுகளுக்கும் காற்றிற்கும் ஆயிரக்கணக்கான பூக்களிலிருந்து மகரந்தத் தாதைத் தாராளமாகத் தூவிடும் தென்னம்பூவின் பெருந்தன்மை, அலைவீசும் ஆழ்கடலின் ஆழத்தையும் விட மேலானதாகும்.",
                meaning:
                    "Releasing clouds of golden pollen from thousands of tiny male florets across every radiating spike without measuring return or withholding a single grain, the coconut blossom sustains whole pollinator colonies effortlessly. When measured by its pure graciousness, generosity offered without weighing personal gain runs deeper than the ocean."
            },
            {
                kuralNumber: 104,
                line1: "சிறுதுளி வேர்தீண்டின் வான்குலை ஆக்கும்",
                line2: "உறுமலையாய்ப் போற்றும் மதி.",
                tamilPorul:
                    "வேரில் வார்க்கும் ஒரு சிறுதுளி நீரைக்கூட ஏற்றுக்கொண்டு வானளாவிய உச்சியில் பெரிய பூங்குலையாகவும் கனிகளாகவும் பெருக்கித் தரும் தென்னையைப் போல, பயன் உணரும் தெளிந்த மதி கொண்டோர் சிறிய நன்மையையும் உயர்ந்த மலையாகப் போற்றி ஏற்பர்.",
                meaning:
                    "Receiving even a modest trickle of plain water at its base, the palm magnifies that humble care upward into towering floral spikes and heavy fruit clusters crowned high in the sky. Those who truly grasp the value of goodness treasure even a speck of kindness as an immense mountain."
            },
            {
                kuralNumber: 105,
                line1: "உவர்ப்புனலும் தீஞ்சாறாய் மாறிடும் நீரா",
                line2: "உவந்தேற்றோர் மாண்பின் அளவு.",
                tamilPorul:
                    "கடற்கரை மண்ணின் உப்பு நிறைந்த உவர்ப்புனலை உறிஞ்சினாலும், தன் உயர்ந்த இயல்பால் அதனை இனிமை நிறைந்த தீஞ்சாறான நீராவாக மாற்றும் தென்னம்பாளையைப் போல, ஒரு நன்மையின் பெருமை அந்நன்மையை உவந்து ஏற்றவரின் அகமாண்பின் அளவாலேயே மதிக்கப்படும்.",
                meaning:
                    "Drawing brackish, mineral-heavy groundwater from coastal sands, the coconut blossom's refined internal architecture transforms plain salty moisture into crystal-sweet neera nectar and tender elixir. The true stature of a kindness is never fixed by the size of the gift—it is measured by the inner nobility of the heart that receives it."
            },
            {
                kuralNumber: 106,
                line1: "புயல்சூழப் பன்னாடை காத்திடும் பூப்போல்",
                line2: "அயர்தீர்த்த தூயோர் விடேல்.",
                tamilPorul:
                    "கடும் புயலும் காற்றும் சூழும்போது இளம் தென்னம்பாளையை இறுகப் பிணைந்து பாதுகாக்கும் இயற்கைப் பன்னாடையைப் போல, மாசற்ற தூய உள்ளத்தாரின் பிணைப்பையும் துயரத்தில் அயர்வு தீர்த்துத் தாங்கியோரின் துணையையும் ஒருபோதும் கைவிடாதே.",
                meaning:
                    "Wrapped tightly inside a woven natural fiber sheath and a rugged woody spathe that brace the emerging flower spikes against fierce tropical gales, the blossom never severs the protective grip that sheltered its tender emergence. Never forget the bond of the spotless, and never forsake those who stood as strength in your hour of distress."
            },
            {
                kuralNumber: 107,
                line1: "பல்லாண்டு திங்கள் தவறாது பூத்திடும்",
                line2: "அல்லல் களைந்தார் நினைவு.",
                tamilPorul:
                    "ஒருமுறை நட்டு நீரூற்றி வளர்த்த கைம்மாறாகப் பல பத்தாண்டுகள் ஒவ்வொரு திங்களும் தவறாமல் புதிய பாளை விரித்துப் பூக்கும் தென்னையைப் போல, தம் அல்லலைக் களைந்து காத்தவரின் நினைவைச் சான்றோர் பல தலைமுறை கடந்தும் போற்றிப் பேணுவர்.",
                meaning:
                    "Repaying minimal early care with an unbroken rhythm of one fresh inflorescence every single month for seventy to eighty years, the coconut palm honors its planter across successive human generations. Noble hearts carry the living remembrance of those who wiped away their affliction across lifetimes without fading."
            },
            {
                kuralNumber: 108,
                line1: "காரம் உடனே கழித்துக் கனிதரும்",
                line2: "ஈரம் அகலாமை சீர்.",
                tamilPorul:
                    "மண்ணிலிருந்து உறிஞ்சும் உப்புக் காரத்தையும் கசப்பையும் வேரடியிலேயே உடனடியாகக் கழித்துவிட்டு, தூய நீரின் ஈரத்தை மட்டும் உச்சிவரை காத்துக் கனி தரும் தென்னையைப் போல, பிறர் செய்த தீமையை அப்போதே விலக்கிவிட்டுச் செய்த நன்மையின் ஈரத்தை நெஞ்சிலிருந்து அகற்றாமல் காப்பதே உயர்ந்த சீராகும்.",
                meaning:
                    "Filtering out coastal salt and harsh impurities instantaneously at its roots while preserving only pure sweetness all the way to its blooming crown, the palm refuses to carry bitterness upward. Remembering a kindness faithfully while letting an injury drop on the very same day is the mark of refined character."
            },
            {
                kuralNumber: 109,
                line1: "அரிந்தபுண் தீமருந்தாய் ஊறும் மலர்போல்",
                line2: "புரிநலம் உன்ன அறும்.",
                tamilPorul:
                    "கூரிய கத்தியால் தன் பாளை நுனியை அரிந்து புண்படுத்திய போதும், கசப்பையோ நஞ்சையோ கக்காமல் இனிய தீமருந்தான நீராவை ஊற்றித் தரும் தென்னம்பூவைப் போல, பிறர் உயிர்க்கொலை ஒத்த கொடுமை செய்தாலும் அவர் முன்பு புரிந்த ஒரு நலத்தை நினைத்த அளவிலேயே அந்தத் துயரம் அற்றுப்போகும்.",
                meaning:
                    "Even when the tip of the unopened spathe is sliced repeatedly by a sharp blade, the coconut inflorescence answers not with venom or bitterness, but by welling up with restorative, sweet medicinal neera sap. Even a devastating wrong dissolves the moment one recalls a single past act of kindness from that hand."
            },
            {
                kuralNumber: 110,
                line1: "மடல்சாய்ந்தும் வாழும் குருத்தழிய மாயும்",
                line2: "கடன்சிதைப்பார் மீளா அழிவு.",
                tamilPorul:
                    "புறத்தே உள்ள ஓலை மடல்கள் புயலில் சாய்ந்து முறிந்தாலும் மீண்டும் தளிர்த்து வாழும் தென்னை, தன் மைய உயிர்க் குருத்து அழிந்தால் மீளாமல் மாய்ந்து போவது போல, பிற அறங்களைச் சிதைத்தோர்க்கு மீட்சி இருந்தாலும் செய்ந்நன்றிக் கடனைச் சிதைப்பார்க்கு மீளாத அழிவே நேரும்.",
                meaning:
                    "Resilient enough to survive storm-torn fronds and scarred trunks by sprouting fresh foliage year after year, the coconut palm possesses only one single apical heart—if that central crown is destroyed, the entire tree perishes with zero possibility of regrowth. While redemption remains possible for other failures, destroying the sacred bond of gratitude brings irreversible ruin."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 12: நடுவு நிலைமை — சூரியகாந்தி (Kurals 111–120)
    // ======================================================================
    {
        chapterNumber: 12,                      // Automatically loads images/12.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "நடுவு நிலைமை — சூரியகாந்தி",
        chapterTitle: "Impartiality – The Radiant Sunflower",
        flowerName: "The Radiant Sunflower (சூரியகாந்தி)",
        tamilSummary:
            "சுழல்கணக்கில் நூற்றுக்கணக்கான நுண்மலர்களை ஒப்பவே பூக்கவைத்து, சமமான பூம்பரப்பில் நெய்வித்துகளை வளர்த்துப் பின்னோர்க்குக் காப்பாகி, சமநிலை பிறழும் சாய்தண்டின் மிகைவளத்தை உடனே கழித்து, இதழுதிர்ந்த வேளையில் பதர்மணியால் மெய்யைக் காட்டி, ஏற்றமும் வீழ்வும் மாறிவரினும் அலர்வட்டமாய் மாற்றமில்லா உள்ளம் பூண்டு, அச்சு விலகின் உச்சிப்பூ சோர்வதால் அழிவை உணர்த்தி, பொன்வண்ணம் ஓய்ந்தும் பயன்சுமந்து கீழ்கவிழ்தலை மன்பதை வெற்றியாகப் போற்றச்செய்து, துலைநிகர் தட்டுப்பூவாய் எப்புறமும் சரியாமல் நிலைகொண்டு, அகம்திருந்திய தெளிவால் வெளிமடல் செம்மை காத்து, வண்டினம் ஊட்டியே சூல்கருவும் ஓம்பிப் பண்டமாற்றின் நெறி காட்டும் சூரியகாந்தியின் வாழ்வியல் — எவர் பக்கமும் சாயாத துல்லியமான சமநோக்கும் உள்ளொத்த நேர்மையுமே வாழ்வின் அழியாத அழகு என்பதைக் குறள்கள் 111–120 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified geometric and physiological designs of the Radiant Sunflower, Chapter 12 establishes impartiality not as passive neutrality, but as structural balance that keeps whole systems standing. Equity allocates fair space to every member without crowding (111), generates enduring wealth that shields future generations (112), rejects skewed gain the instant balance is threatened (113), reveals true character unmistakably through the harvest left behind (114), adorns life with unswerving inner poise through rise and fall alike (115), warns that deserting the central axis triggers collapse from within (116), proves that humble bowing under a heavy harvest is triumph rather than defeat (117), holds upright like a leveled weighing beam unbent toward any side (118), aligns straight outward speech with a clear, uncrooked core within (119), and makes commerce flourish by nourishing others' interests alongside one's own (120).",
        architecturalArc: [
            {
                range: "111–113",
                phase: "Mathematical Equity",
                traits: "137.5-degree Golden Angle spiral • Uniform oil-rich seed supply • Rejecting stalk-breaking skewed weight"
            },
            {
                range: "114–116",
                phase: "Proof & Inner Axis",
                traits: "Plump kernels vs. empty chaff • Mature eastward lock amid wind • Central vascular axis collapse"
            },
            {
                range: "117–119",
                phase: "Balance & Alignment",
                traits: "Seed-laden autumn bow revered • Counterbalanced living beam-scale • Straight outer rays from straight inner disc"
            },
            {
                range: "120",
                phase: "Fair Exchange",
                traits: "Gatekeeper-free nectar platform uniting pollinator nourishment with fertile seed-setting"
            }
        ],
        greenThinkingPrinciple:
            "Impartiality is nature's load-bearing geometry—distribute space and resources by fair measure, keep your inner axis aligned with your outer display, and build economies where feeding your partners is the exact mechanism that sustains your own harvest.",
        kurals: [
            {
                kuralNumber: 111,
                line1: "சுழல்கணக்கில் நுண்மலர்கள் ஒப்பவே பூத்தல்",
                line2: "பழுதற்ற நேர்மையின் மாண்பு.",
                tamilPorul:
                    "சூரியகாந்தியின் வட்டத்துள் நூற்றுக்கணக்கான நுண்மலர்கள் துல்லியமான சுழல்கணக்கின்படி ஒன்றையொன்று நெருக்காமலும் மறைக்காமலும் ஒப்பவே பூத்து நிற்பது போல, பகைவர், நண்பர், அயலார் என யாவரிடத்தும் பாகுபாடின்றிப் பழுதற்ற நேர்மையோடு ஒழுகுவதே தலையாய மாண்பாகும்.",
                meaning:
                    "Engineered along interlocking Fibonacci spirals separated by the Golden Angle (137.5 degrees), the sunflower arranges hundreds of tiny disc florets so no single bloom shades, crowds, or steals space from another. Unblemished impartiality—rendering fair measure to friend, foe, and stranger alike—stands as life's supreme nobility."
            },
            {
                kuralNumber: 112,
                line1: "முறைமையார் பூம்பரப்பில் நெய்வித்தாய் ஓங்கல்",
                line2: "குறையாது பின்னோர்க்குக் காப்பு.",
                tamilPorul:
                    "சூரியகாந்தியின் சமமான பூம்பரப்பில் உயிர்ச்சாறு சீராகப் பகிரப்படுவதால் நூற்றுக்கணக்கான நெய்வித்துகள் வளமாகத் திரண்டு ஓங்கி அடுத்த தலைமுறையைக் காப்பது போல, முறைமை வழுவாதவரின் வளம் எக்காலத்தும் குறையாது அவர்தம் பின்னோர்க்கும் நிலைத்த காப்பாகும்.",
                meaning:
                    "Because sap flows uniformly across every spiral ring of its level head, the sunflower matures hundreds of oil-rich, nutrient-dense seeds cleanly without waste to sustain future generations. Prosperity earned through steadfast fairness never decays—it endures as a lasting shield for one's descendants."
            },
            {
                kuralNumber: 113,
                line1: "சாய்தண்டில் மல்கும் மிகைவளம் தேன்சுரப்பின்",
                line2: "ஆய்ந்து பொழுதே கழி.",
                tamilPorul:
                    "சமநிலை பிறழ்ந்து ஒருபுறம் சாய்ந்த தண்டில் மிகையாகத் திரளும் வளம் தேன்சுரந்து இனிப்பதாகத் தோன்றினாலும் விரைவில் தண்டை முறித்து அழித்துவிடுவது போல, நேர்மை நெறி பிறழ்ந்து வரும் வளம் நன்மை தருவதாகத் தோன்றினாலும் அதனை ஆய்ந்து அப்பொழுதே கழித்துவிடுக.",
                meaning:
                    "On a tall sunflower stem, any lopsided surge of uneven growth upsets center-of-gravity balance and threatens to snap the stalk under its own weight, compelling the plant's design to reject skewed excess. Even if wealth gained by departing from equity appears sweet and profitable, discern its danger and cast it away that very hour."
            },
            {
                kuralNumber: 114,
                line1: "இதழுதிர்ந்த வேளையில் செவ்வியோர் புல்லார்",
                line2: "பதர்மணியால் தோன்றிடும் மெய்.",
                tamilPorul:
                    "சூரியகாந்தியின் ஒளிவீசும் மஞ்சள் இதழ்கள் உதிர்ந்துபோன வேளையில், அதன் வட்டத்தில் நிறைந்த வித்துமணிகள் உள்ளதா அல்லது வெற்றுப் பதர்களா என்பதே உண்மையைக் காட்டுவது போல, நேர்மையுடைய செவ்வியோரும் நேர்மையற்ற புல்லாரும் அவர் விட்டுச்செல்லும் எச்சத்தின் வழியே மெய்யாகத் தோன்றுவர்.",
                meaning:
                    "Once the bright outer ray petals drop away, the dried disc lays bare the unmistakable record of the plant's life—balanced nourishment yields rows of plump, fertile kernels, while skewed neglect leaves hollow chaff. Whether a person lived with impartiality or bias is revealed beyond doubt by the legacy they leave behind."
            },
            {
                kuralNumber: 115,
                line1: "ஏற்றமும் வீழ்வும் இயல்பே அலர்வட்டின்",
                line2: "மாற்றமில் உள்ளமே பூண்.",
                tamilPorul:
                    "கதிரொளி மிகும் பொழுதும் புயற்காற்று வீசும் பொழுதும் மாறிவரினும் மலர்ந்த சூரியகாந்தியின் அலர்வட்டம் கிழக்கு நோக்கி மாறாமல் நிலைத்திருப்பது போல, வாழ்வில் ஏற்றமும் வீழ்வும் இயல்பானவை; அவ்விரு நிலைகளிலும் மாற்றமில்லாத உள்ளமே சான்றோர்க்கு மெய்யான பூணாகும்.",
                meaning:
                    "While rising sun, shifting clouds, and fierce field winds sweep endlessly overhead, the mature blooming sunflower locks its face calmly eastward without swaying off its inner axis. Gain and loss are natural tides of existence—remaining unswerving at heart through both is the truest ornament of noble character."
            },
            {
                kuralNumber: 116,
                line1: "அச்சு விலகி மனம்பிழைப்பின் மாய்வதனை",
                line2: "உச்சிப்பூ சோர்வில் உணர்.",
                tamilPorul:
                    "தன் மைய அச்சிலிருந்து விலகித் தண்டு சிதையும் கணத்திலேயே சூரியகாந்தியின் உச்சிப்பூ உயிரோட்டம் அறுந்து சோர்ந்து மாய்வதைப் போல, நேர்மை என்னும் அச்சிலிருந்து விலகித் தன் மனம் பிழைசெய்யின் தான் அழிவது உறுதி என்பதை அப்போதே உணர்க.",
                meaning:
                    "The instant a sunflower's central vascular axis fractures or veers off alignment, sap delivery chokes inward and the radiant golden crown inevitably droops and perishes. Know with absolute certainty that ruin has already begun the moment the mind abandons the center of justice and commits wrong."
            },
            {
                kuralNumber: 117,
                line1: "பொன்வண்ணம் ஓய்ந்தும் பயன்சுமந்து கீழ்கவிழ்தல்",
                line2: "மன்பதை தோல்வியெனல் இல்.",
                tamilPorul:
                    "முதிர்ந்த சூரியகாந்தியின் பொன்வண்ண இதழ்கள் ஓய்ந்து உதிர்ந்தாலும், உள்ளே நிறைந்த வித்துப் பயனைச் சுமந்தபடி அது கீழே கவிழ்ந்து தாழ்வதை உலகம் வீழ்ச்சியாகக் கருதாமல் அறுவடையின் வெற்றியாகப் போற்றுவது போல, நேர்மையிலும் நன்மையிலும் நிலைத்தவரின் எளிய தாழ்வை மன்பதை ஒருபோதும் தோல்வியெனக் கருதாது.",
                meaning:
                    "When autumn strips away its gleaming gold petals and the browned head bows low beneath the heavy weight of ripened seeds, neither farmers nor birds mistake that lowering for collapse—they revere it as the peak of harvest. The world never counts as ruin the humble material decline of one who stands steadfastly in equity and goodness."
            },
            {
                kuralNumber: 118,
                line1: "துலைநிகர் தட்டுப்பூ பக்கம் சரியா",
                line2: "நிலைகொள்ளல் மேலோர் அழகு.",
                tamilPorul:
                    "எடைபார்த்துச் சமன் காட்டும் துலையாகிய தராசுக்கு நிகராக, அகன்ற தட்டுப்பூவை வலமோ இடமோ எந்தப் பக்கமும் சரியாமல் நேராக நிறுத்தித் தாங்கும் சூரியகாந்தியைப் போல, எவர் பக்கமும் சாயாமல் நேர்நிலை கொள்ளுதலே மேலோரின் மெய்யான அழகாகும்.",
                meaning:
                    "Balancing hundreds of symmetrical outer petals and heavy central seeds evenly atop an upright stalk without leaning left or right, the sunflower disc functions as nature's living weighing beam. Remaining completely uninclined toward any side—just like a true, leveled balance—is the crowning grace of the noble."
            },
            {
                kuralNumber: 119,
                line1: "வெளிமடல் வாய்மொழி கோணாமை செம்மை",
                line2: "தெளிவாய் அகம்திருந்தும் கால்.",
                tamilPorul:
                    "உள்ளே உள்ள நூற்றுக்கணக்கான நுண்மலர்கள் நேர்த்தியாக அமைந்திருப்பதாலேயே சூரியகாந்தியின் வெளிமடல் சுழற்சியும் கோணாமல் பொலிவது போல, உள்ளகம் தெளிவோடு திருந்தி நேராக அமைந்திருக்கும் பொழுதே வாய்மொழி கோணாமல் பேசுவது மெய்யான செம்மையாகும்.",
                meaning:
                    "The sunflower's crisp, outward ring of golden petals owes its flawless radial symmetry entirely to the hidden, straight geometric matrix of fertile disc florets arranged beneath it. Speech free from distortion qualifies as true uprightness only when the inner heart itself is steadfastly clear and free from hidden crookedness."
            },
            {
                kuralNumber: 120,
                line1: "வண்டினம் ஊட்டியே சூல்கருவும் ஓம்புதல்",
                line2: "பண்டமாற்று வாழ்ந்திடும் ஆறு.",
                tamilPorul:
                    "முட்களோ தடையோ இன்றி அகன்ற திறந்த மேடையில் வண்டினங்களுக்குத் தேனும் மகரந்தமும் தாராளமாக ஊட்டியே தன் சூல்கருவையும் வளமாக ஓம்பி நிறைவு காணும் சூரியகாந்தியைப் போல, பிறர் நலனையும் தம் நலன் போல் காத்துப் பகிர்வதே பண்டமாற்றுத் தொழில் செழித்து வாழ்ந்திடும் மெய்யான ஆறாகும்.",
                meaning:
                    "Spreading a broad, thornless, gatekeeper-free nectar platform that feeds honeybees, bumblebees, and wild pollinators generously while securing its own fertile cross-pollination, the sunflower thrives on mutual fairness. Commerce truly prospers only when one guards others' goods and interests with the exact same care devoted to one's own."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 13: அடக்கமுடைமை — பூவரசம்பூ (Kurals 121–130)
    // ======================================================================
    {
        chapterNumber: 13,                      // Automatically loads images/13.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "அடக்கமுடைமை — பூவரசம்பூ",
        chapterTitle: "The Possession of Self-Control – The Portia Tree Blossom",
        flowerName: "The Portia Tree Blossom (பூவரசம்பூ)",
        tamilSummary:
            "அளவறிந்து மாலையில் கூம்பி விண்ணுலகம் காட்டி, உறுதியான பூங்காய்க்குள் விதைபோல் தன்வரம்பைப் பேணி, காலமறிந்து இளமஞ்சளிலிருந்து இளஞ்சிவப்பாய் நிறம்மாறித் திறந்தெளிந்து, கடற்காற்றில் சாயாது வெற்பினும் மேலாய் நிலைத்து, அரசன் எனப் பெயர்கொண்டும் தாழ்ந்திலங்கி வாழ்வின் வளமாகி, அந்திவர ஐந்திதழும் உள்குவித்து ஏழ்பிறப்புக்கும் நந்தாத காப்பளித்து, உள்புதைந்த தூண்போல் வாக்கோம்பலின் அருமையை உணர்த்தி, தூயவிதழில் ஓர்கறைபோல் வெம்மொழித்துளியை விலக்கி, கனல்வெந்த மடல் மாறினும் வஞ்சொல் தழும்பு தீராததைக் காட்டி, தன்னுள் செந்தணலை மறைத்துச் சினங்கடிந்து நன்னெறியையே நாடி வரச்செய்யும் பூவரசம்பூவின் வாழ்வியல் — உள்ளொடுக்கம், பணிவு, நாக்காவல் மற்றும் சினமடக்கமே வாழ்வின் அழியாத மாட்சி என்பதைக் குறள்கள் 121–130 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified structural and rhythmic designs of the Portia Tree Blossom, Chapter 13 proves that self-control is not weakness, but concentrated strength. Disciplined composure elevates life to celestial heights while arrogance plunges into darkness (121); guarding one's boundaries is the highest treasure a soul can hold (122); knowing when to pause and shift brings quiet eminence recognized by the wise (123); unswerving steadiness amid storms towers taller than a mountain (124); humility adds a second wealth to those already blessed with abundance (125); drawing the five senses inward secures an unfailing shield across generations (126); tucking speech safely within restraint prevents deep grief from careless slips (127); even one drop of harsh speech mars every accumulated goodness (128); heat-burns heal swiftly while scars carved by bitter words endure forever (129); and containing inner fire beneath calm wisdom draws virtue itself eagerly to one's threshold (130).",
        architecturalArc: [
            {
                range: "121–123",
                phase: "Rhythm & Boundary",
                traits: "Dusk-folding diurnal clock • Sealed woody seed capsule • Yellow-to-purple pollinator closure signal"
            },
            {
                range: "124–126",
                phase: "Stature & Inwardness",
                traits: "Salt-wind coastal composure • Humble thornless \"King of Flowers\" • Five cupped petals folding inward at dusk"
            },
            {
                range: "127–129",
                phase: "Guard of Speech",
                traits: "Short recessed staminal column • Single dark blemish on pale yellow • Sun-scorched petal renewal vs. lasting scar"
            },
            {
                range: "130",
                phase: "Mastery of Fire",
                traits: "Intense crimson core quietly contained within a cool pale-yellow bell"
            }
        ],
        greenThinkingPrinciple:
            "True power needs no noise or display—know your season, hold your fire quietly within a cool exterior, seal your vital core before night falls, and let disciplined restraint turn resilience into lasting grace.",
        kurals: [
            {
                kuralNumber: 121,
                line1: "கூம்புமலர் நெஞ்சொடுக்கம் விண்ணுலகம் சேர்த்திடும்",
                line2: "வீம்புமனம் கங்குல் புகும்.",
                tamilPorul:
                    "மாலைப் பொழுதில் அளவறிந்து தன் இதழ்களைக் குவித்துக் கூம்பும் பூவரசமலர் போல நெஞ்சை ஒடுக்கி வாழும் பண்பு ஒருவரை விண்ணுலகத் தேவரிடையே சேர்த்திடும்; கட்டுப்பாடின்றித் திரியும் வீம்புமனம் மீளாப் பேரிருளாகிய கங்குலில் புகுந்து அழியும்.",
                meaning:
                    "Governed by a disciplined single-day clock, the Portia Blossom opens calmly at dawn and folds its petals neatly shut before nightfall so its vital core is never wasted in darkness. Composed self-restraint elevates a life to celestial stature, whereas willful, unbridled impulse plunges straight into pitch-black abyss."
            },
            {
                kuralNumber: 122,
                line1: "பூங்காயில் வித்தெனவே தன்வரம்பைப் பேணுக",
                line2: "ஓங்குநிதி ஆவிக்கு இன்று.",
                tamilPorul:
                    "மலர்ந்து முடிந்த பின் உறுதியான பூவரசின் காய்க்குள் விதைகள் சிதறாமல் இறுகப் பொதிந்து காக்கப்படுவது போல, ஒருவன் தன் எல்லை வரம்பை அரிய செல்வமாகக் கருதிப் பேணுக; உயிர்க்கு அதனினும் ஓங்கி நிற்கும் நிதி உலகில் வேறொன்றும் இல்லை.",
                meaning:
                    "Once pollinated, the Portia flower drops its petals cleanly and seals its persistent calyx into a tough, tightly closed woody capsule that guards its seeds patiently rather than bursting impulsively. Guard self-restraint as your foremost treasury—no greater wealth exists for a living soul."
            },
            {
                kuralNumber: 123,
                line1: "நிறம்மாறும் பூவரசின் பாங்குணர்ந்து கற்றோர்",
                line2: "திறந்தெளிந்து நிற்பின் உயர்வு.",
                tamilPorul:
                    "காலையில் இளமஞ்சளாக மலர்ந்து, தேன் வழங்கும் நேரம் முடிந்ததும் மாலையில் இளஞ்சிவப்பாக நிறம்மாறித் தெளிவாக உணர்த்தும் பூவரசின் பாங்குணர்ந்து ஒழுகுவது போல, அறிய வேண்டிய திறத்தைத் தெளிந்து அறவழியில் ஒடுங்கி நிற்பவர்க்கு உலகம் மதிக்கும் உயர்வு தானே வந்து சேரும்.",
                meaning:
                    "Shifting calmly from pale sulfur-yellow at morning to rose-purple by afternoon once its nectar window closes, the Portia Blossom communicates exact boundaries to pollinators without confusion or overextension. Knowing what wisdom requires and holding steady in disciplined restraint earns unmistakable eminence recognized by the wise."
            },
            {
                kuralNumber: 124,
                line1: "கடற்காற்றில் சாயாது பூக்கும் மலர்போல்",
                line2: "தடம்மாறான் வெற்பினும் மேல்.",
                tamilPorul:
                    "கடற்கரையின் கடும் உப்புக்காற்றிலும் சுடும் வெயிலிலும் முறிந்து சாயாது தன் அமைப்பில் உறுதியாகப் பூத்து நிற்கும் பூவரசமலரைப் போல, தன் நெறித்தடத்திலிருந்து சிறிதும் மாறாது அமைதி காப்பவனின் தோற்றம் வானளாவிய வெற்பினும் மேலானதாகும்.",
                meaning:
                    "Rooted along Tamil Nadu's wind-lashed coastal belts and sun-baked roadsides, the Portia Blossom's sturdy leathery cup and woody stalk hold their composure through fierce salt gales without snapping or losing cadence. The stature of one who stands unswerving in their station with quiet self-mastery towers far above a mountain peak."
            },
            {
                kuralNumber: 125,
                line1: "அரசுமலர் தாழ்ந்திலங்கல் யார்க்கும் நலமே",
                line2: "வரமுடையார் வாழ்வின் வளம்.",
                tamilPorul:
                    "பூக்களுக்கு அரசன் என்னும் பொருள்படப் 'பூவரசு' எனப் பெயர் தாங்கியும் முட்களின்றிக் கிளையில் தாழ்ந்து பணிவுடன் இலங்கும் மலரைப் போல, அடக்கமும் பணிவும் எல்லோர்க்கும் நலமே; அதிலும் செல்வ வரமுடையார்க்கு அது வாழ்வின் மேல் மேலும் சேரும் பெருவளமாகும்.",
                meaning:
                    "Named Poovarasu—\"King of Flowers\"—and endowed with year-round blooms, medicinal value, and dense shade, the flower still wears soft thornless petals and nods humbly downward rather than thrusting arrogantly skyward. Humility adorns every human being, and for those already blessed with abundance, it crowns their wealth with a second, richer grace."
            },
            {
                kuralNumber: 126,
                line1: "அந்திவர ஐந்திதழ்போல் ஐம்புலனும் உள்குவிக்கின்",
                line2: "நந்தாத ஏழ்பிறப்பும் காப்பு.",
                tamilPorul:
                    "அந்திப் பொழுது வந்தவுடன் தன் ஐந்து இதழ்களையும் ஒன்றாக உள்ளே குவித்துத் தன் கருவைப் பாதுகாக்கும் பூவரசம்பூவைப் போல, ஒருவன் தன் ஐம்புலன்களையும் உள்ளே ஒடுக்கி ஆள வல்லானாயின், அது தலைமுறைகள் கடந்தும் குன்றாத நந்தாத காப்பாக விளங்கும்.",
                meaning:
                    "Overlapping in a sheltering spiral bell, the Portia Blossom's five crinkled petals curl inward together as dusk arrives, sealing the delicate reproductive core from nocturnal harm to secure unbroken generational seed continuity. Drawing the five senses inward under steady mastery in one lifetime builds an unfailing shield across seven generations."
            },
            {
                kuralNumber: 127,
                line1: "உள்புதைந்த தூண்போல் பிறவிடினும் வாக்கோம்பல்",
                line2: "தள்ளின் பிழைமொழியால் நோய்.",
                tamilPorul:
                    "தன் இனத்துச் செம்பருத்தி போல மகரந்தத் தூணை வெளியே நீட்டாமல், இதழ்க் கிண்ணத்தின் உள்ளேயே அடக்கமாகப் புதைத்து வைத்திருக்கும் பூவரசம்பூவின் தூணைப் போல, மற்ற எவற்றைக் காக்கத் தவறினாலும் ஒருவன் தன் வாக்கை ஓம்ப வேண்டும்; அதனைத் தள்ளிவிட்டால் பிழைமொழியால் தீரா நோய் போன்ற துயரம் வந்து சேரும்.",
                meaning:
                    "Unlike its close botanical cousin the Hibiscus, whose staminal column thrusts far beyond its rim, the Portia Blossom keeps its short golden column strictly tucked inside the protective yellow bell. Whatever else one fails to guard, guard speech carefully—neglecting it invites deep, lasting anguish from a single slip of the tongue."
            },
            {
                kuralNumber: 128,
                line1: "தூயவிதழ் ஓர்கறை மாய்ப்பதுபோல் வெம்மொழி",
                line2: "தீயதுளி நற்செயலும் பாழ்.",
                tamilPorul:
                    "மென்மையான தூய இளமஞ்சள் பூவரசிதழின் அழகு முழுவதையும் அதன்மேல் படும் ஒரேயொரு கருங்கறை மாய்த்துச் சிதைப்பது போல, பிறர்க்குத் துன்பம் தரும் வெம்மொழியின் ஒரு தீயதுளியே இதுவரை செய்த எல்லா நற்செயல்களையும் பாழாக்கிவிடும்.",
                meaning:
                    "Across the pristine, calm cream-yellow expanse of a Portia petal, even a single dark blemish or rough tear instantly mars the serenity of the entire floral bell. Even one solitary drop of harsh, wounding speech spoils the worth of every accumulated good deed."
            },
            {
                kuralNumber: 129,
                line1: "கனல்வெந்த பூமடல் மாறிடும் தீரா",
                line2: "மனங்கீறும் வஞ்சொல் தழும்பு.",
                tamilPorul:
                    "சுடும் கதிரவனின் கனல்வெப்பத்தால் வாடி வெந்த பூவரசின் பூமடல் உதிர்ந்து கிளையில் புதிய மலராய் எளிதில் மாறி ஆறிடும்; ஆனால் பிறர் மனத்தைக் கீறிப் புண்படுத்திய கடுமையான வஞ்சொல்லின் தழும்பு எக்காலத்தும் தீராது நிலைத்திருக்கும்.",
                meaning:
                    "Even when blazing coastal heat scorches the outer crinkled rim of a Portia petal, the blossom sheds cleanly and the living twig heals swiftly into fresh bloom by the next dawn. A wound seared by fire heals from within, whereas the deep scar carved into a heart by cruel words never fades."
            },
            {
                kuralNumber: 130,
                line1: "தன்னுள் தணல்மறைக்கும் பூப்போல் சினங்கடிந்தோன்",
                line2: "நன்னெறியும் நாடி வரும்.",
                tamilPorul:
                    "தன் இதழ்க் கிண்ணத்தின் அடிப்பாகத்தில் எரியும் செந்தணல் போன்ற ஆழ்ந்த செந்நிறக் கருவை வெளியே கக்காமல் குளிர்ந்த இளமஞ்சள் இதழ்க்குள் அடக்கி மறைக்கும் பூவரசம்பூவைப் போல, கற்றறிந்து சினத்தைக் கடிந்து ஒடுங்கும் சான்றோனை நன்னெறியாகிய அறமே தானே நாடித் தேடி வரும்.",
                meaning:
                    "Holding a fierce five-pointed crimson eye burning deep at its center while presenting an utterly cool, serene pale-yellow cup outward, the Portia Blossom contains inner fire without ever scorching its visitors, drawing pollinators peacefully into its heart. Righteous virtue itself eagerly seeks out the path of one who masters wisdom, subdues anger, and dwells in calm restraint."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 14: ஒழுக்கமுடைமை — அந்திமந்தாரை (Kurals 131–140)
    // ======================================================================
    {
        chapterNumber: 14,                      // Automatically loads images/14.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "ஒழுக்கமுடைமை — அந்திமந்தாரை",
        chapterTitle: "The Possession of Decorum (Right Conduct) – The Four O'Clock Flower",
        flowerName: "The Four O'Clock Flower (அந்திமந்தாரை)",
        tamilSummary:
            "அந்திப் பொழுதில் தப்பாமல் மலர்ந்து பெருமை பயத்து, ஐந்து பச்சைப் புல்லிகளால் தன்னைப் புரந்து காத்து, மஞ்சளும் செவ்வூதாவும் கலங்காத தூய இதழ்மரபால் மேற்குலமாகி, மேலிலை உதிர்ந்தாலும் கிழங்கு வேரால் மீண்டும் தளிர்த்து, பகல் வெம்மையில் முரண்படாமல் கூம்பித் தீது தவிர்த்து, நன்னடையால் புகழ்பூண்டு, ஒவ்வொரு மலரும் கருமணி விதையாகித் தலைமுறைதோறும் நலம்பூத்து, நறுங்குழலில் எப்போதும் தேன்மணம் வீசி, மாலைக் குளிரோடும் விடியலோடும் ஞாலத்து ஒத்திசைந்து வாழும் அந்திமந்தாரையின் வாழ்வியல் — உயிரினும் மேலான சீலம், காலம் தவறா ஒழுங்கு மற்றும் உலகத்தோடு ஒத்திசையும் நன்னடையே வாழ்வின் மெய்யான அறிவும் பெருமையும் என்பதைக் குறள்கள் 131–140 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified circadian, structural, and genetic designs of the Four O'Clock Flower, Chapter 14 establishes good conduct not as rigid conformity, but as living alignment with natural order. Steadfast discipline yields eminence worth guarding even above life itself (131) and stands as one's surest support after weighing every virtue (132); clean inner integrity defines true nobility whereas straying degrades it (133); lost learning can always regrow like seasonal leaves, yet destroying one's root conduct ruins everything (134); just as envy strips away vitality, lack of conduct bars one from true stature (135); sensing midday harm keeps the steadfast from ever swerving off course (136); orderly conduct crowns life with renown while unruly straying leaves an unbearable stain (137); right conduct acts as the hardy black seed of all future welfare while crookedness breeds constant distress (138); deep refinement makes mean speech impossible even by accident (139); and all book-learning stands hollow if one fails to harmonize with the noble rhythm of the world (140).",
        architecturalArc: [
            {
                range: "131–133",
                phase: "Circadian Order & Lineage",
                traits: "Exact 4 PM twilight clock • Five-pointed green involucre shield • Crisp unmuddied bicolor genetics"
            },
            {
                range: "134–136",
                phase: "Root Core & Vigilance",
                traits: "Perennial tuberous root renewal • Non-competitive twilight grace • Daytime folding against scorching heat"
            },
            {
                range: "137–139",
                phase: "Renown, Seed & Purity",
                traits: "\"Marvel\" honor vs. withered straying • Single ribbed black seed • Pure sweet nectar-tube fragrance"
            },
            {
                range: "140",
                phase: "World Synchrony",
                traits: "Effortless evening-to-dawn alignment with planetary light and nocturnal pollinators"
            }
        ],
        greenThinkingPrinciple:
            "Decorum is nature's operating clock—keep your appointed season, guard your deep roots more closely than outward leaves, stay unmuddied in character, and align your daily rhythm harmoniously with the living world around you.",
        kurals: [
            {
                kuralNumber: 131,
                line1: "அந்திமலர் சீலம் பெருமை பயத்தலால்",
                line2: "முந்தியே ஆவியினும் பேண்.",
                tamilPorul:
                    "மாலைப் பொழுதில் தப்பாமல் மலரும் அந்திமந்தாரை மலரின் சீரிய ஒழுங்கு அதற்கு உலகம் வியக்கும் பெருமையைப் பயப்பது போல, மாறாத நற்சீலமே வாழ்விற்கு உயர்ந்த பெருமையைத் தருதலால் அதனைத் தம் உயிராகிய ஆவியைக் காட்டிலும் முந்தியே போற்றிப் பேணுக.",
                meaning:
                    "Governed by an unerring circadian clock, the Four O'Clock Flower opens faithfully in the cool of late afternoon every single day—earning its botanical title as nature's \"Marvel\" purely through steadfast regularity. Because right conduct yields true eminence, cherish and guard it foremost, even above life itself."
            },
            {
                kuralNumber: 132,
                line1: "புல்லி புரக்கும் மலர்நெறி போற்றுக",
                line2: "எல்லாம் அளந்தாலும் சார்பு.",
                tamilPorul:
                    "ஐந்து கூரிய பச்சைப் புல்லி மடல்கள் தம் உள்ளிருக்கும் மென்மையான மலர்க்குழலை அக்கறையோடு சுற்றிப் புரந்து காப்பது போல, நன்மலர் நெறியாகிய ஒழுக்கத்தை விழிப்புடன் போற்றுக; அறங்கள் எல்லாவற்றையும் நுட்பமாக அளந்து ஆராய்ந்தாலும் அது ஒன்றே நிலைத்த சார்பாகும்.",
                meaning:
                    "Cradled tightly inside a five-pointed green involucre cup that shields the delicate elongated floral tube from midday glare until dusk, the blossom thrives through attentive self-guarding. Guard right conduct with unceasing vigilance—even after weighing every path of virtue, conduct alone proves your unfailing support."
            },
            {
                kuralNumber: 133,
                line1: "தூய இதழ்மரபு போல்நடை மேற்குலம்",
                line2: "சாயின் கடையாம் இனம்.",
                tamilPorul:
                    "மஞ்சளும் செவ்வூதாவும் கலங்கி மங்காமல் தெளிவான கோடாகத் தம் மரபு வண்ணத்தைத் தூய்மையாகக் காட்டும் அந்திமந்தாரை இதழ்களைப் போல, செம்மையான நன்னடையே மெய்யான மேற்குலமாகும்; அதிலிருந்து சாய்ந்து விலகின் அதுவே கடையான இனமாகிவிடும்.",
                meaning:
                    "Celebrated in botanical genetics for preserving crisp, unmuddied bicolor patterns—where lemon-yellow and vibrant magenta meet along clean hereditary lines without dissolving into disorder—the flower embodies purity of lineage. Steadfast right conduct itself constitutes noble birth; falling away from it reduces life to an ignoble state."
            },
            {
                kuralNumber: 134,
                line1: "இலைகள் தளிர்த்தல்போல் மீளும் பனுவல்",
                line2: "நிலைநெறி வீழின் அறும்.",
                tamilPorul:
                    "வறட்சியில் மேலுள்ள இலைகளும் கிளைகளும் உதிர்ந்து மறைந்தாலும் மண்ணடியில் உள்ள உறுதிமிக்க கிழங்கு வேரால் அந்திமந்தாரை மீண்டும் தளிர்ப்பது போல, மறந்துபோன பனுவலாகிய நூற்கல்வியை மீண்டும் கற்று மீட்டுக்கொள்ளலாம்; ஆனால் வேர்போன்ற நிலைநெறி வீழ்ந்து சிதைந்தால் வாழ்வே அற்றுப்போகும்.",
                meaning:
                    "Even when seasonal drought or frost strips away its upper stems and foliage, the Four O'Clock regrows vigorously from its deep perennial tuberous root; yet if that buried foundation rots, the plant vanishes completely. Forgotten learning and scripture can always be re-acquired, but once foundational conduct collapses, true stature is severed beyond repair."
            },
            {
                kuralNumber: 135,
                line1: "பொறாமை வளமிலா வாடுமலர் அன்ன",
                line2: "நெறியிலார் காணார் சிறப்பு.",
                tamilPorul:
                    "வெயிலோடு முரண்பட்டுப் பிறசெடிகளை நெருக்காமல் தன் அந்திப் பொழுதில் அமைதியாகப் பூக்கும் அந்திமந்தாரைக்கு மாறாக, பொறாமை என்னும் வெப்பத்தால் வளமிழந்து வாடும் மலரைப் போல, செந்நெறி இல்லாதவர் எக்காலத்திலும் உயர்ந்த சிறப்பைக் காண மாட்டார்.",
                meaning:
                    "Refusing to compete aggressively in harsh daytime glare or choke neighboring plants out of rivalry, the Four O'Clock reserves its vitality for serene dusk bloom, whereas stressed, competitive weeds shrivel without grace. Just as genuine prosperity never dwells in the envious, true eminence is never beheld by those devoid of right conduct."
            },
            {
                kuralNumber: 136,
                line1: "பகல்வெம்மை தீதுணர்ந்து கூம்புமலர் ஒப்ப",
                line2: "தகவுடையோர் நீங்கார் வழி.",
                tamilPorul:
                    "உச்சிப் பகலின் கடும் வெம்மை தன் மென்னிதழ்களுக்குத் தீங்கு விளைவிக்கும் என்பதை உணர்ந்து, அவசரப்படாமல் அமைதியாகக் கூம்பி நிற்கும் அந்திமந்தாரையை ஒப்ப, நெறிதவறினால் விளையும் தீமையை உணர்ந்த தகவுடையோர் தம் நல்வழியிலிருந்து ஒருபோதும் நீங்க மாட்டார்.",
                meaning:
                    "Sensing the destructive cost of midday heat, the blossom holds its tender funnel tightly sealed through scorching hours rather than exposing its pollen prematurely to dehydration and ruin. Recognizing the deep harm that follows any lapse, those of steadfast worth never swerve from the path of decorum."
            },
            {
                kuralNumber: 137,
                line1: "நன்னடையால் மந்தாரை போல்புகழ் பூணுவர்",
                line2: "புன்னடையால் தாங்காத மாசு.",
                tamilPorul:
                    "மாறாத கால ஒழுங்கால் அந்திமந்தாரை மாலை வானில் அனைவரும் போற்றும் புகழைப் பூணுவது போல, நன்னடையால் மக்கள் உலகம் மதிக்கும் பெருமையைப் பூணுவர்; ஒழுங்கு பிறழ்ந்த புன்னடையால் எவரும் தாங்க முடியாத பெரும் மாசை அடைவர்.",
                meaning:
                    "Honoring its twilight appointment day after day, the Four O'Clock commands enduring admiration across courtyards and draws swift hawkmoths to its fragrance, while disordered straying leaves only withered decay. Right conduct clothes a life in lasting renown, whereas base conduct brings an unbearable stain of disgrace."
            },
            {
                kuralNumber: 138,
                line1: "நலம்பூக்கும் கார்மணியாம் செந்நெறி கோணல்",
                line2: "கலக்கமே நாளும் உறும்.",
                tamilPorul:
                    "ஒழுங்காக மலர்ந்த ஒவ்வொரு அந்திமந்தாரை மலரும் முதிர்ந்து ஒரு தூய கருமணி விதையாகித் தலைமுறைதோறும் நலம்பூப்பது போல, செந்நெறியே எல்லா நன்மைக்கும் அடிப்படை வித்தாகும்; அதிலிருந்து கோணிய தீநடை நாள்தோறும் நீங்கா மனக்கலக்கத்தையே உண்டாக்கும்.",
                meaning:
                    "Each orderly twilight flower matures cleanly into a single hard, ribbed jet-black seed that stores generational vitality and sparks fresh fragrant blooms season after season. Right conduct is the living seed from which every good flourishes, whereas crooked conduct invites unending distress day after day."
            },
            {
                kuralNumber: 139,
                line1: "நறுங்குழல் தேன்மணம்போல் சான்றோர் மறந்தும்",
                line2: "சிறுமொழி கூறல் அரிது.",
                tamilPorul:
                    "மென்மையான நறுங்குழல் அமைப்புடைய அந்திமந்தாரை காற்றில் அசைந்தாலும் எப்போதும் இனிய தேன்மணத்தை மட்டுமே வீசுவது போல, நன்னடையில் நிலைத்த சான்றோர் தம்மை மறந்த பொழுதிலும் சிறுமையான தீய மொழிகளைக் கூறுதல் அரிதாகும்.",
                meaning:
                    "Shaped as a sleek, nectar-lined floral tube that releases exclusively sweet, soothing evening perfume—even when shaken by gusting night breezes—never turning foul or caustic, the flower stays pure in its expression. Those anchored in good conduct find it unthinkable to utter mean or evil words even by an accidental slip."
            },
            {
                kuralNumber: 140,
                line1: "ஞாலத்து ஒத்திசையும் மாலைப்பூ போல்நடவார்",
                line2: "நூலெல்லாம் ஓதினும் வீண்.",
                tamilPorul:
                    "மாலைக் குளிரோடும் இரவுப் பூச்சிகளோடும் விடியல் ஒளியோடும் துல்லியமாக ஒத்திசைந்து வாழும் மாலைப்பூவான அந்திமந்தாரை போல, இவ்வுலகத்தின் உயர்ந்த நெறிகளோடு ஒத்திசைந்து நடக்க அறியாதவர் எத்தனை நூல்களை எல்லாம் கற்று ஓதினாலும் அது வீணேயாகும்.",
                meaning:
                    "Synchronized seamlessly with planetary light, cooling evening air, and nocturnal hawkmoths—opening when pollinators awaken and folding cleanly at sunrise—the Four O'Clock survives through total ecological harmony. Those who fail to live in harmony with the noble rhythm of the world render all their book-learning hollow and vain."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 15: பிறனில்விழையாமை — கானாவாழைப்பூ (Kurals 141–150)
    // ======================================================================
    {
        chapterNumber: 15,                      // Automatically loads images/15.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "பிறனில்விழையாமை — கானாவாழைப்பூ",
        chapterTitle: "Sanctity of Boundaries (Not Coveting Another's Spouse) – The Benghal Dayflower",
        flowerName: "The Benghal Dayflower (கானாவாழைப்பூ)",
        tamilSummary:
            "தன் பச்சைப் புல்லி மடலுக்குள்ளேயே ஒழுங்காக வாழ்ந்து, பிற மரங்களில் ஒட்டி உறிஞ்சாத படர்கொடியாய்ப் பாங்கு காட்டி, முரட்டுத் தீண்டலில் நீராகக் கரைந்து சிதைவதால் துரோகத்தின் உயிரற்ற தன்மையை உணர்த்தி, புல்லியிலிருந்து உயர்ந்தும் வரம்புகடவாமல் நின்று, காலையில் தோன்றி மறையும் சிற்றிதழ் போல எண்ணித் தாவினால் அற்றிடாத் தூற்றல் வரும் என்பதைக் காட்டி, கூரிய தூவி சூழ்ந்த தங்குமடலின் எல்லை மீறின் இகல்-வசை-மறம்-வெருள் ஆகிய நான்கும் பற்றுவதை எச்சரித்து, பச்சை மடலுள் கருவுறும் நிறைவால் செங்குடிவாழ்வை நிறுவி, உச்சிக்குள் கூம்பித் தன்பால் கருவுறும் ஆழ்வீரத்தால் செம்மைமேல் பண்பாகி, ஆழிசூழ் புவியில் தன் மண்ணில் நிலைக்கும் மண்மலர்போல் சீர்பெற்று, காட்டுப்புறத் தண்பூவாயினும் பிறசெடி நயவா மெய்ச்சீரை உணர்த்தும் கானாவாழைப்பூவின் வாழ்வியல் — பிறர் இல்லற வரம்பை மனத்தாலும் கண்ணாலும் தீண்டாத தூய்மையும் ஆழ்ந்த மனவீரமுமே மெய்யான இல்லற மாண்பு என்பதைக் குறள்கள் 141–150 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified floral, boundary, and amphicarpic designs of the Benghal Dayflower, Chapter 15 establishes fidelity to boundaries not as timid hesitation, but as the highest form of moral courage. Those grounded in righteous order never harbor delusion toward another's spouse (141); among all who stray from virtue, lurking at another's gate is the supreme folly (142); violating the home of trusting friends reduces a living person to a lifeless corpse (143); lofty stature means nothing without even an atom of boundary discernment (144); treating trespass as a light, fleeting indulgence brings undying public infamy (145); crossing a guarded threshold binds four relentless curses—enmity, disgrace, sin, and dread—permanently to the offender (146); true domestic righteousness rests in being completely free of desire for another's partner (147); refusing even a covetous glance is deep valor that surpasses ordinary virtue as perfected character (148); uprightly never touching another's spouse marks those truly worthy of every blessing on earth (149); and even amid lesser human failings, honoring the sanctity of another's domestic boundary remains genuine goodness (150).",
        architecturalArc: [
            {
                range: "141–143",
                phase: "Order, Folly & Betrayal",
                traits: "Self-contained green spathe • Non-parasitic ground creeper • Fragile petals collapsing at rough touch"
            },
            {
                range: "144–146",
                phase: "Discernment & Four Curses",
                traits: "Rising high without breaking bract limit • Fleeting morning petal vs. lasting decay • Bristled protective spathe rim"
            },
            {
                range: "147–149",
                phase: "Valor & Pure Lineage",
                traits: "Sealed inner & subterranean conception • Midday inward self-pollinating fold • Soil-anchored underground blooms"
            },
            {
                range: "150",
                phase: "Enduring Sanctity",
                traits: "Wild, untamed cool dayflower that still refuses to parasitize another plant's host"
            }
        ],
        greenThinkingPrinciple:
            "Healthy ecosystems survive because every organism honors its ecological niche—draw nourishment from your own lawful soil, never parasitize another's shelter, and treat self-governed respect for boundaries as the highest form of strength.",
        kurals: [
            {
                kuralNumber: 141,
                line1: "கானமலர் தன்மடலில் வாழ்வொப்ப மாநெறியோர்",
                line2: "ஊனமயல் வேற்றிணைமேல் இன்று.",
                tamilPorul:
                    "கானாவாழை மலர் பிற செடிகளின் எல்லையை மீறாமல் தன் பச்சைப் புல்லி மடலுக்குள்ளேயே ஒழுங்காக மலர்ந்து வாழ்வதைப் போல, உலகின் உயர்ந்த அறமும் பொருளும் உணர்ந்த மாநெறியோரிடம் பிறர் வாழ்க்கைத் துணையை விரும்பும் ஊனமான மயக்கம் ஒருபோதும் இல்லை.",
                meaning:
                    "Engineered to bloom strictly inside its own folded green spathe without encroaching on neighboring plants, the Benghal Dayflower honors spatial order effortlessly. Among those who truly comprehend virtue and righteous order in the world, the flawed folly of coveting another's spouse simply does not exist."
            },
            {
                kuralNumber: 142,
                line1: "படர்கொடி வேறொட்டாப் பாங்கற்றோர் தம்முள்",
                line2: "மடமிகும் வேற்றுவாயில் காப்பு.",
                tamilPorul:
                    "மென்மையாக மண்ணில் படரும் கானாவாழைக்கொடி பிற மரங்களின் தண்டில் ஒட்டி அவற்றின் சத்தை உறிஞ்சாத நற்பாங்கினை இழந்து அறநெறியின் புறத்தே நிற்போர் எல்லாரிலும், பிறர் வீட்டு வாயிலைக் காத்துப் பதுங்கி நிற்பவரை விடப் பெருமடமையர் எவரும் இல்லை.",
                meaning:
                    "Unlike parasitic vines that latch onto neighboring trunks to drain another's sap, the creeping Benghal Dayflower stays humbly on its own damp earth without clinging to another host. Even among all who stand outside the path of virtue, no folly surpasses lurking covertly at another's doorstep."
            },
            {
                kuralNumber: 143,
                line1: "தீண்டக் கரைபூப்போல் நட்டார் அகங்கெடுப்போர்",
                line2: "மாண்டார் உயிரற்ற கூடு.",
                tamilPorul:
                    "மென்மையான கானாவாழை நீலவிதழ்களை முரட்டுத்தனமாகத் தீண்டிய கணத்திலேயே அவை உயிரோட்டமின்றி நீராகக் கரைந்து சிதைவது போல, தம்மைத் தெளிவாக நம்பிய நண்பர்களின் இல்லத்தைக் கெடுத்துத் துரோகம் செய்வோர் செத்து மாண்டவரின் உயிரற்ற உடற்கூட்டிற்குச் சமமானவரே ஆவர்.",
                meaning:
                    "So delicate is the sanctity of the Dayflower's sky-blue petals that a single rough violation collapses them instantly into lifeless watery pulp. Those who commit treachery against the home of friends who trusted them are no different from the lifeless, empty shells of the dead."
            },
            {
                kuralNumber: 144,
                line1: "புல்லியுள் பூப்போல் உயர்ந்தெவன் வேற்றகத்துச்",
                line2: "சில்லணுவும் ஓரான் கடப்பு.",
                tamilPorul:
                    "தன் பச்சைப் புல்லி மடலுக்குள்ளிருந்து நீலமலர் மேலே நிமிர்ந்து உயர்ந்தாலும் தன் எல்லை வரம்பைக் கடக்காதது போல, உலகில் எத்துணை உயர்ந்த பெருமை உடையவராக இருந்தாலும் நுண்ணிய அணுவளவு கூட ஆராய்ந்து உணராமல் பிறர் இல்லத்தின் வரம்பைக் கடப்பதால் என்ன பயன்?",
                meaning:
                    "Though its twin periwinkle petals rise prominently aloft above its folded bract cup, the blossom never oversteps the fine bristled boundary guarding its base. However lofty a person's stature or greatness may appear, it counts for nothing if they cross into another's sanctuary without even an atom of discernment."
            },
            {
                kuralNumber: 145,
                line1: "சிற்றிதழ் நொய்தாய் அயல்வீடு தாவியோர்க்கு",
                line2: "அற்றிடாத் தூற்றல் உறும்.",
                tamilPorul:
                    "காலையில் சில மணிநேரமே தோன்றி மறையும் கானாவாழையின் சிற்றிதழைப் போல எளிமையான நொய்மையான செயல் என்று எண்ணிப் பிறர் வீட்டின் எல்லையைத் தாவி மீறுவோர்க்கு, எக்காலத்தும் அற்றுப்போகாத நிலைத்த பழித்தூற்றலே வந்து சேரும்.",
                meaning:
                    "Opening for only a few brief morning hours before dissolving, the Dayflower's small petal might look fleeting, yet violating its stem invites lasting decay. Anyone who trespasses into another's home thinking the act is light, brief, and easy incurs an undying reproach that never fades."
            },
            {
                kuralNumber: 146,
                line1: "தங்குமடல் மீறின் இகல்வசை வெம்மறம்",
                line2: "பொங்கும் வெருள்நாலும் பற்று.",
                tamilPorul:
                    "தன் அரும்புகள் தங்கும் பச்சைப் புல்லி மடலின் விளிம்பில் கூரிய பாதுகாப்புத் தூவிகள் சூழ்ந்திருக்கும் கானாவாழையின் வரம்பை மீறுவது போலப் பிறர் இல்லற வரம்பை மீறினால், பகையாகிய இகல், இழிவாகிய வசை, கொடிய பாவமாகிய வெம்மறம், பொங்கும் அச்சமாகிய வெருள் ஆகிய நான்கும் ஒருபோதும் நீங்காமல் பற்றிக்கொள்ளும்.",
                meaning:
                    "Guarded along the rim of its sheltering green spathe by dense bristly hairs evolved to repel intruders, the blossom warns against crossing protected limits. Breaching the sanctity of another's household binds four relentless curses to the trespasser forever: enmity, infamy, harsh sin, and surging dread."
            },
            {
                kuralNumber: 147,
                line1: "பச்சை மடலுள் கருமலர்போல் செங்குடியோன்",
                line2: "இச்சை அயல்துணைமேல் அற்று.",
                tamilPorul:
                    "வெளியுலகை நாடாமல் தன் பச்சைப் புல்லி மடலுக்குள்ளும் தன் மண்ணுக்குள்ளும் அமைதியாகக் கருவுற்று நிறைவு காணும் கானாவாழை மலரைப் போல, பிறருக்கு உரிய வாழ்க்கைத் துணையின் மீது எவ்வித இச்சையும் கொள்ளாதவனே செம்மையான இல்லறக் குடிவாழ்வோன் ஆவான்.",
                meaning:
                    "Endowed with sealed subterranean cleistogamous flowers and a mucilage-cushioned inner spathe that mature viable seeds faithfully inside their own home boundary, the Benghal Dayflower finds complete fulfillment within its own threshold. He alone truly embodies righteous household life who harbors zero covetous desire toward another's partner."
            },
            {
                kuralNumber: 148,
                line1: "சூழ்மடல் போல்மற்றோர் தாரத்தைப் பாராத",
                line2: "ஆழ்வீரம் செம்மைமேல் பண்பு.",
                tamilPorul:
                    "உச்சிப் பொழுது நெருங்கும் முன்பே தன் நீல இதழ்களை உள்ளே சுருக்கித் தன் மகரந்தத்தாலேயே கருவுற்றுப் பிற மலர்களை ஏறிட்டுப் பாராமல் சூழ்மடலுள் அடங்கும் கானாவாழையைப் போல, பிறர் மனைவியைக் காமக் கண்ணோடு பாராத ஆழ்ந்த மனவீரம் சான்றோர்க்கு வெறும் அறம் மட்டுமன்று; அது அறத்திற்கும் மேலான நிறைந்த நற்பண்பாகும்.",
                meaning:
                    "Folding its petals cleanly inward before midday so its own anthers touch its own stigma without ever leaning outward for foreign pollen, the blossom demonstrates quiet, sovereign self-mastery. The deep inner valor of never casting a covetous glance at another's wife is not merely ordinary virtue—it stands above it as perfected nobility of conduct."
            },
            {
                kuralNumber: 149,
                line1: "இப்புவியின் ஆழிசூழ் மண்மலர்போல் சீர்பெறுவோர்",
                line2: "செப்பால் அயல்மெய் தொடார்.",
                tamilPorul:
                    "அலைவீசும் ஆழ்கடல் சூழ்ந்த இப்புவியில் தன் சொந்த மண்ணுக்குள்ளேயே வேரோடு பிணைந்து தூய வித்துகளை ஈனும் கானாவாழையின் மண்மலரைப் போல, எல்லா நலன்களையும் சீரையும் பெறுவதற்குத் தகுதியானவர் யார் எனின், செம்மையான நெறியால் பிறருக்கு உரியவரின் உடலை ஒருபோதும் தீண்டாதவரே ஆவர்.",
                meaning:
                    "Anchoring its hidden underground blooms strictly inside its own patch of earth across this vast ocean-ringed planet, the Dayflower secures enduring vitality without touching another plant's domain. On this sea-girt earth, those truly worthy of every blessing are they who, through steadfast uprightness, never touch another's spouse."
            },
            {
                kuralNumber: 150,
                line1: "நொய்ய பிழைகள் நிகழ்த்தினும் தண்பூப்போல்",
                line2: "மெய்யாய் அயல்வேண்டாச் சீர்.",
                tamilPorul:
                    "எளிமையான காட்டுப் புறங்களில் தன்னியல்பாக வளர்ந்து சில குறைகளுக்கு ஆளானாலும் பிற செடிகளை ஒட்டுண்ணியாய் அழிக்காமல் தன் குளிர்ந்த வரம்பைக் காக்கும் தண்பூவான கானாவாழையைப் போல, வாழ்வில் சிறுமை தரும் பிற பிழைகளை நிகழ்த்தினாலும் பிறர் வரம்பிற்குள் உள்ள துணையை விரும்பாமல் இருத்தல் மெய்யான நற்சீராகும்.",
                meaning:
                    "Even growing wild and untamed along rugged village margins where it faces constant neglect, the cool, moisture-rich Dayflower never turns parasitic or steals another plant's support. Even if one falters into lesser wrongs outside virtue's perfection, refraining genuinely from coveting one who belongs within another's boundary remains true goodness."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 16: பொறையுடைமை — நெருஞ்சிப்பூ (Kurals 151–160)
    // ======================================================================
    {
        chapterNumber: 16,                      // Automatically loads images/16.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "பொறையுடைமை — நெருஞ்சிப்பூ",
        chapterTitle: "The Possession of Patience (Forbearance) – The Nerunji Blossom",
        flowerName: "The Nerunji Blossom (நெருஞ்சிப்பூ)",
        tamilSummary:
            "வழியோரக் காலடியை ஏற்றும் மறுநாள் எழுந்து, மிதியேற்ற தழும்பின்றிப் பிழை கருதாது மலர்ந்து, வறண்ட பாதையிலும் தேன்மறுக்காமல் அறிவிலாரை ஏற்று, மண்ணோடு தவழ்கொடியாய் நின்று சால்பு குன்றாது தணிவுநெறி பேணி, கடிந்தோர் இன்றி ஆர்ந்தோர் கொடிமணியாய் அகத்துள் காக்கப்பட்டு, பூப்பொழுதைக் கடந்து ஓய்ந்திடா வித்தென நிலைத்த பேர் பெற்று, நஞ்சற்ற தண்பூவாய்க் குளிர் மருந்தாகிப் பாவம் தவிர்த்து, தாழ்மலர்போல் செம்பண்பால் வாகை கொண்டு, வீதிப்புழுதியிலும் மாசற்ற சீரோடு மாதவரினும் உயர்ந்து, கார்மழை காத்திருக்கும் பசித்தவத்தினும் மேலாய்க் கசப்புரை ஏற்போரின் பெருமையை உணர்த்தும் நெருஞ்சிப்பூவின் வாழ்வியல் — மிதிபட்டாலும் நிமிர்ந்து நலம் தரும் பொறுமையும் பிழைமறக்கும் பெருந்தன்மையுமே மெய்யான வலிமையும் தூய்மையும் என்பதைக் குறள்கள் 151–160 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified structural, seasonal, and medicinal designs of the Nerunji Blossom, Chapter 16 reveals patience not as passive surrender, but as unbreakable living strength. Bearing detractors calmly like a trampled blossom rising at dawn is life's supreme virtue (151); enduring wrongs is good, yet releasing them completely from memory is higher nobility (152); denying hospitality is the worst poverty while bearing the ignorant is the highest strength (153); hugging the ground in calm forbearance preserves fullness of character intact (154); the wise disregard retaliators and treasure the patient like bright gold on the vine (155); vengeance brings a fleeting flower-day's thrill while forbearance earns renown as enduring as a drought-proof seed (156); answering unjust injury without venom—and with compassionate restraint—keeps one free from sin (157); low-lying composure conquers arrogant excess through pure character (158); staying spotless amid roadside harsh speech surpasses the purity of secluded ascetics (159); and even austere dry-season fasting ranks second to patiently enduring the bitter words of others (160).",
        architecturalArc: [
            {
                range: "151–153",
                phase: "Endurance & Strength",
                traits: "Trampled stem rising at dawn • Unscarred morning bloom • Generous open nectar cup under heavy feet"
            },
            {
                range: "154–156",
                phase: "Poise & Lasting Renown",
                traits: "Ground-hugging five-petal balance • Treasured golden vine vs. stinging weeds • Ephemeral petal vs. drought-proof seed"
            },
            {
                range: "157–159",
                phase: "Compassion & Purity",
                traits: "Venomless cooling medicinal sap • Low-lying victory over tall excess • Grit-shedding silky hairs on dusty roads"
            },
            {
                range: "160",
                phase: "Supreme Austerity",
                traits: "Rainless monsoon-awaiting dormancy outranked only by enduring bitter human speech"
            }
        ],
        greenThinkingPrinciple:
            "True resilience does not waste energy fighting every footstep—hug the earth firmly, shed roadside grit without growing bitter, outlast arrogance through quiet regeneration, and let patient endurance turn pressure into lasting continuity.",
        kurals: [
            {
                kuralNumber: 151,
                line1: "காலடி ஏற்றும் மறுநாள் எழுமலர்",
                line2: "ஏலார் வசையாற்றல் மேல்.",
                tamilPorul:
                    "ஊர் வழியோரங்களில் நடப்போரின் காலடி அழுத்தத்தை அமைதியாக ஏற்றுத் தாங்கிய பின்னும், சினமோ சிதைவோ இன்றி மறுநாள் காலையில் மீண்டும் புத்தொளியோடு மலர்ந்து எழும் நெருஞ்சி மலரைப் போல, தம்மை இகழ்ந்து பழிக்கும் ஏலாரின் வசைகளை ஆற்றிப் பொறுத்தலே எல்லா அறங்களினும் மேலானதாகும்.",
                meaning:
                    "Engineered with flexible prostrate stems hugging village paths, the Nerunji blossom absorbs the crushing pressure of passing footsteps without snapping and lifts fresh golden blooms again the very next dawn. Just as this resilient ground flower bears every footstep calmly, enduring the scorn of detractors stands as life's foremost virtue."
            },
            {
                kuralNumber: 152,
                line1: "நெருஞ்சி மிதியேற்றல் போற்பிழை ஆற்றல்",
                line2: "கருதாமை மேலாய மாண்பு.",
                tamilPorul:
                    "நெருஞ்சிப் பூச்செடி தன்மேல் படும் மிதியை அமைதியாக ஏற்றுக்கொண்டு, மறுநாள் எவ்விதக் கசப்போ தழும்போ இன்றி மலர்வது போல, பிறர் செய்த பிழைகளை எப்போதும் ஆற்றிப் பொறுத்தல் நன்மையே; அதனை உள்ளத்தில் சிறிதும் கருதாமல் மறந்துவிடுதல் அதனினும் மேலான மாண்பாகும்.",
                meaning:
                    "After taking the weight of heavy boots along monsoon lanes, Nerunji opens clean, unscarred petals at sunrise as though no pressure ever occurred. Always bear with the wrongs inflicted by others—yet letting them go completely from memory is an even higher nobility."
            },
            {
                kuralNumber: 153,
                line1: "வறுமையுள் தேன்மறுப்பே புன்மை உரத்துள்",
                line2: "அறிவிலார் ஏற்றல் திறம்.",
                tamilPorul:
                    "வறண்ட பாதையிலும் மிதிபட்ட பின்னரும் தேன்நாடி வரும் சிறு பூச்சிகளை விலக்காமல் இதழ் விரிக்கும் நெருஞ்சி உணர்த்துவது போல, வறுமையுள் கொடிய புன்மை விருந்தாகிய தேனீகையை மறுத்தலாகும்; வலிமையுள் மிகச்சிறந்த திறம் அறிவற்றவர் செய்யும் பிழைகளை அமைதியாக ஏற்றுக்கொள்ளுதலாகும்.",
                meaning:
                    "Even on lean, trampled village margins, Nerunji keeps its open yellow cup generous to tiny bees and ants while absorbing thoughtless footsteps without shattering. The bleakest poverty within poverty is refusing hospitality to arriving guests, and the greatest strength within strength is enduring the folly of the ignorant."
            },
            {
                kuralNumber: 154,
                line1: "தவழ்கொடி போல்சால்பு குன்றாமை நாடின்",
                line2: "உவந்து தணிவுநெறி பேண்.",
                tamilPorul:
                    "உயர்ந்து சாயாமல் மண்ணோடு ஒட்டித் தவழும் கொடியால் தன் ஐந்திதழ் முழுமையைப் புயலிலும் குன்றாமல் காத்துக்கொள்ளும் நெருஞ்சியைப் போல, தம்மிடமுள்ள நிறைவான நற்சால்பு எக்காலத்தும் குன்றாமல் நிலைக்க வேண்டுமாயின், உள்ளம் உவந்து தணிவுநெறியாகிய பொறுமையைப் பேணுக.",
                meaning:
                    "By staying low along the earth on creeping stems rather than straining rigidly into fierce monsoon gusts, Nerunji preserves its crisp five-petaled symmetry intact. If you desire that fullness of noble character never diminish, gladly cherish and guard the path of calm forbearance."
            },
            {
                kuralNumber: 155,
                line1: "கடிந்தோரை மேலோர் மதியாரே ஆர்ந்தோர்",
                line2: "கொடிமணியாய்க் காப்பர் அகத்து.",
                tamilPorul:
                    "சுள்ளெனக் காயப்படுத்தும் களைச்செடிகளை உலகம் அகற்றி ஒதுக்குவதும், மிதித்தாலும் அமைதியாகப் பூக்கும் நெருஞ்சியைப் பொன்நிறக் கொடிமணியாய் மருந்தெனப் போற்றுவதும் போல, பழிதீர்த்துக் கடிந்தோரை மேலோர் ஒருபோதும் மதியார்; அமைதியாக ஆர்ந்தோரைத் தம் அகத்துள் அரிய மணியெனப் போற்றிக் காப்பர்.",
                meaning:
                    "While aggressive stinging weeds are uprooted without regard, the humble golden Nerunji—enduring roadside trampling while offering valued cooling medicine—is prized like bright gold on the vine. The wise attach no worth to those who strike back in retaliation, whereas they treasure the forbearing deep within their heart like a priceless jewel."
            },
            {
                kuralNumber: 156,
                line1: "காய்ந்தோர்க்குப் பூப்பொழுதே பூரிப்பு ஆற்றினர்க்கு",
                line2: "ஓய்ந்திடா வித்தொக்கும் பேர்.",
                tamilPorul:
                    "சினத்தால் காய்ந்து பழிதீர்ப்போர்க்குக் கிடைக்கும் பூரிப்பு ஒரு மலரின் சிறு பூப்பொழுதைப் போல ஒரு நாளுக்கு மட்டுமே நிலைக்கும்; ஆனால் பொறுமையுடன் ஆற்றினர்க்குக் கிடைக்கும் நற்பேர், கடும் கோடையையும் கடந்து அழியாமல் மீண்டும் முளைக்கும் நெருஞ்சியின் வித்தை ஒத்து எக்காலத்தும் ஓய்ந்திடாமல் நிலைக்கும்.",
                meaning:
                    "Retaliation's brief surge of satisfaction fades as quickly as a single ephemeral petal, whereas Nerunji's tough, patient seed capsules endure scorching droughts across seasons to renew life again and again. For those who avenge, exhilaration lasts barely a day; for those who forbear, renown endures unendingly like an imperishable seed."
            },
            {
                kuralNumber: 157,
                line1: "நஞ்சற்ற தண்பூப்போல் தீங்கயலார் ஆற்றினும்",
                line2: "நெஞ்சுருகிப் பாவம் தவிர்.",
                tamilPorul:
                    "கசக்கி மிதிக்கப்பட்டாலும் கடுமையான நஞ்சுப்பால் கக்காமல் உடலின் உள்வெப்பத்தைத் தணிக்கும் குளிர்ந்த மருந்தாகத் திகழும் நஞ்சற்ற தண்பூவான நெருஞ்சியைப் போல, அயலார் தகுதியற்ற தீங்கைத் தனக்கு ஆற்றினாலும் அவர் அடையும் துன்பத்திற்காக நெஞ்சுருகிப் பழிசெய்யும் பாவத்தைத் தவிர்க்க.",
                meaning:
                    "Even when crushed underfoot, Nerunji never secretes caustic venom; instead, its cool, soothing medicinal properties dissolve burning internal heat and stone-like affliction. Even when others inflict unmerited injury upon you, let your heart melt with compassion for the harm they bring upon themselves and refrain from unrighteous retaliation."
            },
            {
                kuralNumber: 158,
                line1: "வம்பால் கொடுமை இழைத்தாரைத் தாழ்மலர்போல்",
                line2: "செம்பண்பால் வாகை கொளல்.",
                tamilPorul:
                    "வீண் ஆணவத்தால் வம்புசெய்து கொடுமை இழைத்தோரைப் பதிலுக்குத் தாக்காமல், பாதையின் தரையில் பணிவாகத் தாழ்ந்து மலர்ந்தும் எதனாலும் அழியாது வெல்லும் தாழ்மலரான நெருஞ்சியைப் போல, தம்முடைய செம்மையான நற்பண்பாலேயே அமைதியாக வாகை கொள்க.",
                meaning:
                    "Refusing to wrestle tall, boastful weeds or snap against heavy boots, the low-lying golden Nerunji outlasts every disturbance through pure, grounded resilience. Overcome those who commit arrogant wrongs out of bloated pride not by matching their fury, but by winning serene triumph through your own noble composure."
            },
            {
                kuralNumber: 159,
                line1: "வீதிப்பூ ஒப்பக் கடுமொழி ஆற்றுவோர்",
                line2: "மாதவரின் மாசற்ற சீர்.",
                tamilPorul:
                    "புழுதியும் சேறும் நிறைந்த ஊர் வீதியோரத்தில் வளர்ந்தாலும் தன் நுண்தூவி இலைகளால் அழுக்குப் படியாமல் தூய பொன்நிறமாய்ப் பொலியும் வீதிப்பூவான நெருஞ்சியை ஒப்ப, நெறிதவறியோரின் கடுமொழிகளை அமைதியாக ஆற்றுவோர் காட்டில் தவம் புரியும் மாதவரைக் காட்டிலும் மாசற்ற சீருடையவர் ஆவர்.",
                meaning:
                    "Blooming along dusty, mud-splashed village thoroughfares yet shedding grit cleanly off its fine silky hairs to display unstained golden petals, the roadside flower stays purer amid traffic than a sheltered mountain bloom. Those who calmly bear the harsh, unrestrained words of others attain a spotless purity surpassing even secluded ascetics."
            },
            {
                kuralNumber: 160,
                line1: "பசித்தவம் கார்ப்பூப்போல் ஓம்புவோர் மேலோர்",
                line2: "கசப்புரை ஏற்பார் அடுத்து.",
                tamilPorul:
                    "மழையும் நீருமின்றி வறண்ட கோடை மாதங்களில் எல்லாம் உணவற்றுப் பொறுமையோடு காத்திருந்து, கார்மழை வந்தவுடனே புத்துயிர் பெற்றுப் பூக்கும் கார்ப்பூவான நெருஞ்சியைப் போலப் பசித்தவம் ஓம்புவோர் மேலானவர்களே; ஆயினும் அவர்கள் பிறர் கூறும் கசப்புரையை அமைதியாக ஏற்பவர்களுக்கு அடுத்த நிலையினரே ஆவர்.",
                meaning:
                    "Surviving rainless, sun-baked months in austere dormancy without moisture or nourishment until monsoon showers return, Nerunji embodies extraordinary biological fasting. Those who practice ascetic fasting without food are truly great—yet they rank second, right after those who patiently endure the bitter speech of others."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 17: அழுக்காறாமை — செண்டுமல்லி (Kurals 161–170)
    // ======================================================================
    {
        chapterNumber: 17,                      // Automatically loads images/17.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "அழுக்காறாமை — செண்டுமல்லி",
        chapterTitle: "Freedom from Envy – The Radiant Marigold",
        flowerName: "The Radiant Marigold (செண்டுமல்லி)",
        tamilSummary:
            "நூற்றுக்கணக்கான பொன்னிதழ்கள் ஒன்றிப் பொலிந்து காய்வற்ற வண்மனத்தை நன்னெறியாக்கி, பல்லுயிர் ஓம்பும் ஈடற்ற மாண்பாகி, வேர்மருந்தால் பார்வளர்த்து மற்றோர் நலம் பேணி, முள்ளின்றி நேரோங்கித் தீமை தவிர்த்து, புறப்பகை விலக்கினும் இதழுள் புகுநோயால் அழிவதால் நெஞ்செரிவின் கொடுமையைக் காட்டி, தங்கப்பூ ஈகைபோல் பகிர்ந்து கிளைகாத்து, மங்கல நகைமலராய்ப் பூமகளை வரவேற்று, வாழ்மலர் வளம் மாய்க்கும் பொருமலை விலக்கி, சாதாரண மண்ணிலும் விதைநிறைக்கும் நிறைமலராய் உண்மையுணர்த்தி, கண்ணெரிவின்றிப் பொன்செண்டு போலெழுந்து சீர்கள் அறாமல் நிலைக்கும் செண்டுமல்லியின் வாழ்வியல் — பிறர் வளம் கண்டு மகிழும் பொறாமையற்ற பெருந்தன்மையே உயர்வுக்கும் அழியாத செல்வத்திற்கும் அடிப்படை என்பதைக் குறள்கள் 161–170 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified structural, companion-planting, and biochemical designs of the Radiant Marigold, Chapter 17 proves that freedom from envy is the true root of lasting greatness. Cherishing an envy-free heart as right conduct unites many parts into collective splendor (161) and stands as an unequalled attainment (162); resenting another's thriving rejects one's own virtue and wealth (163); rising upright without thorns or spite keeps the discerning away from ruinous wrongdoing (164); envy alone destroys from within even if outside enemies miss their mark (165); seething at generosity toward others strips one's own kin of food and clothing (166); Fortune welcomes bright goodwill and hands the envious-eyed over to Misfortune (167); seething envy acts as an inner fire devouring prosperity and plunging one into deep ruin (168); surface wealth in the envious and temporary hardship in the upright demand deeper discernment beneath appearances (169); and while no one has ever risen tall through envy, the abundant blessings of an envy-free heart never cease (170).",
        architecturalArc: [
            {
                range: "161–163",
                phase: "Harmony & Companion Aid",
                traits: "Composite sphere of united florets • Pollinator & neighbor sanctuary • Nematode-clearing root compounds"
            },
            {
                range: "164–166",
                phase: "Uprightness & Inner Rot",
                traits: "Thornless erect non-climbing stalk • Internal petal blight vs. pest defense • Generous cluster-nourishing bloom"
            },
            {
                range: "167–169",
                phase: "Radiance & Deep Truth",
                traits: "Auspicious lutein-rich garland • Living golden bloom vs. scorching blight • Humble red-soil seed richness"
            },
            {
                range: "170",
                phase: "Standing Tall",
                traits: "Erect golden stems proving envy never elevates while goodwill never runs dry"
            }
        ],
        greenThinkingPrinciple:
            "Envy shrinks every habitat it touches—enrich the soil beneath your neighbors' roots, rise straight on your own stem without thorns, celebrate collective brilliance, and let goodwill multiply abundance across the entire field.",
        kurals: [
            {
                kuralNumber: 161,
                line1: "செண்டுப்பூ ஒன்றிப் பொலிதல்போல் காய்வற்ற",
                line2: "வண்மனம் நன்னெறியாய்ப் பேண்.",
                tamilPorul:
                    "நூற்றுக்கணக்கான சிறு பொன்னிதழ்கள் ஒன்றையொன்று வெறுக்காமல் நெருக்கமின்றி ஒன்றிப் பொலிந்து செண்டுப்பூவாக ஒளிர்வது போல, பொறாமையாகிய காய்வு சிறிதுமற்ற வளமான வண்மனத்தைத் தன் வாழ்வின் நன்னெறியாகக் கருதிப் போற்றிப் பேணுக.",
                meaning:
                    "Engineered as a radiant composite globe where hundreds of ruffled golden florets unite harmoniously without resenting or eclipsing one another, the Marigold shines through collective grace. Cherish a generous heart completely free from envy as your foundational rule of right conduct."
            },
            {
                kuralNumber: 162,
                line1: "பல்லுயிர் ஓம்பும் மலர்போல் கறுவின்மை",
                line2: "நல்லுயர்வில் ஈடற்ற மாண்பு.",
                tamilPorul:
                    "தேனீக்களையும் நன்மைசெய்யும் பூச்சிகளையும் ஈர்த்து அருகில் உள்ள பயிர்களையும் பல்லுயிர்களையும் காத்து ஓம்பும் செண்டுமல்லி மலரைப் போல, யாவரிடத்தும் பொறாமையாகிய கறுவு இல்லாமை என்பது வாழ்வில் எய்தும் நல்லுயர்வுகள் எல்லாவற்றிலும் ஈடற்ற மாண்பாகும்.",
                meaning:
                    "Drawing pollinators and beneficial insects that safeguard surrounding plants and diverse garden life, the Marigold thrives by elevating every neighbor within reach. Attaining a heart wholly free from envious spite toward anyone stands as an unequalled excellence among all noble acquisitions."
            },
            {
                kuralNumber: 163,
                line1: "பார்வளர்க்கும் பூமறந்து மற்றோர் நலம்பொறான்",
                line2: "சீர்வளமும் நெஞ்சால் மறுப்பு.",
                tamilPorul:
                    "தன் வேர்மருந்தால் மண்ணின் தீய புழுக்களை நீக்கி அருகில் உள்ள பயிர்களோடு பாரையும் வளர்க்கும் செண்டுமல்லிப் பூவின் நெறியை மறந்து மற்றோர் நலம் கண்டு பொறாதவன், தனக்குரிய அறச்சீரையும் செல்வ வளத்தையும் தன் நெஞ்சாலேயே மறுப்பவன் ஆவான்.",
                meaning:
                    "Releasing natural root compounds that cleanse soil of destructive nematodes so neighboring crops yield richer harvests, the Marigold proves that helping others thrive secures one's own ground. Anyone who forgets that law and resents another's prosperity is, in truth, rejecting both virtue and true wealth for themselves."
            },
            {
                kuralNumber: 164,
                line1: "முள்ளின்றி நேரோங்கும் பூப்போல் உளவெப்பால்",
                line2: "தெள்ளியோர் தீமை கொளார்.",
                tamilPorul:
                    "முட்களோ படர்ந்து நெருக்கும் கொடிகளோ இன்றித் தன் உறுதியான தண்டில் நேராக ஓங்கி வளரும் செண்டுமல்லிப் பூவைப் போல, தெளிந்த அறிவுடையோர் பொறாமையாகிய உளவெப்பால் பிறருக்குத் தீமை தரும் நெறியை ஒருபோதும் மேற்கொள்ள மாட்டார்.",
                meaning:
                    "Rising straight and tall on a sturdy, thornless stem without clinging tendrils that choke neighboring plants, Tagetes erecta preserves the shared garden bed from ruin. Discerning minds never commit wrongful deeds driven by the inner heat of envy, knowing well the misery that crooked path breeds."
            },
            {
                kuralNumber: 165,
                line1: "இதழுள் புகுநோய்போல் நெஞ்செரிவே போதும்",
                line2: "எதிரிகள் தப்பினும் மாய்வு.",
                tamilPorul:
                    "நறுமண இலைகளால் புறப்பூச்சிகளை விலக்கினாலும் நெருக்கமான இதழ்களுக்குள் உள்நோய் புகுந்துவிட்டால் செண்டுமல்லி தானே கருகி அழிவது போல, பொறாமையுடையோர்க்கு அவர்தம் நெஞ்செரிவே போதும்; புறத்தே எதிரிகள் தாக்கத் தவறினாலும் அதுவே அவர்களுக்கு மாய்வைத் தந்துவிடும்.",
                meaning:
                    "Naturally shielding itself from outside pests with pungent aromatic foliage, a marigold only collapses when hidden fungal blight festers inside its tightly packed petal core. For the envious, the burning fire inside their own heart is ruin enough—even if external enemies fail to strike, envy itself ensures their destruction."
            },
            {
                kuralNumber: 166,
                line1: "தங்கப்பூ போலீகை கண்டு புழுங்குவோன்",
                line2: "மங்குகிளை ஊணுடை வீழ்வு.",
                tamilPorul:
                    "வண்டுகளுக்கும் சூழலுக்கும் தங்கப்பூவான செண்டுமல்லி தாராளமாக வழங்கும் ஈகை போலப் பிறர்க்கு வழங்கப்படுவதைக் கண்டு உள்ளம் புழுங்கிப் பொறாமைப்படுவோனின் சுற்றமாகிய கிளை, உண்ணும் ஊணும் உடுக்கும் உடையும் இன்றி மங்கி வீழ்வடையும்.",
                meaning:
                    "Offering bright golden pollen and protective shelter freely so its entire cluster stays lushly clothed in foliage and nourished across seasons, the Marigold flourishes through generosity. When someone seethes with envy at gifts given to others, their own kin and household dwindle and perish without food or clothing."
            },
            {
                kuralNumber: 167,
                line1: "நகைமலர் பூமகள் கண்வெப்பன் தன்னை",
                line2: "முகடிக்கு நல்கியே போம்.",
                tamilPorul:
                    "மகிழ்ச்சியும் மங்கலமும் பொங்கும் நகைமலரான செண்டுமல்லி மாலை சூடிய இல்லங்களில் உறையும் பூமகளாகிய திருமகள், பொறாமையால் கண்வெப்பம் கொண்டவனை வெறுத்துத் தன் தமக்கையாகிய முகடியிடம் ஒப்படைத்துவிட்டு அகன்று போவாள்.",
                meaning:
                    "Revered in joyful garlands that welcome Goddess Fortune into thriving homes—and rich in eye-clarifying golden lutein—the Marigold embodies bright goodwill free from the jaundiced gaze. Fortune cannot abide the envious-eyed; she hands them over to Misfortune and swiftly departs."
            },
            {
                kuralNumber: 168,
                line1: "வாழ்மலர் போல்வளம் மாய்க்கும் பொருமலே",
                line2: "ஆழ்நரகில் சேர்க்கும் கனல்.",
                tamilPorul:
                    "பொன்னிறமாய் உயிர்ப்புடன் பொலியும் வாழ்மலரான செண்டுமல்லி போன்ற இல்லற வளத்தை உள்ளிருந்தே மாய்த்து அழிக்கும் பொறாமையாகிய பொருமலே, உயிரை ஆழ்ந்த நரகத்தில் கொண்டுசேர்க்கும் கொடிய கனலாகும்.",
                meaning:
                    "Just as scorching blight turns a living golden marigold bed to ash from within, the seething fever of envy consumes one's earthly prosperity on the spot. That singular affliction is a devouring fire that plunges the soul straight into the deepest pit of ruin."
            },
            {
                kuralNumber: 169,
                line1: "கறைமனத்தான் செல்வமும் நேர்மையோன் தாழ்வும்",
                line2: "நிறைமலர்போல் ஆய்ந்து தெளி.",
                tamilPorul:
                    "புறத்தே செழிப்பாய்த் தோன்றும் களைச்செடியினும் சாதாரண செம்மண்ணில் ஆழ வேரூன்றி நிறைமலராய் விதைசேர்க்கும் செண்டுமல்லியின் உள்ளார்ந்த உண்மையைப் போல, கறைமனத்தானிடம் தோன்றும் செல்வமும் நேர்மையோனிடம் தோன்றும் தாழ்வும் எக்காரணத்தால் நிகழ்கின்றன என்பதை ஆய்ந்து தெளிக.",
                meaning:
                    "While greedy shallow weeds surge briefly overhead and an upright marigold stands quietly in plain red soil maturing hundreds of fertile seeds beneath, surface appearances never tell the whole story. Pause to examine deeply both the apparent wealth of the tainted, envious heart and the apparent decline of the upright."
            },
            {
                kuralNumber: 170,
                line1: "பொன்செண்டு போலெழுந்தோர் கண்ணெரிவால் யாருளரோ",
                line2: "நன்மனத்தார் சீர்கள் அறா.",
                tamilPorul:
                    "பொன்செண்டு போன்ற செண்டுமல்லி நிமிர்ந்து உயர்ந்தெழுந்தது போலப் பொறாமையாகிய கண்ணெரிவால் வாழ்வில் உயர்ந்தெழுந்தோர் எவரேனும் உளரோ? எவருமிலர்; பொறாமையற்ற நன்மனத்தாரின் வாழ்வில் நிறைந்த சீர்கள் எக்காலத்தும் அறாமல் நிலைக்கும்.",
                meaning:
                    "Rising tall and luminous on erect stalks from ordinary earth without ever resenting a neighbor, the Marigold crowns every season with unbroken golden abundance. No one in history has ever grown great through an envious eye, and the flourishing blessings of the envy-free heart never fade or cease."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 18: வெஃகாமை — கற்றாழைப்பூ (Kurals 171–180)
    // ======================================================================
    {
        chapterNumber: 18,                      // Automatically loads images/18.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "வெஃகாமை — கற்றாழைப்பூ",
        chapterTitle: "Not Coveting – The Aloe Vera Blossom",
        flowerName: "The Aloe Vera Blossom (கற்றாழைப்பூ)",
        tamilSummary:
            "பிற செடிகளின் நீரைத் திருடாது தன்னிறைவோடு பூத்து, நேர்தண்டில் கோணாமல் நின்று இகழ்வு தவிர்த்து, உள்ளே நீர்தேக்கி நெடுங்களிப்பு நாடி, முள்மடலில் வற்றிய போதும் பிறர் நாடாமல் பூத்தெழுந்து, நுணுகி நீளும் மென்குழல் போல அறிவைப் புன்னாசையிலிருந்து காத்து, நல்மருந்துப் பூவாய் அளிநெறி பிறழாது நிலைத்து, பொய்ந்நசை நிதியின் வெய்ய மடற்கசப்பை விலக்கி, மங்காத நீர்மடல்போல் வேற்றாசை தீர்வால் ஆக்கம் காத்து, செந்தேன் குழல்நாடும் புள்ளொப்பச் செய்யாளை உவந்து வரவழைத்து, தனித்து நிமிரும் நேர்க்கதிர்போல் ஆழ்நிறைவால் வாகை சூடும் கற்றாழைப்பூவின் வாழ்வியல் — பிறர் பொருளை விரும்பாத தன்னிறைவும் நேர்மையும் மட்டுமே குன்றாத செல்வத்திற்கும் மெய்யான வெற்றிக்கும் வழி என்பதைக் குறள்கள் 171–180 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified succulent, structural, and pollination designs of the Aloe Vera Blossom, Chapter 18 proves that non-coveting is not deprivation, but sovereign self-sufficiency. Abandoning inner sufficiency to covet another's wealth ruins lineage and invites immediate stain (171); upright minds shrink from crookedness and refuse disgraceful deeds for quick profit (172); those building toward enduring joy never trade virtue for a single moment's indulgence (173); sense-mastered hearts refuse to covet even when parched by poverty (174); even subtle, far-reaching intellect turns hollow when base greed surges blindly (175); walking the path of grace still ends in collapse if one schemes evil out of greed (176); covetous gain ripens into harsh outer bitterness rather than healing nourishment (177); freedom from craving another's possessions is the surest guard keeping one's own wealth undiminished (178); Fortune herself gladly comes seeking the discerning who stay free from grasping (179); and while reckless greed breeds downfall, the serene majesty of wanting nothing from others crowns life with true victory (180).",
        architecturalArc: [
            {
                range: "171–173",
                phase: "Self-Sufficiency & Poise",
                traits: "Internal water autonomy • Straight unbent vertical stalk • Night-breathing long-term moisture storage"
            },
            {
                range: "174–176",
                phase: "Scarcity & Inner Guard",
                traits: "Blooming even when leaves shrink • Slender disciplined spire • Healing gel vs. destructive internal rot"
            },
            {
                range: "177–179",
                phase: "Yield & Unforced Grace",
                traits: "Bitter outer aloin rind vs. pure core • Undiminished sealed moisture • Sunbirds drawn naturally to coral tubes"
            },
            {
                range: "180",
                phase: "Sovereign Victory",
                traits: "Erect self-standing spire winning enduring triumph through deep inner fullness"
            }
        ],
        greenThinkingPrinciple:
            "True wealth begins with self-contained stewardship—cultivate deep internal resilience, refuse to drain your neighbor's ground, reject bitter shortcuts, and let quiet self-sufficiency attract every lasting blessing naturally.",
        kurals: [
            {
                kuralNumber: 171,
                line1: "கற்றாழை தன்னிறைவு நீங்கி அயல்நயப்பின்",
                line2: "முற்றும் குலமழிந்து மாசு.",
                tamilPorul:
                    "வறண்ட மண்ணிலும் பிற செடிகளின் நீரைத் திருடாமல் தன் அகச்சாற்றால் தன்னிறைவோடு பூக்கும் கற்றாழையின் இயல்பிலிருந்து நீங்கி, நேர்மையின்றி அயலாரின் வளத்தை விரும்பினால், தன் குலம் முற்றிலும் அழிந்து அக்கணமே தீரா மாசும் வந்து சேரும்.",
                meaning:
                    "Engineered to thrive in parched earth by storing its own internal moisture rather than draining neighboring roots, the Aloe Vera blooms purely out of self-sufficiency. Departing from that integrity to covet another's possessions destroys one's entire lineage and stains the offender with immediate guilt."
            },
            {
                kuralNumber: 172,
                line1: "தண்மலர் போல்கோணல் கூசுவோர் கைவரவு",
                line2: "எண்ணி இகழ்வு தொடார்.",
                tamilPorul:
                    "நேராக நிமிர்ந்த தண்டில் கோணாமல் குளிர்ந்த மலர்க்குழல்களைத் தாங்கி நிற்கும் தண்மலரான கற்றாழையைப் போல, அறக்கோணலுக்கு உள்ளம் கூசும் நேர்மையாளர், தற்காலிகக் கைவரவை எண்ணி இகழ்வு தரும் தீய செயல்களை ஒருபோதும் தொட மாட்டார்.",
                meaning:
                    "Rising straight as a plumb line on an unbent green stalk without leaning onto neighboring stems, the cool Aloe blossom embodies upright restraint. Those who shrink back from injustice will never touch disgraceful deeds out of craving for immediate gain."
            },
            {
                kuralNumber: 173,
                line1: "நீர்தேக்கும் பூப்போல் நெடுங்களிப்பு நாடிடுவோர்",
                line2: "ஓர்நொடிக்குத் தீமை கொளார்.",
                tamilPorul:
                    "நீரற்ற கோடையிலும் நீண்ட காலம் உயிர்வாழும் வண்ணம் தன் உள்ளே அமைதியாக நீர்தேக்கிப் பூக்கும் கற்றாழையைப் போல, நிலைத்த நெடுங்களிப்பாகிய பேரின்பத்தை நாடிடுவோர் ஓர்நொடிச் சிற்றின்பத்துக்காகத் தீமை தரும் அறமற்ற செயல்களை ஒருபோதும் கொள்ள மாட்டார்.",
                meaning:
                    "Conserving precious moisture patiently inside its succulent core through night-breathing metabolism rather than squandering sap in brief surface flushes, Aloe invests in enduring survival. Those who aspire toward lasting, higher joy never adopt unrighteous acts for a single fleeting moment's gratification."
            },
            {
                kuralNumber: 174,
                line1: "முள்மடலில் வற்றியும் பூத்தெழல்போல் ஐம்பொறியை",
                line2: "உள்ளாண்டோர் வேட்டலும் இன்று.",
                tamilPorul:
                    "முள் விளிம்பு சூழ்ந்த தன் மடல்களுக்குள் கடும் வறட்சியால் வற்றிய போதும் பிற செடிகளை நாடாமல் தானே பூத்தெழும் கற்றாழையைப் போல, ஐம்பொறிகளையும் உள்ளடக்கி ஆண்ட தூயோர் வறுமையுற்ற பொழுதும் பிறர் பொருளை வேட்கை கொள்ளுதல் இல்லை.",
                meaning:
                    "Even when prolonged drought shrinks its toothed succulent leaves, Aloe draws solely upon its own sealed reserves to raise luminous blooms rather than encroaching on adjacent plants. Those who have mastered their five senses within harbor zero coveting of another's wealth even in the starkest scarcity."
            },
            {
                kuralNumber: 175,
                line1: "மென்குழல் போல்நுணுகி நீள்மதியும் பல்லார்மேல்",
                line2: "புன்னாசை பொங்கின் எவன்.",
                tamilPorul:
                    "நுட்பமாக அமைந்து வான்நோக்கி நேராக நீளும் கற்றாழையின் மென்குழல் கதிரைப் போல நுணுகி விரிந்த நீள்மதி இருந்தாலும், பல்லார் பொருள்மேல் புன்னாசை பொங்கி அறிவற்ற செயல்களைச் செய்தால் அந்த அறிவால் என்ன பயன்?",
                meaning:
                    "Just as Aloe's refined, slender tubular spire derives its entire dignity from disciplined upward alignment without ever sprawling wildly over its neighbors, intelligence depends on restraint. What value remains in a subtle, far-reaching intellect if base greed surges blindly toward others' belongings?"
            },
            {
                kuralNumber: 176,
                line1: "நல்மருந்துப் பூப்போல் அளிவாழ்வோன் வண்மைக்கே",
                line2: "அல்லவை தீட்டினும் மாய்வு.",
                tamilPorul:
                    "சுட்ட புண்களையும் வெப்பத்தையும் ஆற்றும் நல்மருந்துப் பூவாகிய கற்றாழையைப் போல அளியாகிய அருள்நெறியில் வாழ்வோனாயினும், பிறர் வண்மைக்காகிய செல்வத்தின்மேல் ஆசைகொண்டு அல்லவை ஆகிய தீய சூழ்ச்சிகளைத் தீட்டினால் அவன் உள்ளிருந்தே மாய்ந்து அழிவான்.",
                meaning:
                    "Revered across generations for its cooling, burn-soothing gel and gentle medicinal flowers, Aloe collapses swiftly if greedy rot or parasitic decay invades its central stem. Even one standing upon the compassionate path of grace brings about their own ruin if they covet wealth and scheme evil deeds."
            },
            {
                kuralNumber: 177,
                line1: "பொய்ந்நசையால் கூடுநிதி நண்ணேல் முதிர்பொழுதில்",
                line2: "வெய்ய மடற்கசப்பே கூறு.",
                tamilPorul:
                    "பிறர் பொருளை விரும்பும் பொய்ந்நசையால் வந்து கூடும் நிதியை ஒருபோதும் நண்ணாதே; ஏனெனில் அது விளைந்து முதிர்ந்து கனி தரும் பொழுதில், கற்றாழையின் புறத்தோலில் ஊறும் வெய்ய மடற்கசப்பைப் போலத் தீய கசப்புப் பயனையே கூறாகத் தரும்.",
                meaning:
                    "Beneath Aloe's outer rind runs a scorching yellow latex of bitter aloin—sharply distinct from the pure, soothing nectar nurtured patiently inside. Do not reach for wealth assembled through false coveting; when the season of ripening arrives, harsh bitterness alone will be its yield."
            },
            {
                kuralNumber: 178,
                line1: "மங்காத நீர்மடல்போல் ஆக்கம் குறையாமல்",
                line2: "தங்குநெறி வேற்றாசை தீர்வு.",
                tamilPorul:
                    "கடும் வெயிலிலும் தன் ஈரம் வற்றாமல் மங்காத நீர்மடலாகத் திகழ்ந்து பூக்கும் கற்றாழையைப் போல, ஒருவரின் செல்வ ஆக்கம் எக்காலத்தும் குறையாமல் நிலைத்திருக்கும் மெய்யான நெறி பிறருக்கு உரிய பொருளின்மேல் கொள்ளும் வேற்றாசையிலிருந்து தீர்ந்து விலகுவதே ஆகும்.",
                meaning:
                    "Retaining vibrant moisture inside its sealed, non-encroaching foliage through blistering heat without stealing a drop from neighboring soil, Aloe keeps its internal treasury undiminished. The sole safeguard ensuring that one's prosperity never dwindles is complete freedom from coveting what belongs to another."
            },
            {
                kuralNumber: 179,
                line1: "செந்தேன் குழல்நாடும் புள்ளொப்பப் பற்றிலாரை",
                line2: "வந்தணைவாள் செய்யாள் உவந்து.",
                tamilPorul:
                    "வான்நோக்கி அமைதியாக நிற்கும் கற்றாழையின் செந்தேன் குழலைத் தேடித் தேன்சிட்டுப் புள்ளினம் தாமே நாடி வருவதை ஒப்ப, அறம் உணர்ந்து பிறர் பொருள்மேல் பற்றிலாராக வாழும் அறிவுடையோரைத் திருமகளாகிய செய்யாள் தக்க வழி அறிந்து தானே உவந்து வந்தணைவாள்.",
                meaning:
                    "Holding its coral-orange tubular nectar flasks calmly aloft in sequential tiers without straining outward, Aloe effortlessly draws swift sunbirds straight to its blossoms at the exact hour of opening. In the same unforced rhythm, Goddess Fortune discerns the right path and gladly comes to embrace the wise who remain free from grasping desire."
            },
            {
                kuralNumber: 180,
                line1: "வீழ்வளிக்கும் ஓராத பேராசை நேர்க்கதிர்போல்",
                line2: "ஆழ்நிறைவு வாகை தரும்.",
                tamilPorul:
                    "பின்விளைவை ஓராமல் கொள்ளும் பேராசை வாழ்விற்கு அழிவாகிய வீழ்வையே அளிக்கும்; ஆனால் எதனையும் இரக்காமல் தனித்து நிமிர்ந்து நிற்கும் கற்றாழையின் நேர்க்கதிரைப் போலப் பிறர் பொருளை விரும்பாத ஆழ்நிறைவு என்னும் பெருமிதமே மெய்யான வாகை தரும்.",
                meaning:
                    "Unreflecting greed inevitably pulls life down into destruction, whereas Aloe's straight, self-standing floral spire—crowned with ordered tiers of glowing coral-gold blooms drawn purely from inner reserves—wins enduring survival without encroaching on a single neighbor. The quiet majesty of wanting nothing that belongs to others yields lasting victory."
            }
        ]
    },

    
     // ======================================================================
    // CHAPTER 19: புறங்கூறாமை — நந்தியாவட்டை (Kurals 181–190)
    // ======================================================================
    {
        chapterNumber: 19,                      // Automatically loads images/19.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "புறங்கூறாமை — நந்தியாவட்டை",
        chapterTitle: "Not Backbiting (Refraining from Slander) – The Double Crepe Jasmine",
        flowerName: "The Double Crepe Jasmine (நந்தியாவட்டை)",
        tamilSummary:
            "பகல்மணம் பெருமைபேசாது தூய வெள்ளைமலராய் நின்று கோளிலாச் சீர்காட்டி, காம்பினுள் வெண்பால் மறைக்கும் வெண்பூப்போல் கோள்முறுவலின் கொடுமையை உணர்த்தி, கருகி அழுகாமல் தூய்மையோடு சரியும் பூப்போல் கரவுகோள் வாழ்வை விலக்கி, வான்நோக்கும் தூமலர்போல் எதிரே காயினும் முதுகொளித்துப் பேசாமையை நிறுவி, உள்மையம் வரை அடுக்கிதழ்களாய் நிறைந்திருப்பதால் நல்லுரைப்போனின் உள்வெறுமையைக் காட்டி, வெண்பூவில் மாசாய் மறைபிழை வெளிப்படுவதை எச்சரித்து, பசுங்கிளை இணைப்பூப்போல் மகிழ்வாய்ச் சேர்ந்தொழுகிச் சுற்றம் காத்து, உள்ளரும்புபோல் நட்டார் மாசுரைப்போரின் கொடுமையைச் சுட்டி, வெண்பூச்சூழ் ஞாலமும் செம்மைக்கே வம்பளப்போன் சுமைதாங்குவதை உணர்த்தி, விழிதெளிபூ ஒப்ப உள்ளப் பழுதுணரின் ஆவிக்குக் கேடில்லை என்பதை மெய்ப்பிக்கும் நந்தியாவட்டையின் வாழ்வியல் — காணாத இடத்தில் பிறரைப் பழியாத நேர்மையும், தன் குறையை முதலில் காணும் அகப்பார்வையுமே வாழ்வின் மாசற்ற தூய்மை என்பதைக் குறள்கள் 181–190 வழியே நிறுவுகிறது.",
        summary:
            "Across ten verified structural, chemical, branching, and medicinal designs of the Double Crepe Jasmine, Chapter 19 exposes backbiting as a quiet poison that rots both character and community from within. Refraining from slander stands as genuine grace even amid lesser failings (181); smiling smoothly to someone's face while secreting malice behind their back is crueler than open wrongdoing (182); departing cleanly while spotless outweighs surviving through deceitful gossip (183); even blunt, face-to-face sharpness is better than cowardly words whispered behind an absent back (184); mean backbiting instantly unmasks the inner emptiness beneath pious speeches (185); flinging specks at others puts one's own hidden blemishes under stark scrutiny (186); lacking joyful warmth in fellowship tears apart even close kin through bitter words (187); anyone willing to malign intimate companions will spare no cruelty toward strangers (188); the patient earth tolerates a gossip's heavy burden solely out of loyalty to virtue (189); and turning eye-clarifying scrutiny inward to spot one's own faults first would banish harm from human life (190).",
        architecturalArc: [
            {
                range: "181–183",
                phase: "Purity vs. Hidden Sap",
                traits: "Thornless silent daytime white • Bitter milky latex beneath white petals • Spotless shedding before decay"
            },
            {
                range: "184–186",
                phase: "Directness & Scrutiny",
                traits: "Open sky-facing direct bloom • White petals layered to the core • Stark dust contrast on pure white"
            },
            {
                range: "187–189",
                phase: "Kinship & Earth's Load",
                traits: "Paired dichotomous green twigs • Intimate sister buds on one node • Light evergreen shrub vs. heavy dead weight"
            },
            {
                range: "190",
                phase: "Clear Inward Sight",
                traits: "Traditional eye-clarifying blossom turning sharp perception onto one's own faults first"
            }
        ],
        greenThinkingPrinciple:
            "Transparency is nature's cleanest disinfectant—keep your outer face aligned with your inner sap, speak directly in daylight rather than in shadow, protect the paired bonds sharing your branch, and clarify your own vision before judging another's bloom.",
        kurals: [
            {
                kuralNumber: 181,
                line1: "நலம்பேசான் தீய புரிந்திடினும் வெள்ளை",
                line2: "மலரொப்பக் கோளிலான் சீர்.",
                tamilPorul:
                    "பகற்பொழுதில் உரக்க நறுமணம் பரப்பித் தன்னை விளம்பரப்படுத்தாவிட்டாலும் முள்ளோ நஞ்சோ இன்றித் தூய வெள்ளை மலராய் விளங்கும் நந்தியாவட்டையை ஒப்ப, ஒருவன் அறநலம் பேசாதவனாயும் தீய செயல்கள் புரிபவனாயும் இருந்தாலும் புறங்கூறும் கோட்சொல் இல்லாதவன் எனப் போற்றப்படுதல் சிறந்த சீராகும்.",
                meaning:
                    "Unfolding spotless snow-white ruffles through bright daylight without broadcasting heavy perfume—yet carrying neither thorn nor aggressive sting—the Double Crepe Jasmine stands clean in quiet restraint. Even if a person speaks little of virtue and falters into wrong deeds, being known as one completely free from backbiting remains genuine grace."
            },
            {
                kuralNumber: 182,
                line1: "வண்நெறியை வீழ்த்தும் பிழையினும் பால்மறைத்த",
                line2: "வெண்பூப்போல் கோள்முறுவல் வெய்து.",
                tamilPorul:
                    "தூய வெண்மையான நந்தியாவட்டை மலர் தன் காம்பினுள் கசப்பான வெண்பாலை மறைத்து வைத்திருப்பது போல, காணாத இடத்தில் கோட்சொல்லிப் பழித்துவிட்டு நேரில் பொய்ம்முறுவல் பூத்துப் பழகுவது, வளமான அறநெறியை வெளிப்படையாக வீழ்த்திப் பிழை செய்வதைக் காட்டிலும் கொடியதாகும்.",
                meaning:
                    "Beneath the serene, snow-white crepe petals of Tabernaemontana divaricata lies a sharp, bitter milky latex concealed inside its snapped stem. Slandering someone behind their back while greeting them with a smooth, deceitful smile is far crueler and more destructive than openly violating virtue."
            },
            {
                kuralNumber: 183,
                line1: "கரவுகோள் ஓதி இருத்தலின் பூப்போல்",
                line2: "சரிந்திடுதல் நூல்காட்டும் பேறு.",
                tamilPorul:
                    "வஞ்சனையாகக் கரவுகோள் ஓதிப் பொய்ம்மை வாழ்வு வாழ்ந்து கொண்டிருப்பதைக் காட்டிலும், காம்பில் ஒட்டிக் கருகி அழுகாமல் தூய வெண்மையோடு இருக்கும்போதே உதிர்ந்து மண்ணில் சரியும் நந்தியாவட்டைப் பூவைப் போல உயிர் துறந்து சரிந்திடுதலே, அறநூல்கள் காட்டும் மெய்யான நற்பேறாகும்.",
                meaning:
                    "Rather than clinging to the branch until its snow-white ruffles blacken into sour decay, the Double Crepe Jasmine detaches cleanly while still unstained and drops gracefully to the earth. Leaving life cleanly brings the true blessing affirmed by righteous lore, far above continuing to exist through deceitful backbiting."
            },
            {
                kuralNumber: 184,
                line1: "எதிராகத் தூமலர்போல் காயினும் பேசேல்",
                line2: "முதுகொளித்துத் தேராத பேச்சு.",
                tamilPorul:
                    "வானை நேராக எதிர்கொண்டு பூத்து விழிகளுக்குக் குளிர்ச்சி தரும் தூய நந்தியாவட்டை மலரைப் போல, ஒருவரின் முன்னால் நேருக்கு நேர் நின்று இரக்கமின்றி கடுமையாகக் காய்ந்து பேசினாலும் பேசுக; ஆனால் அவர் இல்லாதபோது முதுகுக்குப் பின் ஒளிந்து பின்விளைவு தேராத பழிப்பேச்சை ஒருபோதும் பேசாதே.",
                meaning:
                    "Opening straight toward the sky on upright forks and revered across Tamil tradition as a direct, cooling eye-soothing bloom, Nandhiyavattai never strikes from shadow. Even if you must speak sharply and bluntly straight to a person's face, never hide behind their back to utter reckless, unheeding words in their absence."
            },
            {
                kuralNumber: 185,
                line1: "அடுக்கிதழ்போல் நல்லுரைப்போன் உள்வெறுமை யாவும்",
                line2: "கொடுங்கோளால் தோன்றிடும் மெய்.",
                tamilPorul:
                    "வெளிப்புறம் முதல் உள்மையம் வரை மாசற்ற அடுக்கிதழ்களாய் நிறைந்திருக்கும் நந்தியாவட்டைக்கு மாறாக, புறத்தே இனிய நல்லுரைகளை அடுக்கிப் பேசுவோனின் அகத்துள் இருக்கும் வெறுமை யாவும், அவன் பேசும் கொடுமையான கோட்சொல்லாலேயே உண்மையாய் வெளிப்பட்டுத் தோன்றிவிடும்.",
                meaning:
                    "In the double-flowered Crepe Jasmine, inner stamens transform into pure white layered petals all the way into the heart, leaving no hollow blackness inside; by contrast, outer layers of pious talk cannot mask a vacant core. The entire inner emptiness of one who preaches virtue stands unmistakably exposed the moment mean backbiting escapes their lips."
            },
            {
                kuralNumber: 186,
                line1: "குறைதூற்றின் மற்றவர்தம் வெண்பூவில் மாசாய்",
                line2: "மறைபிழையும் ஆய்ந்தே எழும்.",
                tamilPorul:
                    "தூய வெள்ளை நந்தியாவட்டை இதழ்களின் மேல் படும் சிறிய தூசி மாசு எளிதில் தனியே பிரிந்து தெரிவது போல, மற்றவர்களின் குறைகளைத் தூற்றிப் பேசினால், அங்ஙனம் பேசுவோனின் மறைந்த பிழைகளும் பிறரால் நுட்பமாக ஆராயப்பட்டு வெளிப்படையாக எழுந்து நிற்கும்.",
                meaning:
                    "Across the luminous snow-white ruffles of the Double Crepe Jasmine, even a solitary speck of dark grit stands out instantaneously in unforgiving contrast. Whoever broadcasts the faults of others behind their back ensures that their own carefully concealed flaws will be searched out and lifted into plain view."
            },
            {
                kuralNumber: 187,
                line1: "பசுங்கிளைப்பூ போல்மகிழ்வாய் சேர்ந்தொழுகல் கல்லார்",
                line2: "கசப்புரையால் சுற்றம் அறுப்பு.",
                tamilPorul:
                    "பசுமையான இணைக்கிளைகளில் தோழமை போல ஒன்றோடொன்று இணைந்து மலர்ந்து மாலையில் மென்மணம் பரப்பும் நந்தியாவட்டைப் பூவைப் போல, பிறர் உள்ளம் மகிழும்படி இனிமையாகச் சேர்ந்தொழுகக் கல்லாதவர், கசப்புரைகளாகிய கோட்சொற்களால் தம் நெருங்கிய சுற்றத்தாரையும் அறுத்துப் பிரித்துவிடுவர்.",
                meaning:
                    "Earning its botanical name divaricata from its paired, dichotomous green branches where blossoms unfold side-by-side in gentle evening harmony, the plant thrives through intact companionship. Those who never learn to nurture joyful, warm fellowship end up severing even their closest kin through bitter, divisive gossip."
            },
            {
                kuralNumber: 188,
                line1: "உள்ளரும்பு போல்நட்டார் மாசுரைக்கும் பான்மையோர்",
                line2: "தள்ளியோர்பால் செய்வது யாது.",
                tamilPorul:
                    "விரிந்த நந்தியாவட்டைப் பூவின் அருகிலேயே ஒட்டி உறையும் இளம் உள்ளரும்பு போலத் தம்மோடு நெருங்கிப் பழகிய நட்டாரின் மாசுகளையும் வெளிப்படுத்தி உரைக்கும் இயல்புடையோர், தமக்குத் தொடர்பின்றித் தள்ளியிருக்கும் அயலாரிடத்து எத்தகைய தீமைகளைத்தான் செய்ய மாட்டார்?",
                meaning:
                    "Nestled tightly beside the open ruffled bloom on the very same green node sit tender sister buds sharing one sap line—any blight that attacks its own intimate neighbor spares nothing beyond. Those whose ingrained habit is to broadcast the faults of their closest intimates—what harm will they stop short of inflicting upon distant strangers?"
            },
            {
                kuralNumber: 189,
                line1: "செம்மைக்கே வெண்பூச்சூழ் ஞாலமும் நீங்கினோர்",
                line2: "வம்பளப்போன் தாங்கும் சுமை.",
                tamilPorul:
                    "தன்னைச் சிதைக்காமல் மென்மையாய் வேரூன்றி ஆண்டுதோறும் குளிர்வெண்மை பூக்கும் நந்தியாவட்டை சூழ்ந்த இப்புவியும், நேரில் நில்லாமல் நீங்கிச் சென்றவரைப் பற்றிப் பின்னால் வம்பளந்து தூற்றுவோனின் பாரத்தைத் தாங்குவது, தன் இயல்பான செம்மையாகிய அறநெறி ஒன்றிற்காகவே ஆகும்.",
                meaning:
                    "Graced by evergreen shrubs like Nandhiyavattai that root gently in ordinary earth and repay the soil with light, cooling white blooms year-round, our patient planet asks little in return. That same earth endures the dead weight of one who waits for others to depart before wagging a malicious tongue solely out of steadfast loyalty to righteousness."
            },
            {
                kuralNumber: 190,
                line1: "விழிதெளிபூ ஒப்ப அயல்தவறாய் உள்ளப்",
                line2: "பழுதுணரின் ஆவிக்கேன் கேடு.",
                tamilPorul:
                    "கண்களின் கலக்கத்தையும் வெப்பத்தையும் நீக்கித் தெளிவான பார்வை வழங்கும் விழிதெளிபூவான நந்தியாவட்டையை ஒப்ப, அயலாரின் தவறுகளைக் கூர்ந்து காண்பது போலவே தம் உள்ளகப் பழுதுகளையும் ஒவ்வொருவரும் தெளிவாக உணர வல்லாராயின், இவ்வுலகில் வாழும் உயிர்களுக்கு எவ்விதக் கேடும் ஏன் நேரும்?",
                meaning:
                    "Celebrated across classical Tamil medicine as an eye-clarifying blossom whose translucent white petals let light reveal every delicate inner crease, Nandhiyavattai invites crystal-clear self-inspection. If human beings perceived their own inner faults as sharply as they spot the failings of strangers, what harm could ever befall living souls?"
            }
        ]
    },

    // ======================================================================
    // CHAPTER 20: பயனிலசொல்லாமை — நெற்பூ (Kurals 191–200)
    // Completes Iyal 02: இல்லறவியல் (Illaraviyal — 20 Chapters • 200 Kurals)
    // MILESTONE: 200 / 1,330 KURALS COMPLETED!
    // ======================================================================
    {
        chapterNumber: 20,                      // Automatically loads images/20.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "பயனிலசொல்லாமை — நெற்பூ",
        chapterTitle: "Refraining from Vain Speech – The Paddy Blossom",
        flowerName: "The Paddy Blossom (நெற்பூ)",
        tamilSummary:
            "பகட்டு இதழ்களின்றி அரிசி மணி விளைவிக்க மட்டுமே மலர்ந்து, வெண்தாது போல் அளவறிந்து ஒடுங்கி, கூர்மடலில் சுருங்கி அமைந்து, கருவுற்றவுடன் பசுமடலை இறுக மூடி, மணி நிறைந்த நெற்கதிராய்த் தலைதாழ்ந்து மாண்பு பெற்று, வெறும் உமிக்கதிர் போல் கோதாகாமல், மென்மையற்ற கதிர்சுணையாயினும் மணி காக்கும் பயன் தந்து, வண்ண-மண வீணின்றி விளைநெற்பூவாய் நுண்பொருள் நோக்கி, உரிய வேளையில் துல்லியமாகக் கூம்பும் பசுமடலாய் விழிப்புக் காத்து, ஆரவாரமின்றி உலகை ஊட்டும் மென்னெற்பூவாய் வளமுடையவற்றையே வழங்கும் நெற்பூவின் வாழ்வியல் — பொருளும் பயனும் நிறைந்த சொற்களை மட்டுமே பேசுவதும், வெற்றுப் பேச்சை முற்றிலும் தவிர்ப்பதுமே அறிவுடையோரின் மெய்யான முதிர்ச்சி என்பதைக் குறள்கள் 191–200 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified floral, structural, and pollination designs of the Paddy Blossom, Chapter 20 proves that verbal restraint is the foundation of meaningful impact. Fruitless chatter disgusts listeners and invites universal scorn (191); unrestrained empty speech in an assembly is crueler than harming a close friend (192); sprawling hollow talk proclaims the speaker's own lack of inner worth (193); uncultured idle talk in public erodes duty and cuts off every blessing (194); even noble character loses both dignity and eminence when paired with empty speech (195); one who delights in barren chatter is not a true human being, but hollow husk among mankind (196); purposeful bluntness—like protective bristles on a rice husk—far outweighs smooth vanity, making refraining from empty speech true grace (197); discerning minds channel energy strictly into substantial worth and never touch fruitless utterance (198); spotless clarity never slips into empty words even in an unwary moment (199); and the closing rule stands unmistakable: speak only words that ripen into nourishment, and leave hollow speech behind forever (200).",
        architecturalArc: [
            {
                range: "191–193",
                phase: "Zero Vanity & Economy",
                traits: "Petal-less grain-focused bloom • Six brief morning anthers • Compact pointed glumes with zero bloat"
            },
            {
                range: "194–196",
                phase: "Sealing, Weight & Husk",
                traits: "Tight post-anthesis husk lock • Grain-heavy bow vs. barren stalk • Empty wind-blown husk vs. solid rice"
            },
            {
                range: "197–199",
                phase: "Purpose & Vigilance",
                traits: "Protective rough husk bristles • 100% energy to grain over pigment • Exact morning closing without lapse"
            },
            {
                range: "200",
                phase: "The Harvest Law",
                traits: "Delicate petal-less blossom converting pure discipline into world-sustaining nourishment"
            }
        ],
        greenThinkingPrinciple:
            "Nature never wastes energy on noise—strip away vanity, invest every ounce of breath into purposeful nourishment, seal your boundaries once the work is done, and let your words ripen into harvest rather than empty husk.",
        kurals: [
            {
                kuralNumber: 191,
                line1: "நெல்மலர் போல்விளையா வீண்பேச்சு காய்வூட்ட",
                line2: "தொல்லுலகம் ஏசும் நிலை.",
                tamilPorul:
                    "பகட்டு இதழ்களோ வீண் ஆரவாரமோ இன்றி அரிசி மணியை விளைவிக்க மட்டுமே அமைதியாக மலரும் நெல்மலரைப் போல் எவ்விதப் பயனும் விளையாத வீண்பேச்சு கேட்போர்க்குக் காய்வு என்னும் வெறுப்பூட்டினால், இத்தொல்லுலகம் முழுதும் அதனை ஏசி இகழும் நிலை உண்டாகும்.",
                meaning:
                    "Engineered with zero decorative petals and opening briefly solely to form sustaining rice grain, the paddy blossom never wastes a moment on empty display. When barren, idle speech devoid of fruit breeds disgust among listeners, the entire world turns to scorn the speaker."
            },
            {
                kuralNumber: 192,
                line1: "வெண்தாது போலொடுங்கா மன்றிடை வீண்மொழிதல்",
                line2: "நண்பர்க்குத் தீங்கின் கொடிது.",
                tamilPorul:
                    "காலைப் பொழுதில் சில நாழிகை மட்டுமே மென்மையாக வெளிப்பட்டுக் கருவுற்றவுடன் அளவறிந்து ஒடுங்கும் நெற்பூவின் வெண்தாது போல் அடக்கம் இன்றி, பலர் கூடிய மன்றிடையில் வீண்மொழிகளைப் பேசுதல், நெருங்கிய நண்பர்க்குத் தீங்கு செய்வதைக் காட்டிலும் கொடியதாகும்.",
                meaning:
                    "Extending six delicate white anthers briefly into the morning air for under two hours before retracting and sealing shut cleanly, the rice floret obeys strict restraint. Uttering unrestrained, fruitless words before a public assembly is even crueler and worse than inflicting harm upon close friends."
            },
            {
                kuralNumber: 193,
                line1: "கூர்மடல் போல்சுருங்கா நீண்ட வறுங்கிளவி",
                line2: "சீரில்லான் என்றோதும் சான்று.",
                tamilPorul:
                    "விரிந்த பகட்டின்றி அரிசி மணிக்குத் தக்க அளவில் சுருங்கி அமைந்த நெற்பூவின் கூர்மடலைப் போல் சுருங்காமல், மிகைப்படுத்தி நீண்ட வறுங்கிளவியாகிய வெற்றுப் பேச்சைப் பேசுவது, பேசுபவன் அறச்சீர் இல்லாதவன் என்று உலகிற்குத் தானே அறிவிக்கும் சான்றாகும்.",
                meaning:
                    "Wrapped tightly inside two pointed, minimal green glumes sized strictly to hold a single kernel with zero bloated excess, the paddy bloom embodies economy of form. Sprawling, drawn-out empty speech serves as self-proclaimed proof that the speaker lacks inner equity and worth."
            },
            {
                kuralNumber: 194,
                line1: "மடல்மூடா நெற்போல் அவைநடு வம்பு",
                line2: "கடன்மாயப் பேறும் அறும்.",
                tamilPorul:
                    "மகரந்தச் சேர்க்கை முடிந்த பின்னும் தன் பசுமடலை இறுக மூடாமல் திறந்து கிடக்கும் நெற்பூ காற்றிலும் மழையிலும் கரைந்து மணியாகாமல் சிதைவது போல, பலர் கூடிய அவையின் நடுவே பேசும் பண்பற்ற வம்புப் பேச்சு அறக்கடனை மாய்த்து வாழ்வின் நற்பேற்றையும் அறுத்துவிடும்.",
                meaning:
                    "Once pollinated, the paddy spikelet must lock its green lemma and palea tightly shut—any floret that gapes open carelessly invites rain, blight, and sterility instead of harvest. Uncultured, fruitless chatter spoken amid an assembly erodes righteousness and severs every enduring blessing."
            },
            {
                kuralNumber: 195,
                line1: "நெற்கதிர் போல்நிறையா வீணுரையால் மாண்பொடு",
                line2: "நற்குணத்தார் மேன்மை கெடும்.",
                tamilPorul:
                    "உள்ளே மணி நிறைந்த நெற்கதிர் பணிவுடன் தலைதாழ்ந்து உயர்வு பெறுவது போலப் பொருளால் நிறையாத வீணுரையைப் பேசினால், உயர்ந்த நற்குணத்தார் ஆயினும் அவர்தம் மாண்போடு உலகம் போற்றும் மேன்மையும் கெட்டு மறையும்.",
                meaning:
                    "A rice panicle earns its iconic harvest grace only when packed heavy with solid kernels; an empty stalk stands stiff, barren, and stripped of honor. Even for those blessed with noble character, uttering hollow speech devoid of substance destroys both their dignity and their eminence."
            },
            {
                kuralNumber: 196,
                line1: "அமைவிலா வம்புவப்போன் மானுடன் அல்லன்",
                line2: "உமிக்கதிர் போல்மாந்தர் கோது.",
                tamilPorul:
                    "ஒழுங்கும் அமைதியும் இன்றி வெற்று வம்புப் பேச்சையே பெரிதும் உவந்து போற்றுவோனை உண்மையான மானுடன் என்று அழைக்காதே; உள்ளே அரிசி மணி இல்லாத வெறும் உமிக்கதிரைப் போல அவனை மாந்தருள் கோது என்றே கொள்க.",
                meaning:
                    "During threshing, a single puff of village breeze separates solid grain from hollow, kernel-less rice husks that carry weightless emptiness inside. Never count someone who revels in unrestrained idle chatter as a true human being—call them mere empty husk among humankind."
            },
            {
                kuralNumber: 197,
                line1: "கதிர்சுணை போற்கடுமை கூறினும் ஆகும்",
                line2: "மதியுடையோர் வீண்கடிதல் சீர்.",
                tamilPorul:
                    "நெற்கதிரின் புறமடலில் உள்ள நுண்ணிய கதிர்சுணை தொடுவதற்கு மென்மையின்றிச் சற்றுக் கடுமையாக இருந்தாலும் உள்ளிருக்கும் மணியைப் பாதுகாக்கும் பயனுடையதாகத் திகழ்வது போல, பயனுள்ள கடுமையான சொற்களைக் கூறினாலும் அது ஏற்கத் தக்கதாகும்; தெளிந்த மதியுடையோர் வீண்பேச்சைக் கடிந்து விலக்குதலே மெய்யான சீராகும்.",
                meaning:
                    "Lined along its green husk ridges with microscopic rough silica bristles that feel prickly to bare skin yet serve the vital duty of shielding the forming grain from pests, the paddy floret favors utility over flattery. Even blunt, unvarnished speech with real purpose is permissible—for the wise, discarding fruitless talk altogether is true grace."
            },
            {
                kuralNumber: 198,
                line1: "விளைநெற்பூ போல்மேலாம் நுண்பொருள் ஓர்வோர்",
                line2: "வளமிலாக் கூற்று தொடார்.",
                tamilPorul:
                    "வெறும் வண்ணத்திற்கோ மணத்திற்கோ தன் சத்தைச் சிதறவிடாமல் உலகை ஊட்டும் மணி விளைவிக்க மட்டுமே பூக்கும் விளைநெற்பூவைப் போல, மேலான நுண்பொருளை ஆராய்ந்து உணரும் அறிவுடையோர் பெருவளம் இல்லாத வெற்றுக் கூற்றை ஒருபோதும் தொட மாட்டார்.",
                meaning:
                    "Refusing to squander sunlight or moisture on showy pigments or sweet nectar, the rice blossom directs 100% of its living energy into starch-rich sustenance that keeps civilizations alive. Those who discern rare, elevated worth follow that exact discipline—never touching words devoid of substantial benefit."
            },
            {
                kuralNumber: 199,
                line1: "பசுமடல் கூம்பல்போல் வெற்றுரை சோர்ந்தும்",
                line2: "கசடற்ற நோக்கோர் கொளார்.",
                tamilPorul:
                    "தனக்குரிய காலை வேளையில் மட்டும் விரிந்து பணியை முடித்த கணத்திலேயே துல்லியமாகக் கூம்பி மூடிக்கொள்ளும் நெற்பூவின் பசுமடலைப் போல, மயக்கமாகிய கசடற்ற தெளிவான நோக்கினர் தம்மை மறந்து சோர்ந்த பொழுதிலும் பொருளற்ற வெற்றுரையைக் கொள்ள மாட்டார்.",
                meaning:
                    "Opening strictly inside its brief morning window and snapping its fresh green husks shut the instant fertilization completes, the paddy flower never stays carelessly ajar for even an unwary hour. Those possessing spotless vision free from delusion never adopt empty, meaningless speech even in a lapse of attention."
            },
            {
                kuralNumber: 200,
                line1: "மென்னெற்பூ போல வளமுடைய பேசுக",
                line2: "புன்மொழி பேசல் ஒழி.",
                tamilPorul:
                    "ஆரவாரமின்றித் தூய விளைச்சலை மட்டும் வழங்கும் மென்னெற்பூவைப் போல, கேட்போர்க்கும் உலகிற்கும் பயன் தரும் வளமுடைய சொற்களையே பேசுக; எவ்விதப் பயனும் தராத புன்மொழிகளைப் பேசுவதை முற்றிலும் ஒழித்துவிடுக.",
                meaning:
                    "Quiet, petal-less, and brief, the delicate paddy blossom speaks only one language to the earth—converting sun, soil, and water into nourishing harvest without a syllable of waste. Speak only words that ripen into living fruit; cease uttering hollow, barren speech altogether."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 21: தீவினையச்சம் — பவளமல்லி (Kurals 201–210)
    // ======================================================================
    {
        chapterNumber: 21,                      // Automatically loads images/21.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "தீவினையச்சம் — பவளமல்லி",
        chapterTitle: "Dread of Evil Deeds – The Night-Flowering Coral Jasmine",
        flowerName: "The Night-Flowering Coral Jasmine (பவளமல்லி)",
        tamilSummary:
            "பகல் வெப்பம் விலகி இரவின் குளிரில் மட்டுமே மலர்ந்து மேலோரின் வெருட்சியைக் காட்டி, கனல்நிறக் குழலைத் தூய வெண்ணிதழ்க்குள் அடக்கி அனலினும் பாவம் தவிர்க்க உணர்த்தி, முள்ளில்லாத் தண்மலராய் மாற்றார்க்கும் இன்னாமை செய்யாத் தெள்மதியாகி, எவரும் காணாத காரிருளிலும் நெறிபிறழாமல் நின்று நேர்நெறியின் ஆற்றலை மெய்ப்பித்து, கடுநிலத்திலும் பிறர் கெடாமல் பூத்து வறுமையால் தீமை தொடராப் பண்பாகி, பச்சிலைசூழ் தூமலராய் நச்சுவினை விலக்கி, அந்திப்பூவாய் வெப்பம் தப்பினும் வந்தொட்டும் குற்றம் அழிப்புத் தருவதை எச்சரித்து, வீழ்மலர் தன் வேர்த்தடம் நீங்காது சேர்வது போல் வஞ்சகரின் சூழ்சாயல் இறப்பைக் காட்டி, இதழ்காக்கும் பூப்போல் தமதுயிர் பேணிச் சதிவினை எள்ளும் அணுகாமல் விலக்கி, முறைதவறா வெண்மலராய் மண்வீழ்ந்தும் மாசுபடாமல் குறையிலா மெய்ம்மையை நிறுவும் பவளமல்லியின் வாழ்வியல் — எவரும் காணாத இருளிலும் தீமையை நெருப்பினும் பெரிதாக அஞ்சி விலகுவதே அழிவற்ற வாழ்வின் கவசம் என்பதைக் குறள்கள் 201–210 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified nocturnal, structural, and abscission designs of the Night-Flowering Coral Jasmine, Chapter 21 establishes the dread of evil not as timidity, but as moral vigilance that keeps life uncorrupted. Noble hearts shrink from the intoxicating delusion of wrongdoing while the base feel no hesitation (201); because evil yields only ruin, it must be dreaded and shunned more fiercely than fire (202); refraining from harming even bitter adversaries stands as the highest clear wisdom (203); never plot another's harm even forgetfully in unseen darkness, lest Righteousness itself plot your ruin (204); never pursue evil pleading scarcity, for doing so only multiplies poverty again (205); those who wish to stay free from affliction never touch venomous deeds toward anyone (206); one may escape every external enemy, yet the guilt of evil deeds clings relentlessly to destroy (207); ruin drops straight onto evildoers like their own inseparable shadow (208); anyone who genuinely loves their own life must never approach even a sesame-seed's share of deceitful evil (209); and one who refuses to swerve into tainted deeds stands completely immune to ruin (210).",
        architecturalArc: [
            {
                range: "201–203",
                phase: "Vigilance & Non-Harm",
                traits: "Nocturnal dread of scorching sun • Flame-orange tube bounded in cool white • Thornless medicinal gentleness"
            },
            {
                range: "204–206",
                phase: "Unseen Purity & Restraint",
                traits: "Midnight rhythm where no eye watches • Clean blooming in lean dry earth • Green-cupped venomless bloom"
            },
            {
                range: "207–209",
                phase: "Consequence & Self-Love",
                traits: "Escaping outward heat vs. inner blight • Dawn petals dropping right onto parent roots • Detaching before sun-scorch"
            },
            {
                range: "210",
                phase: "Unstained Immunity",
                traits: "Unswerving night rhythm honored as spotless even upon touching the earth"
            }
        ],
        greenThinkingPrinciple:
            "True integrity is unwavering alignment with natural law—every human-induced intrusion against the living world strikes directly at the very root of sustainability and continuity; just as every fallen bloom drops straight back onto its own roots, no ecological harm ever escapes consequence, and refusing to align with nature inevitably turns nature's own law into our ruin.",
        kurals: [
            {
                kuralNumber: 201,
                line1: "பவளம்போல் மேலோர் வெருள்வர் கயவர்",
                line2: "அவலமயல் நாணல் இலர்.",
                tamilPorul:
                    "சுடும் பகல் வெப்பத்தைக் கண்டு விலகி இரவின் குளிரில் மட்டுமே மலரும் பவளமல்லிப் பூவைப் போல, உயர்ந்த மேலோர் தீமை என்னும் அவலமயலைக் கண்டு உள்ளம் வெருள்வர்; ஆனால் கீழான கயவர் அத்தீமையின் மயக்கத்திற்குச் சிறிதும் நாணுவது இல்லை.",
                meaning:
                    "Engineered to shun scorching daytime glare and unfold strictly in cool nocturnal stillness, the Coral Jasmine models refined sensitivity to harm. Just so, noble souls shrink in deep dread from the arrogant delusion of evil deeds, whereas the base feel no shame or hesitation before it."
            },
            {
                kuralNumber: 202,
                line1: "கனல்விலக்கும் வெண்பூப்போல் மாய்வீனும் பாவம்",
                line2: "அனலினும் கூசித் தவிர்.",
                tamilPorul:
                    "தன் மையக் குழலில் கனல்நிறம் இருந்தும் அதனைத் தூய வெண்ணிதழ்க்குள் அடக்கிச் சுடும் பகல் வெப்பத்தை விலக்கும் பவளமல்லி வெண்பூவைப் போல, அழிவாகிய மாய்வை மட்டுமே ஈனும் பாவச் செயல்களை எரியும் அனலைக் காட்டிலும் பெரிதும் கூசித் தவிர்த்துவிடுக.",
                meaning:
                    "Containing its blazing flame-orange tubular core strictly within cool, unblemished white petals while detaching cleanly before fiery sunrise heat arrives, the blossom treats scorching excess with instant vigilance. Because evil deeds generate nothing but ruin, shrink from them and shun them more fiercely than fire itself."
            },
            {
                kuralNumber: 203,
                line1: "முள்ளில்லாத் தண்மலர்போல் மாற்றார்க்கும் இன்னாமை",
                line2: "தெள்மதியில் ஆற்றாமை மேல்.",
                tamilPorul:
                    "சொரசொரப்பான இலைகளையும் கடுஞ்சூழலையும் கொண்டிருந்தும் ஒரு முள்கூட இல்லாமல் குளிர்ந்த நறுமணமும் மருந்தும் வழங்கும் தண்மலரான பவளமல்லியைப் போல, தம்மைப் பகைக்கும் மாற்றார்க்கும் இன்னாமை ஆற்றாமல் இருத்தலே தெளிந்த மதிகளுள் எல்லாம் மேலானதாகும்.",
                meaning:
                    "Completely devoid of thorns or stinging defenses—and prized across traditional medicine for cooling fever and soothing affliction even when plucked or bruised—the gentle blossom never returns harm. Among all forms of clear wisdom, the very highest is refraining from inflicting evil even upon bitter adversaries."
            },
            {
                kuralNumber: 204,
                line1: "காரிருட்பூப் போல்சோர்ந்தும் மற்றோர்க்குத் தீங்கெண்ணேல்",
                line2: "நேர்நெறியே எண்ணுமவன் மாய்ப்பு.",
                tamilPorul:
                    "எவரும் காணாத காரிருளிலும் தன் தூய இயற்கை நெறி பிறழாமல் மலரும் இரவுப் பூவான பவளமல்லியைப் போல, மறந்து சோர்ந்த பொழுதிலும் மற்றோர்க்குத் தீங்கு விளைவிக்க எண்ணாதே; அங்ஙனம் எண்ணினால் நேர்நெறியாகிய அறமே எண்ணிய அவனது மாய்ப்பை எண்ணும்.",
                meaning:
                    "Unfolding in pitch-black midnight stillness where no human observer stands watch, Nyctanthes arbor-tristis obeys nature's spotless rhythm without a single hidden lapse. Even in an unguarded moment of forgetfulness, never plot harm against another—for Righteousness itself will devise the ruin of the schemer."
            },
            {
                kuralNumber: 205,
                line1: "கடுநிலப்பூப் போலன்றி ஏழ்மையால் தீமை",
                line2: "தொடரின் வறுமை மிகும்.",
                tamilPorul:
                    "வறண்ட கடுநிலத்திலும் பிற செடிகளைக் கெடுக்காமல் தன் ஆற்றலால் வளமாகப் பூத்தெழும் பவளமல்லிப் பூவைப் போலன்றி, வறுமையின் ஏழ்மையைக் காரணம் காட்டித் தீமையைத் தொடர்ந்து செய்தால், அவனது வறுமை மீண்டும் பெருகி மிகும்.",
                meaning:
                    "Thriving cleanly along lean, dry red-earth margins without turning parasitic or draining neighboring plants, the Coral Jasmine proves that scarcity never justifies predation. Unlike this self-contained bloom, anyone who pursues evil deeds pleading poverty will only find their destitution returning deeper than before."
            },
            {
                kuralNumber: 206,
                line1: "பச்சிலைசூழ் தூமலர்போல் துன்பம் விரும்பாதார்",
                line2: "நச்சுவினை யார்க்கும் தொடார்.",
                tamilPorul:
                    "பச்சைப் புல்லிகளும் இலைகளும் சூழ்ந்து காக்க நஞ்சோ முள்ளோ இன்றிப் பொலியும் தூமலரான பவளமல்லியைப் போல, துன்பம் தம்மை வந்து தாக்குவதை விரும்பாதோர் நச்சுவினை போன்ற கொடிய செயல்களை எவர்க்கும் ஒருபோதும் தொட மாட்டார்.",
                meaning:
                    "Cradled safely amid clusters of fresh green calyx cups and leaves without secreting venom or scorching a single visiting moth, the spotless white flower invites no retaliation from its habitat. Those who do not wish painful affliction to strike their own lives will never touch venomous evil deeds against anyone."
            },
            {
                kuralNumber: 207,
                line1: "அந்திப்பூ தப்பல்போல் எவ்விகலும் மீண்டிடுவர்",
                line2: "வந்தொட்டும் குற்றம் அழிப்பு.",
                tamilPorul:
                    "பகலின் கடும் வெப்பத்திலிருந்தும் புறப்பகையிலிருந்தும் அந்திப் பொழுதில் மலர்ந்து விடியலில் உதிர்வதால் தப்பிப் பிழைக்கும் பவளமல்லியைப் போல, புறத்தே உண்டாகும் எவ்வகை இகலிலிருந்தும் ஒருவர் மீண்டிடுவர்; ஆனால் அகத்தே வந்து ஒட்டும் குற்றவினை அவரை விடாமல் தொடர்ந்து அழித்துவிடும்.",
                meaning:
                    "Escaping midday desiccation and daytime raiders by blooming after dusk and detaching cleanly before dawn, the night blossom avoids outside threats—yet internal blight inside its own sap cannot be outrun. One may survive and escape every external enmity, but the guilt of one's own evil deeds clings relentlessly and brings inevitable destruction."
            },
            {
                kuralNumber: 208,
                line1: "வீழ்மலர் வேர்த்தடம் நீங்காது வஞ்சகர்",
                line2: "சூழ்சாயல் ஒக்கும் இறப்பு.",
                tamilPorul:
                    "விடியலில் காம்பிலிருந்து உதிர்ந்து வீழும் பவளமல்லி மலர் வேறெங்கும் சிதறாமல் தன் தாய்மரத்தின் வேர்த்தடத்தை நீங்காமல் அதன் அடியிலேயே சேர்வதைப் போல, வஞ்சகரின் அழிவாகிய இறப்பு அவரையே விடாமல் சூழ்ந்து நிற்கும் தன் சாயலை ஒத்து உடன்வரும்.",
                meaning:
                    "Detaching silently at daybreak, every falling Coral Jasmine drops straight onto the exact root-footprint beneath its own parent canopy, never drifting free from its source. In that exact inescapable law, destruction clings to evildoers like their own inseparable shadow following every step."
            },
            {
                kuralNumber: 209,
                line1: "இதழ்காக்கும் பூப்போல் தமதுயிர் பேணின்",
                line2: "சதிவினை எள்ளும் உறேல்.",
                tamilPorul:
                    "சுடும் வெயிலில் வாடிக் கருகும் முன்பே தூய்மையோடு உதிர்ந்து தன் வெண்ணிதழின் நலத்தைக் காக்கும் பவளமல்லிப் பூவைப் போல, ஒருவர் தம் உயிர்நலத்தை உண்மையாகப் பேண விரும்பினால், சதிவினை ஆகிய தீமையின் பக்கம் எள்ளளவும் நெருங்கி உறவு கொள்ளாதே.",
                meaning:
                    "Shedding cleanly while still crisp and luminous rather than staying attached to scorch and blacken in harsh sunlight, the blossom fiercely safeguards its own pristine integrity. If you genuinely cherish and protect your own life, never draw near even a sesame-seed's share of deceitful evil."
            },
            {
                kuralNumber: 210,
                line1: "முறைதவறா வெண்மலர்போல் மாசுவினை ஆற்றான்",
                line2: "குறையிலான் மெய்ம்மையாய்க் காண்.",
                tamilPorul:
                    "தன் இரவு மலர்ச்சி முறைமையிலிருந்து எக்காலத்தும் தவறாமல் மண்ணில் வீழ்ந்த பின்பும் மாசுபடாத தூய வெண்மலரான பவளமல்லியைப் போல, அறவழி பிறழ்ந்து மாசுவினை ஆற்றாதவன் எவ்வித அழிவும் குறையும் இல்லாதவன் என்பதை மெய்ம்மையாய் உணர்ந்து காண்க.",
                meaning:
                    "Never straying from its appointed twilight rhythm—and revered across Tamil tradition as the rare flower that stays wholly unstained even after falling onto the earth—the Coral Jasmine matures clean seeds in unbroken wholeness. Behold this certainty: whoever refuses to swerve into tainted wrongdoing stands utterly immune to ruin."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 22: ஒப்புரவறிதல் — வேப்பம்பூ (Kurals 211–220)
    // ======================================================================
    {
        chapterNumber: 22,                      // Automatically loads images/22.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "ஒப்புரவறிதல் — வேப்பம்பூ",
        chapterTitle: "Duty to Society (Benevolence) – The Neem Blossom",
        flowerName: "The Neem Blossom (வேப்பம்பூ)",
        tamilSummary:
            "ஒரு துளிப் பாசனமும் கைம்மாறும் நாடாமல் கோடை வெப்பத்தில் பூத்து முகிலொப்ப நற்பாங்கு காட்டி, கடுமண்ணில் ஆழ வேரூன்றித் திரட்டிய தேனைச் சான்றோர் துணையாக்கி, பார்மிசையும் வானகத்தும் ஈடற்ற வண்மையாகி, தன்னலமின்றிப் பொதுமை நல்கி மெய்யான ஆவியுளோனாய்த் திகழ்ந்து, மென்பூத்தேன் பொங்கும் குளம்புனல்போல் மன்பதை காக்கும் வளமாகி, சிற்றூர் நடுவே பூத்துக் கனிந்து நற்குணத்தான் கைசேர் நிதியாகி, எள்ளளவும் பொய்க்காமல் பிணிநீக்கும் பூத்தருவாய் வள்ளல் வயஞ்சேரும் சீராகி, கடுவேனில் வற்றுங்காலிலும் ஈகை விடாத வடுவற்ற நோக்காகி, இதழ்மலரா நிலையையே ஏழ்மையாய் உணரும் அளிமனமாகி, இழப்பெனினும் தண்வேம்புபோல் தனையீந்து வாங்கத்தக்க உதவும் பாங்கை நிறுவும் வேப்பம்பூவின் வாழ்வியல் — எவ்விதப் பிரதிபலனும் எதிர்பாராமல் சமூகத்திற்கு மருந்தாகவும் நிழலாகவும் உதவும் பெருந்தன்மையே மெய்யான வாழ்வும் செல்வமும் என்பதைக் குறள்கள் 211–220 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified seasonal, communal, and medicinal designs of the Neem Blossom, Chapter 22 reveals social duty not as reluctant charity, but as the unconditional generosity that keeps communities healthy and alive. True benevolence expects no repayment, just as the earth can never repay the rain-cloud (211); wealth gained through deep, patient effort exists solely to support the worthy (212); nothing on earth or in heaven surpasses selfless social duty (213); only one who lives in communal harmony truly breathes with life while the self-absorbed stand among the dead (214); the prosperity of a wise guardian of humanity brims open to all like a freshwater village pond (215); wealth in gracious hands blesses everyone within easy reach like a fruiting Neem right inside the village (216); wealth entrusted to a magnanimous soul heals unfailingly in every part like nature's village pharmacy (217); duty-centered minds never abandon giving even during dry seasons of scarcity (218); for a compassionate heart, true poverty means only the inability to help when needed (219); and even if benevolence should cost personal loss, it is noble enough to purchase at the price of oneself (220).",
        architecturalArc: [
            {
                range: "211–213",
                phase: "Unconditional Law",
                traits: "Zero-irrigation summer blooming • Deep taproot sap converted to bee nectar • Sacred earth-and-sky fragrance"
            },
            {
                range: "214–216",
                phase: "Living Commons",
                traits: "Ecosystem-serving vitality • Nectar-brimming panicles & village pond • Unfenced roadside village flowering"
            },
            {
                range: "217–219",
                phase: "Unfailing Healing",
                traits: "Whole-tree village pharmacy (flower to root) • Blooming straight through April drought • Blooming as true richness"
            },
            {
                range: "220",
                phase: "Selfless Expenditure",
                traits: "Cooling drifts of blossoms spent freely for community renewal regardless of personal cost"
            }
        ],
        greenThinkingPrinciple:
            "Nature's economy runs on unreckoned regeneration rather than transactional debt—just as the rain-cloud and the village Neem pour cooling shade, clean air, nectar, and healing freely into the dry season without billing the earth, human prosperity achieves true ecological sustainability only when wealth circulates back to nourish, heal, and regenerate the living community that sustains us.",
        kurals: [
            {
                kuralNumber: 211,
                line1: "வேம்புப்பூ போலீடு நாடாத நற்பாங்கு",
                line2: "பூம்பார் முகிற்கீயல் யாது.",
                tamilPorul:
                    "ஒரு துளிப் பாசனமோ கைம்மாறோ எதிர்பாராமல் கோடை வெப்பத்தில் தானே பூத்து ஊருக்குத் தேனும் குளிர்காற்றும் தரும் வேம்புப்பூவைப் போல, எவ்வித ஈடும் நாடாமல் உதவுவதே மெய்யான சமூக நற்பாங்கு; மழை பொழியும் கார்முகிலுக்கு இந்தப் பூம்பார் எதைத்தான் திருப்பி ஈய இயலும்?",
                meaning:
                    "Bursting into fragrant star-blossoms across scorching village margins without demanding a drop of irrigation or repayment, the Neem flower models nature's pure, non-transactional grace. True social benevolence asks for no recompense—what return can this blooming earth ever give back to the rain-cloud?"
            },
            {
                kuralNumber: 212,
                line1: "மண்ணூன்றி வேம்பீன்ற தேன்போல் உழைத்திட்ட",
                line2: "வண்வளமும் சான்றோர் துணை.",
                tamilPorul:
                    "வறண்ட கடுமண்ணில் ஆழமாக வேரூன்றித் தளராது உழைத்து வேம்பு ஈன்ற நறுந்தேன் வண்டுகளுக்கும் உயிர்களுக்கும் உதவுவது போல, விடாமுயற்சியால் உழைத்தீட்டிய வளமான செல்வமும் தகுதிமிக்க சான்றோர்க்குத் துணையாக உதவுதற்கே உரியதாகும்.",
                meaning:
                    "Driving deep taproots tirelessly through parched village soil to draw hidden moisture and convert it into sweet summer nectar for thirsty pollinators, the Neem invests all its unseen labor in nourishing others. All the abundant wealth gathered through diligent effort exists solely to serve as steadfast support for the worthy."
            },
            {
                kuralNumber: 213,
                line1: "பார்மிசையும் வானகத்தும் வெண்வேம்பின் வண்மையின்",
                line2: "சீர்மிக்க வேறெய்தல் இன்று.",
                tamilPorul:
                    "இம்மண்ணுலகாகிய பார்மிசையிலும் மேலுள்ள வானகத்திலும் தூய வெண்வேம்பின் பெருந்தன்மை ஒத்த சமூக வண்மையைக் காட்டிலும், மிகுந்த சீர்மிக்க வேறொரு நற்செயலை எய்துதல் எக்காலத்தும் இல்லை.",
                meaning:
                    "Perfuming both village earth below and sunlit air above with pure white star-clusters revered across sacred and household traditions alike, the Neem blossom embodies unmatched quiet generosity. Neither upon this earth nor in the celestial realms above can one ever attain anything higher in excellence than selfless social benevolence."
            },
            {
                kuralNumber: 214,
                line1: "நல்கும்பூ போல்பொதுமை தேர்வோனே ஆவியுளோன்",
                line2: "அல்லாதான் மாண்டார் நிரை.",
                tamilPorul:
                    "தன்னலமின்றித் தேனும் நிழலும் தூய காற்றும் நல்கும் வேப்பம்பூவைப் போல, உலகப் பொதுமை நெறியை உணர்ந்து அதன்படி நடப்பவனே மெய்யாக உயிர்க்காற்றாகிய ஆவியுளோன்; அங்ஙனம் அல்லாதவன் உயிரற்ற மாண்டாரின் நிரையில் சேர்க்கப்படுவான்.",
                meaning:
                    "Pulsing with living purpose by sharing its pollen, shade, and air-purifying fragrance harmoniously with every creature around it, the Neem blossom proves that life is measured by contribution. Only one who discerns and lives in communal harmony truly possesses living breath; anyone else belongs among the ranks of the dead."
            },
            {
                kuralNumber: 215,
                line1: "மென்பூத்தேன் பொங்கும் குளம்புனல்போல் மாமதியால்",
                line2: "மன்பதையைக் காப்பான் வளம்.",
                tamilPorul:
                    "கோடையில் மென்மையான வேப்பம்பூக் கொத்துகளில் தேன் பொங்கித் ததும்புவதும், ஊர்மக்கள் அனைவரும் அள்ளிப் பருகும்படி குளத்தில் நன்னீர்ப் புனல் நிறைந்து பொங்குவதும் போல, மாமதியால் மன்பதையைப் பேணிக் காப்பானின் செல்வ வளம் யாவர்க்கும் பயன்படும்.",
                meaning:
                    "Overflowing with clusters of tender nectar-filled blossoms right when surrounding fields run dry, the Neem mirrors a clean freshwater village pond filled to the brim for every thirsty passerby. Such is the prosperity of a wise, generous soul who cherishes and safeguards the welfare of humanity."
            },
            {
                kuralNumber: 216,
                line1: "சிற்றூர் நடுவே கனிவேம்பு பூத்தல்போல்",
                line2: "நற்குணத்தான் கைசேர் நிதி.",
                tamilPorul:
                    "எட்டாத காட்டில் இல்லாமல் அனைவரும் எளிதில் அணுகும்படி சிற்றூர் நடுவே நின்று பூத்துப் பழமும் நிழலும் தரும் கனிவேம்பைப் போல, ஈரமும் நற்குணமும் நிறைந்தவனின் கையில் சேரும் நிதி ஊர்மக்கள் அனைவருக்கும் எளிதில் பயன்படும்.",
                meaning:
                    "Standing unguarded right at the heart of the village street—offering reachable clouds of cooling blossoms, shade, and sweet ripening drupes to birds and neighbors without fences—the Neem turns proximity into public blessing. Wealth reaching the hands of one of gracious character is just like that village tree blossoming and fruiting in plain reach of all."
            },
            {
                kuralNumber: 217,
                line1: "எள்ளளவும் பொய்யாப் பிணிநீக்கும் பூத்தருபோல்",
                line2: "வள்ளல் வயஞ்சேரும் சீர்.",
                tamilPorul:
                    "பூ, இலை, பட்டை, விதை, வேர் எனத் தன் எந்த உறுப்புமே எள்ளளவும் பொய்க்காமல் மக்களின் பிணிகளை நீக்கும் பூத்தருவாகிய வேம்பைப் போல, வள்ளல் தன்மை கொண்ட பெருந்தகையோன் வயஞ்சேரும் செல்வச்சீர் யாவர்க்கும் தவறாமல் நலம் புரியும்.",
                meaning:
                    "Celebrated across generations as nature's unfailing village pharmacy—where flower, leaf, bark, seed oil, and root alike cure ailments without a single part ever failing its healing duty—the flowering Neem holds nothing back. Prosperity coming into the possession of a magnanimous benefactor heals and uplifts society just as unfailingly."
            },
            {
                kuralNumber: 218,
                line1: "கடுவேனில் வேம்பொப்ப வற்றுங்கால் ஈகை",
                line2: "வடுவற்ற நோக்கோர் விடார்.",
                tamilPorul:
                    "மழையற்று நிலம் பிளக்கும் கடுவேனில் காலத்திலும் தன் பூக்கொத்துகளை நிறுத்தாமல் பொழியும் வேம்பினை ஒப்ப, தம் வளங்கள் வற்றிச் சுருங்கும் நெருக்கடிக் காலத்திலும் மாசற்ற கடமை நோக்குடையோர் சமூக ஈகையை ஒருபோதும் கைவிடார்.",
                meaning:
                    "Refusing to withhold its delicate white panicles even at the height of rainless, scorching April heat when fragile plants wither, the Neem keeps feeding native bees right through scarcity. Even in lean seasons when their own means run dry, those of spotless, duty-conscious vision never abandon benevolence."
            },
            {
                kuralNumber: 219,
                line1: "இதழ்மலராப் பூப்போல் அளிமனத்தான் ஏழ்மை",
                line2: "உதவத் தவறும் நிலை.",
                tamilPorul:
                    "வறண்ட மண்ணில் நின்றாலும் பூத்திருக்கும் வரை வேம்பு தன்னை வறியதாகக் கருதாமல் இதழ் மலராது நின்றுவிடுவதையே தன் குறையாகக் கொள்வது போல, கருணையான அளிமனத்தானுக்கு மெய்யான ஏழ்மை என்பது பிறர்க்குச் செய்ய வேண்டிய உதவியைச் செய்யத் தவறும் நிலையே ஆகும்.",
                meaning:
                    "Never counting itself impoverished on rocky, unwatered earth so long as it can unfold cooling white petals for its neighbors, the Neem knows only one true barrenness—failing to bloom. For a compassionate, generous heart, genuine poverty means nothing else than being unable to render the fitting aid that others need."
            },
            {
                kuralNumber: 220,
                line1: "இழப்பெனினும் தண்வேம்பு போலுதவும் பாங்கால்",
                line2: "விழைந்தே தனையீந்து வாங்கு.",
                tamilPorul:
                    "தன் சத்தையெல்லாம் செலவிட்டுத் தண்வேம்பு தன் வெண்மலர்களை ஊருக்கு உதிர்த்து உதவுவது போல, பிறர்க்கு உதவும் சமூகப் பாங்கினால் தனக்கு இழப்பே நேரும் என்றாலும், அந்த இழப்பை உள்ளம் விழைந்து தன்னையே விலையாக ஈந்து வாங்கிக்கொள்க.",
                meaning:
                    "Pouring out its stored vitality freely in cooling drifts of healing white blossoms across parched streets without calculating personal depletion, the Neem proves that self-expenditure for the common good is life's highest honor. Even if practicing social benevolence should bring personal loss, eagerly offer yourself as the price and acquire it."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 23: ஈகை — இலுப்பைப்பூ (Kurals 221–230)
    // ======================================================================
    {
        chapterNumber: 23,                      // Automatically loads images/23.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "ஈகை — இலுப்பைப்பூ",
        chapterTitle: "Giving (Charity) – The Mahua Blossom",
        flowerName: "The Mahua Blossom (இலுப்பைப்பூ)",
        tamilSummary:
            "பிரதிபலன் கருதாது விடியலில் உதிர்ந்து ஏழைக்கு நல்கும் வண்மையாகி, கீழ்நோக்கித் தாழ்ந்து விண்ணொழினும் பூக்கொடை சீராகி, கடுங்கோடை வறட்சியிலும் பூச்சரம் தொங்கவிட்டுக் கைவறண்டேன் ஓதாக் கொடைத்திறன் காட்டி, அரும்பு மலரொப்ப ஏற்போர் பொலிவு தெரியுமுன் கைநீட்டலின் வெம்மையை உணர்த்தி, வெப்பம் தாங்கும் பொறுப்போரின் திறத்தினும் பூவால் பசி அழலறுப்போரின் திறமே உயர்ந்ததென நிறுவி, நொந்தார் வயிற்றுத்தீ நீக்கலே வழுவா நிதிசேர் இடமாகி, தொங்கும் மதுமலர்போல் பங்கிட்டுத் துய்ப்போர்க்குக் கனல்நோயின்மையை மெய்ப்பித்து, கசிந்தூட்டும் பூங்களிப்பறியாது சேர்த்து மாய்க்கும் பசையிலா நெஞ்சைச் சுட்டி, மென்சரப்பூ போலன்றித் தேக்கித் தனித்தருந்தல் வேண்டலினும் துன்பென்று எச்சரித்து, உதவிடல் கூடாக்கால் உதிர்பூப்போல் மடிவும் தேனாகும் என்பதை உணர்த்தும் இலுப்பைப்பூவின் வாழ்வியல் — வறியோரின் பசி போக்கிப் பகிர்ந்து வாழும் ஈகையே செல்வத்தின் பாதுகாப்புப் பெட்டகமும் வாழ்வின் மெய்யான இனிமையும் என்பதைக் குறள்கள் 221–230 வழியே நிறுவுகிறது.",
        summary:
            "Across ten verified seasonal, structural, and food-web designs of the Mahua Blossom, Chapter 23 elevates charity from occasional alms into the lifeblood of human and ecological continuity. Giving unconditionally to the destitute alone counts as true charity while all else is a loan expecting return (221); taking remains demeaning even if praised, whereas selfless giving stays noble even without promise of heaven (222); giving abundantly through hard seasons without pleading scarcity marks noble lineage (223); even receiving a plea hurts until the giver sees joy brighten the recipient's face (224); enduring hunger through austerity ranks second to the greater strength of extinguishing hunger in others (225); feeding the destitute is the one unfailing vault where wealth endures safely (226); those accustomed to sharing their food escape the fiery affliction of want (227); sapless, hoarding hearts lose their riches without ever tasting the joy of giving (228); hoarding to eat in solitary isolation is forever bitterer than begging (229); and while death is life's harshest sting, departing cleanly turns honey-sweet once the power to give ends (230).",
        architecturalArc: [
            {
                range: "221–223",
                phase: "Unconditional Giving",
                traits: "Dawn carpet of free blossoms • Drooping downward stalks • Dry-season flowering without scarcity excuses"
            },
            {
                range: "224–226",
                phase: "Relieving Hunger's Fire",
                traits: "Velvet buds opening to forest joy • Leaf-shedding endurance vs. famine-breaking sugar corollas • Edible blooms & oil-seed legacy"
            },
            {
                range: "227–229",
                phase: "Shared Feast vs. Hoarding",
                traits: "Hanging honey clusters feeding wildlife • Juicy nectar-oozing vs. branch-scorched waste • Generous bouquets vs. solitary hoarding"
            },
            {
                range: "230",
                phase: "Sweet Completion",
                traits: "Clean dawn detachment once sweet giving is fulfilled"
            }
        ],
        greenThinkingPrinciple:
            "In nature, wealth is never what a species locks behind bark—it is what circulates back to sustain the living web. Just as the Mahua converts stored energy into dawn blossoms that break dry-season famine for birds, bats, deer, and forest communities—who in turn carry its lineage forward—human abundance secures lasting ecological continuity only when it extinguishes scarcity for the vulnerable rather than hoarding in isolation.",
        kurals: [
            {
                kuralNumber: 221,
                line1: "இலுப்பைபோல் ஏழைக்கு நல்கலே வண்மை",
                line2: "அலாதன கைம்மாற்றுக் கூறு.",
                tamilPorul:
                    "யாதொரு பராமரிப்பும் பிரதிபலனும் எதிர்பாராமல் விடியலில் காட்டு நிலமெங்கும் தன் தேன்மலர்களை உதிர்த்துப் பசியாற்றும் இலுப்பைப்பூவைப் போல, வறுமையால் வாடும் ஏழைகளுக்குக் கொடுத்து உதவுதலே மெய்யான வண்மையாகிய ஈகை; அது அல்லாத பிற கொடைகள் எல்லாம் திருப்பி எதிர்பார்க்கும் கைம்மாற்றின் கூறேயாகும்.",
                meaning:
                    "Dropping its sweet, fleshy blossoms freely across the forest floor at dawn without demanding cultivation or repayment, the Mahua feeds every hungry creature unconditionally. Giving to the destitute alone is true charity; every other form of giving carries the nature of an expected return."
            },
            {
                kuralNumber: 222,
                line1: "தண்நெறி ஆயினும் ஏற்பது புன்மையே",
                line2: "விண்ணொழினும் பூக்கொடை சீர்.",
                tamilPorul:
                    "பிறரிடம் சென்று ஏற்றுக்கொள்வது நல்ல தண்நெறி என்று உலகோர் கூறினாலும் அது தாழ்வான புன்மையேயாகும்; வானுலகம் என்ற ஒன்றே ஒழிந்து இல்லாமல் போனாலும், கீழ்நோக்கித் தாழ்ந்து தேன்மலர் வழங்கும் இலுப்பையின் பூக்கொடை போல் பிறர்க்குக் கொடுப்பதே உயர்ந்த சீராகும்.",
                meaning:
                    "Drooping gracefully downward on slender stalks to shower nourishment across rugged dryland groves where no guardian rewards it, Mahua gives purely because giving is its living law. Even if others call receiving a worthy path, taking remains demeaning; even if no heaven existed above, blossom-like giving remains supreme excellence."
            },
            {
                kuralNumber: 223,
                line1: "கடுங்கோடை பூச்சரம்போல் கைவறண்டேன் ஓதாக்",
                line2: "கொடைத்திறன் நற்குடியோர் பண்பு.",
                tamilPorul:
                    "இலைகள் உதிர்ந்து நிலம் வறளும் கடுங்கோடையிலும் இல்லை என்று மறுக்காமல் கொத்துக் கொத்தாகப் பூச்சரங்களைத் தொங்கவிட்டு நல்கும் இலுப்பையைப் போல, என் கை வறண்டுவிட்டது என்று இழிவான சாக்கு ஓதாமல் கொடுக்கும் கொடைத்திறன் உயர்ந்த நற்குடியில் பிறந்தோரிடமே உள்ள பண்பாகும்.",
                meaning:
                    "Bursting into heavy, drooping tassels of nectar-packed flowers right at the peak of the scorching, leafless dry season when scarcity grips the woods, Mahua never pleads emptiness. The grace of giving freely without uttering the miserable excuse \"my hands are bare\" is the unmistakable mark of noble lineage."
            },
            {
                kuralNumber: 224,
                line1: "அரும்பு மலரொப்ப ஏற்போர் பொலிவு",
                line2: "தெரியுமுன் கைநீட்டல் வெய்து.",
                tamilPorul:
                    "பழுப்பு வெல்வெட் இதழ்களுள் மூடியிருந்த இலுப்பை அரும்புகள் விடியலில் விரிந்து மலர்வதை ஒப்ப, பொருள் பெற்று மகிழும் ஏற்போரின் முகப் பொலிவு தோன்றித் தெரியும் பொழுது வரும்வரை, பிறர் நம்மிடம் கைநீட்டி நிற்கும் நிலையே உள்ளத்திற்குக் கொடிய வெம்மை தருவதாகும்.",
                meaning:
                    "While Mahua's bronze-velvet buds remain closed overhead, the dry forest waits in quiet ache until dawn opens them into sweet abundance and every gatherer's face brightens with relief. Having another stretch out a hand to beg from you is genuinely painful until you behold the radiant joy blossoming upon the receiver's face."
            },
            {
                kuralNumber: 225,
                line1: "பொறுப்போர் திறமே அழற்பொறுத்தல் பூவால்",
                line2: "அறுப்போர் திறனின் அடுத்து.",
                tamilPorul:
                    "கடுங்கோடையில் தன் இலைகளை உதிர்த்து வெப்பத்தைத் தாங்கும் இலுப்பையைப் போல, தவம் செய்வோராகிய பொறுப்போரின் திறம் வயிற்றின் பசி அழலைத் தாங்கிப் பொறுத்தலாகும்; ஆனால் அத்திறம், தேன்மலர்ப் பூவால் பிறரின் பசி அழலை அறுத்து நீக்கும் ஈகையாளரின் திறனுக்கு அடுத்த நிலையிலேயே நிற்கும்.",
                meaning:
                    "Mahua demonstrates austere endurance by shedding its leaves to withstand blistering summer heat—yet its higher ecological triumph is breaking the entire forest's dry-season famine by showering sweet, energy-rich blooms. The power of ascetics who endure the burning fire of hunger ranks second, standing right after the greater power of those who extinguish that hunger through generous giving."
            },
            {
                kuralNumber: 226,
                line1: "பொழிமலர்போல் நொந்தார் வயிற்றுத்தீ நீக்கல்",
                line2: "வழுவா நிதிசேர் இடம்.",
                tamilPorul:
                    "தன் இனிப்புச் சத்தை வெறும் மரக்கட்டையில் பூட்டி வைக்காமல் காடெங்கும் பொழியும் இலுப்பை மலராய்ப் பகிர்ந்து தழைப்பதைப் போல, வறுமையால் நொந்தாரின் கொடிய வயிற்றுத்தீயை நீக்கி உணவளிப்பதே, ஒருவர் ஈட்டிய செல்வத்தைக் காத்து வைக்கும் வழுவாத நிதிசேர் இடமாகும்.",
                meaning:
                    "Rather than locking its stored carbohydrates inside silent timber, Mahua invests its wealth into showering edible flowers and oil-bearing seeds that nourish surrounding life and secure its own flourishing future. Extinguishing the belly-fire of the afflicted is the one unfailing vault in which to deposit acquired wealth."
            },
            {
                kuralNumber: 227,
                line1: "தொங்கும் மதுமலர்போல் பங்கிட்டுத் துய்ப்போர்க்கே",
                line2: "பொங்கும் கனல்நோயும் இன்று.",
                tamilPorul:
                    "கிளைகளில் கீழ்நோக்கித் தொங்கும் மதுமலரான இலுப்பை தன் தேனிழைகளைப் பறவைகளுக்கும் வண்டுகளுக்கும் வௌவால்களுக்கும் பங்கிட்டு வழங்கி வளமாகத் தழைப்பது போல, தம் உணவைப் பிறரோடு பங்கிட்டுத் துய்க்கும் இயல்புடையோர்க்கே பொங்கும் கனல்நோயாகிய கொடிய பசிப்பிணி ஒருபோதும் இல்லை.",
                meaning:
                    "Hanging in open honey-blossom clusters that share sweet corollas freely with birds, bats, deer, and villagers—earning faithful pollination and wide seed dispersal in return—Mahua thrives beyond scarcity. Those accustomed to dividing and sharing their meal before partaking are never touched by the surging fiery affliction of hunger."
            },
            {
                kuralNumber: 228,
                line1: "கசிந்தூட்டும் பூங்களிப்பை ஓராதோ சேர்த்துப்",
                line2: "பசையின்றி மாய்த்திடும் நெஞ்சு.",
                tamilPorul:
                    "கிளையிலேயே பூட்டி வைத்தால் வெயிலில் கருகி அழிந்துவிடும் என்பதை உணர்ந்து, இனிய தேன்சாறு கசிந்தூட்டும் இலுப்பைப் பூவின் கொடைக்களிப்பை உணராமல், பொருளைச் சேர்த்துப் பூட்டி வைத்து ஈரப்பசையின்றி மாய்த்து இழக்கும் கல்நெஞ்சம் அந்த இன்பத்தை அறியாதோ?",
                meaning:
                    "If Mahua clung greedily to its juicy, nectar-oozing corollas on the branch, harsh noon heat would scorch them into barren dust; by letting them pour out freely, it fulfills nature's quiet joy. Does the sapless, hard-hearted mind—which hoards riches only to lose them—never realize the pure delight of giving?"
            },
            {
                kuralNumber: 229,
                line1: "மென்சரப்பூ போலன்றித் தேக்கித் தனித்தருந்தல்",
                line2: "என்றுமே வேண்டலினும் துன்பு.",
                tamilPorul:
                    "பலரும் கூடிப் பகிர்ந்துண்ணும்படி மென்மையான சரங்களாகக் கொத்தாய்ப் பூக்கும் இலுப்பைப் பூவைப் போலன்றி, செல்வத்தைத் தேக்கி நிறைக்கும் ஆசையால் பிறர்க்குக் கொடாமல் தானே தனித்து அருந்துதல், பிறரிடம் சென்று வேண்டி இரத்தலைக் காட்டிலும் என்றுமே மிகுந்த துன்பம் தருவதாகும்.",
                meaning:
                    "Never hoarding its sweetness in solitary isolation, the Mahua unfolds in generous, drooping clusters that turn the forest floor into a shared banquet for every passing creature. Hoarding wealth to eat all alone in isolation is forever more bitter and miserable than begging from others."
            },
            {
                kuralNumber: 230,
                line1: "விதிமடிவின் வெந்துயர் வேறின்று பூப்போல்",
                line2: "உதவிடல் கூடாக்கால் தேன்.",
                tamilPorul:
                    "உயிர்களுக்கு விதிக்கப்பட்ட மடிவாகிய இறப்பைக் காட்டிலும் கொடிய வெந்துயர் வேறொன்றும் இல்லை; ஆயினும் தன் தேன் கொடுத்து முடித்தவுடன் அமைதியாகக் காம்பிலிருந்து உதிரும் இலுப்பைப் பூவைப் போல, வறியோர்க்கு உதவிடல் கூடாத நிலை நேரும்போது அந்த இறப்பும்கூடத் தேன்போல் இனிமையாகிவிடும்.",
                meaning:
                    "Nothing carries a sharper sting than destined death itself—yet once a Mahua blossom finishes pouring its sweetness into the world, it detaches cleanly and falls from the branch without clinging to a barren stem. When the capacity to give and help ceases, even death turns sweet as honey."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 24: புகழ் — குறிஞ்சிப்பூ (Kurals 231–240)
    // Completes Iyal 02: இல்லறவியல் (Illaraviyal — Chapters 5–24 • 200 Kurals)
    // MILESTONE: 240 / 1,330 KURALS COMPLETED!
    // ======================================================================
    {
        chapterNumber: 24,                      // Automatically loads images/24.jpg -> Pillar 01 -> Iyal 02 (இல்லறவியல்)
        tamilTitle: "புகழ் — குறிஞ்சிப்பூ",
        chapterTitle: "Renown (Lasting Legacy) – The Neelakurinji Blossom",
        flowerName: "The Neelakurinji Blossom (குறிஞ்சிப்பூ)",
        tamilSummary:
            "பன்னீராண்டு காத்திருந்து குறிஞ்சித்தேன் நல்கிப் பேர்சூடலே நற்பேறாகி, மலர்த்தேன்போல் ஏழைக்கு நல்குவோரிடம் பலர்தம் வியப்புகள் சார்ந்து, பன்னாண்டு பூக்கும் குறிஞ்சிப்போல் ஈடற்ற பீடன்றி இப்பாரில் வேறெதுவும் மன்னாதென நிறுவி, பார்மலையில் நீலமாய்ப் பூத்தெழல்போல் பேர்நாட்டினால் வானமும் சீர்த்தவரை ஏத்தாது போற்றுவதை உணர்த்தி, மடிந்து மண்ணுரமாக்கும் வாழ்வாகும் வீழ்வும் உய்விறப்பும் ஆழ்ந்தோர்க்கே கைகூடும் பேறாகி, சீரோடு பூத்தெழாவிடின் காத்தொடுங்கலே மேல் என்பதைக் காட்டி, பேசாப்பூப்போல் ஒளிராதார் உள்பிழை காயாமல் ஏசுவோரைச் சீறுதலின் பொருளற்ற தன்மையைச் சுட்டி, பூவித்தாய் வண்மரபு சேர்க்கா நிலையே மண்மாந்தர் யாவர்க்கும் மாசாகி, குடமலர்போல் பேரூட்டா மெய்தாங்கு பாரில் வடுவற்ற ஆக்கம் கெடுவதை எச்சரித்து, பழியகலப் பூப்பாரே பூப்பார் பெயரகலப் பூப்பாரே பூவாதவர் என்று நிறைவுசெய்யும் குறிஞ்சிப்பூவின் வாழ்வியல் — நீண்ட பொறுமை, இயற்கைச் சுழற்சி நம்பிக்கை, பிறர்க்கு நல்கும் ஈகை மற்றும் மண்ணுக்கு வளம் சேர்க்கும் அழியாத மரபு ஆகியவற்றால் ஈட்டும் பழியற்ற புகழே மெய்யான வாழ்வு என்பதைக் குறள்கள் 231–240 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified cyclical, soil-enriching, and monocarpic designs of the Neelakurinji Blossom, Chapter 24 crowns domestic virtue (Illaraviyal) by defining renown not as hollow applause, but as enduring legacy earned through patience and contribution. Giving generously and earning a worthy name is life's sole true reward (231); all admiration voiced by the world rests upon those who aid the needy (232); apart from unequalled renown, nothing on earth endures without perishing (233); establishing far-reaching renown across the earth moves even heaven to honor one above celestial sages (234); decline that breeds growth and death that births new life belong exclusively to the deeply wise (235); if you appear, bloom with noble renown—otherwise quiet dormancy far outweighs meaningless display (236); those who fail to shine should reproach their own inner neglect rather than rage at critics (237); failing to leave a fertile legacy of renown behind is a lasting stain on human life (238); the earth burdened by a life that nourishes no lasting worth declines in its spotless yield (239); and only those who bloom free from disgrace truly live, while those who live devoid of an enduring name have never truly bloomed at all (240).",
        architecturalArc: [
            {
                range: "231–233",
                phase: "Giving & Timeless Name",
                traits: "Rare Kurinji mountain honey • Universal acclaim for generosity • Twelve-year fame naming Nilgiris & Sangam Kurinji"
            },
            {
                range: "234–236",
                phase: "Sublimity & Patient Timing",
                traits: "Blue ridges mirroring heaven • Monocarpic dieback enriching mountain soil • Silent 12-year dormancy over cheap display"
            },
            {
                range: "237–239",
                phase: "Steadfastness & Ecology",
                traits: "Silent root-building through mountain frost • Generational seed bank • Bell-flower soil-binding vs. barren weight"
            },
            {
                range: "240",
                phase: "The Living Refrain",
                traits: "Sixfold rhythmic finale proving blameless, cyclical continuity is the only true blooming"
            }
        ],
        greenThinkingPrinciple:
            "True renown in nature is never built through loud, impatient extraction—it is forged through steadfastness, quiet dormancy, unshakeable trust in ecological cycles, and the willingness to enrich the very ground that carries us. Just as Neelakurinji waits twelve silent years to anchor fragile mountain slopes, feed wild pollinators, and return its entire life to soil and seed for the next generation, human legacy achieves true continuity only when our presence leaves the living earth richer than we found it.",
        kurals: [
            {
                kuralNumber: 231,
                line1: "குறிஞ்சிப்பூ போல்நல்கிப் பேர்சூடல் அன்றிப்",
                line2: "பிறிதொரு நற்பேறும் இன்று.",
                tamilPorul:
                    "பன்னீராண்டு காத்திருந்து மலைமுழுதும் விரிந்து காட்டுத் தேனீக்களுக்கும் உயிர்களுக்கும் அரிய குறிஞ்சித்தேனை வாரி வழங்கி அழியாத பேர்சூடும் குறிஞ்சிப்பூவைப் போல, வறியோர்க்கு நல்கி நிலைத்த நற்பேர் சூடி வாழ்தலை அன்றி இவ்வுயிர்க்குப் பிறிதொரு மேலான நற்பேறு வேறொன்றும் இல்லை.",
                meaning:
                    "Waiting patiently across twelve seasons before pouring rare medicinal honey across mountain slopes for wild bees and forest communities, Neelakurinji earns an immortal name solely through generous giving. Apart from giving freely and wearing enduring renown, there is no other true reward for a living soul."
            },
            {
                kuralNumber: 232,
                line1: "மலர்த்தேன்போல் ஏழைக்கு நல்குவோர் தம்பால்",
                line2: "பலர்தம் வியப்புகள் சார்பு.",
                tamilPorul:
                    "மலைமுகடெங்கும் ஊற்றெனத் தேன் சுரந்து உயிர்களை ஊட்டும் குறிஞ்சி மலர்த்தேனைப் போல, வறுமையால் வாடும் ஏழைகளுக்குத் தாராளமாக நல்குவோரிடமே உலகில் பலரும் போற்றிப் பேசும் வியப்புரைகள் அனைத்தும் சென்று சாரும்.",
                meaning:
                    "Just as mountain travelers, beekeepers, and poets alike celebrate the rare nectar stream offered freely by blooming Kurinji slopes, every word of admiration spoken by the world comes to rest upon those who give generously to the destitute."
            },
            {
                kuralNumber: 233,
                line1: "பன்னாண்டு பூக்கும் குறிஞ்சிப்போல் பீடன்றி",
                line2: "மன்னுதல் இப்பாரில் யாது.",
                tamilPorul:
                    "பல ஆண்டுகள் அமைதியாகத் தவம் செய்து பூக்கும் குறிஞ்சிப்பூ தன் ஒப்பற்ற பெருமையால் நீலகிரி மலைக்கும் குறிஞ்சித் திணைக்கும் அழியாத பெயரை நிலைநிறுத்தியது போல, ஈடற்ற உயர்ந்த பீடாகிய புகழை அன்றி இவ்வுலகில் அழியாமல் மன்னி நிலைப்பது வேறென்ன உண்டு?",
                meaning:
                    "Though each flowering season spans only a few brief months across a twelve-year cycle, Neelakurinji's unequalled splendor named both the Blue Mountains and an entire classical landscape across millennia. Save unequalled lofty renown, what else upon this earth endures without perishing?"
            },
            {
                kuralNumber: 234,
                line1: "பார்மலையில் நீலமாய்ப் பூத்தெழல்போல் பேர்நாட்டின்",
                line2: "சீர்த்தவரை ஏத்தாது வான்.",
                tamilPorul:
                    "உயர்ந்த பார்மலையின் சிகரங்களை எல்லாம் நீலக் கடலாக மாற்றி வானத்தையே மண்ணில் இறக்கும் குறிஞ்சிப்பூவின் மலர்ச்சியைப் போல, இம்மண்ணுலக எல்லையில் நெடுங்காலம் நிலைக்கும் நற்பேரை நாட்டினால், மேலுள்ள வானகம்கூட அங்கிருக்கும் சீர்த்தவராகிய முனிவரைப் போற்றுவதை விடுத்து அப்புகழுடையோரையே போற்றும்.",
                meaning:
                    "Blanketing towering shola mountain ridges in unbroken sapphire bloom until earth itself mirrors the firmament above, Neelakurinji commands awe from every height. If a person establishes far-reaching renown within the bounds of this earth, even heaven ceases to extol the celestial sages and praises them instead."
            },
            {
                kuralNumber: 235,
                line1: "வாழ்வாகும் வீழ்வும் குறிஞ்சிப்போல் உய்விறப்பும்",
                line2: "ஆழ்ந்தோர்க்கே கைகூடும் பேறு.",
                tamilPorul:
                    "ஒருமுறை மலைமுழுதும் பூத்து விதைபரப்பிய பின் தாய்ச்செடி தானே மடிந்து மண்ணை உரமாக்கிப் புதுவாழ்விற்கு வித்திடும் குறிஞ்சிப்பூவைப் போல, ஆக்கம் தரும் வீழ்வும் நிலைத்த உயிர்வாழ்வைத் தரும் இறப்பும் ஆழ்ந்த அறிவும் புகழும் உடையோர்க்கே கைகூடும் அரிய பேறாகும்.",
                meaning:
                    "Engineered as a monocarpic marvel, Neelakurinji dies back completely after mass blooming—returning its whole body as rich organic humus to nourish mountain soil while seeding the next twelve-year resurgence. Decline that yields true growth and death that births enduring life are rare attainments achieved solely by the deeply wise."
            },
            {
                kuralNumber: 236,
                line1: "பூத்தெழின் சீரோடு பூத்தெழுக ஏத்திலார்",
                line2: "காத்தொடுங்கல் பூத்தலின் மேல்.",
                tamilPorul:
                    "நாள்தோறும் பொருளற்று வாடும் மலராய்த் தோன்றாமல், பன்னீராண்டு காத்திருந்து உலகம் வியக்கும் சீரோடு மட்டுமே பூத்தெழும் குறிஞ்சியைப் போல, உலகில் பிறந்து வெளிப்பட்டால் புகழ்சீரோடு வெளிப்படுக; அந்த ஏத்துதல் இல்லாதவர் வீணாக வெளிப்படுதலை விட அமைதியாகக் காத்தொடுங்கித் தோன்றாமலிருப்பதே மேலானது.",
                meaning:
                    "Refusing to squander its vitality on forgettable daily petals, Neelakurinji stays quietly dormant for twelve full years until it can burst forth in unforgettable splendor. If you appear upon this earth, bloom with noble renown; for those devoid of praiseworthy merit, remaining silently unmanifest is far better than appearing."
            },
            {
                kuralNumber: 237,
                line1: "பேசாப்பூப் போலொளிரார் உள்பிழையைக் காயாமல்",
                line2: "ஏசுவோரைச் சீறுதல் என்.",
                tamilPorul:
                    "கடும் மலைக்குளிரையும் நீண்ட காத்திருப்பையும் அமைதியாக ஏற்றுத் தன் வேரை வலுப்படுத்தி உரிய காலத்தில் ஒளிரும் பேசாப்பூவான குறிஞ்சியைப் போலப் புகழ்பெற்று ஒளிராதவர், அதற்குக் காரணமான தம் உள்பிழையை நொந்து காயாமல் தம்மை ஏசுவோரைக் கண்டு சீறுவது எதற்காக?",
                meaning:
                    "Enduring twelve silent years of mountain mist, wind, and frost without complaint while strengthening its roots for the appointed hour, the wordless Kurinji never blames the season. Why do those who fail to shine with renown rage against their critics instead of reproaching their own inner failing?"
            },
            {
                kuralNumber: 238,
                line1: "மண்மாந்தர் யாவர்க்கும் மாசாகும் பூவித்தாய்",
                line2: "வண்மரபு சேர்க்கா நிலை.",
                tamilPorul:
                    "மலர்ந்து முடிந்ததும் வருங்கால மலைவளத்திற்காகக் கணக்கற்ற வித்துகளை மண்ணில் சேர்த்துவிட்டுச் செல்லும் குறிஞ்சிப் பூவித்தைப் போல, தமக்குப் பின்னும் நிலைத்து நிற்கும் புகழாகிய வண்மரபைச் சேர்த்து வைக்காமல் வாழும் நிலை, இம்மண்ணில் வாழும் மாந்தர் யாவர்க்கும் தீராத மாசாகும்.",
                meaning:
                    "Completing its twelve-year patient cycle by depositing vast reserves of resilient seeds into mountain soil so future generations inherit a living blue canopy, Neelakurinji fulfills its ecological covenant. Failing to leave behind the enduring legacy of a noble name is a lasting blemish upon all who walk the earth."
            },
            {
                kuralNumber: 239,
                line1: "குடமலர்போல் பேரூட்டா மெய்தாங்கு பாரில்",
                line2: "வடுவற்ற ஆக்கம் கெடும்.",
                tamilPorul:
                    "நீலக் குடமலராகப் பூத்துத் தன் வேர்களால் மலைமண்ணைக் காத்து மடிந்த பின்னும் வளமூட்டும் குறிஞ்சியைப் போலப் புகழ்நலம் ஊட்டாத வெற்று உடம்பின் பாரத்தைத் தாங்கும் இப்புவியில், குற்றமற்ற செழிப்பான விளைச்சல் ஆக்கம் நாளடைவில் குன்றி கெடும்.",
                meaning:
                    "Anchoring fragile hillside soil with steady roots and returning pure nourishment through its bell-shaped blossoms and post-bloom renewal, Kurinji multiplies mountain fertility. Conversely, the earth forced to carry the unproductive weight of a body devoid of renown diminishes in its spotless, abundant yield."
            },
            {
                kuralNumber: 240,
                line1: "பழியகலப் பூப்பாரே பூப்பார் பெயரகலப்",
                line2: "பூப்பாரே பூவா தவர்.",
                tamilPorul:
                    "பன்னீராண்டுத் தவமும் இயற்கைச் சுழற்சி நம்பிக்கையும் கொண்டு மலைமண்ணை வளப்படுத்திப் பழியற்றுப் பூக்கும் குறிஞ்சியைப் போல, எவ்விதப் பழியும் அகலும்படி வாழ்வில் மலர்ந்து பூப்பாரே மெய்யாக வாழ்ந்து பூப்பார்; அழியாத நற்பெயர் அகன்று மறையும்படி பூப்பாரே உலகில் பூத்து வாழாதவர் ஆவர்.",
                meaning:
                    "Steadfast through silent dormancy, faithful to deep ecological cycles, and radiant without blemish when its hour arrives, Neelakurinji reveals what it truly means to bloom. Only those who bloom completely free from disgrace truly bloom and live; those who live devoid of an enduring name have never truly bloomed at all."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 25: அருளுடைமை — ஆவாரம்பூ (Kurals 241–250)
    // Opens Iyal 03: துறவறவியல் (Thuravaraviyal — Chapters 25–37)
    // ======================================================================
    {
        chapterNumber: 25,                      // Automatically loads images/25.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "அருளுடைமை — ஆவாரம்பூ",
        chapterTitle: "The Possession of Compassion (Grace) – The Tanner's Cassia Blossom",
        flowerName: "The Tanner's Cassia Blossom (ஆவாரம்பூ)",
        tamilSummary:
            "கல்நிலத்திலும் பொன்நிறமாய் மலர்ந்து கனிவே மேல்வளமென நிறுவி, எவ்வழி ஆய்ந்தாலும் குளிர்காப்பு தரும் தண்மலராய் ஈரத்தை ஓம்பி, மங்காத தேன்மலராய்க் கங்குல் வெந்நரகம் விலக்கி, முள்ளின்றிப் பல்லுயிரும் காத்தளித்து உள்ளுயிர் கூசுதலற்று, தழைச்சத்தால் பார்வளர்க்கும் பூப்போல் துன்பமிலா வாழ்வுக்குச் சீர்த்தென்றல் புவியையே சான்றாக்கி, வறள்நிலப்பூப் போலிரங்காது தீங்கிழைப்போர் இன்னல் மறந்தோரென உணர்த்தி, மென்மலர் ஈரநீத்தோர் மேல்வானம் எய்தாமை பொன்வறியோர் மண்ணிழப்புக்கு ஒப்பாகி, பசையிழந்தோர் பின்னால் தளிர்ப்பினும் கசிவொழிந்தோர் வீழ்ந்தால் எழார் என எச்சரித்து, படர்மலர் ஈரமிலான் ஆற்றும் செம்மை மடமையோன் மெய்யுணர்தலுக்கு ஒப்பெனக் காட்டி, செந்தளிர்போல் நொந்தோரை வாட்டும்பொழுது மிகைத்தோர்கண் தம்நிலையை எண்ண உணர்த்தும் ஆவாரம்பூவின் வாழ்வியல் — எல்லா உயிர்களின் துயரையும் தன் துயராய் உணரும் கருணை ஈரமே துறவறத்தின் அடித்தளமும் அழியாத செல்வமும் என்பதைக் குறள்கள் 241–250 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Opening Thuravaraviyal across ten verified healing, ecological, and thornless designs of the Tanner's Cassia Blossom, Chapter 25 reveals compassion not as fragile sentiment, but as the highest wealth and truest security of human life. Compassion stands as the wealth of wealths while gold exists even among the base (241); sought along the good path, compassion alone proves an unfailing shelter across every avenue of inquiry (242); hearts infused with mercy never enter the dark, scorching realm of suffering (243); those who guard all living beings with grace know no dread for their own life from their deeds (244); this vast, breeze-swept living earth itself bears witness that the compassionate escape ruinous sorrow (245); those who forsake mercy to inflict harm have abandoned higher purpose and forgotten past suffering (246); just as lacking gold forfeits earthly ease, lacking compassion shuts out the higher world (247); material loss can bloom back in a future season, whereas losing inner compassion brings a fall with no return (248); outward virtue performed without compassion is as hollow as a deluded mind claiming ultimate truth (249); and whenever tempted to oppress the vulnerable, remembering one's own fragility before a mightier force awakens instant restraint (250).",
        architecturalArc: [
            {
                range: "241–243",
                phase: "Supreme Wealth & Radiance",
                traits: "Golden wasteland healer vs. base gold • Five-part Panchangam cooling shield • Unfading nectar glow dispelling heat"
            },
            {
                range: "244–246",
                phase: "Protection & Living Proof",
                traits: "Thornless pollinator sanctuary • Nitrogen-fixing soil renewal as earth's witness • Dryland mercy vs. forgetful cruelty"
            },
            {
                range: "247–249",
                phase: "Two Realms & Inner Sap",
                traits: "Moisture-dependent earth vs. higher realm • Drought-reviving shoots vs. dead root-core • Hollow pigment vs. healing sap"
            },
            {
                range: "250",
                phase: "Empathy of the Fragile",
                traits: "Dusk-folding tender leaflets recalling one's own vulnerability before oppressing the weak"
            }
        ],
        greenThinkingPrinciple:
            "Compassion is nature's active ecological contract—just as thornless Aavarai restores degraded drylands with nitrogen, cools scorching ground, and feeds pollinators without injuring a single weaker organism, planetary continuity endures only when humanity governs its strength with mercy toward every vulnerable creature sharing our fragile earth.",
        kurals: [
            {
                kuralNumber: 241,
                line1: "கல்நிலத்தும் ஆவாரை போல்கனிவே மேல்வளமாம்",
                line2: "புல்லர்க்கும் செம்பொன் மிகும்.",
                tamilPorul:
                    "நீரற்ற கல்நிலத்திலும் வறண்ட புன்செயிலும் தானே பொன்நிறமாய் மலர்ந்து உயிர்களின் வெப்பம் தணிக்கும் ஆவாரை மலரைப் போல, உயிர்களிடத்துக் காட்டும் கனிவாகிய கருணையே எல்லா வளங்களுள்ளும் மேலான வளமாகும்; புறச்செல்வமாகிய செம்பொன் கீழான புல்லர்களிடத்தும் மிகுந்து கிடக்கும்.",
                meaning:
                    "Blooming into luminous golden cups across dry, stony wastelands without asking for irrigation—and soothing scorching fever across generations—Aavarai represents wealth that genuinely heals life. Compassion is the supreme treasure among all treasures; mere red gold abounds even in the hands of the base."
            },
            {
                kuralNumber: 242,
                line1: "தண்மலர்போல் நன்னெறியால் ஈரத்தை ஓம்புக",
                line2: "எண்வழியால் ஆய்ந்தாலும் காப்பு.",
                tamilPorul:
                    "பூ, இலை, பட்டை, வேர், விதை என எவ்வகையில் ஆராய்ந்தாலும் உடலுக்குக் குளிர்ச்சி தந்து காக்கும் தண்மலரான ஆவாரையைப் போல, நன்னெறியால் உயிரிரக்கமாகிய ஈரத்தைத் தேடிப் போற்றி ஓம்புக; எத்தனை வழிகளில் ஆய்ந்து பார்த்தாலும் அந்த ஈரமே உயிர்க்கு மெய்யான காப்பாகும்.",
                meaning:
                    "Whether examined through its flower, leaf, bark, seed, or root, every part of the cooling Aavarai converges on one single purpose—soothing and sustaining life. Seek and cherish compassion along the righteous path; even when weighed across every avenue of inquiry, compassion alone stands as your unfailing shelter."
            },
            {
                kuralNumber: 243,
                line1: "மங்காத தேன்மலர்போல் ஈரமுளோர் தம்வாழ்வில்",
                line2: "கங்குல்சூழ் வெந்நரகம் இன்று.",
                tamilPorul:
                    "சுடும் கோடை வெப்பத்திலும் தன் பொன்நிறப் பொலிவு மங்காமல் வண்டுகளுக்குத் தேனும் உயிர்களுக்குத் தண்மையும் நல்கும் ஆவாரை மலரைப் போல, உள்ளத்தில் கருணையாகிய ஈரம் உடையோரின் வாழ்வில் இருள்சூழ்ந்த கங்குலாகிய கொடிய வெந்நரகம் எக்காலத்தும் இல்லை.",
                meaning:
                    "Refusing to dim its bright sun-gold petals even through blistering drought while cooling heat and feeding native bees, Aavarai radiates unbroken clarity. In the lives of those whose hearts dwell in compassion, the pitch-black, scorching realm of suffering simply does not exist."
            },
            {
                kuralNumber: 244,
                line1: "முள்ளின்றிப் பல்லுயிரும் காத்தளிப்போர் தம்செயலால்",
                line2: "உள்ளுயிர் கூசுதல் அற்று.",
                tamilPorul:
                    "முள் எதுவுமின்றித் தன் மண்ணை வளப்படுத்தித் தேனீக்களும் வண்ணத்துப்பூச்சிகளும் பல்லுயிரும் நலம் பெறக் காத்து உதவும் ஆவாரையைப் போல, உலகின் பல்லுயிர்களையும் காத்து அளியோடு வாழ்வோர்க்குத் தம் செயலால் தம் உள்ளுயிர் அஞ்சிக் கூசுதல் என்பது அறவே இல்லை.",
                meaning:
                    "Bearing zero thorns while enriching poor earth and welcoming bees, butterflies, and rural gatherers alike without harm, Aavarai lives in total peace with its habitat. For those who safeguard all living beings and govern with gentle grace, there is no deed that ever causes their own inner life to shrink in dread."
            },
            {
                kuralNumber: 245,
                line1: "பார்வளர்க்கும் பூப்போல் அளியுளோர் துன்பமிலர்",
                line2: "சீர்த்தென்றல் சூழ்புவியே சான்று.",
                tamilPorul:
                    "வறண்ட தரிசு மண்ணிலும் தழைச்சத்தைச் சேர்த்துப் பாரை வளப்படுத்தும் ஆவாரைப் பூவைப் போலக் கருணையான அளியுளோர் எக்காலத்தும் துன்பமிலர்; இதற்கு வளமான சீர்த்தென்றல் உலவும் இப்புவியே கண்கூடான சான்றாகும்.",
                meaning:
                    "Enriching barren, sun-cracked ground through deep nitrogen-fixing roots so surrounding plants and village life flourish anew, Aavarai proves visibly that nurturing life sustains the nurturer. Those filled with compassion are untouched by ruinous sorrow—this vast, breeze-swept living earth itself stands as witness."
            },
            {
                kuralNumber: 246,
                line1: "வறள்நிலப்பூப் போலிரங்காத் தீங்கிழைப்போர் இன்னல்",
                line2: "மறந்தோர் உயர்பயன் விட்டு.",
                tamilPorul:
                    "வறண்ட நிலத்திலும் தாகமும் வெப்பமும் தணிக்கும் வறள்நிலப்பூவான ஆவாரையைப் போல் உயிர்களுக்கு இரங்காமல் தீங்கிழைத்து வாழ்வோர், வாழ்வின் உயர்ந்த அறப்பயனைக் கைவிட்டுத் தாம் முன்பு அனுபவித்த இன்னலையும் மறந்தவரே ஆவர்.",
                meaning:
                    "Whereas the dryland blossom responds to harsh scarcity by cooling the very earth that tests it, cruelty abandons all empathy. Those who forsake mercy and inflict harm are people who have let go of life's highest purpose and forgotten the sting of their own past suffering."
            },
            {
                kuralNumber: 247,
                line1: "மென்மலர்போல் ஈரநீத்தோர் மேல்வானம் எய்தாமை",
                line2: "பொன்வறியோர் மண்ணிழப்புப் போல்.",
                tamilPorul:
                    "மென்மையான பொன்னிதழ்களால் குளிர்நலம் ஊட்டும் ஆவாரை மலரைப் போலக் கருணையாகிய ஈரத்தை நீத்தோர் உயர்ந்த மேல்வானத்தை எய்த இயலாமை என்பது, பொன்னாகிய பொருள்வளம் வறியோர் இம்மண்ணுலக வாழ்வை இழப்பதைப் போன்றதாகும்.",
                meaning:
                    "Just as dry earth cannot flourish without moisture or sunlight, earthly ease slips away without material means; in that exact law, abandoning the soft, healing compassion embodied by the golden Aavarai shuts out the higher realm. Failing to attain heaven for lack of compassion mirrors losing this earthly life for lack of gold."
            },
            {
                kuralNumber: 248,
                line1: "பசையிழந்தோர் ஆவாரை போல்தளிர்ப்பர் பின்னால்",
                line2: "கசிவொழிந்தோர் வீழ்ந்தால் எழார்.",
                tamilPorul:
                    "கோடையில் நீர்ப்பசை வற்றினும் மழை வந்தவுடன் மீண்டும் பொன்னிறமாய்த் தளிர்த்து மலரும் ஆவாரையைப் போல, பொருட்பசையை இழந்தோர் பின்னாளில் மீண்டும் வளம் பெற்றுத் தளிர்ப்பர்; ஆனால் உள்ளத்தின் கருணைக் கசிவை இழந்து ஒழிந்தோர் ஒருமுறை வீழ்ந்தால் மீண்டு எழவே மாட்டார்.",
                meaning:
                    "Even when harsh drought strips away its surface moisture, Aavarai revives swiftly into bright golden shoots the moment rains return—yet if its living root-heart dies, no rain can restore it. Those stripped of material means may sprout and flourish again in a future season, but those emptied of inner compassion, once fallen, never rise again."
            },
            {
                kuralNumber: 249,
                line1: "படர்மலர்போல் ஈரமிலான் ஆற்றிடும் செம்மை",
                line2: "மடமையோன் மெய்யுணர்தல் ஒப்பு.",
                tamilPorul:
                    "காடெங்கும் படர்ந்து உயிர்களுக்கு நலஞ்செய்யும் ஆவாரை மலரைப் போல உள்ளத்தில் கருணை ஈரம் இல்லாதவன் புறத்தே ஆற்றிடும் செம்மையான நற்செயல்கள், தெளிவற்ற மடமையோன் மெய்ந்நிலையை உணர்ந்ததாகக் கருதுவதற்கு ஒப்பாகும்.",
                meaning:
                    "Without its cooling medicinal sap, a bright yellow petal would be mere hollow paint rather than the life-saving Aavarai; outward virtue divorced from empathy is equally empty. Righteous deeds performed by a person devoid of compassion are just like an unclarified, deluded mind claiming to perceive ultimate truth."
            },
            {
                kuralNumber: 250,
                line1: "செந்தளிர்போல் தம்மை மிகைத்தோர்கண் எண்ணுக",
                line2: "நொந்தோரை வாட்டிடும் போது.",
                tamilPorul:
                    "கடும் காற்றிலும் மாலைப் பொழுதிலும் பணிவுடன் மடங்கி வளைந்து தன்னைக் காத்துக்கொள்ளும் ஆவாரையின் மென்மையான செந்தளிரைப் போல, தன்னைவிட வலிமை குறைந்து நொந்தோரை வாட்டி வருத்தும் பொழுதில், தன்னைவிட மிகைத்த வல்லோரின் கண்ணெதிரே தான் நிற்கும் எளிய நிலையை எண்ணுக.",
                meaning:
                    "Just as Aavarai's tender young leaflets fold softly together at dusk and bend gently before fierce winds rather than crushing fragile sprouts beneath them, awareness of vulnerability breeds mercy. Whenever you are moved to oppress the weak and fragile, picture yourself standing powerless before the gaze of someone mightier than yourself."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 26: புலால் மறுத்தல் — அகத்திப்பூ (Kurals 251–260)
    // ======================================================================
    {
        chapterNumber: 26,                      // Automatically loads images/26.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "புலால் மறுத்தல் — அகத்திப்பூ",
        chapterTitle: "Abstinence from Flesh – The Agathi Blossom",
        flowerName: "The Agathi Blossom (அகத்திப்பூ)",
        tamilSummary:
            "கொலையின்றி ஊட்டும் செவ்வகத்தியை நீத்துத் தசைமேய்வோன் அன்பு பேண இயலாமையை உணர்த்தி, செந்துணர்போல் காப்பிலார்க்குப் பேறின்மை ஒப்ப வெந்தசை துய்ப்போர்பால் தண்ணளியின்மையை நிறுவி, வாள்வடிவப் பூவன்று வேலொப்ப மெய்த்தசையோன் நலம் நாடாமையைச் சுட்டி, நற்றழைப்பூபோல் உயிர்காப்பே ஈரம் என்றும் வதைசெய்தல் குற்றமும் நிணந்துய்த்தல் தீதும் என்றும் வரையறுத்து, தொங்கும்பூ வாழ்வே நிணம்நீக்கின் நிலைப்பதையும் மேய்வோரைக் கங்குல் திறந்து விடாததையும் எச்சரித்து, மென்பூப்போல் நுகர்விற்காய் மாய்க்காதேல் பகர்விற்காய் ஈவோர் இலரெனக் காட்டி, இதழ்செம்மை நோயாற்றும் வேற்றிறைச்சி வதைக்காயம் என அறிந்து நீக்கலே மேலெனத் தெளிவித்து, விழிகாக்கும் பூவொப்ப மூச்சொழிந்த கூட்டைப் பழுதற்ற நோக்கோர் கொள்ளார் என நிறுவி, நெய்வார்த்துப் பன்முத்தீ ஓம்பலினும் செம்பூப்போல் மெய்வதைத்துத் துய்யாமை சீரென உயர்த்தி, நல்மலர்போல் மாயான் தசைநீத்தான் தன்னையே பல்லினமும் குவிந்து ஏத்தும் என நிறைவுசெய்யும் அகத்திப்பூவின் வாழ்வியல் — பிற உயிரைக் கொன்று உண்ணாமல் தூய தாவர ஊட்டத்தோடு எல்லா உயிர்களையும் அன்பால் அரவணைத்து வாழ்தலே மெய்யான தவமும் வழிபாடும் என்பதைக் குறள்கள் 251–260 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified nutritional, medicinal, and structural designs of the Red Agathi Blossom, Chapter 26 establishes abstinence from flesh as the inescapable practical test of compassion. One who devours another's flesh to fatten their own body cannot cherish true love (251); just as unguarded wealth slips away, gentle grace never abides with flesh-eaters (252); unlike Agathi's harmless blade-shaped petal, tasting flesh hardens the mind like a weapon-bearer so it never turns toward goodness (253); sparing life is compassion, killing is grave fault, and eating the slain is unrighteous evil (254); life's continuity endures through abstaining from meat while devouring it traps the soul in darkness with no release (255); demand drives the slaughter-trade—if the world stopped killing for the sake of eating, not a single person would ever supply flesh for the sake of trade (256); realizing meat is simply a lacerated wound of another creature—unlike healing plant crimson—prompts complete renunciation (257); spotless, clear-eyed wisdom never consumes a breathless carcass (258); refraining from slaying a single living body for food outweighs tending countless sacrificial fires with ghee (259); and every living species joins hands in deep reverence before the one who neither kills nor eats flesh (260).",
        architecturalArc: [
            {
                range: "251–253",
                phase: "Compassion's Test",
                traits: "Bloodless solar-nitrogen nourishment • Guarded crimson clusters vs. careless loss • Soft thornless blade-petal vs. spear-bearer's heart"
            },
            {
                range: "254–256",
                phase: "Ethics & Demand",
                traits: "Sacred cow-feeding greens & blooms • Hanging life-sustaining blossoms vs. dark abyss • Free tender village blooms vs. profit-driven slaughter"
            },
            {
                range: "257–259",
                phase: "Clarity & True Ritual",
                traits: "Ulcer-healing plant crimson vs. slain wound • Vision-cooling leaves & unclouded sight • Living flame-red flower outranking ghee-fed fire rituals"
            },
            {
                range: "260",
                phase: "Universal Reverence",
                traits: "Twin downward-folded petals mirroring all living species joining palms in worship"
            }
        ],
        greenThinkingPrinciple:
            "The earth already synthesizes abundant, healing, protein-rich nourishment straight from sunlight, soil, and living plants without spilling a drop of blood. Just as the thornless Agathi fixes nitrogen, restores degraded ground, and feeds cattle, birds, and people cleanly, shifting human sustenance away from violent slaughter-economies toward plant-centered stewardship honors the sacred web of life and secures long-term ecological continuity for every species sharing this planet.",
        kurals: [
            {
                kuralNumber: 251,
                line1: "செவ்வகத்தி நீத்துமெய் ஓங்கத் தசைமேய்வோன்",
                line2: "எவ்வழி பேணுவான் அன்பு.",
                tamilPorul:
                    "உயிர்க் கொலையின்றி மண்ணையும் மாந்தரையும் ஊட்டும் தூய தாவர உணவாகிய செவ்வகத்தி மலரை நீத்துவிட்டு, தன் உடம்பாகிய மெய் கொழுத்து ஓங்குவதற்காகப் பிற உயிரின் தசையை மேய்ந்து உண்பவன், உலக உயிர்களிடத்து எவ்வழி அன்பையும் அருளையும் பேணுவான்?",
                meaning:
                    "Engineered to nourish soil, cattle, and people richly from pure sunlight and nitrogen-fixing roots without taking a single life, the crimson Agathi blossom proves sustenance needs no slaughter. How can anyone who turns away from such bloodless nourishment to devour another creature's flesh just to fatten their own body ever cherish true compassion?"
            },
            {
                kuralNumber: 252,
                line1: "செந்துணர்போல் காப்பிலார் பேறிலர் தண்ணளியும்",
                line2: "வெந்தசை துய்ப்போர்பால் இன்று.",
                tamilPorul:
                    "மென்மையான செந்துணராகிய அகத்திப் பூங்கொத்தைக் காத்துப் பேணாதவர் அதன் நலனை இழப்பது போல, தம் செல்வத்தைக் காப்பிலார் வாழ்வுப் பேறிலர்; அங்ஙனமே குளிர்ந்த கருணையாகிய தண்ணளியும் வெந்தசையாகிய ஊனைத் துய்ப்போர்பால் எக்காலத்தும் இல்லை.",
                meaning:
                    "Just as neglecting the tender crimson clusters of Agathi forfeits their cooling harvest, those who fail to guard their wealth lose stewardship of prosperity altogether. In that exact unbending law, gentle compassion never dwells with those who consume flesh."
            },
            {
                kuralNumber: 253,
                line1: "வாள்வடிவப் பூவன்று வேலொப்ப மெய்த்தசையோன்",
                line2: "நாளும் நலம்நாடல் இல்.",
                tamilPorul:
                    "கூரிய வாள்வடிவத்தில் வளைந்து தோன்றினாலும் ஒரு முள்கூட இன்றி மென்மையாய்ப் பல்லுயிரை ஊட்டும் அகத்திப் பூவைப் போல் அன்றி, கொலைக்கருவியான வேல் ஏந்தியவரின் நெஞ்சை ஒப்பப் பிறிதோர் உயிரின் மெய்த்தசையைச் சுவைத்தோன் எந்நாளும் நலத்தை நாடுதல் இல்லை.",
                meaning:
                    "Though Agathi's crimson petals curve like a gleaming crescent blade, the blossom remains completely soft, thornless, and merciful. Unlike this gentle flower, one who indulges in another creature's flesh hardens inside like a spear-wielder and never inclines toward goodness."
            },
            {
                kuralNumber: 254,
                line1: "நற்றழைப்பூ போல்காப்பே ஈரம் வதைசெய்தல்",
                line2: "குற்றம் நிணந்துய்த்தல் தீது.",
                tamilPorul:
                    "ஆனிரைகளுக்கும் மாந்தர்க்கும் குளிர்ந்த உணவாகி உயிர் வளர்க்கும் நற்றழைப்பூவாகிய அகத்தியைப் போலப் பிற உயிர்களைக் காத்தலே மெய்யான கருணை ஈரமாகும்; அவற்றை வதைசெய்தல் கொடிய குற்றம்; அங்ஙனம் வதைத்த நிணத்தைத் துய்த்தல் அறமற்ற தீதாகும்.",
                meaning:
                    "Honored across Tamil villages as the sacred green-and-blossom offering fed directly to cows to celebrate life rather than slaughter, Agathi embodies active mercy. Safeguarding life alone is compassion, slaying is grave wrongdoing, and devouring the flesh of the slain is unrighteous evil."
            },
            {
                kuralNumber: 255,
                line1: "தொங்கும்பூ வாழ்வே நிணம்நீக்கின் மேய்வோரைக்",
                line2: "கங்குல் திறந்தே விடாது.",
                tamilPorul:
                    "கிளையிலிருந்து தாழ்ந்து தொங்கும் அகத்திப்பூ எவ்வுயிரையும் சிதைக்காமல் உயிர்ச்சூழலை நிலைநிறுத்துவது போல, நிணத்தை நீக்கி வாழ்வதிலேயே உலக உயிர்களின் வாழ்வுநிலை அமைந்துள்ளது; அதனை மேய்ந்து உண்போரைப் பேரிருள் சூழ்ந்த கங்குலாகிய நரகம் தன் வாயைத் திறந்து ஒருபோதும் வெளிவிடாது.",
                meaning:
                    "Hanging gracefully downward to sustain birds, pollinators, and households without predation, the Agathi blossom mirrors how the living web endures through bloodless nourishment. Life's continuity rests in abstaining from flesh; once someone devours it, the dark abyss of ruin will never open its jaws to release them."
            },
            {
                kuralNumber: 256,
                line1: "நுகர்விற்காய் மென்பூப்போல் மாய்க்காதேல் வையம்",
                line2: "பகர்விற்காய் ஈவோர் இலர்.",
                tamilPorul:
                    "உயிர்களைச் சிதைக்காமல் உணவாகும் மென்மையான அகத்தி மலரைப் போல, உண்ணும் நுகர்விற்காக இவ்வுலகம் உயிர்களை மாய்க்காமல் இருந்தால், விற்பனைப் பகர்விற்காக இறைச்சியை அளித்து ஈவோர் எவருமே இலர் ஆவர்.",
                meaning:
                    "Offering tender, savory blooms freely along village hedges without spilling blood or driving a cruel trade, Agathi shows that appetite itself sets the terms of commerce. If the world ceased slaying living creatures for the sake of eating, not a single person would ever supply flesh for the sake of trade."
            },
            {
                kuralNumber: 257,
                line1: "இதழ்செம்மை நோயாற்றும் வேற்றிறைச்சி நீக்கல்",
                line2: "வதைக்காயம் என்றறிந்தால் மேல்.",
                tamilPorul:
                    "குருதியின்றி இயற்கை ஒளியால் பூத்த அகத்தியின் இதழ்செம்மை உடலின் உள்புண்ணையும் நோயையும் ஆற்றி நலம் தரும்; அதற்கு மாறாக வேற்றிறைச்சி என்பது பிறிதோர் உயிரை வதைத்த காயம் என்பதைத் தெளிவாக அறிந்தால் அதனை முற்றிலும் நீக்கி விலக்குதலே மேலானதாகும்.",
                meaning:
                    "Agathi's deep blood-red petal color rises solely from sunlight and plant chemistry—and serves in traditional medicine to cool heat and heal internal ulcers. Recognizing clearly that another creature's meat is nothing other than a lacerated wound inflicted through slaughter, shunning it completely is the highest wisdom."
            },
            {
                kuralNumber: 258,
                line1: "விழிகாக்கும் பூவொப்ப மூச்சொழிந்த கூட்டைப்",
                line2: "பழுதற்ற நோக்கோர் கொளார்.",
                tamilPorul:
                    "கண்களின் வெப்பத்தையும் கலக்கத்தையும் நீக்கித் தெளிவான பார்வை அருளும் விழிகாக்கும் பூவான அகத்தியை ஒப்ப, மயக்கமாகிய பழுதற்ற தெளிவான அறிவுநோக்கு உடையோர், உயிர்மூச்சு ஒழிந்து பிரிந்த வெற்று உடற்கூட்டை ஒருபோதும் உணவாகக் கொள்ளார்.",
                meaning:
                    "Prized across Tamil healing lore for cooling eye-strain and clarifying vision, the Agathi blossom stands as nature's symbol of unclouded perception. Those endowed with spotless insight free from delusion will never partake of a lifeless carcass from which living breath has departed."
            },
            {
                kuralNumber: 259,
                line1: "நெய்வார்த்துப் பன்முத்தீ ஓம்பலினும் செம்பூப்போல்",
                line2: "மெய்வதைத்துத் துய்யாமை சீர்.",
                tamilPorul:
                    "ஆகுதியாக நெய்யை வார்த்துப் பல முத்தீ வேள்விகளைத் தொடர்ந்து ஓம்பி வளர்ப்பதைக் காட்டிலும், எரியும் சுடர்நிறம் கொண்டிருந்தும் ஒரு சிறு உயிரையும் வாட்டாத செம்பூவாகிய அகத்தியைப் போல, ஓர் உயிரின் மெய்யை வதைத்துத் துய்யாமல் இருத்தலே மிகச்சிறந்த சீராகும்.",
                meaning:
                    "Glowing like a living crimson flame without ever burning or consuming a single sentient being, the red Agathi blossom surpasses empty ritual spectacle. Better than pouring ghee to tend countless sacrificial fires is refraining from slaying even one living body to eat it."
            },
            {
                kuralNumber: 260,
                line1: "நல்மலர்போல் மாயான் தசைநீத்தான் தன்னையே",
                line2: "பல்லினமும் ஏத்தும் குவிந்து.",
                tamilPorul:
                    "இருகரமும் குவித்து வணங்குவது போல மென்மையாகக் குவிந்து தொங்கிப் பல்லுயிரையும் ஊட்டும் நல்மலரான அகத்தியைப் போல, எந்த உயிரையும் மாய்க்காமல் பிற உயிரின் தசையையும் முற்றிலும் நீக்கியவனை, உலகின் பல்லினங்களும் இருகரம் குவிந்து பணிவுடன் ஏத்தி வணங்கும்.",
                meaning:
                    "Folding its twin curved crimson petals gently downward like reverent joined palms while nurturing every creature around it, the Agathi blossom models complete non-violence. Every living species across the earth folds its hands together in deep reverence and worships the one who neither kills nor eats flesh."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 27: தவம் — சிக்கிம் சுந்தரி (Kurals 261–270)
    // ======================================================================
    {
        chapterNumber: 27,                      // Automatically loads images/27.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "தவம் — சிக்கிம் சுந்தரி",
        chapterTitle: "Penance (Austerity) – The Sikkim Sundari Blossom",
        flowerName: "The Sikkim Sundari Blossom (சிக்கிம் சுந்தரி)",
        tamilSummary:
            "பனிமலர்போல் நேரிடர் தாங்கிப் பிறரை முனியாமை நோன்பின் நிலையாகி, பளிங்கிதழ்போல் தக்கார்க்கே நோன்பும் தழைக்கும் தெளிவற்றோர் பூணுதல் வீணென நிறுவி, அடியிலைபோல் நீத்தோர்க்கு நல்லுணவு நாடி இல்வாழ்வோர் நோன்பு விடுத்தனரோ என வினவி, பூக்குடில்போல் பகைவெல்லலும் நட்புயர்த்தலும் தகைநோன்பே உன்னத் தரும் என உணர்த்தி, விழைந்த விழைந்தாங்கு சேர்தலால் வான்பூப்போல் நோன்பை இன்றே தழுவுவதைச் சுட்டி, மாண்புரிவார் பூப்போல் கடன்புரிவார் வேறானோர் வேட்கையுள் வீழ்ந்து வீண்புரிவார் என வேறுபடுத்தி, எரியெரியும் தங்கமாய் அல்லல் எரியெரியத் தாங்குபவர்க்குப் பூமிளிரும் எனத் தெளிவித்து, நம்மாவி நாம்வென்ற தூயோனைப் பல்லினமும் செம்மலர்போல் பணிந்து ஏத்தும் என உயர்த்தி, திறல்நோன்பு உட்கொண்டவர்க்கு மறலியை மீறுதலும் வாய்க்கும் என மெய்ப்பித்து, நலிவோர் மிகுதல் நிலைப்பார் அரும்பூ மலிவோர் நிலையா தவர் என நிறைவுசெய்யும் சிக்கிம் சுந்தரியின் வாழ்வியல் — துயரத்தைப் பொறுத்து பிற உயிர்களைக் காக்கும் ஆழ்ந்த தவவலிமையே அழிவையும் வென்று நிலைக்கும் பேரொளி என்பதைக் குறள்கள் 261–270 வழியே நிறுவுகிறது.",
        summary:
            "Across ten verified alpine, thermal, and monocarpic designs of the Sikkim Sundari Blossom, Chapter 27 reveals austerity not as grim self-punishment, but as concentrated inner power forged through patience and non-harm. Enduring personal hardship while harming no other creature defines the true state of penance (261); austerity flourishes only in those possessing inner readiness, while unclarified imitation proves futile (262); householders often lay aside asceticism precisely to nourish those who have renounced (263); worthy austerity effortlessly subdues harm and uplifts friends at the very moment of thought (264); because every aspiration materializes just as willed, the wise embrace austerity here and now (265); practitioners of noble discipline fulfill their true purpose, whereas others tangled in craving toil in vanity (266); like fire-tested gold and sun-lit alpine bracts, inner radiance glows ever brighter as affliction burns those who endure (267); every living species bows in reverence before the pure soul who has conquered self-clinging (268); even transcending Death comes within reach for those who deeply master the might of austerity (269); and the deprived outnumber the fulfilled simply because steadfast practitioners are as rare as this Himalayan bloom, while those unwilling to stand firm abound everywhere (270).",
        architecturalArc: [
            {
                range: "261–263",
                phase: "Form, Fitness & Support",
                traits: "Thornless snow-rock endurance • Translucent glasshouse UV-fitness • Ground-hugging basal leaves feeding the spire"
            },
            {
                range: "264–266",
                phase: "Power, Aim & True Duty",
                traits: "Warm floral refuge vs. harsh UV foes • Multi-decade root-discipline • Singular flowering purpose vs. fleeting display"
            },
            {
                range: "267–269",
                phase: "Radiance, Reverence & Life",
                traits: "Sun-glowing golden-rose bracts • Monocarpic self-surrender earning awe • Outlasting decades of glacial mortality"
            },
            {
                range: "270",
                phase: "Rarity of Steadfastness",
                traits: "Solitary rare alpine pagoda proving why steadfast practitioners are scarce while the undisciplined abound"
            }
        ],
        greenThinkingPrinciple:
            "Planetary resilience belongs to systems that master voluntary restraint over reckless excess—just as Sikkim Sundari converts decades of austere, low-resource discipline on barren rock into a warm refuge that shelters fragile alpine pollinators and outlasts freezing mortality, humanity extends its own continuity only when we trade short-term indulgent consumption for patient, disciplined stewardship aligned with Earth's limits.",
        kurals: [
            {
                kuralNumber: 261,
                line1: "பனிமலர்போல் நேரிடர் தாங்கிப் பிறரை",
                line2: "முனியாமை நோன்பின் நிலை.",
                tamilPorul:
                    "இமயமலையின் கடும் குளிரிலும் வெறும் கற்பாறை இடுக்கிலும் முள்ளோ நஞ்சோ இன்றித் தனக்கு நேர்ந்த இடர்களை அமைதியாகத் தாங்கிப் பூக்கும் பனிமலரான சிக்கிம் சுந்தரியைப் போல, தமக்கு நேரிடும் துயரங்களைப் பொறுத்துத் தாங்கிக்கொண்டு பிற உயிர்களைச் சிறிதும் வருத்தி முனியாமல் இருத்தலே மெய்யான நோன்பின் நிலையாகும்.",
                meaning:
                    "Enduring years of freezing glacial winds and harsh ultraviolet light upon bare Himalayan rock without bearing a single thorn or inflicting harm upon alpine life, the snow-flower Sikkim Sundari embodies silent fortitude. Bearing whatever affliction befalls oneself while refraining from harming any other being—that alone is the true state of austerity."
            },
            {
                kuralNumber: 262,
                line1: "பளிங்கிதழ்போல் தக்கார்க்கே நோன்பும் தழைக்கும்",
                line2: "தெளிவற்றோர் பூணுதல் வீண்.",
                tamilPorul:
                    "கடுங்குளிரைத் தாங்கி உள்ளே வெப்பம் காக்கும் பளிங்கிதழ்போல் இயற்கைத் தகுதியுடைய சிக்கிம் சுந்தரிக்கே உயர்மலையில் மலர்ச்சி தழைப்பது போல, அகத்தகுதியுடைய தக்கார்க்கே நோன்பும் தழைத்துப் பயன்தரும்; அத்தெளிவற்றோர் அதனைப் புறத்தே பூணுதல் வெறும் வீணேயாகும்.",
                meaning:
                    "Only a plant endowed through deep-time adaptation with translucent glasshouse bracts can flourish atop freezing 4,500-meter ridges; fragile lowland plants attempting that height wither in vain. Just so, austerity flourishes only for those possessing the inner fitness for it—for the unclarified to take it upon themselves is sheer futility."
            },
            {
                kuralNumber: 263,
                line1: "அடியிலைபோல் நீத்தோர்க்கு நல்லுணவு நாடி",
                line2: "விடுத்தாரோ இல்வாழ்வோர் நோன்பு.",
                tamilPorul:
                    "மேலுயரும் கோபுர மலருக்குப் பல ஆண்டுகள் ஒளியும் சத்தும் திரட்டி ஊட்டுவதற்காகத் தாம் கற்பாறையோடு ஒட்டி உழைக்கும் சிக்கிம் சுந்தரியின் அடியிலையைப் போல, பற்று நீத்தோர்க்கு நல்லுணவு அளித்துப் பேணுவதை நாடியே இல்வாழ்வோர் தம் நோன்பை விடுத்துவிட்டாரோ?",
                meaning:
                    "Pressing low against stark mountain rock for years to synthesize nourishment solely for the austere, ascending central spire above, the basal leaves of Sikkim Sundari pour all their labor into sustaining the summit. Have householders set aside austerity for themselves precisely because they devote their lives to providing wholesome sustenance for those who have renounced?"
            },
            {
                kuralNumber: 264,
                line1: "பகைவெல்லல் நட்புயர்த்தல் பூக்குடில்போல் நெஞ்சில்",
                line2: "தகைநோன்பே உன்னத் தரும்.",
                tamilPorul:
                    "தன் ஒளிபுகும் பூக்குடிலால் தீய புறக்கதிரையும் பனிப்புயலையும் தடுத்து வென்று, உள்ளே தங்கும் தோழமைப் பூச்சிகளைக் கதகதப்பாய் உயர்த்திக் காக்கும் சிக்கிம் சுந்தரியைப் போல, பகையை வெல்லுதலும் நட்பினரை உயர்த்துதலும் ஆகிய இரண்டையும் தகுதிமிக்க நோன்பே நெஞ்சில் நினைத்து உன்னிய அளவில் தரும்.",
                meaning:
                    "Simply by raising its translucent floral glasshouse, Rheum nobile repels lethal ultraviolet foes outside while lifting the inner temperature to warm and elevate its friendly alpine pollinators within. Both subduing adversaries and elevating loved ones are granted by worthy austerity the very moment the mind wills it."
            },
            {
                kuralNumber: 265,
                line1: "விழைந்த விழைந்தாங்கு சேர்தலால் நோன்பைத்",
                line2: "தழுவுவர் வான்பூப்போல் இன்று.",
                tamilPorul:
                    "பல ஆண்டுகள் மௌனமாக வேர் வலுப்படுத்தித் தான் விழைந்த விதத்திலேயே வான்நோக்கிய கோபுரமாய் மலர்ந்து விதைபெருக்கும் வான்பூவான சிக்கிம் சுந்தரியைப் போல, தாம் விழைந்த நன்மைகள் எல்லாம் விழைந்தபடியே வந்து சேர்வதால், அறிவுடையோர் இவ்வுலக வாழ்வில் இன்றே நோன்பைத் தளராது தழுவுவர்.",
                meaning:
                    "Investing decades of hidden root-discipline until its exact purpose unfolds as a towering sky-blossom bearing abundant alpine seed, Sikkim Sundari proves that patient austerity achieves its precise goal. Because whatever is sought arrives in the exact manner desired, the wise diligently embrace austerity right here in this life."
            },
            {
                kuralNumber: 266,
                line1: "மாண்புரிவார் பூப்போல் கடன்புரிவார் வேறானோர்",
                line2: "வீண்புரிவார் வேட்கையுள் வீழ்ந்து.",
                tamilPorul:
                    "அற்பக் கவர்ச்சிகளில் சிதறாமல் தன் பிறவிக் கடனாகிய ஒப்பற்ற மலர்ச்சிக்கும் விதைப்பரப்பலுக்கும் மட்டுமே உழைக்கும் சிக்கிம் சுந்தரிப் பூவைப் போல, நோன்பாகிய மாண்புரிவார் தமக்குரிய மெய்க்கடனைப் புரிவார்; அவர் அல்லாத வேறானோர் வேட்கையின் வலையுள் வீழ்ந்து வீணானவற்றையே புரிவார்.",
                meaning:
                    "Undistracted by fleeting lowland displays, the noble mountain flower directs its entire lifespan solely toward fulfilling its singular duty of flowering and renewal. Those who practice noble austerity fulfill their true purpose; all others, falling into the snare of worldly craving, toil only in vanity."
            },
            {
                kuralNumber: 267,
                line1: "எரியெரியும் தங்கமாய் பூமிளிரும் அல்லல்",
                line2: "எரியெரியத் தாங்கு பவர்க்கு.",
                tamilPorul:
                    "நெருப்பில் இட்டு எரியெரியத் தூய தங்கம் மேலும் ஒளிவீசி மிளிர்வது போலவும், இமயத்தின் சுடும் கதிரிலும் பனிவெம்மையிலும் சிக்கிம் சுந்தரியின் பளிங்கிதழ்ப் பூ மேலும் பேரழகாய் மிளிர்வது போலவும், துன்பமாகிய அல்லல் எரியெரிய அதனை அமைதியாய்த் தாங்குபவர்க்கு அகப்பொலிவு மேன்மேலும் மிளிரும்.",
                meaning:
                    "Just as refined gold gleams ever brighter the fiercer the furnace burns—and just as Sikkim Sundari's translucent bracts turn harsh alpine glare into a radiant golden-rose lantern—inner luster shines ever more brilliantly for those who steadfastly endure burning affliction."
            },
            {
                kuralNumber: 268,
                line1: "நம்மாவி நாம்வென்ற தூயோனைப் பல்லினமும்",
                line2: "செம்மலர்போல் ஏத்தும் பணிந்து.",
                tamilPorul:
                    "தன் வாழ்வை முழுவதும் ஈந்து சிவந்த மகுடமாய் உயர்ந்து பல்லுயிர்க்கும் புகலிடமாகி மடியும் செம்மலரான சிக்கிம் சுந்தரியை மலைச்சூழலும் உலகமும் போற்றுவது போல, தன்னகப் பற்றை முற்றிலும் வென்ற தூயோனை உலகின் பல்லினங்களும் தாழ்ந்து பணிந்து ஏத்தி வணங்கும்.",
                meaning:
                    "Offering its entire body in monocarpic self-surrender to lift a luminous rose-crowned sanctuary that shelters fragile alpine life, the noble red-tipped flower commands awe across the mountain world. All living species bow low in reverence and worship the pure soul who has completely conquered and mastered their own self."
            },
            {
                kuralNumber: 269,
                line1: "மறலியை மீறுதல் வாய்க்கும் மலர்போல்",
                line2: "திறல்நோன்பு உட்கொண் டவர்க்கு.",
                tamilPorul:
                    "பல்லாண்டுப் பனிமரணத்தையும் உறைகுளிரையும் தன் உள்ளார்ந்த தவவலிமையால் கடந்து பூத்துப் புதுவித்துகளால் வாழ்வை நீட்டிக்கும் சிக்கிம் சுந்தரி மலரைப் போல, திறல்மிக்க நோன்பின் ஆற்றலைத் தம் உள்ளே முழுமையாக உட்கொண்டவர்க்கு மறலியாகிய கூற்றத்தை மீறிக் கடத்தலும் வாய்க்கும்.",
                meaning:
                    "Outlasting decades of sub-zero glacial mortality through silent inner endurance before rising in triumph to carry life across generations, the Himalayan flower defies the frost that extinguishes lesser life. Even transcending Death itself comes within reach for those who have deeply mastered the potent might of austerity."
            },
            {
                kuralNumber: 270,
                line1: "நலிவோர் மிகுதல் நிலைப்பார் அரும்பூ",
                line2: "மலிவோர் நிலையா தவர்.",
                tamilPorul:
                    "இவ்வுலகில் வளமும் நிறைவும் இன்றி நலிவோர் மிகுந்து காணப்படுவதன் மெய்யான காரணம் என்னவென்றால், இமயமலையின் அரும்பூவாகிய சிக்கிம் சுந்தரியைப் போலத் தவநெறியில் உறுதியாக நிலைப்பார் மிக அரியரே ஆவர்; அந்நெறியில் நிலைத்து நிற்காதவரே உலகில் மிகுந்து மலிந்துள்ளனர்.",
                meaning:
                    "Standing solitary and luminous across vast rocky slopes, Sikkim Sundari remains one of the rarest blooms on earth because few organisms possess the multi-decade patience to endure glacial discipline. The reason the deprived grow so numerous in this world is that those steadfast in austerity are as rare as this precious alpine bloom, while those who fail to stand steadfast abound everywhere."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 28: கூடாவொழுக்கம் — வெள்ளை அரளிப்பூ (Kurals 271–280)
    // ======================================================================
    {
        chapterNumber: 28,                      // Automatically loads images/28.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "கூடாவொழுக்கம் — வெள்ளை அரளிப்பூ",
        chapterTitle: "Imposture (Inconsistent Conduct) – The White Oleander Blossom",
        flowerName: "The White Oleander Blossom (வெள்ளை அரளிப்பூ)",
        tamilSummary:
            "வெண்மைப் புறத்தோற்றத்துள் நஞ்சொளிக்கும் வெள்ளரளிப் பொய்ந்நடைக்கு மண்நீர் வளிவிண்தீ உள்ளிருந்தே சிரித்து ஏசுவதைக் காட்டி, விண்ணளாவும் கோலமிருந்தும் எண்ணம் பழுதுணரின் பயனில்லை என நிறுவி, உரமில் மாவேடம் வேங்கை உரிமூடி ஆன்புல் உண்பதற்கு ஒப்பென உணர்த்தி, சாறொளிக்கும் வெண்பூப்போல் நோன்பொளிந்து தீதாற்றல் தூறுள் பறவைப் பிடிப்பென்று சுட்டி, தேனிலாப் பூப்போல் விழைவற்றோம் கள்ளநடை ஏனென்றே ஈனும் துயராகி, மெல்லிதழ்போல் உள்நீங்கார் ஏய்ப்போரின் கல்லுள்ளம் காணல் அரிதென எச்சரித்து, மங்காத தூவரளி போல்வெளியில் நிற்பினும் கங்குல் இருளுள்ளம் உண்டெனத் தெளிவித்து, வீழ்மழையில் நஞ்சழியாப் பூப்போல் புனல்மூழ்கி ஆழ்கறை மூடுவோரை அம்பலப்படுத்தி, அம்புநேர் நஞ்சரளி கொடிதும் வீணை வளைவு இனிதுமாதலால் தம்பயனால் ஆய்ந்து தெளிய உணர்த்தி, புவியோர் கடிந்தன நீக்கிச் செலின் முடிகளைவும் பூஞ்சடையும் வீணே என்று நிறைவுசெய்யும் வெள்ளை அரளிப்பூவின் வாழ்வியல் — புறவேடங்களும் தூய சடங்குகளும் அகத்தூய்மைக்கு ஈடாகாது; உள்ளமும் செயலும் ஒன்றிணைந்த நேர்மையே மெய்யான துறவும் வாழ்வின் உண்மையும் என்பதைக் குறள்கள் 271–280 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified chemical, pollination, and morphological warnings of the White Oleander Blossom, Chapter 28 strips away every mask of hypocrisy and restores truth to inner alignment and lived outcome. All five elements woven inside a person laugh inwardly at deceitful conduct (271); a sky-reaching saintly facade means nothing when one's own conscience knows its guilt (272); wearing lofty ascetic garb without inner mastery is like a cow grazing in a tiger's skin (273); hiding behind austerity to commit wrongs mirrors snaring birds from inside a bush (274); boasting detachment while practicing deceit brings agonizing regret and sorrow (275); none possess stonier hearts than those who deceive the world as renunciates without renouncing within (276); spotless, unfading appearances can still mask pitch-black darkness inside (277); ceremonial bathing can no more wash away deep inner stain than rain washes venom from Oleander (278); straight forms can be lethal while curved forms yield sweet harmony, so judge solely by real fruit and deeds (279); and once one discards everything the noble world condemns, external costumes like shaved heads or matted locks become completely unnecessary (280).",
        architecturalArc: [
            {
                range: "271–273",
                phase: "Elements & Disguise",
                traits: "Lethal venom beneath snow-white petals • Towering evergreen facade • Soft white costume lacking inner strength"
            },
            {
                range: "274–276",
                phase: "Ambush & Deceit",
                traits: "Rewardless floral lure trapping insects • Nectarless deceit pollination • Silky petals hiding cardiac poison"
            },
            {
                range: "277–279",
                phase: "Surface vs. Yield",
                traits: "Unfading roadside white vs. dark sap • Rain-washed petals retaining inner toxin • Arrow-straight poisonous leaf vs. curved sweet lute"
            },
            {
                range: "280",
                phase: "Beyond Outer Costume",
                traits: "Smooth bald bud & bearded inner floral corona proving outer form means nothing without pure conduct"
            }
        ],
        greenThinkingPrinciple:
            "Nature cannot be greenwashed—you can dress toxic extraction in spotless white slogans, ceremonial pledges, and polished appearances, yet Earth, Water, Air, Space, and Fire read chemistry and real ecological yield rather than outward costumes. True environmental integrity rejects deceptive show and aligns inner intent, daily practice, and living outcome so nothing we offer to the web of life hides unseen poison.",
        kurals: [
            {
                kuralNumber: 271,
                line1: "வெள்ளரளிப் பொய்ந்நடைக்கு மண்நீர் வளிவிண்தீ",
                line2: "உள்ளிருந்தே ஏசும் சிரித்து.",
                tamilPorul:
                    "புறத்தே மாசற்ற தூய வெண்மையாய்ப் பொலிந்து உள்ளே கொடிய நஞ்சை ஒளித்திருக்கும் வெள்ளரளிப் பூவைப் போன்ற பொய்ந்நடைக்கு, அவனுடைய உடம்போடு கலந்துள்ள மண், நீர், வளி, விண், தீ ஆகிய ஐம்பூதங்களும் உள்ளிருந்தே சிரித்து ஏசும்.",
                meaning:
                    "Like the White Oleander whose spotless snow-white petals conceal lethal cardiac venom deep inside its sap, deceptive conduct fools no element of nature. At a hypocrite's fraudulent life, Earth, Water, Air, Space, and Fire—woven right within their own body—mock in silent laughter from within."
            },
            {
                kuralNumber: 272,
                line1: "வெண்மலர்போல் விண்ணளாவும் கோலத்தால் ஆவது",
                line2: "எண்ணம் பழுதுணரின் யாது.",
                tamilPorul:
                    "வான்நோக்கி உயர்ந்து தூய வெண்மலர் போல் காட்சி தரும் அரளியின் புறக்கோலத்தைப் போல, விண்ணளாவும் உயர்ந்த துறவுக் கோலம் பூண்டிருந்தாலும், தன் உள்ளக எண்ணமே தான் செய்த பழுதை உணர்ந்து குற்றப்பட்டால் அதனால் ஆவது யாது?",
                meaning:
                    "Rising lush and evergreen with radiant white blossoms that appear saintly from afar, Oleander's outward splendor cannot neutralize the bitterness coursing through its own sap. What is gained by an outward guise towering to the sky if one's own mind knows itself stained with fault?"
            },
            {
                kuralNumber: 273,
                line1: "அரளிப்பூப் போலுரமில் மாவேடம் வேங்கை",
                line2: "உரிமூடி ஆன்புல் உணல்.",
                tamilPorul:
                    "உள்ளுரமற்ற நஞ்சுப்பூவாகிய அரளிப்பூத் தூய வெண்மை போர்த்திருப்பது போல, புலனடக்க உரமில்லாதவன் பெருந்துறவியின் மாவேடம் பூணுதல், பசு வேங்கையின் உரி ஆகிய தோலை மூடிக்கொண்டு பிறர் வயலில் புல் உண்பதற்கு ஒப்பாகும்.",
                meaning:
                    "Wrapping lethal sap in soft, pure-white petals creates an illusion of harmless grace without genuine substance. When a person lacking inner mastery puts on the mighty garb of an ascetic, it is just like a cow draping itself in a tiger's hide to graze undisturbed in another's field."
            },
            {
                kuralNumber: 274,
                line1: "சாறொளிக்கும் வெண்பூப்போல் நோன்பொளிந்து தீதாற்றல்",
                line2: "தூறுள் பறவைப் பிடிப்பு.",
                tamilPorul:
                    "தன் கொடிய நஞ்சுச்சாற்றை ஒளித்துக்கொண்டு வெண்பூவாய் மயக்கிப் பூச்சிகளை ஈர்க்கும் அரளியைப் போல, தவநோன்பின் மறைவில் ஒளிந்துகொண்டு தீய செயல்களை ஆற்றுதல், புதர்த்தூறுக்குள் ஒளிந்து பறவைகளைப் பிடிப்பதற்கு ஒப்பாகும்.",
                meaning:
                    "Masking its toxic sap behind alluring white petals to draw passing winged visitors into a rewardless floral trap, the Oleander illustrates nature's ambush. Hiding behind the shelter of austerity to commit evil deeds is nothing other than lurking inside a thicket to snare birds."
            },
            {
                kuralNumber: 275,
                line1: "தேனிலாப் பூப்போல் விழைவற்றோம் கள்ளநடை",
                line2: "ஏனென்றே ஈனும் துயர்.",
                tamilPorul:
                    "தேன் நிறைந்திருப்பது போல் வெண்ணிறப் பகட்டால் ஈர்த்து உள்ளே ஒரு துளித் தேனுமின்றி ஏமாற்றும் தேனிலாப் பூவாகிய அரளியைப் போல, \"நாம் விழைவற்றோம்\" என்று கூறிக்கொண்டு கள்ளநடை ஒழுகுவது, \"ஏனோ இவ்வாறு செய்தோம்!\" என்று கதறி இரங்கும் பல துயரங்களையே ஈனும்.",
                meaning:
                    "Botanically notorious for deceit pollination—displaying fragrant, pure-white petals while producing zero real nectar—Oleander leaves deceived pollinators empty-handed. The fraudulent conduct of those who boast \"we are free from craving\" breeds relentless sorrows that leave them crying, \"Why, oh why did I do this!\""
            },
            {
                kuralNumber: 276,
                line1: "மெல்லிதழ்போல் உள்நீங்கார் நீத்தார்போல் ஏய்ப்போரின்",
                line2: "கல்லுள்ளம் காணல் அரிது.",
                tamilPorul:
                    "தொடுவதற்கு மென்மையான வெள்ளை இதழ் போல் காட்சியளித்து உண்டவரின் இதயத்தையே நிறுத்தும் கொடிய நஞ்சுகொண்ட அரளியைப் போல, உள்ளத்தில் பற்று நீங்காதவராய்ப் பற்று நீத்தாரைப் போல் வேடமிட்டு உலகை ஏய்ப்போரைக் காட்டிலும் கொடிய கல்லுள்ளம் கொண்டவரைக் காணல் அரிது.",
                meaning:
                    "Soft and silky to the fingertip yet carrying cardiac poison fierce enough to stop a beating heart, the White Oleander hides extreme ruthlessness behind gentleness. It is impossible to find hearts harder or crueler than those who have not renounced within, yet deceive the world in the guise of renunciates."
            },
            {
                kuralNumber: 277,
                line1: "மங்காத தூவரளி போல்வெளியில் நிற்பினும்",
                line2: "கங்குல் இருளுள்ளம் உண்டு.",
                tamilPorul:
                    "வெயிலிலும் புழுதியிலும் தன் வெண்ணிறம் மங்காமல் தூய அரளியைப் போல வெளித்தோற்றத்தில் மாசற்று நிற்பினும், உள்ளே நள்ளிரவுக் கங்குல் போன்ற ஆழ்ந்த இருளுள்ளம் கொண்டவரும் இவ்வுலகில் உண்டு.",
                meaning:
                    "Keeping its white blossoms bright and unblemished along scorching, dust-swept roadsides while sealing dark danger inside every stem, the pure-looking Oleander warns against surface judgment. Even though some stand outwardly spotless and unfading, hearts filled with pitch-black midnight darkness exist within."
            },
            {
                kuralNumber: 278,
                line1: "வீழ்மழையில் நஞ்சழியாப் பூப்போல் புனல்மூழ்கி",
                line2: "ஆழ்கறை மூடி உளர்.",
                tamilPorul:
                    "வானிலிருந்து வீழும் தூய மழையில் எத்தனை முறை நனைந்து கழுவப்பட்டாலும் தன் உள்ளிருக்கும் நஞ்சு சிறிதும் அழியாத அரளிப்பூவைப் போல, புனிதப் புனலில் மூழ்கி நீராடும் சான்றோர் வேடமிட்டுத் தம் உள்ளத்தின் ஆழ்கறையை மூடி வாழ்வோர் உலகில் பலர் உளர்.",
                meaning:
                    "Even when torrential rain washes every white petal gleaming clean from above, not a trace of the deadly poison circulating inside Oleander's veins ever washes away. Just so, many immerse themselves ceremonially in sacred waters while concealing a deep inner stain beneath outward purity."
            },
            {
                kuralNumber: 279,
                line1: "அம்புநேர் நஞ்சரளி வீணை வளைவினிது",
                line2: "தம்பயனால் ஆய்ந்து தெளி.",
                tamilPorul:
                    "கூரிய அம்பைப் போல நேராக நீண்ட வேலிலையும் சீரான வெண்ணிதழும் கொண்ட நஞ்சரளி கொடியதாகும்; ஆனால் வளைந்த வடிவம் கொண்ட வீணை இனிய இசை தருவதாகும். எனவே புறவடிவம் பாராது அவரவர் தரும் தம்பயனால் ஆய்ந்து தெளிக.",
                meaning:
                    "Straight and clean as an arrow in its lance-like leaves and symmetrical white petals, the venomous Oleander still brings harm, whereas the curved frame of a veena pours forth sweet music. Never judge by outward geometry—examine and discern every being strictly by the actual fruit they yield."
            },
            {
                kuralNumber: 280,
                line1: "முடிகளைவும் பூஞ்சடையும் வீணே புவியோர்",
                line2: "கடிந்தன நீக்கிச் செலின்.",
                tamilPorul:
                    "மொட்டையாய்த் தோன்றும் அரும்பும் இதழுள் விரியும் பூஞ்சடையும் அரளியின் உள்ளியல்பை மாற்றாதது போல, உயர்ந்த புவியோர் கடிந்து விலக்கிய தீய செயல்களை உள்ளத்தாலும் செயலாலும் நீக்கிச் சென்றால், தலையில் முடிகளைவும் சடைவளர்ப்பும் ஆகிய புறவேடங்கள் யாவும் வீணேயாகும்.",
                meaning:
                    "Inside the White Oleander sits a feathered, beard-like floral crown right beside smooth, bald unopened buds—yet neither shaggy fringe nor bare smoothness makes its sap pure. If one walks through life casting away all that the noble world condemns, both shaving the head and growing matted locks are utterly needless."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 29: கள்ளாமை — மரவாழைப்பூ (Kurals 281–290)
    // ======================================================================
    {
        chapterNumber: 29,                      // Automatically loads images/29.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "கள்ளாமை — மரவாழைப்பூ",
        chapterTitle: "Not Stealing (Abstinence from Fraud) – The Indian Vanda Orchid",
        flowerName: "The Indian Vanda Orchid (மரவாழைப்பூ)",
        tamilSummary:
            "பிற மரத்தில் அமர்ந்தும் ஒரு துளிச் சாறுகூடச் சுரண்டாமல் ஓம்பும் மரவாழையாய் இழிவு நாடாத மனத்தை நிறுவி, தானே உணவு சமைக்கும் பச்சைவேர் போலன்றி வேற்றுநிதி நச்சி எண்ணலும் பழுதென உணர்த்தி, வெள்ளிவேர் நேர்நீத்துக் கொள்ளையால் மல்கும் வளம் வாழ்வெனினும் பாழெனக் காட்டி, விழுதுவேர் ஓராத் திருட்டு வேட்கை பழுத்தபின் தீராத் துயரென எச்சரித்து, வண்ணப்பூப் போலீரம் நேசம் நிதிநோக்கிக் கண்ணயர்வு தேர்வோர்பால் இன்றெனத் தெளிவித்து, கொம்பின்மேல் பூவொவ்வா வஞ்சவெறி பூண்டவர் செம்மையுள் வாழ்தல் அரிதென வரையறுத்து, நீலவிதழ் பூப்போல் வரம்பின் திறல்விழைவோர் மால்மதியாம் வஞ்சம் கொள்ளார் என உயர்த்தி, நெறியுணர்ந்தார் சிந்தையுள் பூச்சீர்நேர் தங்கும் பறியுணர்ந்தார் சிந்தையில் சூது என ஒப்பிட்டு, தகைமலர் விட்டுச் சதியன்றி ஓரார் மிகைவினையால் மாய்ந்தே எழார் என உரைத்து, வஞ்சர்க்கு மெய்வாழ்வும் நீங்கும் கவரார்க்கே வான்மலர்போல் விண்ணும் பொய்யாது என நிறைவுசெய்யும் மரவாழைப்பூவின் வாழ்வியல் — பிறர் உழைப்பையும் வளத்தையும் மனத்தால்கூடத் தீண்டாத நேர்மையும் அளவறிந்த சுயசார்புமே மெய்யான துறவறமும் வான்நிலையும் என்பதைக் குறள்கள் 281–290 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified epiphytic, root-velamen, and non-parasitic designs of the Indian Vanda Orchid, Chapter 29 elevates abstinence from theft from mere legal compliance into clean, self-reliant consciousness. Anyone wishing to remain free from contempt must guard the mind against pilfering even the slightest thing (281); even privately coveting and plotting to seize another's wealth is itself a grave corruption (282); wealth swollen sky-high through plunder looks prosperous yet ends in utter ruin (283); fierce craving for theft ripens into unending sorrow (284); genuine compassion and love cannot dwell in those who eye another's property waiting for an unguarded moment (285); those seized by a frenzy for fraud can never live within upright measure (286); those who value the strength of measured limits reject the dark, deluded cunning of theft (287); just as pure virtue abides steadily in the minds of those who know righteous measure, guile abides in the minds of those trained in plunder (288); people who know nothing beyond deceit commit boundless wrongs and collapse never to rise again (289); and while even bodily life slips away from thieves, heaven itself never fails those who refuse to steal (290).",
        architecturalArc: [
            {
                range: "281–283",
                phase: "Clean Support vs. Plunder",
                traits: "Non-parasitic bark perch • Chlorophyll aerial roots making own food • Silver velamen rain-harvest vs. parasitic collapse"
            },
            {
                range: "284–286",
                phase: "Ripening, Openness & Limit",
                traits: "Hanging aerial roots vs. bitter harvest • Openly checkered daylight blooms • Branch-poised boundary without cambium breach"
            },
            {
                range: "287–289",
                phase: "Clarity, Contrast & Excess",
                traits: "Sunlit violet-lipped restraint • Parallel rhyme of righteous vs. plundering mind • Dignified non-intrusive poise vs. excess ruin"
            },
            {
                range: "290",
                phase: "Sky-Bound Integrity",
                traits: "Canopy-elevated sky blossom thriving on pure rain and light, mirroring unfailing higher attainment"
            }
        ],
        greenThinkingPrinciple:
            "True ecological coexistence distinguishes shared support from parasitic extraction—just as the Indian Vanda Orchid rests on a towering host tree without stealing a drop of its sap, gathering only renewable rain, mist, and sunlight, human civilization endures only when we stop plundering Earth's living capital and build self-reliant economies that respect every natural boundary.",
        kurals: [
            {
                kuralNumber: 281,
                line1: "மரவாழை போலிழிவு நாடாதோன் யாதும்",
                line2: "சுரண்டாமல் ஓம்பல் மனம்.",
                tamilPorul:
                    "பிற மரத்தின் கிளையில் அமர்ந்து வாழ்ந்தாலும் அம்மரத்தின் உயிர்ச்சாற்றை ஒரு துளியும் உறிஞ்சிச் சுரண்டாமல் தானே வாழ்ந்து உயரும் மரவாழையைப் போல, பிறரால் இகழப்படும் இழிவை நாடாதவன் எதனையும் சுரண்டாமல் தன் மனத்தைப் பேணி ஓம்ப வேண்டும்.",
                meaning:
                    "Resting gently atop a host tree's bark without ever piercing its wood or draining a single drop of its sap, the Indian Vanda Orchid earns honor as a clean epiphyte rather than a despised parasite. Anyone who wishes never to incur contempt must guard their mind from pilfering anything at all."
            },
            {
                kuralNumber: 282,
                line1: "பச்சைவேர் போலன்றி மாயத்தால் வேற்றுநிதி",
                line2: "நச்சியே எண்ணல் பழுது.",
                tamilPorul:
                    "காற்றும் ஒளியும் பெற்றுத் தானே உணவு சமைக்கும் மரவாழையின் பச்சைவேரைப் போலன்றி, பிறருக்கு உரிய வேற்றுநிதியை மாயமாகக் கவர்வோம் என்று நச்சி உள்ளத்தில் எண்ணுவதும்கூடப் பெரும் பழுதாகும்.",
                meaning:
                    "Synthesizing its own nourishment transparently through chlorophyll-tipped aerial roots without probing into its host's reserves, Vanda needs no stealth. Unlike this self-sustaining bloom, even coveting and contemplating taking another's treasure by deception is itself a grave corruption."
            },
            {
                kuralNumber: 283,
                line1: "வெள்ளிவேர் நேர்நீத்து வான்மல்கித் தோன்றுவளம்",
                line2: "கொள்ளையால் வாழ்வெனினும் பாழ்.",
                tamilPorul:
                    "பிற மரத்தின் சத்தைப் பறிக்காமல் மழைநீரையும் காற்றீப்பசையையும் உறிஞ்சி நேர்மையாக வளரும் மரவாழையின் வெள்ளிவேர் நெறியை நீத்து, கொள்ளையால் வானளாவ மல்கித் தோன்றும் வளம் செழித்து வாழ்வது போலத் தோன்றினாலும் முடிவில் பாழாகி அழியும்.",
                meaning:
                    "Relying honestly on silver-white velamen roots that harvest only passing rain and mist, Vanda endures quietly for decades—whereas sap-stealing parasites surge fast only to destroy their host and collapse. Forsaking such upright self-reliance, wealth that swells sky-high through plunder may appear to thrive, yet ends in utter ruin."
            },
            {
                kuralNumber: 284,
                line1: "விழுதுவேர் ஓராத் திருட்டினில் வேட்கை",
                line2: "பழுத்தபின் தீராத் துயர்.",
                tamilPorul:
                    "எதனையும் பறிக்காமல் காற்றில் தொங்கித் தன்னை ஊட்டும் மரவாழையின் விழுதுவேர் அறத்தை ஓராமல், திருட்டினில் முதிர்ந்த வேட்கை பயன் தரும் காலத்தில் பழுத்தபின் ஒருபோதும் தீராத் துயரையே தரும்.",
                meaning:
                    "Hanging freely in open air without invading any neighbor's roots, Vanda's aerial strands ripen cleanly into fragrant blossoms and sound seed pods. Blind to that lesson, fierce craving rooted in theft—once it matures and ripens—yields nothing but unending sorrow."
            },
            {
                kuralNumber: 285,
                line1: "வண்ணப்பூப் போலீரம் நேசம் நிதிநோக்கிக்",
                line2: "கண்ணயர்வு தேர்வோர்பால் இன்று.",
                tamilPorul:
                    "பொன்-பழுப்புப் புள்ளிகளோடு அழகிய வண்ணப்பூவாய் வெளிப்படையாக மலர்ந்து வண்டுகளை ஈர்க்கும் மரவாழையைப் போன்ற கருணை ஈரமும் நேசமும், பிறர் நிதியை நோக்கிக் கொண்டு அவர்தம் கண்ணயர்வாகிய சோர்வைத் தேடிப் பார்ப்போர்பால் ஒருபோதும் இல்லை.",
                meaning:
                    "Unfolding its checkered golden-brown petals openly in bright daylight to welcome pollinators honestly without ambush, the colorful Vanda models transparent goodwill. Compassion and genuine affection simply do not exist in those who eye another's wealth while watching for an unguarded lapse."
            },
            {
                kuralNumber: 286,
                line1: "கொம்பின்மேல் பூவொவ்வா வஞ்சவெறி பூண்டவர்",
                line2: "செம்மையுள் வாழ்தல் அரிது.",
                tamilPorul:
                    "மரத்தின் கொம்பின்மேல் அமைதியாக அமர்ந்து தன் எல்லை கடவாமல் பூக்கும் மரவாழைப் பூவை ஒவ்வாமல், பிறர் பொருளைக் கவரும் வஞ்சவெறியைப் பூண்டவர் செம்மையான அளவுநெறிக்குள் நிலைத்து வாழ்தல் அரிதாகும்.",
                meaning:
                    "Poised calmly along a high tree limb without crossing a single millimeter into the host's living cambium, Vanda abides effortlessly within natural limits. Unlike this branch-resting blossom, those gripped by an intense frenzy for deceitful theft can never live within the bounds of upright measure."
            },
            {
                kuralNumber: 287,
                line1: "நீலவிதழ் பூப்போல் வரம்பின் திறல்விழைவோர்",
                line2: "மால்மதியாம் வஞ்சம் கொளார்.",
                tamilPorul:
                    "தாய்மரத்திற்குத் தீங்கிழைக்காமல் ஒளிவெளியில் தன் அழகிய நீலவிதழ் விரிக்கும் மரவாழைப் பூவைப் போல, அளவுநெறியாகிய வரம்பின் திறலை விரும்பிப் போற்றுவோர், இருண்ட மால்மதியாகிய வஞ்சத்தை ஒருபோதும் தம்முள் கொள்ளார்.",
                meaning:
                    "Lifting its radiant violet-lipped blossom into clear sunlit air while honoring the boundary between support and theft, Vanda embodies lucid self-restraint. Those who cherish the strength of measured uprightness never harbor fraud—that dark, deluded cunning of mind."
            },
            {
                kuralNumber: 288,
                line1: "நெறியுணர்ந்தார் சிந்தையுள் பூச்சீர்நேர் தங்கும்",
                line2: "பறியுணர்ந்தார் சிந்தையில் சூது.",
                tamilPorul:
                    "பிறர் வளம் சுரண்டாது வாழும் மரவாழைப் பூவின் சீரான அறநலம் போல், செம்மையான நெறியுணர்ந்தார் சிந்தையுள் அறச்சீர் நிலைத்துத் தங்கும்; அங்ஙனமே பிறர் பொருள் பறிப்பதை அறிந்த பறியுணர்ந்தார் சிந்தையில் வஞ்சகச் சூது நிலைத்துத் தங்கும்.",
                meaning:
                    "Just as the pure, non-parasitic virtue of the Vanda blossom abides steadily within the minds of those who understand righteous measure, calculating guile abides permanently within the minds of those trained in plunder."
            },
            {
                kuralNumber: 289,
                line1: "தகைமலர் விட்டுச் சதியன்றி ஓரார்",
                line2: "மிகைவினையால் மாய்ந்தே எழார்.",
                tamilPorul:
                    "பிறர் வளம் தீண்டாத தகைமலரான மரவாழையின் அளவுநெறியை விட்டு, பிறரை ஏமாற்றும் சதியன்றி வேறெதுவும் அறியாதோர், வரம்பற்ற மிகைவினைகளை ஆற்றி அதனாலேயே அப்பொழுதே மாய்ந்து மீண்டும் எழார்.",
                meaning:
                    "Abandoning the measured dignity of the bark-resting Vanda, those who know nothing other than fraudulent scheming commit boundless, immoderate wrongs—perishing on the spot through their own excess, never to rise again."
            },
            {
                kuralNumber: 290,
                line1: "மெய்வாழ்வும் வஞ்சர்க்கு நீங்கும் கவரார்க்கே",
                line2: "பொய்யாது வான்மலர்போல் விண்.",
                tamilPorul:
                    "பிறர் பொருளைத் திருடும் வஞ்சர்க்கு இவ்வுலகத்து உடம்பாகிய மெய்வாழ்வும் நழுவி நீங்கிவிடும்; ஆனால் பிறர் வளம் கவராத தூயோர்க்கே, மண்ணைத் தீண்டாமல் வான்வெளியில் பொலியும் மரவாழை வான்மலரைப் போல உயர்ந்த விண்ணுலக வாழ்வும் ஒருபோதும் பொய்யாது நிலைக்கும்.",
                meaning:
                    "Even the support of bodily life slips away from thieves and deceivers; yet for those who abstain from seizing what belongs to others—just like the sky-suspended Vanda thriving serenely aloft on pure rain and light—the celestial realm itself never fails."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 30: வாய்மை — மல்லிகைப்பூ (Kurals 291–300)
    // MILESTONE: 300 / 1,330 KURALS COMPLETED!
    // ======================================================================
    {
        chapterNumber: 30,                      // Automatically loads images/30.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "வாய்மை — மல்லிகைப்பூ",
        chapterTitle: "Veracity (Truthfulness) – The Madurai Malli Blossom",
        flowerName: "The Madurai Malli Blossom (மல்லிகைப்பூ)",
        tamilSummary:
            "முள்ளின்றிப் பல்லுயிர்க்கும் அமைதி நல்கும் மல்லிகைபோல் எவ்வுயிர்க்கும் அல்லல் தராத உரையே உண்மையாகி, அரும்பு மறைப்பதுபோல் மாசில் பெருநலம் நல்கிடின் மாயமும் மெய்யாகி, உள்பழுதைக் கன்றி உணர்த்தும் சிந்தைப்பூ ஓர்ந்த கரவேல் கரந்தபின் சிந்தையே தம்மைத் தெறும் என எச்சரித்து, வெண்மொட்டுப் போலகத்தில் வஞ்சமற நின்றிடின் மண்ணோர் அகமுழுதும் வாழ்வாகி, மென்மலர்போல் நேர்நெஞ்சால் மெய்யுரைக்கின் நோன்பொடு நன்கொடையும் ஆற்றுவோரின் மேலாகி, நறுமலர்போல் உண்மைக்கு நேர்சீரும் இன்று முறையனைத்தும் தாமே வரும் என நிறுவி, ஏய்க்காமை ஏய்க்காமை பூவொப்பின் வேறொன்றும் ஆயாமை ஆயாமை சீரென உயர்த்தி, வெள்ளிதழ் போல்வெளி தண்புனலால் மாசறும் உள்ளொளிக்கு உண்மையே சான்றெனத் தெளிவித்து, பூமிச் சுடரும் சுடரன்று மேலோர்க்குப் பூமெய்ச் சுடரே சுடரென ஒளிர்த்தி, கட்டவிழ் பூப்போல் தெளிந்தவற்றுள் உண்மையின் சுட்டிட மேலெதுவும் இன்று என முந்நூறாம் குறளில் நிறைவுசெய்யும் மல்லிகைப்பூவின் வாழ்வியல் — எவ்வுயிர்க்கும் துன்பமிலாத் தூய வாய்மையே அகத்தூய்மையின் சான்றும் எல்லா அறங்களையும் தன்னுள் அடக்கிய பேரொளியும் என்பதைக் குறள்கள் 291–300 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Marking our 300-Kural milestone across ten verified structural, aromatic, and twilight designs of the Madurai Malli Blossom, Chapter 30 elevates truthfulness from mere factual accuracy into harmless, radiant inner clarity. True veracity is speech that inflicts not the slightest distress on any living being (291); even a protective veil counts as truth if it yields spotless great good (292); never falsify what your own conscience knows, lest that very conscience scorch you from within (293); living wholly free from deceit in one's heart earns an enduring home in the hearts of all on earth (294); speaking truth from an honest heart outranks both penance and charity combined (295); no renown equals truthfulness, and every virtue gathers around it effortlessly on its own (296); remaining utterly free from deception makes searching after other virtues needless (297); water washes only the surface while truthfulness alone proves purity of mind (298); earthly flames are not true lamps—to the noble, the blossom-pure lamp of truth alone shines (299); and among everything clearly discerned in existence, nothing stands higher than truthfulness (300).",
        architecturalArc: [
            {
                range: "291–293",
                phase: "Harmlessness & Conscience",
                traits: "Thornless soothing white bloom • Protective green calyx-veil around bud • Bruised bud flushing purple-pink from within"
            },
            {
                range: "294–296",
                phase: "Harmony & Effortless Worth",
                traits: "Cherished across temples & homes • Pure heart-to-petal fragrance outranking showy austerity • Unfeigned GI-honored scent without dye"
            },
            {
                range: "297–299",
                phase: "Simplicity, Purity & Light",
                traits: "Complete sufficiency of unfeigned bloom • Rain-rinsed white petals vs. true inner essential oil • Twilight white star outshining smoky lamps"
            },
            {
                range: "300",
                phase: "Supreme Clarity",
                traits: "Clean unfurling from star-shaped green calyx affirming truth as life's unmatched summit"
            }
        ],
        greenThinkingPrinciple:
            "Nature runs on total biochemical honesty—a bloom never hides decay behind false freshness, never mixes venom into healing scent, and never substitutes surface rinsing for living inner health. Planetary sustainability demands that same unfeigned veracity from humanity: strip away illusion, align our outward words with our ecological footprint, cause no silent harm to the web of life, and let living truth guide every choice we pass to future generations.",
        kurals: [
            {
                kuralNumber: 291,
                line1: "மல்லிகை போலுண்மை என்னென்னில் எவ்வுயிர்க்கும்",
                line2: "அல்லல் தராத உரை.",
                tamilPorul:
                    "முள்ளோ நஞ்சோ இன்றித் தன் தூய வெண்மையாலும் குளிர்ந்த நறுமணத்தாலும் அனைத்து உயிர்களுக்கும் அமைதி நல்கும் மல்லிகை மலரைப் போல, உண்மை என்று கூறப்படுவது எதுவென்றால், உலகில் வாழும் எவ்வுயிர்க்கும் சிறிதும் அல்லல் தராத சொற்களைப் பேசும் உரையே ஆகும்.",
                meaning:
                    "Completely free of thorns or toxic sap, the Madurai Malli soothes every visiting creature with cool snow-white radiance and gentle fragrance. If one asks what truth truly is, it is speech that inflicts not the slightest distress upon any living being."
            },
            {
                kuralNumber: 292,
                line1: "அரும்பு மறைப்பதுபோல் மாயமும் மாசில்",
                line2: "பெருநலம் நல்கிடின் மெய்.",
                tamilPorul:
                    "தூய வெண்மலர் விரியும் வேளை வரும்வரை தன் இதழ்களைப் பச்சைப் புல்லிக்குள் மென்மையாக மூடி வைக்கும் மல்லிகை அரும்பின் மறைப்பைப் போல, குற்றமாகிய மாசு சிறிதுமில்லாத பெருநலத்தை உயிர்களுக்கு நல்கிடுமானால், தோற்ற மாயமாகிய பொய்யும்கூட மெய்யாகிய உண்மையாகவே கருதப்படும்.",
                meaning:
                    "Cradled safely inside pointed green calyx sepals that gently veil its snow-white petals until twilight so the bloom opens whole and unblemished, the jasmine bud conceals solely to protect. Even an outward veil or falsehood takes the rank of truth if it yields pure, unblemished great good."
            },
            {
                kuralNumber: 293,
                line1: "சிந்தைப்பூ ஓர்ந்த கரவேல் கரந்தபின்",
                line2: "சிந்தையே தம்மைத் தெறும்.",
                tamilPorul:
                    "உள்பழுதோ வாட்டமோ நேர்ந்த கணத்தில் தன் வெண்ணிதழே உள்ளிருந்தே கன்றிச் சிவந்து உண்மையை வெளிக்காட்டும் மல்லிகை போன்ற தூய சிந்தைப்பூ தெளிவாக ஓர்ந்து அறிந்தவற்றை ஒருபோதும் மறைத்துக் கரவேல்; அங்ஙனம் கரந்தபின் அச்சிந்தையே தம்மை உள்ளிருந்து சுட்டுத் தெறும்.",
                meaning:
                    "When a fresh jasmine bud is bruised or aged, its own inner chemistry blushes purple-pink from within—never hiding corruption behind a false snow-white mask. Never conceal or falsify what your own jasmine-pure conscience knows; once you falsify it, that very conscience will scorch you from within."
            },
            {
                kuralNumber: 294,
                line1: "வெண்மொட்டுப் போலகத்தில் வஞ்சமற நின்றிடின்",
                line2: "மண்ணோர் அகமுழுதும் வாழ்வு.",
                tamilPorul:
                    "அகமும் புறமும் ஒன்றிணைந்து மாசற்ற வெண்மொட்டாய் விரிந்து கோயில்கள் முதல் இல்லங்கள் வரை அனைவரின் உள்ளத்திலும் குடியிருக்கும் மல்லிகையைப் போல, தன் அகத்தில் வஞ்சமற நேர்மையுடன் நின்றிடின், இம்மண்ணோர் அனைவரின் அகமுழுதும் அவனது நிலைத்த வாழ்வாகும்.",
                meaning:
                    "Unfolding transparently from pure white bud to fragrant star without a hint of hidden poison—earning a cherished place in every home, temple, and heart across the land—Madurai Malli wins universal affection through honesty. Whoever lives wholly free from deceit within their heart dwells forever within the hearts of all upon the earth."
            },
            {
                kuralNumber: 295,
                line1: "மென்மலர்போல் நேர்நெஞ்சால் மெய்யுரைக்கின் நோன்பொடு",
                line2: "நன்கொடையும் ஆற்றுவோரின் மேல்.",
                tamilPorul:
                    "அகத்தே நிறைந்த தூய மணத்தை மென்மையான இதழ்களால் எவ்விதப் பாசாங்குமின்றிப் பரப்பும் மென்மலரான மல்லிகையைப் போல, நேர்நெஞ்சோடு மெய்யுரைத்து வாழ்ந்தால், அவன் கடுமையான நோன்போடு நன்கொடையும் ஆற்றுவோரைக் காட்டிலும் மேலானவன் ஆவான்.",
                meaning:
                    "Radiating pure, unfeigned fragrance straight from its living heart through soft white petals—without needing austere thorns or showy excess—the tender jasmine embodies effortless grace. Speaking truth in full harmony with an honest heart stands higher than those who practice both penance and generous giving."
            },
            {
                kuralNumber: 296,
                line1: "நறுமலர்போல் உண்மைக்கு நேர்சீரும் இன்று",
                line2: "முறையனைத்தும் தாமே வரும்.",
                tamilPorul:
                    "எவ்விதப் புற அலங்காரமும் இன்றித் தன் இயல்பான மணத்தாலேயே உலகம் போற்றும் பெருமை பெறும் நறுமலரான மல்லிகையைப் போல, உண்மைக்கு நிகரான நேர்சீர் வேறொன்றும் இல்லை; அந்த உண்மையே எவ்வித அயர்வுமின்றி வாழ்வின் நல்ல முறையனைத்தும் தாமே வந்து சேரச் செய்யும்.",
                meaning:
                    "Earning timeless renown across centuries purely through its authentic scent without artificial pigment or strain, the fragrant jasmine proves that honesty needs no contrivance. No glory equals truthfulness; without weariness or toil, every virtue comes to rest in it of its own accord."
            },
            {
                kuralNumber: 297,
                line1: "ஏய்க்காமை ஏய்க்காமை பூவொப்பின் வேறொன்றும்",
                line2: "ஆயாமை ஆயாமை சீர்.",
                tamilPorul:
                    "பிறரை ஏய்க்காமை ஏய்க்காமை என்னும் மாறா உண்மையில் தூய மல்லிகைப் பூவை ஒத்து நின்றுவிட்டால், பிற அறநெறிகள் வேறொன்றும் தேடி ஆயாமை ஆயாமை ஆகிய எளிமையே மிகச்சிறந்த சீராகும்.",
                meaning:
                    "Needing neither deceptive traps nor gilded disguise once its pure white essence stands intact, the Madurai Malli fulfills nature's entire design through simple veracity. If one equals this spotless bloom in never deceiving, never deceiving, then not seeking, not seeking any other virtue at all is supreme excellence."
            },
            {
                kuralNumber: 298,
                line1: "வெள்ளிதழ் போல்வெளி தண்புனலால் மாசறும்",
                line2: "உள்ளொளிக்கு உண்மையே சான்று.",
                tamilPorul:
                    "தூய மல்லிகையின் வெள்ளிதழ் மேல் படும் தூசியைக் குளிர்ந்த தண்புனல் கழுவி மாசறுப்பது போல, உடம்பின் வெளிப்பகுதி நீரால் மாசறும்; ஆனால் ஒருவரின் அகத்தே விளங்கும் உள்ளொளியாகிய அகத்தூய்மைக்கு அவர்தம் உண்மையே மெய்யான சான்றாகும்.",
                meaning:
                    "Cool water can rinse away surface dust from the snow-white exterior petals of jasmine, yet only its genuine inner fragrance confirms that the bloom is fresh and pure at its core. Outward cleanliness is achieved through cool water, whereas truthfulness alone stands as the unmistakable evidence of inner purity."
            },
            {
                kuralNumber: 299,
                line1: "பூமிச் சுடரும் சுடரன்று மேலோர்க்குப்",
                line2: "பூமெய்ச் சுடரே சுடர்.",
                tamilPorul:
                    "புற இருளை மட்டும் நீக்கும் இப்புவியின் எரியும் பூமிச் சுடர்கள் யாவும் மெய்யான சுடர் அன்று; உயர்ந்த மேலோர்க்கு, மாலை இருளிலும் ஒளிவீசும் மல்லிகை போன்ற பூமெய்ச் சுடராகிய வாய்மையே மெய்யான சுடராகும்.",
                meaning:
                    "Glowing serene and snow-white against twilight foliage without smoke or scorching flame, the jasmine blossom outshines every flickering external fire. Earthly lamps are not true lamps at all; to the noble, the blossom-pure lamp of truthfulness alone is the true lamp."
            },
            {
                kuralNumber: 300,
                line1: "கட்டவிழ் பூப்போல் தெளிந்தவற்றுள் உண்மையின்",
                line2: "சுட்டிட மேலெதுவும் இன்று.",
                tamilPorul:
                    "எவ்வித ஒளிவுமறைவுமின்றிப் பச்சைப் புல்லியிலிருந்து கட்டவிழ்ந்து விரியும் மல்லிகைப் பூவைப் போல நாம் மெய்யாக ஆராய்ந்து தெளிந்தவற்றுள், உண்மையைக் காட்டிலும் மேலானது என்று சுட்டிக்காட்டத் தக்கது வேறெதுவும் இல்லை.",
                meaning:
                    "Unfurling cleanly from its star-shaped green calyx into open, unblemished white perfection with nothing hidden inside, Madurai Malli leaves no room for doubt. Among all realities we have clearly discerned with certainty, there is nothing whatsoever to point out as higher than truthfulness."
            }
        ]
    },


    // ======================================================================
    // CHAPTER 31: வெகுளாமை — வெண்ஆம்பல் (Kurals 301–310)
    // ======================================================================
    {
        chapterNumber: 31,                      // Automatically loads images/31.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "வெகுளாமை — வெண்ஆம்பல்",
        chapterTitle: "Refraining from Anger – The Indian Night Water Lily",
        flowerName: "The Indian Night Water Lily (வெண்ஆம்பல்)",
        tamilSummary:
            "இலை துளைக்கும் பூச்சிகளிடமும் அமைதி காக்கும் பூப்போல் வல்லுழிக் கதம்வெல்பவனே மெய்யான வெற்றியாளன் என நிறுவி, வெள்ளாம்பல் போலாது கூடாக்கால் சீற்றம் பாழும் கொள்வழியும் அதனினும் மேற்கொடுமை இன்றெனத் தெளிவித்து, நீர்மலர்போல் எவ்வுயிர்க்கும் சீற்றத்தை நீக்காவிடின் பேரிடர்கள் ஆங்கே எழுமென எச்சரித்து, மென்மலர்போல் புன்முறுவலும் ஆர்களிப்பும் மாய்க்கும் வன்முனிவின் வேறெதிரி ஏதென வினவி, கூம்புமலர் போல்தம்மைப் பேணின் கதமோம்பல் வேண்டும் ஓம்பாரை அக்கதமே மாய்க்குமென உணர்த்தி, செற்றமாம் மாய்தழல் சுற்றமாம் தெப்பத்தையும் தெறுமெனக் காட்டி, தெப்பப்பூப் போலான் கதம்நிதியாய்ப் பூண்டவற்குத் தப்பாத மண்மோதல் போல் வீழ்வு உறுதியென உரைத்து, சூழ்தழல் பாய்வொப்பத் துன்பம் இழைக்கினும் தாழ்பூப்போல் சீறாமை மேலென உயர்த்தி, எண்ணத்தால் சீற்றம் விடின் மலரொப்ப எண்ணிய யாவும் வாய்த்திடுமென உறுதியளித்து, கடந்தார் மடிந்தார் இணையர் மலர்போல் கடிந்தார் கடிந்தார் நிகர் என்று நிறைவுசெய்யும் வெண்ஆம்பலின் வாழ்வியல் — வெப்பத்தையும் கோபத்தையும் அகற்றி குளிர்ந்த அமைதியுடன் வாழ்தலே தற்காப்பும் உயர்ந்த துறவுநிலையும் என்பதைக் குறள்கள் 301–310 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified nocturnal, aquatic, and non-retaliatory designs of the Indian Night Water Lily, Chapter 31 exposes anger as a self-consuming fire and reveals cool composure as supreme inner mastery. True restraint proves itself where one holds the power to strike, while restraint before the mighty carries little merit (301); anger is ruinous where powerless and unmatched in cruelty even where powerful (302); discarding anger toward every living being stops great calamities at their root (303); no fiercer enemy exists than wrath, which slays both outward smile and inner joy (304); guarding oneself begins with guarding against anger, lest wrath destroy the unguarded from within (305); anger is a fire consuming its holder and scorching away even the protective raft of kindred (306); ruin befalls one who prizes wrath as unfailingly as a fist striking solid earth (307); even under flame-like agony, refraining from wrath stands as the highest nobility (308); casting anger out of thought brings every aspiration swiftly within reach (309); and while those who cross bounds in wrath stand equal to the dead, those who banish anger completely stand equal to great renunciates (310).",
        architecturalArc: [
            {
                range: "301–303",
                phase: "Restraint & Root Evil",
                traits: "Calm thornless bloom beside insect-chewed pads • Shunning scorching glare • Harmonious aquatic sanctuary"
            },
            {
                range: "304–306",
                phase: "Inner Fire & Raft",
                traits: "Smiling white petals & golden joy • Daytime folding to shield vital core • Buoyant leaf-raft vs. devouring flame"
            },
            {
                range: "307–309",
                phase: "Certainty & Stillness",
                traits: "Ripple-yielding float vs. earth-striking ruin • Low water-level endurance • Moonlit effortless unfolding"
            },
            {
                range: "310",
                phase: "Death vs. Renunciation",
                traits: "Sixfold cascading Pulima finale uniting cool floral stillness with true sagehood"
            }
        ],
        greenThinkingPrinciple:
            "Ecosystems do not overheat in revenge—just as the Indian Night Water Lily avoids scorching midday glare, yields smoothly to water ripples without snapping, and opens in cool stillness even with insect-nibbled leaves, planetary peace and human resilience endure only when we replace reactive combustion with cool, deliberate composure that protects our shared raft of life.",
        kurals: [
            {
                kuralNumber: 301,
                line1: "வல்லுழிப் பூப்போல் கதம்வெல்வான் தாழுழி",
                line2: "வெல்லினும் வெல்லாக்கால் யாது.",
                tamilPorul:
                    "தன் இலைகளைச் சிறுபூச்சிகள் துளைத்தபோதும் முள்ளோ நஞ்சோ இன்றி அமைதியாய்க் குளிர்ச்சி பரப்பும் வெண்ஆம்பல் பூவைப் போல, தன் வலிமை செல்லும் எளியோரிடத்துச் சினமாகிய கதத்தை வெல்பவனே மெய்யான சினம் வெல்வான்; தான் வலிமை தாழ்ந்து நிற்கும் வலியோரிடத்து அதனை வெல்லினும் என்ன, வெல்லாக்கால் என்ன யாது?",
                meaning:
                    "Floating gently without thorns or retaliation even when tiny pond insects nibble right across its broad green pads, the Night Water Lily models cool restraint precisely where it stands unchallenged. True mastery over anger belongs to one who conquers wrath where their power can strike; where they stand weaker and powerless, what does it matter whether they subdue it or not?"
            },
            {
                kuralNumber: 302,
                line1: "வெள்ளாம்பல் போலாது கூடாக்கால் சீற்றம்பாழ்",
                line2: "கொள்வழியும் மேற்கொடுமை இன்று.",
                tamilPorul:
                    "சுடும் உச்சிவெயிலில் கொதித்து விரியாமல் குளிர்நிலவில் மட்டுமே மலரும் வெள்ளாம்பல் போலாது, தன் சினம் செல்லக் கூடாக்கால் கொள்ளும் சீற்றம் பாழாகும்; அச்சீற்றம் தாக்கிக் கொள்ளும் வழியிலும் அதனைக் காட்டிலும் மேற்கொடுமையான தீமை வேறெதுவும் இன்று.",
                meaning:
                    "Unlike the White Night Water Lily that refuses to flare open in scorching afternoon glare, anger is ruinous wherever it lacks the power to prevail—and even where it has full power to strike home, nothing on earth is a greater cruelty than wrath itself."
            },
            {
                kuralNumber: 303,
                line1: "நீர்மலர்போல் எவ்வுயிர்க்கும் சீற்றத்தை நீக்குக",
                line2: "பேரிடர்கள் ஆங்கே எழும்.",
                tamilPorul:
                    "நீர்ப்பரப்பில் முள்ளின்றி மிதந்து வண்டுகளுக்கும் நீருயிர்களுக்கும் இணக்கமாய் வாழும் நீர்மலரான வெண்ஆம்பலைப் போல, உலகின் எவ்வுயிரிடத்தும் சீற்றத்தை முற்றிலும் நீக்குக; வாழ்வின் பேரிடர்கள் அனைத்தும் அந்தச் சீற்றத்திலிருந்தே ஆங்கே எழும்.",
                meaning:
                    "Resting harmoniously upon cool pond water as a thornless refuge shared with visiting beetles and aquatic life, the water lily harbors hostility toward none. Cast away anger completely toward every living being, for every great calamity springs straight out of that root."
            },
            {
                kuralNumber: 304,
                line1: "மென்மலர்போல் புன்முறுவல் ஆர்களிப்பும் மாய்க்கின்ற",
                line2: "வன்முனிவின் வேறெதிரி ஏது.",
                tamilPorul:
                    "வெண்மையான மென்மலர் போல் முகத்தில் மலரும் புன்முறுவலையும், அதன் பொற்கரு போல் அகத்தில் நிறைந்த ஆர்களிப்பாகிய மகிழ்ச்சியையும் ஒருசேர மாய்த்து அழிக்கின்ற வன்முனிவாகிய சினத்தை விட, உயிர்க்கு வேறொரு கொடிய எதிரி ஏது?",
                meaning:
                    "Just as scorching midday heat collapses both the crisp snow-white smiling petals and the warm golden heart of the tender lily, fierce wrath slays both the gentle smile upon the face and the deep joy within the heart. What fiercer adversary could possibly exist beyond such destructive anger?"
            },
            {
                kuralNumber: 305,
                line1: "கூம்புமலர் போல்தம்மைப் பேணின் கதமோம்பல்",
                line2: "ஓம்பாரை மாய்க்கும் கதம்.",
                tamilPorul:
                    "சுடும் பகல் வெப்பத்தில் கருகிவிடாமல் தன்னைக் காத்துக்கொள்ள இதழ்களை உள்ளே குவித்துக் கூம்பும் வெண்ஆம்பல் மலரைப் போல, ஒருவர் தம்மைப் பேண விரும்பினால் சினமாகிய கதம் எழாமல் ஓம்புக; அங்ஙனம் ஓம்பாரை அக்கதமே உள்ளிருந்தே மாய்த்துவிடும்.",
                meaning:
                    "Folding its delicate petals calmly shut before midday heat can scorch its living core, the water lily preserves its own vitality through timely inward restraint. If you wish to safeguard yourself, guard steadfastly against wrath—for wrath itself destroys those who fail to guard against it."
            },
            {
                kuralNumber: 306,
                line1: "செற்றமாம் பூவொவ்வா அண்டினோர் மாய்தழல்",
                line2: "சுற்றமாம் தெப்பம் தெறும்.",
                tamilPorul:
                    "குளிர்நீரில் மிதக்கும் ஆம்பல் பூவை ஒவ்வாமல் தன்னை அண்டினோரை உள்ளிருந்தே மாய்க்கும் தழலாகிய செற்றம் என்னும் சினம், துயர்க்கடலில் காக்கும் சுற்றமாகிய பாதுகாப்புத் தெப்பத்தையும் சுட்டுத் தெறும்.",
                meaning:
                    "Unlike the cool floating lily whose buoyant pads steady small pond-dwellers safely atop the water, wrath is a devouring fire that destroys all who harbor it—and burns away even the protective raft of one's own kindred."
            },
            {
                kuralNumber: 307,
                line1: "தெப்பப்பூப் போலான் கதம்நிதியாய்ப் பூண்டவற்குத்",
                line2: "தப்பாத மண்மோதல் வீழ்வு.",
                tamilPorul:
                    "நீரலையில் மோதாமல் அமைதியாய் மிதக்கும் தெப்பப்பூவான வெண்ஆம்பலைப் போலான் ஆகி, சினமாகிய கதத்தையே சிறந்த நிதியாகக் கருதிப் பூண்டவற்கு, அகன்ற மண்ணில் கரத்தால் மோதல் தவறாமல் படுவது போலத் தப்பாத வீழ்வே நேரும்.",
                meaning:
                    "Unlike the raft-floating water lily that yields smoothly to pond ripples without striking back, one who treasures wrath as a prized possession meets ruin as unfailingly as a hand striking solid earth never misses its mark."
            },
            {
                kuralNumber: 308,
                line1: "சூழ்தழல் பாய்வொப்பத் துன்பம் இழைக்கினும்",
                line2: "தாழ்பூப்போல் சீறாமை மேல்.",
                tamilPorul:
                    "நாற்புறமும் சூழ்ந்தெரியும் தழலில் பாய்வதை ஒத்த கொடிய துன்பத்தை ஒருவன் தனக்கு இழைக்கினும், நீர்மட்டத்தில் தாழ்ந்து அமைதியாய் ஒளிரும் வெண்ஆம்பல் பூவைப் போல, அவ்வேளையிலும் கொதித்துச் சீறாமல் இருத்தலே மிக மேலானது.",
                meaning:
                    "Resting calmly at water level without bristling or striking back even when pierced by insects or pressed by scorching noon glare, the low-floating lily endures without rage. Even if someone inflicts agony as fierce as plunging into surrounding flames, refraining from anger remains the supreme excellence."
            },
            {
                kuralNumber: 309,
                line1: "எண்ணிய யாவும் மலரொப்ப வாய்த்திடும்",
                line2: "எண்ணத்தால் சீற்றம் விடின்.",
                tamilPorul:
                    "குளிர்நிலவில் அமைதியாய் விரியும் வெண்ஆம்பல் மலர் எவ்விதப் போராட்டமுமின்றித் தனக்குரிய வண்டுகளையும் நிறைவையும் தாமே பெறுவதை ஒப்ப, தன் எண்ணத்தால் சீற்றத்தை முற்றிலும் விட்டு நீக்கினால், மனத்தில் எண்ணிய நன்மைகள் யாவும் உடனே வாய்த்திடும்.",
                meaning:
                    "Unfolding serenely under cool moonlight so every pollinator and blessing gathers effortlessly to its golden center without turmoil, the Night Water Lily achieves fulfillment through stillness. Everything the mind conceives will swiftly come within reach if one casts away anger from one's thoughts."
            },
            {
                kuralNumber: 310,
                line1: "கடந்தார் மடிந்தார் இணையர் மலர்போல்",
                line2: "கடிந்தார் கடிந்தார் நிகர்.",
                tamilPorul:
                    "சினத்தால் தன் எல்லை வரம்பு கடந்தார் உயிரிழந்து மடிந்தார்க்கு இணையர் ஆவர்; குளிர்ந்த வெண்ஆம்பல் மலர் போல் வெம்மையையும் சீற்றத்தையும் முற்றிலும் கடிந்தார், உலகப் பற்று அனைத்தும் கடிந்த பெருந்துறவியர்க்கு நிகராவர்.",
                meaning:
                    "Those who cross all bounds in fierce anger stand equal to the dead; those who banish anger completely—radiating the cool, unprovoked stillness of the Night Water Lily—stand equal to the great renunciates who have cast off all worldly bonds."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 32: இன்னாசெய்யாமை — துளசிப்பூ (Kurals 311–320)
    // ======================================================================
    {
        chapterNumber: 32,                      // Automatically loads images/32.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "இன்னாசெய்யாமை — துளசிப்பூ",
        chapterTitle: "Not Doing Evil (Non-Harm) – The Holy Basil Blossom",
        flowerName: "The Holy Basil Blossom (துளசிப்பூ)",
        tamilSummary:
            "வளநிதியம் வாய்த்தாலும் துளசிப்போல் எவர்க்கும் தீங்கீயாப் பாங்கினைத் தூயோர் நெறியாக்கி, கசக்கினும் பூமணம்போல் காய்ந்தலைத்தும் வசையிலார் மாற்றீயார் தீங்கென நிறுவி, தண்மலர் நீத்துத் தீதின்றே எதிர்த்தார்க்கும் பதில்தீங்கால் மீளாத் துயர் வருமென எச்சரித்து, பொங்கும்பூப்போல் நலித்தார் தம்மையே தண்டிக்கப் பங்கமுற நன்கீந்தே நீங்குக என உயர்த்தி, வேற்றிடரைத் தம்மிடராய் வாழ்பூநேர் ஓம்பா வழி ஆழ்மதியால் ஏதாகும் என வினவி, முற்றத்துப் பூப்போல வெய்யதாய்க் கண்டவை மற்றோர்பால் ஆற்றாமை சீரெனத் தெளிவித்து, நுண்மலர்போல் எள்ளளவும் எப்பொழுதும் பல்லோர்க்கும் எண்ணத்தால் தீதொழித்தல் மேலென வரையறுத்து, தந்துயரம் உள்தெளிவோன் பூவொதுக்கிப் பல்லினத்தும் வெந்துயரம் ஆற்றிடுதல் ஏன் எனக் கேள்வி எழுப்பி, காலையில் பூநீத்து வேற்றோர்பால் தீதூட்டின் மாலையில் தம்பால் உறும் என இயற்கை விதியை உணர்த்தி, துன்பனைத்தும் துன்பீந்தார் பாலாகும் துன்பின்மை பூப்போல் நயந்து துன்பீயார் என நிறைவுசெய்யும் துளசிப்பூவின் வாழ்வியல் — எச்சூழலிலும் எவ்வுயிர்க்கும் சிறிதும் துன்பம் விளைவிக்காமல் தீமைக்கும் நன்மையே திருப்பித் தரும் பேரன்பே மெய்யான அறிவும் அமைதியும் என்பதைக் குறள்கள் 311–320 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified aromatic, thornless, and courtyard-healing designs of the Holy Basil Blossom, Chapter 32 raises non-harm from passive restraint into disarming, active benevolence. Even when wealth promising great glory stands within reach, refusing to harm anyone is the firm resolve of the pure (311); even when others torment you out of spite, the blameless never retaliate with injury (312); inflicting harm in return—even on unprovoked foes—breeds inescapable sorrow (313); the truest way to punish wrongdoers is to answer with such pure goodness that they feel humbled, and then let go (314); deep intellect means nothing if one fails to guard against another's suffering as one's own (315); whatever you have personally experienced as painful, never inflict upon another (316); eliminating mind-born harm in even the tiniest measure, at any hour, toward anyone is supreme virtue (317); knowing firsthand the ache of one's own sorrow, inflicting scorching pain on other living kinds defies all reason (318); feeding harm to others in the morning brings it straight back onto oneself by evening (319); and because all sorrow recoils upon sorrow-givers, those who truly desire freedom from suffering never inflict pain on any being (320).",
        architecturalArc: [
            {
                range: "311–313",
                phase: "Non-Retaliation",
                traits: "Non-invasive courtyard bloom • Bruised whorls releasing healing scent • Cool thornless calm vs. inescapable retaliation"
            },
            {
                range: "314–316",
                phase: "Disarming Empathy",
                traits: "Surging fragrance disarming rough hands • Air-purifying bee sanctuary • Living peacefully without crowding neighbors"
            },
            {
                range: "317–319",
                phase: "Universal Law",
                traits: "Venomless microscopic florets • Rejecting needless hurt across species • Morning nectar reaping evening harmony"
            },
            {
                range: "320",
                phase: "Law of Recoil",
                traits: "Fourfold rhythmic finale sealing harmlessness as the sole path to freedom from sorrow"
            }
        ],
        greenThinkingPrinciple:
            "Every injury sent into the living ecosystem returns along the same shared circuit—air, water, soil, and living web bind cause and return within a single day's cycle. Just as Holy Basil answers rough touch with healing fragrance and sustains pollinators without thorn or toxin, humanity secures freedom from ecological crisis only by refusing to inflict on the Earth or any fellow species what we would never endure ourselves.",
        kurals: [
            {
                kuralNumber: 311,
                line1: "வளநிதியம் வாய்த்தாலும் தூயோர் எவர்க்கும்",
                line2: "துளசிப்போல் தீங்கீயாப் பாங்கு.",
                tamilPorul:
                    "அருகில் வளரும் செடிகளை நெருக்கி அழிக்காமல் தன் இயல்பான தூய்மையோடு முற்றத்தில் தழைக்கும் துளசிப்பூவைப் போல, உயர்ந்த பெருமையும் வளமும் தரும் சீர்நிதியம் வாய்த்தாலும் எவர்க்கும் எவ்விதத் தீங்கும் ஈயாமல் வாழ்வதே குற்றமற்ற தூயோரின் உறுதியான பாங்காகும்.",
                meaning:
                    "Flourishing cleanly along village courtyards without crowding or poisoning neighboring plants to claim rich ground, the Holy Basil blossom models uncorrupted gentleness. Even if wealth yielding lofty splendor should come within reach, refusing to inflict harm upon anyone is the steadfast resolve of the pure."
            },
            {
                kuralNumber: 312,
                line1: "கசக்கினும் பூமணம்போல் காய்ந்தே அலைத்தும்",
                line2: "வசையிலார் மாற்றீயார் தீங்கு.",
                tamilPorul:
                    "முரட்டுக் கைகளால் கிள்ளிக் கசக்கினும் முள்ளோ நஞ்சோ இன்றி உடனே தூய நறுமணம் பரப்பும் துளசிப் பூவின் மணத்தைப் போல, பிறர் உள்ளம் காய்ந்து பகைமை கொண்டு தம்மை அலைத்து வருத்தினாலும், குற்றமற்ற வசையிலார் பதிலுக்குத் தீங்கை மாற்றி ஈய மாட்டார்.",
                meaning:
                    "Even when pinched, bruised, or crushed between rough fingers, the Holy Basil's floral whorls answer instantaneously with soothing, air-purifying fragrance rather than thorns or bitter sap. Even when others grow spiteful and torment them, the blameless never repay injury with harm in return."
            },
            {
                kuralNumber: 313,
                line1: "எதிர்த்தார்க்கும் தீதின்றே தண்மலர் நீத்தே",
                line2: "பதில்தீங்கால் மீளாத் துயர்.",
                tamilPorul:
                    "எந்தப் பிழையும் செய்யாமல் குளிர்ச்சி நல்கும் தண்மலரான துளசியின் அறநெறியை நீத்து, தம் மீது காரணமின்றித் தீதின்றே பகைகொண்டு எதிர்த்தார்க்கும் பதிலுக்குத் தீங்கு செய்தால், அச்செயல் எக்காலத்தும் மீளாத கொடிய துயரையே உண்டாக்கும்.",
                meaning:
                    "Never striking back even when neglected or brushed roughly along courtyard paths, the cool Holy Basil blossom preserves unbroken peace. Forsaking that calm nature to inflict retaliatory harm—even upon those who turned hostile without provocation—brings inescapable sorrow afterward."
            },
            {
                kuralNumber: 314,
                line1: "பொங்கும்பூப் போல்நலித்தார் தம்மையே தண்டிக்கப்",
                line2: "பங்கமுற நன்கீந்தே நீங்கு.",
                tamilPorul:
                    "தீண்டப்பட்ட கணத்திலேயே மேன்மேலும் நறுமணம் பொங்கும் துளசிப் பூவைப் போல, தமக்குத் தீங்கிழைத்து நலித்தார் தம்மையே தண்டிப்பதற்கான சிறந்த வழி, அவரே உள்ளம் நாணிப் பங்கமுறும்படி அவருக்கு நல்லனவற்றை நன்கீந்துவிட்டு அதனை மறந்து நீங்கிவிடுதலே ஆகும்.",
                meaning:
                    "Overflowing with richer healing scent the very moment it is handled harshly, Holy Basil disarms roughness solely through goodness. To punish those very ones who have harmed you, bestow pure kindness upon them until they feel deeply humbled, and then simply let go and move on."
            },
            {
                kuralNumber: 315,
                line1: "ஆழ்மதியால் ஏதாகும் வேற்றிடரைத் தம்மிடராய்",
                line2: "வாழ்பூநேர் ஓம்பா வழி.",
                tamilPorul:
                    "தன் சூழலின் காற்றைத் தூய்மைப்படுத்தித் தேனீக்களையும் உயிர்களையும் தன் வாழ்வெனப் பேணி வாழும் துளசிப்பூவுக்கு நேராக, மற்ற வேற்று உயிர்களுக்கு நேரும் இடரைத் தமக்கு நேர்ந்த இடராகக் கருதி ஓம்பாத வழியில், ஒருவர் பெற்ற ஆழ்ந்த மதியால் ஏதாகும் பயன்?",
                meaning:
                    "Purifying the surrounding air and sustaining native stingless bees and honeybees as though the whole courtyard's health were its own pulse, the living Holy Basil protects its neighbors continuously. What use is deep intellect if one fails to guard against another creature's affliction as though it were one's own?"
            },
            {
                kuralNumber: 316,
                line1: "முற்றத்துப் பூப்போல வெய்யதாய்க் கண்டவை",
                line2: "மற்றோர்பால் ஆற்றாமை சீர்.",
                tamilPorul:
                    "இல்லத்து முற்றத்தில் வளர்ந்து பிற செடிகளுக்கு எவ்விதக் கெடுதலும் தாராத துளசிப் பூவைப் போல, தமக்குக் கொடிய வெய்யதாகத் துன்பம் தருவன என்று தாம் அனுபவித்துக் கண்டவற்றை மற்றோர்பால் ஆற்றாமல் தவிர்த்தலே உயர்ந்த சீராகும்.",
                meaning:
                    "Standing peacefully in the home courtyard without ever inflicting the blight, crowding, or sting it would not endure itself, the Holy Basil models lived empathy. Whatever one has oneself experienced and recognized as painful, refraining from inflicting it upon another is true nobility."
            },
            {
                kuralNumber: 317,
                line1: "நுண்மலர்போல் எள்ளளவும் எப்பொழுதும் பல்லோர்க்கும்",
                line2: "எண்ணத்தால் தீதொழித்தல் மேல்.",
                tamilPorul:
                    "தன் நுண்ணிய மலர்களிலும் ஒரு சிறு துளியளவு கூட நஞ்சோ முள்ளோ இல்லாமல் எந்நேரமும் வண்டுகளுக்கும் மாந்தர்க்கும் நலம் தரும் துளசி நுண்மலரைப் போல, எள்ளளவும் எப்பொழுதும் பல்லோர்க்கும் எண்ணத்தால் எழும் தீமையை முற்றிலும் ஒழித்தலே மேலான அறமாகும்.",
                meaning:
                    "Holding not even a microscopic trace of venom or barb inside its delicate whorled florets at any hour of day or night, the tiny Holy Basil blossom stays wholly benign to every visitor. Refraining from mind-born harm in even a sesame-seed's measure, at any time, toward anyone whatsoever stands supreme."
            },
            {
                kuralNumber: 318,
                line1: "தந்துயரம் உள்தெளிவோன் பூவொதுக்கிப் பல்லினத்தும்",
                line2: "வெந்துயரம் ஆற்றிடுதல் ஏன்.",
                tamilPorul:
                    "தனக்கு நேரும் தந்துயரத்தின் கொடுமையைத் தன் உள்ளத்தில் தெளிவாக அறிந்து உணர்பவன், எவ்வுயிரையும் வாட்டாத துளசிப் பூவின் நெறியை ஒதுக்கிவிட்டு, உலகின் பல்லினங்களுக்கும் கொடிய வெந்துயரத்தை ஆற்றிடுவது எதற்காக ஏன்?",
                meaning:
                    "Setting aside the harmless grace of the Holy Basil blossom that wounds no living creature, why on earth does a person—who clearly knows inside the sting of their own sorrow—go on inflicting scorching sorrow upon every other living kind?"
            },
            {
                kuralNumber: 319,
                line1: "காலையில் பூநீத்து வேற்றோர்பால் தீதூட்டின்",
                line2: "மாலையில் தம்பால் உறும்.",
                tamilPorul:
                    "காலையில் இதழ் விரித்து வண்டுகளுக்குத் தேனூட்டி மாலை வரை நலமே விதைக்கும் துளசிப் பூவின் நெறியை நீத்து, காலையில் வேற்றோர்பால் தீமை என்னும் தீதை ஊட்டினால், அத்தீமை மாலையில் தானே திரும்பித் தம்பால் வந்து உறும்.",
                meaning:
                    "Unfolding its tiny florets at dawn to offer pure nectar and clean air all day long, the Holy Basil reaps unbroken harmony by dusk. Forsaking that bloom's way, if one feeds harm to others in the morning, that very harm returns to befall oneself by evening."
            },
            {
                kuralNumber: 320,
                line1: "துன்பனைத்தும் துன்பீந்தார் பாலாகும் துன்பீயார்",
                line2: "துன்பின்மை பூப்போல் நயந்து.",
                tamilPorul:
                    "உலகில் விளையும் துன்பங்கள் அனைத்தும் பிறர்க்குத் துன்பம் ஈந்தாரிடமே திரும்பி வந்து சேரும்; ஆகையால் எவ்வுயிர்க்கும் துன்பம் தராத துளசிப்பூவைப் போலத் துன்பமில்லாத வாழ்வை உள்ளம் நயந்து விரும்புவோர், பிறர்க்கு ஒருபோதும் துன்பம் ஈய மாட்டார்.",
                meaning:
                    "Every sorrow in existence recoils straight back upon those who inflicted sorrow; therefore, desiring a life untouched by suffering—just like the healing, unharming Holy Basil blossom—the wise never inflict sorrow upon any being."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 33: கொல்லாமை — கடம்பப்பூ (Kurals 321–330)
    // ======================================================================
    {
        chapterNumber: 33,                      // Automatically loads images/33.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "கொல்லாமை — கடம்பப்பூ",
        chapterTitle: "Non-Killing (Reverence for All Life) – The Kadamba Blossom",
        flowerName: "The Kadamba Blossom (கடம்பப்பூ)",
        tamilSummary:
            "பொற்பூப்போல் மாய்க்காமையே அருட்செயலாகவும் மாய்த்தால் இருட்செயல் யாவும் மிகுவதாகவும் நிறுவி, கடம்பம்போல் ஊண்பகிர்ந்து பன்னினம் காத்தலே திடமறையோர் சேர்த்தவையுள் மேலென உயர்த்தி, மென்மலர்போல் மேலாம் செகுக்காமையும் அஃதடுத்து நன்வாய்மை சேர்வதும் சீரெனத் தெளிவித்து, பந்துப்பூ காட்டும் திருவழி எவ்வுயிரும் சிந்தையுள் மாய்க்காத் தடமென வரையறுத்து, மழைப்பூப்போல் மண்வெருண்டு பற்றகன்றோர் தம்முள் அழிவொதுக்கிக் காப்பவனே கோனாகி, வெண்முடிப்பூப்போல் வதையா நோன்புடையோன் ஆவியை வீழ்த்தும் நமனும் அண்டான் என உறுதியளித்து, தம்மாவி போயினும் பூப்போல் அயலொன்றின் செம்மாவி போக்கல் தவிர்க்க உணர்த்தி, நல்மலர்போல் வண்மை மிகுமெனினும் மேலோர்க்கு வல்வதையால் சேர்வளம் கீழெனக் காட்டி, முள்ளிலாப் பூநீத்து மாய்க்கும் தொழிலாளர் தெள்ளியோர் நெஞ்சில் கசடென்று சுட்டி, சிதைமெய்யின் நொந்தழிவோர் பூவழி விட்டு வதைசெய்து மூச்சறுத்தோரே என்று நிறைவுசெய்யும் கடம்பப்பூவின் வாழ்வியல் — எவ்வுயிரையும் கொல்லாமல் பகிர்ந்து காக்கும் பேராற்றலே எல்லா அறங்களுக்கும் மகுடமும் மரணத்தையும் வெல்லும் கவசமும் என்பதைக் குறள்கள் 321–330 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified structural, mutualistic, and monsoon-sanctuary designs of the Kadamba Blossom, Chapter 33 crowns non-killing as the supreme moral law uniting all scriptures and safeguarding life itself. Non-killing is the essence of righteous action, whereas slaying multiplies every dark evil (321); sharing food and protecting all living species ranks chief among all precepts compiled by steadfast sages (322); refraining from taking life stands pre-eminently supreme, with pure truthfulness standing right beside it (323); the blessed path is the way of life that never slays any being even in thought (324); among all renunciates who depart worldly attachment, the one who shuns slaughter and protects life stands foremost as sovereign (325); even life-felling Lord Yama will never draw near the life of one steadfast in the vow of non-killing (326); even should one's own breath depart, one must never extinguish the sweet life of another creature (327); no matter how vast the gain appears, wealth won through violent slaughter is utterly base to the noble (328); those who make slaughter their trade stand as defiled dross in the minds of the discerning (329); and those wasting away in wretched, diseased bodies are those who once forsook harmlessness and severed living breath from bodies through slaughter (330).",
        architecturalArc: [
            {
                range: "321–323",
                phase: "Supreme Precept",
                traits: "Harmless golden sphere • 360-degree open nectar banquet for bees, birds & bats • Soft thornless gentleness paired with open truth"
            },
            {
                range: "324–326",
                phase: "Path, Sovereign & Yama",
                traits: "All-directional welcoming orb • High monsoon canopy detachment • White-crowned floral continuity repelling Lord Yama"
            },
            {
                range: "327–329",
                phase: "Absolute Vow & Purity",
                traits: "Quiet monsoon shedding without harming others • Sunlight-and-rain prosperity vs. bloody gain • Thornless refuge vs. slaughter trade"
            },
            {
                range: "330",
                phase: "Wholeness vs. Severing",
                traits: "Hundreds of florets thriving around one living core contrasted with the ruin of tearing breath from body"
            }
        ],
        greenThinkingPrinciple:
            "The living biosphere flourishes through mutualism rather than extermination—every species removed for convenience or profit tears a vital thread from the very web sustaining human life. Just as the thornless Kadamba feeds bees, moths, sunbirds, and fruit bats openly across its 360-degree golden sphere without killing a single visitor, humanity achieves true security and ecological continuity only when reverence for every living breath becomes our non-negotiable standard.",
        kurals: [
            {
                kuralNumber: 321,
                line1: "அருட்செயல் பொற்பூப்போல் மாய்க்காமை மாய்த்தால்",
                line2: "இருட்செயல் யாவும் மிகும்.",
                tamilPorul:
                    "முள்ளோ நஞ்சோ இன்றிப் பொன்நிறப் பந்தாய்ப் பூத்து எவ்வுயிரையும் சிதைக்காமல் ஊட்டும் கடம்பப் பொற்பூவைப் போல, ஓர் உயிரையும் மாய்க்காமல் வாழ்தலே மெய்யான அருட்செயலாகும்; அதற்கு மாறாக உயிர்களை மாய்த்தால், உலகின் தீய இருட்செயல்கள் யாவும் தொடர்ந்து மிகும்.",
                meaning:
                    "Unfolding its radiant golden-orange floral globe without thorns or traps to sustain every visiting creature peacefully, the Kadamba blossom embodies harmless grace. True righteous action is refraining from slaying any life; if one kills, every dark deed of evil multiplies in its wake."
            },
            {
                kuralNumber: 322,
                line1: "கடம்பம்போல் ஊண்பகிர்ந்து பன்னினம் காத்தல்",
                line2: "திடமறையோர் சேர்த்தவையுள் மேல்.",
                tamilPorul:
                    "நூற்றுக்கணக்கான நுண்மலர்களை முந்நூற்று அறுபது பாகை திறந்த விருந்தாக்கித் தேனீக்கள், வண்ணத்துப்பூச்சிகள், பறவைகள், வௌவால்கள் எனப் பன்னினங்களுக்கும் தேனூட்டும் கடம்பம்பூவைப் போல, தம் உணவைப் பகிர்ந்து பல்லின உயிர்களையும் காத்து ஓம்புதலே திடமறையோர் தொகுத்துச் சேர்த்த அறங்கள் அனைத்தினுள்ளும் மேலானதாகும்.",
                meaning:
                    "Opening hundreds of exposed, harmless nectar florets across a 360-degree aerial sanctuary that nourishes bees, butterflies, moths, sunbirds, and fruit bats alike, the Kadamba blossom lives as an open table for creation. Sharing sustenance and safeguarding diverse living beings stands supreme among all precepts gathered by steadfast sages of scripture."
            },
            {
                kuralNumber: 323,
                line1: "மென்மலர்போல் மேலாம் செகுக்காமை அஃதடுத்து",
                line2: "நன்வாய்மை சேர்வதும் சீர்.",
                tamilPorul:
                    "வன்மையற்ற மென்மலராகிய கடம்பப்பூத் தீங்கின்றி ஒளிர்வது போல, தனித்த உயரிய அறமாக மேலானது எந்த உயிரையும் செகுக்காமல் இருத்தலே ஆகும்; அஃதடுத்து அதற்குத் துணையாக நன்வாய்மையைச் சேர்ந்து நிற்பதும் உயர்ந்த சீராகும்.",
                meaning:
                    "Radiating soft, unguarded perfection without a single hostile edge or hidden deception, the tender Kadamba blossom unites gentleness with complete openness. Pre-eminently supreme among all virtues is refraining from taking life; standing right beside it, adhering to pure truthfulness is also true excellence."
            },
            {
                kuralNumber: 324,
                line1: "பந்துப்பூ காட்டும் திருவழி எவ்வுயிரும்",
                line2: "சிந்தையுள் மாய்க்காத் தடம்.",
                tamilPorul:
                    "அனைத்துத் திசைகளிலும் சமமாகத் திறந்து உயிர்களை வரவேற்கும் கடம்பப் பந்துப்பூ உலகிற்குக் காட்டும் மெய்யான திருவழி எதுவென்றால், எவ்வுயிரையும் தம் சிந்தையுள்ளும்கூட மாய்க்காமல் போற்றி வாழும் தடமே ஆகும்.",
                meaning:
                    "Opening evenly in every direction like a luminous golden orb welcoming winged life without barrier or ambush, the spherical Kadamba bloom reveals nature's sacred course. The truly blessed path is the way of life that refrains from slaying any living creature even within one's own thought."
            },
            {
                kuralNumber: 325,
                line1: "மழைப்பூப்போல் மண்வெருண்டு பற்றகன்றோர் தம்முள்",
                line2: "அழிவொதுக்கிக் காப்பவனே கோன்.",
                tamilPorul:
                    "மழைக்காலத்தில் உயர்ந்த மரக்கிளைகளில் பூத்து மண்ணின் பூசல்களின்றிப் பல்லுயிரை ஊட்டும் மழைப்பூவான கடம்பத்தைப் போல, மண்ணுலகப் பிறப்புச் சுழலை வெருண்டு உலகப் பற்றிலிருந்து அகன்ற துறவோர் தம்முள், உயிரழிவை ஒதுக்கி உயிர்களைக் காப்பவனே முதன்மையான கோன் ஆவான்.",
                meaning:
                    "Blooming high in the monsoon canopy far above earthly strife while sheltering wildlife in its broad, cool foliage, the rain-blossom Kadamba models lofty detachment grounded in mercy. Among all who dread the cycle of earthly existence and depart from worldly attachment, the one who shuns slaughter and protects life stands foremost as sovereign."
            },
            {
                kuralNumber: 326,
                line1: "வெண்முடிப்பூப் போல்வதையா நோன்புடையோன் ஆவியை",
                line2: "அண்டானே வீழ்த்தும் நமன்.",
                tamilPorul:
                    "பொன்நிறக் கருவைச் சுற்றித் தூய வெண்முடி சூடிப் பல்லுயிர் காக்கும் கடம்பப்பூவைப் போல, எவ்வுயிரையும் வதையா நோன்பை உறுதியாக மேற்கொண்டு நடப்பவனின் ஆவியாகிய உயிர்வாழ்வின் அருகில், உயிர்களை வீழ்த்தும் நமனாகிய கூற்றுவனும் ஒருபோதும் அண்ட மாட்டான்.",
                meaning:
                    "Crowned with a spotless halo of snow-white stigmas around its warm golden core, the Kadamba blossom sustains unbroken forest continuity across seasons without ever taking a single breath. Even life-felling Lord Yama will never dare draw near the living breath of one who walks steadfastly in the vow of non-killing."
            },
            {
                kuralNumber: 327,
                line1: "தம்மாவி போயினும் பூப்போல் அயலொன்றின்",
                line2: "செம்மாவி போக்கல் தவிர்.",
                tamilPorul:
                    "தன் வாழ்நாள் முடிந்து மழைக்காற்றில் உதிர்ந்து மடியும் வேளையிலும் பிற எந்த உயிரையும் வாட்டாத கடம்பப்பூவைப் போல, தன் உயிராகிய தம்மாவி போய் நீங்குவதாயினும், பிறிதோர் அயலுயிரின் இனிய செம்மாவியைப் போக்கும் செயலை ஒருபோதும் செய்யாது தவிர்க.",
                meaning:
                    "Even when its own brief flowering hour ends and it drops quietly to enrich the monsoon earth beneath, the Kadamba blossom never harms or claims another creature's vitality to extend itself. Even should your own breath depart, utterly refrain from any act that extinguishes the sweet life of another living being."
            },
            {
                kuralNumber: 328,
                line1: "நல்மலர்போல் வண்மை மிகுமெனினும் மேலோர்க்கு",
                line2: "வல்வதையால் சேர்வளம் கீழ்.",
                tamilPorul:
                    "அடர்ந்த இலைகளும் செழுமையான பூக்களுமாய்த் தழைக்கும் நல்மலரான கடம்பத்தைப் போல் பெருவண்மை மிகுந்து கிடைப்பதாயினும், உயர்ந்த மேலோர்க்குப் பிற உயிர்களைக் கொல்லும் வல்வதையால் வந்து சேரும் வளம் மிகத் தாழ்ந்த கீழானதே ஆகும்.",
                meaning:
                    "Growing tall and lush purely through sunlight, rain, and peaceful mutualism, the noble Kadamba proves that true abundance never requires bloodshed. Even if prosperity should swell immense in measure, to the noble-minded any wealth gathered through violent slaughter is the vilest, lowest thing on earth."
            },
            {
                kuralNumber: 329,
                line1: "முள்ளிலாப் பூநீத்து மாய்க்கும் தொழிலாளர்",
                line2: "தெள்ளியோர் நெஞ்சில் கசடு.",
                tamilPorul:
                    "ஒரு முள்கூட இல்லாமல் பல்லுயிர்க்கும் புகலிடமாகும் கடம்பப்பூவின் தூய அறத்தை நீத்துவிட்டு, உயிர்களை மாய்க்கும் தொழிலையே மேற்கொண்டு வாழ்வோர், நன்மை தீமை பகுத்தறியும் தெள்ளியோர் நெஞ்சில் இழிவான கசடாகவே கருதப்படுவர்.",
                meaning:
                    "Offering generous shelter and nectar without a single thorn or jagged barb anywhere along its blooms and broad leaves, Kadamba stands at the opposite pole from violence. Those who forsake that thornless way to make slaughter their trade are reckoned as base defilement within the minds of the clear-sighted."
            },
            {
                kuralNumber: 330,
                line1: "சிதைமெய்யின் நொந்தழிவோர் பூவழி விட்டு",
                line2: "வதைசெய்து மூச்சறுத்தோர் காண்.",
                tamilPorul:
                    "பிணியால் சிதைந்த உடம்போடு வறுமையிலும் துயரிலும் நொந்து அழிந்து வாழ்வோர் யாரெனில், எவ்வுயிரையும் காக்கும் கடம்பப்பூவின் மென்வழியை விட்டு, முன்பு உயிர்களை வதைசெய்து அவற்றின் உடலிலிருந்து மூச்சை அறுத்துப் பிரித்தவரே ஆவர் என்பதை உணர்ந்து காண்.",
                meaning:
                    "Whereas the Kadamba unites hundreds of living florets seamlessly around one vibrant heart to foster flourishing life, violently tearing living breath from another creature fractures one's own wholeness. Behold: those who waste away in misery inside diseased, broken bodies are the very ones who forsook the blossom's gentle way and severed breath from life through slaughter."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 34: நிலையாமை — மரமல்லி (Kurals 331–340)
    // ======================================================================
    {
        chapterNumber: 34,                      // Automatically loads images/34.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "நிலையாமை — மரமல்லி",
        chapterTitle: "Impermanence – The Indian Cork Tree Blossom",
        flowerName: "The Indian Cork Tree Blossom (மரமல்லி)",
        tamilSummary:
            "மரமல்லி போல்மாய்வை மன்னுவதாய் எண்ணும் மருள்மதியின் புன்மையே கீழென நிறுவி, வெண்மலர்போல் ஆடுகளக் கூட்டமே மாநிதியாகிப் பண்முடிந்தால் கலைந்து நீங்குவதைக் காட்டி, மலர்போல் அழியும் நிதிவரின் அன்றே நலமன்னும் நற்பணி ஆற்ற உணர்த்தி, குழல்மலர் போல்நின்று ஆவியைத் தேய்க்கும் பொழுதரம் ஆய்ந்து தெளியச் சுட்டி, பேச்சற்று மூச்சுமுட்டி வீழுமுன் பூமணம்போல் வீச்செடுத்து மெய்யறம் ஈட்ட அறிவுறுத்தி, அந்திப்பூப்போல் நேற்று வாழ்ந்தோன் இலனானான் என்னும் வையத்தின் விந்தைச் சீரை உணர்த்தி, நொடியளவும் தங்கல் உணரார் நெடுங்குழல்போல் ஆயிரம் மேல் நினைப்பதைத் தெளிவித்து, வெள்ளிதழ்போல் கூடு துறக்கும் பறவைநேர் உள்ளாவி மெய்யின் தொடர்பை வரையறுத்து, துயிலுதல் நேராம் மடிவும் மலர்போல் அயர்நீங்கிப் பூத்தல் உதிப்புமெனத் தேற்றி, சிற்றில்மெய் பூப்போல் வதிந்திடும் ஆவிக்கு மன்னும் மனை உற்றிலதோ என நிறைவுசெய்யும் மரமல்லியின் வாழ்வியல் — நிலையற்ற உடலும் செல்வமும் பொழுதும் கரையும் முன்னரே அழியாத மெய்யறத்தை விரைந்து ஆற்றுவதே மெய்யான அறிவு என்பதைக் குறள்கள் 331–340 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified nocturnal, abscission, and cyclic designs of the Indian Cork Tree Blossom, Chapter 34 turns the sobering fact of impermanence into urgent, fearless virtue. Mistaking transient things for permanent possessions is the lowest folly of a deluded mind (331); vast wealth assembles like an audience in a theater and disperses the instant the music ends (332); since wealth perishes like a single-night bloom, perform enduring virtuous deeds the very day it arrives (333); time wears a gentle disguise while operating as a sharp saw quietly filing away living breath (334); before speech ceases and final gasps fell you, surge forward swiftly to earn true merit right now (335); the stark wonder of this world is that one alive yesterday is gone today (336); uncertain of surviving even a single blink of time, mortals still spin thousands of schemes (337); the bond between indwelling soul and body mirrors a bird abandoning its empty shell and taking flight (338); death is simply falling asleep, while birth is waking afresh from slumber to bloom again (339); and for the soul sheltering briefly inside this fragile hut of a body, the enduring search remains for a permanent home beyond decay (340).",
        architecturalArc: [
            {
                range: "331–333",
                phase: "Perishable Wealth",
                traits: "Overnight blossom vs. illusion of permanence • Canopy flower-throng dispersing at dawn • Urgent night perfume completing pollination before sunrise"
            },
            {
                range: "334–336",
                phase: "Time's Saw & Urgency",
                traits: "Slender white tubes beside bare shed stems • Pouring full fragrance before dawn drop • Lush last evening, vanished by daybreak"
            },
            {
                range: "337–339",
                phase: "Life, Flight & Cycle",
                traits: "Countless tubular buds vs. single-hour fragility • White petal slipping off bare stalk like bird leaving shell • Dusk blooming & dawn resting as waking and sleep"
            },
            {
                range: "340",
                phase: "Temporary Shelter",
                traits: "One-night twig lodging awakening the quest for an enduring home"
            }
        ],
        greenThinkingPrinciple:
            "Nothing in nature hoards permanence—every petal, season, and generation borrows its place briefly and spends its living hour enriching the web that outlasts it. Just as the Indian Cork Tree blossom wastes not a single night before pouring its fragrance into pollination and returning cleanly to the earth at dawn, humanity honors planetary continuity when we stop clinging to perishable accumulation and act urgently today to leave an enduring ecological legacy.",
        kurals: [
            {
                kuralNumber: 331,
                line1: "மரமல்லி போல்மாய்வை மன்னுவதாய் எண்ணும்",
                line2: "மருள்மதியின் புன்மையே கீழ்.",
                tamilPorul:
                    "ஓரிரவு மட்டுமே பூத்து விடியலில் உதிர்ந்து மாயும் மரமல்லி மலரைப் போல நிலைத்து நிற்காமல் மாய்ந்துபோகும் பொருள்களை, எக்காலத்தும் அழியாமல் மன்னி நிலைப்பனவாக எண்ணும் மருள்மதியின் புன்மையே அறியாமைகளுள் எல்லாம் மிகக் கீழானதாகும்.",
                meaning:
                    "Unfolding for a single evening before detaching and vanishing by sunrise, the Indian Cork Tree blossom reveals at a glance that outward beauty never stays fixed upon the bough. Imagining transient things that vanish like Maramalli to be permanent is the lowest, meanest folly of a deluded intellect."
            },
            {
                kuralNumber: 332,
                line1: "வெண்மலர்போல் ஆடுகளக் கூட்டமே மாநிதி",
                line2: "பண்முடிந்தால் நீங்கும் கலைந்து.",
                tamilPorul:
                    "இரவு முழுதும் மரக்கிளையில் ஆயிரக்கணக்காய்த் திரண்டு விடியலில் சிதறி உதிரும் மரமல்லி வெண்மலர்களைப் போல, மாபெரும் நிதியாகிய செல்வம் வந்து சேர்தல் ஆடுகளத்தில் மக்கள் கூட்டமாய்க் கூடுவதற்கு ஒப்பாகும்; அக்கூத்தின் பண்முடிந்தால் அக்கூட்டம் சிதறிச் செல்வது போல அச்செல்வமும் கலைந்து நீங்கிவிடும்.",
                meaning:
                    "Gathering in dense clusters of snow-white blossoms across the canopy overnight only to scatter across the ground the instant daybreak arrives, Maramalli mirrors the swift tide of fortune. The arrival of vast wealth is just like an audience crowding a performance arena; the moment the music ends, it departs and disperses."
            },
            {
                kuralNumber: 333,
                line1: "மலர்போல் அழியும் நிதிவரின் அன்றே",
                line2: "நலமன்னும் நற்பணி ஆற்று.",
                tamilPorul:
                    "விடியலுக்குள் உதிர்ந்து அழியும் மரமல்லி மலர் மலர்ந்த இரவிலேயே தன் நறுமணத்தைப் பரப்பி மகரந்தச் சேர்க்கையை முடித்துவிடுவது போல, நிலையில்லாமல் அழியும் தன்மையுடைய நிதி கைக்கு வந்து சேருமானால், அன்றே காலந்தாழ்த்தாமல் நிலைத்த நலமன்னும் நற்பணிகளை ஆற்றிவிடுக.",
                meaning:
                    "Knowing its slender white petals perish by sunrise, the Cork Tree blossom never postpones its duty—it floods the night air immediately with perfume to complete enduring pollination before dawn. Because wealth is perishable like a flower, the very day treasure arrives, hasten to perform virtuous deeds that endure forever."
            },
            {
                kuralNumber: 334,
                line1: "குழல்மலர் போல்நின்று ஆவியைத் தேய்க்கும்",
                line2: "பொழுதரம் ஆய்ந்தே தெளி.",
                tamilPorul:
                    "நீண்ட வெண்குழல் வடிவாய் இனிதாகக் கிளையில் தோன்றிப் பொழுது விடிந்தவுடன் காம்பிலிருந்து அறுந்து வீழும் மரமல்லி குழல்மலர் போல, வெறும் இனிய நாள்களாகக் காட்சி தந்துகொண்டு மனிதரின் உயிராகிய ஆவியை உள்ளிருந்து தேய்த்து அரிக்கும் கூரிய அரம் தான் இந்தப் பொழுது என்பதை ஆய்ந்து தெளிக.",
                meaning:
                    "Appearing serene and graceful along the branch like slender white floral tubes—right beside spent stems already shorn bare by passing hours—Time wears a gentle disguise while steadily filing away life's span. Examine closely and discern that Time itself is a sharp saw quietly wearing down living breath."
            },
            {
                kuralNumber: 335,
                line1: "பேச்சற்று மூச்சுமுட்டி வீழுமுன் பூமணம்போல்",
                line2: "வீச்செடுத்து மெய்யறம் ஈட்டு.",
                tamilPorul:
                    "விடியல் வெப்பத்தில் வீழும் முன்னரே மரமல்லி தன் முழுப் பூமணத்தையும் இரவு முழுதும் விரைந்து பரப்பித் தன் கடமையை நிறைவேற்றுவது போல, இறுதி வேளையில் பேச்சற்றுப் போய் மூச்சுமுட்டி வீழும் முன்னரே, விரைந்து வீச்செடுத்து மெய்யறத்தை இன்றே ஈட்டிக்கொள்க.",
                meaning:
                    "Pouring out its entire treasury of sweet fragrance urgently through the night hours before morning light drops it to the earth, the Maramalli wastes not a single breath. Before speech falls silent and final suffocating hiccups strike you down, surge forward swiftly and earn true virtuous merit right away."
            },
            {
                kuralNumber: 336,
                line1: "அந்திப்பூப் போல்நேற்று வாழ்ந்தோன் இலனானான்",
                line2: "விந்தையாம் வையத்தின் சீர்.",
                tamilPorul:
                    "நேற்று மாலையில் அடர்த்தியாகப் பூத்து மணம் பரப்பிய அந்திப்பூவாகிய மரமல்லி இன்று விடியலில் கிளையில் காணாமல் போய்விட்டதைப் போல, நேற்று உயிரோடு வாழ்ந்திருந்த ஒருவன் இன்று இல்லாமல் மறைந்து இலனானான் என்று சொல்லப்படும் விந்தையான நிலையாமையே இவ்வையத்தின் வியத்தகு சீராகும்.",
                meaning:
                    "Shining lush and fragrant across the boughs only last evening yet gone without a trace from the twig by dawn, the evening-blooming Maramalli captures life's starkest paradox. \"One who lived yesterday is no more today\"—such is the astonishing marvel of this world."
            },
            {
                kuralNumber: 337,
                line1: "நொடியளவும் தங்கல் உணரார் நினைப்பர்",
                line2: "நெடுங்குழல்போல் ஆயிரம் மேல்.",
                tamilPorul:
                    "இன்னும் ஒரு நொடியளவும் இவ்வுலகில் தாம் உயிரோடு தங்கியிருப்போமா என்பதைக்கூட உணராத மாந்தர், கிளையெங்கும் எண்ணிக்கையற்று நீண்டு குவியும் மரமல்லியின் நெடுங்குழல் அரும்புகளைப் போல, தம் மனத்தில் ஆயிரத்திற்கும் மேற்பட்ட எண்ணற்ற திட்டங்களை நினைத்துக்கொண்டே இருப்பர்.",
                meaning:
                    "Crowding the branches in countless slender tubular buds that cannot count on surviving even a single hour past morning breeze, the Cork Tree canopy mirrors restless human ambition. Uncertain whether they will remain alive even for a single blink of time, mortals weave thousands upon thousands of schemes in their minds."
            },
            {
                kuralNumber: 338,
                line1: "வெள்ளிதழ்போல் கூடு துறக்கும் பறவைநேர்",
                line2: "உள்ளாவி மெய்யின் தொடர்பு.",
                tamilPorul:
                    "தன் பச்சைக் காம்பாகிய தங்குமிடத்தைத் தனித்து விட்டுவிட்டுத் தூய வெள்ளிதழ்க் குழல் காற்றில் நழுவிச் செல்வதைப் போல, முட்டை ஓடாகிய தன் கூட்டைத் துறந்து பறந்து செல்லும் பறவைக்கு நேராகவே உடம்புக்குள் உறைந்த உள்ளாவிக்கும் அம்மெய்க்கும் இடையேயான தொடர்பு அமைந்துள்ளது.",
                meaning:
                    "Slipping cleanly off its slender green calyx tube to float away into the morning air while the bare stalk stays solitary behind, the white Maramalli petal illustrates quiet departure. The bond between the indwelling soul and its body is just like a bird abandoning its empty shell and taking flight."
            },
            {
                kuralNumber: 339,
                line1: "துயிலுதல் நேராம் மடிவு மலர்போல்",
                line2: "அயர்நீங்கிப் பூத்தல் உதிப்பு.",
                tamilPorul:
                    "மாலையில் புதிதாய்ப் பூத்து விடியலில் மண்ணில் ஓய்ந்து கிடக்கும் மரமல்லி மலரின் இயற்கைச் சுழற்சியைப் போல, ஒருவருக்கு நேரும் மடிவாகிய இறப்பு அமைதியாகத் துயிலுதல் போன்றதாகும்; பின்பு அந்த அயர்வாகிய துயில் நீங்கிப் புதிதாய் மலர்ந்து பூத்தல் போன்றதே அடுத்த உதிப்பாகிய பிறப்பாகும்.",
                meaning:
                    "Folding peacefully to rest upon the dawn earth after its night vigil while fresh buds awaken seamlessly each dusk into radiant bloom, the Maramalli reveals continuity beneath change. Death is simply like falling into quiet sleep, and birth is like waking fresh from slumber to bloom anew."
            },
            {
                kuralNumber: 340,
                line1: "சிற்றில்மெய் பூப்போல் வதிந்திடும் ஆவிக்கு",
                line2: "உற்றிலதோ மன்னும் மனை.",
                tamilPorul:
                    "கிளையில் ஓரிரவு மட்டும் தங்கிவிட்டுப் பிரிந்து செல்லும் மரமல்லிப் பூவைப் போல, நிலையற்ற சிற்றிலாகிய இம்மெய்யினுள் சிறிது காலம் ஒதுங்கி வதிந்திடும் ஆவிக்கு, எக்காலத்தும் அழியாது நிலைத்து வாழும் மன்னும் மனையாகிய நிரந்தர வீடு இன்னும் வந்து உற்றிலதோ?",
                meaning:
                    "Lodging only for a fleeting night upon its slender twig before releasing cleanly into the breeze, the Maramalli never mistakes a temporary branch for an eternal abode. For the soul that dwells briefly inside this fragile little hut of a body like a passing blossom, has a permanent, enduring home still not been found?"
            }
        ]
    },

    // ======================================================================
    // CHAPTER 35: துறவு — பிரம்ம கமலம் (Kurals 341–350)
    // ======================================================================
    {
        chapterNumber: 35,                      // Automatically loads images/35.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "துறவு — பிரம்ம கமலம்",
        chapterTitle: "Renunciation – The Brahma Kamal Blossom",
        flowerName: "The Brahma Kamal Blossom (பிரம்ம கமலம்)",
        tamilSummary:
            "சமவெளிப் பற்று நீத்த பூப்போல் எவையெவை ஒழித்தானோ அவையவை தம்மால் துயரம் உறான் என நிறுவி, வெண்பூப்போல் வாழ்வளத்தே பந்தம் கழித்திட்டால் இம்மையுள் எண்ணில பேறு வாய்க்குமென உணர்த்தி, கமலம்போல் ஐம்பொறியை வென்று நசைகள் அனைத்தையும் இமைப்பொழுதில் முற்றும் கழிக்கச் சுட்டி, பூத்தவத்துச் சேர்வின்மையே நெறியாகும் சேர்ப்பு மீண்டும் திரிந்து வெறியாகும் எனத் தெளிவித்து, பனிப்பூப்போல் தோற்றம் களைவோர்க்கு மெய்யும் கனச்சுமையாம் பந்தமும் ஏன் என வினவி, வெள்ளிதழ்போல் நான்தமதாம் ஆணவத்தை வீழ்த்துவோன் தெள்ளமரர் மேல்விண் உறும் என உயர்த்தி, பூவொவ்வாப் பந்தத்தை ஒட்டி ஒழியாதவர்க்கு ஒட்டொழியாத் துன்பங்களே பற்றும் என எச்சரித்து, பூப்போல் முழுதொழித்தார் நிலைபெற்றார் ஏனையவர் மாலால் அலைவுற்றார் என வேறுபடுத்தி, விழைவற்ற பூப்போல் கருவழிக்கும் அன்றே அல்லால் அழிவொன்றே எழும் என வரையறுத்து, சார்பற்றான் சார்பினைப் பூப்போலச் சார்ந்திடுக சார்பு கெடற்கு என நிறைவுசெய்யும் பிரம்ம கமலத்தின் வாழ்வியல் — எளிமையும் பற்றின்மையும் இறைச்சார்புமே துயரத்தையும் பிறவிச் சுழலையும் கடக்கும் மெய்யான விடுதலை என்பதைக் குறள்கள் 341–350 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified high-altitude, perennial, and walled-bract designs of the Brahma Kamal Blossom, Chapter 35 elevates renunciation from grim deprivation into fearless, joyful freedom. Whatever attachments one casts off cease to cause sorrow (341); relinquishing bondage while life's vigor lasts unlocks countless blessings right here in this life (342); conquering the five senses goes hand in hand with releasing all coveted desires in a single decisive blink (343); holding nothing is austerity's true nature, whereas hoarding possessions pulls the mind back into delusion (344); for those rooting out rebirth, even the physical body is a heavy excess, rendering further entanglements pointless (345); felling the ego of \"I\" and \"mine\" opens a realm higher even than that of the pure immortals (346); relentless sorrows cling without release to those who cling to bondage and refuse to let go (347); those who renounce completely attain the supreme state while all others remain tossed in delusion (348); the very instant craving vanishes, rebirth ceases—otherwise only endless impermanence arises (349); and clinging solely to the refuge of the Attachment-Free Supreme is the surest way to extinguish every lesser attachment forever (350).",
        architecturalArc: [
            {
                range: "341–343",
                phase: "Detachment & Guarded Core",
                traits: "Abandoning lush valleys for alpine screes • Timely pre-winter foliage release • Translucent walled bracts shielding hidden purple florets"
            },
            {
                range: "344–346",
                phase: "Simplicity & Beyond Ego",
                traits: "Stark glacial rock austerity vs. heavy excess • Annual die-back beneath winter snow • Silent 4,000-meter white bracts free of vanity"
            },
            {
                range: "347–349",
                phase: "Release & Liberation",
                traits: "Autumn wind-borne pappus seed release • Unshaken summit bloom vs. tangled weeds • Craving-free alpine stillness transcending decay"
            },
            {
                range: "350",
                phase: "Supreme Refuge",
                traits: "Anchoring solely to the untainted sacred peak—fivefold acoustic crescendo uniting devotion and total release"
            }
        ],
        greenThinkingPrinciple:
            "Overconsumption is nothing more than attachment multiplied at planetary scale—clinging anxiously to excess resource extraction breeds the very ecological crises that refuse to let us go. Just as the Himalayan Brahma Kamal thrives in radiant dignity on barren stone, sheds its excess cleanly each winter, and releases its seeds freely to the wind without hoarding, humanity discovers lasting abundance and planetary freedom the moment we let go of greedy possession and align with the simple, enduring order of nature.",
        kurals: [
            {
                kuralNumber: 341,
                line1: "எவையெவை பூப்போல் ஒழித்தான் துயரம்",
                line2: "அவையவை தம்மால் உறான்.",
                tamilPorul:
                    "வளமான சமவெளிகளையும் புறக்கவர்ச்சிகளையும் விட்டுவிட்டு இமயத்தின் பனிப்பாறையில் தனித்து மலரும் பிரம்ம கமலப் பூவைப் போல, ஒருவன் எந்தெந்தப் பொருள்களின் மீதுள்ள பற்றை எவையெவை என முற்றிலும் ஒழித்துவிட்டானோ, அவையவை தம்மால் வரும் துயரத்தை அவன் ஒருபோதும் உறான்.",
                meaning:
                    "Abandoning fertile lowlands and lush valley indulgences to bloom untouched atop freezing Himalayan screes, the Brahma Kamal shows that freedom begins with release. From whatever and whatever objects a person has wholly detached themselves like this alpine flower, they will never incur sorrow on account of those very things."
            },
            {
                kuralNumber: 342,
                line1: "வெண்பூப்போல் வாழ்வளத்தே பந்தம் கழித்திட்டால்",
                line2: "எண்ணில இம்மையுள் பேறு.",
                tamilPorul:
                    "பனிக்காலம் முற்றும் முன்னரே தன் தளிர்களை முழுவலிமையோடு இருக்கும்போதே உதிர்த்து வேருக்குள் ஒடுங்கி வசந்தத்தில் மீண்டும் செழிக்கும் வெண்பூவான பிரம்ம கமலத்தைப் போல, வாழ்வின் ஆற்றலும் வளமும் உள்ளபோதே பந்தத்தைக் கழித்திட்டால், இம்மையுள் எண்ணிலடங்காப் பேறுகள் வாய்க்கும்.",
                meaning:
                    "Relinquishing its above-ground foliage cleanly while still vigorous—before brutal winter snows force decay—the creamy-white Brahma Kamal guarantees abundant renewal in its very own mountain home. If one casts off worldly bondage while life's strength still endures, countless supreme blessings accrue right here in this life."
            },
            {
                kuralNumber: 343,
                line1: "கமலம்போல் ஐம்பொறியை வெல்க நசைகள்",
                line2: "இமைப்பொழுதில் முற்றும் கழி.",
                tamilPorul:
                    "தன் ஊதாநிற உள்மலர்களை வெளிக்காற்றிலும் புறக்கவர்ச்சிகளிலும் சிதறவிடாமல் பளிங்கு மடல்களால் சூழ்ந்து காத்து நிற்கும் பிரம்ம கமலத்தைப் போல, ஐம்பொறிகளின் ஆதிக்கத்தை உறுதியாக வெல்க; விரும்பி நாடும் நசைகள் அனைத்தையும் இமைப்பொழுதில் ஒருசேர முற்றும் கழித்துவிடுக.",
                meaning:
                    "Sealing its rich hidden purple florets tightly inside walled papery bracts (obvallata) so fierce mountain glare and outer distractions never intrude, the sacred snow-lotus guards its inner core completely. Conquer the five senses decisively, and cast off every coveted desire altogether in a single blink."
            },
            {
                kuralNumber: 344,
                line1: "நெறியாகும் பூத்தவத்துச் சேர்வின்மை சேர்ப்பு",
                line2: "வெறியாகும் மீண்டும் திரிந்து.",
                tamilPorul:
                    "செழிப்பான மண்ணையும் மிகைவளத்தையும் நாடாமல் வெறும் கற்பாறையின் எளிமையில் மட்டுமே தழைக்கும் பிரம்ம கமலப் பூத்தவத்திற்கு எதுவும் சேர்த்துக் கொள்ளாத சேர்வின்மையே இயல்பான நெறியாகும்; பொருள்களைத் தொகுக்கும் சேர்ப்பு என்பது மனத்தை மீண்டும் திசைதிரிந்து மருட்டும் வெறியாகும்.",
                meaning:
                    "Flourishing solely in stark mineral simplicity atop rocky Himalayan ledges where lavish lowland baggage would only ruin it, Brahma Kamal proves that empty-handedness is austerity's native law. Possessing nothing is the true nature of flower-like penance; accumulating possessions turns back again into blinding delusion."
            },
            {
                kuralNumber: 345,
                line1: "பனிப்பூப்போல் தோற்றம் களைவோர்க்கு மெய்யும்",
                line2: "கனச்சுமையாம் பந்தமும் ஏன்.",
                tamilPorul:
                    "ஒவ்வொரு பனிக்காலத்திலும் தன் புறத்தண்டையும் இலைகளையும் உதிர்த்துவிட்டுத் தன் மூலவேரோடு மட்டுமே நிலைக்கும் பனிப்பூவான பிரம்ம கமலத்தைப் போல, பிறப்பாகிய தோற்றத்தைக் களைந்து ஒழிப்போர்க்குத் தம் உடம்பாகிய மெய்யே கனச்சுமையாகும்; அவ்வாறிருக்க வேற்றுப் பந்தமும் ஏன்?",
                meaning:
                    "Shedding its entire visible stalk and foliage beneath every Himalayan winter snowpack—unattached even to its own seasonal body while preserving its pure hidden root—the snow-flower strips existence to essence. For those rooting out rebirth, even this physical body is a heavy excess burden; why then cling to any further bondage?"
            },
            {
                kuralNumber: 346,
                line1: "வெள்ளிதழ்போல் நான்தமதாம் ஆணவத்தை வீழ்த்துவோன்",
                line2: "தெள்ளமரர் மேல்விண் உறும்.",
                tamilPorul:
                    "வெளித்தோற்ற ஆரவாரமின்றித் தூய வெள்ளிதழ் போல் உயர்ந்த மலைச்சிகரத்தில் அமைதியாய் மலரும் பிரம்ம கமலத்தைப் போல, 'நான்', 'தமது' என்னும் ஆணவத்தை முற்றிலும் வீழ்த்துபவன், தெளிந்த தேவர்களாகிய தெள்ளமரர்க்கும் மேலான உயர்ந்த மேல்விண் நிலையை உறும்.",
                meaning:
                    "Rising in serene silence above 4,000-meter cloudlines behind modest creamy-white bracts with zero vanity or clamor, the Brahma Kamal dwells far above lowland pride. One who brings down the ego of \"I\" and \"mine\" enters a loftier heavenly realm surpassing even that of the pure immortals."
            },
            {
                kuralNumber: 347,
                line1: "ஒட்டொழியாத் துன்பங்கள் பூவொவ்வாப் பந்தத்தை",
                line2: "ஒட்டி ஒழியா தவர்க்கு.",
                tamilPorul:
                    "இலையுதிர் காலத்தில் தன் இறகுவித்துகளைக் காற்றில் பற்றின்றித் திறந்து விடும் பிரம்ம கமலப் பூவை ஒவ்வாமல், உலகப் பந்தத்தை இறுக்கமாக ஒட்டி அதனை விட்டு ஒழியாதவர்க்கு, ஒருபோதும் நீங்காமல் ஒட்டொழியாத் துன்பங்களே தொடர்ந்து பற்றும்.",
                meaning:
                    "Opening its bracts effortlessly in autumn to release its feathery wind-borne seeds completely into the mountain gale without holding back a single strand, Brahma Kamal refuses stagnant clinging. Unlike this releasing blossom, relentless afflictions cling without ever letting go to those who cling to bondage and refuse to let it go."
            },
            {
                kuralNumber: 348,
                line1: "நிலைபெற்றார் பூப்போல் முழுதொழித்தார் மாலால்",
                line2: "அலைவுற்றார் ஏனை யவர்.",
                tamilPorul:
                    "உலகப் பூசல்களைக் கடந்து இமயத்தின் அமைதிச் சிகரத்தில் ஒளிரும் பிரம்ம கமலப் பூவைப் போலப் பற்றுகளை முழுமையாக ஒழித்தவரே உயர்ந்த முத்தி நிலையைப் பெற்றவராவர்; அவர் அல்லாத ஏனையவர் மயக்கமாகிய மாலால் பிறவி வலையில் அலைவுற்றவரே ஆவர்.",
                meaning:
                    "Standing luminous and unshaken atop the serene Himalayan heights beyond tangled valley weeds, the alpine bloom models complete liberation. Those who have renounced wholly like this blossom have attained the supreme state; all others remain bewildered by delusion and tossed endlessly in restless entanglement."
            },
            {
                kuralNumber: 349,
                line1: "விழைவற்ற பூப்போல் கருவழிக்கும் அன்றே",
                line2: "அழிவொன்றே அல்லால் எழும்.",
                tamilPorul:
                    "புறவேட்கையற்ற தூய பிரம்ம கமலப் பூவைப் போல உள்ளத்தின் விழைவு முற்றிலும் அற்ற அன்றே அது மீண்டும் பிறக்கும் கருச்சுழலை அழிக்கும்; அங்ஙனம் விழைவற்ற நிலை இல்லையென்றால், நிலையற்ற அழிவொன்றே மீண்டும் மீண்டும் எழும்.",
                meaning:
                    "Untouched by lowland craving and serene atop the snowline, the Brahma Kamal models the exact threshold where restless cycles cease. The very instant craving vanishes like this unattached bloom, the cycle of rebirth is destroyed; otherwise, nothing but endless perishing and impermanence continues to arise."
            },
            {
                kuralNumber: 350,
                line1: "சார்ந்திடுக சார்பற்றான் சார்பினைப் பூப்போலச்",
                line2: "சார்ந்திடுக சார்பு கெடற்கு.",
                tamilPorul:
                    "தாழ்ந்த மண்ணின் பற்றுகளை எல்லாம் விட்டுவிட்டு உயர்ந்த இமயச் சிகரத்தை மட்டுமே பற்றி நிற்கும் பிரம்ம கமலப் பூவைப் போல, எவ்விதப் பற்றுமில்லாத இறைவனாகிய சார்பற்றானின் திருச்சார்பினைச் சார்ந்திடுக; பிற உலகச் சார்புகள் அனைத்தும் முற்றிலும் கெடும்பொருட்டே அந்த உயரிய சார்பினை உறுதியாகச் சார்ந்திடுக.",
                meaning:
                    "Letting go of every lush lowland tether to anchor itself solely upon the towering, untainted sacred peak, the Brahma Kamal turns singular devotion into complete liberation. Cling to the refuge of the Attachment-Free Supreme like this sacred blossom—cling to that supreme refuge precisely so that every lesser attachment perishes forever."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 36: மெய்யுணர்தல் — மனோரஞ்சிதம் (Kurals 351–360)
    // ======================================================================
    {
        chapterNumber: 36,                      // Automatically loads images/36.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "மெய்யுணர்தல் — மனோரஞ்சிதம்",
        chapterTitle: "Realization of Truth (Truth Consciousness) – The Hari Champa Blossom",
        flowerName: "The Hari Champa Blossom (மனோரஞ்சிதம்)",
        tamilSummary:
            "பச்சைப்பூத் தேரார்போல் பொய்யதனை மெய்கொள்மால் கொச்சையாம் தோற்றம் தரும் என நிறுவி, மயலகன்று சீரலர்போல் தூயவிழியார்க்குக் காரகன்றே பேருவகை நல்கும் என உணர்த்தி, விண்மணம்போல் ஊசலறத் தேர்ந்துநின்ற தூயவர்க்கு மண்ணின் விசும்பு அணித்தென உயர்த்தி, பூமணம்போல் புலனைந்தும் முற்றும் பெறினும் மெய்யோராதார்க்கு நலமிலை எனத் தெளிவித்து, எவ்வடிவு எவ்வண்ணம் ஆனாலும் பூப்போல அவ்வுண்மை தேர்தலே மதி என வரையறுத்து, நீள்மலர்போல் ஓதியிங்கு மெய்தேர்ந்தோர் மீள்விலாத் தூய தடம் சேர்ந்திடுவர் என உறுதியளித்து, குறித்தெண்ணம் பூவுண்மை தேரின் திடமாய் மறித்தெண்ண யாக்கை இலதென மெய்ப்பித்து, பொன்மலர்போல் மண்கருவாம் புன்மடமை மாயவே நன்கதியாம் மெய்யோர்தல் நோக்கெனக் காட்டி, பூக்கொடிபோல் ஒட்டோர்ந்தே ஒட்டழிய வாழ்ந்திடின் ஒட்டிவரும் தீது ஒட்டாவாம் என வலியுறுத்தி, நயமலர்போல் வேட்கை சினங்கலக்கம் மும்மைப் பெயர்மாய மாயும் துயர் என நிறைவுசெய்யும் மனோரஞ்சிதத்தின் வாழ்வியல் — புறத்தோற்ற மயக்கங்களைக் கடந்து உள்ளார்ந்த உண்மையைத் தெளிந்து, ஆசை சினம் கலக்கம் ஆகிய முக்குற்றங்களையும் அழிப்பதே பிறவித் துயர் நீக்கும் பேரின்ப வழி என்பதைக் குறள்கள் 351–360 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Across ten verified chromatic, structural, and hook-climbing designs of the Hari Champa Blossom, Chapter 36 elevates truth-consciousness from clever theory into liberating inner clarity. Mistaking transient illusion for abiding reality breeds ignoble rebirth (351); casting off delusion grants spotless vision where darkness vanishes and supreme bliss unfolds (352); once wavering doubt dissolves, the celestial realm stands nearer than the earth itself (353); mastering all five senses yields nothing without realizing inner truth (354); true wisdom pierces past every shifting form and color to grasp the reality within (355); learning and discerning truth in this very life opens the pure path of non-return (356); when a focused mind realizes the one abiding Truth, rebirth ceases with absolute certainty (357); true insight awakens to liberating Truth so the folly of cyclic birth fades away (358); anchoring to the true Refuge while letting worldly clinging perish ensures past afflictions never cling again (359); and erasing the very names of desire, anger, and mental confusion extinguishes every sorrow and evil forever (360).",
        architecturalArc: [
            {
                range: "351–353",
                phase: "Beyond Camouflage",
                traits: "Leaf-green disguise overlooked by hasty eyes • Green-to-gold blossoming pouring bliss • Hook-climbed fragrance rising toward the sky"
            },
            {
                range: "354–356",
                phase: "Core Over Surface",
                traits: "Outer aroma vs. hidden pollination chamber • Piercing form & color shifts to find truth • Six long petals shielding ripeness for non-return"
            },
            {
                range: "357–359",
                phase: "Certainty & Anchorage",
                traits: "Focused eye grasping hidden golden bloom • Leaf-veil shedding into pure gold • Curved woody hook holding firm above tangled weeds"
            },
            {
                range: "360",
                phase: "Dissolving the Triad",
                traits: "Mind-delighting Manoranjitham erasing desire, anger, and confusion so every sorrow perishes"
            }
        ],
        greenThinkingPrinciple:
            "Most ecological blindness begins with mistaking surface appearance for living reality—overlooking quiet, leaf-green keystone life while chasing loud, shallow spectacle. Just as Hari Champa reveals its true golden worth only to patient, unclouded perception free of greed, hostility, and confusion, humanity protects our living planet only when we look past superficial labels, discern nature's hidden interconnected core, and anchor our choices in enduring truth.",
        kurals: [
            {
                kuralNumber: 351,
                line1: "பச்சைப்பூத் தேரார்போல் பொய்யதனை மெய்கொள்மால்",
                line2: "கொச்சையாம் தோற்றம் தரும்.",
                tamilPorul:
                    "இலைநிறத்தில் ஒளிந்து பூக்கும் மனோரஞ்சிதத்தின் பச்சைப்பூவை வெறும் இலை எனக் கருதித் தேர்ந்து அறியாதவரைப் போல, நிலையில்லாத பொய்யதனை நிலைத்த மெய்ப்பொருளாகக் கொள்ளும் அறியாமை மாலானது, இழிந்த கொச்சையாம் பிறவித் தோற்றத்தையே தரும்.",
                meaning:
                    "Emerging pure leaf-green amid identical green foliage, the young Hari Champa escapes careless eyes that mistake blossom for mere leaf. Just like those who fail to discern this green flower, the delusion that takes the unreal for true reality yields only an ignoble cycle of rebirth."
            },
            {
                kuralNumber: 352,
                line1: "காரகன்றே பேருவகை நல்கும் மயலகன்றே",
                line2: "சீரலர்போல் தூயவிழி யார்க்கு.",
                tamilPorul:
                    "பச்சை மறைவு நீங்கிப் பொன்னிறமாய் விரிந்து நறுமணம் பரப்பும் மனோரஞ்சிதச் சீரலரைப் போல, அறியாமையாகிய மயலகன்று குற்றமற்ற தூயவிழி உடையார்க்கு, பிறவித் துயராகிய காரகன்று அழியாத பேருவகையை அம்மெய்யுணர்வு நல்கும்.",
                meaning:
                    "Casting off its dim green camouflage to unfold into radiant golden petals pouring forth ripe-fruit delight, the matured Hari Champa rewards attentive vision completely. For those freed from delusion and endowed with pure, unclouded sight, darkness departs and supreme bliss is yielded."
            },
            {
                kuralNumber: 353,
                line1: "விண்மணம்போல் ஊசலறத் தேர்ந்துநின்ற தூயவர்க்கு",
                line2: "மண்ணின் விசும்பு அணித்து.",
                tamilPorul:
                    "உயர்ந்த கிளைகளில் பற்றிப் படர்ந்து தன் நறுமணத்தை மேல்வான் நோக்கிப் பரப்பும் மனோரஞ்சிதத்தின் விண்மணத்தைப் போல, மனத்தின் ஊசலாகிய சந்தேகம் முற்றிலும் அறும்படி மெய்யைத் தேர்ந்துநின்ற தூயவர்க்கு, இம்மண்ணுலகைக் காட்டிலும் உயர்ந்த விசும்புலகமே மிக அணித்தாக உள்ளது.",
                meaning:
                    "Climbing aloft on its curved woody hook and sending its pure fragrance straight into the upper air, Hari Champa rises effortlessly beyond earthly clutter. To the pure who have dispelled all wavering doubt and attained clear discernment, the celestial realm stands nearer than this very earth."
            },
            {
                kuralNumber: 354,
                line1: "புலனைந்தும் பூமணம்போல் முற்றும் பெறினும்",
                line2: "நலமிலை மெய்யோரா தார்க்கு.",
                tamilPorul:
                    "மனோரஞ்சிதத்தின் உள்ளறையில் நிகழும் உயிர்ப் பேற்றை அறியாமல் அதன் வெளிப்பூமணத்தை மட்டும் நுகர்வது போல, ஐம்புலன்களின் நுகர்வு அனைத்தையும் முற்றும் பெற்றிருந்தாலும், உள்ளார்ந்த மெய்யை ஓர்ந்து அறியாதார்க்கு அதனால் எவ்வித நலமும் இல்லை.",
                meaning:
                    "Delighting solely in the sweet outer fragrance and waxy sheen of Hari Champa while missing the hidden inner pollination chamber misses the bloom's true purpose. Even if one attains complete mastery over all five sensory perceptions, there is no real benefit whatsoever for those who fail to realize Truth."
            },
            {
                kuralNumber: 355,
                line1: "எவ்வடிவு எவ்வண்ணம் ஆனாலும் பூப்போல",
                line2: "அவ்வுண்மை தேர்தல் மதி.",
                tamilPorul:
                    "முதலில் பச்சை இலைவடிவாகவும் பின்பு பொன்மஞ்சள் வண்ணமாகவும் மாறித் தோன்றும் மனோரஞ்சிதப் பூவின் புறத்தோற்றத்தைக் கடந்து அதன் மணமும் உள்ளுண்மையும் அறிவது போல, எந்தப் பொருள் எவ்வடிவாகவும் எவ்வண்ணமாகவும் தோன்றினாலும் அதனுள் உறையும் அவ்வுண்மையைத் தேர்ந்து அறிதலே மெய்யான மதியாகும்.",
                meaning:
                    "Appearing first in leaf-green disguise and shifting only at maturity into drooping golden-yellow petals, the Hari Champa teaches that outer guise never defines inner reality. Whatever form and whatever color anything may wear, discerning the true inner reality within it—that alone is wisdom."
            },
            {
                kuralNumber: 356,
                line1: "நீள்மலர்போல் ஓதியிங்கு மெய்தேர்ந்தோர் சேர்ந்திடுவர்",
                line2: "மீள்விலாத் தூய தடம்.",
                tamilPorul:
                    "நீண்ட இதழ்களால் உள்ளகக் கருவைப் பேணி வளர்த்து மேனோக்கி மணம் சேர்க்கும் நீள்மலரான மனோரஞ்சிதத்தைப் போல, இவ்வுலகில் நல்ல நூல்களை ஓதி மெய்யைத் தேர்ந்து உணர்ந்தோர், மீண்டும் பிறவிக்குள் திரும்பாத மீள்விலாத் தூய வீட்டுத் தடத்தைச் சேர்ந்திடுவர்.",
                meaning:
                    "Guarding its inner core patiently within six elongated fleshy petals until full maturity lifts its essence effortlessly skyward, the long-petaled bloom models complete fulfillment. Those who learn here in this life and discern Truth attain the pure path from which there is no returning."
            },
            {
                kuralNumber: 357,
                line1: "குறித்தெண்ணம் பூவுண்மை தேரின் திடமாய்",
                line2: "மறித்தெண்ண யாக்கை இலது.",
                tamilPorul:
                    "மனோரஞ்சிதப் பூவின் மறைந்த உண்மையை ஆழ்ந்து உணர்வது போல, ஒருமுகமாகக் குறித்து ஆராயும் எண்ணம் நிலைத்த மெய்யுண்மையைத் தேர்ந்து அறிந்துவிட்டால், உறுதியாகத் திடமாய் மீண்டும் பிறப்பதை மறித்தெண்ண வேண்டிய பிறவி யாக்கை அவனுக்கு இலதாகும்.",
                meaning:
                    "Once attentive observation pierces straight through green concealment to grasp the genuine golden flower within, no confusion remains to pull the eye astray. When a deeply focused mind discerns the one abiding Truth, with absolute certainty there is no mortal rebirth left to contemplate returning to again."
            },
            {
                kuralNumber: 358,
                line1: "பொன்மலர்போல் மண்கருவாம் புன்மடமை மாயவே",
                line2: "நன்கதியாம் மெய்யோர்தல் நோக்கு.",
                tamilPorul:
                    "இலைநிற மயக்கம் நீங்கித் தூய பொன்மலராய் மலரும் மனோரஞ்சிதத்தைப் போல, மண்ணில் மீண்டும் மீண்டும் பிறக்கும் கருச்சுழலாகிய புன்மடமை முற்றிலும் மாய்ந்து அழியும்படி, நன்கதியாகிய வீடுபேற்றுக்குரிய மெய்யை ஓர்ந்து அறிதலே மெய்யான அறிவுநோக்காகும்.",
                meaning:
                    "Shedding its dim leaf-green veil completely to stand forth as an unmistakable golden blossom, Hari Champa illustrates awakening from illusion into clarity. Realizing the supreme Truth that grants blessed liberation—so that the base folly of cyclic earthly birth perishes—is true insight."
            },
            {
                kuralNumber: 359,
                line1: "ஒட்டோர்ந்தே ஒட்டழியப் பூக்கொடிபோல் வாழ்ந்திடின்",
                line2: "ஒட்டாவாம் ஒட்டிவரும் தீது.",
                tamilPorul:
                    "தன் வளைந்த கொக்கியால் உயர்ந்த கிளையைப் பற்றி ஏறி மலர்களைத் தடையின்றித் தொங்கவிடும் மனோரஞ்சிதப் பூக்கொடியைப் போல, மெய்யான பற்றுக்கோடாகிய ஒட்டை ஓர்ந்து அறிந்து உலகப் பற்றாகிய ஒட்டு அழியும்படி வாழ்ந்திடின், முன்பு ஒட்டிவரும் வினைத் தீதுகள் யாவும் இனி ஒருபோதும் ஒட்டாவாம்.",
                meaning:
                    "Anchoring itself cleanly to a high branch with its curved woody hook so its golden blossoms hang wholly untangled from creeping ground weeds, the Hari Champa vine demonstrates right anchorage. If one discerns the true Refuge and lives so worldly clinging perishes, the afflictions that otherwise cling and follow will never cling again."
            },
            {
                kuralNumber: 360,
                line1: "நயமலர்போல் வேட்கை சினங்கலக்கம் மும்மைப்",
                line2: "பெயர்மாய மாயும் துயர்.",
                tamilPorul:
                    "மனத்திற்கு அமைதியும் தெளிவும் தரும் நயமலரான மனோரஞ்சிதத்தைப் போல, ஆசையாகிய வேட்கை, கோபமாகிய சினம், அறியாமையாகிய கலக்கம் ஆகிய மும்மைக் குற்றங்களின் பெயர்கூட அற்றுப் போகும்படி மாய்ந்துவிட்டால், உயிரை வாட்டும் துயர் அனைத்தும் முற்றிலும் மாய்ந்துவிடும்.",
                meaning:
                    "True to its timeless Tamil name Manoranjitham—the gentle flower that delights and steadies the mind—this soothing blossom dissolves agitation into clear serenity. When the very names of the triad—desire, anger, and confusion of mind—perish completely, every sorrow and evil perishes along with them."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 37: அவாவறுத்தல் — விஷ்ணுகிராந்தி (Kurals 361–370)
    // Completes Iyal 03: துறவறவியல் (Thuravaraviyal — 13 Chapters • 130 Kurals)
    // ======================================================================
    {
        chapterNumber: 37,                      // Automatically loads images/37.jpg -> Pillar 01 -> Iyal 03 (துறவறவியல்)
        tamilTitle: "அவாவறுத்தல் — விஷ்ணுகிராந்தி",
        chapterTitle: "Curbing of Desire (Extirpation of Craving) – The Dwarf Morning Glory Blossom",
        flowerName: "The Dwarf Morning Glory Blossom (விஷ்ணுகிராந்தி)",
        tamilSummary:
            "தூவிப்பூப் போலன்றி வேட்கையே பல்லினத்தும் ஓவா உதிப்பாக்கும் வேரென நிறுவி, விழையுங்கால் பூப்போல் எழாமையை விழைக அது விழையாமை நாட உறும் என உணர்த்தி, மண்ணகத்தும் விண்ணகத்தும் நீலம்போல் நச்சாமை சீர்நிதிக்கு நேரெதுவும் இன்றென உயர்த்தி, வெள்ளைக்கண் பூப்போல் நசையின்மையே மாசின்மையாகி அது தெள்ளுண்மை தேட எழும் எனத் தெளிவித்து, பூநேர் நசைதீர்ந்தவரே தீர்ந்தவர் வேறானோர் தீர்ந்திடத் தீர்ந்தோர் அலர் என வேறுபடுத்தி, பூப்போல் நடுங்குவதே நலநெறியாம் தம்மைக் கெடுப்பதுவே மாய நசையென எச்சரித்து, பாசம் முழுதொழிப்பின் கூம்பலர்போல் சீர்செயலும் மாசின்றி எண்ணியாங்கு ஆம் என உறுதியளித்து, மென்மலர்போல் நச்சிலார்க்கு அல்லலின்று சேர்ந்திடுமேல் பின்பின்னே நீண்டு மிகுமெனக் காட்டி, நயமலர்போல் ஆசைத் துயருள் துயரம் அறின் ஓயாக் களிமல்கும் என இனிமை சேர்த்து, தங்காத் தகைநசையைப் பூப்போல் ஒழித்தன்றே மங்காத் தகைநலம் பேறு எனத் துறவறவியலை நிறைவுசெய்யும் விஷ்ணுகிராந்தியின் வாழ்வியல் — எல்லை கடவாத நிறைவும் ஆசையறுத்த அமைதியுமே இம்மையில் மாறாத பேரின்பம் என்பதைக் குறள்கள் 361–370 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Completing all thirteen chapters of Thuravaraviyal across ten verified non-twining, low-resource, and noon-folding designs of the Dwarf Morning Glory Blossom, Chapter 37 reveals the curbing of desire not as joyless denial, but as the direct gateway to uninterrupted peace. Unchecked craving is the unceasing root-seed of perpetual rebirth (361); if one desires anything, desire freedom from rebirth—which arrives naturally by seeking desirelessness (362); neither on earth nor in heaven does any treasure rival the noble wealth of desirelessness (363); spotless purity is freedom from craving, arising whenever one seeks clear truth (364); only those free from desire are truly detached, while outward renouncers who still crave remain bound (365); prudent vigilance against craving is virtue itself, for deceptive desire betrays and ruins the self (366); thoroughly uprooting craving allows unfailing good deeds to unfold exactly as willed (367); those without craving dwell free from distress, whereas entertaining desire piles endless sorrows one upon another (368); severing desire—the sorrow of sorrows—causes uninterrupted joy to overflow right here in this life (369); and forsaking restless, insatiable craving grants the unfading, eternal state of supreme bliss in that very instant (370).",
        architecturalArc: [
            {
                range: "361–363",
                phase: "Root, Aim & True Wealth",
                traits: "Silky-haired ground creeper vs. climbing greed • Humble non-climbing poise • Tiny dryland medicinal blue bloom outweighing excess"
            },
            {
                range: "364–366",
                phase: "Clarity & Caution",
                traits: "Pure white star-eye inside blue corolla • Naturally tendril-free detachment • Noon-folding vigilance before midday excess"
            },
            {
                range: "367–369",
                phase: "Fulfillment & Unbroken Joy",
                traits: "Clean closure completing duty effortlessly • Thriving calmly on dry earth without anguish • Mind-soothing herb unlocking continuous bliss"
            },
            {
                range: "370",
                phase: "Unfading Eternal State",
                traits: "Open-sky blue resting calmly on humble soil—closing Thuravaraviyal with immediate, unfading attainment"
            }
        ],
        greenThinkingPrinciple:
            "Planetary overshoot is simply unchecked human craving scaled to an entire biosphere—always climbing higher, extracting beyond real need, and choking neighboring life. Just as Vishnukranthi refuses aggressive climbing, flourishes serenely on lean dry earth with minimal water, and closes neatly within its morning limit, humanity discovers lasting abundance and ecological peace the moment we honor sufficiency over insatiable consumption.",
        kurals: [
            {
                kuralNumber: 361,
                line1: "தூவிப்பூப் போலன்றி வேட்கையே பல்லினத்தும்",
                line2: "ஓவா உதிப்பாக்கும் வேர்.",
                tamilPorul:
                    "பிற மரங்களைப் பற்றிப் படரும் பேராசையின்றி மென்மையான நுண்தூவித் தண்டோடு நிலத்திலேயே அடங்கி மலரும் விஷ்ணுகிராந்திப் பூவைப் போலன்றி, அளவற்ற வேட்கையே உலகின் பல்லினங்களுக்கும் எக்காலத்தும் ஓயாமல் மீண்டும் மீண்டும் பிறவி உதிப்பை ஆக்கும் மூலவேராகும்.",
                meaning:
                    "Unlike the soft-haired Dwarf Morning Glory that creeps humbly along dry ground without coiling aggressively upward in endless craving, unchecked desire is the unceasing root-seed that generates perpetual rebirth across all living kinds."
            },
            {
                kuralNumber: 362,
                line1: "விழையுங்கால் பூப்போல் விழைக எழாமை",
                line2: "விழையாமை நாட உறும்.",
                tamilPorul:
                    "பிற செடிகளின் மீது மேலும் மேலும் மேலெழுந்து படர விரும்பாத விஷ்ணுகிராந்திப் பூவைப் போல, ஒருவர் எதையேனும் விரும்பி விழையுங்கால் மீண்டும் பிறவியில் எழாமையையே விழைக; அந்நிலை எதன்மீதும் ஆசைப்படாத விழையாமையை நாடத் தானே வந்து உறும்.",
                meaning:
                    "Refusing the restless urge to climb higher and higher atop other plants, the modest blue blossom rests content right where it blooms. If you must desire anything at all, desire not rising again into rebirth—and that arrives of itself when you seek desirelessness."
            },
            {
                kuralNumber: 363,
                line1: "மண்ணகத்தும் நீலம்போல் நச்சாமை சீர்நிதிக்கு",
                line2: "விண்ணகத்தும் நேரெதுவும் இன்று.",
                tamilPorul:
                    "வறண்ட கடுமண்ணிலும் எவ்விதப் பேராசையுமின்றித் தன் அளவில் நிறைந்து அரிய மருத்துவ வளம் தரும் நீலப்பூவான விஷ்ணுகிராந்தியைப் போல, எதனையும் விரும்பாத நச்சாமை என்னும் சீர்நிதிக்கு இம்மண்ணகத்தும் விண்ணகத்தும் நேராக ஒப்பிடத் தக்கது எதுவும் இன்று.",
                meaning:
                    "Asking almost nothing from parched, stony soil yet harboring precious soothing medicinal richness within its tiny sky-blue form, Vishnukranthi proves that modest self-contentment outweighs hoarding. Neither here within this earth nor in the heavens above does anything exist equal to the noble wealth of desirelessness."
            },
            {
                kuralNumber: 364,
                line1: "வெள்ளைக்கண் பூப்போல் நசையின்மை மாசின்மை",
                line2: "தெள்ளுண்மை தேட எழும்.",
                tamilPorul:
                    "நீல இதழ்களின் நடுவே கறையற்ற தூய வெள்ளைக்கண் நட்சத்திரம் போல் ஒளிரும் விஷ்ணுகிராந்திப் பூவைப் போல, மெய்யான மாசின்மை என்பது நசையின்மையே ஆகும்; அந்த நசையின்மை தெளிவான தெள்ளுண்மையைத் தேட உள்ளத்தில் தானே எழும்.",
                meaning:
                    "Centering its vivid blue petals around a crisp, spotless snow-white star eye, the Dwarf Morning Glory reveals inner clarity at a glance. True spotlessness is freedom from desire, and it arises naturally when one earnestly seeks clear truth."
            },
            {
                kuralNumber: 365,
                line1: "தீர்ந்தவர் பூநேர் நசைதீர்ந்தார் வேறானோர்",
                line2: "தீர்ந்திடத் தீர்ந்தோர் அலர்.",
                tamilPorul:
                    "படரும் பற்றுக்கொடிகள் எதுவுமின்றித் தரையோடு இயல்பாகவே பற்றின்றி வாழும் விஷ்ணுகிராந்திப் பூவுக்கு நேராக, உள்ளத்தின் நசை முற்றிலும் தீர்ந்தவரே மெய்யாகப் பற்றுத் தீர்ந்தவர் ஆவர்; அவர் அல்லாத வேறானோர் புறத்தே துறந்திருந்தாலும் முற்றிலும் தீர்ந்திடத் தீர்ந்தோர் அலர்.",
                meaning:
                    "Completely devoid of climbing tendrils rather than merely holding them back for a season, Evolvulus lives in genuine, unforced detachment. Those who have completely ended desire are the truly detached; all others, whatever they renounce outwardly, are not thoroughly detached at all."
            },
            {
                kuralNumber: 366,
                line1: "நடுங்குவதே பூப்போல் நலநெறியாம் தம்மைக்",
                line2: "கெடுப்பதுவே மாய நசை.",
                tamilPorul:
                    "சுடும் உச்சிவெயில் மிகும் முன்னரே தன் இதழ்களை அடக்கமாக மூடிக்கொள்ளும் விஷ்ணுகிராந்திப் பூவைப் போல, பேராசையைக் கண்டு எச்சரிக்கையோடு நடுங்கி விலகுவதே மெய்யான நலநெறியாகும்; ஏனெனில் மனிதர் தம்மை வஞ்சித்துக் கெடுப்பதுவே மாய நசையாகும்.",
                meaning:
                    "Sensing midday excess before scorching heat arrives and calmly folding its petals shut rather than lingering greedily, the watchful blue bloom survives through timely caution. Shrinking back in vigilance is the true path of virtue, for deceptive desire is the very force that betrays and ruins oneself."
            },
            {
                kuralNumber: 367,
                line1: "பாசம் முழுதொழிப்பின் கூம்பலர்போல் சீர்செயலும்",
                line2: "மாசின்றி எண்ணியாங்கு ஆம்.",
                tamilPorul:
                    "தன் மலர்ச்சிப் பொழுது முடிந்ததும் எவ்விதத் தயக்கமுமின்றி அமைதியாய்க் கூம்பும் விஷ்ணுகிராந்தி கூம்பலரைப் போல, பற்றுப்பாசத்தை முற்றிலும் ஒழித்துவிட்டால், வீடுபேறு தரும் அழியாத சீர்செயலும் எவ்வித மாசின்றி உள்ளத்தில் எண்ணியாங்கு அப்படியே ஆம்.",
                meaning:
                    "Folding cleanly shut the instant its morning duty concludes without clinging to an extra hour of sun, the closing blossom achieves its whole life-cycle seamlessly. If one thoroughly eradicates craving, unfailing virtuous deeds too materialize spotlessly in the exact manner one wills."
            },
            {
                kuralNumber: 368,
                line1: "மென்மலர்போல் நச்சிலார்க்கு அல்லலின்று சேர்ந்திடுமேல்",
                line2: "பின்பின்னே நீண்டு மிகும்.",
                tamilPorul:
                    "அதிக நீரும் உரமும் வேண்டாத மென்மலரான விஷ்ணுகிராந்தி வறட்சியிலும் வாட்டமின்றிப் பூப்பது போல, உள்ளத்தில் நச்சிலார்க்கு எவ்வித அல்லலும் இல்லை; அந்நச்சுவேட்கை மனத்தில் சேர்ந்திடுமேல், துயரங்கள் பின்பின்னே ஓயாது நீண்டு மிகும்.",
                meaning:
                    "Flourishing serenely on dry, sun-baked ground without anguish where greedy, water-hungry plants constantly wilt, the gentle blossom proves that minimal need brings unbroken ease. For those free from craving, distress does not exist; once craving enters, sorrows stretch on and multiply relentlessly one after another."
            },
            {
                kuralNumber: 369,
                line1: "நயமலர்போல் ஓயாக் களிமல்கும் ஆசைத்",
                line2: "துயருள் துயரம் அறின்.",
                tamilPorul:
                    "மன அமைதியும் தெளிவும் அருளும் நயமலரான விஷ்ணுகிராந்தியைப் போல, துயரங்களுக்கெல்லாம் மூலத் துயரமான ஆசைத் துயருள் துயரம் உள்ளத்திலிருந்து அறவே அற்றுப்போனால், இவ்வுலக வாழ்விலேயே ஓயாத பேருவகையாகிய களி இடையறாது மல்கும்.",
                meaning:
                    "Honored for soothing restless minds into steady serenity while blooming quietly across dry meadows without rivalry, the gentle blossom mirrors unbroken peace. When desire—the very sorrow within sorrow—is severed completely, uninterrupted joy overflows right here in this life."
            },
            {
                kuralNumber: 370,
                line1: "தங்காத் தகைநசையைப் பூப்போல் ஒழித்தன்றே",
                line2: "மங்காத் தகைநலம் பேறு.",
                tamilPorul:
                    "வரம்பின்றிப் படரும் பேராசையின்றித் தன் எல்லைக்குள் வான்நீலமாய் ஒளிரும் விஷ்ணுகிராந்திப் பூவைப் போல, எவ்வளவு பெற்றாலும் அமைதி தங்காத இயல்புடைய தகைநசையை உள்ளத்திலிருந்து ஒழித்த அந்தக் கணமே, எக்காலத்தும் மங்காத நிலைத்த பேரின்பத் தகைநலம் பேறாகக் கைகூடும்.",
                meaning:
                    "Bringing the serene, unfading hue of open heaven down onto humble dry earth simply by living wholly within its measure, the Dwarf Morning Glory seals ascetic virtue in quiet radiance. The very instant one casts off restless, insatiable desire like this modest bloom, the unfading, eternal state of supreme bliss is attained."
            }
        ]
    },

    // ======================================================================
    // CHAPTER 38: ஊழ் — தாளிப்பனைப் பூ (Kurals 371–380)
    // Completes Iyal 04: ஊழியல் (Oozhiyal — 1 Chapter • 10 Kurals)
    // MILESTONE: PILLAR 01 (அறத்துப்பால்) 100% COMPLETE — 380 / 1,330 KURALS!
    // ======================================================================
    {
        chapterNumber: 38,                      // Automatically loads images/38.jpg -> Pillar 01 -> Iyal 04 (ஊழியல்)
        tamilTitle: "ஊழ் — தாளிப்பனைப் பூ",
        chapterTitle: "Cosmic Law (Destiny) – The Talipot Palm Blossom",
        flowerName: "The Talipot Palm Blossom (தாளிப்பனைப் பூ)",
        tamilSummary:
            "தாளிப்பூப்போல் நல்விதியால் ஊக்கம் வந்தெழவும் மாளும் வளவிதியால் சோர்வு உண்டாகவும் காட்டி, தேய்விதி தெண்மதியை மால்படுத்தவும் செழிப்பு வான்பூப்போல் எண்ணம் விரிக்கவும் உணர்த்தி, தாளியோலை ஏடனைத்தும் ஆய்ந்திடினும் பூவொப்பத் தம்முளத்துக் கூடும் இயல்மதியே மேலென நிறுவி, இம்மையின் கூறிரண்டு பூவளம் ஓர்திறமாம் செம்மையர் நிற்றல் தனியெனப் பகுத்து, ஆக்கம் உறற்குப் பூப்போலச் சீரனைத்தும் தீதாகும் தீதனைத்தும் சீராகும் எனத் தெளிவித்து, பங்கல்ல காப்பினும் தங்காவாம் பூவித்தாய் நம நீப்பினும் நீங்கா என வரையறுத்து, விதித்தோன் விதித்த நெறியன்றிப் பூப்போல் நிதிசேர்த்தும் மாந்தல் இலதெனக் காட்டி, பலவினையும் தீண்டா செலின் நலமற்றார் அலர்போல் பந்தம் ஒழிப்பார் என உரைத்து, இன்பநாள் ஏற்பவர் பூவமைதி போற்றாதே துன்பநாள் நொந்தழல் ஏன் என வினவி, இறைவிதியின் மாத்திறம் ஏது மலர்போல் பிறகருதின் மீறி எழும் என அறத்துப்பாலை நிறைவுசெய்யும் தாளிப்பனைப் பூவின் வாழ்வியல் — அறுபதாண்டுப் பொறுமையும் உள்ளார்ந்த இயற்கை விதிக்கு இணங்கும் அமைதியுமே வாழ்வின் பேராற்றல் என்பதைக் குறள்கள் 371–380 வழியே மெய்ப்பிக்கிறது.",
        summary:
            "Sealing all 38 chapters of Arathuppal across ten verified monocarpic, archival, and generational designs of the Talipot Palm Blossom, Chapter 38 reveals Cosmic Law not as fatalistic helplessness, but as deep-time ripening and unshakeable equanimity. Perseverance rises through ripening destiny while lethargy follows declining fortune (371); adversity clouds clear intellect whereas thriving law opens the mind sky-wide (372); beyond all subtle palm-leaf treatises, innate inner disposition prevails (373); wealth and clear-sighted wisdom follow two separate orders in this world (374); under cosmic timing, favorable things turn adverse and adverse things turn favorable for prosperity (375); what is unallotted will not stay though guarded, while what is truly ours will never depart though cast away (376); even immense hoarded wealth cannot be enjoyed outside the exact way ordained by the Great Architect (377); those devoid of comforts would renounce bondage immediately if destined experiences passed untasted (378); welcoming good days gladly makes weeping over hard days needless folly (379); and nothing outweighs Cosmic Law—even when one contrives another workaround, it overrides and rises ahead (380).",
        architecturalArc: [
            {
                range: "371–373",
                phase: "Perseverance & Innate Code",
                traits: "60–80 year silent starch-building • Sky-wide panicle unfolding at maturity • Talipot palm-leaf scriptures vs. unalterable genetic clock"
            },
            {
                range: "374–376",
                phase: "Orders, Reversal & Measure",
                traits: "Quiet wisdom-bearing leaves vs. single golden crown • Storms turned into flowering fuel • Parent trunk surrender vs. enduring scattered seeds"
            },
            {
                range: "377–379",
                phase: "Ordained Yield & Poise",
                traits: "Millions of blossoms spent strictly by natural blueprint • Unskippable decades before release • Serene dignity across waiting, zenith & decline"
            },
            {
                range: "380",
                phase: "Sovereign Cosmic Law",
                traits: "Monumental monocarpic finale crowning Pillar 01: அறத்துப்பால் as nature's invincible decree"
            }
        ],
        greenThinkingPrinciple:
            "Planetary laws cannot be outmaneuvered by short-term shortcuts—every living system obeys deep ecological timing, carrying capacity, and renewal cycles written far deeper than human ambition. Just as the Talipot Palm invests sixty to eighty patient years in silent preparation, preserves wisdom in its leaves, pours its entire being into one generous seed-bearing crown, and surrenders cleanly to natural law without protest, humanity achieves enduring harmony only when we align our perseverance, economies, and humility with the invincible laws of Earth.",
        kurals: [
            {
                kuralNumber: 371,
                line1: "தாளிப்பூப் போலூக்கம் நல்விதியால் வந்தெழும்",
                line2: "மாளும் வளவிதியால் சோர்வு.",
                tamilPorul:
                    "அறுபது எண்பது ஆண்டுகள் ஓய்வின்றித் தன் அடிமரத்தில் சத்தைத் திரட்டி வானளாவிய பூங்குலையாய் வெடித்து எழும் தாளிப்பூவைப் போல, விடாமுயற்சியாகிய ஊக்கம் வளர்ச்சி தரும் நல்விதியால் தானே வந்தெழும்; செல்வம் மாளும் அழிவுவிதியால் உள்ளத்தில் சோர்வு உண்டாகும்.",
                meaning:
                    "Storing starch relentlessly inside its massive trunk across sixty to eighty unflagging years before surging skyward into the plant kingdom's grandest floral spire, the Talipot embodies patient perseverance—followed immediately by irreversible exhaustion once its seed-bearing hour closes. Unflagging perseverance arises through ripening destiny, whereas lethargy springs from the destiny that drains prosperity away."
            },
            {
                kuralNumber: 372,
                line1: "தெண்மதியை மால்படுத்தும் தேய்விதியே வான்பூப்போல்",
                line2: "எண்ணம் விரிக்கும் செழிப்பு.",
                tamilPorul:
                    "வளர்ச்சி குன்றும் தேய்விதியானது தெளிந்த மதியையும்கூட அறியாமை மாலில் ஆழ்த்தி மயக்கும்; ஆனால் தக்க வேளை கனிந்ததும் வானளாவ விரியும் தாளிப்பனை வான்பூவைப் போல, செழிப்புத் தரும் நல்விதி வந்து சேரும்போது அது உள்ளத்தின் எண்ணத்தை அகலமாய் விரிக்கும்.",
                meaning:
                    "Remaining quiet and unadorned for decades before suddenly unfurling a luminous multi-tiered chandelier of blossoms across the open sky at its appointed hour, the Talipot reveals how timing transforms capacity. A declining fate clouds even clear intellect into folly, whereas thriving cosmic law expands the mind wide like this sky-blossom."
            },
            {
                kuralNumber: 373,
                line1: "ஏடனைத்தும் ஆய்ந்திடினும் பூவொப்பத் தம்முளத்துக்",
                line2: "கூடும் இயல்மதியே மேல்.",
                tamilPorul:
                    "தாளிப்பனையின் ஓலைகளில் எழுதப்பட்ட நுண்ணிய ஏடனைத்தும் கற்று ஆய்ந்திடினும், எத்தகைய புறப்பராமரிப்பாலும் தன் அறுபதாண்டு இயற்கைக் கணக்கை மாற்றாமல் தக்க பொழுதில் மட்டுமே மலரும் தாளிப்பூவை ஒப்ப, விதியால் தம்முளத்துக் கூடிய இயல்மதியே எக்காலத்தும் மேலோங்கி நிற்கும்.",
                meaning:
                    "Even though Talipot leaves (ஓலைச்சுவடி) themselves carried subtle scriptures across centuries, no external soil tending or gardener's craft can rewrite the palm's internal sixty-to-eighty-year genetic blueprint. Even if one deeply studies all subtle palm-leaf treatises, the innate disposition ordained within oneself prevails above all."
            },
            {
                kuralNumber: 374,
                line1: "இம்மையின் கூறிரண்டு பூவளம் ஓர்திறமாம்",
                line2: "செம்மையர் நிற்றல் தனி.",
                tamilPorul:
                    "நீண்ட பத்தாண்டுகள் அறநூல் தாங்கும் பசுமையோலையாய் அமைதியாக வாழ்வதும், இறுதியில் ஒரேமுறை பொன்னிறப் பூவளமாய் மிளிர்வதும் வெவ்வேறு கூறுகளாக அமைவது போல, இம்மையின் இயற்கை முறைமை இரண்டாகும்; செல்வப் பூவளம் பெறுதல் ஓர்திறமாம், அறிவால் தெளிந்த செம்மையராய் நிற்றல் அதனின்று முற்றிலும் தனியானதாகும்.",
                meaning:
                    "Bearing broad green leaves that quietly preserve timeless wisdom for decades before erupting once in towering golden floral opulence, the Talipot separates quiet endurance from outward splendor. This world's cosmic order holds two distinct paths: attaining golden wealth is one category, while standing as clear-sighted, noble souls is altogether separate."
            },
            {
                kuralNumber: 375,
                line1: "சீரனைத்தும் தீதாகும் தீதனைத்தும் பூப்போலச்",
                line2: "சீராகும் ஆக்கம் உறற்கு.",
                tamilPorul:
                    "காலம் கனியாதபோது எத்தனை நீரும் உரமும் இட்டாலும் ஒரு மொட்டுகூட விரியாததும், காலம் கனிந்ததும் வறட்சியும் புயலும் கடந்து வானுயரப் பூப்பதும் ஆகிய தாளிப்பூவைப் போல, ஆக்கம் வந்து சேரும் விதிப்படி, நன்மை தரும் சீரனைத்தும் தீதாக மாறும்; தீமை தரும் தீதனைத்தும் சீராக மாறும்.",
                meaning:
                    "Unmoved by lavish care during its silent decades yet bursting effortlessly past storms and dry seasons the instant its appointed hour matures, the Talipot proves that cosmic timing governs every outcome. In the matter of attaining prosperity, all favorable things turn unfavorable—and all unfavorable things turn favorable."
            },
            {
                kuralNumber: 376,
                line1: "காப்பினும் தங்காவாம் பங்கல்ல பூவித்தாய்",
                line2: "நீப்பினும் நீங்கா நம.",
                tamilPorul:
                    "அறுபதாண்டுகள் எத்தனை பேணிக் காப்பினும் தன் பங்கல்லாத ஆயுளைத் தாளிப்பனையின் தாய்மரத்தால் பூத்தபின் தக்கவைக்க இயலாது; ஆனால் காற்றிலும் மண்ணிலும் சிதறவிட்டு நீப்பினும் அதன் தகுதியான பூவித்துகள் அழியாமல் முளைப்பதைப் போல, தம் பங்கல்லாதவை காப்பினும் தங்காவாம்; நமக்கு உரியன நீப்பினும் நீங்காவாம்.",
                meaning:
                    "Once its sixty-year blossom ripens into fruit, no amount of human guarding can keep the parent Talipot trunk alive beyond its allotted span—yet its millions of scattered seeds tossed unguarded across the earth endure and germinate faithfully. Whatever is not one's allotted share will never stay even if fiercely guarded; whatever truly belongs to us will never depart even if cast away."
            },
            {
                kuralNumber: 377,
                line1: "விதித்தோன் விதித்த நெறியன்றிப் பூப்போல்",
                line2: "நிதிசேர்த்தும் மாந்தல் இலது.",
                tamilPorul:
                    "அறுபதாண்டுகளுக்கும் மேலாகத் தன் அடிமரத்தில் திரட்டிய மாபெரும் சத்தை இயற்கை விதித்த ஒரே பெருமலர்ச்சியில் மட்டுமே செலவிட முடியும் தாளிப்பூவைப் போல, அனைத்தையும் வகுத்து விதித்தோன் விதித்த நெறியன்றி எத்துணைப் பெருநிதி சேர்த்தாலும் அதனை நுகர்ந்து மாந்துதல் இலதாகும்.",
                meaning:
                    "Hoarding sixty to eighty years of rich starch in its towering trunk and unleashing millions of tiny creamy-gold blossoms in one immense panicle, the Talipot can spend that vast treasury strictly in the single manner its biological Architect ordained. Except along the exact path ordained by the Supreme Ordainer, even after amassing immense wealth, there is no enjoying it."
            },
            {
                kuralNumber: 378,
                line1: "நலமற்றார் பந்தம் ஒழிப்பார் அலர்போல்",
                line2: "பலவினையும் தீண்டா செலின்.",
                tamilPorul:
                    "தன் வாழ்வின் நியமிக்கப்பட்ட அறுபதாண்டுப் பருவங்களை முழுமையாகக் கடந்த பிறகே உடலைத் துறக்கும் தாளிப்பனை அலரைப் போல, தாம் அனுபவிக்க வேண்டிய பலவினைகளும் தம்மைத் தீண்டாமல் கடந்து செல்லுமானால், இவ்வுலக நலமற்ற வறியோர் அனைவரும் அப்போதே பந்தம் ஒழித்துத் துறந்துவிடுவர்.",
                meaning:
                    "Unable to leap prematurely past its long, unadorned decades straight into final release, the Talipot remains faithfully rooted until every appointed season completes its course. If manifold destined experiences would pass away without touching and afflicting them, all those devoid of worldly comforts would cast off worldly bondage right away."
            },
            {
                kuralNumber: 379,
                line1: "இன்பநாள் ஏற்பவர் பூவமைதி போற்றாதே",
                line2: "துன்பநாள் நொந்தழல் ஏன்.",
                tamilPorul:
                    "மலராத நீண்ட அறுபது ஆண்டுகளையும், வானளாவிய பொன்மலர்ச்சி நாளையும், அதன் பின்வரும் இறுதிச் சரிவையும் ஒரே அமைதியோடு ஏற்கும் தாளிப்பனைப் பூவின் அமைதியைப் போற்றாதே, இன்பநாள் வரும்போது அதனை மகிழ்ந்து ஏற்பவர், துன்பநாள் வரும்போது மட்டும் நொந்து அழுவது ஏன்?",
                meaning:
                    "Accepting sixty quiet, uncelebrated years, one towering golden crescendo, and its final post-bloom withering with unbroken, silent poise, the Talipot never protests the turn of seasons. Why do those who gladly welcome favorable days fail to cherish such blossom-like calm, and instead grieve and weep when adverse days arrive?"
            },
            {
                kuralNumber: 380,
                line1: "இறைவிதியின் மாத்திறம் ஏது மலர்போல்",
                line2: "பிறகருதின் மீறி எழும்.",
                tamilPorul:
                    "எந்த மனிதத் தலையீட்டாலும் தடுக்கவோ முந்தித் தூண்டவோ இயலாமல் தன் அறுபதாண்டு உள்ளார்ந்த காலவிதிப்படி வானளாவ வெடித்து உயரும் தாளிப்பனை மலரைப் போல, இறைவிதியின் மாத்திறத்தை விட மேலான ஆற்றல் ஏது? அதனைத் தவிர்க்கப் பிறவழி கருதினாலும் அவ்விதியே அதனையும் மீறி முன்னெழும்.",
                meaning:
                    "Rising in unstoppable, sky-filling triumph the exact season its internal genetic decree matures—defying every human attempt to hasten, postpone, or alter its monocarpic finale—the Talipot blossom stands as nature's sovereign clock. What mighty power exists greater than Cosmic Law? Even if one contrives another path to outwit it, that very law overrides and rises ahead."
            }
        ]
    }


];
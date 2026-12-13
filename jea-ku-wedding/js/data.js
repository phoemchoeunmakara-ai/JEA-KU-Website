/* ==========================================================
   data.js — ALL website content lives here (Khmer + English).
   Edit this file to change text, photos, packages or prices.
   Every text is { km: "ខ្មែរ", en: "English" }.
   Khmer ceremony text comes from the
   "Khmer Traditional Wedding Website Content Plan".
   ========================================================== */

/* ---------- 1. The ten ceremonies (order = example timeline) ---------- */
const CEREMONIES = [
  {
    id: "sout-mon",
    folder: "ceremonies/01-sout-mon",
    photos: 3,
    km: "ពិធីសូត្រមន្ត",
    roman: "Sout Mon",
    en: "Buddhist Blessing Ceremony",
    intro: {
      km: "ពិធីសូត្រមន្ត គឺជាពិធីសាសនាព្រះពុទ្ធដែលគ្រួសារអញ្ជើញព្រះសង្ឃមកសូត្រមន្ត និងចម្រើនព្រះបរិត្ត ដើម្បីជូនពរដល់គូស្វាមីភរិយា និងក្រុមគ្រួសារ។ ពិធីនេះបង្ហាញពីការសុំសេចក្តីសុខ សន្តិភាព និងសិរីសួស្តីសម្រាប់ជីវិតថ្មី។",
      en: "Sout Mon is a Buddhist ceremony in which the family invites monks to chant and recite blessing prayers for the couple and their families. It asks for happiness, peace and good fortune for the couple's new life.",
    },
    steps: [
      { km: "គ្រួសាររៀបចំកន្លែងសម្រាប់ព្រះសង្ឃ អាសនៈ និងគ្រឿងប្រគេនតាមលទ្ធភាព។", en: "The family prepares a place for the monks, their seats and offerings, as they are able." },
      { km: "កូនកំលោះ កូនក្រមុំ និងសាច់ញាតិអង្គុយស្តាប់ដោយស្ងប់ស្ងាត់ និងគោរព។", en: "The groom, bride and relatives sit and listen quietly and respectfully." },
      { km: "ព្រះសង្ឃសូត្រមន្ត និងចម្រើនព្រះបរិត្ត។", en: "The monks chant and recite the blessing prayers." },
      { km: "បន្ទាប់ពីសូត្រមន្ត គ្រួសារអាចប្រគេនទេយ្យទាន និងទទួលពរជ័យតាមទំនៀម។", en: "Afterwards the family may present offerings and receive blessings according to custom." },
    ],
    items: { km: "អាសនៈព្រះពុទ្ធសាសនា ទៀន ធូប ផ្កា និងគ្រឿងប្រគេន។", en: "Buddhist altar, candles, incense, flowers and offerings." },
    meaning: { km: "ពិធីនេះសង្កត់ធ្ងន់លើសេចក្តីជ្រះថ្លា ការធ្វើបុណ្យ និងការចាប់ផ្តើមជីវិតគ្រួសារដោយសេចក្តីសុខ។", en: "It stresses faith, making merit, and starting family life in peace." },
  },
  {
    id: "bok-leak",
    folder: "ceremonies/02-bok-leak",
    photos: 2,
    km: "ពិធីបុកល័ក្ត",
    roman: "Bok Leak / Bok Lac",
    en: "Bok Lac Traditional Custom or Performance",
    intro: {
      km: "ពិធីបុកល័ក្ត ឬការសម្តែងបុកល័ក្ត គឺជាទំនៀមប្រពៃណីមួយដែលពាក់ព័ន្ធនឹងជ័រល័ក្ត និងការបុក ឬកិនវត្ថុធាតុដើមក្នុងត្បាល់។ ក្នុងការពិពណ៌នាខ្លះ វាត្រូវបានបង្ហាញជាឈុតសម្តែង ឬរបាំក្នុងកម្មវិធីមង្គលការ។",
      en: "Bok Leak is a traditional custom connected with lac resin and pounding or grinding material in a mortar. In some descriptions it is shown as a performance or dance during the wedding programme.",
    },
    steps: [
      { km: "អ្នករៀបចំត្រៀមសម្ភារៈដែលប្រើក្នុងការសម្តែង។", en: "The organisers prepare the materials used in the performance." },
      { km: "ការសម្តែងអាចបង្ហាញពីការចេញទៅរក ឬប្រមូលវត្ថុធាតុដើម។", en: "The performance may show going out to find or gather the raw material." },
      { km: "អ្នកសម្តែងបង្ហាញសកម្មភាពបុក ឬកិនល័ក្តក្នុងត្បាល់។", en: "Performers show the pounding or grinding of lac in a mortar." },
      { km: "សកម្មភាពអាចមានភ្លេង និងកាយវិការបែបប្រពៃណីអម។", en: "Traditional music and gestures may accompany the action." },
    ],
    items: { km: "ត្បាល់ អង្រែ វត្ថុធាតុដើមល័ក្ត និងសម្លៀកបំពាក់សម្តែងតាមទំនៀម។", en: "Mortar, pestle, lac material and traditional performance costumes." },
    meaning: { km: "ពិធី ឬរបាំនេះជួយរំលឹកពីចំណេះដឹង និងទំនៀមបុរាណ។ ការបកស្រាយ និងការអនុវត្តអាចខុសគ្នាតាមតំបន់។", en: "It keeps old knowledge and customs alive. How it is explained and performed can differ by region." },
  },
  {
    id: "hae-chumnoun",
    folder: "ceremonies/03-hae-chumnoun",
    photos: 3,
    km: "ពិធីហែជំនូន",
    roman: "Hae Chumnoun",
    en: "Wedding Gift Procession",
    intro: {
      km: "ពិធីហែជំនូន គឺជាក្បួនដង្ហែដែលខាងកូនកំលោះនាំជំនូន និងអំណោយទៅផ្ទះខាងកូនក្រមុំ។ សាច់ញាតិ មិត្តភក្តិ និងអ្នកចូលរួមអាចកាន់ថាសជំនូន និងដង្ហែជាមួយគ្នា។",
      en: "Hae Chumnoun is the procession in which the groom's side brings wedding gifts to the bride's home. Relatives, friends and guests may carry the gift trays and walk together.",
    },
    steps: [
      { km: "គ្រួសារខាងកូនកំលោះរៀបចំជំនូន និងអំណោយ។", en: "The groom's family prepares the wedding gifts." },
      { km: "សាច់ញាតិរៀបចំអំណោយលើថាស ឬជើងពាន។", en: "Relatives arrange the gifts on trays or footed bowls." },
      { km: "ក្បួនដង្ហែចេញដំណើរទៅផ្ទះខាងកូនក្រមុំ។", en: "The procession sets off for the bride's home." },
      { km: "អ្នកចូលរួមអាចមានភ្លេង និងបទចម្រៀងអមតាមទំនៀម។", en: "Music and traditional songs may accompany the procession." },
      { km: "ពេលទៅដល់ គ្រួសារខាងកូនក្រមុំចេញមកទទួលស្វាគមន៍។", en: "On arrival, the bride's family comes out to welcome them." },
    ],
    items: { km: "ផ្កា ផ្លែឈើ នំខ្មែរ ម្លូ ស្លា គ្រឿងអលង្ការ ប្រាក់ជំនូន និងថាសសម្រាប់រៀបចំអំណោយ។", en: "Flowers, fruit, Khmer cakes, betel, areca, jewellery, the wedding gift money and trays for the gifts." },
    meaning: { km: "បង្ហាញពីការគោរព ការទទួលស្គាល់ និងការចាប់ផ្តើមទំនាក់ទំនងរវាងគ្រួសារទាំងពីរ។ ជំនូនគួរត្រូវបានយល់ថាជាការបង្ហាញការគោរព និងការព្រមព្រៀងរវាងគ្រួសារ មិនមែនជាការទិញដូរមនុស្សទេ។", en: "It shows respect, recognition and the start of a relationship between the two families. The gifts express respect and agreement between families — they are not a purchase of a person." },
  },
  {
    id: "welcoming",
    folder: "ceremonies/04-welcoming-gifts",
    photos: 2,
    km: "ពិធីទទួលភ្ញៀវ និងទទួលជំនូន",
    roman: "Welcoming & Receiving Gifts",
    en: "Welcoming Guests and Receiving Wedding Gifts",
    intro: {
      km: "នៅពេលក្បួនហែជំនូនមកដល់ផ្ទះខាងកូនក្រមុំ អ្នកតំណាងគ្រួសារ ឬចាស់ទុំចេញមកស្វាគមន៍ និងអញ្ជើញភ្ញៀវចូលទៅកាន់ទីតាំងពិធី។",
      en: "When the gift procession reaches the bride's home, family representatives or elders come out to welcome the guests and invite them into the ceremony area.",
    },
    steps: [
      { km: "ខាងកូនក្រមុំទទួលស្វាគមន៍ក្បួនហែ និងភ្ញៀវ។", en: "The bride's side welcomes the procession and guests." },
      { km: "អ្នកតំណាងគ្រួសារទាំងពីរជួបសន្ទនាតាមទំនៀម។", en: "Representatives of both families meet and talk according to custom." },
      { km: "ជំនូនត្រូវបានបង្ហាញ និងរៀបចំជូនចាស់ទុំ ឬដាក់នៅកន្លែងដែលបានកំណត់។", en: "The gifts are shown and presented to the elders, or placed in the chosen spot." },
      { km: "អ្នកដឹកនាំពិធីអាចណែនាំអំពីលំដាប់បន្ត។", en: "The ceremony leader may explain what comes next." },
    ],
    items: { km: "ថាសជំនូន អំណោយ ផ្កា និងគ្រឿងរៀបចំពិធី។", en: "Gift trays, gifts, flowers and ceremony decorations." },
    meaning: { km: "ជានិមិត្តរូបនៃការទទួលស្គាល់គ្នា ការស្វាគមន៍ និងការចាប់ផ្តើមទំនាក់ទំនងជាសាច់ញាតិ។", en: "A symbol of mutual recognition, welcome, and becoming relatives." },
  },
  {
    id: "kae-phka-sla",
    folder: "ceremonies/05-kae-phka-sla",
    photos: 1,
    km: "ពិធីបំពាក់ផ្កាស្លា",
    roman: "Kae Phka Sla",
    en: "Offering Phka Sla",
    intro: {
      km: "ពិធីបំពាក់ផ្កាស្លា គឺជាពិធីដែលកូនកំលោះយកផ្កាស្លា ឬគ្រឿងរៀបចំដែលពាក់ព័ន្ធទៅជូនចាស់ទុំ និងសមាជិកសំខាន់ៗក្នុងគ្រួសារខាងកូនក្រមុំ។",
      en: "In this ceremony the groom offers Phka Sla, or related arrangements, to the elders and important members of the bride's family.",
    },
    steps: [
      { km: "គ្រួសាររៀបចំផ្កាស្លាតាមទំនៀម។", en: "The family prepares the Phka Sla according to custom." },
      { km: "កូនកំលោះចូលទៅគោរពចាស់ទុំ។", en: "The groom approaches the elders respectfully." },
      { km: "កូនកំលោះប្រគល់ផ្កាស្លាដោយសុភាពរាបសា។", en: "The groom presents the Phka Sla politely and humbly." },
      { km: "អ្នកដឹកនាំពិធីអាចណែនាំលំដាប់នៃការជូន។", en: "The ceremony leader may guide the order of presentation." },
    ],
    items: { km: "ផ្កាស្លា និងគ្រឿងរៀបចំសម្រាប់ការប្រគល់ជូន។", en: "Phka Sla and arrangements for presenting them." },
    meaning: { km: "បង្ហាញពីការគោរព ការសុំទទួលស្គាល់ និងការទទួលយកគ្រួសារខាងកូនក្រមុំជាគ្រួសាររបស់ខ្លួនផងដែរ។", en: "It shows respect, asks for acceptance, and embraces the bride's family as the groom's own family too." },
  },
  {
    id: "bang-chhat",
    folder: "ceremonies/06-bang-chhat",
    photos: 1,
    km: "ពិធីបាំងឆ័ត្រមាតាបិតា",
    roman: "Bang Chhat Madai",
    en: "Parents' Umbrella Ceremony",
    intro: {
      km: "ពិធីបាំងឆ័ត្រមាតាបិតា គឺជាពិធីដែលកូនកំលោះ និងកូនក្រមុំបង្ហាញការគោរព និងការដឹងគុណចំពោះឪពុកម្តាយ។ របៀបអនុវត្តអាចខុសគ្នាតាមតំបន់ និងអ្នកដឹកនាំពិធី។",
      en: "In this ceremony the groom and bride show respect and gratitude to their parents. How it is done can differ by region and ceremony leader.",
    },
    steps: [
      { km: "រៀបចំកន្លែងអង្គុយសម្រាប់ឪពុកម្តាយ។", en: "Seats are prepared for the parents." },
      { km: "កូនកំលោះ និងកូនក្រមុំចូលទៅកាន់មាតាបិតា។", en: "The groom and bride go to their parents." },
      { km: "គូស្វាមីភរិយាប្រើឆ័ត្រតាមកាយវិការពិធីដែលគ្រួសារអនុវត្ត។", en: "The couple use the umbrella in the gestures their family follows." },
      { km: "ចាស់ទុំ និងសាច់ញាតិចូលរួមតាមលំដាប់។", en: "Elders and relatives take part in turn." },
    ],
    items: { km: "ឆ័ត្រពិធី និងកន្លែងអង្គុយសម្រាប់មាតាបិតា។", en: "A ceremonial umbrella and seats for the parents." },
    meaning: { km: "ឆ័ត្រជានិមិត្តរូបនៃការការពារ និងការថែរក្សា។ ពិធីនេះរំលឹកឱ្យកូនចងចាំគុណមាតាបិតា និងបន្តគោរពថែទាំពួកគាត់។", en: "The umbrella stands for protection and care. The ceremony reminds children to remember their parents' kindness and keep caring for them." },
  },
  {
    id: "bangvil-popil",
    folder: "ceremonies/07-bangvil-popil",
    photos: 3,
    km: "ពិធីបង្វិលពពិល",
    roman: "Bangvil Popil",
    en: "Bangvil Popil Blessing Ceremony",
    intro: {
      km: "ពិធីបង្វិលពពិល គឺជាពិធីជូនពរដល់គូស្វាមីភរិយាថ្មី ដោយប្រើពពិលដែលមានភ្លើងទៀន។ ចាស់ទុំ ឬគូស្វាមីភរិយាដែលមានបទពិសោធន៍ក្នុងជីវិតគ្រួសារ អាចចូលរួមតាមលំដាប់ពិធី។",
      en: "Bangvil Popil blesses the newly married couple with a popil holding a lit candle. Elders, or married couples with experience of family life, may take part in turn.",
    },
    steps: [
      { km: "គូស្វាមីភរិយាអង្គុយនៅទីតាំងកណ្តាលដែលបានរៀបចំ។", en: "The couple sit in the prepared centre spot." },
      { km: "អ្នកដឹកនាំពិធីរៀបចំពពិល និងទៀនតាមទំនៀម។", en: "The ceremony leader prepares the popil and candles according to custom." },
      { km: "អ្នកចូលរួមបង្វិល ឬបញ្ជូនពពិលជុំវិញគូស្វាមីភរិយា។", en: "Participants circle or pass the popil around the couple." },
      { km: "ចាស់ទុំអាចជូនពរតាមលំដាប់។", en: "Elders may give their blessings in turn." },
    ],
    items: { km: "ពពិល និងទៀនដែលរៀបចំសម្រាប់ពិធី។", en: "Popil and candles prepared for the ceremony." },
    meaning: { km: "ភ្លើងតំណាងឱ្យពន្លឺ និងសិរីសួស្តី។ ពិធីនេះជានិមិត្តរូបនៃពរជ័យ សេចក្តីសុខ និងភាពរុងរឿងសម្រាប់ជីវិតគូ។", en: "The flame stands for light and good fortune — blessings, happiness and prosperity for the couple's life." },
  },
  {
    id: "sompeas-chong-dai",
    folder: "ceremonies/08-sompeas-chong-dai",
    photos: 2,
    km: "ពិធីសំពះផ្ទឹម និងចងដៃ",
    roman: "Sompeas Phtim / Chong Dai",
    en: "Respect and Wrist-Tying Ceremony",
    intro: {
      km: "ពិធីសំពះផ្ទឹម និងចងដៃ គឺជាពិធីសំខាន់មួយដែលកូនកំលោះ និងកូនក្រមុំសំពះគោរពតាមការណែនាំរបស់អាចារ្យ។ បន្ទាប់មក ឪពុកម្តាយ ចាស់ទុំ និងភ្ញៀវអាចចងខ្សែដៃជូនពរ។",
      en: "An important ceremony in which the groom and bride bow in respect as the Achar guides them. Then parents, elders and guests may tie blessing strings on their wrists.",
    },
    steps: [
      { km: "គូស្វាមីភរិយាអង្គុយ ឬលុតជង្គង់នៅទីតាំងពិធី។", en: "The couple sit or kneel at the ceremony spot." },
      { km: "អាចារ្យណែនាំឱ្យសំពះ និងគោរពតាមលំដាប់។", en: "The Achar guides them to bow and pay respect in order." },
      { km: "ឪពុកម្តាយ និងចាស់ទុំចូលចងខ្សែដៃ។", en: "Parents and elders tie the wrist strings." },
      { km: "សាច់ញាតិ និងភ្ញៀវអាចចូលរួមចងដៃ និងជូនពរបន្តបន្ទាប់។", en: "Relatives and guests may then tie strings and give blessings." },
    ],
    items: { km: "ខ្សែដៃ ឬខ្សែអំបោះដែលប្រើសម្រាប់ការជូនពរ។", en: "Wrist strings or threads used for blessings." },
    meaning: { km: "ខ្សែចងដៃតំណាងឱ្យចំណងស្នេហា ការរួបរួម ការសន្យា និងពរជ័យឱ្យគូស្វាមីភរិយាមានសុខភាពល្អ ស្រឡាញ់ និងជួយគ្នា។", en: "The strings stand for the bond of love, unity, promises, and wishes for good health, love and mutual support." },
  },
  {
    id: "bach-phka-sla",
    folder: "ceremonies/09-bach-phka-sla",
    photos: 1,
    km: "ពិធីបាចផ្កាស្លា",
    roman: "Bach Phka Sla",
    en: "Flower and Phka Sla Blessing",
    intro: {
      km: "ពិធីបាចផ្កាស្លា គឺជាពិធីដែលសាច់ញាតិ ឬភ្ញៀវបាចផ្កា ឬគ្រឿងផ្កាដែលបានរៀបចំទៅលើ ឬជុំវិញគូស្វាមីភរិយា ដើម្បីជូនពរ។",
      en: "Relatives or guests shower prepared flowers over or around the couple as a blessing.",
    },
    steps: [
      { km: "គូស្វាមីភរិយាអង្គុយនៅទីតាំងពិធី។", en: "The couple sit at the ceremony spot." },
      { km: "សាច់ញាតិរៀបចំផ្កា ឬគ្រឿងផ្កាតាមទំនៀម។", en: "Relatives prepare the flowers according to custom." },
      { km: "អ្នកចូលរួមបាចផ្កាយ៉ាងសមរម្យទៅលើ ឬជុំវិញគូ។", en: "Participants gently shower flowers over or around the couple." },
      { km: "ភ្ញៀវចូលរួមអបអរសាទរ និងជូនពរ។", en: "Guests celebrate and offer blessings." },
    ],
    items: { km: "ផ្កា និងគ្រឿងផ្កាដែលបានរៀបចំសម្រាប់ពិធី។", en: "Flowers and floral arrangements prepared for the ceremony." },
    meaning: { km: "ការបាចផ្កាជានិមិត្តរូបនៃពរជ័យ សេចក្តីរីករាយ ភាពរុងរឿង និងការគាំទ្រពីសាច់ញាតិ និងសហគមន៍។", en: "Showering flowers symbolises blessings, joy, prosperity and support from relatives and the community." },
  },
  {
    id: "preah-thong",
    folder: "ceremonies/10-preah-thong",
    photos: 1,
    km: "ពិធីព្រះថោងតោងស្បៃ",
    roman: "Preah Thong Taong Sbai",
    en: "Preah Thong Holding the Bride's Scarf",
    intro: {
      km: "ពិធីព្រះថោងតោងស្បៃ គឺជាពិធីដែលកូនកំលោះកាន់ចុងស្បៃរបស់កូនក្រមុំ ហើយដើរតាមនាង។ ពិធីនេះត្រូវបានភ្ជាប់ជាមួយរឿងព្រេងព្រះថោង និងនាងនាគ ដែលមានសារៈសំខាន់ក្នុងវប្បធម៌ខ្មែរ។",
      en: "The groom holds the end of the bride's scarf and follows her. It is linked to the legend of Preah Thong and Neang Neak, which is important in Khmer culture.",
    },
    steps: [
      { km: "កូនក្រមុំដើរនាំមុខតាមផ្លូវ ឬទីតាំងដែលបានកំណត់។", en: "The bride leads the way along the chosen path." },
      { km: "កូនកំលោះកាន់ចុងស្បៃរបស់កូនក្រមុំ។", en: "The groom holds the end of the bride's scarf." },
      { km: "គូស្វាមីភរិយាដើរតាមលំដាប់ពិធី។", en: "The couple walk in the order of the ceremony." },
      { km: "អ្នកចូលរួមអាចអមដោយភ្លេងការ និងពាក្យជូនពរ។", en: "Wedding music and blessings may accompany them." },
    ],
    items: { km: "ស្បៃ ឬក្រណាត់ប្រពៃណីដែលប្រើក្នុងពិធី។", en: "A sbai scarf or traditional cloth used in the ceremony." },
    meaning: { km: "ជានិមិត្តរូបនៃការរួបរួម និងការដើរតាមគ្នាក្នុងជីវិតអាពាហ៍ពិពាហ៍។ វាក៏រំលឹកដល់រឿងព្រេងព្រះថោង និងនាងនាគ។", en: "It symbolises unity and walking together through married life, and recalls the legend of Preah Thong and Neang Neak." },
  },
];

/* ---------- 2. Wedding items & symbols ---------- */
const ITEMS = [
  { km: "ផ្កាស្លា", en: "Phka Sla", icon: "flower", text: { km: "គ្រឿងសក្ការៈប្រពៃណីដែលទាក់ទងនឹងការគោរព និងទំនាក់ទំនងគ្រួសារ ប្រើក្នុងពិធីបំពាក់ផ្កាស្លា និងបាចផ្កាស្លា។", en: "A traditional offering linked to respect and family ties, used when offering and showering Phka Sla." } },
  { km: "ថាសជំនូន", en: "Wedding gift trays", icon: "tray", text: { km: "ប្រើសម្រាប់រៀបចំ និងបង្ហាញអំណោយពីគ្រួសារកូនកំលោះទៅគ្រួសារកូនក្រមុំ។", en: "Used to arrange and present gifts from the groom's family to the bride's family." } },
  { km: "ឆ័ត្រ", en: "Umbrella", icon: "umbrella", text: { km: "ប្រើក្នុងពិធីបាំងឆ័ត្រមាតាបិតា ជានិមិត្តរូបនៃការការពារ និងការថែរក្សា។", en: "Used in the parents' umbrella ceremony as a symbol of protection and care." } },
  { km: "ពពិល និងទៀន", en: "Popil and candles", icon: "candle", text: { km: "ប្រើក្នុងពិធីបង្វិលពពិល។ ពន្លឺតំណាងឱ្យពរជ័យ និងសិរីសួស្តី។", en: "Used in Bangvil Popil; the light represents blessings and good fortune." } },
  { km: "ខ្សែចងដៃ", en: "Blessing strings", icon: "string", text: { km: "ចាស់ទុំ និងសាច់ញាតិចងលើកដៃគូស្វាមីភរិយា ដើម្បីជូនពរ។", en: "Tied on the couple's wrists by elders and relatives as blessings and good wishes." } },
  { km: "ម្លូ និងស្លា", en: "Betel and areca", icon: "leaf", text: { km: "អាចដាក់បញ្ចូលក្នុងគ្រឿងជំនូន អាស្រ័យលើទំនៀមគ្រួសារ។", en: "May be included among the wedding offerings, depending on family custom." } },
  { km: "ផ្លែឈើ និងនំខ្មែរ", en: "Fruit and Khmer cakes", icon: "fruit", text: { km: "អាចរៀបចំជាផ្នែកមួយនៃជំនូន និងគ្រឿងសក្ការៈ។", en: "May be arranged as part of the wedding gifts and offerings." } },
];

/* ---------- 3. Traditional attire ---------- */
const ATTIRE = {
  bride: [
    { km: "ស្បៃ", en: "Sbai", text: { km: "ក្រណាត់ប្រពៃណីដែលពាក់លើស្មា។", en: "A traditional cloth draped over the shoulder." } },
    { km: "សំពត់", en: "Sampot", text: { km: "សម្លៀកបំពាក់ខ្មែរប្រពៃណីសម្រាប់ផ្នែកខាងក្រោម។", en: "Traditional Khmer lower-body garment." } },
    { km: "គ្រឿងអលង្ការ", en: "Jewellery", text: { km: "ខ្សែក ក្រវិល កងដៃ និងគ្រឿងតុបតែងផ្សេងៗ។", en: "Necklaces, earrings, bracelets and other accessories." } },
    { km: "មកុដ", en: "Mokot", text: { km: "គ្រឿងពាក់លើក្បាលសម្រាប់ពិធី ក្នុងរចនាបថខ្លះ។", en: "A ceremonial headpiece used in some traditional styles." } },
    { km: "ការតុបតែងមុខ និងសក់", en: "Makeup & hair", text: { km: "ជ្រើសរើសឱ្យសមនឹងឈុតប្រពៃណី។", en: "Chosen to complement the traditional outfit." } },
  ],
  groom: [
    { km: "អាវសូត្រខ្មែរ", en: "Khmer silk shirt", text: { km: "អាវសូត្រប្រពៃណី ឬអាវពិធី។", en: "Traditional Khmer silk clothing or a ceremonial shirt." } },
    { km: "សំពត់", en: "Sampot", text: { km: "សំពត់ ឬសម្លៀកបំពាក់ប្រពៃណីផ្នែកខាងក្រោម។", en: "Sampot or other traditional lower-body clothing." } },
    { km: "ក្រមា និងគ្រឿងតុបតែង", en: "Scarf & accessories", text: { km: "អាស្រ័យលើរចនាបថ។", en: "Depending on the style." } },
    { km: "ស្បែកជើង", en: "Footwear", text: { km: "ស្បែកជើងប្រពៃណី ឬផ្លូវការ ស័ក្តិសមនឹងពិធី។", en: "Traditional or formal footwear suited to the ceremony." } },
  ],
};

/* ---------- 4. Gallery (folder, photo count, category, caption) ---------- */
const GALLERY = [
  { folder: "ceremonies/01-sout-mon", n: 3, cat: "ceremony", km: "ពិធីសូត្រមន្ត", en: "Buddhist blessing" },
  { folder: "ceremonies/02-bok-leak", n: 2, cat: "ceremony", km: "ពិធីបុកល័ក្ត", en: "Bok Leak" },
  { folder: "ceremonies/03-hae-chumnoun", n: 3, cat: "offerings", km: "ពិធីហែជំនូន", en: "Gift procession" },
  { folder: "ceremonies/04-welcoming-gifts", n: 2, cat: "offerings", km: "ទទួលជំនូន", en: "Receiving gifts" },
  { folder: "ceremonies/05-kae-phka-sla", n: 1, cat: "ceremony", km: "បំពាក់ផ្កាស្លា", en: "Offering Phka Sla" },
  { folder: "ceremonies/06-bang-chhat", n: 1, cat: "couple", km: "គោរពមាតាបិតា", en: "Honouring parents" },
  { folder: "ceremonies/07-bangvil-popil", n: 3, cat: "ceremony", km: "ពិធីបង្វិលពពិល", en: "Bangvil Popil" },
  { folder: "ceremonies/08-sompeas-chong-dai", n: 2, cat: "ceremony", km: "ពិធីចងដៃ", en: "Wrist tying" },
  { folder: "ceremonies/09-bach-phka-sla", n: 1, cat: "family", km: "ក្រុមគ្រួសារ និងមិត្តភក្តិ", en: "Family & friends" },
  { folder: "ceremonies/10-preah-thong", n: 1, cat: "couple", km: "ព្រះថោងតោងស្បៃ", en: "Holding the scarf" },
  { folder: "items", n: 1, cat: "offerings", km: "ចិញ្ចៀនលើថាសមាស", en: "Rings on a golden tray" },
  { folder: "attire", n: 3, cat: "attire", km: "សម្លៀកបំពាក់ប្រពៃណី", en: "Traditional attire" },
  { folder: "pre-wedding", n: 4, cat: "couple", km: "ថតរូបមុនរៀបការ", en: "Pre-wedding photos" },
  { folder: "reception", n: 9, cat: "decor", km: "ពិធីជប់លៀង និងតុបតែង", en: "Reception & decoration" },
];
const GALLERY_CATS = [
  { id: "all", km: "ទាំងអស់", en: "All" },
  { id: "ceremony", km: "ពិធី", en: "Ceremonies" },
  { id: "couple", km: "កូនកំលោះ កូនក្រមុំ", en: "Bride & groom" },
  { id: "attire", km: "សម្លៀកបំពាក់", en: "Attire" },
  { id: "offerings", km: "ជំនូន", en: "Gift trays" },
  { id: "decor", km: "តុបតែង", en: "Decorations" },
  { id: "family", km: "គ្រួសារ", en: "Family" },
];

/* ---------- 5. Prices used by the budget estimator ----------
   Published reference figures (USD). Check them again before use.
   Focus Cambodia (published 2020, updated Oct 2023);
   Travel Through Cambodia & Connect Cambodia (price pages, checked Dec 2026). */
const PRICES = {
  cateringPerTable: 120,          // Focus Cambodia: about $120 per table
  attire: { rural: 800, urban: 1200 }, // clothing, hair & makeup
  flowers: 700,                   // flowers & design, "almost $700"
  traditionalBand: 350,           // traditional band, starting price
  modernMusic: { rural: 700, urban: 900 },
  photo: 500,                     // photography package
  video: 800,                     // video package, starting price
  preWeddingDay: 250,             // pre-wedding shoot, up to $250 per day
  angkorFullDay: 400,             // Connect Cambodia full-day session
};
const GUESTS_PER_TABLE = 10;

const SOURCES = [
  { name: "Focus Cambodia — How much does a wedding cost?", url: "https://focus-cambodia.com/article/how-much-does-a-wedding-ceremony-and-reception-cost/" },
  { name: "Travel Through Cambodia — Photography prices", url: "https://travelthroughcambodia.com/photography-services/" },
  { name: "Connect Cambodia — Siem Reap photography", url: "https://connect-cambodia.com/siem-reap-photography-experiences/" },
  { name: "Tourism Cambodia — Khmer wedding", url: "https://www.tourismcambodia.com/culture/art-and-culture/khmer-wedding.htm" },
  { name: "Ministry of Culture and Fine Arts", url: "https://mcfa.gov.kh/public-appeal/" },
];

/* ---------- 6. JEA KU packages (estimates built from PRICES) ---------- */
const PACKAGES = [
  {
    id: "essential",
    km: "កញ្ចប់សាមញ្ញ",
    en: "Essential",
    who: { km: "សម្រាប់គ្រួសារតូច ពិធីនៅផ្ទះ", en: "Small family wedding at home" },
    preset: { tables: 15, area: "rural", flowers: false, band: true, modern: false, photo: true, video: false, pre: false, angkor: false },
    ceremonies: { km: "ពិធីសំខាន់ៗ៖ សូត្រមន្ត ហែជំនូន សំពះផ្ទឹម និងចងដៃ", en: "Core rituals: Sout Mon, Hae Chumnoun, Sompeas Phtim & Chong Dai" },
  },
  {
    id: "signature",
    recommended: true,
    km: "កញ្ចប់ពិសេស",
    en: "Signature",
    who: { km: "ល្អបំផុតសម្រាប់គ្រួសារភាគច្រើន", en: "Best for most families" },
    preset: { tables: 30, area: "urban", flowers: true, band: true, modern: false, photo: true, video: true, pre: true, angkor: false },
    ceremonies: { km: "ពិធីទាំង ១០ និងពិធីជប់លៀង", en: "All 10 ceremonies plus the reception" },
  },
  {
    id: "royal",
    km: "កញ្ចប់រាជវង្ស",
    en: "Royal",
    who: { km: "សម្រាប់ពិធីធំ ភ្ញៀវច្រើន", en: "Large celebration, many guests" },
    preset: { tables: 60, area: "urban", flowers: true, band: true, modern: true, photo: true, video: true, pre: false, angkor: true },
    ceremonies: { km: "ពិធីទាំង ១០ ពិធីជប់លៀង និងថតរូបនៅអង្គរ", en: "All 10 ceremonies, reception and an Angkor photo day" },
  },
];

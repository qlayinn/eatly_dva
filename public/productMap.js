const productMap = {
  "Молочная продукция и яйцо": {
    "Молоко": [
      "https://5ka.ru/product/moloko-selo-zelenoe-ultrapasterizovannoe-3-2-bzmzh--3328528/",
      "https://5ka.ru/product/moloko-prostokvashino-pasterizovannoe-3-2-bzmzh-1--4259100/",
      "https://5ka.ru/product/moloko-prostokvashino-otbornoe-pasterizovannoe-3-4--2085981/",
      "https://5ka.ru/product/moloko-selo-zelenoe-pasterizovannoe-3-2-bzmzh-1-94--3425329/",
      "https://5ka.ru/product/moloko-ekomilk-tselnoe-otbornoe-pasterizovannoe-3--3985712/"
    ],
    "Сливки": [
      "https://5ka.ru/product/slivki-selo-zelenoe-dlya-vzbivaniya-ultrapasterizo--3671633/",
      "https://5ka.ru/product/slivki-domik-v-derevne-10-bzmzh-480g--44849/",
      "https://5ka.ru/product/slivki-petmol-dlya-vzbivaniya-ultrapasterizovannye--44799/",
      "https://5ka.ru/product/slivki-stantsiya-molochnaya-sterilizovannye-10-bzm--3979649/",
      "https://5ka.ru/product/slivki-stantsiya-molochnaya-sterilizovannye-20-bzm--3979650/"
    ],
    "Сметана": [
      "https://5ka.ru/product/smetana-iskrenne-vash-15-bzmzh-300g--4217907/",
      "https://5ka.ru/product/smetana-prostokvashino-20-bzmzh-300g--4121609/",
      "https://5ka.ru/product/smetana-brest-litovsk-15-bzmzh-300g--4262697/",
      "https://5ka.ru/product/smetana-prostokvashino-15-bzmzh-180g--3142744/",
      "https://5ka.ru/product/smetana-stantsiya-molochnaya-20-bzmzh-300g--4025410/"
    ],
    "Молоко сгущённое": [
      "https://5ka.ru/product/moloko-tselnoe-sgushchennoe-stantsiya-molochnaya-8--4090685/",
      "https://5ka.ru/product/sgushchenka-varenaya-stantsiya-molochnaya-s-sakhar--4091684/",
      "https://5ka.ru/product/moloko-sgushchennoe-alekseevskoe-tselnoe-s-sakharo--3491930/",
      "https://5ka.ru/product/moloko-sgushchennoe-alekseevskoe-varenoe-s-sakharo--3684740/",
      "https://5ka.ru/product/moloko-alekseevskoe-sgushchennoe-tselnoe-s-sakharo--4372337/"
    ],
    "Кефир": [
      "https://5ka.ru/product/kefir-prostokvashino-3-2-bzmzh-930g--97452/",
      "https://5ka.ru/product/kefir-domik-v-derevne-1-bzmzh-900g--3467794/",
      "https://5ka.ru/product/kefir-asenevskaya-ferma-3-2-bzmzh-900g--3433425/",
      "https://5ka.ru/product/kefir-prostokvashino-2-5-bzmzh-930g--2093082/",
      "https://5ka.ru/product/kefir-stantsiya-molochnaya-1-bzmzh-930g--4000323/"
    ],
    "Творог": [
      "https://5ka.ru/product/tvorog-prostokvashino-5-bzmzh-200g--4121613/",
      "https://5ka.ru/product/tvorog-prostokvashino-2-bzmzh-200g--4121611/",
      "https://5ka.ru/product/tvorog-iskrenne-vash-5-bzmzh-180g--23862/",
      "https://5ka.ru/product/tvorog-prostokvashino-rassypchatyy-5-bzmzh-320g--4068000/",
      "https://5ka.ru/product/tvorog-stantsiya-molochnaya-5-bzmzh-180g--4065775/"
    ],
    "Сыр твердый и полутвердый": [
      "https://5ka.ru/product/syr-polutverdyy-brest-litovsk-rossiyskiy-50-bzmzh--4046889/",
      "https://5ka.ru/product/syr-brest-litovsk-monastyrskiy-45-bzmzh-200g--4229724/",
      "https://5ka.ru/product/syr-tvyordyy-liebendorf-gollandskiy-tertyy-45-bzmz--3601164/",
      "https://5ka.ru/product/syr-belebeevskiy-klassicheskiy-polutverdyy-45-bzmz--4337954/",
      "https://5ka.ru/product/syr-liebendorf-tilziter-45-bzmzh--78004334/"
    ],
    "Сыр мягкий": [
      "https://5ka.ru/product/syr-vkus-polza-maskarpone-80-bzmzh-250g--4357084/",
      "https://5ka.ru/product/syr-vkus-polza-strachatella-myagkiy-50-bzmzh-200g--4362698/",
      "https://5ka.ru/product/syr-vkus-polza-burrata-myagkiy-50-bzmzh-380g--4362696/",
      "https://5ka.ru/product/syr-pretto-maskarpone-80-bzmzh-250g--3684327/"
    ],
    "Сыр творожный и сливочный": [
      "https://5ka.ru/product/syr-vkus-polza-rikotta-45-bzmzh-180g--4360295/",
      "https://5ka.ru/product/syr-almette-s-belyми-gribami-tvorozhnyy-60-bzmzh-1--3275681/",
      "https://5ka.ru/product/syr-bondzhorno-rikotta-s-vanilyu-myagkiy-30-bzmzh--4325218/",
      "https://5ka.ru/product/syr-hochland-slivochnyy-tvorozhnyy-60-bzmzh-220g--3467389/",
      "https://5ka.ru/product/syr-savushkin-vozdushnyy-slivochnyy-tvorozhnyy-60--4087187/"
    ],
    "Сыр плавленый": [
      "https://5ka.ru/product/syr-liebendorf-chizburger-plavlenyy-45-bzmzh-130g--4293292/",
      "https://5ka.ru/product/syr-plavlenyy-kopchenyy-gorod-syra-gurmanskiy-nare--4316250/",
      "https://5ka.ru/product/syr-plavlenyy-viola-s-lisichkami-50-bzmzh-200g--3908604/",
      "https://5ka.ru/product/syr-plavlenyy-hochland-chizburger-lomtiki-45-bzmzh--21004/",
      "https://5ka.ru/product/syr-plavlenyy-karat-druzhba-45-bzmzh-90g--3658574/"
    ],
    "Яйцо": [
      "https://5ka.ru/product/yaytso-kurinoe-okskoe-stolovoe-s1-10sht--3062836/",
      "https://5ka.ru/product/yaytso-kurinoe-okskoe-stolovoe-so-10sht--3062835/",
      "https://5ka.ru/product/yaytso-kurinoe-selo-zelenое-derevenskoe-s1-10sht--3446505/",
      "https://5ka.ru/product/yaytso-kurinoe-roskar-ekstra-so-10sht--44323/",
      "https://5ka.ru/product/yaytso-kurinoe-leto-s1-20sht--3341462/"
    ],
    "Масло сливочное": [
      "https://5ka.ru/product/maslo-sladkoslivoчное-ekomilk-traditsionnoe-82-5--4113532/",
      "https://5ka.ru/product/maslo-sladkoslivoчное-красnая-цена-krestyanskoe--3403476/",
      "https://5ka.ru/product/maslo-sladkoslivoчное-syrovarov-i-maslov-traditsi--3696828/",
      "https://5ka.ru/product/maslo-sladkoslivochnoe-brest-litovsk-82-5-bzmzh-18--3413519/",
      "https://5ka.ru/product/maslo-slivochnoe-stantsiya-molochnaya-traditsionno--3948153/"
    ],
    "Майонез": [
      "https://5ka.ru/product/mayonez-ya-lyublyu-gotovit-klassicheskiy-provansal--4199312/",
      "https://5ka.ru/product/mayonez-mr-ricco-na-perepelinom-yaytse-67-400ml--3425669/",
      "https://5ka.ru/product/mayonez-sloboda-provansal-67-800ml--3193489/",
      "https://5ka.ru/product/mayonez-sloboda-olivkovyy-67-400ml--2108609/",
      "https://5ka.ru/product/mayonez-ryaba-provansal-67-630g--4233420/"
    ],
    "Йогурт": [
      "https://5ka.ru/product/yogurt-frugurt-persik-marakuyya-2-240g--4270700/",
      "https://5ka.ru/product/yogurt-frugurt-vishnya-2-240g--4270699/",
      "https://5ka.ru/product/yogurt-chudo-klubника-zemlyanika-2-290g--4257355/",
      "https://5ka.ru/product/yogurt-chudo-persik-marakuyya-2-290g--4257353/",
      "https://5ka.ru/product/yogurt-danissimo-fantaziya-s-khrustyashchimi-shoko--3277287/"
    ]
  },
  "Хлеб и выпечка": {
    "Хлеб": [
      "https://5ka.ru/product/baton-selyanochka-nareznoy-narezka-400g--3219528/",
      "https://5ka.ru/product/baton-khlebnyy-dom-zvezdnyy-narezka-350g--3985404/",
      "https://5ka.ru/product/khleb-sandvichnyy-harry-s-american-sandwich-psheni--2061861/",
      "https://5ka.ru/product/khleb-kolomenskiy-danilovskiy-rzhano-pshenichnyy-n--4276930/",
      "https://5ka.ru/product/baton-cheremushki-nareznoy-narezka-200g--3696989/"
    ],
    "Хлебцы": [
      "https://5ka.ru/product/khlebtsy-khlebtsy-molodtsy-fitnes-liniya-tselnozer--2059458/",
      "https://5ka.ru/product/khlebtsy-khlebtsy-molodtsy-layt-rzhanye/",
    ]
  },
  "Мясо, птицы, колбасы": {
    "Мясо": [
      "https://5ka.ru/product/okorok-svinoy-beskostnyy-okhlazhdennyy--4230669/",
      "https://5ka.ru/product/shnitsel-svinoy-restoriya-okhlazhdennyy-400g--3619732/",
      "https://5ka.ru/product/gulyash-restoriya-svinoy-okhlazhdennyy-400g--4057490/",
      "https://5ka.ru/product/kupaty-atyashevo-svinye-gril-okhlazhdennye-400g--4052710/",
      "https://5ka.ru/product/sheyka-svinaya-restoriya-okhlazhdennaya-400g--3619731/"
    ],
    "Птица": [
      "https://5ka.ru/product/bedro-kurinoe-s-chastyu-spinki-okhlazhdennoe--3191296/",
      "https://5ka.ru/product/golen-kurinaya-okhlazhdennaya--3191297/",
      "https://5ka.ru/product/file-grudki-tsyplyonka-petelinka-okhlazhdyonnoe--2173555/",
      "https://5ka.ru/product/steyk-indilayt-iz-grudki-indeyki-okhlazhdennyy-525--3662143/",
      "https://5ka.ru/product/golen-tsyplyat-petelinka-okhlazhdennaya--2073281/"
    ],
    "Котлеты, фарш": [
      "https://5ka.ru/product/farsh-miratorg-svino-govyazhiy-domashniy-400g--3673806/",
      "https://5ka.ru/product/farsh-samson-domashniy-okhlazhdennyy-400g--3205754/",
      "https://5ka.ru/product/farsh-govyazhiy-restoriya-400g--3398465/",
      "https://5ka.ru/product/farsh-petelinka-premium-iz-file-grudki-okhlazhdenn--4243884/",
      "https://5ka.ru/product/farsh-petelinka-premium-iz-file-grudki-okhlazhdenn--4243884/"
    ],
    "Колбаса, сосиски": [
      "https://5ka.ru/product/kolbasa-vyazanka-molokusha-varenaya-450g--4277253/",
      "https://5ka.ru/product/sosiski-vyazanka-slivushki-330g--4081069/",
      "https://5ka.ru/product/vetchina-indilayt-kampana-iz-indeyki-varyonaya-120--4154477/",
      "https://5ka.ru/product/bekon-myasnaya-ferma-syrokopchenyy-150g--4309424/",
      "https://5ka.ru/product/kolbasa-ostankino-presizhn-syrokopchenaya-250g--3440967/"
    ],
    "Паштеты, закуски": [
      "https://5ka.ru/product/vetchina-indilayt-kampana-iz-indeyki-varyonaya-120--4154477/",
      "https://5ka.ru/product/bekon-myasnaya-ferma-syrokopchenyy-150g--4309424/",
      "https://5ka.ru/product/pashtet-khame-s-gusinoy-pechenyu-68g--4383551/",
      "https://5ka.ru/product/pashtet-khame-s-indeykoy-68g--4383552/",
      "https://5ka.ru/product/kholodets-myasnaya-ferma-iz-svininy-i-govyadiny-40--4054599/"
    ]
  },
  "Рыба и морепродукты": {
    "Рыба": [
      "https://5ka.ru/product/mintay-borealis-file-blochnoe-bez-kozhi-bez-kostey--4334193/",
      "https://5ka.ru/product/skumbriya-fish-house-kholodnogo-kopcheniya-300g--3444350/",
      "https://5ka.ru/product/solomka-rybnaya-flotskaya-so-vkusom-steyka-soleno--3184339/",
      "https://5ka.ru/product/moyva-fish-house-kholodnogo-kopcheniya-nerazdelann--4228794/",
      "https://5ka.ru/product/sardina-dobroflot-ivasi-tikhookeanskaya-naturalnay--3613299/"
    ],
    "Морепродукты": [
      "https://5ka.ru/product/krabovye-palochki-vici-imitatsiya-okhlazhdennye-22--3447879/",
      "https://5ka.ru/product/krabovoe-myaso-russkoe-more-imitatsiya-okhlazhdenn--3445265/",
      "https://5ka.ru/product/krabovye-palochki-fish-house-snezhnyy-krab-imitats--3297408/",
      "https://5ka.ru/product/krevetki-krasnaya-tsena-korolevskie-vareno-morozhe--4244783/",
      "https://5ka.ru/product/krevetki-fish-house-korolevskie-500g--3636987/",
      "https://5ka.ru/product/kalmar-fish-house-tushka-neochishchennaya-zamorozh--4279470/"
    ],
    "Икра, закуски": [
      "https://5ka.ru/product/ikra-moyvy-santa-bremor-s-kopchenym-lososem-180g--3976387/",
      "https://5ka.ru/product/myaso-krabovoe-baltiyskiy-bereg-snezhnyy-krab-v-kl--4140827/",
      "https://5ka.ru/product/salat-vitaminnyy-iz-morskoy-kapusty-fish-house-430--3950268/",
      "https://5ka.ru/product/salat-dalnevostochnyy-iz-morskoy-kapusty-fish-hous--3398711/",
      "https://5ka.ru/product/salat-chuka-fish-house-180g--4104710/",
      "https://5ka.ru/product/ikra-imitirovannaya-fish-house-krasnaya-so-vkusom--4177565/",
      "https://5ka.ru/product/ikra-treski-atlanticheskoy-fish-house-sterilizovan--4067246/",
      "https://5ka.ru/product/salat-chuka-v-orekhovom-souse-fish-house-200g--4104709/",
      "https://5ka.ru/product/pasta-baltiyskiy-bereg-creme-le-mare-slivochnaya-i--3655792/",
      "https://5ka.ru/product/ikra-baltiyskiy-bereg-krasnaya-lososevaya-imitirov--4072352/",
      "https://5ka.ru/product/izdelie-ikornoe-rybnoe-sokrovishcha-okeana-ikra-mi--4255613/",
      "https://5ka.ru/product/tartaletki-kit-dlya-salata-15sht--2160789/",
      "https://5ka.ru/product/maslo-santa-bremor-buterbrodnoe-lososevoe-100g--4118408/"
    ]
  },
  "Сладости": {
    "Шоколад, конфеты": [
      "https://5ka.ru/product/shokolad-goodmix-molochnyy-s-khrustyashchey-vafley--4357720/",
      "https://5ka.ru/product/konfety-rot-front-batonchiki-250g--2057839/",
      "https://5ka.ru/product/konfety-vafelnye-slavyanka-obyknovennoe-chudo-sliv--3444677/",
      "https://5ka.ru/product/konfety-rot-front-ptiche-moloko-nastoyashchee-225g--3291332/",
      "https://5ka.ru/product/konfeta-nuts-duo-tselnyy-funduk-66g--90937/"
    ],
    "Торты и пирожные": [
      "https://5ka.ru/product/tort-sharliz-medovik-350g--4181046/",
      "https://5ka.ru/product/tort-vafelnyy-sharliz-orekhovyy-230g--3637611/",
      "https://5ka.ru/product/pirozhnoe-milka-s-shokoladnoy-nachinkoy-i-kusochka--4346485/",
      "https://5ka.ru/product/tort-vafelnyy-shokoladnitsa-s-fundukom-230g--4243232/",
      "https://5ka.ru/product/tort-vafelnyy-shokoladnitsa-s-arakhisom-400g--4243234/"
    ],
    "Варенье, мед и паста": [
      "https://5ka.ru/product/dzhem-makheev-klubnichnyy-300g--3369992/",
      "https://5ka.ru/product/varene-varenka-klubnichnoe-380g--3383508/",
      "https://5ka.ru/product/med-medovyy-kray-raznotrave-tsvetochnyy-naturalnyy--3426326/",
      "https://5ka.ru/product/pasta-shokoladno-orekhovaya-cuisine-royale-330g--3432542/",
      "https://5ka.ru/product/topping-makheev-myagkaya-karamel-300g--4038129/",
      "https://5ka.ru/product/moloko-sgushchennoe-rogachev-s-sakharom-8-5-bzmzh--3376242/",
      "https://5ka.ru/product/dzhem-varenka-klubnichnyy-nesterilizovannyy-300g--4289672/",
      "https://5ka.ru/product/pasta-shokoladno-molochnaya-sharliz-350g--3283259/",
      "https://5ka.ru/product/med-medovyy-kray-lipovyy-250g--3426330/",
      "https://5ka.ru/product/pasta-lozhka-sily-arakhisovaya-kremovaya-200g--4335443/"
    ],
    "Орехи": [
      "https://5ka.ru/product/arakhis-mixbar-zharenyy-solenyy-150g--3453211/",
      "https://5ka.ru/product/fistashki-mixbar-zharenye-solenye-100g--3977825/",
      "https://5ka.ru/product/arakhis-zharenyy-so-vkusom-smetany-s-zelenyu--4375474/",
      "https://5ka.ru/product/semena-dzhinn-podsolnechnika-zharenye-solenye-100g--4066289/",
      "https://5ka.ru/product/semechki-podsolnukha-ot-martina-polosatye-s-solyu--3661124/"
    ]
  },
  "Бакалея": {
    "Макароны": [
      "https://5ka.ru/product/vermishel-domshim-funchoza-200g--3980622/",
      "https://5ka.ru/product/makarony-barilla-dzhirandole-n-34-450g--4037666/",
      "https://5ka.ru/product/makarony-shebekinskie-spirali-366-450g--82766/",
      "https://5ka.ru/product/lapsha-domshim-soba-grechnevaya-250g--4336096/",
      "https://5ka.ru/product/makarony-pasteroni-grandine-ptitim-122-400g--4300500/"
    ],
    "Гречка": [
      "https://5ka.ru/product/grechka-selyanochka-yadritsa-bystrorazvarivayushch--3934932/",
      "https://5ka.ru/product/krupa-uvelka-grechnevaya-500g--4361230/",
      "https://5ka.ru/product/grechka-mistral-900g--53673/",
      "https://5ka.ru/product/grechka-mistral-fermerskaya-900g--3694322/",
      "https://5ka.ru/product/grechka-mistral-yadritsa-5kh80g--3674200/"
    ],
    "Рис": [
      "https://5ka.ru/product/ris-selyanochka-kruglozyornyy-shlifovannyy-900g--3282573/",
      "https://5ka.ru/product/ris-selyanochka-dlinnozernyy-pervyy-sort-5kh80g--4266515/",
      "https://5ka.ru/product/ris-global-village-shlifovannyy-450g--4089969/",
      "https://5ka.ru/product/ris-selyanochka-kruglozernyy-5x80g--3934933/",
      "https://5ka.ru/product/ris-uvelka-kruglozernyy-shlifovannyy-500g--4361226/"
    ],
    "Бобовые": [
      "https://5ka.ru/product/chechevitsa-global-village-krasnaya-450g--4002383/",
      "https://5ka.ru/product/fasol-global-village-belaya-450g--4169027/",
      "https://5ka.ru/product/gorokh-skayfud-kolotyy-shlifovannyy-900g--3232765/",
      "https://5ka.ru/product/gorokh-mistral-zheltyy-kolotyy-900g--3469543/",
      "https://5ka.ru/product/fasol-prodovolstvennaya-450g--4336524/"
    ],
    "Пшено": [
      "https://5ka.ru/product/psheno-selyanochka-shlifovannoe-800g--4169052/",
      "https://5ka.ru/product/krupa-psheno-global-village-shlifovannoe-5kh80g--4168910/"
    ],
    "Манка": [
      "https://5ka.ru/product/manka-selyanochka-800g--4002375/",
      "https://5ka.ru/product/manka-900g--2085836/",
      "https://5ka.ru/product/manka-shebekinskaya-iz-tverdoy-pshenitsy-500g--3637985/"
    ],
    "Прочие крупы": [
      "https://5ka.ru/product/kuskus-global-village-450g--3999883/",
      "https://5ka.ru/product/krupa-global-village-perlovaya-v-paketikakh-dlya-v--4168907/",
      "https://5ka.ru/product/bulgur-global-village-450g--4003803/",
      "https://5ka.ru/product/krupa-pshenichnaya-800g--3601120/",
      "https://5ka.ru/product/krupa-uvelka-druzhba-smes-risa-kruglozernogo-i-psh--3424356/",
      "https://5ka.ru/product/krupa-global-village-bulgur-pshenichnaya-5kh80g--4157666/",
      "https://5ka.ru/product/smes-global-village-sup-po-italyanski-naturalnaya--4256377/",
      "https://5ka.ru/product/polenta-kukuruznaya-bravolli-300g--3694899/",
      "https://5ka.ru/product/bulgur-gotovo-s-ovoshchami-250g--3438131/",
      "https://5ka.ru/product/krupa-step-assorti-v-paketikakh-risovaya-grechneva--4384526/",
      "https://5ka.ru/product/sup-yelli-iz-kinoa-s-krasnym-risom-i-chechevitsey--4389572/"
    ],
    "Каши": [
      "https://5ka.ru/product/khlopya-ovsyanye-selyanochka-3-bystrogo-prigotovle--3239384/",
      "https://5ka.ru/product/podushechki-lyubyatovo-s-shokoladnoy-nachinkoy-220--4187950/",
      "https://5ka.ru/product/khlopya-ovsyanye-selyanochka-gerkules-500g--3239385/",
      "https://5ka.ru/product/kasha-ovsyanaya-mollis-assorti-bez-varki-6kh40g--4125654/",
      "https://5ka.ru/product/shariki-lyubyatovo-shokoladnye-500g--3659063/",
      "https://5ka.ru/product/kasha-mollis-ovsyanaya-s-molokom-i-so-vkusom-klubn--4166249/",
      "https://5ka.ru/product/khlopya-selyanochka-5-zlakov-rzhanye-ovsyanye-yach--4089971/",
      "https://5ka.ru/product/kasha-mollis-ovsyanая-с-молоком-и-so-вкусом-черн--4165159/"
    ],
    "Сахар соль специи": [
      "https://5ka.ru/product/sakhar-sovetskiy-ekstra-1kg--3650732/",
      "https://5ka.ru/product/bulon-maggi-domashniy-s-kuritsey-v-poroshke-75g--4353864/",
      "https://5ka.ru/product/bulon-maggi-zolotoy-s-kuritsey-v-kubikakh-72g--3921043/",
      "https://5ka.ru/product/sol-adygeyskaya-abadzekhskaya-450g--3686929/",
      "https://5ka.ru/product/sol-restoriya-gimalayskaya-rozovая-мелкая-500g--4155956/",
      "https://5ka.ru/product/priprava-krasnaya-tsena-dlya-kuritsy-15-g--3629850/",
      "https://5ka.ru/product/perets-chernyy-krasnaya-tsena-molotyy-20-g--3374968/",
      "https://5ka.ru/product/priprava-dlya-kartofelya-restoriya-15g--4352609/",
      "https://5ka.ru/product/list-lavrovyy-krasnaya-tsena-10g--3346654/",
      "https://5ka.ru/product/paprika-kotanyi-krasnaya-sладкая-молотая-25g--3444694/"
    ],
    "Масло уксус": [
      "https://5ka.ru/product/maslo-zolotая-семечка-podsolнечное-рафинированnое--2046261/",
      "https://5ka.ru/product/maslo-selyanochka-podsolneчноe-nerafинированное-6--4325082/",
      "https://5ka.ru/product/maslo-lnyanoe-selyanochka-nerafинированное-250ml--4326573/",
      "https://5ka.ru/product/uksus-krasnaya-tsena-stolovyy-9-1l--3207056/",
      "https://5ka.ru/product/maslo-olивковое-filippo-berio-extra-virgin-0-5l--2153521/"
    ],
    "Майонез соусы": [
      "https://5ka.ru/product/ketchup-heinz-tomatnyy-320g--4157702/",
      "https://5ka.ru/product/sous-astoria-pitstsa-sous-200ml--4236360/",
      "https://5ka.ru/product/mayonez-mr-ricco-na-perepelinom-yaytse-67-400ml--3425669/",
      "https://5ka.ru/product/mayonez-sloboda-provansal-67-800ml--3193489/",
      "https://5ka.ru/product/ketchup-heinz-tomatnyy-800g--4274973/",
      "https://5ka.ru/product/ketchup-makheev-tomatnyy-300g--4044938/",
      "https://5ka.ru/product/sous-astoria-burger-sous-30-200g--4055336/",
      "https://5ka.ru/product/tomatnaya-pasta-global-village-270g--3655714/",
      "https://5ka.ru/product/gorchitsa-stolichnaya-russkaya-100g--2153858/",
      "https://5ka.ru/product/sous-restoriya-syrnyy-233g--4089001/",
      "https://5ka.ru/product/sous-astoria-syrnyy-na-osnove-rastitelnykh-masel-2--4288385/",
      "https://5ka.ru/product/cous-mivimex-kavkazskiy-zhguchiy-chili-200g--4340906/",
      "https://5ka.ru/product/gorchitsa-global-village-frantsuzskaya-270g--3621047/",
      "https://5ka.ru/product/pasta-global-village-selection-tomatnая-205g--4184018/"
    ],
    "Горошек кукуруза": [
      "https://5ka.ru/product/goroshek-global-village-selection-zelenyy-400g--4078780/",
      "https://5ka.ru/product/kukuruza-global-village-selection-sladkaya-340g--4079047/",
      "https://5ka.ru/product/goroshek-globus-zelenyy-400g--41891/",
      "https://5ka.ru/product/kukuruza-global-village-sakharnaya-340g--3234987/",
      "https://5ka.ru/product/goroshek-global-village-zelenyy-iz-mозgovykh-sorto--3307409/"
    ],
    "Огурцы помидоры консерв.": [
      "https://5ka.ru/product/ogurtsy-solenye-global-village-680g--3424501/",
      "https://5ka.ru/product/ovoshchi-global-village-assorti-marinovannye-680g--4366927/",
      "https://5ka.ru/product/tomaty-global-village-ochishchennye-680g--4119040/",
      "https://5ka.ru/product/pyure-green-ray-passata-tomatnoe-350g--4303580/",
      "https://5ka.ru/product/ogurtsy-global-village-kornishony-marinovannye-720--3231209/"
    ],
    "Фасоль": [
      "https://5ka.ru/product/fasol-krasnaya-global-village-400g--4150512/",
      "https://5ka.ru/product/fasol-global-village-krasnaya-v-sobstvennom-soku-4--3235374/",
      "https://5ka.ru/product/fasol-krasnaya-tsena-krasnaya-в-sobstvennom-soku-3--3415786/",
      "https://5ka.ru/product/fasol-global-village-belaya-v-tomatnom-souse-400g--3235380/",
      "https://5ka.ru/product/fasol-krasnaya-global-village-v-tomatnom-souse-425--4090904/"
    ],
    "Оливки маслины": [
      "https://5ka.ru/product/masliny-global-village-bez-kostochki-314ml--4352608/",
      "https://5ka.ru/product/olivki-global-village-s-krevetkoy-300g--3435145/",
      "https://5ka.ru/product/masliny-krasnaya-tsena-bez-kostochki-300g--3359793/",
      "https://5ka.ru/product/olivki-global-village-selection-bez-kostochki-170g--4125699/",
      "https://5ka.ru/product/masliny-global-village-selection-bez-kostochki-160--4125697/"
    ]
  },
"Бакалея": {
  "Фунчоза": [
    "https://5ka.ru/product/vermishel-domshim-funchoza-200g--3980622/"
  ],
  "Макароны": [
    "https://5ka.ru/product/makarony-barilla-dzhirandole-n-34-450g--4037666/",
    "https://5ka.ru/product/makarony-shebekinskie-spirali-366-450g--82766/"
  ],
  "Лапша гречневая": [
    "https://5ka.ru/product/lapsha-domshim-soba-grechnevaya-250g--4336096/"
  ],
  "Птитим": [
    "https://5ka.ru/product/makarony-pasteroni-grandine-ptitim-122-400g--4300500/"
  ],
  "Гречка": [
    "https://5ka.ru/product/grechka-selyanochka-yadritsa-bystrorazvarivayushch--3934932/",
    "https://5ka.ru/product/krupa-uvelka-grechnevaya-500g--4361230/"
  ],
  "Рис": [
    "https://5ka.ru/product/ris-selyanochka-kruglozyornyy-shlifovannyy-900g--3282573/",
    "https://5ka.ru/product/ris-uvelka-kruglozernyy-shlifovannyy-500g--4361226/"
  ],
  "Чечевица": [
    "https://5ka.ru/product/chechevitsa-global-village-krasnaya-450g--4002383/"
  ],
  "Фасоль белая": [
    "https://5ka.ru/product/fasol-global-village-belaya-450g--4169027/"
  ],
  "Фасоль красная": [
    "https://5ka.ru/product/fasol-krasnaya-global-village-400g--4150512/",
    "https://5ka.ru/product/fasol-global-village-krasnaya-v-sobstvennom-soku-4--3235374/"
  ],
  "Горох": [
    "https://5ka.ru/product/gorokh-skayfud-kolotyy-shlifovannyy-900g--3232765/",
    "https://5ka.ru/product/gorokh-mistral-zheltyy-kolotyy-900g--3469543/"
  ],
  "Пшено": [
    "https://5ka.ru/product/psheno-selyanochka-shlifovannoe-800g--4169052/"
  ],
  "Манка": [
    "https://5ka.ru/product/manka-selyanochka-800g--4002375/",
    "https://5ka.ru/product/manka-shebekinskaya-iz-tverdoy-pshenitsy-500g--3637985/"
  ],
  "Кускус": [
    "https://5ka.ru/product/kuskus-global-village-450g--3999883/"
  ],
  "Перловка": [
    "https://5ka.ru/product/krupa-global-village-perlovaya-v-paketikakh-dlya-v--4168907/"
  ],
  "Булгур": [
    "https://5ka.ru/product/bulgur-global-village-450g--4003803/",
    "https://5ka.ru/product/bulgur-gotovo-s-ovoshchami-250g--3438131/"
  ],
  "Крупа пшеничная": [
    "https://5ka.ru/product/krupa-pshenichnaya-800g--3601120/"
  ],
  "Крупа 'Дружба'": [
    "https://5ka.ru/product/krupa-uvelka-druzhba-smes-risa-kruglozernogo-i-psh--3424356/"
  ],
  "Полента": [
    "https://5ka.ru/product/polenta-kukuruznaya-bravolli-300g--3694899/"
  ],
  "Крупа ассорти": [
    "https://5ka.ru/product/krupa-step-assorti-v-paketikakh-risovaya-grechneva--4384526/"
  ],
  "Каша овсяная": [
    "https://5ka.ru/product/kasha-ovsyanaya-mollis-assorti-bez-varki-6kh40g--4125654/",
    "https://5ka.ru/product/kasha-mollis-ovsyanaya-s-molokom-i-so-vkusom-klubn--4166249/"
  ],
  "Овсяные хлопья": [
    "https://5ka.ru/product/khlopya-ovsyanye-selyanochka-3-bystrogo-prigotovle--3239384/",
    "https://5ka.ru/product/khlopya-ovsyanye-selyanochka-gerkules-500g--3239385/"
  ],
  "Каша 5 злаков": [
    "https://5ka.ru/product/khlopya-selyanochka-5-zlakov-rzhanye-ovsyanye-yach--4089971/"
  ],
  "Завтраки шоколадные": [
    "https://5ka.ru/product/podushechki-lyubyatovo-s-shokoladnoy-nachinkoy-220--4187950/",
    "https://5ka.ru/product/shariki-lyubyatovo-shokoladnye-500g--3659063/"
  ],
  "Сахар": [
    "https://5ka.ru/product/sakhar-sovetskiy-ekstra-1kg--3650732/"
  ],
  "Соль": [
    "https://5ka.ru/product/sol-adygeyskaya-abadzekhskaya-450g--3686929/",
    "https://5ka.ru/product/sol-restoriya-gimalayskaya-rozovая-мелкая-500g--4155956/"
  ],
  "Приправы": [
    "https://5ka.ru/product/priprava-krasnaya-tsena-dlya-kuritsy-15-g--3629850/",
    "https://5ka.ru/product/priprava-dlya-kartofelya-restoriya-15g--4352609/"
  ],
  "Черный перец": [
    "https://5ka.ru/product/perets-chernyy-krasnaya-tsena-molotyy-20-g--3374968/"
  ],
  "Лавровый лист": [
    "https://5ka.ru/product/list-lavrovyy-krasnaya-tsena-10g--3346654/"
  ],
  "Паприка": [
    "https://5ka.ru/product/paprika-kotanyi-krasnaya-sладкая-молотая-25g--3444694/"
  ],
  "Масло подсолнечное": [
    "https://5ka.ru/product/maslo-zolotая-семечка-podsolнечное-рафинированnое--2046261/",
    "https://5ka.ru/product/maslo-selyanochka-podsolneчноe-nerafинированное-6--4325082/"
  ],
  "Масло льняное": [
    "https://5ka.ru/product/maslo-lnyanoe-selyanochka-nerafинированное-250ml--4326573/"
  ],
  "Масло оливковое": [
    "https://5ka.ru/product/maslo-olивковое-filippo-berio-extra-virgin-0-5l--2153521/"
  ],
  "Уксус": [
    "https://5ka.ru/product/uksus-krasnaya-tsena-stolovyy-9-1l--3207056/"
  ],
  "Кетчуп": [
    "https://5ka.ru/product/ketchup-heinz-tomatnyy-320g--4157702/",
    "https://5ka.ru/product/ketchup-heinz-tomatnyy-800g--4274973/"
  ],
  "Майонез": [
    "https://5ka.ru/product/mayonez-mr-ricco-na-perepelinom-yaytse-67-400ml--3425669/",
    "https://5ka.ru/product/mayonez-sloboda-provansal-67-800ml--3193489/"
  ],
  "Соусы": [
    "https://5ka.ru/product/sous-astoria-pitstsa-sous-200ml--4236360/",
    "https://5ka.ru/product/sous-astoria-burger-sous-30-200g--4055336/",
    "https://5ka.ru/product/sous-restoriya-syrnyy-233g--4089001/",
    "https://5ka.ru/product/sous-astoria-syrnyy-na-osnove-rastitelnykh-masel-2--4288385/"
  ],
  "Горчица": [
    "https://5ka.ru/product/gorchitsa-stolichnaya-russkaya-100g--2153858/",
    "https://5ka.ru/product/gorchitsa-global-village-frantsuzskaya-270g--3621047/"
  ],
  "Томатная паста": [
    "https://5ka.ru/product/tomatnaya-pasta-global-village-270g--3655714/",
    "https://5ka.ru/product/pasta-global-village-selection-tomatnая-205g--4184018/"
  ],
  "Горошек зеленый": [
    "https://5ka.ru/product/goroshek-global-village-selection-zelenyy-400g--4078780/",
    "https://5ka.ru/product/goroshek-globus-zelenyy-400g--41891/"
  ],
  "Кукуруза": [
    "https://5ka.ru/product/kukuruza-global-village-selection-sladkaya-340g--4079047/",
    "https://5ka.ru/product/kukuruza-global-village-sakharnaya-340g--3234987/"
  ],
  "Огурцы маринованные": [
    "https://5ka.ru/product/ogurtsy-solenye-global-village-680g--3424501/",
    "https://5ka.ru/product/ogurtsy-global-village-kornishony-marinovannye-720--3231209/"
  ],
  "Томаты очищенные": [
    "https://5ka.ru/product/tomaty-global-village-ochishchennye-680g--4119040/"
  ],
  "Пюре томатное": [
    "https://5ka.ru/product/pyure-green-ray-passata-tomatnoe-350g--4303580/"
  ],
  "Ассорти овощное": [
    "https://5ka.ru/product/ovoshchi-global-village-assorti-marinovannye-680g--4366927/"
  ],
  "Оливки": [
    "https://5ka.ru/product/olivki-global-village-s-krevetkoy-300g--3435145/",
    "https://5ka.ru/product/olivki-global-village-selection-bez-kostochki-170g--4125699/"
  ],
  "Маслины": [
    "https://5ka.ru/product/masliny-global-village-bez-kostochki-314ml--4352608/",
    "https://5ka.ru/product/masliny-krasnaya-tsena-bez-kostochki-300g--3359793/"
  ]
},
    "Овощи, фрукты, орехи": {
      "Огурцы": [
        "https://5ka.ru/product/ogurtsy-korotkoplodnye-450g--2250692/",
        "https://5ka.ru/product/ogurtsy-global-village-kornishony-solenye-500g--3688024/"
      ],
      "Картофель": [
        "https://5ka.ru/product/kartofel-ranniy-egipet--127/"
      ],
      "Красный перец": [
        "https://5ka.ru/product/perets-krasnyy-sladkiy--43347/",
        "https://5ka.ru/product/perets-tayskiy-zhguchiy-30g--4322343/",
        "https://5ka.ru/product/perets-gurme-ostryй-sоlёnnyй-400g--3914343/"
      ],
      "Сладкий перец": [
        "https://5ka.ru/product/perets-krasnyy-sladkiy--43347/",
        "https://5ka.ru/product/perets-tayskiy-zhguchiy-30g--4322343/",
        "https://5ka.ru/product/perets-gurme-ostryй-sоlёnnyй-400g--3914343/"
      ],
      "Томаты": [
        "https://5ka.ru/product/tomaty-flamenko-slivovidnye-krasnye-450g--4217380/",
        "https://5ka.ru/product/tomaty-medovye-cherri-krasnye-kruglye-200g--3676649/",
        "https://5ka.ru/product/tomaty-kokteylnye-350g--3961982/",
        "https://5ka.ru/product/tomaty-cherri-global-village-selection-chyornye-25--4374015/"
      ],
      "Морковь": [
        "https://5ka.ru/product/morkov-mytaya-upаковка-1kg--14374/"
      ],
      "Чеснок": [
        "https://5ka.ru/product/chesnok-svezhiy-100g--3044397/"
      ],
      "Редис": [
        "https://5ka.ru/product/redis-krasnyy-500g--77001549/",
        "https://5ka.ru/product/redis-krasnyy-125g--3267174/"
      ],
      "Свекла": [
        "https://5ka.ru/product/svekla-varyonaya-tselaya-ochishchennaya-500g--49505/",
        "https://5ka.ru/product/svekla-mytая-fasovка-1kg--3063697/"
      ],
      "Руккола": [
        "https://5ka.ru/product/salat-rukkola-75g--3657675/"
      ],
      "Салат": [
        "https://5ka.ru/product/salat-frillis-1sht--2177106/",
        "https://5ka.ru/product/smes-belaya-dacha-toskana-salatnaya-120g--3600689/"
      ],
      "Шампиньоны": [
        "https://5ka.ru/product/shampinony-global-village-250g--3357066/"
      ],
      "Авокадо": [
        "https://5ka.ru/product/avokado-global-village-khass-2sht--3148279/"
      ],
      "Лук": [
        "https://5ka.ru/product/luk-krasnyy--18387/",
        "https://5ka.ru/product/luk-zelenyy-50g--86310/"
      ],
      "Капуста": [
        "https://5ka.ru/product/kapusta-kitayskaya--48687/",
        "https://5ka.ru/product/kapusta-brokkoli--48655/",
        "https://5ka.ru/product/kapusta-global-village-kvashenая-с-мorkovyu-и-kly--4346969/"
      ],
      "Сельдерей": [
        "https://5ka.ru/product/selderey-stebel-1sht--3305320/"
      ],
      "Кабачки": [
        "https://5ka.ru/product/kabachki--3965/"
      ],
      "Кинза": [
        "https://5ka.ru/product/kinza-global-village-30g--48680/"
      ],
      "Баклажан": [
        "https://5ka.ru/product/baklazhan--45656/"
      ],
      "Зелень": [
        "https://5ka.ru/product/zelen-global-village-assorti-luk-ukrop-i-petrushka--3043871/",
        "https://5ka.ru/product/zelen-global-village-ukrop-i-luk-50g--4265957/"
      ],
      "Овощное ассорти": [
        "https://5ka.ru/product/assorti-ovoshchnoe-gurme-solenое-perets-chesnok-ch--4025129/"
      ],
      "Адджика": [
        "https://5ka.ru/product/adzhika-po-domashnemu-220g--3681256/"
      ],
  
      // Фрукты и ягоды
      "Апельсины": [
        "https://5ka.ru/product/apelsiny--60526/",
        "https://5ka.ru/product/apelsiny-fasovannye--60619/"
      ],
      "Яблоки": [
        "https://5ka.ru/product/yabloki-golden--48188/"
      ],
      "Виноград": [
        "https://5ka.ru/product/vinograd-red-glob--4306733/",
        "https://5ka.ru/product/vinograd-belyy-500g--4165107/",
        "https://5ka.ru/product/vinograd-miks-500g--4165108/"
      ],
      "Лимон": [
        "https://5ka.ru/product/limon-fasovannyy-3sht--3470274/"
      ],
      "Ежевика": [
        "https://5ka.ru/product/ezhevika-1up--32458/"
      ],
      "Бананы": [
        "https://5ka.ru/product/banany-global-village--809/",
        "https://5ka.ru/product/banany-krasnaya-tsena-fasovannye--3021692/"
      ],
      "Киви": [
        "https://5ka.ru/product/kivi--78647/",
        "https://5ka.ru/product/kivi-speloe-250g--4042266/"
      ],
      "Груши": [
        "https://5ka.ru/product/grushi-konferentsiya--50911/"
      ],
      "Мандарины": [
        "https://5ka.ru/product/mandariny--47642/"
      ],
      "Персики": [
        "https://5ka.ru/product/persiki--49874/"
      ],
  
      // Орехи и сухофрукты
      "Грецкий орех": [
        "https://5ka.ru/product/orekh-gretskiy-v-skorlupe--4058481/",
        "https://5ka.ru/product/orekh-gretskiy-ochishchennyy--3902928/"
      ],
      "Фисташки": [
        "https://5ka.ru/product/fistashki-mixbar-zharenye-solenye-100g--3977825/"
      ],
      "Изюм": [
        "https://5ka.ru/product/izyum-svetlyy--72511/"
      ]
    
  }
}
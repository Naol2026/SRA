(() => {
  // "English": ["Amharic", "Afaan Oromoo"]
  const T = {
    // Header and footer
    "Home": ["መነሻ", "Fuula Jalqabaa"],
    "Discover": ["ፈልግ", "Barbaadi"],
    "Favorites": ["ተወዳጆች", "Filatamoo"],
    "Register": ["ይመዝገቡ", "Galmaa'i"],
    "Discover workers": ["ሠራተኞችን ያግኙ", "Hojjettoota barbaadi"],
    "Share feedback": ["አስተያየት ይስጡ", "Yaada kenni"],
    "Discover skilled workers and help shape a marketplace built around real community needs.": ["ባለሙያዎችን ያግኙ፤ በማህበረሰቡ እውነተኛ ፍላጎት ላይ የተመሠረተ ገበያ እንድንገነባ ያግዙ።", "Ogeessota barbaadaa; gabaa fedhii dhugaa hawaasaa irratti hundaa'e ijaaruuf gargaaraa."],

    // Home
    "Find skilled workers near you": ["በአቅራቢያዎ ያሉ ባለሙያዎችን ያግኙ", "Ogeessota naannoo keessan jiran argadhaa"],
    "Choose a worker and contact them directly.": ["ባለሙያ ይምረጡና በቀጥታ ያነጋግሩ።", "Ogeessa filadhaa kallattiin qunnamaa."],
    "What do you need done?": ["ምን ዓይነት ሥራ ይፈልጋሉ?", "Hojii akkamii barbaaddu?"],
    "Search": ["ፈልግ", "Barbaadi"],
    "Popular Services": ["ተፈላጊ አገልግሎቶች", "Tajaajila beekamoo"],
    "Find a worker by the type of work you need.": ["በሚፈልጉት የሥራ ዓይነት ባለሙያ ያግኙ።", "Gosa hojii barbaaddaniin ogeessa argadhaa."],
    "See all": ["ሁሉንም ይመልከቱ", "Hunda ilaali"],
    "Workers on SRA": ["በSRA ላይ ያሉ ሠራተኞች", "Hojjettoota SRA irra jiran"],
    "Explore worker profiles and contact them directly.": ["የሠራተኞችን መገለጫ ይመልከቱና በቀጥታ ያነጋግሩ።", "Piroofaayilii hojjettootaa ilaalaa, kallattiin qunnamaa."],
    "Discover local workers": ["የአካባቢ ሠራተኞችን ያግኙ", "Hojjettoota naannoo argadhaa"],
    "Contact workers directly": ["ሠራተኞችን በቀጥታ ያነጋግሩ", "Hojjettoota kallattiin qunnamaa"],
    "Help improve SRA": ["SRAን ለማሻሻል ያግዙ", "SRA fooyyessuuf gargaaraa"],
    "Help build SRA": ["SRAን ለመገንባት ያግዙ", "SRA ijaaruuf gargaaraa"],
    "Your needs should shape this marketplace.": ["ይህ ገበያ በእርስዎ ፍላጎት ሊቀረጽ ይገባል።", "Gabaan kun fedhii keessaniin qaramuu qaba."],
    "Tell us which services and features matter most to you.": ["ለእርስዎ ይበልጥ አስፈላጊ የሆኑትን አገልግሎቶች ይንገሩን።", "Tajaajila isin barbaachisu nutti himaa."],
    "Share your ideas →": ["ሀሳብዎን ያካፍሉ →", "Yaada keessan qoodaa →"],

    // Discover, favorites, profile
    "Find the right person for the job.": ["ለሥራው ትክክለኛውን ሰው ያግኙ።", "Hojiichaaf nama sirrii argadhaa."],
    "Search by worker name, occupation or working area.": ["በስም፣ በሙያ ወይም በሥራ አካባቢ ይፈልጉ።", "Maqaa, ogummaa yookiin naannoo hojiitiin barbaadaa."],
    "Name or occupation": ["ስም ወይም ሙያ", "Maqaa yookiin ogummaa"],
    "Occupation": ["ሙያ", "Ogummaa"],
    "All occupations": ["ሁሉም ሙያዎች", "Ogummaa hunda"],
    "Working area": ["የሥራ አካባቢ", "Naannoo hojii"],
    "Clear filters": ["ማጣሪያ አጽዳ", "Calaltuu haqi"],
    "Workers": ["ሠራተኞች", "Hojjettoota"],
    "Contact information is shown when you select “Show contact info”.": ["“አድራሻ አሳይ”ን ሲጫኑ የመገናኛ መረጃው ይታያል።", "“Teessoo agarsiisi” yeroo cuqaaftan odeeffannoon qunnamtii ni mul'ata."],
    "No workers match those filters yet.": ["ከፍለጋዎ ጋር የሚዛመድ ሠራተኛ አልተገኘም።", "Hojjetaan barbaacha keessaniin walsimu hin argamne."],
    "Try another search or suggest an occupation.": ["ሌላ ፍለጋ ይሞክሩ ወይም ሙያ ይጠቁሙ።", "Barbaacha biraa yaalaa yookiin ogummaa eeraa."],
    "Suggest an occupation": ["ሙያ ይጠቁሙ", "Ogummaa eeri"],
    "Your shortlist": ["የመረጧቸው", "Tarree keessan"],
    "Favorite workers": ["ተወዳጅ ሠራተኞች", "Hojjettoota filataman"],
    "Keep useful worker profiles together while you compare options.": ["ለማወዳደር የመረጧቸውን ሠራተኞች በአንድ ቦታ ያስቀምጡ።", "Wal bira qabuuf hojjettoota filattan bakka tokkotti kaa'aa."],
    "No favorites saved yet": ["ገና የተቀመጠ ተወዳጅ የለም", "Ammatti filatamaan kuufame hin jiru"],
    "Select the heart on a worker card to save it here.": ["እዚህ ለማስቀመጥ በካርዱ ላይ ያለውን ልብ ይጫኑ።", "Asitti kuusuuf mallattoo onnee kaardii irraa cuqaasaa."],
    "Active": ["ንቁ", "Hojii irra"],
    "Not active": ["ንቁ አይደለም", "Hojii irra hin jiru"],
    "SRA WORKER ID": ["የSRA ሠራተኛ መታወቂያ", "WARAQAA EENYUMMAA SRA"],
    "ID No": ["መ.ቁ", "Lakk. ID"],
    "Area": ["አካባቢ", "Naannoo"],
    "Experience": ["ልምድ", "Muuxannoo"],
    "Certificate": ["ሰርተፊኬት", "Ragaa"],
    "View Doc": ["ሰነድ ይመልከቱ", "Sanada ilaali"],
    "Not added": ["አልተጨመረም", "Hin dabalamne"],
    "Skilled Worker": ["ባለሙያ", "Ogeessa"],
    "Show contact info": ["አድራሻ አሳይ", "Teessoo agarsiisi"],
    "Hide contact info": ["አድራሻ ደብቅ", "Teessoo dhoksi"],
    "Contact information has not been added yet.": ["የመገናኛ መረጃ ገና አልተጨመረም።", "Odeeffannoon qunnamtii hin dabalamne."],
    "Call": ["ደውል", "Bilbili"],
    "← Back to workers": ["← ወደ ሠራተኞች ተመለስ", "← Gara hojjettootaatti deebi'i"],
    "Worker profile not found": ["የሠራተኛው መገለጫ አልተገኘም", "Piroofaayiliin hojjetaa hin argamne"],
    "Back to Discover": ["ወደ ፍለጋ ተመለስ", "Gara barbaachaatti deebi'i"],

    // Occupations
    "Electrician": ["ኤሌክትሪሺያን", "Ogeessa elektirikii"],
    "Veterinary Technician": ["የእንስሳት ሕክምና ባለሙያ", "Ogeessa fayyaa bineensotaa"],
    "Plumber": ["የቧንቧ ሠራተኛ", "Hojjetaa ujummoo"],
    "Carpenter": ["አናጺ", "Ogeessa mukaa"],
    "Painter": ["ቀለም ቀቢ", "Halluu dibaa"],
    "Mason / Construction Worker": ["ግንበኛ / የግንባታ ሠራተኛ", "Ijaaraa"],
    "Home Appliance Technician": ["የቤት ዕቃ ጥገና ባለሙያ", "Suphaa meeshaalee manaa"],
    "AC / Refrigeration Technician": ["የኤሲ / ፍሪጅ ባለሙያ", "Suphaa AC / firiijii"],
    "Welder / Metal Fabricator": ["ብየዳ / የብረት ሥራ", "Sibiila walitti simsituu"],
    "Tile Installer": ["ታይልስ ገጣሚ", "Taayilsii kan hirkisu"],
    "Satellite Dish / TV Installer": ["የዲሽ / ቲቪ ገጣሚ", "Suphaa dishii / TV"],
    "Cleaner": ["የጽዳት ሠራተኛ", "Qulqulleessaa"],
    "Mover / Loader": ["ዕቃ ጫኝ / አጓጓዥ", "Meeshaa fe'aa"],
    "Mechanic": ["መካኒክ", "Makaanika"],
    "CCTV / Security Installer": ["የደህንነት ካሜራ ገጣሚ", "Kaameraa nageenyaa kan hidhu"],
    "Roofer / Waterproofing Worker": ["ጣሪያ ሠራተኛ", "Hojjetaa baaxii"],

    // Forms
    "Worker directory": ["የሠራተኞች ማውጫ", "Tarree hojjettootaa"],
    "Register as a worker": ["እንደ ሠራተኛ ይመዝገቡ", "Akka hojjetaatti galmaa'i"],
    "Submit your details to be listed on SRA after review.": ["ከተገመገመ በኋላ SRA ላይ እንዲዘረዘሩ መረጃዎን ይላኩ።", "Erga ilaalamee booda SRA irratti akka tarreeffamtan odeeffannoo keessan ergaa."],
    "Full name": ["ሙሉ ስም", "Maqaa guutuu"],
    "Phone number": ["ስልክ ቁጥር", "Lakkoofsa bilbilaa"],
    "Email (private)": ["ኢሜይል (ሚስጥራዊ)", "Imeelii (dhoksaa)"],
    "Other occupations": ["ሌሎች ሙያዎች", "Ogummaa biroo"],
    "Separate with commas": ["በኮማ ይለዩ", "Koomaadhaan addaan baasi"],
    "Years of experience": ["የሥራ ልምድ (ዓመት)", "Muuxannoo (waggaa)"],
    "Photo": ["ፎቶ", "Suuraa"],
    "Certificate link": ["የሰርተፊኬት ሊንክ", "Liinkii ragaa"],
    "SRA may publish these details, except my email.": ["ከኢሜይሌ በስተቀር SRA ይህን መረጃ ሊያሳትም ይችላል።", "Imeelii koo malee SRA odeeffannoo kana maxxansuu ni danda'a."],
    "Demo mode: connect formEndpoint in js/config.js to submit centrally.": ["የሙከራ ሁነታ፦ ምዝገባ ገና አልተገናኘም።", "Haala yaalii: galmeen hin walqabsiifamne."],
    "Sending…": ["በመላክ ላይ…", "Ergaa jira…"],
    "Not sent: registration endpoint is not connected yet.": ["አልተላከም፦ ምዝገባ ገና አልተገናኘም።", "Hin ergamne: galmeen hin walqabsiifamne."],
    "Registered. Your profile will appear after review.": ["ተመዝግበዋል። መገለጫዎ ከግምገማ በኋላ ይታያል።", "Galmooftaniittu. Piroofaayiliin keessan erga ilaalamee booda mul'ata."],
    "Could not send. Please check your connection and try again.": ["መላክ አልተቻለም። ኢንተርኔትዎን አረጋግጠው እንደገና ይሞክሩ።", "Erguun hin danda'amne. Intarneetii keessan mirkaneessaa irra deebi'aa yaalaa."],
    "Help shape SRA": ["SRAን ለመቅረጽ ያግዙ", "SRA qaruuf gargaaraa"],
    "What should we build?": ["ምን እንገንባ?", "Maal haa ijaarru?"],
    "SRA is an early MVP. Your answers will help decide what to add, improve or leave out.": ["SRA ገና በጅምር ላይ ነው። መልስዎ ምን እንደምንጨምር፣ እንደምናሻሽል ወይም እንደምናስወግድ ለመወሰን ይረዳል።", "SRA jalqaba irra jira. Deebiin keessan maal akka daballu, fooyyessinu yookiin hambisnu murteessuuf gargaara."],
    "Your name": ["ስምዎ", "Maqaa keessan"],
    "Name": ["ስም", "Maqaa"],
    "(optional)": ["(አማራጭ)", "(dirqama miti)"],
    "Which best describes you?": ["እርስዎን የሚገልጸው የትኛው ነው?", "Isin kan ibsu isa kami?"],
    "Choose one": ["አንዱን ይምረጡ", "Tokko filadhaa"],
    "Customer looking for workers": ["ሠራተኛ የሚፈልግ ደንበኛ", "Maamila hojjetaa barbaadu"],
    "Freelancer / skilled worker": ["ፍሪላንሰር / ባለሙያ", "Ogeessa dhuunfaa"],
    "Both customer and worker": ["ደንበኛም ሠራተኛም", "Maamilas hojjetaas"],
    "Just interested in SRA": ["ስለ SRA ማወቅ ብቻ", "SRA beekuu qofa"],
    "Where are you based?": ["የት ነው ያሉት?", "Eessa jirtu?"],
    "What service would you use SRA for?": ["SRAን ለምን አገልግሎት ይጠቀማሉ?", "SRA tajaajila maaliif fayyadamtu?"],
    "What feature should SRA add?": ["SRA ምን ቢጨምር ይሻላል?", "SRA maal haa dabalu?"],
    "What should we remove or simplify?": ["ምን እናስወግድ ወይም እናቅልል?", "Maal haa hambisnu yookiin salphisnu?"],
    "Email or phone": ["ኢሜይል ወይም ስልክ", "Imeelii yookiin bilbila"],
    "Only if you want us to follow up": ["እንድናገኝዎ ከፈለጉ ብቻ", "Akka isin qunnamnu yoo barbaaddan qofa"],
    "I'm happy for the SRA team to contact me about this feedback.": ["ስለዚህ አስተያየት የSRA ቡድን ቢያገኘኝ ፈቃደኛ ነኝ።", "Gareen SRA waa'ee yaada kanaa na qunnamuu danda'a."],
    "Submit feedback": ["አስተያየት ላክ", "Yaada ergi"],
    "Demo mode: submissions are saved only in this browser until a form endpoint is connected.": ["የሙከራ ሁነታ፦ መረጃው የሚቀመጠው በዚህ ብራውዘር ብቻ ነው።", "Haala yaalii: odeeffannoon biraawzarii kana qofa irratti kuufama."],
    "Thank you. Your feedback has been saved in this browser's demo storage.": ["እናመሰግናለን። አስተያየትዎ በዚህ ብራውዘር ተቀምጧል።", "Galatoomaa. Yaadni keessan biraawzarii kana irratti kuufameera."],
    "For skilled workers": ["ለባለሙያዎች", "Ogeessotaaf"],
    "Bring your work to SRA.": ["ሥራዎን ወደ SRA ያምጡ።", "Hojii keessan gara SRA fidaa."],
    "Register your interest in joining the SRA worker community. This is an early-access interest form.": ["የSRA ሠራተኞችን ለመቀላቀል ፍላጎትዎን ያስመዝግቡ።", "Hawaasa hojjettoota SRAtti makamuuf fedhii keessan galmeessaa."],
    "Email": ["ኢሜይል", "Imeelii"],
    "Main occupation": ["ዋና ሙያ", "Ogummaa ijoo"],
    "Choose your occupation": ["ሙያዎን ይምረጡ", "Ogummaa keessan filadhaa"],
    "Other occupations you offer": ["ሌሎች የሚሰሯቸው ሙያዎች", "Ogummaa biroo qabdan"],
    "Separate occupations with commas": ["ሙያዎቹን በኮማ ይለዩ", "Ogummaawwan koomaadhaan addaan baasaa"],
    "I agree that SRA may contact me about joining the platform.": ["ስለ መቀላቀል SRA ቢያገኘኝ እስማማለሁ።", "Waa'ee makamuu SRAn akka na qunnamu walii nan gala."],
    "Register my interest": ["ፍላጎቴን አስመዝግብ", "Fedhii koo galmeessi"],
    "Thank you. Your interest has been saved in this browser's demo storage.": ["እናመሰግናለን። ፍላጎትዎ በዚህ ብራውዘር ተቀምጧል።", "Galatoomaa. Fedhiin keessan biraawzarii kana irratti kuufameera."]
  };

  // Text that contains a number or a name
  const patterns = [
    [/^(\d+) workers? found$/, (n) => [`${n} ሠራተኞች ተገኝተዋል`, `Hojjettoota ${n} argaman`]],
    [/^(\d+) years?$/, (n) => [`${n} ዓመት`, `Waggaa ${n}`]],
    [/^Contact (.+)$/, (n) => [`${n}ን ያነጋግሩ`, `${n} qunnamaa`]]
  ];

  let lang = "en";
  try { lang = localStorage.getItem("sra-lang") || "en"; } catch {}

  const translate = (english) => {
    if (lang === "en") return english;
    const i = lang === "am" ? 0 : 1;
    if (T[english]) return T[english][i];
    for (const [regex, build] of patterns) {
      const match = english.match(regex);
      if (match) return build(match[1])[i];
    }
    return english;
  };

  const attributes = ["placeholder", "aria-label"];
  const originals = new WeakMap();

  function apply(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node = root;
    while (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (!originals.has(node)) originals.set(node, node.nodeValue);
        const original = originals.get(node);
        const key = original.trim();
        if (key) node.nodeValue = original.replace(key, () => translate(key));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // keep the submitted value in English
        if (node.tagName === "OPTION" && !node.hasAttribute("value")) node.value = node.text;
        attributes.forEach((name) => {
          if (!node.hasAttribute(name)) return;
          const store = `data-en-${name}`;
          if (!node.hasAttribute(store)) node.setAttribute(store, node.getAttribute(name));
          node.setAttribute(name, translate(node.getAttribute(store)));
        });
      }
      node = walker.nextNode();
    }
  }

  // Language switch in the header
  const select = document.createElement("select");
  select.className = "lang-switch";
  select.setAttribute("aria-label", "Language");
  [["en", "EN"], ["am", "አማ"], ["om", "OM"]].forEach(([value, label]) => select.add(new Option(label, value)));
  select.value = lang;
  select.addEventListener("change", () => {
    lang = select.value;
    try { localStorage.setItem("sra-lang", lang); } catch {}
    document.documentElement.lang = lang;
    apply(document.body);
  });
  document.querySelector(".nav-actions")?.prepend(select);

  document.documentElement.lang = lang;
  apply(document.body);

  // Translate cards and messages that app.js adds later
  new MutationObserver((changes) => {
    changes.forEach((change) => change.addedNodes.forEach(apply));
  }).observe(document.body, { childList: true, subtree: true });
})();
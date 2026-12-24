// ==UserScript==
// @name         NNP 発注商品名のタイ語表示
// @description  インフォマート通常版の発注リストにNNPのタイ語名と登録済み商品写真を表示
// @version      2.1.0
// @match        https://www2.infomart.co.jp/trade/order_my_catalog.page*
// @run-at       document-end
// @inject-into  content
// @grant        GM.xmlHttpRequest
// @grant        GM.getValue
// @grant        GM.setValue
// @connect      maespiceroad-sys.github.io
// ==/UserScript==

(() => {
  if (location.origin !== "https://www2.infomart.co.jp" ||
      !/^\/trade\/order_my_catalog\.pagex?$/.test(location.pathname)) return;

  const initialLabels = [
    ["51256985", "ใบตอง"],
    ["51256961", "ซุปเกลือราเมงไก่จิโดริ (ซอสช้างน้อย)"],
    ["51230787", "กะเพราแช่แข็ง 200 กรัม"],
    ["51230809", "หน่อไม้ดองเปรี้ยวซอย ตรากาญจนา 454 กรัม"],
    ["51230857", "กระเทียมดอง ตรากาญจนา 454 กรัม"],
    ["51230837", "น้ำจิ้มสุกี้ไทย สำหรับร้าน EATo 1 กก."],
    ["51230771", "ผงทำแหนม ตราโลโบ 70 กรัม"],
    ["51220028", "ข้าวคั่ว 1 กก."],
    ["51220022", "เห็ดฟางผ่าครึ่ง YOKO จากจีน 800 กรัม"],
    ["51220023", "เห็ดฟางผ่าครึ่ง จากจีน 800 กรัม"],
    ["51220024", "เส้นเล็ก Farmer 2 มม. 400 กรัม"],
    ["51220025", "เส้นเล็ก HOW HOW 3 มม. 500 กรัม"],
    ["51220026", "แผ่นแป้งข้าวสำหรับห่อปอเปี๊ยะ YUSEI 22 ซม. 500 กรัม"],
    ["51220027", "พริกป่น 500 กรัม"],
    ["51220017", "พริกแกงเขียวหวาน ตรานิตยา 500 กรัม"],
    ["51220018", "พริกแกงแดง ตรานิตยา 500 กรัม"],
    ["51220019", "พริกแกงเหลือง ตรานิตยา 500 กรัม"],
    ["51220020", "น้ำตาลมะพร้าว ตรานครไทย 500 กรัม"],
    ["51220021", "หัวกะทิ ตราอร่อยดี 1 ลิตร"],
    ["51219971", "น้ำมันน้ำพริกเผา ตราแม่ประนอม 750 มล."],
    ["51219972", "ซอสปรุงรส ตราภูเขาทอง 1 ลิตร"],
    ["51219973", "ซอสพริกเผ็ดปานกลาง ตราภูเขาทอง 680 กรัม"],
    ["51219974", "น้ำจิ้มสุกี้ ตราพันท้าย 730 มล."],
    ["51220016", "น้ำพริกเผา ตราแม่พลอย 454 กรัม QOF"],
    ["51219966", "น้ำจิ้มไก่ ตราแม่ประนอม 4.5 ลิตร QOF"],
    ["51219967", "ซอสหอยนางรม ตราเด็กสมบูรณ์ 2.3 ลิตร"],
    ["51219968", "ซีอิ๊วขาว ตราเด็กสมบูรณ์ 2 ลิตร"],
    ["51219969", "ซีอิ๊วดำ ตราเด็กสมบูรณ์ 940 มล."],
    ["51219970", "ซีอิ๊วดำหวาน ตราเด็กสมบูรณ์ 950 มล."],
    ["51219961", "ซอสผัดไทย ตรา TINUN 1 กก."],
    ["51219962", "เครื่องผัดกะเพรา 1 กก."],
    ["51219963", "น้ำจิ้มข้าวมันไก่สูตรเผ็ด 1 กก."],
    ["51219964", "น้ำปลา ตราทิพรส 4.5 ลิตร"],
    ["51219965", "ซีอิ๊วขาว ตราเด็กสมบูรณ์ 1,000 มล."],
    ["51219956", "พริกขี้หนูแดงแช่แข็ง ตรา Tomomori จากจีน 500 กรัม"],
    ["51219957", "โหระพาแช่แข็ง 220 กรัม"],
    ["51219958", "ใบมะกรูดแช่แข็ง 100 กรัม"],
    ["51219959", "เครื่องต้มยำสูตร TINUN 1 กก."],
    ["51219960", "ซอสผัดกะเพรา ตรา TINUN 1 กก."],
    ["51219811", "ตะไคร้สด"],
    ["51219812", "ข่าสด 1 กก."],
    ["51219813", "กะเพราแช่แข็ง 200 กรัม"],
    ["51219814", "โหระพาแช่แข็ง 200 กรัม"],
    ["51219955", "ใบมะกรูดแช่แข็ง 250 กรัม"],
    ["51219808", "แกงเขียวหวานแบบคีมา 150 กรัม"],
    ["51219809", "หมูแดงชาชูแช่แข็ง สำหรับร้านข้าวสาร 2 กก."],
    ["51219810", "แกงแดง"],
    ["51219798", "กระดาษม้วนเครื่องคิดเงิน Alphax 58 × 80 มม. 5 ม้วน"],
    ["51219799", "ไก่ผัดกะเพราสูตรไม่เผ็ด สำหรับร้าน EATo 1 กก."],
    ["51219800", "กะเพราแช่แข็ง METRO 1 กก."],
    ["51219801", "แกงเขียวหวาน 2 กก."],
    ["51219803", "แกงเขียวหวาน METRO"],
    ["51219394", "ซอสเฮลตี้สูตรเฉพาะ 1 กก."],
    ["51219795", "ลูกชิ้นปลาแช่แข็ง 200 กรัม"],
    ["51219796", "ทอดมันปลาแช่แข็ง 7 ชิ้น 200 กรัม"],
    ["51219797", "ตะแกรงส่วนบนสำหรับเครื่องนึ่งข้าวเหนียว"],
    ["51219385", "ลูกชิ้นไก่แช่แข็ง 500 กรัม"],
    ["51219389", "เนื้อปลากรายแช่แข็ง 454 กรัม"],
    ["51219390", "ผงทำหมูแดง ตราโลโบ 100 กรัม"],
    ["51219391", "ผงทำไข่พะโล้ ตราโลโบ 65 กรัม"],
    ["51219393", "ซอสช้างน้อยสูตร TINUN 1 กก."],
    ["51219381", "พีชน้ำกะทิแช่แข็ง สำหรับร้าน EATo"],
    ["51219382", "ฝอยทองแช่แข็ง สำหรับร้าน EATo 100 กรัม"],
    ["51219383", "ไส้อั่ว ตรา KONKORAT 1 กก. (500 กรัม × 2 ถุง)"],
    ["51219384", "แหนมแช่แข็ง ตรา PTF 90 กรัม"],
    ["51219376", "ซอสบะหมี่แห้ง สำหรับร้าน EATo 1 กก."],
    ["51219377", "ขนมหม้อแกงแช่แข็ง ตรา TOS 380 กรัม"],
    ["51219378", "ขนมถ้วยแช่แข็ง ตรา TOS 200 กรัม"],
    ["51219379", "ขนมชั้นแช่แข็ง 400 กรัม"],
    ["51219380", "ข้าวเหนียวมูนใบเตยแช่เย็น สำหรับร้าน EATo 2,500 กรัม"],
    ["51219172", "ปอเปี๊ยะทอดสูตรเฉพาะ แช่แข็ง ขนาดใหญ่ 14 ชิ้น"],
    ["51219173", "น้ำสลัดตะไคร้สูตรเฉพาะ 1 กก."],
    ["51219174", "ปอเปี๊ยะทอดต้มยำแช่แข็ง ตรา TINUN 14 ชิ้น"],
    ["51219375", "ไก่สับผัดกะเพรารสเผ็ดแช่แข็ง 200 กรัม"],
    ["51219168", "ไก่ย่างสูตรเฉพาะแช่แข็ง สำหรับร้าน EATo 1 กก."],
    ["51219169", "ข้าวต้มมัดไส้เผือก"],
    ["51219170", "ข้าวต้มมัดไส้กล้วย"],
    ["51219171", "ทอดมันกุ้งสูตรเฉพาะแช่แข็ง ชิ้นกลม 14 ชิ้น"],
    ["51219163", "หอมทอด 454"],
    ["51219164", "น้ำจิ้มข้าวมันไก่ สำหรับร้านข้าวสาร 1 กก."],
    ["51219165", "น้ำปรุงส้มตำ สำหรับร้านข้าวสาร 1 กก."],
    ["51219166", "น้ำยำ สำหรับร้านข้าวสาร 1 กก."],
    ["51219167", "น้ำซุปข้าวซอยสูตรเฉพาะแช่แข็ง สำหรับร้าน EATo 2 กก."],
    ["51219158", "น้ำแดงกลิ่นสละ ตราเฮลซ์บลูบอย 710 มล."],
    ["51219159", "น้ำแดง ตราออร์คิด 700 มล."],
    ["51219160", "กาแฟดำไทย ตรา COFI 720 มล."],
    ["51219161", "ชาดอกบัว"],
    ["51219162", "ใบชาสำหรับชาดำเย็น 400 กรัม"],
    ["51218914", "น้ำมะขาม FOCO 350 มล."],
    ["51219155", "น้ำมะพร้าวเผา FOCO 350 มล."],
    ["51219156", "ชาไทยใส่นม FOCO 350 มล."],
    ["51219157", "น้ำเขียวกลิ่นครีมโซดา ตราเฮลซ์บลูบอย 710 มล."],
    ["51218909", "ลำไยในน้ำเชื่อม Chef's Choice 565 กรัม"],
    ["51218910", "เนื้อมะพร้าวในน้ำเชื่อม Chef's Choice 415 กรัม"],
    ["51218911", "ลูกตาลหั่นในน้ำเชื่อม Chef's Choice 565 กรัม"],
    ["51218912", "เงาะในน้ำเชื่อม Chef's Choice 565 กรัม"],
    ["51218913", "ลิ้นจี่กระป๋อง Chef's Choice 565 กรัม"],
    ["51218905", "ขนุนกระป๋อง ตราอร่อยดี 565 กรัม"],
    ["51218906", "เงาะกับสับปะรดกระป๋อง ตราอร่อยดี 565 กรัม"],
    ["51218907", "เฉาก๊วย ตรากิมไชเฮียง 540 กรัม"],
    ["51218908", "ลูกชิดในน้ำเชื่อม Chef's Choice 565 กรัม"],
    ["51218900", "น้ำมันกระเทียมเจียว 900 กรัม"],
    ["51218901", "ถั่วเขียวซีกเลาะเปลือก 250 กรัม"],
    ["51218902", "มะขาม ตราสามแม่ครัว 454 กรัม"],
    ["51218903", "มะขาม ตรา Mon Kam 400 กรัม"],
    ["51218904", "ข้าวเกรียบกุ้ง ตรามโนห์รา 200 กรัม"],
    ["51218896", "พริกชี้ฟ้าแห้ง 200 กรัม"],
    ["51218897", "พริกป่น 500 กรัม"],
    ["51218898", "ข้าวคั่ว 1 กก."],
    ["51218899", "ถั่วลิสงบดหยาบ 1 กก."],
    ["51218691", "แผ่นแป้งข้าวสำหรับห่อปอเปี๊ยะ YUSEI 22 ซม. 500 กรัม"],
    ["51218692", "วุ้นเส้นหลงโข่ว 50 กรัม × 10 (500 กรัม)"],
    ["51218693", "แผ่นแป้งข้าวสำหรับห่อปอเปี๊ยะ ตรา Ajioin 22 ซม. 150 กรัม"],
    ["51218694", "วุ้นเส้นหลงโข่ว 100 กรัม × 5 (500 กรัม)"],
    ["51218895", "พริกขี้หนูแห้ง ตรา Cook 100 กรัม"],
    ["51218687", "เส้นหมี่ King 1 มม. 454 กรัม"],
    ["51218688", "เส้นหมี่ ตราไวไว 1 มม. 400 กรัม"],
    ["51218689", "ข้าวเหนียวไทยแบบแพ็ก ตราฟีนิกซ์ 200 กรัม"],
    ["51218690", "เม็ดสาคูสีเขียว 400 กรัม"],
    ["51218682", "ผักกาดดองแบบถุง ตรากาญจนา 680 กรัม"],
    ["51218683", "เส้นเล็ก Farmer 2 มม. 400 กรัม"],
    ["51218684", "เส้นใหญ่ Farmer 10 มม. 400 กรัม"],
    ["51218685", "เส้นเล็ก HOW HOW 3 มม. 500 กรัม"],
    ["51218686", "เส้นใหญ่ HOW HOW 10 มม. 500 กรัม"],
    ["51218678", "หน่อไม้ดองน้ำเกลือ ตรา TOS 454 กรัม"],
    ["51218680", "ขนุนอ่อนในน้ำ ตราอร่อยดี 565 กรัม"],
    ["51218681", "หน่อไม้ดองเปรี้ยวหั่นแผ่น ตรากาญจนา 454 กรัม"],
    ["51218677", "เห็ดฟางผ่าครึ่ง จากจีน 800 กรัม"],
    ["51218454", "กะทิ ตราชาวเกาะ 400 มล. QOF"],
    ["51218675", "หัวกะทิ ตราอร่อยดี 1 ลิตร"],
    ["51218676", "เห็ดฟางผ่าครึ่ง YOKO จากจีน 800 กรัม"],
    ["51218449", "กะปิ ตรากาญจนา 500 กรัม"],
    ["51218451", "ปลาร้าปลากระดี่ ตราพันท้ายนรสิงห์ 454 กรัม"],
    ["51218452", "น้ำปลาร้า ตรานางฟ้า 400 มล."],
    ["51218453", "เต้าหู้ยี้แดง 300 กรัม"],
    ["51218446", "พริกแกงมัสมั่น ตรานิตยา 500 กรัม"],
    ["51218447", "น้ำตาลมะพร้าว ตรานครไทย 500 กรัม"],
    ["51218448", "กระเทียมดอง ตรา TOS 454 กรัม"],
    ["51218442", "พริกแกงพะแนง ตรานิตยา 500 กรัม"],
    ["51218443", "พริกแกงเขียวหวาน ตรานิตยา 500 กรัม"],
    ["51218444", "พริกแกงแดง ตรานิตยา 500 กรัม"],
    ["51218445", "พริกแกงเหลือง ตรานิตยา 500 กรัม"],
    ["51218439", "ซอสปรุงรส ตราภูเขาทอง 1 ลิตร"],
    ["51218440", "ซอสพริกเผ็ดปานกลาง ตราภูเขาทอง 680 กรัม"],
    ["51218441", "น้ำพริกเผา ตราแม่พลอย 454 กรัม QOF"],
    ["51218435", "น้ำจิ้มบ๊วย ตราเด็กสมบูรณ์ 860 มล."],
    ["51218436", "ซีอิ๊วดำหวาน ตราเด็กสมบูรณ์ 950 มล."],
    ["51218437", "น้ำมันน้ำพริกเผา ตราแม่ประนอม 750 มล."],
    ["51218438", "น้ำจิ้มบ๊วย ตราแม่ประนอม 980 กรัม"],
    ["51218212", "ซีอิ๊วขาว ตราเด็กสมบูรณ์ 2 ลิตร"],
    ["51218213", "เต้าเจี้ยว ตราเด็กสมบูรณ์ 800 มล."],
    ["51218214", "ซีอิ๊วดำ ตราเด็กสมบูรณ์ 940 มล."],
    ["51218208", "น้ำปลา ตราทิพรส 4.5 ลิตร"],
    ["51218209", "ซีอิ๊วขาว ตราเด็กสมบูรณ์ 1,000 มล."],
    ["51218210", "น้ำจิ้มไก่ ตราแม่ประนอม 4.5 ลิตร QOF"],
    ["51218211", "ซอสหอยนางรม ตราเด็กสมบูรณ์ 2.3 ลิตร"],
    ["51218205", "เครื่องผัดกะเพรา 1 กก."],
    ["51218206", "น้ำจิ้มแจ่วสูตรเฉพาะ 1 กก."],
    ["51218207", "น้ำปรุงข้าวยำ 1 กก."],
    ["51218202", "ซอสผัดกะเพรา ตรา TINUN 1 กก."],
    ["51218203", "ซอสผัดไทย ตรา TINUN 1 กก."],
    ["51218204", "ซอสต้มยำเย็น 1 กก."],
    ["51218198", "พริกขี้หนูเขียวสด จากญี่ปุ่น 500 กรัม"],
    ["51218199", "ใบชะพลูสด 1 กก."],
    ["51218200", "ถั่วฝักยาวไทยสด 1 กก."],
    ["51218201", "เครื่องต้มยำสูตร TINUN 1 กก."],
    ["51218195", "ผักชีฝรั่งสด 1 กก."],
    ["51218196", "มะเขือเปราะสด 1 กก."],
    ["51218197", "พริกขี้หนูแดงสด จากญี่ปุ่น 500 กรัม"],
    ["51217992", "คะน้าสด 1 กก."],
    ["51217993", "กะเพราสด 1 กก."],
    ["51217994", "โหระพาสด 1 กก."],
    ["51217989", "พริกแกงฮังเล ตราแม่น้อย 500 กรัม"],
    ["51217990", "พริกแกงน้ำเงี้ยว ตราแม่น้อย 500 กรัม"],
    ["51217991", "พริกลาบ 250 กรัม"],
    ["51217984", "โหระพาแช่แข็ง 220 กรัม"],
    ["51217985", "ใบมะกรูดแช่แข็ง 100 กรัม"],
    ["51217986", "ผงแกงฮังเล 12 ซอง"],
    ["51217987", "พริกลาบ 500 กรัม"],
    ["51217981", "พริกขี้หนูแดงแช่แข็ง ตรา Tomomori จากจีน 500 กรัม"],
    ["51217982", "พริกขี้หนูเขียวแช่แข็ง ตรา Tomomori จากจีน 500 กรัม"],
    ["51217983", "พริกขี้หนูแดงแช่แข็ง ตรากาญจนา จากไทย 500 กรัม"],
    ["51217978", "พริกชี้ฟ้าแช่แข็ง จากไทย 500 กรัม"],
    ["51217979", "ใบมะกรูดแช่แข็ง 250 กรัม"],
    ["51217980", "ใบแต้วแช่แข็ง 250 กรัม"],
    ["51215274", "มะพร้าวคั่ว 100 กรัม"],
    ["51217975", "ใบชะพลูสด"],
    ["51217976", "มะละกอสด QOF 1 กก."],
    ["51217977", "โหระพาแช่แข็ง 200 กรัม"],
    ["51215271", "มะเขือเปราะสด"],
    ["51215272", "มะละกอสด 1 กก."],
    ["51215273", "มะพร้าวอ่อนสด"],
    ["51215267", "หอมแดงสด 1 กก."],
    ["51215269", "กระชายสด 1 กก."],
    ["51215270", "ผักชีฝรั่งสด"],
    ["51215265", "ตะไคร้สด"],
    ["51215266", "ข่าสด 1 กก."]
  ];
  let byId = new Map(initialLabels.map(([id, thai]) => [id, { thai }]));
  const dataRoot = "https://maespiceroad-sys.github.io/nnp-chrome-thai-setup/";
  const catalogKey = "nnp-catalog-v1";
  const refreshInterval = 72 * 60 * 60 * 1000;
  const retryInterval = 15 * 60 * 1000;
  const maxPhotoSize = 64 * 1024;
  const photoTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

  function parseCatalog(records) {
    if (!Array.isArray(records)) throw new Error("Invalid catalog");
    const products = new Map();
    for (const record of records) {
      if (!Array.isArray(record) || record.length < 3 || record.length > 4) {
        throw new Error("Invalid product");
      }
      const [id, name, thai, photo] = record;
      if (typeof id !== "string" || !/^\d+$/.test(id) || products.has(id) ||
          typeof name !== "string" || !name.trim() ||
          typeof thai !== "string" || !thai.trim()) {
        throw new Error("Invalid product");
      }
      const validPhoto = typeof photo === "string" &&
        /^\d+(?:-[a-z0-9]+)*\.(?:jpg|png|webp)$/.test(photo) &&
        [`${id}.`, `${id}-`].some(prefix => photo.startsWith(prefix));
      products.set(id, { thai, photo: validPhoto ? photo : undefined });
    }
    return products;
  }

  async function readCache(key) {
    try {
      return await GM.getValue(key);
    } catch {
      return undefined;
    }
  }

  async function writeCache(key, value) {
    try {
      await GM.setValue(key, value);
    } catch {
      // The current page can still use the downloaded data.
    }
  }

  function isFresh(timestamp) {
    const age = Date.now() - timestamp;
    return Number.isFinite(timestamp) && age >= 0 && age < refreshInterval;
  }

  function request(path, responseType) {
    return GM.xmlHttpRequest({
      method: "GET",
      url: dataRoot + path + "?v=" + Date.now(),
      timeout: 5000,
      responseType
    });
  }

  let nextCheck = 0;
  let refreshTimer;
  let checkingCatalog = false;
  async function checkCatalog() {
    if (document.visibilityState === "hidden" || checkingCatalog || Date.now() < nextCheck) return;
    checkingCatalog = true;
    try {
      const cached = await readCache(catalogKey);
      try {
        if (cached) {
          byId = parseCatalog(cached.records);
          showProducts();
          if (isFresh(cached.timestamp)) {
            nextCheck = cached.timestamp + refreshInterval;
            return;
          }
        }
      } catch {
        // A damaged cache is replaced by the next valid download.
      }
      nextCheck = Date.now() + retryInterval;
      const response = await request("nnp-products.json", "text");
      if (response.status !== 200) return;
      const records = JSON.parse(response.responseText);
      byId = parseCatalog(records);
      const timestamp = Date.now();
      nextCheck = timestamp + refreshInterval;
      photoRevision += 1;
      photoLoads.clear();
      showProducts();
      await writeCache(catalogKey, { timestamp, records });
    } catch {
      // Keep the last valid dictionary or the bundled labels.
    } finally {
      checkingCatalog = false;
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(checkCatalog, Math.max(0, nextCheck - Date.now()));
    }
  }

  async function loadPhoto(id, photo) {
    const type = photoTypes[photo.split(".").pop()];
    const key = `nnp-photo-${id}`;
    const cached = await readCache(key);
    let previous;
    if (cached?.photo === photo && typeof cached.data === "string" &&
        cached.data.length <= Math.ceil(maxPhotoSize / 3) * 4) {
      try {
        const bytes = Uint8Array.from(atob(cached.data), char => char.charCodeAt(0));
        previous = await createImageBitmap(new Blob([bytes], { type }));
        if (isFresh(cached.timestamp)) return previous;
      } catch {
        // Fetch a fresh copy if the cached thumbnail is damaged.
      }
    }
    try {
      const response = await request("photos/" + photo, "blob");
      const blob = response.response;
      if (response.status !== 200 || blob?.type !== type || blob.size > maxPhotoSize) return previous;
      const image = await createImageBitmap(blob);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      void writeCache(key, { photo, data: btoa(binary), timestamp: Date.now() });
      previous?.close();
      return image;
    } catch {
      return previous;
    }
  }

  let photoRevision = 0;
  const photoLoads = new Map();
  const photoStates = new WeakMap();
  const waitingForPhotos = new Set();
  const photoObserver = typeof IntersectionObserver === "function" && typeof createImageBitmap === "function"
    ? new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          photoObserver.unobserve(target);
          waitingForPhotos.delete(target);
          void drawPhoto(target).catch(() => {});
        }
      }, { rootMargin: "100px" })
    : null;

  async function drawPhoto(label) {
    const state = photoStates.get(label);
    if (!state || !label.isConnected) return;
    const { id, photo } = state;
    if (!photoLoads.has(photo)) photoLoads.set(photo, loadPhoto(id, photo));
    const image = await photoLoads.get(photo);
    if (!image || !label.isConnected || photoStates.get(label) !== state) return;
    const scale = Math.min(72 / image.width, 56 / image.height, 1);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    canvas.style.display = "block";
    canvas.style.maxWidth = "100%";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "商品写真");
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    state.canvas?.remove();
    state.canvas = canvas;
    label.append(canvas);
  }

  function setPhoto(label, id, photo) {
    if (!photoObserver) return;
    const existing = photoStates.get(label);
    if (existing?.photo === photo && (!photo || existing.revision === photoRevision)) return;
    const canvas = existing?.photo === photo ? existing?.canvas : undefined;
    if (!canvas) existing?.canvas?.remove();
    photoObserver.unobserve(label);
    waitingForPhotos.delete(label);
    if (photo) {
      photoStates.set(label, { id, photo, revision: photoRevision, canvas });
      waitingForPhotos.add(label);
      photoObserver.observe(label);
    } else {
      photoStates.delete(label);
    }
  }

  function showProducts() {
    for (const label of waitingForPhotos) {
      if (!label.isConnected) {
        photoObserver.unobserve(label);
        waitingForPhotos.delete(label);
      }
    }
    for (const link of document.querySelectorAll('a[href*="prod_detail.page"]')) {
      if (!link.closest("tr")) continue;
      const details = new URL(link.href, location.href);
      if (details.origin !== location.origin || details.pathname !== "/buyer/search/prod_detail.page") continue;

      const id = details.searchParams.get("pid");
      const product = byId.get(id);
      const existing = link.nextElementSibling;
      if (existing && existing.hasAttribute("data-nnp-thai-904")) {
        if (!product) {
          setPhoto(existing, id, undefined);
          existing.remove();
        } else {
          if (existing.firstChild.textContent !== product.thai) existing.firstChild.textContent = product.thai;
          setPhoto(existing, id, product.photo);
        }
      } else if (product) {
        const label = document.createElement("span");
        label.setAttribute("data-nnp-thai-904", "");
        label.lang = "th";
        label.style.display = "block";
        label.style.pointerEvents = "none";
        label.textContent = product.thai;
        link.insertAdjacentElement("afterend", label);
        setPhoto(label, id, product.photo);
      }
    }
  }

  // Reapply labels when the order page replaces product rows.
  let updateQueued = false;
  const observer = new MutationObserver(() => {
    if (updateQueued) return;
    updateQueued = true;
    requestAnimationFrame(() => {
      updateQueued = false;
      showProducts();
    });
  });
  showProducts();
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
  document.addEventListener("visibilitychange", checkCatalog);
  window.addEventListener("pageshow", checkCatalog);
  void checkCatalog();
})();

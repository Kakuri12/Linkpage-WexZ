// ─────────────────────────────────────────────────────────────
// แก้ข้อมูลบนเว็บที่ไฟล์นี้ไฟล์เดียว
// เพิ่มรายการ: คัดลอก { ... }, หนึ่งก้อน วางต่อท้าย แล้วแก้ข้อความ
// ซ่อนรายการ: ใส่ hidden: true
// รูป: เอาไฟล์ไปไว้ในโฟลเดอร์ assets แล้วใส่ชื่อไฟล์ที่ image
// ─────────────────────────────────────────────────────────────
window.SITE = {
  // ผลงาน: แถวใหญ่ มีรูป ชื่อ คำอธิบาย และรายการย่อย (items)
  projects: [
    {
      name: "WexZ Smart Gauge",
      image: "assets/gauge/device.webp",
      color: "#3834cf",
      description:
        "เกจดิจิทัลสำหรับ Honda หัวฉีด อ่านค่าจริงจากกล่อง ECU ดูรอบเครื่อง อุณหภูมิ ส่วนผสมน้ำมัน และโค้ดปัญหา ได้ทั้งบนจอสัมผัส 2.8 นิ้วและบนมือถือผ่าน Wi-Fi",
      url: "https://wexz-gauge.pages.dev/",
      button: "เปิดเว็บ WexZ Gauge",
      items: [
        { name: "ความสามารถ", description: "อ่านค่าเครื่องยนต์สด 20 ค่า เตือนเมื่อค่าผิดปกติ อ่านและลบโค้ดปัญหา จับเวลา 0–100", url: "https://wexz-gauge.pages.dev/features.html" },
        { name: "ต่อสาย", description: "วิธีต่อเกจเข้าขั้ววินิจฉัย Honda PGM-FI พร้อมผังสายและโมดูล GPS", url: "https://wexz-gauge.pages.dev/wiring.html" },
        { name: "ลงเฟิร์มแวร์", description: "ลงบนหน้าเว็บผ่านสาย USB หรืออัปเดตผ่าน Wi-Fi ของเกจ", url: "https://wexz-gauge.pages.dev/flash.html" },
        { name: "รุ่นและราคา", description: "ตัวทดลองใช้ฟรี 30 นาที ตัวเต็มใช้ได้ถาวร เลือกหน้าตาจอได้ 2 แบบ", url: "https://wexz-gauge.pages.dev/plans.html" },
        { name: "ขอรหัสเปิดใช้งาน", description: "ดู Device ID จ่ายผ่านพร้อมเพย์ แล้วรับรหัสในหน้าเดียว", url: "https://wexz-gauge.pages.dev/activate.html" },
        { name: "ช่วยเหลือ", description: "แก้อาการที่เจอบ่อย เช่น ไม่เจอเกจ หรือแฟลชไม่ผ่าน", url: "https://wexz-gauge.pages.dev/help.html" },
      ],
    },
    {
      // ลิงก์นี้ขึ้น 404 (เช็คเมื่อ 20 ธ.ค. 2026) เว็บกลับมาแล้วให้ลบบรรทัด hidden
      hidden: true,
      name: "WexZ Studio",
      image: "assets/portfolio.svg",
      color: "#1f3a6e",
      description: "พอร์ตโฟลิโอของ WexZ",
      url: "https://wexz-studio.netlify.app/",
      button: "เปิดพอร์ตโฟลิโอ",
      items: [],
    },
  ],

  // ช่องทาง: การ์ดรูป + ชื่อ + คำอธิบาย
  // fact: ข้อมูลสั้นๆ ใต้คำอธิบาย (ไม่ใส่ก็ได้)
  // fit: "cover" = รูปเต็มกรอบ, "contain" = เห็นรูปทั้งตัว (เหมาะกับโลโก้/พื้นใส)
  links: [
    {
      name: "Wex Amp",
      place: "Facebook",
      image: "assets/wex-amp.jpg",
      fit: "cover",
      color: "#3a3a3a",
      description: "ติดต่องานหรือพูดคุยสอบถาม",
      url: "https://www.facebook.com/share/1DrwM9QGgK/",
    },
    {
      name: "@wex.ez_",
      place: "Instagram",
      image: "assets/wexz-goggles.png",
      fit: "cover",
      color: "#c9ced8",
      description: "ติดตามรูปและสตอรี่ หรือทักข้อความมาได้",
      url: "https://www.instagram.com/wex.ez_",
    },
    {
      name: "Me?",
      place: "บล็อก",
      image: "assets/pinterest-background.jpg",
      fit: "cover",
      color: "#24306b",
      description: "เว็บบล็อกส่วนตัว รวมบทความและภาพถ่าย",
      url: "https://wexz.netlify.app/",
    },
  ],

  // เพลง: เพลงแรกเล่นอัตโนมัติเมื่อเปิดเว็บ
  tracks: [
    { name: "biting bullets", artist: "ridgeclub", image: "assets/pinterest-background.jpg", file: "assets/ridgeclub biting bullets.mp3", length: "2:20" },
    { name: "do i clench my fists?", artist: "unicornslayer, slowed", image: "assets/do-i-clench-my-fists-cover.jpg", file: "assets/do i clench my fists.mp3", length: "1:00" },
  ],
};

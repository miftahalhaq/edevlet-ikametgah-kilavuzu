/* =========================================================
   4 ANA AŞAMA VE PİKSEL HASSASİYETİNDE KALİBRE EDİLMİŞ KOORDİNATLAR
========================================================= */
const STAGE_TITLES = {
  1: "1. Aşama: e-Devlet Kapısına Giriş",
  2: "2. Aşama: İkametgâh Hizmetini Bulma",
  3: "3. Aşama: Yerleşim Yeri Belgesini Oluşturma",
  4: "4. Aşama: Güvenli Çıkış Yapma",
};

const STAGE_REWARD_TEXTS = {
  1: "1. Aşama olan e-Devlet Kapısına Giriş bölümünü kendi başınıza tamamladınız.",
  2: "2. Aşama olan Hizmeti Bulma bölümünü yardımsız olarak başarıyla tamamladınız.",
  3: "3. Aşama olan Belgeyi Oluşturma bölümünü eksiksiz tamamlayarak belgenize ulaştınız.",
  4: "4. Aşama olan Güvenli Çıkış bölümünü tamamlayarak hesabınızı güvenle kapattınız.",
};

const STEPS = [
  /* -------------------- 1. AŞAMA (2 ADIM) -------------------- */
  {
    stage: 1,
    subStep: "1. Aşama • 1 / 2",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_01_giris_bos.jpg",
    audio: "assets/audio/step_01_giris_bos.mp3",
    isAutofill: true,
    delay: 3000,
    hotspot: { top: 22.6, left: 10.7, width: 78.4, height: 14.4 },
    introTitle: "Kimlik ve Şifre Alanı",
    introText:
      "Kendi adınıza işlem yapabilmek için önce hesabınıza giriş yapmanız gerekir. Ortadaki bilgi kutularına bir kez dokunabilirsiniz, bilgileriniz otomatik yazılacaktır.",
    successText:
      "Kimlik numaranız ve şifreniz kutulara başarıyla yerleştirildi.",
    hints: [
      "Endişelenmeyiniz, bu alana dokunmanıza gerek yok. Ortadaki kimlik ve şifre kutularına dokunabilirsiniz.",
      "Küçük bir hatırlatma: Ekranın üst kısmındaki T.C. Kimlik No kutusuna dokunabilirsiniz.",
    ],
  },
  {
    stage: 1,
    subStep: "1. Aşama • 2 / 2",
    stageEnd: true,
    preserveScroll: false,
    image: "assets/images/step_02_giris_dolu.jpg",
    audio: "assets/audio/step_02_giris_dolu.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 45.1, left: 10.9, width: 78.1, height: 6.1 },
    introTitle: "Giriş Yap Butonu",
    introText:
      "Bilgileriniz hazır hale geldi. Şimdi hesabınıza bağlanmak için ortadaki mavi Giriş Yap butonuna dokunabilirsiniz.",
    successText:
      "1. Aşamayı tamamladınız ve e-Devlet ana sayfasına giriş yaptınız.",
    hints: [
      "Şu an bu alan gerekli değil. Ortadaki mavi butona dokunarak ilerleyebilirsiniz.",
      "Küçük bir hatırlatma: Üzerinde Giriş Yap yazan büyük mavi butona dokunabilirsiniz.",
    ],
  },

  /* -------------------- 2. AŞAMA (3 ADIM) -------------------- */
  {
    stage: 2,
    subStep: "2. Aşama • 1 / 3",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_03_anasayfa.jpg",
    audio: "assets/audio/step_03_anasayfa.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 92.7, left: 25.0, width: 23.9, height: 7.0 },
    introTitle: "Arama Bölümünü Açma",
    introText:
      "İkametgâh belgesi hizmetine ulaşmak için en alt çubuktaki büyüteçli Arama simgesine dokunabilirsiniz.",
    successText: "Hizmet arama ekranını açtınız.",
    hints: [
      "Bu bölüm şu an için gerekli değil. Ekranın en alt kısmındaki menüye bakabilirsiniz.",
      "Küçük bir hatırlatma: Alt çubukta Anasayfa yazısının sağındaki Arama simgesine dokunabilirsiniz.",
    ],
  },
  {
    stage: 2,
    subStep: "2. Aşama • 2 / 3",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_04_arama_bos.jpg",
    audio: "assets/audio/step_04_arama_bos.mp3",
    isAutofill: true,
    delay: 3000,
    hotspot: { top: 9.2, left: 3.0, width: 93.9, height: 7.8 },
    introTitle: "Hizmet Arama Çubuğu",
    introText:
      "Aradığınız hizmeti kolayca bulmak için üstteki Hizmet Ara kutusuna dokunabilirsiniz. Sistem sizin yerinize ikametgah yazacaktır.",
    successText: "Arama çubuğuna ikametgah kelimesi otomatik olarak yazıldı.",
    hints: [
      "Listeden seçim yapmadan önce üstteki arama çubuğuna dokunabilirsiniz.",
      "Küçük bir hatırlatma: En üstteki Hizmet Ara kutusuna dokunabilirsiniz.",
    ],
  },
  {
    stage: 2,
    subStep: "2. Aşama • 3 / 3",
    stageEnd: true,
    preserveScroll: false,
    image: "assets/images/step_05_arama_sonuc.jpg",
    audio: "assets/audio/step_05_arama_sonuc.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 21.0, left: 3.0, width: 93.9, height: 10.4 },
    introTitle: "Doğru Hizmeti Seçme",
    introText:
      "Listelenen sonuçlardan en üstte yer alan Yerleşim Yeri ve Diğer Adres Belgesi Sorgulama satırına dokunabilirsiniz.",
    successText:
      "2. Aşamayı tamamladınız ve ikametgâh hizmeti sayfasına ulaştınız.",
    hints: [
      "Bu seçenek farklı bir işlem içindir. En üstteki ilk sonuca dokunarak devam edebilirsiniz.",
      "Küçük bir hatırlatma: Arama kutusunun hemen altındaki ilk satıra dokunabilirsiniz.",
    ],
  },

  /* -------------------- 3. AŞAMA (8 ADIM) -------------------- */
  {
    stage: 3,
    subStep: "3. Aşama • 1 / 8",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_06_bilgilendirme_bos.jpg",
    audio: "assets/audio/step_06_bilgilendirme_bos.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 81.5, left: 2.6, width: 94.6, height: 8.0 },
    introTitle: "Bilgilendirme Onayı",
    introText:
      "Tıpkı kâğıt formlardaki onay imzası gibi, ilerlemek için alttaki bilgilendirme yazısını okudum kutucuğuna dokunabilirsiniz.",
    successText: "Bilgilendirme metnini onayladınız.",
    hints: [
      "Önce onay kutusunu işaretlemeden Devam Et butonuna geçilememektedir.",
      "Küçük bir hatırlatma: Mavi butonun üzerindeki bilgilendirme yazısını okudum kutucuğuna dokunabilirsiniz.",
    ],
  },
  {
    stage: 3,
    subStep: "3. Aşama • 2 / 8",
    stageEnd: false,
    preserveScroll: true,
    image: "assets/images/step_07_bilgilendirme_onay.jpg",
    audio: "assets/audio/step_07_bilgilendirme_onay.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 94.1, left: 73.2, width: 24.0, height: 4.1 },
    introTitle: "İleri Adıma Geçiş",
    introText:
      "Onay kutusunu işaretlediniz. Şimdi sağ alt köşedeki mavi Devam Et butonuna dokunabilirsiniz.",
    successText: "Belge sahibi seçim ekranına geçtiniz.",
    hints: [
      "Onay kutusu zaten işaretli durumdadır. Şimdi sağ alt köşedeki mavi butona dokunabilirsiniz.",
      "Küçük bir hatırlatma: Sağ alt köşedeki Devam Et yazılı mavi kutuya dokunabilirsiniz.",
    ],
  },
  {
    stage: 3,
    subStep: "3. Aşama • 3 / 8",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_08_kimin_icin_bos.jpg",
    audio: "assets/audio/step_08_kimin_icin_bos.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 45.5, left: 6.4, width: 20.5, height: 5.5 },
    introTitle: "Belge Sahibi Seçimi",
    introText:
      "Belgeyi kendi adınıza düzenlemek için ortadaki kutuda yer alan Kendisi seçeneğine dokunabilirsiniz.",
    successText: "Kendisi seçeneğini işaretlediniz.",
    hints: [
      "Önce belgeyi kimin için alacağınızı seçerek ilerleyebilirsiniz.",
      "Küçük bir hatırlatma: Ortadaki kutuda yazan Kendisi seçeneğinin üzerine dokunabilirsiniz.",
    ],
  },
  {
    stage: 3,
    subStep: "3. Aşama • 4 / 8",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_09_kimin_icin_kendisi.jpg",
    audio: "assets/audio/step_09_kimin_icin_kendisi.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 59.3, left: 73.1, width: 24.2, height: 5.4 },
    introTitle: "Seçimi Onaylama",
    introText:
      "Seçiminizi onaylamak için sağ alt köşedeki mavi Devam Et butonuna dokunabilirsiniz.",
    successText:
      "Kimlik bilgilerinizin yer aldığı sorgulama formuna ulaştınız.",
    hints: [
      "Kendisi seçeneği işaretlendi. Şimdi mavi Devam Et butonuna dokunabilirsiniz.",
      "Küçük bir hatırlatma: Seçim kutusunun sağ altındaki mavi Devam Et butonuna dokunabilirsiniz.",
    ],
  },
  {
    stage: 3,
    subStep: "3. Aşama • 5 / 8",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_10_form_bos.jpg",
    audio: "assets/audio/step_10_form_bos.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 76.5, left: 3.0, width: 93.9, height: 5.0 },
    introTitle: "Belge Veriliş Nedeni",
    introText:
      "Belgeyi ne amaçla kullanacağınızı belirtmek için en alttaki Seçiniz kutusuna dokunabilirsiniz.",
    successText: "Veriliş nedeni listesini açtınız.",
    hints: [
      "Sorgula butonuna geçmeden önce belgenin neden verileceğini seçebilirsiniz.",
      "Küçük bir hatırlatma: Ekranın alt kısmındaki Seçiniz kutusuna dokunabilirsiniz.",
    ],
  },
  {
    stage: 3,
    subStep: "3. Aşama • 6 / 8",
    stageEnd: false,
    preserveScroll: true,
    image: "assets/images/step_10b_form_secme.jpg",
    audio: "assets/audio/step_10b_form_secme.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 66.4, left: 6.9, width: 86.0, height: 7.1 },
    introTitle: "Kişi Talebi Seçimi",
    introText:
      "Bireysel kullanımınız için açılan listeden en alttaki Kişi Talebi seçeneğine dokunabilirsiniz.",
    successText: "Belge nedeni Kişi Talebi olarak seçildi.",
    hints: [
      "Açılan beyaz listeden belgenin veriliş nedenini seçebilirsiniz.",
      "Küçük bir hatırlatma: Listenin en alt satırındaki Kişi Talebi yazısına dokunabilirsiniz.",
    ],
  },
  {
    stage: 3,
    subStep: "3. Aşama • 7 / 8",
    stageEnd: false,
    preserveScroll: true,
    image: "assets/images/step_11_form_dolu.jpg",
    audio: "assets/audio/step_11_form_dolu.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 84.7, left: 74.2, width: 23.1, height: 4.1 },
    introTitle: "Belgeyi Oluşturma",
    introText:
      "Seçiminiz tamamlandı. Belgenizi oluşturmak için sağ alttaki mavi Sorgula butonuna dokunabilirsiniz.",
    successText: "İkametgâh belgeniz sistem tarafından hazırlandı.",
    hints: [
      "Form dolduruldu. Şimdi sağ alt köşedeki mavi butona dokunarak belgenizi oluşturabilirsiniz.",
      "Küçük bir hatırlatma: Sağ altta Sorgula yazan mavi butona dokunabilirsiniz.",
    ],
  },
  {
    stage: 3,
    subStep: "3. Aşama • 8 / 8",
    stageEnd: true,
    preserveScroll: false,
    image: "assets/images/step_12_belge_sonuc.jpg",
    audio: "assets/audio/step_12_belge_sonuc.mp3",
    isAutofill: false,
    isPdfStep: true,
    delay: 500,
    hotspot: { top: 51.4, left: 8.5, width: 39.0, height: 5.3 },
    introTitle: "Belgeyi Görüntüleme",
    introText:
      "Hazırlanan belgenizi ekranda incelemek için mavi PDF Dosyasını Aç butonuna dokunabilirsiniz.",
    successText:
      "3. Aşamayı tamamladınız ve ikametgâh belgenizi görüntülediniz.",
    hints: [
      "Belgeyi açmak için ortadaki kutunun içindeki mavi butona dokunabilirsiniz.",
      "Küçük bir hatırlatma: PDF Dosyasını Aç yazılı mavi butona dokunabilirsiniz.",
    ],
  },

  /* -------------------- 4. AŞAMA (4 ADIM) -------------------- */
  {
    stage: 4,
    subStep: "4. Aşama • 1 / 4",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_12_belge_sonuc.jpg",
    audio: "assets/audio/step_12b_hizmeti_kapat.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 8.5, left: 57.1, width: 26.9, height: 4.4 },
    introTitle: "Hizmeti Kapatma",
    introText:
      "Belgenizi incelediniz. Şimdi güvenli çıkış yapmadan önce üstteki Hizmeti Kapat butonuna dokunabilirsiniz.",
    successText: "Hizmet ekranını kapattınız.",
    hints: [
      "Çıkış menüsüne dönmek için üst kısımdaki gri butonlara bakabilirsiniz.",
      "Küçük bir hatırlatma: Sağ üst tarafa yakın duran Hizmeti Kapat butonuna dokunabilirsiniz.",
    ],
  },
  {
    stage: 4,
    subStep: "4. Aşama • 2 / 4",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_05_arama_sonuc.jpg",
    audio: "assets/audio/step_12c_profilim_sec.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 92.6, left: 75.9, width: 23.0, height: 7.1 },
    introTitle: "Profilim Bölümünü Açma",
    introText:
      "Çıkış düğmesine ulaşmak için ekranın sağ alt köşesindeki Profilim simgesine dokunabilirsiniz.",
    successText: "Profilim sayfasını açtınız.",
    hints: [
      "Güvenli çıkış simgesi Profilim sayfasında yer almaktadır.",
      "Küçük bir hatırlatma: En alt çubuğun en sağındaki Profilim simgesine dokunabilirsiniz.",
    ],
  },
  {
    stage: 4,
    subStep: "4. Aşama • 3 / 4",
    stageEnd: false,
    preserveScroll: false,
    image: "assets/images/step_13_profilim.jpg",
    audio: "assets/audio/step_13_profilim.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 1.5, left: 89.8, width: 7.7, height: 4.1 },
    introTitle: "Güvenli Çıkış Simgesi",
    introText:
      "Kişisel güvenliğiniz için işleminiz bittiğinde hesabınızdan çıkış yapmanız önemlidir. Sağ üst köşedeki kapatma simgesine dokunabilirsiniz.",
    successText: "Çıkış onay penceresi ekrana geldi.",
    hints: [
      "Hesabınızı güvenle kapatmak için ekranın en üst sağ köşesine bakabilirsiniz.",
      "Küçük bir hatırlatma: Sağ üst köşedeki kapatma simgesine dokunabilirsiniz.",
    ],
  },
  {
    stage: 4,
    subStep: "4. Aşama • 4 / 4",
    stageEnd: true,
    preserveScroll: false,
    image: "assets/images/step_14_cikis_onay.jpg",
    audio: "assets/audio/step_14_cikis_onay.mp3",
    isAutofill: false,
    delay: 600,
    hotspot: { top: 54.4, left: 67.2, width: 20.8, height: 3.5 },
    introTitle: "Çıkışı Onaylama",
    introText:
      "Son adım olarak açılan penceredeki mavi Çıkış Yap yazısına dokunarak oturumunuzu güvenle kapatabilirsiniz.",
    successText: "4. Aşamayı tamamladınız ve oturumunuzu güvenle kapattınız.",
    hints: [
      "Çıkış işlemini tamamlamak için pencerenin sağ altındaki yazıya dokunabilirsiniz.",
      "Küçük bir hatırlatma: İptal yazısının sağındaki mavi Çıkış Yap butonuna dokunabilirsiniz.",
    ],
  },
];

/* =========================================================
   UYGULAMA DURUMU, ÇAKIŞMASIZ SES YÖNETİMİ VE EFEKTLER
========================================================= */
let currentMode = "tutorial";
let currentStepIndex = 0;
let maxUnlockedStage = 1;
let wrongAttempts = 0;
let isTransitioning = false;
let tutorialCompleted = false;

let audioEnabled = true;
let audioSpeed = 1.0;
let modalUnlockTimer = null;
let inactivityTimer = null;

const INACTIVITY_TIMEOUT_MS = 20000;
const voicePlayer = document.getElementById("voice-player");
let audioCtx = null;

function stopAllVoiceAudio() {
  clearTimeout(modalUnlockTimer);
  voicePlayer.onended = null;
  voicePlayer.onerror = null;
  voicePlayer.pause();
  try {
    voicePlayer.currentTime = 0;
  } catch (e) {
    // Kaynak henüz yüklenmemişse yoksay
  }
}

function playVoiceTrack(src, onEndedCallback = null, fallbackTimeoutMs = 0) {
  stopAllVoiceAudio();

  if (!audioEnabled) {
    if (typeof onEndedCallback === "function" && fallbackTimeoutMs > 0) {
      modalUnlockTimer = setTimeout(onEndedCallback, fallbackTimeoutMs);
    }
    return;
  }

  voicePlayer.src = src;
  voicePlayer.playbackRate = audioSpeed;

  if (typeof onEndedCallback === "function") {
    voicePlayer.onended = onEndedCallback;
    voicePlayer.onerror = () => {
      if (fallbackTimeoutMs > 0) {
        modalUnlockTimer = setTimeout(onEndedCallback, fallbackTimeoutMs);
      }
    };
  }

  voicePlayer.play().catch(() => {
    if (typeof onEndedCallback === "function" && fallbackTimeoutMs > 0) {
      modalUnlockTimer = setTimeout(onEndedCallback, fallbackTimeoutMs);
    }
  });
}

function playSoundEffect(type) {
  if (!audioEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "success") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.12);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.38);
    } else {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.linearRampToValueAtTime(195, now + 0.2);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  } catch (e) {
    // Ses bağlamı engellenirse sessiz devam et
  }
}

/* =========================================================
   BAĞIMSIZ UYGULAMA: 20 SANİYE HAREKETSİZLİK SAYACI
========================================================= */
function clearInactivityTimer() {
  clearTimeout(inactivityTimer);
  inactivityTimer = null;
}

function isAnyModalOpen() {
  const modalIds = [
    "info-modal",
    "settings-modal",
    "step-intro-modal",
    "pdf-modal",
    "summary-modal",
  ];
  return modalIds.some((id) => {
    const el = document.getElementById(id);
    return el && !el.classList.contains("hidden");
  });
}

function resetInactivityTimer() {
  clearInactivityTimer();

  const playActive = document
    .getElementById("screen-sim-play")
    .classList.contains("active");

  if (
    currentMode !== "simulation" ||
    !playActive ||
    isTransitioning ||
    isAnyModalOpen()
  ) {
    return;
  }

  inactivityTimer = setTimeout(() => {
    if (
      currentMode === "simulation" &&
      document.getElementById("screen-sim-play").classList.contains("active") &&
      !isTransitioning &&
      !isAnyModalOpen()
    ) {
      handleWrongClick();
    }
  }, INACTIVITY_TIMEOUT_MS);
}

/* =========================================================
   AYARLAR KONTROLLERİ
========================================================= */
function syncSettingsUI() {
  const audioBtns = [
    document.getElementById("setup-audio-btn"),
    document.getElementById("modal-audio-btn"),
    document.getElementById("modal-inline-audio-btn"),
  ];
  audioBtns.forEach((btn) => {
    if (!btn) return;
    btn.classList.toggle("active", audioEnabled);
    btn.innerHTML = audioEnabled
      ? `<svg class="icon-sm"><use href="#icon-volume-on"></use></svg><span>Ses Açık</span>`
      : `<svg class="icon-sm"><use href="#icon-volume-off"></use></svg><span>Ses Kapalı</span>`;
  });

  const replayBtn = document.getElementById("modal-replay-audio-btn");
  if (replayBtn) {
    replayBtn.classList.toggle("hidden", !audioEnabled);
  }

  document
    .getElementById("setup-speed-slow")
    .classList.toggle("active", audioSpeed === 0.85);
  document
    .getElementById("setup-speed-normal")
    .classList.toggle("active", audioSpeed === 1.0);
  document
    .getElementById("modal-speed-slow")
    .classList.toggle("active", audioSpeed === 0.85);
  document
    .getElementById("modal-speed-normal")
    .classList.toggle("active", audioSpeed === 1.0);

  const isLarge = document.body.classList.contains("font-large");
  document
    .getElementById("setup-font-normal")
    .classList.toggle("active", !isLarge);
  document
    .getElementById("setup-font-large")
    .classList.toggle("active", isLarge);
  document
    .getElementById("modal-font-normal")
    .classList.toggle("active", !isLarge);
  document
    .getElementById("modal-font-large")
    .classList.toggle("active", isLarge);
}

function toggleAudioSetting() {
  audioEnabled = !audioEnabled;
  if (!audioEnabled) {
    stopAllVoiceAudio();
  }
  syncSettingsUI();
}

function setAudioSpeed(speed) {
  audioSpeed = speed;
  voicePlayer.playbackRate = speed;
  syncSettingsUI();
}

function setFontSize(size) {
  document.body.classList.toggle("font-large", size === "large");
  syncSettingsUI();
}

function playPreviewAudio() {
  if (!audioEnabled) {
    showInfoModal(
      "Ses Kapalı",
      "Örnek sesi dinlemek için önce yukarıdan Ses Açık seçeneğini etkinleştirebilirsiniz.",
      "Anladım",
    );
    return;
  }
  playVoiceTrack("assets/audio/intro_kullanim.mp3");
}

/* =========================================================
   SAYFA GEÇİŞLERİ VE SESLİ BİLGİLENDİRME / GİZLİLİK UYARISI
========================================================= */
function switchScreen(screenId) {
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function goToHome() {
  clearInactivityTimer();
  stopAllVoiceAudio();
  hideAllModals();
  hideScrollHint();
  hideGentleToast();
  switchScreen("screen-home");
}

function goToSetup() {
  syncSettingsUI();
  switchScreen("screen-setup");
}

function confirmSetupAndProceed() {
  stopAllVoiceAudio();
  showInfoModal(
    "Ayarlar Kaydedildi",
    "Öğrenme sırasında dilediğiniz zaman sağ üst köşedeki ayarlar simgesine dokunarak bu ayarları değiştirebilirsiniz.",
    "Devam Et",
    () => {
      showPrivacyWarningModal();
    },
  );
}

function showPrivacyWarningModal() {
  showInfoModal(
    "Kişisel Bilgilerinizi Koruyunuz",
    "Bu kullanım kılavuzunda güvenliğiniz için Ahmet Yılmaz adlı örnek bir profil yer almaktadır. Gerçek hayatta T.C. Kimlik Numaranızı ve e-Devlet şifrenizi kimseyle paylaşmayınız.",
    "Anladım",
    () => {
      stopAllVoiceAudio();
      switchScreen("screen-sim-menu");
    },
  );

  const btn = document.getElementById("info-modal-btn");
  const waitNote = document.getElementById("info-wait-note");
  btn.classList.add("hidden");
  waitNote.classList.remove("hidden");

  const revealConfirmButton = () => {
    waitNote.classList.add("hidden");
    btn.classList.remove("hidden");
  };

  playVoiceTrack(
    "assets/audio/bilgilendirme_gizlilik.mp3",
    revealConfirmButton,
    5000,
  );
}

function returnToSimMenu() {
  clearInactivityTimer();
  stopAllVoiceAudio();
  hideAllModals();
  hideScrollHint();
  hideGentleToast();
  switchScreen("screen-sim-menu");
}

function showClosingScreen() {
  clearInactivityTimer();
  stopAllVoiceAudio();
  hideAllModals();
  hideScrollHint();
  hideGentleToast();
  switchScreen("screen-closing");
}

/* =========================================================
   AYARLAR MODALI (ADIMI SIFIRLAMADAN AÇILIR)
========================================================= */
function openSettingsModal() {
  clearInactivityTimer();
  stopAllVoiceAudio();
  syncSettingsUI();
  document.getElementById("settings-modal").classList.remove("hidden");
}

function closeSettingsModal() {
  document.getElementById("settings-modal").classList.add("hidden");
  if (
    !document.getElementById("step-intro-modal").classList.contains("hidden")
  ) {
    handleStepModalAudioAndTimer(STEPS[currentStepIndex]);
  } else {
    resetInactivityTimer();
  }
}

/* =========================================================
   KULLANIM KILAVUZU ANA MENÜSÜ VE KİLİT YÖNETİMİ
========================================================= */
function handleIndependentModeClick() {
  if (!tutorialCompleted) {
    showInfoModal(
      "Bu Bölüm Henüz Kilitli",
      "Bağımsız Uygulama bölümünü açabilmek için lütfen önce Rehberli Eğitim seçeneğini tamamlayınız.",
      "Anladım",
    );
    return;
  }
  startSimulationMode("simulation");
}

function unlockIndependentMode() {
  tutorialCompleted = true;
  const btn = document.getElementById("btn-mode-independent");
  const badge = document.getElementById("independent-lock-badge");
  btn.classList.remove("locked");
  badge.className = "status-open";
  badge.innerHTML = `<svg class="icon-xs"><use href="#icon-check"></use></svg> Açık`;
}

function startSimulationMode(mode) {
  currentMode = mode;
  currentStepIndex = 0;
  clearInactivityTimer();
  stopAllVoiceAudio();
  hideAllModals();
  hideScrollHint();
  hideGentleToast();
  switchScreen("screen-sim-play");
  loadStep(0);
}

/* =========================================================
   4 AŞAMALI İLERLEME ÇUBUĞU, AŞAMA GEÇİŞİ VE ADIM YÜKLEME
========================================================= */
function update4StageProgressBar(currentStage) {
  if (currentStage > maxUnlockedStage) {
    maxUnlockedStage = currentStage;
  }

  const pills = document.querySelectorAll("#play-progress-bar .prog-pill");
  pills.forEach((pill) => {
    const st = Number(pill.getAttribute("data-stage"));
    pill.classList.remove("active", "done", "unlocked");

    if (st < currentStage) {
      pill.classList.add("done");
      pill.disabled = false;
    } else if (st === currentStage) {
      pill.classList.add("active");
      pill.disabled = false;
    } else if (st <= maxUnlockedStage) {
      pill.classList.add("unlocked");
      pill.disabled = false;
    } else {
      pill.disabled = true;
    }
  });
}

function jumpToStage(targetStage) {
  if (isTransitioning || targetStage > maxUnlockedStage) return;

  const targetIndex = STEPS.findIndex((s) => s.stage === targetStage);
  if (targetIndex === -1) return;

  clearInactivityTimer();
  stopAllVoiceAudio();
  hideAllModals();
  hideScrollHint();
  hideGentleToast();

  currentStepIndex = targetIndex;
  loadStep(currentStepIndex);
}

function loadStep(index) {
  const step = STEPS[index];
  wrongAttempts = 0;
  isTransitioning = false;
  clearInactivityTimer();
  hideScrollHint();
  hideGentleToast();

  const scrollArea = document.getElementById("simScrollArea");
  if (scrollArea && !step.preserveScroll) {
    scrollArea.scrollTop = 0;
  }

  document.getElementById("current-stage-heading").textContent =
    STAGE_TITLES[step.stage];
  update4StageProgressBar(step.stage);

  const imgEl = document.getElementById("step-image");
  imgEl.onload = () => {
    updateScrollHintVisibility();
  };
  imgEl.src = step.image;

  const hotspot = document.getElementById("target-hotspot");
  hotspot.style.top = `${step.hotspot.top}%`;
  hotspot.style.left = `${step.hotspot.left}%`;
  hotspot.style.width = `${step.hotspot.width}%`;
  hotspot.style.height = `${step.hotspot.height}%`;

  document.getElementById("autofill-banner").classList.add("hidden");

  if (currentMode === "tutorial") {
    hotspot.classList.add("highlighted");
    openStepIntroModal(step);
  } else {
    hotspot.classList.remove("highlighted");
    resetInactivityTimer();
  }
}

/* =========================================================
   MOD 1: ÜSTTEN AÇILIP ÜSTE KAPANAN KAYDIRMA İŞARETİ
========================================================= */
function updateScrollHintVisibility() {
  const hintCard = document.getElementById("scroll-hint-overlay");
  const arrowUse = document.querySelector("#scroll-direction-arrow use");
  const labelEl = document.getElementById("scroll-hint-label");

  const introModalOpen = !document
    .getElementById("step-intro-modal")
    .classList.contains("hidden");
  const playActive = document
    .getElementById("screen-sim-play")
    .classList.contains("active");

  if (
    currentMode !== "tutorial" ||
    !playActive ||
    introModalOpen ||
    isTransitioning
  ) {
    hideScrollHint();
    return;
  }

  const container = document.getElementById("simScrollArea");
  const hotspot = document.getElementById("target-hotspot");
  if (!container || !hotspot) {
    hideScrollHint();
    return;
  }

  const cRect = container.getBoundingClientRect();
  const hRect = hotspot.getBoundingClientRect();
  if (hRect.height === 0) {
    hideScrollHint();
    return;
  }

  const isAboveViewport = hRect.top < cRect.top + 2;
  const isBelowViewport = hRect.bottom > cRect.bottom - 2;

  if (isBelowViewport) {
    arrowUse.setAttribute("href", "#icon-arrow-down");
    labelEl.textContent = "Aşağı kaydırınız";
    hintCard.classList.add("visible");
    hintCard.setAttribute("aria-hidden", "false");
  } else if (isAboveViewport) {
    arrowUse.setAttribute("href", "#icon-arrow-up");
    labelEl.textContent = "Yukarı kaydırınız";
    hintCard.classList.add("visible");
    hintCard.setAttribute("aria-hidden", "false");
  } else {
    hideScrollHint();
  }
}

function hideScrollHint() {
  const hintCard = document.getElementById("scroll-hint-overlay");
  if (hintCard) {
    hintCard.classList.remove("visible");
    hintCard.setAttribute("aria-hidden", "true");
  }
}

const simScrollAreaEl = document.getElementById("simScrollArea");
simScrollAreaEl.addEventListener("scroll", () => {
  updateScrollHintVisibility();
  resetInactivityTimer();
});
simScrollAreaEl.addEventListener(
  "touchstart",
  () => {
    resetInactivityTimer();
  },
  { passive: true },
);
window.addEventListener("resize", updateScrollHintVisibility);

/* =========================================================
   REHBERLİ EĞİTİM: ADIM BAŞI TALİMAT POP-UP'I VE SES TEKRARI
========================================================= */
function openStepIntroModal(step) {
  const modal = document.getElementById("step-intro-modal");
  document.getElementById("step-intro-badge").textContent = step.subStep;
  document.getElementById("step-intro-title").textContent = step.introTitle;
  document.getElementById("step-intro-desc").textContent = step.introText;

  syncSettingsUI();
  hideScrollHint();
  modal.classList.remove("hidden");
  handleStepModalAudioAndTimer(step);
}

function handleStepModalAudioAndTimer(step) {
  const continueBtn = document.getElementById("step-intro-continue-btn");
  const waitNote = document.getElementById("step-wait-note");

  continueBtn.classList.add("hidden");
  waitNote.classList.remove("hidden");

  const revealContinueButton = () => {
    waitNote.classList.add("hidden");
    continueBtn.classList.remove("hidden");
  };

  playVoiceTrack(step.audio, revealContinueButton, 2000);
}

function replayStepIntroAudio() {
  if (!audioEnabled) return;
  handleStepModalAudioAndTimer(STEPS[currentStepIndex]);
}

function toggleAudioInStepModal() {
  toggleAudioSetting();
  handleStepModalAudioAndTimer(STEPS[currentStepIndex]);
}

function closeStepIntroModal() {
  stopAllVoiceAudio();
  document.getElementById("step-intro-modal").classList.add("hidden");
  updateScrollHintVisibility();
}

/* =========================================================
   DOĞRU VE YANLIŞ DOKUNMA YÖNETİMİ (KESİNTİSİZ SES GEÇİŞİ)
========================================================= */
function handleCorrectClick() {
  if (isTransitioning) return;
  isTransitioning = true;
  clearInactivityTimer();
  hideScrollHint();

  const wasWarningPlaying =
    !voicePlayer.paused && !voicePlayer.ended && voicePlayer.currentTime > 0;
  stopAllVoiceAudio();
  hideGentleToast();

  const step = STEPS[currentStepIndex];
  const acousticGap = wasWarningPlaying ? 380 : 0;

  setTimeout(() => {
    playSoundEffect("success");

    if (step.isAutofill) {
      document.getElementById("autofill-banner").classList.remove("hidden");
    }

    setTimeout(() => {
      document.getElementById("autofill-banner").classList.add("hidden");

      if (step.isPdfStep) {
        document.getElementById("pdf-modal").classList.remove("hidden");
        return;
      }

      afterStepCompleted(step);
    }, step.delay);
  }, acousticGap);
}

function finishPdfPreview() {
  document.getElementById("pdf-modal").classList.add("hidden");
  afterStepCompleted(STEPS[currentStepIndex]);
}

function afterStepCompleted(step) {
  if (currentMode === "tutorial") {
    const isLast = currentStepIndex === STEPS.length - 1;
    showSuccessModal(
      step.successText,
      isLast ? "Özeti Gör" : "Sonraki Adım",
      () => {
        if (isLast) {
          showTutorialSummary();
        } else {
          currentStepIndex++;
          loadStep(currentStepIndex);
        }
      },
    );
  } else {
    if (step.stageEnd) {
      const isLast = currentStepIndex === STEPS.length - 1;
      showSuccessModal(
        STAGE_REWARD_TEXTS[step.stage],
        isLast ? "Sonucu Gör" : "Sonraki Aşama",
        () => {
          if (isLast) {
            showClosingScreen();
          } else {
            currentStepIndex++;
            loadStep(currentStepIndex);
          }
        },
      );
    } else {
      currentStepIndex++;
      loadStep(currentStepIndex);
    }
  }
}

/* Nazik Pop-up Mesaj + Çakışmasız Otomatik Uyarı Sesi */
function showGentleToast(message, warningAudioSrc) {
  const toast = document.getElementById("gentle-toast");
  document.getElementById("gentle-toast-text").textContent = message;
  toast.classList.remove("hidden");

  if (warningAudioSrc) {
    playVoiceTrack(warningAudioSrc);
  }
  resetInactivityTimer();
}

function hideGentleToast() {
  const toast = document.getElementById("gentle-toast");
  if (toast) toast.classList.add("hidden");
  stopAllVoiceAudio();
  resetInactivityTimer();
}

function handleWrongClick() {
  if (isTransitioning) return;

  clearInactivityTimer();
  stopAllVoiceAudio();
  playSoundEffect("error");

  const step = STEPS[currentStepIndex];

  if (currentMode === "tutorial") {
    showGentleToast(
      "Endişelenmeyiniz, burası güvenli bir deneme alanıdır. İlerlemek için turuncu çerçeve ile işaretlenen alana dokunabilirsiniz.",
      "assets/audio/uyari_rehberli.mp3",
    );
    return;
  }

  wrongAttempts++;
  if (wrongAttempts === 1) {
    showGentleToast(step.hints[0], "assets/audio/uyari_bagimsiz.mp3");
  } else if (wrongAttempts === 2) {
    showGentleToast(step.hints[1], "assets/audio/uyari_bagimsiz.mp3");
  } else {
    showGentleToast(
      "Endişelenmeyiniz, dokunmanız gereken alanı turuncu çerçeve ile gösterdik. İşaretli alana dokunarak devam edebilirsiniz.",
      "assets/audio/uyari_bagimsiz.mp3",
    );
    document.getElementById("target-hotspot").classList.add("highlighted");
  }
}

/* =========================================================
   REHBERLİ EĞİTİM ÖZET EKRANI VE KİLİT AÇMA BİLDİRİMİ
========================================================= */
function showTutorialSummary() {
  clearInactivityTimer();
  document.getElementById("summary-modal").classList.remove("hidden");
}

function finishAndReturnSimMenu() {
  document.getElementById("summary-modal").classList.add("hidden");
  const wasLocked = !tutorialCompleted;

  if (currentMode === "tutorial" && wasLocked) {
    unlockIndependentMode();
    switchScreen("screen-sim-menu");
    showSuccessModal(
      "Rehberli eğitimi tamamladığınız için Bağımsız Uygulama bölümü kullanıma açıldı. Şimdi kendinizi deneyebilirsiniz.",
      "Tamam",
    );
  } else {
    switchScreen("screen-sim-menu");
  }
}

/* =========================================================
   MODAL GÖSTERİM FONKSİYONLARI
========================================================= */
function showInfoModal(title, text, btnLabel, onConfirm = null) {
  clearInactivityTimer();
  const modal = document.getElementById("info-modal");
  const box = document.getElementById("info-modal-box");
  const tag = document.getElementById("info-modal-tag");
  const titleEl = document.getElementById("info-modal-title");
  const waitNote = document.getElementById("info-wait-note");
  const btn = document.getElementById("info-modal-btn");

  box.classList.remove("warning-mode");
  tag.classList.remove("hidden");
  tag.textContent = "Bilgilendirme";
  tag.className = "manual-tag";

  titleEl.textContent = title;
  titleEl.className = "modal-title-center";
  document.getElementById("info-modal-text").textContent = text;

  waitNote.classList.add("hidden");
  btn.classList.remove("hidden");
  btn.textContent = btnLabel;
  btn.onclick = () => {
    stopAllVoiceAudio();
    modal.classList.add("hidden");
    if (typeof onConfirm === "function") {
      onConfirm();
    } else {
      resetInactivityTimer();
    }
  };

  modal.classList.remove("hidden");
}

function showSuccessModal(text, btnLabel, onConfirm = null) {
  clearInactivityTimer();
  const modal = document.getElementById("info-modal");
  const box = document.getElementById("info-modal-box");
  const tag = document.getElementById("info-modal-tag");
  const titleEl = document.getElementById("info-modal-title");
  const waitNote = document.getElementById("info-wait-note");
  const btn = document.getElementById("info-modal-btn");

  box.classList.remove("warning-mode");
  tag.classList.add("hidden");

  titleEl.textContent = "Tebrikler!";
  titleEl.className = "modal-title-center success-heading";
  document.getElementById("info-modal-text").textContent = text;

  waitNote.classList.add("hidden");
  btn.classList.remove("hidden");
  btn.textContent = btnLabel;
  btn.onclick = () => {
    stopAllVoiceAudio();
    modal.classList.add("hidden");
    if (typeof onConfirm === "function") {
      onConfirm();
    } else {
      resetInactivityTimer();
    }
  };

  modal.classList.remove("hidden");
}

function showSuccessModal(text, btnLabel, onConfirm = null) {
  clearInactivityTimer();
  const modal = document.getElementById("info-modal");
  const box = document.getElementById("info-modal-box");
  const tag = document.getElementById("info-modal-tag");
  const titleEl = document.getElementById("info-modal-title");

  box.classList.remove("warning-mode");
  tag.classList.add("hidden");

  titleEl.textContent = "Tebrikler!";
  titleEl.className = "modal-title-center success-heading";
  document.getElementById("info-modal-text").textContent = text;

  const btn = document.getElementById("info-modal-btn");
  btn.textContent = btnLabel;
  btn.onclick = () => {
    stopAllVoiceAudio();
    modal.classList.add("hidden");
    if (typeof onConfirm === "function") {
      onConfirm();
    } else {
      resetInactivityTimer();
    }
  };

  modal.classList.remove("hidden");
}

function hideAllModals() {
  document.getElementById("info-modal").classList.add("hidden");
  document.getElementById("settings-modal").classList.add("hidden");
  document.getElementById("step-intro-modal").classList.add("hidden");
  document.getElementById("pdf-modal").classList.add("hidden");
  document.getElementById("summary-modal").classList.add("hidden");
}

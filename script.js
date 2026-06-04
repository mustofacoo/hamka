function hamkaApp() {
  return {
    scrolled: false,
    mobileOpen: false,
    showLogin: false,
    showAdmin: false,
    loginPass: '',
    loginErr: '',
    adminTab: 'program',
    savedMsg: false,

    ADMIN_PASSWORD: 'hamka2025',

    programs: [],
    agendas: [],
    kontakData: {
      whatsapp: '6282131832711',
      instagram: 'hamka_ibka',
      email: 'info@hamka.id',
      alamat: 'Pesantren Ibnu Katsir, Jawa Timur',
      formLink: ''
    },

    newProg:   { nama: '', icon: '📖', deskripsi: '', link: '' },
    newAgenda: { judul: '', tanggal: '', keterangan: '', tipe: 'online' },

    defaultPrograms: [
      { id: 5,  nama: 'Reuni Alumni',            deskripsi: 'Sambang pondok, sambang asatidz, mempererat ikatan antar alumni.',             link: 'https://docs.google.com/forms/d/e/1FAIpQLSf_01jlQCb6U0nBpuOupDFQI0h227VvGu7pPPIlKHK-0WU65A/viewform' },
      { id: 1,  nama: 'Murojaah Mutqin',         deskripsi: 'Setoran hafalan dan murajaah bersama para alumni secara daring.',                link: 'https://forms.gle/RnRhf5ZMvyZe4p6w7' },
      { id: 3,  nama: 'Kajian Al-Qur\'an Bulanan', deskripsi: 'Kajian tafsir, tadabbur, dan ulumul Qur\'an bersama para asatidz.',           link: 'https://chat.whatsapp.com/GLqEhxsZyO22lXCz6nx86S?mode=gi_t' },
      { id: 6,  nama: 'Santunan & Program Sosial', deskripsi: 'Membantu alumni dan masyarakat yang membutuhkan melalui program sosial.',    link: '' },
      { id: 9,  nama: 'Alumni Membangun',         deskripsi: 'Infaq rutin alumni untuk mendukung pembangunan dan pengembangan pesantren.', link: 'https://docs.google.com/forms/d/e/1FAIpQLSfI9IAvkvl3A3WodJqKuiBXAFvo2jHEWL52q4-E0LAvzjWSrw/viewform?usp=dialog' },
    ],

    defaultAgendas: [
      { id: 1, judul: 'Kajian Bulanan Alumni',   tanggal: '2025-07-15', keterangan: 'Masjid Ibnu Katsir, pukul 19.30 WIB',           tipe: 'offline' },
      { id: 2, judul: 'Halaqah Akbar',           tanggal: '2025-07-20', keterangan: 'Via Zoom Meeting – link akan dikirim via WA',   tipe: 'online'  },
      { id: 3, judul: 'Seminar Nasional Alumni', tanggal: '2025-08-10', keterangan: 'Aula Pesantren Ibnu Katsir',                    tipe: 'offline' },
      { id: 4, judul: 'Reuni Akbar Alumni',      tanggal: '2025-12-20', keterangan: 'Pesantren Ibnu Katsir Pusat',                   tipe: 'offline' },
    ],

    init() {
      window.addEventListener('scroll', () => {
        this.scrolled = window.scrollY > 10;
      });

      const savedPrograms = localStorage.getItem('hamka_programs');
      this.programs = savedPrograms ? JSON.parse(savedPrograms) : [...this.defaultPrograms];

      const savedAgendas = localStorage.getItem('hamka_agendas');
      this.agendas = savedAgendas ? JSON.parse(savedAgendas) : [...this.defaultAgendas];

      const savedKontak = localStorage.getItem('hamka_kontak');
      if (savedKontak) this.kontakData = { ...this.kontakData, ...JSON.parse(savedKontak) };
    },

    handleKeydown(e) {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        if (!this.showAdmin) {
          this.showLogin = true;
          this.loginPass = '';
          this.loginErr  = '';
        }
      }
      if (e.key === 'Escape') {
        this.showLogin = false;
        this.showAdmin = false;
      }
    },

    doLogin() {
      if (this.loginPass === this.ADMIN_PASSWORD) {
        this.showLogin = false;
        this.showAdmin = true;
        this.loginPass = '';
        this.loginErr  = '';
      } else {
        this.loginErr = 'Password salah. Silakan coba lagi.';
      }
    },

    addProgram() {
      if (!this.newProg.nama.trim()) return;
      this.programs.push({ ...this.newProg, id: Date.now() });
      localStorage.setItem('hamka_programs', JSON.stringify(this.programs));
      this.newProg = { nama: '', icon: '📖', deskripsi: '', link: '' };
    },

    deleteProgram(id) {
      if (!confirm('Hapus program ini?')) return;
      this.programs = this.programs.filter(p => p.id !== id);
      localStorage.setItem('hamka_programs', JSON.stringify(this.programs));
    },

    addAgenda() {
      if (!this.newAgenda.judul.trim() || !this.newAgenda.tanggal) return;
      this.agendas.push({ ...this.newAgenda, id: Date.now() });
      this.agendas.sort((x, y) => new Date(x.tanggal) - new Date(y.tanggal));
      localStorage.setItem('hamka_agendas', JSON.stringify(this.agendas));
      this.newAgenda = { judul: '', tanggal: '', keterangan: '', tipe: 'online' };
    },

    deleteAgenda(id) {
      if (!confirm('Hapus agenda ini?')) return;
      this.agendas = this.agendas.filter(a => a.id !== id);
      localStorage.setItem('hamka_agendas', JSON.stringify(this.agendas));
    },

    saveKontak() {
      localStorage.setItem('hamka_kontak', JSON.stringify(this.kontakData));
      this.savedMsg = true;
      setTimeout(() => { this.savedMsg = false; }, 3000);
    },

    formatDay(dateStr) {
      if (!dateStr) return '--';
      return new Date(dateStr + 'T00:00:00').getDate();
    },

    formatMon(dateStr) {
      if (!dateStr) return '---';
      return new Date(dateStr + 'T00:00:00').toLocaleDateString('id-ID', { month: 'short' }).toUpperCase();
    }
  };
}
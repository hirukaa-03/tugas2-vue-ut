const { createApp, ref, computed, watch } = Vue;

createApp({
    setup() {
        // Data reactive - pastikan data dari dataBahanAjar.js tersedia
        const trackingDO = ref(trackingData || []);
        const formDO = ref({
            nim: '',
            nama: '',
            ekspedisi: '',
            paket: '',
            tanggalKirim: getTodayDate()
        });
        const detailPaketTerpilih = ref(null);
        const filterStatus = ref('');

        // Fungsi helper untuk mendapatkan tanggal hari ini
        function getTodayDate() {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            return `${yyyy}-${mm}-${dd}`;
        }

        // Computed Properties
        const nomorDOBaru = computed(() => {
            const tahun = new Date().getFullYear();
            
            // Cari DO terakhir untuk tahun ini
            const doTahunIni = trackingDO.value.filter(doItem => 
                doItem.nomorDO && doItem.nomorDO.startsWith(`DO${tahun}`)
            );
            
            if (doTahunIni.length === 0) {
                return `DO${tahun}-001`;
            }
            
            // Urutkan dan ambil yang terakhir
            const lastDO = doTahunIni.sort((a, b) => {
                const numA = parseInt(a.nomorDO.split('-')[1]) || 0;
                const numB = parseInt(b.nomorDO.split('-')[1]) || 0;
                return numB - numA;
            })[0];
            
            if (!lastDO || !lastDO.nomorDO) {
                return `DO${tahun}-001`;
            }
            
            const lastNumber = parseInt(lastDO.nomorDO.split('-')[1]) || 0;
            const nextNumber = (lastNumber + 1).toString().padStart(3, '0');
            return `DO${tahun}-${nextNumber}`;
        });

        const totalDO = computed(() => trackingDO.value.length);
        
        const doDiterima = computed(() => {
            return trackingDO.value.filter(doItem => doItem.status === 'Diterima').length;
        });
        
        const totalNilaiDO = computed(() => {
            return trackingDO.value.reduce((total, doItem) => {
                return total + (doItem.totalHarga || 0);
            }, 0);
        });

        const filteredTrackingDO = computed(() => {
            if (!filterStatus.value) {
                return trackingDO.value;
            }
            return trackingDO.value.filter(doItem => doItem.status === filterStatus.value);
        });

        // Methods
        const formatRupiah = (angka) => {
            if (!angka) return '0';
            return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        };

        const formatTanggal = (tanggal) => {
            if (!tanggal) return '-';
            try {
                const date = new Date(tanggal);
                return date.toLocaleDateString('id-ID', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            } catch (error) {
                return tanggal;
            }
        };

        const updateDetailPaket = () => {
            if (formDO.value.paket && paketList) {
                detailPaketTerpilih.value = paketList.find(
                    p => p.kode === formDO.value.paket
                );
            } else {
                detailPaketTerpilih.value = null;
            }
        };

        const tambahDO = () => {
            // Validasi
            if (!formDO.value.nim || !formDO.value.nama || !formDO.value.paket || !formDO.value.ekspedisi) {
                alert('Harap isi semua field yang wajib!');
                return;
            }

            const paketTerpilih = paketList ? 
                paketList.find(p => p.kode === formDO.value.paket) : 
                { harga: 0 };
            
            const newDO = {
                id: trackingDO.value.length > 0 
                    ? Math.max(...trackingDO.value.map(doItem => doItem.id)) + 1 
                    : 1,
                nomorDO: nomorDOBaru.value,
                nim: formDO.value.nim,
                nama: formDO.value.nama,
                ekspedisi: formDO.value.ekspedisi,
                paket: formDO.value.paket,
                tanggalKirim: formDO.value.tanggalKirim,
                totalHarga: paketTerpilih ? paketTerpilih.harga : 0,
                status: 'Proses'
            };

            trackingDO.value.push(newDO);
            resetFormDO();
            
            // Simpan ke localStorage
            try {
                localStorage.setItem('trackingDO', JSON.stringify(trackingDO.value));
            } catch (error) {
                console.error('Gagal menyimpan ke localStorage:', error);
            }
        };

        const updateStatus = (id, status) => {
            const index = trackingDO.value.findIndex(doItem => doItem.id === id);
            if (index !== -1) {
                trackingDO.value[index].status = status;
                try {
                    localStorage.setItem('trackingDO', JSON.stringify(trackingDO.value));
                } catch (error) {
                    console.error('Gagal menyimpan ke localStorage:', error);
                }
            }
        };

        const hapusDO = (id) => {
            if (confirm('Apakah Anda yakin ingin menghapus DO ini?')) {
                trackingDO.value = trackingDO.value.filter(doItem => doItem.id !== id);
                try {
                    localStorage.setItem('trackingDO', JSON.stringify(trackingDO.value));
                } catch (error) {
                    console.error('Gagal menyimpan ke localStorage:', error);
                }
            }
        };

        const resetFormDO = () => {
            formDO.value = {
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: '',
                tanggalKirim: getTodayDate()
            };
            detailPaketTerpilih.value = null;
        };

        // Watchers
        watch(trackingDO, (newValue) => {
            console.log('Data DO berubah:', newValue.length, 'items');
        }, { deep: true });

        watch(() => formDO.value.paket, (newValue) => {
            updateDetailPaket();
        });

        // Initialize from localStorage
        const loadFromLocalStorage = () => {
            try {
                const savedDO = localStorage.getItem('trackingDO');
                if (savedDO) {
                    const parsedData = JSON.parse(savedDO);
                    if (Array.isArray(parsedData)) {
                        trackingDO.value = parsedData;
                    }
                }
            } catch (error) {
                console.error('Gagal memuat data dari localStorage:', error);
                // Gunakan data default jika ada
                if (trackingData && Array.isArray(trackingData)) {
                    trackingDO.value = trackingData;
                }
            }
        };

        // Panggil saat inisialisasi
        loadFromLocalStorage();

        // Ensure paketList and ekspedisiList are defined
        const paketListRef = ref(paketList || []);
        const ekspedisiListRef = ref(ekspedisiList || []);

        return {
            // Data
            trackingDO,
            formDO,
            detailPaketTerpilih,
            filterStatus,
            
            // Lists
            paketList: paketListRef,
            ekspedisiList: ekspedisiListRef,
            
            // Computed
            nomorDOBaru,
            totalDO,
            doDiterima,
            totalNilaiDO,
            filteredTrackingDO,
            
            // Methods
            formatRupiah,
            formatTanggal,
            updateDetailPaket,
            tambahDO,
            updateStatus,
            hapusDO,
            resetFormDO
        };
    }
}).mount('#app');
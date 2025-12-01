const { createApp, ref, computed, watch } = Vue;

createApp({
    setup() {
        // Data reactive
        const bahanAjar = ref([...dataBahanAjar]);
        const filterUpbjj = ref('');
        const filterKategori = ref('');
        const filterStatus = ref('');
        const sortBy = ref('judul');
        const showForm = ref(false);
        const showReorderOnly = ref(false);
        const editMode = ref(false);
        const editingId = ref(null);

        // Form data
        const formData = ref({
            kode: '',
            judul: '',
            kategori: '',
            upbjj: '',
            lokasinak: '',
            qty: 0,
            safety: 0,
            catatanHTML: ''
        });

        // Computed Properties
        const filteredStok = computed(() => {
            let result = [...bahanAjar.value];

            // Filter UT Daerah
            if (filterUpbjj.value) {
                result = result.filter(item => item.upbjj === filterUpbjj.value);
            }

            // Filter Kategori (hanya jika UT Daerah dipilih)
            if (filterKategori.value) {
                result = result.filter(item => item.kategori === filterKategori.value);
            }

            // Filter Status
            if (filterStatus.value) {
                if (filterStatus.value === 'aman') {
                    result = result.filter(item => item.qty >= item.safety);
                } else if (filterStatus.value === 'menipis') {
                    result = result.filter(item => item.qty < item.safety && item.qty > 0);
                } else if (filterStatus.value === 'kosong') {
                    result = result.filter(item => item.qty === 0);
                } else if (filterStatus.value === 'reorder') {
                    result = result.filter(item => item.qty <= item.safety || item.qty === 0);
                }
            }

            // Filter re-order only
            if (showReorderOnly.value) {
                result = result.filter(item => item.qty <= item.safety);
            }

            // Sorting
            result.sort((a, b) => {
                if (sortBy.value === 'judul') {
                    return a.judul.localeCompare(b.judul);
                } else if (sortBy.value === 'kode') {
                    return a.kode.localeCompare(b.kode);
                } else if (sortBy.value === 'qty') {
                    return b.qty - a.qty;
                } else if (sortBy.value === 'qtyAsc') {
                    return a.qty - b.qty;
                }
                return 0;
            });

            return result;
        });

        // Dependent options untuk kategori
        const filteredKategoriList = computed(() => {
            if (!filterUpbjj.value) return kategoriList;
            
            const bahanDiDaerah = bahanAjar.value.filter(item => 
                item.upbjj === filterUpbjj.value
            );
            
            const kategoriUnik = [...new Set(bahanDiDaerah.map(item => item.kategori))];
            return kategoriUnik.length > 0 ? kategoriUnik : kategoriList;
        });

        // Counters
        const countAman = computed(() => {
            return bahanAjar.value.filter(item => item.qty >= item.safety).length;
        });

        const countMenipis = computed(() => {
            return bahanAjar.value.filter(item => 
                item.qty < item.safety && item.qty > 0
            ).length;
        });

        const countKosong = computed(() => {
            return bahanAjar.value.filter(item => item.qty === 0).length;
        });

        // Methods
        const getStatus = (item) => {
            if (item.qty >= item.safety) return 'aman';
            if (item.qty === 0) return 'kosong';
            return 'menipis';
        };

        const getStatusText = (item) => {
            const status = getStatus(item);
            switch(status) {
                case 'aman': return 'Aman';
                case 'menipis': return 'Menipis';
                case 'kosong': return 'Kosong';
                default: return '';
            }
        };

        const resetFilter = () => {
            filterUpbjj.value = '';
            filterKategori.value = '';
            filterStatus.value = '';
            sortBy.value = 'judul';
            showReorderOnly.value = false;
        };

        const toggleReorderView = () => {
            showReorderOnly.value = !showReorderOnly.value;
        };

        const tambahData = () => {
            // Validasi sederhana
            if (!formData.value.kode || !formData.value.judul) {
                alert('Kode dan Judul wajib diisi!');
                return;
            }

            const newItem = {
                id: bahanAjar.value.length > 0 
                    ? Math.max(...bahanAjar.value.map(item => item.id)) + 1 
                    : 1,
                ...formData.value
            };

            bahanAjar.value.push(newItem);
            resetForm();
            showForm.value = false;
        };

        const editData = (item) => {
            formData.value = { ...item };
            editMode.value = true;
            editingId.value = item.id;
            showForm.value = true;
        };

        const updateData = () => {
            const index = bahanAjar.value.findIndex(item => item.id === editingId.value);
            if (index !== -1) {
                bahanAjar.value[index] = { ...formData.value, id: editingId.value };
            }
            resetForm();
            showForm.value = false;
            editMode.value = false;
        };

        const hapusData = (id) => {
            if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
                bahanAjar.value = bahanAjar.value.filter(item => item.id !== id);
            }
        };

        const resetForm = () => {
            formData.value = {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasinak: '',
                qty: 0,
                safety: 0,
                catatanHTML: ''
            };
            editMode.value = false;
            editingId.value = null;
        };

        // Watchers
        watch(filterUpbjj, (newValue) => {
            // Reset kategori filter ketika UT Daerah berubah
            filterKategori.value = '';
        });

        watch(bahanAjar, (newValue) => {
            // Simpan perubahan ke localStorage
            localStorage.setItem('stokBahanAjar', JSON.stringify(newValue));
        }, { deep: true });

        // Initialize from localStorage
        const savedData = localStorage.getItem('stokBahanAjar');
        if (savedData) {
            bahanAjar.value = JSON.parse(savedData);
        }

        return {
            // Data
            bahanAjar,
            filterUpbjj,
            filterKategori,
            filterStatus,
            sortBy,
            showForm,
            showReorderOnly,
            formData,
            editMode,
            
            // Lists
            upbjjList,
            kategoriList,
            
            // Computed
            filteredStok,
            filteredKategoriList,
            countAman,
            countMenipis,
            countKosong,
            
            // Methods
            getStatus,
            getStatusText,
            resetFilter,
            toggleReorderView,
            tambahData,
            editData,
            updateData,
            hapusData,
            resetForm
        };
    }
}).mount('#app');
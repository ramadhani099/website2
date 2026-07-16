// --- LOGIKA SIDEBAR & MENU ---
function toggleSidebar() {
    document.getElementById("mySidebar").classList.toggle("open");
}

function switchMenu(menuName) {
    const sections = ['sectionDashboard', 'sectionInput', 'sectionData'];
    const btns = ['btnDashboard', 'btnInput', 'btnData'];

    sections.forEach(sec => document.getElementById(sec).style.display = 'none');
    btns.forEach(btn => document.getElementById(btn).classList.remove('active'));

    if (menuName === 'dashboard') {
        document.getElementById('sectionDashboard').style.display = 'block';
        document.getElementById('btnDashboard').classList.add('active');
        updateDashboard(); 
    } else if (menuName === 'input') {
        document.getElementById('sectionInput').style.display = 'block';
        document.getElementById('btnInput').classList.add('active');
    } else if (menuName === 'data') {
        document.getElementById('sectionData').style.display = 'block';
        document.getElementById('btnData').classList.add('active');
        document.getElementById('searchInput').value = '';
        renderTable(); 
    }
    
    document.getElementById("mySidebar").classList.remove("open");
}

// --- LOGIKA FORM KATEGORI (SEMBUNYIKAN KOLOM) ---
function toggleFormFields() {
    const isPenerbang = document.getElementById('catPenerbang').checked;
    const penerbangFields = document.querySelectorAll('.only-penerbang');
    
    penerbangFields.forEach(field => {
        field.style.display = isPenerbang ? 'flex' : 'none';
    });
}

// --- LOGIKA DATA UTAMA ---
let personnelData = JSON.parse(localStorage.getItem('personnelList')) || [];

const form = document.getElementById('personnelForm');
const editIndexInput = document.getElementById('editIndex');
const submitBtn = document.getElementById('submitBtn');

function updateDashboard() {
    const totalPersonil = personnelData.length;
    const totalPenerbang = personnelData.filter(p => p.kategori === 'Penerbang').length;
    const totalNonPenerbang = personnelData.filter(p => p.kategori === 'Non Penerbang').length;

    document.getElementById('totalPersonil').textContent = totalPersonil;
    document.getElementById('totalPenerbang').textContent = totalPenerbang;
    document.getElementById('totalNonPenerbang').textContent = totalNonPenerbang;
}

function renderTable(dataToRender = personnelData) {
    const tbodyPenerbang = document.getElementById('tbodyPenerbang');
    const tbodyNonPenerbang = document.getElementById('tbodyNonPenerbang');
    
    tbodyPenerbang.innerHTML = '';
    tbodyNonPenerbang.innerHTML = '';
    
    let countP = 1, countNP = 1;

    dataToRender.forEach((person) => {
        const originalIndex = personnelData.indexOf(person); 
        const row = document.createElement('tr');
        
        if (person.kategori === 'Penerbang') {
            row.innerHTML = `
                <td>${countP++}</td>
                <td>${person.nama}</td><td>${person.pangkat}</td><td>${person.nrp}</td>
                <td>${person.jabatan}</td><td>${person.satuan}</td><td>${person.kualifikasi}</td>
                <td>${person.typeRating1}</td><td>${person.jamTerbang1}</td>
                <td>${person.typeRating2}</td><td>${person.jamTerbang2}</td>
                <td>${person.typeRating3}</td><td>${person.jamTerbang3}</td>
                <td>${person.expiredMedex}</td><td>${person.keterangan}</td>
                <td class="action-btns">
                    <button class="btn-edit" onclick="editData(${originalIndex})">Edit</button>
                    <button class="btn-delete" onclick="deleteData(${originalIndex})">Hapus</button>
                </td>
            `;
            tbodyPenerbang.appendChild(row);
        } else {
            row.innerHTML = `
                <td>${countNP++}</td>
                <td>${person.nama}</td><td>${person.pangkat}</td><td>${person.nrp}</td>
                <td>${person.jabatan}</td><td>${person.satuan}</td><td>${person.kualifikasi}</td>
                <td>${person.typeRating1}</td><td>${person.typeRating2}</td><td>${person.typeRating3}</td>
                <td>${person.keterangan}</td>
                <td class="action-btns">
                    <button class="btn-edit" onclick="editData(${originalIndex})">Edit</button>
                    <button class="btn-delete" onclick="deleteData(${originalIndex})">Hapus</button>
                </td>
            `;
            tbodyNonPenerbang.appendChild(row);
        }
    });

    if (countP === 1) tbodyPenerbang.innerHTML = '<tr><td colspan="16" style="text-align:center;">Tidak ada data Penerbang</td></tr>';
    if (countNP === 1) tbodyNonPenerbang.innerHTML = '<tr><td colspan="12" style="text-align:center;">Tidak ada data Non Penerbang</td></tr>';
}

function searchData() {
    const keyword = document.getElementById('searchInput').value.toLowerCase();
    if (keyword === '') {
        renderTable(personnelData);
    } else {
        const filteredData = personnelData.filter(person => {
            // Gabungkan semua nilai (values) dari objek menjadi satu teks panjang untuk dicari
            const allValues = Object.values(person).join(' ').toLowerCase();
            return allValues.includes(keyword);
        });
        renderTable(filteredData);
    }
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil semua nilai dari form
    const isPenerbang = document.getElementById('catPenerbang').checked;
    const newPerson = {
        kategori: isPenerbang ? 'Penerbang' : 'Non Penerbang',
        nama: document.getElementById('nama').value,
        pangkat: document.getElementById('pangkat').value,
        nrp: document.getElementById('nrp').value,
        jabatan: document.getElementById('jabatan').value,
        satuan: document.getElementById('satuan').value,
        kualifikasi: document.getElementById('kualifikasi').value,
        typeRating1: document.getElementById('typeRating1').value,
        typeRating2: document.getElementById('typeRating2').value,
        typeRating3: document.getElementById('typeRating3').value,
        keterangan: document.getElementById('keterangan').value,
        // Kolom khusus penerbang, jika non-penerbang set kosong/0
        jamTerbang1: isPenerbang ? document.getElementById('jamTerbang1').value : "0",
        jamTerbang2: isPenerbang ? document.getElementById('jamTerbang2').value : "0",
        jamTerbang3: isPenerbang ? document.getElementById('jamTerbang3').value : "0",
        expiredMedex: isPenerbang ? document.getElementById('expiredMedex').value : "-"
    };

    const editIndex = parseInt(editIndexInput.value);

    if (editIndex === -1) {
        personnelData.push(newPerson);
        alert('Data berhasil ditambahkan!');
    } else {
        personnelData[editIndex] = newPerson;
        editIndexInput.value = -1;
        submitBtn.textContent = 'Simpan Data';
        submitBtn.style.backgroundColor = 'var(--accent-green)';
        submitBtn.style.color = '#fff';
        alert('Data berhasil diubah!');
    }

    localStorage.setItem('personnelList', JSON.stringify(personnelData));
    form.reset();
    toggleFormFields(); // Reset tampilan form
    switchMenu('data'); 
});

window.editData = function(index) {
    const person = personnelData[index];
    
    // Setel radio button kategori
    if(person.kategori === 'Penerbang') {
        document.getElementById('catPenerbang').checked = true;
    } else {
        document.getElementById('catNonPenerbang').checked = true;
    }
    toggleFormFields(); // Tampilkan/sembunyikan kolom sesuai kategori
    
    // Isi semua form
    document.getElementById('nama').value = person.nama || '';
    document.getElementById('pangkat').value = person.pangkat || '';
    document.getElementById('nrp').value = person.nrp || '';
    document.getElementById('jabatan').value = person.jabatan || '';
    document.getElementById('satuan').value = person.satuan || '';
    document.getElementById('kualifikasi').value = person.kualifikasi || '';
    document.getElementById('typeRating1').value = person.typeRating1 || '';
    document.getElementById('typeRating2').value = person.typeRating2 || '';
    document.getElementById('typeRating3').value = person.typeRating3 || '';
    document.getElementById('jamTerbang1').value = person.jamTerbang1 || 0;
    document.getElementById('jamTerbang2').value = person.jamTerbang2 || 0;
    document.getElementById('jamTerbang3').value = person.jamTerbang3 || 0;
    document.getElementById('expiredMedex').value = person.expiredMedex || '';
    document.getElementById('keterangan').value = person.keterangan || '';
    
    editIndexInput.value = index;
    submitBtn.textContent = 'Update Data';
    submitBtn.style.backgroundColor = 'var(--warning-yellow)';
    submitBtn.style.color = '#333';
    
    switchMenu('input'); 
}

window.deleteData = function(index) {
    if (confirm(`Hapus data ${personnelData[index].nama}?`)) {
        personnelData.splice(index, 1); 
        localStorage.setItem('personnelList', JSON.stringify(personnelData));
        
        if(parseInt(editIndexInput.value) === index) {
            form.reset();
            editIndexInput.value = -1;
            submitBtn.textContent = 'Simpan Data';
            submitBtn.style.backgroundColor = 'var(--accent-green)';
            submitBtn.style.color = '#fff';
        }
        
        updateDashboard(); 
        searchData(); 
    }
}

// Inisialisasi awal
toggleFormFields();
switchMenu('dashboard');

window.exportToExcel = function() {
    if (personnelData.length ===0) {
        alert("Tidak ada data untuk di-download");
        return;
    }
    let csvContent = "\uFEFF";

    csvContent += "Kategori,Nama,Pangkat,NRP,Jabatan,Satuan,Kualifikasi,Type Rating 1,Jam Terbang 1,Type Rating 2,Jam Terbang 2,Type Rating 3,Experied Madex,Keterangan\n";

    personnelData.forEach(person => {
        let row = [
            `"${person.kategori || '-'}"`,
            `"${person.nama || '-'}"`,
            `"${person.pangkat || '-'}"`,
            `"${person.nrp || '-'}"`,
            `"${person.jabatan || '-'}"`,
            `"${person.satuan || '-'}"`,
            `"${person.kualifikasi || '-'}"`,
            `"${person.typeRating1 || '-'}"`,
            `"${person.jamTerbang1 || '0'}"`,
            `"${person.typeRating2 || '-'}"`,
            `"${person.jamTerbang2 || '0'}"`,
            `"${person.typeRating3 || '-'}"`,
            `"${person.jamTerbang3 || '0'}"`,
            `"${person.expiredMedex || '-'}"`,
            `"${person.keterangan || '-'}"`
        ];
        csvContent += row.join(",") + "\n";
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    
    link.setAttribute("href", url);
    link.setAttribute("download", "Data_Personil_AeroData.csv"); // Nama file saat di-download
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

}
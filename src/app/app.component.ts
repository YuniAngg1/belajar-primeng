import { Component } from '@angular/core';

interface WajibPajak {
  nama: string;
  npwp: string;
  penghasilan: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  nama = '';
  npwp = '';
  penghasilan = 0;

  editIndex: number | null = null;

  dataWP: WajibPajak[] = [
    { nama: 'PT Maju Jaya', npwp: '01.234.567.8-001.000', penghasilan: 10000000 },
    { nama: 'CV Sukses', npwp: '01.234.567.8-002.000', penghasilan: 5000000 },
    { nama: 'Budi Santoso', npwp: '01.234.567.8-003.000', penghasilan: 3000000 },
    { nama: 'Siti Rahayu', npwp: '01.234.567.8-004.000', penghasilan: 12000000 },
    { nama: 'Ahmad Fauzi', npwp: '01.234.567.8-005.000', penghasilan: 6750000 },
  ];

  hitungPajakArr(penghasilan: number): number {
    return penghasilan * 0.10;
  }

  get totalPenghasilan(): number {
    return this.dataWP.reduce((total, item) => total + item.penghasilan, 0);
  }

  get totalPajak(): number {
    return this.dataWP.reduce((total, item) => total + this.hitungPajakArr(item.penghasilan), 0);
  }

  formatRupiah(value: number): string {
    return new Intl.NumberFormat('id-ID').format(value);
  }

  onAdd(): void {
    if (!this.nama || !this.npwp || this.penghasilan <= 0) {
      alert('Data belum lengkap');
      return;
    }

    const item: WajibPajak = {
      nama: this.nama,
      npwp: this.npwp,
      penghasilan: Number(this.penghasilan)
    };

    if (this.editIndex !== null) {
      this.dataWP[this.editIndex] = item;
      this.editIndex = null;
    } else {
      this.dataWP.push(item);
    }

    this.nama = '';
    this.npwp = '';
    this.penghasilan = 0;
  }

  onEdit(index: number): void {
    const item = this.dataWP[index];

    this.nama = item.nama;
    this.npwp = item.npwp;
    this.penghasilan = item.penghasilan;
    this.editIndex = index;
  }

  onDelete(index: number): void {
    this.dataWP.splice(index, 1);
  }

}
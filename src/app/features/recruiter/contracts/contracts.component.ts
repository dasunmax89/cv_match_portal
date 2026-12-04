import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { ContractItem, POPULAR_CURRENCIES } from '../../../core/models/candidate.models';

@Component({
  selector: 'app-recruiter-contracts',
  standalone: true,
  imports: [CommonModule, FormsModule, AppIconComponent],
  templateUrl: './contracts.component.html'
})
export class RecruiterContractsComponent implements OnInit {
  private apiService = inject(ApiService);
  public authService = inject(AuthService);
  private router = inject(Router);

  get isTrialExpired(): boolean {
    return this.authService.isTrialExpired();
  }

  openUpgradePayment() {
    this.router.navigate(['/recruiter/profile'], { queryParams: { upgrade_required: 'true' } });
  }

  isLoading = signal<boolean>(true);
  downloadingId = signal<string | null>(null);
  contracts = signal<ContractItem[]>([]);
  errorMessage = signal<string | null>(null);

  searchQuery = signal<string>('');
  filterStatus = signal<string>('all');

  popularCurrencies = POPULAR_CURRENCIES;

  totalCount = computed(() => this.contracts().length);
  signedCount = computed(() =>
    this.contracts().filter(c =>
      c.status === 'Accepted' || c.offerStatus === 'Accepted' || c.signedByCandidate
    ).length
  );
  pendingCount = computed(() =>
    this.contracts().filter(c =>
      (c.status === 'Offered' || c.offerStatus === 'Offered') && !c.signedByCandidate
    ).length
  );
  draftCount = computed(() =>
    this.contracts().filter(c =>
      c.status === 'Draft' || c.offerStatus === 'Draft'
    ).length
  );

  filteredContracts = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const status = this.filterStatus();

    return this.contracts().filter(c => {
      // Status filtering
      const cStatus = c.status || c.offerStatus || 'Offered';
      if (status !== 'all') {
        if (status === 'Accepted' && !(cStatus === 'Accepted' || c.signedByCandidate)) return false;
        if (status === 'Offered' && (cStatus !== 'Offered' || c.signedByCandidate)) return false;
        if (status === 'Draft' && cStatus !== 'Draft') return false;
        if (status === 'Declined' && cStatus !== 'Declined') return false;
      }

      // Search query filtering
      if (!query) return true;
      const candName = (c.candidateName || c.candidate_name || '').toLowerCase();
      const candEmail = (c.candidateEmail || c.candidate_email || '').toLowerCase();
      const jobTitle = (c.jobTitle || c.job_title || '').toLowerCase();
      const jobId = (c.jobId || c.job_id || '').toLowerCase();
      const candId = (c.candidateId || c.candidate_id || '').toLowerCase();
      const recId = (c.recruiterId || c.recruiter_id || '').toLowerCase();
      const contractId = (c.contractId || c.contract_id || c.id || '').toLowerCase();

      return (
        candName.includes(query) ||
        candEmail.includes(query) ||
        jobTitle.includes(query) ||
        jobId.includes(query) ||
        candId.includes(query) ||
        recId.includes(query) ||
        contractId.includes(query)
      );
    });
  });

  ngOnInit() {
    this.loadContracts();
  }

  loadContracts() {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.apiService.getRecruiterContracts().subscribe({
      next: (items) => {
        this.contracts.set(items || []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Failed to load contracts:', err);
        this.errorMessage.set('Could not load contracts. Please try refreshing.');
        this.isLoading.set(false);
      }
    });
  }

  downloadPdf(contract: ContractItem) {
    if (this.isTrialExpired) {
      this.openUpgradePayment();
      return;
    }
    const targetMatchId = contract.matchId || contract.match_id || contract.id;
    const targetJobId = contract.jobId || contract.job_id;
    if (!targetMatchId || !targetJobId) return;

    this.downloadingId.set(contract.id);
    this.apiService.downloadRecruiterContractPdf(targetJobId, targetMatchId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const cleanName = (contract.candidateName || contract.candidate_name || 'Candidate').replace(/\s+/g, '_');
        a.download = `Contract_${cleanName}_${targetJobId.slice(0, 6)}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        this.downloadingId.set(null);
      },
      error: (err) => {
        console.error('Failed to download contract PDF:', err);
        this.downloadingId.set(null);
      }
    });
  }

  formatCurrency(amount: number | undefined, currency: string = 'CHF'): string {
    const val = amount || 0;
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0
      }).format(val);
    } catch {
      return `${currency} ${val.toLocaleString()}`;
    }
  }

  getStatusBadge(c: ContractItem): { css: string; label: string; dot: string } {
    const status = c.status || c.offerStatus || 'Offered';
    if (status === 'Accepted' || c.signedByCandidate) {
      return {
        css: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        label: 'Accepted / Signed',
        dot: 'bg-emerald-500'
      };
    }
    if (status === 'Draft') {
      return {
        css: 'bg-slate-100 text-slate-700 border-slate-300',
        label: 'Draft',
        dot: 'bg-slate-400'
      };
    }
    if (status === 'Declined') {
      return {
        css: 'bg-rose-50 text-rose-800 border-rose-200',
        label: 'Declined',
        dot: 'bg-rose-500'
      };
    }
    return {
      css: 'bg-amber-50 text-amber-800 border-amber-200',
      label: 'Pending Signature',
      dot: 'bg-amber-500'
    };
  }
}


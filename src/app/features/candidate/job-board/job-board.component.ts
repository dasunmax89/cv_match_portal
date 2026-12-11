import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { ShareJobComponent } from '../../../shared/components/share-job/share-job.component';
import { ApiService } from '../../../core/services/api.service';
import { JobResponse } from '../../../core/models/candidate.models';

@Component({
  selector: 'app-job-board',
  standalone: true,
  imports: [CommonModule, RouterModule, AppIconComponent, ShareJobComponent],
  templateUrl: './job-board.component.html'
})
export class JobBoardComponent implements OnInit {
  private apiService = inject(ApiService);
  
  jobs = signal<JobResponse[]>([]);
  isLoading = signal<boolean>(true);
  error = signal<string | null>(null);

  selectedJobForModal = signal<JobResponse | null>(null);

  ngOnInit() {
    this.apiService.getPublicJobs().subscribe({
      next: (data) => {
        this.jobs.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Failed to load jobs', err);
        this.error.set('Could not load jobs at this time. Please try again later.');
        this.isLoading.set(false);
      }
    });
  }

  hasBehavioralCheck(job: JobResponse): boolean {
    return !!(job.assessment && job.assessment.questions && job.assessment.questions.length > 0);
  }

  openJobModal(job: JobResponse) {
    this.selectedJobForModal.set(job);
  }

  closeJobModal() {
    this.selectedJobForModal.set(null);
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { JobResponse } from '../../../core/models/candidate.models';
import { ShareJobComponent } from '../../../shared/components/share-job/share-job.component';

@Component({
  selector: 'app-job-public-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ShareJobComponent],
  template: `
    <div class="min-h-screen bg-[#F8FBFA] py-8 px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto space-y-6">
        <div class="flex items-center justify-between">
          <a routerLink="/public/latest-jobs" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#244653] hover:text-[#71C9CE] transition-colors">
            <span>←</span>
            <span>Browse All Jobs</span>
          </a>
          <a routerLink="/" class="text-xs font-bold text-[#4E6770] hover:text-[#244653]">Magic Match</a>
        </div>

        @if (isLoading()) {
          <div class="bg-white rounded-3xl border border-[#D5EDED] p-12 text-center">
            <div class="w-10 h-10 border-4 border-[#CBF1F5] border-t-[#244653] rounded-full animate-spin mx-auto"></div>
            <p class="text-xs text-[#4E6770] mt-3 font-medium">Loading job details...</p>
          </div>
        } @else if (error()) {
          <div class="bg-rose-50 border border-rose-200 rounded-3xl p-8 text-center">
            <h2 class="text-base font-bold text-rose-900">Job Not Found</h2>
            <p class="text-xs text-rose-700 mt-1">{{ error() }}</p>
            <a routerLink="/public/latest-jobs" class="inline-block mt-4 px-4 py-2 bg-[#244653] text-white rounded-xl text-xs font-bold">
              View Open Positions
            </a>
          </div>
        } @else if (job(); as j) {
          <div class="bg-white rounded-3xl border border-[#D5EDED] shadow-xs p-6 sm:p-8 space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  @if (j.company_name || j.criteria?.company_name) {
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#E3FDFD] text-[#244653] border border-[#A6E3E9]">
                      {{ j.company_name || j.criteria?.company_name }}
                    </span>
                  }
                  @if (j.criteria?.seniority_level) {
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#CBF1F5] text-[#244653]">
                      {{ j.criteria.seniority_level }}
                    </span>
                  }
                </div>
                <h1 class="text-2xl sm:text-3xl font-extrabold text-[#172B32] tracking-tight">
                  {{ j.title || j.criteria?.title }}
                </h1>
                @if (j.criteria?.minimum_years_experience) {
                  <p class="text-xs font-medium text-[#4E6770]">Experience: {{ j.criteria.minimum_years_experience }}+ years</p>
                }
              </div>

              <a [routerLink]="['/candidate/apply', j.id]"
                class="inline-flex items-center justify-center px-6 py-3 bg-[#244653] hover:bg-[#1A343E] text-white font-bold rounded-xl text-sm shadow-sm transition-colors shrink-0">
                Apply Now →
              </a>
            </div>

            <div class="pt-3 border-t border-[#D5EDED]">
              <app-share-job
                [jobId]="j.id"
                [jobTitle]="j.title || j.criteria?.title || 'Job Opportunity'"
                [companyName]="j.company_name || j.criteria?.company_name || ''"
              ></app-share-job>
            </div>

            @if (j.criteria?.required_skills?.length) {
              <div class="space-y-2 pt-2">
                <h3 class="text-xs font-bold uppercase tracking-wider text-[#4E6770]">Required Skills</h3>
                <div class="flex flex-wrap gap-2">
                  @for (skill of j.criteria.required_skills; track skill) {
                    <span class="px-3 py-1 rounded-lg bg-[#F8FBFA] border border-[#D5EDED] text-xs font-semibold text-[#244653]">
                      {{ skill }}
                    </span>
                  }
                </div>
              </div>
            }

            @if (j.criteria?.core_responsibilities?.length) {
              <div class="space-y-2 pt-2">
                <h3 class="text-xs font-bold uppercase tracking-wider text-[#4E6770]">Core Responsibilities</h3>
                <ul class="list-disc list-inside space-y-1.5 text-sm text-[#172B32]">
                  @for (resp of j.criteria.core_responsibilities; track resp) {
                    <li>{{ resp }}</li>
                  }
                </ul>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class JobPublicDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);

  job = signal<JobResponse | null>(null);
  isLoading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const jobId = this.route.snapshot.paramMap.get('jobId');
    if (!jobId) {
      this.error.set('Invalid job link.');
      this.isLoading.set(false);
      return;
    }

    this.apiService.getPublicJobDetails(jobId).subscribe({
      next: (data) => {
        this.job.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.detail || 'This job posting is no longer available.');
        this.isLoading.set(false);
      }
    });
  }
}

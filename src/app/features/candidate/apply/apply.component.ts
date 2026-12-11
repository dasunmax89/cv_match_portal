import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { PublicSJTAssessment, CandidateAnswer, JobResponse } from '../../../core/models/candidate.models';
import { ShareJobComponent } from '../../../shared/components/share-job/share-job.component';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [CommonModule, RouterLink, ShareJobComponent],
  templateUrl: './apply.component.html'
})
export class ApplyComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);
  public authService = inject(AuthService);

  jobId = signal<string>('');
  job = signal<JobResponse | null>(null);
  loadingJob = signal<boolean>(false);
  isDragging = signal<boolean>(false);
  selectedFile = signal<File | null>(null);
  
  // Stage & Assessment Signals
  step = signal<number>(1);
  loadingAssessment = signal<boolean>(false);
  assessment = signal<PublicSJTAssessment | null>(null);
  candidateAnswers = signal<Record<string, string>>({});

  // Initial AI Assessment Signal
  loadingInitialAssessment = signal<boolean>(false);
  initialAssessment = signal<any>(null);

  // States: 'idle' | 'submitting' | 'success' | 'error'
  submitState = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('jobId');
    if (id) {
      this.jobId.set(id);

      // Pre-populate job from router history state if navigated from job board
      const navJob = history.state?.job;
      const navTitle = history.state?.jobTitle || navJob?.title || navJob?.criteria?.title;
      if (navJob) {
        this.job.set(navJob);
      } else if (navTitle) {
        this.job.set({ id, title: navTitle } as any);
      }

      this.loadJobDetails(id);
    }
  }

  loadJobDetails(id: string) {
    this.loadingJob.set(true);
    this.apiService.getPublicJobDetails(id).subscribe({
      next: (data) => {
        this.job.set(data);
        this.loadingJob.set(false);
      },
      error: (err) => {
        console.error('Failed to load job details', err);
        this.loadingJob.set(false);
      }
    });
  }

  getJobTitle(): string {
    const j = this.job();
    if (j?.title) return j.title;
    if (j?.criteria?.title) return j.criteria.title;
    const a = this.assessment();
    if (a?.title) return a.title;
    return '';
  }

  getCandidateFullName(): string {
    const user = this.authService.candidateUser() || {};
    const parsed = this.initialAssessment();
    return user.fullName || user.full_name || (user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : '') || parsed?.full_name || 'Candidate';
  }

  getCandidateEmail(): string {
    const user = this.authService.candidateUser() || {};
    const parsed = this.initialAssessment();
    return user.email || parsed?.email || 'candidate@example.com';
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging.set(false);
    if (event.dataTransfer?.files.length) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.handleFile(input.files[0]);
    }
  }

  private handleFile(file: File) {
    if (file.type !== 'application/pdf') {
      alert('Please upload a valid PDF file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be under 5MB.');
      return;
    }
    this.selectedFile.set(file);

    // Call apiService.getInitialAssessment() to parse CV & save in Cosmos DB 'initial_assessments'
    this.loadingInitialAssessment.set(true);
    this.apiService.getInitialAssessment(file, this.jobId()).subscribe({
      next: (assessmentData) => {
        this.loadingInitialAssessment.set(false);
        this.initialAssessment.set(assessmentData);
      },
      error: () => {
        this.loadingInitialAssessment.set(false);
      }
    });
  }

  removeParsedSkill(skillToRemove: string) {
    const current = this.initialAssessment();
    if (current && current.skills && Array.isArray(current.skills)) {
      const updatedSkills = current.skills.filter((s: string) => s !== skillToRemove);
      this.initialAssessment.set({
        ...current,
        skills: updatedSkills
      });
    }
  }

  proceedToAssessment() {
    if (!this.selectedFile()) {
      alert('Please attach your PDF resume to proceed.');
      return;
    }

    if (this.loadingInitialAssessment()) {
      return;
    }

    this.loadingAssessment.set(true);
    this.apiService.getJobAssessment(this.jobId()).subscribe({
      next: (data) => {
        this.loadingAssessment.set(false);
        if (data && data.questions && data.questions.length > 0) {
          this.assessment.set(data);
          this.step.set(2);
        } else {
          this.submitFinalApplication();
        }
      },
      error: () => {
        // Fallback: If no assessment questions exist for job, directly submit application
        this.loadingAssessment.set(false);
        this.submitFinalApplication();
      }
    });
  }

  selectOption(questionId: string, selectedKey: string) {
    const current = { ...this.candidateAnswers() };
    current[questionId] = selectedKey;
    this.candidateAnswers.set(current);
  }

  isAllQuestionsAnswered(): boolean {
    const questions = this.assessment()?.questions || [];
    const answers = this.candidateAnswers();
    return questions.length > 0 && questions.every(q => !!answers[q.id]);
  }

  answeredCount(): number {
    return Object.keys(this.candidateAnswers()).length;
  }

  submitFinalApplication() {
    if (!this.selectedFile()) {
      alert('Please attach your PDF resume.');
      return;
    }

    this.submitState.set('submitting');
    const fullName = this.getCandidateFullName();
    const email = this.getCandidateEmail();

    const answersList: CandidateAnswer[] = Object.entries(this.candidateAnswers()).map(
      ([question_id, selected_key]) => ({ question_id, selected_key })
    );

    this.apiService.applyToJob(
      this.jobId(),
      fullName,
      email,
      this.selectedFile()!,
      answersList
    ).subscribe({
      next: () => {
        setTimeout(() => this.submitState.set('success'), 1200);
      },
      error: (err) => {
        console.error('Application failed', err);
        this.submitState.set('error');
      }
    });
  }
}

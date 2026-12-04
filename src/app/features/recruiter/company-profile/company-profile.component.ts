import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

export interface TeamInvite {
  email: string;
  role: 'Recruiter' | 'Hiring Manager' | 'Admin';
  status?: 'idle' | 'sending' | 'sent' | 'error';
  errorMessage?: string;
}

export interface SentTeamInvite {
  id: string;
  companyId: string;
  companyName: string;
  email: string;
  role: string;
  status: 'PendingPayment' | 'Completed' | string;
  createdAt: string;
  updatedAt?: string;
}

@Component({
  selector: 'app-company-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, AppIconComponent],
  templateUrl: './company-profile.component.html'
})
export class CompanyProfileComponent implements OnInit {
  private apiService = inject(ApiService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isUpgradeRequired = signal<boolean>(false);
  currentTab = signal<'details' | 'persona' | 'invites'>('details');
  isSubmitting = signal<boolean>(false);
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  // Tab 1: Personal & Company Details
  fullName = '';
  workEmail = '';
  phone = '';
  recruiterRole = 'Technical Recruiter';
  companyName = '';
  companyWebsite = '';
  industry = 'Technology & Software';
  companySize = '11-50 employees';
  location = 'San Francisco, CA';
  profileImage = '';

  // Tab 2: Persona & AI Rules
  hiringFocus = 'Engineering & Tech';
  aiSensitivity = 'Balanced (65%+)';
  customAiInstructions = '';

  roleOptions = [
    'Technical Recruiter',
    'Talent Acquisition Lead',
    'Hiring Manager',
    'Management / Executive',
    'HR Specialist'
  ];

  industryOptions = [
    'Technology & Software',
    'Financial Services & Fintech',
    'Finance & Fintech',
    'Healthcare & BioTech',
    'Healthcare & Biotech',
    'E-Commerce & Retail',
    'E-commerce & Retail',
    'Education & EdTech',
    'Manufacturing & Engineering',
    'Professional & Consulting Services',
    'Consulting & Professional Services',
    'Recruitment & Staffing',
    'Media & Entertainment',
    'Real Estate & Construction',
    'Energy & Utilities',
    'Other'
  ];

  sizeOptions = [
    'Solo Recruiter (1)',
    '2-10 employees',
    '11-50 employees',
    '51-200 employees',
    '201-500 employees',
    '500+ employees'
  ];

  focusOptions = [
    'Engineering & Tech',
    'Sales & Marketing',
    'Product & Design',
    'Operations & HR',
    'Finance',
    'Corporate',
    'Management',
    'All Departments'
  ];

  sensitivityOptions = [
    { label: 'Strict (80%+ match)', desc: 'Only highlight top tier candidates with exact skill overlaps' },
    { label: 'Balanced (65%+ match)', desc: 'Optimal blend of hard skills, experience & growth potential (Recommended)' },
    { label: 'Flexible (50%+ match)', desc: 'Broad filter to view wider candidate pools & transferable skills' }
  ];

  // Tab 3: Team Invites
  teamInvites: TeamInvite[] = [
    { email: '', role: 'Hiring Manager', status: 'idle' }
  ];
  sentInvites: SentTeamInvite[] = [];
  isLoadingInvites = false;
  isRedirectingToPayrexx = false;
  resendingEmail: string | null = null;

  ngOnInit() {
    if (this.route.snapshot.queryParams['upgrade_required'] === 'true') {
      this.isUpgradeRequired.set(true);
    }
    this.loadUserData();
    this.loadSentInvites();
    this.refreshSubscription();
  }

  get isTrial(): boolean {
    return this.authService.isTrial();
  }

  get isPaymentDone(): boolean {
    return this.authService.isPaymentDone();
  }

  get isTrialExpired(): boolean {
    return this.authService.isTrialExpired();
  }

  get trialDaysRemaining(): number {
    return this.authService.trialDaysRemaining();
  }

  get subscriptionInfo(): any {
    return this.authService.recruiterUser()?.subscription;
  }

  refreshSubscription() {
    const user = this.authService.recruiterUser();
    if (!user) return;
    const email = this.workEmail || user.workEmail || user.work_email || user.email || '';
    const userId = user.id || email;
    this.apiService.getSubscriptionStatus(email, userId).subscribe({
      next: (sub) => {
        if (sub) {
          this.authService.updateRecruiterSubscription(sub);
        }
      },
      error: () => {}
    });
  }

  openPayrexxPayment() {
    const user = this.authService.recruiterUser();
    if (!user) return;
    const email = this.workEmail || user.workEmail || user.work_email || user.email || '';
    const userId = user.id || email;
    const companyId = user.companyId || user.company_id;

    this.isRedirectingToPayrexx = true;
    this.errorMessage.set(null);

    this.apiService.createSubscriptionPaylink(email, userId, companyId).subscribe({
      next: (res) => {
        this.isRedirectingToPayrexx = false;
        const payUrl = res?.payment_url || res?.paylink;
        if (payUrl) {
          window.location.href = payUrl;
        } else {
          this.errorMessage.set('Could not generate Payrexx checkout link. Please try again.');
        }
      },
      error: (err) => {
        this.isRedirectingToPayrexx = false;
        this.errorMessage.set(err?.error?.detail || err?.message || 'Failed to initiate Payrexx checkout.');
      }
    });
  }

  loadUserData() {
    const user = this.authService.recruiterUser();
    if (user) {
      this.fullName = user.fullName || user.full_name || '';
      this.workEmail = user.workEmail || user.work_email || user.email || '';
      this.phone = user.phone || user.telephone || '';
      this.companyName = user.companyName || user.company_name || 'Recruiter Workspace';
      this.companyWebsite = user.companyWebsite || user.company_website || user.website || '';

      const incomingIndustry = user.industry || '';
      if (incomingIndustry) {
        const indMatch = this.industryOptions.find(opt => opt.toLowerCase() === incomingIndustry.toLowerCase());
        if (indMatch) {
          this.industry = indMatch;
        } else {
          this.industry = incomingIndustry;
          this.industryOptions.unshift(incomingIndustry);
        }
      } else {
        this.industry = 'Technology & Software';
      }

      const incomingRole = user.recruiterRole || user.recruiter_role || user.designation || '';
      if (incomingRole) {
        const roleMatch = this.roleOptions.find(opt => opt.toLowerCase() === incomingRole.toLowerCase());
        if (roleMatch) {
          this.recruiterRole = roleMatch;
        } else {
          this.recruiterRole = incomingRole;
          this.roleOptions.unshift(incomingRole);
        }
      } else {
        this.recruiterRole = 'Technical Recruiter';
      }

      this.companySize = user.companySize || user.company_size || '11-50 employees';
      this.location = user.location || '';
      this.hiringFocus = user.hiringFocus || user.hiring_focus || 'Engineering & Tech';
      this.aiSensitivity = user.aiSensitivity || user.ai_sensitivity || 'Balanced (65%+)';
      this.customAiInstructions = user.customAiInstructions || '';
      this.profileImage = user.profileImage || user.profile_image || user.profilePhoto || user.profile_photo ||
        user.companyLogo || user.company_logo || user.logo_data || user.logoData || '';
    }
  }

  onProfileImageSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.errorMessage.set('Please select a valid image file (PNG, JPG, JPEG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e: any) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const maxDim = 400;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            this.profileImage = canvas.toDataURL('image/jpeg', 0.82);
            this.successMessage.set('Profile photo preview updated! Save changes to persist.');
            setTimeout(() => {
              if (this.successMessage()?.includes('preview')) {
                this.successMessage.set(null);
              }
            }, 4000);
          } else {
            this.profileImage = e.target.result;
          }
        } catch {
          this.profileImage = e.target.result;
        }
      };
      img.onerror = () => {
        this.errorMessage.set('Failed to process selected image file.');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  removeProfileImage() {
    this.profileImage = '';
  }

  loadSentInvites() {
    const user = this.authService.recruiterUser() || {};
    const companyId = user.id || user.company_id || user.companyId || '';
    const recruiterEmail = this.workEmail || user.workEmail || user.work_email || user.email || '';

    this.isLoadingInvites = true;
    this.apiService.getTeamInvites(companyId, recruiterEmail).subscribe({
      next: (invites) => {
        this.sentInvites = invites || [];
        this.isLoadingInvites = false;
      },
      error: () => {
        this.isLoadingInvites = false;
      }
    });
  }

  setTab(tab: 'details' | 'persona' | 'invites') {
    this.currentTab.set(tab);
    if (tab === 'invites') {
      this.loadSentInvites();
    }
  }

  addInviteRow() {
    this.teamInvites.push({ email: '', role: 'Recruiter', status: 'idle' });
  }

  removeInviteRow(index: number) {
    if (this.teamInvites.length > 1) {
      this.teamInvites.splice(index, 1);
    } else {
      this.teamInvites[0] = { email: '', role: 'Recruiter', status: 'idle' };
    }
  }

  sendSingleInvite(invite: TeamInvite) {
    const emailClean = invite.email ? invite.email.trim().toLowerCase() : '';
    if (!emailClean) {
      invite.status = 'error';
      invite.errorMessage = 'Please enter a valid email address.';
      return;
    }

    const user = this.authService.recruiterUser() || {};
    if (this.isTrialExpired) {
      invite.status = 'error';
      invite.errorMessage = 'Trial expired. Please upgrade your subscription to invite team members.';
      this.isUpgradeRequired.set(true);
      return;
    }
    const myEmail = (this.workEmail || user.workEmail || user.work_email || user.email || '').toLowerCase();
    if (emailClean === myEmail) {
      invite.status = 'error';
      invite.errorMessage = 'You cannot send an invitation to your own email address.';
      return;
    }

    const alreadySent = this.sentInvites.find(i => (i.email || '').toLowerCase() === emailClean);
    if (alreadySent && alreadySent.status === 'Completed') {
      invite.status = 'error';
      invite.errorMessage = `An invitation to ${emailClean} has already been accepted and activated.`;
      return;
    }

    invite.status = 'sending';
    invite.errorMessage = '';

    const companyId = user.id || user.company_id || user.companyId || 'COMP-DEFAULT';
    const companyName = this.companyName || user.companyName || 'Recruiter Workspace';
    const recruiterEmail = this.workEmail || user.workEmail || user.work_email || user.email || '';

    this.apiService.inviteRecruiterTeam({
      emails: [emailClean],
      company_id: companyId,
      company_name: companyName,
      recruiter_email: recruiterEmail
    }).subscribe({
      next: () => {
        invite.status = 'sent';
        invite.errorMessage = '';
        this.loadSentInvites();
      },
      error: (err) => {
        invite.status = 'error';
        invite.errorMessage = err?.error?.detail || err?.message || 'Failed to send invite.';
      }
    });
  }

  resendInvite(inv: SentTeamInvite) {
    if (!inv.email) return;
    if (this.isTrialExpired) {
      this.isUpgradeRequired.set(true);
      return;
    }
    this.resendingEmail = inv.email;
    const user = this.authService.recruiterUser() || {};
    const companyId = user.id || user.company_id || user.companyId || 'COMP-DEFAULT';
    const companyName = this.companyName || user.companyName || 'Recruiter Workspace';
    const recruiterEmail = this.workEmail || user.workEmail || user.work_email || user.email || '';

    this.apiService.inviteRecruiterTeam({
      emails: [inv.email.trim().toLowerCase()],
      company_id: companyId,
      company_name: companyName,
      recruiter_email: recruiterEmail
    }).subscribe({
      next: () => {
        this.resendingEmail = null;
        this.loadSentInvites();
      },
      error: (err) => {
        this.resendingEmail = null;
        console.error('Failed to resend invite:', err);
      }
    });
  }

  saveProfile() {
    this.isSubmitting.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const currentUser = this.authService.recruiterUser() || {};

    const payload = {
      company_name: this.companyName,
      company_website: this.companyWebsite,
      company_size: this.companySize,
      industry: this.industry,
      recruiter_email: this.workEmail,
      recruiter_role: this.recruiterRole,
      hiring_focus: this.hiringFocus,
      ai_sensitivity: this.aiSensitivity,
      profile_image: this.profileImage
    };

    this.apiService.recruiterOnboarding(payload).subscribe({
      next: (res) => {
        const updatedUser = {
          ...currentUser,
          companyId: res?.id || currentUser.companyId || currentUser.company_id,
          company_id: res?.id || currentUser.company_id || currentUser.companyId,
          fullName: this.fullName,
          workEmail: this.workEmail,
          phone: this.phone,
          companyName: this.companyName,
          companyWebsite: this.companyWebsite,
          companySize: this.companySize,
          industry: this.industry,
          location: this.location,
          recruiterRole: this.recruiterRole,
          hiringFocus: this.hiringFocus,
          aiSensitivity: this.aiSensitivity,
          customAiInstructions: this.customAiInstructions,
          profileImage: this.profileImage,
          profile_image: this.profileImage
        };

        this.authService.loginRecruiter(updatedUser);
        this.isSubmitting.set(false);
        this.successMessage.set('Company & profile details saved successfully!');
        setTimeout(() => this.successMessage.set(null), 4000);
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.errorMessage.set(err?.error?.detail || err?.message || 'Failed to update company profile.');
      }
    });
  }
}

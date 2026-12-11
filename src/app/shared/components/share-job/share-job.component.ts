import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-share-job',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="inline-flex flex-wrap items-center gap-1.5">
      <span class="text-xs font-semibold text-[#4E6770] mr-1">Share:</span>

      <button
        type="button"
        (click)="shareTo('linkedin')"
        title="Share on LinkedIn"
        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F8FBFA] hover:bg-[#E3FDFD] border border-[#D5EDED] hover:border-[#71C9CE] text-[#244653] text-xs font-semibold transition-colors cursor-pointer"
      >
        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
        <span>LinkedIn</span>
      </button>

      <button
        type="button"
        (click)="shareTo('x')"
        title="Share on X"
        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F8FBFA] hover:bg-[#E3FDFD] border border-[#D5EDED] hover:border-[#71C9CE] text-[#244653] text-xs font-semibold transition-colors cursor-pointer"
      >
        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
        <span>X</span>
      </button>

      <button
        type="button"
        (click)="shareTo('facebook')"
        title="Share on Facebook"
        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F8FBFA] hover:bg-[#E3FDFD] border border-[#D5EDED] hover:border-[#71C9CE] text-[#244653] text-xs font-semibold transition-colors cursor-pointer"
      >
        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/>
        </svg>
        <span>Facebook</span>
      </button>

      <button
        type="button"
        (click)="shareTo('whatsapp')"
        title="Share on WhatsApp"
        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F8FBFA] hover:bg-[#E3FDFD] border border-[#D5EDED] hover:border-[#71C9CE] text-[#244653] text-xs font-semibold transition-colors cursor-pointer"
      >
        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.12c-.24.69-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.68-.62-2.95-1.28-4.88-4.25-5.03-4.45-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.13.65-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.08.12.08.7-.16 1.39z"/>
        </svg>
        <span>WhatsApp</span>
      </button>

      <button
        type="button"
        (click)="copyLink()"
        title="Copy job link"
        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#244653] hover:bg-[#1B353F] text-white text-xs font-semibold transition-colors cursor-pointer"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <span>{{ copied() ? 'Copied!' : 'Copy Link' }}</span>
      </button>
    </div>
  `
})
export class ShareJobComponent {
  @Input({ required: true }) jobId!: string;
  @Input() jobTitle = 'Job Opportunity';
  @Input() companyName = '';

  copied = signal(false);

  private getShareUrl(): string {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/jobs/${this.jobId}`;
  }

  private getShareText(): string {
    const company = this.companyName ? ` at ${this.companyName}` : '';
    return `Check out this ${this.jobTitle}${company} role!`;
  }

  shareTo(platform: 'linkedin' | 'x' | 'facebook' | 'whatsapp'): void {
    const url = encodeURIComponent(this.getShareUrl());
    const text = encodeURIComponent(this.getShareText());

    let shareUrl = '';
    switch (platform) {
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'x':
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${text}%20${url}`;
        break;
    }

    if (shareUrl && typeof window !== 'undefined') {
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    }
  }

  async copyLink(): Promise<void> {
    const url = this.getShareUrl();
    if (!url || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(url);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  }
}


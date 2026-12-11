import { Component, input } from '@angular/core';

export type AppIconName =
  | 'lock'
  | 'calendar'
  | 'edit-note'
  | 'users-panel'
  | 'message-feedback'
  | 'passport-id'
  | 'certificate-scroll'
  | 'celebrate-sparkles'
  | 'warning-triangle'
  | 'document-cv'
  | 'building-company'
  | 'star-rating'
  | 'briefcase'
  | 'signature-pen'
  | 'save-disk'
  | 'map-pin'
  | 'lightbulb-tip'
  | 'currency-salary'
  | 'hourglass-pending'
  | 'clock-time'
  | 'settings-cog'
  | 'rocket-send'
  | 'target-goal'
  | 'calculator-consensus'
  | 'clipboard-invoice'
  | 'refresh'
  | 'candidates-directory'
  | 'post-new-job'
  | 'expand-all'
  | 'collapse-all'
  | 'job-listings';

/**
 * Reusable Mint & Teal duotone SVG icon component (generated via Google Stitch).
 */
@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    @switch (name()) {
      @case ('refresh') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="8.5" fill="#E3FDFD"/><path d="M20 11a8 8 0 0 0-13.66-5.66L4 7.7M4 3.5v4.2h4.2" stroke="#244653"/><path d="M4 13a8 8 0 0 0 13.66 5.66L20 16.3M20 20.5v-4.2h-4.2" stroke="#71C9CE"/>
        </svg>
      }
      @case ('candidates-directory') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#E3FDFD" stroke="#244653"/><circle cx="10" cy="10" r="2.5" fill="#CBF1F5" stroke="#244653"/><path d="M6.5 16.5a3.5 3.5 0 0 1 7 0" fill="#CBF1F5" stroke="#244653"/><path d="M15.5 9.5h2.5M15.5 13h2.5" stroke="#71C9CE"/>
        </svg>
      }
      @case ('post-new-job') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 19H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5" fill="#CBF1F5" stroke="#244653"/><path d="M8 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" stroke="#244653"/><path d="M2 12h9" stroke="#71C9CE"/><circle cx="17.5" cy="16.5" r="4.5" fill="#E3FDFD" stroke="#71C9CE"/><path d="M17.5 14.5v4M15.5 16.5h4" stroke="#244653"/>
        </svg>
      }
      @case ('expand-all') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#E3FDFD" stroke="#244653"/><path d="M8 9.5L12 6l4 3.5" stroke="#71C9CE"/><path d="M7.5 12h9" stroke="#71C9CE"/><path d="M8 14.5L12 18l4-3.5" stroke="#244653"/>
        </svg>
      }
      @case ('collapse-all') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#CBF1F5" stroke="#244653"/><path d="M8 6.5L12 10l4-3.5" stroke="#71C9CE"/><path d="M7.5 12h9" stroke="#244653"/><path d="M8 17.5L12 14l4 3.5" stroke="#244653"/>
        </svg>
      }
      @case ('job-listings') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M8 3h9a2 2 0 0 1 2 2v12" stroke="#71C9CE"/><rect x="4" y="6" width="13" height="15" rx="2.5" fill="#E3FDFD" stroke="#244653"/><path d="M7.5 10.5h6" stroke="#71C9CE"/><path d="M7.5 14h6M7.5 17.5h4" stroke="#244653"/>
        </svg>
      }
      @case ('lock') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5" y="11" width="14" height="10" rx="2" fill="#CBF1F5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M12 15v2"/>
        </svg>
      }
      @case ('calendar') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4H3V6z" fill="#CBF1F5" stroke="none"/><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 10h18M8 2v4M16 2v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" stroke="#71C9CE"/>
        </svg>
      }
      @case ('edit-note') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6" fill="#CBF1F5"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" fill="#A6E3E9"/>
        </svg>
      }
      @case ('users-panel') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="7.5" r="3.5" fill="#CBF1F5"/><path d="M3 20v-1a5 5 0 0 1 12 0v1" fill="#CBF1F5"/><path d="M16 4.5a3 3 0 0 1 0 5.5" stroke="#71C9CE"/><path d="M17.5 14a4.5 4.5 0 0 1 3.5 4.4V20" stroke="#71C9CE"/>
        </svg>
      }
      @case ('message-feedback') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="#CBF1F5"/><path d="M8.5 10h7M8.5 14h4.5"/>
        </svg>
      }
      @case ('passport-id') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="3" width="16" height="18" rx="2" fill="#CBF1F5"/><circle cx="12" cy="10" r="3" fill="#A6E3E9"/><path d="M8.5 16.5h7M10 19h4"/>
        </svg>
      }
      @case ('certificate-scroll') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 4h11a3 3 0 0 1 3 3v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#CBF1F5"/><path d="M8 8h7M8 12h4"/><path d="M13.5 17.5L13 21l2-1 2 1-.5-3.5"/><circle cx="15" cy="15" r="2.5" fill="#A6E3E9"/>
        </svg>
      }
      @case ('celebrate-sparkles') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 20l4-11 7 7-11 4z" fill="#A6E3E9"/><path d="M14.5 3.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z" fill="#CBF1F5" stroke="#71C9CE"/><path d="M19 12l2 1M18 16l2 2M9 5l1 2" stroke="#71C9CE"/>
        </svg>
      }
      @case ('warning-triangle') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" fill="#FFFBEB"/><path d="M12 9v4M12 17h.01"/>
        </svg>
      }
      @case ('document-cv') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="#CBF1F5"/><path d="M14 2v6h6"/><circle cx="9.5" cy="11.5" r="1.5" fill="#A6E3E9"/><path d="M13 11.5h3M8 16.5h8"/>
        </svg>
      }
      @case ('building-company') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16H4z" fill="#CBF1F5"/><path d="M15 10h3a2 2 0 0 1 2 2v9h-5V10z" fill="#A6E3E9"/><path d="M2 21h20"/><path d="M8 7h3M8 11h3M8 15h3" stroke="#244653"/>
        </svg>
      }
      @case ('star-rating') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#A6E3E9"/>
        </svg>
      }
      @case ('briefcase') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" fill="#CBF1F5"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 12h20"/><path d="M12 12v2" stroke="#71C9CE"/>
        </svg>
      }
      @case ('signature-pen') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" fill="#CBF1F5"/><path d="M11 21h9" stroke="#71C9CE"/>
        </svg>
      }
      @case ('save-disk') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" fill="#CBF1F5"/><rect x="7" y="13" width="10" height="8" fill="#A6E3E9"/><path d="M7 3v5h8V3"/>
        </svg>
      }
      @case ('map-pin') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="#CBF1F5"/><circle cx="12" cy="10" r="3" fill="#A6E3E9"/>
        </svg>
      }
      @case ('lightbulb-tip') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5h6z" fill="#CBF1F5"/><path d="M9 18h6M10 21h4"/><path d="M12 8v3" stroke="#71C9CE"/>
        </svg>
      }
      @case ('currency-salary') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="9" fill="#CBF1F5"/><path d="M12 6v12M14.5 9.5a2.5 2.5 0 0 0-2.5-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-1.5a2.5 2.5 0 0 1-2.5-2"/>
        </svg>
      }
      @case ('hourglass-pending') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 3h10v4a5 5 0 0 1-5 5 5 5 0 0 1-5-5V3z" fill="#CBF1F5"/><path d="M7 21h10v-4a5 5 0 0 0-5-5 5 5 0 0 0-5 5v4z" fill="#A6E3E9"/><path d="M5 3h14M5 21h14"/>
        </svg>
      }
      @case ('clock-time') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="9" fill="#CBF1F5"/><path d="M12 7v5l3 2"/>
        </svg>
      }
      @case ('settings-cog') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" fill="#CBF1F5"/><circle cx="12" cy="12" r="3" fill="#A6E3E9"/>
        </svg>
      }
      @case ('rocket-send') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="#A6E3E9"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" fill="#CBF1F5"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
        </svg>
      }
      @case ('target-goal') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="9" fill="#CBF1F5"/><circle cx="12" cy="12" r="5" fill="#A6E3E9" stroke="#71C9CE"/><circle cx="12" cy="12" r="1.5" fill="#244653" stroke="none"/>
        </svg>
      }
      @case ('calculator-consensus') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" fill="#CBF1F5"/><rect x="8" y="6" width="8" height="3" rx="0.5" fill="#A6E3E9"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>
        </svg>
      }
      @case ('clipboard-invoice') {
        <svg [class]="className() + ' inline-block shrink-0'" [attr.aria-hidden]="ariaHidden()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#244653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5" y="4" width="14" height="17" rx="2" fill="#CBF1F5"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1H9z" fill="#A6E3E9"/><path d="M9 10h6M9 14h6M9 18h3"/>
        </svg>
      }
    }
  `,
})
export class AppIconComponent {
  readonly name = input.required<AppIconName>();
  readonly className = input<string>('w-4 h-4');
  readonly ariaHidden = input<boolean>(true);
}


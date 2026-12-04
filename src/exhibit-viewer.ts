/**
 * Exhibit Viewer - Opens interactive exhibits in a sandboxed overlay
 */

import type { ExhibitManifest, ExhibitViewerState } from './exhibit-types';

export class ExhibitViewer {
  private state: ExhibitViewerState = {
    isOpen: false,
    currentExhibit: null,
    iframe: null,
  };

  // Assigned in createUI(), which the constructor calls.
  private container!: HTMLDivElement;
  private overlay!: HTMLDivElement;
  private frame!: HTMLDivElement;
  private closeBtn!: HTMLButtonElement;
  private aboutPanel!: HTMLDivElement;
  private reconstructedBadge!: HTMLDivElement;

  constructor() {
    this.createUI();
  }

  private createUI() {
    // Full-screen overlay
    this.overlay = document.createElement('div');
    Object.assign(this.overlay.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.92)',
      zIndex: '1000',
      display: 'none',
      backdropFilter: 'blur(8px)',
      transition: 'opacity 0.3s ease',
    });

    // Container for the exhibit
    this.container = document.createElement('div');
    Object.assign(this.container.style, {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '90vw',
      maxWidth: '1400px',
      height: '85vh',
      background: '#1a1b1f',
      borderRadius: '12px',
      border: '2px solid rgba(255, 255, 255, 0.15)',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    });

    // Header with title and close button
    const header = document.createElement('div');
    Object.assign(header.style, {
      padding: '16px 24px',
      background: '#0c0d10',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    });

    const titleEl = document.createElement('h2');
    titleEl.id = 'exhibit-title';
    Object.assign(titleEl.style, {
      margin: '0',
      fontSize: '20px',
      fontWeight: '600',
      color: '#e7e7ea',
      fontFamily: 'Inter, system-ui, Arial',
    });
    titleEl.textContent = 'Loading...';

    this.closeBtn = document.createElement('button');
    Object.assign(this.closeBtn.style, {
      background: 'rgba(255, 255, 255, 0.08)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '6px',
      padding: '8px 16px',
      color: '#e7e7ea',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      fontFamily: 'Inter, system-ui, Arial',
      transition: 'all 0.2s',
    });
    this.closeBtn.textContent = '✕ Close (ESC)';
    this.closeBtn.addEventListener('click', () => this.close());
    this.closeBtn.addEventListener('mouseenter', () => {
      this.closeBtn.style.background = 'rgba(255, 255, 255, 0.12)';
      this.closeBtn.style.borderColor = '#5ab0ff';
    });
    this.closeBtn.addEventListener('mouseleave', () => {
      this.closeBtn.style.background = 'rgba(255, 255, 255, 0.08)';
      this.closeBtn.style.borderColor = 'rgba(255, 255, 255, 0.15)';
    });

    // About panel (initially hidden, can be toggled)
    this.aboutPanel = document.createElement('div');
    Object.assign(this.aboutPanel.style, {
      display: 'none', // Hidden by default
      padding: '20px 24px',
      background: '#16181d',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      color: '#d1d3d8',
      fontSize: '14px',
      fontFamily: 'Inter, system-ui, Arial',
      lineHeight: '1.6',
      maxHeight: '200px',
      overflowY: 'auto',
    });

    // Info button to toggle about panel
    const infoBtn = document.createElement('button');
    Object.assign(infoBtn.style, {
      background: 'rgba(255, 255, 255, 0.08)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '6px',
      padding: '8px 16px',
      color: '#e7e7ea',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      fontFamily: 'Inter, system-ui, Arial',
      transition: 'all 0.2s',
      marginRight: '12px',
    });
    infoBtn.textContent = 'ℹ️ Info';
    infoBtn.addEventListener('click', () => {
      if (this.aboutPanel.style.display === 'none') {
        this.aboutPanel.style.display = 'block';
        infoBtn.textContent = 'ℹ️ Hide Info';
      } else {
        this.aboutPanel.style.display = 'none';
        infoBtn.textContent = 'ℹ️ Info';
      }
    });
    infoBtn.addEventListener('mouseenter', () => {
      infoBtn.style.background = 'rgba(255, 255, 255, 0.12)';
      infoBtn.style.borderColor = '#5ab0ff';
    });
    infoBtn.addEventListener('mouseleave', () => {
      infoBtn.style.background = 'rgba(255, 255, 255, 0.08)';
      infoBtn.style.borderColor = 'rgba(255, 255, 255, 0.15)';
    });

    header.appendChild(titleEl);
    
    // Create button container
    const buttonContainer = document.createElement('div');
    Object.assign(buttonContainer.style, {
      display: 'flex',
      gap: '8px',
    });
    buttonContainer.appendChild(infoBtn);
    buttonContainer.appendChild(this.closeBtn);
    header.appendChild(buttonContainer);

    // Reconstructed badge (hidden by default)
    this.reconstructedBadge = document.createElement('div');
    Object.assign(this.reconstructedBadge.style, {
      display: 'none',
      padding: '8px 16px',
      background: 'rgba(167, 139, 250, 0.15)',
      borderBottom: '1px solid rgba(167, 139, 250, 0.3)',
      color: '#c4b5fd',
      fontSize: '13px',
      fontFamily: 'Inter, system-ui, Arial',
    });
    this.reconstructedBadge.innerHTML = '🔮 <strong>Reconstructed:</strong> This exhibit has been digitally recreated based on archived materials.';

    // Frame container for the iframe
    this.frame = document.createElement('div');
    Object.assign(this.frame.style, {
      flex: '1',
      position: 'relative',
      background: '#000',
      overflow: 'hidden',
    });

    this.container.appendChild(header);
    this.container.appendChild(this.reconstructedBadge);
    this.container.appendChild(this.frame);
    this.container.appendChild(this.aboutPanel);
    this.overlay.appendChild(this.container);
    document.body.appendChild(this.overlay);

    // ESC to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.state.isOpen) {
        this.close();
      }
    });
  }

  public open(exhibit: ExhibitManifest, entryPath: string) {
    this.state.currentExhibit = exhibit;
    this.state.isOpen = true;

    // Update title
    const titleEl = document.getElementById('exhibit-title');
    if (titleEl) {
      const years = `${exhibit.yearsActive[0]}–${exhibit.yearsActive[1]}`;
      titleEl.textContent = `${exhibit.title} (${years})`;
    }

    // Show reconstructed badge if applicable
    if (exhibit.mode === 'reconstructed' || exhibit.mode === 'hybrid') {
      this.reconstructedBadge.style.display = 'block';
    } else {
      this.reconstructedBadge.style.display = 'none';
    }

    // Update about panel
    this.aboutPanel.innerHTML = `
      <div style="margin-bottom: 12px;">
        <strong style="color: #e7e7ea;">About this ghost:</strong>
        <p style="margin: 4px 0 0 0;">${exhibit.summary}</p>
      </div>
      <div style="margin-bottom: 12px;">
        <strong style="color: #e7e7ea;">Why it died:</strong>
        <p style="margin: 4px 0 0 0;">${exhibit.whyItDied}</p>
      </div>
      <div>
        <strong style="color: #e7e7ea;">What replaced it:</strong>
        <p style="margin: 4px 0 0 0;">${exhibit.whatReplacedIt}</p>
      </div>
    `;

    // Create sandboxed iframe
    if (this.state.iframe) {
      this.state.iframe.remove();
    }

    this.state.iframe = document.createElement('iframe');
    Object.assign(this.state.iframe.style, {
      width: '100%',
      height: '100%',
      border: 'none',
      background: '#fff',
    });
    
    // Trusted local exhibits: allow scripts/same-origin so interactive exhibits work
    // and we can intercept "Back to Museum" links to close the modal instead of reloading.
    this.state.iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
    this.state.iframe.setAttribute('src', entryPath);

    this.state.iframe.addEventListener('load', () => {
      const iframe = this.state.iframe;
      if (!iframe) return;
      try {
        const href = iframe.contentWindow?.location?.href || '';
        // If the exhibit navigated back to the museum page, just close the modal.
        if (href.includes('index.html') || href.endsWith('/Dead-Internet-Museum/') || href.endsWith('/Dead-Internet-Museum')) {
          this.close();
          return;
        }
        const doc = iframe.contentDocument;
        if (!doc) return;
        const backLinks = Array.from(doc.querySelectorAll('a[href]')) as HTMLAnchorElement[];
        backLinks.forEach((a) => {
          const hrefAttr = a.getAttribute('href') || '';
          if (hrefAttr.includes('index.html') || a.textContent?.toLowerCase().includes('back to museum')) {
            a.addEventListener('click', (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              this.close();
            });
          }
        });
      } catch {
        // Ignore cross-origin/access issues; exhibit will still display.
      }
    });
    
    this.frame.appendChild(this.state.iframe);

    // Show overlay with fade-in
    this.overlay.style.display = 'block';
    setTimeout(() => {
      this.overlay.style.opacity = '1';
    }, 10);
  }

  public close() {
    this.state.isOpen = false;
    this.overlay.style.opacity = '0';
    
    // Reset info panel to hidden when closing
    this.aboutPanel.style.display = 'none';
    
    setTimeout(() => {
      this.overlay.style.display = 'none';
      if (this.state.iframe) {
        this.state.iframe.remove();
        this.state.iframe = null;
      }
      this.state.currentExhibit = null;
    }, 300);
  }

  public isOpen(): boolean {
    return this.state.isOpen;
  }
}

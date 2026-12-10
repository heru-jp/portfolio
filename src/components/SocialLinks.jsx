import React from 'react';
import Icon from './Icon.jsx';

export default function SocialLinks({ links, detailed = false }) {
  return <div className={detailed ? 'row g-3' : 'd-flex flex-wrap gap-2'}>
    {links.map(link => <div key={link.type} className={detailed ? 'col-12 col-md-4' : ''}>
      <a className={detailed ? 'contact-card d-flex align-items-center gap-3 h-100' : 'icon-button social-button'} href={link.url} target={link.type === 'email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={link.label}>
        <span className={detailed ? 'contact-icon' : ''}><Icon name={link.type}/></span>
        {detailed && <><span className="contact-text"><strong className="d-block">{link.label}</strong><span className="muted small">{link.detail}</span></span><span className="ms-auto"><Icon name="external" size={16}/></span></>}
      </a>
    </div>)}
  </div>;
}

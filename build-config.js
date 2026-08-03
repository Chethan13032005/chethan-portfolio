const fs = require('fs');

const publicKey  = process.env.EMAILJS_PUBLIC_KEY  || 'AlCbG96t7agu31dUG';
const serviceId  = process.env.EMAILJS_SERVICE_ID  || 'service_2angygx';
const templateId = process.env.EMAILJS_TEMPLATE_ID || 'template_ufa1yxj';

const content = `/* ============================================================
   EMAILJS CONFIGURATION
   Generated automatically during Vercel build
============================================================ */
const EMAILJS_CONFIG = {
  publicKey:  '${publicKey}',
  serviceId:  '${serviceId}',
  templateId: '${templateId}',
};
`;

fs.writeFileSync('config.js', content);
console.log('✓ Generated config.js for Vercel deployment');

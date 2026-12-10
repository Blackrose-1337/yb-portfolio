/**
 * Zentrale Angaben der Seite. Texte hier ändern, Projekte und Erfahrung
 * liegen als Markdown-Dateien in src/content/.
 */
export const site = {
  name: { first: 'Yanick', last: 'Basler' },
  role: 'Software Engineer · Backend & Cloud',
  intro:
    'Ich entwickle Backend- und Cloud-Systeme mit Java, Python und TypeScript – aktuell rund um Timestamping und Datenintegrität.',
  description:
    'Portfolio von Yanick Basler, Software Engineer mit Schwerpunkt Backend und Cloud (Java, Python, TypeScript, AWS).',

  /**
   * Porträt im Startbereich. Datei in public/portrait/ ablegen.
   * mode: 'cutout' = freigestelltes PNG ohne Hintergrund
   *       'frame'  = normales Foto mit abgerundetem Rahmen
   * scale/x/y: Feinjustierung, falls die Person anders im Bild steht.
   */
  portrait: {
    file: 'portrait/ich.png',
    mode: 'cutout' as 'cutout' | 'frame',
    scale: 1,
    x: '0%',
    y: '0%',
  },

  about: {
    title: 'Vom Zimmermann zum Software Engineer',
    paragraphs: [
      'Nach der Lehre und einigen Jahren auf dem Bau habe ich 2020–2024 die Lehre als <strong>Informatiker EFZ (Betriebsinformatik)</strong> gemacht und mich dabei auf die Applikationsentwicklung spezialisiert.',
      'Heute arbeite ich bei <strong>OriginStamp</strong> an Backend- und Cloud-Systemen: APIs, Datenflüsse und die Infrastruktur dahinter.',
    ],
    facts: [
      { label: 'aktuell', value: 'Software Engineer bei OriginStamp' },
      { label: 'ausbildung', value: 'Informatiker EFZ, Betriebsinformatik' },
      { label: 'schwerpunkt', value: 'Backend, Cloud, APIs' },
      { label: 'herkunft', value: 'Handwerk – gelernter Zimmermann' },
    ],
  },

  skills: [
    { group: 'sprachen', items: ['Java', 'Python', 'TypeScript', 'C#', 'PHP', 'SQL'] },
    { group: 'backend', items: ['Spring Boot', 'Quarkus', 'gRPC', 'REST', 'Microservices'] },
    { group: 'cloud & infra', items: ['AWS', 'GCP', 'Terraform', 'Docker', 'GitHub Actions'] },
    { group: 'daten', items: ['MongoDB', 'MariaDB', 'PostgreSQL', 'Flyway', 'Kafka'] },
    { group: 'frontend', items: ['React', 'Next.js', 'Vue', 'Svelte', 'Blazor'] },
    { group: 'qualität', items: ['JUnit', 'Integrationstests', 'CI/CD', 'Anwendungssicherheit'] },
  ],

  contact: {
    text: 'Am einfachsten erreichst du mich über LinkedIn oder per E-Mail.',
    email: '', // z. B. 'name@example.ch' – leer = E-Mail-Button wird ausgeblendet
    linkedin: 'https://www.linkedin.com/in/yannick-basler/',
    github: 'https://github.com/Blackrose-1337',
  },
};

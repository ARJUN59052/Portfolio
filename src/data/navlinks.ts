export interface NavLinkItem {
  title: string;
  link: string;
  type: 'scroll' | 'route';
}

const Navlinks: { primary: NavLinkItem[]; secondary: NavLinkItem[] } = {
  primary: [
    { title: 'Projects', link: 'projects', type: 'scroll' },
    { title: 'About', link: 'about', type: 'scroll' },
    { title: 'Contact', link: 'contact', type: 'scroll' },
  ],
  secondary: [
    { title: 'Skills', link: 'skills', type: 'scroll' },
    { title: 'Freelance & Services', link: 'services', type: 'scroll' },
    { title: 'Experience', link: 'experience', type: 'scroll' },
    { title: 'Achievements & Certs', link: 'achievements', type: 'scroll' },
  ],
};

export default Navlinks;
